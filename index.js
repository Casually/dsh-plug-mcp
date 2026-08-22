/**
 * dsh-plug-mcp — 宿主插件。
 *
 * DeepSeek Harness 的 MCP 服务管理器：
 *
 * - 发现：搜索 GitHub 上的 MCP 服务仓库（`mcp-server` /
 *   `modelcontextprotocol` topic）。
 * - 详情：仓库元数据 + README + 内容探测——`package.json`（npm 发布状态）/
 *   `pyproject.toml`（PyPI 发布状态）/ README 中的 `npx`、`uvx`、
 *   `docker run` 线索，给出候选启动命令。
 * - 安装 / 移除：在用户 patch 层（默认 $DSH_HOME/cordis.patch.yml，作用于
 *   所有 profile）追加 / 移除 `@deepseek-ai/dsh-mcp-client` 行。DSH 对用户
 *   patch 层做 HMR 监视，保存即热重载——无需重启。编辑前先备份原文件，
 *   写入后回读解析校验，绝不写出无法启动的 YAML。
 * - 本地 JSON API（`/plug-mcp/*`），供本 bundle 的浏览器端调用。
 *
 * 依赖仅 js-yaml（与 harness 同源的 YAML 方言：entryListSchema 的 !!js
 * 表达式标量在解析 / 回写时原样往返）。GitHub 抓取默认直连；配置代理后
 * 经由系统 curl 走代理（支持 http/https/socks5/socks5h/socks4），代理来源
 * 优先级：持久设置（UI 写入 $DSH_HOME/plug-mcp.json）> 插件配置（patch
 * config.proxy）> 环境变量。
 * @module dsh-plug-mcp
 */

import { spawn, spawnSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { rename, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { basename, join } from 'node:path'
import yaml from 'js-yaml'

const GH_API = 'https://api.github.com'
const GH_RAW = 'https://raw.githubusercontent.com'
const MCP_CLIENT_NAME = '@deepseek-ai/dsh-mcp-client'
const SETTINGS_FILE = 'plug-mcp.json'
const BACKUP_DIR_NAME = '.plug-mcp-backups'
const REPO_RE = /^[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*$/
const SERVER_NAME_RE = /^[A-Za-z0-9_-]{1,32}$/
const TOPIC_RE = /^[a-z0-9][a-z0-9-]{0,49}$/
const UNSAFE_RE = /[\u0000-\u001f\u007f'`;|&$<>(){}[\]\\]/
const PER_PAGE = 12

export const name = 'plug-mcp'

// 硬依赖：webServer 不存在（非 web profile）时 fiber 保持 PENDING，
// 不会产生任何副作用。其余服务在使用时通过 ctx.get() 惰性解析。
export const inject = ['webServer']

export function apply(ctx, config) {
  const webServer = ctx.webServer

  // ------------------------------------------------------------------ paths
  function dshHomeDir() {
    return typeof process.env.DSH_HOME === 'string' && process.env.DSH_HOME !== ''
      ? process.env.DSH_HOME
      : join(homedir(), '.dsh')
  }
  function homePatchPath() {
    return join(dshHomeDir(), 'cordis.patch.yml')
  }
  function profilePatchPaths() {
    const paths = []
    try {
      for (const entry of readdirSync(join(dshHomeDir(), 'profiles'), { withFileTypes: true })) {
        if (entry.isDirectory() === true && entry.name.startsWith('.') === false) {
          paths.push({ scope: 'profile:' + entry.name, path: join(dshHomeDir(), 'profiles', entry.name, 'cordis.patch.yml') })
        }
      }
    } catch { /* 无 profiles 目录 */ }
    return paths
  }

  // ------------------------------------------------------------- settings
  // 持久设置：{ proxy?: string }
  function settingsPath() {
    return join(dshHomeDir(), SETTINGS_FILE)
  }
  function readSettings() {
    try {
      const parsed = JSON.parse(readFileSync(settingsPath(), 'utf8'))
      return parsed !== null && typeof parsed === 'object' && Array.isArray(parsed) === false ? parsed : {}
    } catch { return {} }
  }

  // ------------------------------------------------------------------ proxy
  // 代理来源优先级：持久设置（UI 写入）> 插件配置（patch config.proxy）>
  // 环境变量。值为 '' 表示显式强制直连。代理请求经由系统 curl 发出
  // （支持 http/https/socks5/socks5h/socks4），直连请求用 Node fetch。
  const configProxy = config !== null && typeof config === 'object' && typeof config.proxy === 'string'
    ? config.proxy.trim() : ''
  let persistedProxy // undefined = 未设置；'' = 强制直连；其余为代理 URL
  try {
    const persisted = readSettings()
    if (typeof persisted.proxy === 'string') persistedProxy = persisted.proxy
  } catch { /* 尚无持久设置 */ }

  async function saveProxySetting(value) {
    const data = readSettings()
    if (value === undefined) delete data.proxy
    else data.proxy = value
    await writeFile(settingsPath(), JSON.stringify(data, null, 2) + '\n', 'utf8')
  }

  const PROXY_SCHEME_RE = /^(https?|socks5h?|socks4a?):\/\/[^\s'"<>\\]+$/i
  const PROXY_ENV_KEYS = ['DSH_PLUG_MCP_PROXY', 'HTTPS_PROXY', 'https_proxy', 'HTTP_PROXY', 'http_proxy', 'ALL_PROXY', 'all_proxy']

  function resolveProxy() {
    if (persistedProxy !== undefined) {
      return { proxy: persistedProxy, source: persistedProxy === '' ? '持久设置（强制直连）' : '持久设置' }
    }
    if (configProxy !== '') return { proxy: configProxy, source: '插件配置（patch config.proxy）' }
    for (const key of PROXY_ENV_KEYS) {
      const value = process.env[key]
      if (typeof value === 'string' && value.trim() !== '') return { proxy: value.trim(), source: '环境变量 ' + key }
    }
    return { proxy: '', source: '未配置（直连）' }
  }

  let curlOk
  function probeCurl() {
    if (curlOk !== undefined) return curlOk
    try {
      curlOk = spawnSync('curl', ['--version'], { timeout: 5000 }).status === 0
    } catch { curlOk = false }
    return curlOk
  }

  const GH_FETCH_TIMEOUT_MS = 30000
  const GH_FETCH_MAX_BYTES = 5 * 1024 * 1024
  const GH_FETCH_MAX_CHARS = 100000

  function curlFetch(url, proxy) {
    return new Promise((resolvePromise, rejectPromise) => {
      const args = [
        '-sS', '-L',
        '--max-time', '30',
        '--connect-timeout', '10',
        '--max-filesize', String(GH_FETCH_MAX_BYTES),
        '-x', proxy,
        '-H', 'User-Agent: dsh-plug-mcp/0.1',
        '-H', 'Accept: application/vnd.github+json, application/json;q=0.9, */*;q=0.8',
        '-w', '\n__DSH_PLUG_MCP_STATUS__:%{http_code}',
        url,
      ]
      let child
      try {
        child = spawn('curl', args, { stdio: ['ignore', 'pipe', 'pipe'] })
      } catch (error) {
        rejectPromise(new Error('无法启动 curl：' + (error instanceof Error ? error.message : String(error))))
        return
      }
      const chunks = []
      let bytes = 0
      let stderrText = ''
      let settled = false
      const timer = setTimeout(() => {
        child.kill('SIGKILL')
        if (settled !== true) { settled = true; rejectPromise(new Error('GitHub 请求超时（代理 ' + proxy + '）：' + url)) }
      }, 35000)
      child.stdout.on('data', (chunk) => {
        bytes += chunk.length
        if (bytes > GH_FETCH_MAX_BYTES + 1024) {
          child.kill('SIGKILL')
          if (settled !== true) { settled = true; clearTimeout(timer); rejectPromise(new Error('GitHub 响应过大：' + url)) }
          return
        }
        chunks.push(chunk)
      })
      child.stderr.on('data', (chunk) => { stderrText = (stderrText + chunk.toString('utf8')).slice(-1000) })
      child.on('error', (error) => {
        if (settled !== true) { settled = true; clearTimeout(timer); rejectPromise(new Error('curl 调用失败：' + error.message)) }
      })
      child.on('close', (code) => {
        if (settled === true) return
        settled = true
        clearTimeout(timer)
        if (code !== 0) {
          const hints = { 5: '无法解析代理', 7: '无法连接代理', 28: '超时', 35: 'TLS 错误', 56: '接收失败', 60: 'SSL 证书错误', 63: '响应超过大小上限' }
          const hint = hints[code] !== undefined ? '（' + hints[code] + '）' : ''
          const detail = stderrText.trim() !== '' ? stderrText.trim() : 'curl 退出码 ' + code
          rejectPromise(new Error('代理请求失败' + hint + '：' + detail))
          return
        }
        const text = Buffer.concat(chunks).toString('utf8')
        const marker = '\n__DSH_PLUG_MCP_STATUS__:'
        const at = text.lastIndexOf(marker)
        const statusText = at >= 0 ? text.slice(at + marker.length).trim() : ''
        const body = at >= 0 ? text.slice(0, at) : text
        const status = Number(statusText)
        resolvePromise({ status: Number.isFinite(status) === true && status > 0 ? status : 200, body })
      })
    })
  }

  /** 直连抓取（Node fetch），返回 { status, body }。 */
  async function directFetch(url) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), GH_FETCH_TIMEOUT_MS)
    let res
    try {
      res = await fetch(url, {
        signal: controller.signal,
        redirect: 'follow',
        headers: {
          'user-agent': 'dsh-plug-mcp/0.1',
          'accept': 'application/vnd.github+json, application/json;q=0.9, */*;q=0.8',
        },
      })
    } catch (error) {
      if (error !== null && typeof error === 'object' && error.name === 'AbortError') {
        throw new Error('GitHub 请求超时（' + GH_FETCH_TIMEOUT_MS + 'ms）：' + url)
      }
      throw new Error('GitHub 请求失败：' + url + ' — ' + (error instanceof Error ? error.message : String(error)))
    } finally {
      clearTimeout(timer)
    }
    const reader = res.body.getReader()
    const chunks = []
    let bytes = 0
    for (;;) {
      const part = await reader.read()
      if (part.done === true) break
      bytes += part.value.byteLength
      if (bytes > GH_FETCH_MAX_BYTES) {
        await reader.cancel()
        throw new Error('GitHub 响应过大（超过 ' + GH_FETCH_MAX_BYTES + ' 字节）：' + url)
      }
      chunks.push(part.value)
    }
    const merged = new Uint8Array(bytes)
    let offset = 0
    for (const chunk of chunks) { merged.set(chunk, offset); offset += chunk.byteLength }
    return { status: res.status, body: new TextDecoder('utf-8').decode(merged) }
  }

  /** 按生效代理选择通道：配置了代理走 curl，否则直连。 */
  async function httpGet(url) {
    const { proxy } = resolveProxy()
    if (proxy === '') return await directFetch(url)
    if (probeCurl() !== true) {
      throw new Error('已配置代理（' + proxy + '），但宿主未找到 curl，无法经代理访问；请安装 curl 或清除代理设置')
    }
    return await curlFetch(url, proxy)
  }

  async function ghFetch(url, maxChars = GH_FETCH_MAX_CHARS) {
    const { status, body } = await httpGet(url)
    if (status !== 200) {
      let hint = ''
      if (status === 403 || status === 429) hint = '——可能是 GitHub 搜索匿名限流（10 次/分钟），稍后再试'
      throw new Error('GitHub 返回 HTTP ' + status + hint + '（' + url + '）' + (body !== '' ? ' — ' + clip(body, 200) : ''))
    }
    if (body.length > maxChars) {
      throw new Error('GitHub 响应文本过长（超过 ' + maxChars + ' 字符）：' + url)
    }
    return body
  }
  async function ghJson(url, maxChars = GH_FETCH_MAX_CHARS) {
    const text = await ghFetch(url, maxChars)
    try { return JSON.parse(text) } catch (error) {
      if (error instanceof SyntaxError) throw new Error('来自 ' + url + ' 的 JSON 无效')
      throw error
    }
  }

  /**
   * 并发竞速抓取 README 候选：raw.githubusercontent.com 在部分网络下会
   * 间歇性挂起，串行尝试会把等待时间乘以候选数；并发后最坏只耗一次超时。
   */
  async function fetchReadme(fullName, branch) {
    const candidates = ['README.md', 'readme.md', 'README.zh.md', 'README']
    const attempts = candidates.map(async (candidate) => {
      const text = await ghFetch(GH_RAW + '/' + fullName + '/' + branch + '/' + candidate)
      return { candidate, text }
    })
    const results = await Promise.allSettled(attempts)
    for (let i = 0; i < results.length; i++) {
      const result = results[i]
      if (result.status === 'fulfilled') return { name: candidates[i], text: result.value.text }
    }
    return { name: '', text: '' }
  }

  // ---------------------------------------------------------------- helpers
  function clip(value, max) {
    if (typeof value !== 'string') return ''
    return value.length > max ? value.slice(0, max) + ' …[已截断]' : value
  }
  function safeArg(value, label) {
    if (typeof value !== 'string' || value.length === 0 || value.length > 300) {
      throw new Error(label + '：应为非空字符串（最多 300 字符）')
    }
    if (UNSAFE_RE.test(value) === true) throw new Error(label + '：包含不支持的字符')
    return value
  }

  // --------------------------------------- cordis.patch.yml 的 YAML 方言
  // 与 @deepseek-ai/cordis-plugin-include 的 entryListSchema 完全一致：
  // !!js 标量往返为 { __jsExpr } 节点，解析与回写都不破坏用户的 !!js 表达式。
  const JsExpr = new yaml.Type('tag:yaml.org,2002:js', {
    kind: 'scalar',
    resolve: (data) => typeof data === 'string',
    construct: (data) => ({ __jsExpr: data }),
    predicate: (obj) => obj !== null && typeof obj === 'object' && typeof obj.__jsExpr === 'string',
    represent: (data) => data.__jsExpr,
  })
  const PATCH_SCHEMA = yaml.JSON_SCHEMA.extend(JsExpr)

  /** 解析一个用户 patch 层文件；不存在返回 { exists:false, entries:[] }。 */
  function parsePatchFile(path) {
    let text
    try {
      text = readFileSync(path, 'utf8')
    } catch (error) {
      if (error !== null && typeof error === 'object' && error.code === 'ENOENT') return { exists: false, text: '', entries: [] }
      throw new Error('读取 ' + path + ' 失败：' + (error instanceof Error ? error.message : String(error)))
    }
    let parsed
    try {
      parsed = yaml.load(text, { schema: PATCH_SCHEMA })
    } catch (error) {
      throw new Error(path + ' 不是有效的 patch YAML（请先手工修复）：' + (error instanceof Error ? error.message : String(error)))
    }
    if (parsed === null) parsed = []
    if (Array.isArray(parsed) === false) {
      throw new Error(path + ' 的顶层必须是 YAML 数组（loader patch 条目列表），无法安全自动编辑')
    }
    return { exists: true, text, entries: parsed }
  }

  /** 备份原文件到 $DSH_HOME/.plug-mcp-backups/（保留最近 10 份）。 */
  function backupFile(path) {
    try {
      if (existsSync(path) === false) return ''
      const dir = join(dshHomeDir(), BACKUP_DIR_NAME)
      mkdirSync(dir, { recursive: true })
      const stamp = new Date().toISOString().replace(/[:.]/g, '-')
      const dest = join(dir, basename(path) + '.' + stamp + '.bak')
      copyFileSync(path, dest)
      const backups = readdirSync(dir).filter((f) => f.endsWith('.bak')).sort()
      while (backups.length > 10) rmSync(join(dir, backups.shift()), { force: true })
      return dest
    } catch { return '' }
  }

  /** 原子写：先写同目录临时文件再 rename。 */
  async function atomicWrite(path, text) {
    const tmp = path + '.tmp-' + process.pid + '-' + Date.now()
    await writeFile(tmp, text, 'utf8')
    await rename(tmp, path)
  }

  /** 校验候选文本可解析且条目数符合预期，然后原子写入。 */
  async function commitPatchFile(path, newText, expectCount) {
    let parsed
    try {
      parsed = yaml.load(newText, { schema: PATCH_SCHEMA })
    } catch (error) {
      throw new Error('内部错误：生成的 patch 文件无法解析，已放弃写入：' + (error instanceof Error ? error.message : String(error)))
    }
    if (Array.isArray(parsed) === false || parsed.length !== expectCount) {
      throw new Error('内部错误：生成的 patch 文件条目数异常（期望 ' + expectCount + '），已放弃写入')
    }
    backupFile(path)
    await atomicWrite(path, newText)
  }

  /** 顶层块序列条目的行边界：第 i 个 `- ` 起始行的下标。 */
  function blockSequenceStarts(lines) {
    const starts = []
    for (let i = 0; i < lines.length; i++) {
      if (/^-(?:\s|$)/.test(lines[i]) === true) starts.push(i)
    }
    return starts
  }
  function isCommentOrBlank(line) {
    const t = line.trim()
    return t === '' || t.startsWith('#')
  }

  /**
   * 向用户 patch 层追加一个条目（保留原文件注释）。
   * 仅支持两种现存形态：空数组（`[]`）与顶层块序列；其它形态拒绝自动编辑。
   */
  async function insertPatchEntry(path, entry) {
    const current = parsePatchFile(path)
    const block = yaml.dump([entry], { schema: PATCH_SCHEMA, lineWidth: -1, noRefs: true }).trimEnd() + '\n'
    let newText
    if (current.exists === false || current.text.trim() === '') {
      newText = '# 由 dsh-plug-mcp 创建：用户 patch 层（作用于所有 profile）。\n' + block
    } else if (current.entries.length === 0) {
      const lines = current.text.split('\n')
      let replaced = false
      for (let i = 0; i < lines.length; i++) {
        if (/^\s*\[\s*\]\s*$/.test(lines[i]) === true) {
          lines[i] = block.trimEnd()
          replaced = true
          break
        }
      }
      if (replaced !== true) {
        // 只有注释的空文档（解析为 null 被容忍成 []）：直接追加序列。
        newText = current.text.replace(/\s+$/, '') + '\n' + block
      } else {
        newText = lines.join('\n')
        if (newText.endsWith('\n') === false) newText += '\n'
      }
    } else {
      const lines = current.text.split('\n')
      const starts = blockSequenceStarts(lines)
      if (starts.length !== current.entries.length) {
        throw new Error(path + ' 不是顶层块序列格式（可能是流式数组），无法安全自动编辑；请手工添加：\n' + block)
      }
      newText = current.text.replace(/\s+$/, '') + '\n' + block
    }
    await commitPatchFile(path, newText, current.entries.length + 1)
  }

  /**
   * 从用户 patch 层移除一个条目（按行边界做文本级删除以保留注释；
   * 无法按块序列定位时退化为整体重新序列化，会在返回值中说明）。
   * @returns {{ note: string }}
   */
  async function removePatchEntry(path, match) {
    const current = parsePatchFile(path)
    const index = current.entries.findIndex(match)
    if (index === -1) throw new Error('未在 ' + path + ' 中找到匹配的条目')
    const lines = current.text.split('\n')
    const starts = blockSequenceStarts(lines)
    let newText
    let note = ''
    if (starts.length === current.entries.length) {
      const from = starts[index]
      const to = index + 1 < starts.length ? starts[index + 1] : lines.length
      const kept = lines.slice(0, from).concat(lines.slice(to))
      if (current.entries.length === 1) {
        // 移除唯一条目后必须留下合法的空数组，否则启动会因解析失败而报错。
        let tail = kept.length
        while (tail > 0 && isCommentOrBlank(kept[tail - 1]) === true) tail -= 1
        const head = kept.slice(0, tail)
        const trailingComments = kept.slice(tail)
        newText = head.concat('[]', trailingComments).join('\n')
      } else {
        newText = kept.join('\n')
      }
      if (newText.endsWith('\n') === false) newText += '\n'
    } else {
      const remaining = current.entries.filter((entry, i) => i !== index)
      newText = yaml.dump(remaining, { schema: PATCH_SCHEMA, lineWidth: -1, noRefs: true })
      note = '原文件为流式数组，已整体重新序列化——原有注释未保留（已备份原文件）'
    }
    await commitPatchFile(path, newText, current.entries.length - 1)
    return { note }
  }

  /** 收集 home + 各 profile patch 层中的全部 mcp-client 行。 */
  function scanInstalledMcp() {
    const rows = []
    const files = [{ scope: 'home', path: homePatchPath() }].concat(profilePatchPaths())
    for (const file of files) {
      let parsed
      try {
        parsed = parsePatchFile(file.path)
      } catch { continue }
      parsed.entries.forEach((entry, index) => {
        if (entry === null || typeof entry !== 'object' || Array.isArray(entry) === true) return
        if (entry.name !== MCP_CLIENT_NAME) return
        const cfg = entry.config !== null && typeof entry.config === 'object' ? entry.config : {}
        rows.push({
          scope: file.scope,
          path: file.path,
          index,
          id: typeof entry.id === 'string' ? entry.id : '',
          disabled: entry.disabled === true,
          serverName: typeof cfg.serverName === 'string' ? cfg.serverName : '',
          transport: typeof cfg.transport === 'string' ? cfg.transport : 'stdio',
          command: typeof cfg.command === 'string' ? cfg.command : '',
          args: Array.isArray(cfg.args) ? cfg.args.map((a) => String(a)).slice(0, 20) : [],
          url: typeof cfg.url === 'string' ? cfg.url : '',
          envKeys: cfg.env !== null && typeof cfg.env === 'object' ? Object.keys(cfg.env).slice(0, 20) : [],
        })
      })
    }
    return rows
  }

  // ------------------------------------------------------------- mcp install
  function parseJsonParam(value, label) {
    if (typeof value !== 'string' || value.trim() === '') return undefined
    try {
      return JSON.parse(value)
    } catch {
      throw new Error(label + ' 不是有效的 JSON：' + clip(value, 120))
    }
  }

  /** 组装并校验一个 mcp-client patch 条目。 */
  function buildMcpEntry(params) {
    const serverName = safeArg(params.serverName ?? '', 'serverName')
    if (SERVER_NAME_RE.test(serverName) === false) {
      throw new Error('serverName 无效：' + serverName + '（1-32 个字母 / 数字 / _ / -）')
    }
    const transport = params.transport === 'streamable-http' ? 'streamable-http' : 'stdio'
    const cfg = { serverName, transport }
    if (transport === 'stdio') {
      const command = String(params.command ?? '').trim()
      if (command === '') throw new Error('command：stdio 方式必须提供非空启动命令')
      cfg.command = safeArg(command, 'command')
      const args = parseJsonParam(params.args, 'args')
      if (args !== undefined) {
        if (Array.isArray(args) === false || args.length > 30) throw new Error('args 必须是长度 ≤30 的字符串数组')
        cfg.args = args.map((a) => {
          if (typeof a !== 'string' || a.length > 500) throw new Error('args 中存在非法元素（应为 ≤500 字符的字符串）')
          return a
        })
      }
      const env = parseJsonParam(params.env, 'env')
      if (env !== undefined) {
        if (env === null || typeof env !== 'object' || Array.isArray(env) === true) throw new Error('env 必须是 JSON 对象')
        const cleaned = {}
        for (const key of Object.keys(env)) {
          if (/^[A-Za-z_][A-Za-z0-9_]{0,63}$/.test(key) === false) throw new Error('env 变量名无效：' + key)
          if (typeof env[key] !== 'string' || env[key].length > 2000) throw new Error('env.' + key + ' 必须是 ≤2000 字符的字符串')
          cleaned[key] = env[key]
        }
        if (Object.keys(cleaned).length > 0) cfg.env = cleaned
      }
      if (typeof params.cwd === 'string' && params.cwd.trim() !== '') cfg.cwd = safeArg(params.cwd.trim(), 'cwd')
    } else {
      const url = String(params.url ?? '').trim()
      if (/^https?:\/\/[^\s"'<>\\]+$/.test(url) === false) throw new Error('url 无效（应为 http/https 地址）：' + clip(url, 120))
      if (url.length > 500) throw new Error('url 过长（最多 500 字符）')
      cfg.url = url
      const headers = parseJsonParam(params.headers, 'headers')
      if (headers !== undefined) {
        if (headers === null || typeof headers !== 'object' || Array.isArray(headers) === true) throw new Error('headers 必须是 JSON 对象')
        const cleaned = {}
        for (const key of Object.keys(headers)) {
          if (/^[A-Za-z0-9!#$%&'*+.^_|-]{1,100}$/.test(key) === false) throw new Error('header 名无效：' + key)
          if (typeof headers[key] !== 'string' || headers[key].length > 2000) throw new Error('headers.' + key + ' 必须是 ≤2000 字符的字符串')
          cleaned[key] = headers[key]
        }
        if (Object.keys(cleaned).length > 0) cfg.headers = cleaned
      }
    }
    return { id: 'mcp-' + serverName, name: MCP_CLIENT_NAME, config: cfg }
  }

  async function installMcp(params, replace) {
    const entry = buildMcpEntry(params)
    const serverName = entry.config.serverName
    const existing = scanInstalledMcp().filter((row) => row.serverName === serverName)
    if (existing.length > 0) {
      const homeRow = existing.find((row) => row.scope === 'home')
      if (replace !== true) {
        throw new Error('MCP 服务 ' + serverName + ' 已存在（' + existing.map((row) => row.scope).join('、') + '）。勾选「替换」可覆盖' + (homeRow === undefined ? '（注意：现有配置在 profile 层，将保留不动，会在 home 层新增同名行，建议先手工移除 profile 层的旧行）' : ''))
      }
      if (homeRow !== undefined) {
        await removePatchEntry(homePatchPath(), (e) => e !== null && typeof e === 'object' && e.id === homeRow.id)
      }
    }
    await insertPatchEntry(homePatchPath(), entry)
    return { entry, file: homePatchPath() }
  }

  async function removeMcp(id, scope) {
    if (typeof id !== 'string' || id === '') throw new Error('缺少要移除的条目 id')
    const files = [{ scope: 'home', path: homePatchPath() }].concat(profilePatchPaths())
    const targets = scope !== '' ? files.filter((f) => f.scope === scope) : files
    for (const file of targets) {
      let parsed
      try { parsed = parsePatchFile(file.path) } catch { continue }
      const found = parsed.entries.some((entry) => entry !== null && typeof entry === 'object' && entry.id === id)
      if (found === true) {
        const { note } = await removePatchEntry(file.path, (entry) => entry !== null && typeof entry === 'object' && entry.id === id)
        return { file: file.path, scope: file.scope, note }
      }
    }
    throw new Error('未找到 id 为 ' + id + ' 的条目（可能已被手工移除）')
  }

  // ------------------------------------------------------------- discovery
  function trimRepo(item) {
    return {
      fullName: String(item.full_name ?? ''),
      url: String(item.html_url ?? ''),
      description: typeof item.description === 'string' ? item.description.slice(0, 300) : '',
      stars: typeof item.stargazers_count === 'number' ? item.stargazers_count : 0,
      language: typeof item.language === 'string' ? item.language : '',
      updatedAt: String(item.updated_at ?? ''),
      archived: item.archived === true,
      fork: item.fork === true,
      owner: item.owner !== null && typeof item.owner === 'object'
        ? { login: String(item.owner.login ?? ''), avatar: String(item.owner.avatar_url ?? '') }
        : { login: '', avatar: '' },
    }
  }

  /** 详情：npm / PyPI 发布状态 + README 中的启动命令线索。 */
  async function inspectMcpRepo(fullName, branch, readmeText) {
    const candidates = []
    // npm 侧与 Python 侧并发探测（raw 抓取可能挂起，避免串行放大等待）。
    const npmProbe = (async () => {
      const found = []
      const manifest = JSON.parse(await ghFetch(GH_RAW + '/' + fullName + '/' + branch + '/package.json'))
      const pkgName = typeof manifest.name === 'string' ? manifest.name.trim() : ''
      const bin = manifest.bin
      const hasBin = typeof bin === 'string' || (bin !== null && typeof bin === 'object' && Object.keys(bin).length > 0)
      if (pkgName === '') return found
      let published = ''
      for (const registry of ['https://registry.npmjs.org/', 'https://registry.npmmirror.com/']) {
        try {
          const meta = JSON.parse(await ghFetch(registry + encodeURIComponent(pkgName)))
          if (meta !== null && typeof meta === 'object' && typeof meta['dist-tags'] === 'object') {
            published = String(meta['dist-tags'].latest ?? '')
          }
          break
        } catch { /* 尝试下一个注册表 */ }
      }
      if (published !== '') {
        found.push({ kind: 'npm', command: 'npx', args: ['-y', pkgName], note: '已发布 npm（latest ' + published + '），npx 免克隆运行' })
      } else if (hasBin === true) {
        found.push({ kind: 'source', command: '', args: [], note: 'package.json 声明了 bin 但未发布 npm——需克隆源码构建后运行（可手工填写命令）' })
      }
      return found
    })
    const pyProbe = (async () => {
      const found = []
      const pyproject = await ghFetch(GH_RAW + '/' + fullName + '/' + branch + '/pyproject.toml')
      const section = /\[project\.scripts\]([\s\S]*?)(?:\n\[|$)/.exec(pyproject)
      const scriptNames = []
      if (section !== null) {
        for (const line of section[1].split('\n')) {
          const m = /^\s*([A-Za-z0-9_-]+)\s*=/.exec(line)
          if (m !== null) scriptNames.push(m[1])
        }
      }
      if (scriptNames.length === 0) return found
      const projectName = /\[project\][\s\S]*?name\s*=\s*"([^"]+)"/.exec(pyproject)
      const pypiName = projectName !== null ? projectName[1] : ''
      let onPypi = false
      if (pypiName !== '') {
        try {
          const meta = JSON.parse(await ghFetch('https://pypi.org/pypi/' + encodeURIComponent(pypiName) + '/json'))
          onPypi = meta !== null && typeof meta === 'object'
        } catch { onPypi = false }
      }
      if (onPypi === true) {
        found.push({ kind: 'pypi', command: 'uvx', args: [scriptNames[0]], note: '已发布 PyPI（' + pypiName + '），uvx 免克隆运行' })
      } else {
        found.push({ kind: 'source', command: 'uvx', args: ['--from', '.', scriptNames[0]], note: '未发布 PyPI，需克隆源码后运行（可手工调整）' })
      }
      return found
    })
    const settled = await Promise.allSettled([npmProbe(), pyProbe()])
    for (const result of settled) {
      if (result.status === 'fulfilled') candidates.push(...result.value)
    }
    // README 线索
    if (typeof readmeText === 'string' && readmeText !== '') {
      const seenCmd = new Set(candidates.map((c) => c.command + ' ' + c.args.join(' ')))
      const npxRe = /(?:^|\s|`)(?:npx|pnpm dlx)\s+(?:-y\s+)?(@?[A-Za-z0-9][A-Za-z0-9._@/-]*)/g
      let m
      let count = 0
      while ((m = npxRe.exec(readmeText)) !== null && count < 3) {
        const pkg = m[1]
        const key = 'npx -y ' + pkg
        if (seenCmd.has(key) === false && pkg.length <= 120) {
          seenCmd.add(key)
          candidates.push({ kind: 'readme', command: 'npx', args: ['-y', pkg], note: 'README 中提到' })
          count += 1
        }
      }
      const uvxRe = /(?:^|\s|`)uvx\s+([A-Za-z0-9][A-Za-z0-9._-]*)/g
      count = 0
      while ((m = uvxRe.exec(readmeText)) !== null && count < 2) {
        const pkg = m[1]
        const key = 'uvx ' + pkg
        if (seenCmd.has(key) === false && pkg.length <= 120) {
          seenCmd.add(key)
          candidates.push({ kind: 'readme', command: 'uvx', args: [pkg], note: 'README 中提到' })
          count += 1
        }
      }
      const dockerLineRe = /docker run[^\n`]{0,220}/g
      count = 0
      while ((m = dockerLineRe.exec(readmeText)) !== null && count < 2) {
        const tokens = m[0].split(/\s+/).slice(2)
        let image = ''
        for (let ti = tokens.length - 1; ti >= 0; ti--) {
          const tok = tokens[ti].replace(/[`'"]/g, '')
          if (/^[a-z0-9][a-z0-9._-]*(\/[a-z0-9._-]+)+(:[A-Za-z0-9._-]+)?$/.test(tok) === true) { image = tok; break }
        }
        const key = 'docker run -i ' + image
        if (image !== '' && seenCmd.has(key) === false && image.length <= 160) {
          seenCmd.add(key)
          candidates.push({ kind: 'readme', command: 'docker', args: ['run', '-i', '--rm', image], note: 'README 中提到（docker 镜像）' })
          count += 1
        }
      }
    }
    return { candidates: candidates.slice(0, 8) }
  }

  // --------------------------------------------------- 本地 JSON API 路由
  function sendJson(res, value) {
    const body = JSON.stringify(value)
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
    res.end(body)
  }
  function route(path, fn) {
    webServer.register({
      kind: 'exact',
      path,
      handler: async (req, res) => {
        try {
          const params = new URL(req.url ?? '/', 'http://plug-mcp.local').searchParams
          sendJson(res, await fn(params))
        } catch (error) {
          sendJson(res, { ok: false, error: error instanceof Error ? error.message : String(error) })
        }
      },
    })
  }

  route('/plug-mcp/search', async (params) => {
    const topicRaw = (params.get('topic') ?? '').trim()
    const topic = topicRaw !== '' && TOPIC_RE.test(topicRaw) === true ? topicRaw : 'mcp-server'
    const query = (params.get('query') ?? '').trim().slice(0, 100)
    const sortRaw = params.get('sort') ?? ''
    const sort = sortRaw === 'stars' || sortRaw === 'updated' ? sortRaw : ''
    const pageRaw = Number(params.get('page') ?? '1')
    const page = Number.isInteger(pageRaw) === true && pageRaw > 0 && pageRaw <= 100 ? pageRaw : 1
    let queryText = 'topic:' + topic
    if (query !== '') queryText += ' ' + query
    let url = GH_API + '/search/repositories?q=' + encodeURIComponent(queryText) + '&per_page=' + PER_PAGE + '&page=' + page + '&order=desc'
    if (sort !== '') url += '&sort=' + sort
    const data = await ghJson(url)
    const items = Array.isArray(data.items) ? data.items : []
    return { ok: true, topic, total: typeof data.total_count === 'number' ? data.total_count : items.length, page, perPage: PER_PAGE, repos: items.map(trimRepo) }
  })

  route('/plug-mcp/repo', async (params) => {
    const fullName = params.get('fullName') ?? ''
    if (REPO_RE.test(fullName) === false) return { ok: false, error: '无效的仓库名：' + fullName }
    const repo = await ghJson(GH_API + '/repos/' + fullName)
    const branch = typeof repo.default_branch === 'string' && repo.default_branch !== '' ? repo.default_branch : 'main'
    const { name: readmeName, text: readmeRaw } = await fetchReadme(fullName, branch)
    const readme = readmeRaw
    const inspected = await inspectMcpRepo(fullName, branch, readme)
    return Object.assign({
      ok: true,
      repo: {
        fullName,
        branch,
        url: typeof repo.html_url === 'string' ? repo.html_url : 'https://github.com/' + fullName,
        description: typeof repo.description === 'string' ? repo.description.slice(0, 300) : '',
        stars: typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0,
        forks: typeof repo.forks_count === 'number' ? repo.forks_count : 0,
        openIssues: typeof repo.open_issues_count === 'number' ? repo.open_issues_count : 0,
        topics: Array.isArray(repo.topics) ? repo.topics.filter((t) => typeof t === 'string').slice(0, 20) : [],
        license: repo.license !== null && typeof repo.license === 'object' && typeof repo.license.spdx_id === 'string' ? repo.license.spdx_id : '',
        homepage: typeof repo.homepage === 'string' ? repo.homepage : '',
        createdAt: String(repo.created_at ?? ''),
        updatedAt: String(repo.updated_at ?? ''),
        archived: repo.archived === true,
      },
      readme: { name: readmeName, text: clip(readme, 20000), truncated: readme.length > 20000 },
    }, inspected)
  })

  route('/plug-mcp/local', async () => {
    return {
      ok: true,
      dshHome: dshHomeDir(),
      homePatch: homePatchPath(),
      mcp: scanInstalledMcp(),
    }
  })

  route('/plug-mcp/install', async (params) => {
    const replace = params.get('replace') === '1'
    const result = await installMcp({
      serverName: params.get('serverName') ?? '',
      transport: params.get('transport') ?? 'stdio',
      command: params.get('command') ?? '',
      args: params.get('args') ?? '',
      env: params.get('env') ?? '',
      cwd: params.get('cwd') ?? '',
      url: params.get('url') ?? '',
      headers: params.get('headers') ?? '',
    }, replace)
    return {
      ok: true,
      id: result.entry.id,
      file: result.file,
      message: '已把 MCP 服务 ' + result.entry.config.serverName + ' 写入 ' + result.file + '——DSH 对用户 patch 层做热重载，通常立即生效；若未生效请重启 DSH',
    }
  })

  route('/plug-mcp/remove', async (params) => {
    const id = params.get('id') ?? ''
    const scope = params.get('scope') ?? ''
    const result = await removeMcp(id, scope)
    return {
      ok: true,
      file: result.file,
      scope: result.scope,
      message: '已从 ' + result.file + ' 移除条目 ' + id + (result.note !== '' ? '（' + result.note + '）' : '') + '——热重载后该服务的工具即消失；若未生效请重启 DSH',
    }
  })

  route('/plug-mcp/proxy', async (params) => {
    const set = params.get('set')
    if (typeof set === 'string') {
      const value = set.trim()
      let toSave
      if (value === 'direct') toSave = ''
      else {
        if (value === '') return { ok: false, error: '请提供代理地址，或使用 direct 强制直连' }
        if (value.length > 300) return { ok: false, error: '代理地址过长（最多 300 字符）' }
        if (PROXY_SCHEME_RE.test(value) === false) {
          return { ok: false, error: '不支持的代理格式：' + value + '（应为 http://、https://、socks5://、socks5h:// 或 socks4:// 开头）' }
        }
        toSave = value
      }
      try {
        await saveProxySetting(toSave)
        persistedProxy = toSave
      } catch (error) {
        return { ok: false, error: '保存代理设置失败：' + (error instanceof Error ? error.message : String(error)) }
      }
    } else if (params.get('clear') !== null) {
      try {
        await saveProxySetting(undefined)
        persistedProxy = undefined
      } catch (error) {
        return { ok: false, error: '清除代理设置失败：' + (error instanceof Error ? error.message : String(error)) }
      }
    }
    const current = resolveProxy()
    return { ok: true, proxy: current.proxy, source: current.source, curl: probeCurl() }
  })

  route('/plug-mcp/proxy-test', async () => {
    const current = resolveProxy()
    const startedAt = Date.now()
    try {
      const { status, body } = await httpGet(GH_API + '/zen')
      return {
        ok: status === 200,
        status,
        latencyMs: Date.now() - startedAt,
        proxy: current.proxy,
        source: current.source,
        text: clip(body, 100),
      }
    } catch (error) {
      return {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
        latencyMs: Date.now() - startedAt,
        proxy: current.proxy,
        source: current.source,
      }
    }
  })
}
