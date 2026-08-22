/**
 * dsh-plug-mcp 宿主插件冒烟测试（离线）。
 * 用假 ctx + 临时 DSH_HOME 驱动真实模块；`--net` 追加联网用例。
 * 运行：node smoke-test.mjs [--net]
 */
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import yaml from 'js-yaml'

const NET = process.argv.includes('--net')
// --net 时可经代理访问（raw.githubusercontent.com 直连常被墙）：
// TEST_PROXY=http://127.0.0.1:7897 node smoke-test.mjs --net
const TEST_PROXY = process.env.TEST_PROXY ?? ''

let passed = 0
let failed = 0
function check(label, cond, extra = '') {
  if (cond) { passed += 1; console.log('  ok  ' + label) }
  else { failed += 1; console.log(' FAIL ' + label + (extra !== '' ? ' — ' + extra : '')) }
}
function section(title) { console.log('\n== ' + title + ' ==') }

// ---------------------------------------------------------------- 环境
const DSH_HOME = mkdtempSync(join(tmpdir(), 'dsh-plug-mcp-test-'))
process.env.DSH_HOME = DSH_HOME
delete process.env.DSH_PLUG_MCP_PROXY
delete process.env.HTTPS_PROXY; delete process.env.https_proxy
delete process.env.HTTP_PROXY; delete process.env.http_proxy
delete process.env.ALL_PROXY; delete process.env.all_proxy

const mod = await import('./index.js')
const PATCH = join(DSH_HOME, 'cordis.patch.yml')
const JsExpr = new yaml.Type('tag:yaml.org,2002:js', {
  kind: 'scalar',
  resolve: (data) => typeof data === 'string',
  construct: (data) => ({ __jsExpr: data }),
  predicate: (obj) => obj !== null && typeof obj === 'object' && typeof obj.__jsExpr === 'string',
  represent: (data) => data.__jsExpr,
})
const PATCH_SCHEMA = yaml.JSON_SCHEMA.extend(JsExpr)

function makeCtx() {
  const handlers = new Map()
  return {
    ctx: {
      webServer: { register: (route) => handlers.set(route.path, route.handler) },
      get: () => undefined,
    },
    handlers,
  }
}
async function callRoute(handlers, path, params = {}) {
  const handler = handlers.get(path)
  if (handler === undefined) throw new Error('路由未注册：' + path)
  const qs = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null)
    .map(([k, v]) => encodeURIComponent(k) + '=' + encodeURIComponent(String(v)))
    .join('&')
  let out = null
  const res = {
    writeHead(status, headers) { this.status = status; this.headers = headers },
    end(body) { out = body },
  }
  await handler({ url: path + (qs !== '' ? '?' + qs : '') }, res)
  return JSON.parse(out)
}

// ------------------------------------------------------------ 1. 导出
section('模块导出')
check('name === plug-mcp', mod.name === 'plug-mcp')
check('apply 是函数', typeof mod.apply === 'function')
check('inject 含 webServer', Array.isArray(mod.inject) === true && mod.inject.includes('webServer') === true)

// ------------------------------------------------------------ 2. 路由
section('路由注册')
const { ctx, handlers } = makeCtx()
mod.apply(ctx, {})
const EXPECTED = ['/plug-mcp/search', '/plug-mcp/repo', '/plug-mcp/local', '/plug-mcp/install', '/plug-mcp/remove', '/plug-mcp/proxy', '/plug-mcp/proxy-test']
for (const path of EXPECTED) check('注册 ' + path, handlers.has(path) === true)

// ------------------------------------------------------------ 3. 本地扫描（空）
section('本地扫描（空环境）')
{
  const r = await callRoute(handlers, '/plug-mcp/local')
  check('local ok', r.ok === true && Array.isArray(r.mcp) === true && r.mcp.length === 0)
  check('homePatch 路径', r.homePatch === PATCH)
}

// ------------------------------------------------------------ 4. 安装：无文件时创建
section('安装到不存在的 patch 文件')
{
  const r = await callRoute(handlers, '/plug-mcp/install', {
    serverName: 'fetch',
    transport: 'stdio',
    command: 'npx',
    args: JSON.stringify(['-y', '@modelcontextprotocol/server-fetch']),
  })
  check('安装成功', r.ok === true && r.id === 'mcp-fetch', JSON.stringify(r).slice(0, 200))
  check('文件已创建', existsSync(PATCH) === true)
  const text = readFileSync(PATCH, 'utf8')
  check('含创建注释', text.includes('dsh-plug-mcp') === true)
  const parsed = yaml.load(text, { schema: PATCH_SCHEMA })
  check('解析为单条目数组', Array.isArray(parsed) === true && parsed.length === 1 && parsed[0].name === '@deepseek-ai/dsh-mcp-client' && parsed[0].config.serverName === 'fetch')
  const local = await callRoute(handlers, '/plug-mcp/local')
  check('local 列出', local.mcp.length === 1 && local.mcp[0].serverName === 'fetch' && local.mcp[0].scope === 'home')
}

// ------------------------------------------------------------ 5. 追加时保留注释与既有行
section('追加保留注释 / !!js / 既有条目')
{
  writeFileSync(PATCH, [
    '# 用户 patch 层——请保留我',
    '- id: other',
    '  name: some-plugin',
    '  config:',
    '    expr: !!js process.env.DEMO_JS_EXPR',
    '',
  ].join('\n'))
  const r = await callRoute(handlers, '/plug-mcp/install', {
    serverName: 'mem',
    transport: 'stdio',
    command: 'npx',
    args: JSON.stringify(['-y', '@modelcontextprotocol/server-memory']),
    env: JSON.stringify({ MY_ENV_VAR: 'hello' }),
  })
  check('追加安装成功', r.ok === true && r.id === 'mcp-mem')
  const text = readFileSync(PATCH, 'utf8')
  check('注释保留', text.includes('# 用户 patch 层——请保留我') === true)
  check('!!js 标量保留', text.includes('!!js process.env.DEMO_JS_EXPR') === true)
  const parsed = yaml.load(text, { schema: PATCH_SCHEMA })
  check('共 2 条', Array.isArray(parsed) === true && parsed.length === 2)
  check('既有条目未被改动', parsed[0].id === 'other' && parsed[0].config.expr.__jsExpr === 'process.env.DEMO_JS_EXPR')
  const mem = parsed.find((e) => e.id === 'mcp-mem')
  check('env 写入', mem !== undefined && mem.config.env.MY_ENV_VAR === 'hello')
}

// ------------------------------------------------------------ 6. 空数组文件替换
section('空数组文件替换')
{
  writeFileSync(PATCH, '[]\n')
  const r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'fs', transport: 'stdio', command: 'npx', args: '["-y","@modelcontextprotocol/server-filesystem","/tmp"]' })
  check('替换 [] 安装成功', r.ok === true)
  const text = readFileSync(PATCH, 'utf8')
  check('[] 已被替换', /^\s*\[\s*\]\s*$/m.test(text) === false)
  const parsed = yaml.load(text, { schema: PATCH_SCHEMA })
  check('单条目', Array.isArray(parsed) === true && parsed.length === 1 && parsed[0].id === 'mcp-fs')
}

// ------------------------------------------------------------ 7. 冲突与替换
section('同名冲突与替换')
{
  let r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'fs', transport: 'stdio', command: 'uvx', args: '["mcp-fs"]' })
  check('同名未勾选替换被拒', r.ok === false && /已存在/.test(r.error))
  r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'fs', transport: 'stdio', command: 'uvx', args: '["mcp-fs"]', replace: '1' })
  check('勾选替换成功', r.ok === true)
  const parsed = yaml.load(readFileSync(PATCH, 'utf8'), { schema: PATCH_SCHEMA })
  check('仍只有一行且已更新', parsed.length === 1 && parsed[0].config.command === 'uvx')
}

// ------------------------------------------------------------ 8. 参数校验
section('安装参数校验')
{
  let r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'bad name!', transport: 'stdio', command: 'x' })
  check('非法 serverName 被拒', r.ok === false && /serverName/.test(r.error))
  r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'x'.repeat(33), transport: 'stdio', command: 'x' })
  check('超长 serverName 被拒', r.ok === false)
  r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'a', transport: 'stdio', command: '   ' })
  check('缺少 command 被拒', r.ok === false && /command/.test(r.error))
  r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'a', transport: 'stdio', command: 'x', args: 'not-json' })
  check('非法 args JSON 被拒', r.ok === false && /args/.test(r.error))
  r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'a', transport: 'stdio', command: 'x', args: '{"a":1}' })
  check('args 非数组被拒', r.ok === false)
  r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'a', transport: 'stdio', command: 'x', env: '{"9BAD":"v"}' })
  check('非法 env 键被拒', r.ok === false && /env/.test(r.error))
  r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'a', transport: 'streamable-http', url: 'not a url' })
  check('非法 url 被拒', r.ok === false && /url/.test(r.error))
  r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'remote', transport: 'streamable-http', url: 'https://example.com/mcp', headers: 'bad-json' })
  check('非法 headers JSON 被拒', r.ok === false && /headers/.test(r.error))
  r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'remote', transport: 'streamable-http', url: 'https://example.com/mcp', headers: JSON.stringify({ Authorization: 'Bearer demo-value' }) })
  check('streamable-http 安装成功', r.ok === true && r.id === 'mcp-remote')
}

// ------------------------------------------------------------ 9. profile 层扫描与定向移除
section('profile 层扫描与定向移除')
{
  const profileDir = join(DSH_HOME, 'profiles', 'p1')
  mkdirSync(profileDir, { recursive: true })
  writeFileSync(join(profileDir, 'cordis.patch.yml'), [
    '- id: mcp-profile-only',
    '  name: "@deepseek-ai/dsh-mcp-client"',
    '  config:',
    '    serverName: profile-svc',
    '    transport: stdio',
    '    command: node',
    '    args: [server.js]',
  ].join('\n'))
  let local = await callRoute(handlers, '/plug-mcp/local')
  const row = local.mcp.find((m) => m.scope === 'profile:p1')
  check('发现 profile 层行', row !== undefined && row.serverName === 'profile-svc' && row.id === 'mcp-profile-only')
  let r = await callRoute(handlers, '/plug-mcp/remove', { id: 'mcp-profile-only' })
  check('跨层移除成功', r.ok === true && /p1/.test(r.file))
  check('profile 文件剩空数组', /^\[\]$/.test(readFileSync(join(profileDir, 'cordis.patch.yml'), 'utf8').trim()) === true)
  local = await callRoute(handlers, '/plug-mcp/local')
  check('profile 行消失', local.mcp.some((m) => m.scope === 'profile:p1') === false)
}

// ------------------------------------------------------------ 10. 移除与空数组回写
section('移除最后一个条目')
{
  let local = await callRoute(handlers, '/plug-mcp/local')
  check('移除前 home 有 2 行', local.mcp.filter((m) => m.scope === 'home').length === 2)
  let r = await callRoute(handlers, '/plug-mcp/remove', { id: 'mcp-remote' })
  check('移除 remote', r.ok === true)
  r = await callRoute(handlers, '/plug-mcp/remove', { id: 'mcp-fs' })
  check('移除最后一个', r.ok === true)
  const text = readFileSync(PATCH, 'utf8')
  const parsed = yaml.load(text, { schema: PATCH_SCHEMA })
  check('文件回写为空数组', Array.isArray(parsed) === true && parsed.length === 0)
  r = await callRoute(handlers, '/plug-mcp/remove', { id: 'mcp-fs' })
  check('重复移除报错', r.ok === false && /未找到/.test(r.error))
  const backups = existsSync(join(DSH_HOME, '.plug-mcp-backups')) ? readdirSync(join(DSH_HOME, '.plug-mcp-backups')).filter((f) => f.endsWith('.bak')) : []
  check('备份已产生', backups.length > 0)
}

// ------------------------------------------------------------ 11. 流式数组拒绝自动编辑
section('流式数组文件保护')
{
  writeFileSync(PATCH, '[{id: flow-entry, name: some-plugin}]\n')
  const r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'x', transport: 'stdio', command: 'x' })
  check('流式数组拒绝自动编辑', r.ok === false && /手工添加/.test(r.error))
  const local = await callRoute(handlers, '/plug-mcp/local')
  check('local 仍能列出不崩溃', local.ok === true)
  check('原文件未被修改', readFileSync(PATCH, 'utf8').startsWith('[{id: flow-entry') === true)
}

// ------------------------------------------------------------ 12. 损坏文件保护
section('损坏 YAML 保护')
{
  writeFileSync(PATCH, ':\n  - bad: [unclosed\n')
  const local = await callRoute(handlers, '/plug-mcp/local')
  check('local 跳过损坏文件', local.ok === true && local.mcp.length === 0)
  const r = await callRoute(handlers, '/plug-mcp/install', { serverName: 'x', transport: 'stdio', command: 'x' })
  check('安装拒绝写损坏文件', r.ok === false && /YAML/.test(r.error))
  check('损坏文件原样保留', readFileSync(PATCH, 'utf8').startsWith(':') === true)
  rmSync(PATCH, { force: true })
}

// ------------------------------------------------------------ 13. 代理设置
section('代理设置')
{
  let r = await callRoute(handlers, '/plug-mcp/proxy')
  check('初始直连', r.ok === true && r.proxy === '' && /未配置/.test(r.source))
  r = await callRoute(handlers, '/plug-mcp/proxy', { set: 'http://127.0.0.1:7890' })
  check('设置代理', r.ok === true && r.proxy === 'http://127.0.0.1:7890' && /持久设置/.test(r.source))
  const persisted = JSON.parse(readFileSync(join(DSH_HOME, 'plug-mcp.json'), 'utf8'))
  check('持久化到文件', persisted.proxy === 'http://127.0.0.1:7890')
  r = await callRoute(handlers, '/plug-mcp/proxy', { set: 'not a proxy' })
  check('非法格式被拒', r.ok === false && /格式/.test(r.error))
  r = await callRoute(handlers, '/plug-mcp/proxy', { set: 'socks5://127.0.0.1:1080' })
  check('socks5 合法', r.ok === true && r.proxy === 'socks5://127.0.0.1:1080')
  r = await callRoute(handlers, '/plug-mcp/proxy', { set: 'direct' })
  check('direct 强制直连', r.ok === true && r.proxy === '' && /强制直连/.test(r.source))
  r = await callRoute(handlers, '/plug-mcp/proxy', { clear: '1' })
  check('清除后回落', r.ok === true && /未配置/.test(r.source))
}

// ------------------------------------------------------------ 14. 代理来源优先级
section('代理来源优先级')
{
  process.env.DSH_PLUG_MCP_PROXY = 'http://env-proxy:1'
  const envCtx = makeCtx()
  mod.apply(envCtx.ctx, {})
  let r = await callRoute(envCtx.handlers, '/plug-mcp/proxy')
  check('环境变量生效', r.proxy === 'http://env-proxy:1' && /DSH_PLUG_MCP_PROXY/.test(r.source))
  delete process.env.DSH_PLUG_MCP_PROXY
  const cfgCtx = makeCtx()
  mod.apply(cfgCtx.ctx, { proxy: 'http://cfg-proxy:2' })
  r = await callRoute(cfgCtx.handlers, '/plug-mcp/proxy')
  check('插件配置生效', r.proxy === 'http://cfg-proxy:2' && /插件配置/.test(r.source))
  writeFileSync(join(DSH_HOME, 'plug-mcp.json'), JSON.stringify({ proxy: 'http://persist:3' }))
  const topCtx = makeCtx()
  mod.apply(topCtx.ctx, { proxy: 'http://cfg-proxy:2' })
  r = await callRoute(topCtx.handlers, '/plug-mcp/proxy')
  check('持久设置最优先', r.proxy === 'http://persist:3' && /持久设置/.test(r.source))
  rmSync(join(DSH_HOME, 'plug-mcp.json'), { force: true })
}

// ------------------------------------------------------------ 15. 联网用例
if (NET === true) {
  section('联网：搜索 / 详情 / 代理测试')
  if (TEST_PROXY !== '') {
    const rp = await callRoute(handlers, '/plug-mcp/proxy', { set: TEST_PROXY })
    check('测试代理已应用', rp.ok === true && rp.proxy === TEST_PROXY)
  }
  const r1 = await callRoute(handlers, '/plug-mcp/search', { topic: 'mcp-server' })
  check('搜索 mcp-server', r1.ok === true && r1.total > 0 && r1.repos.length > 0, JSON.stringify(r1).slice(0, 200))
  if (r1.ok === true && r1.repos.length > 0) {
    const target = r1.repos[0]
    const r2 = await callRoute(handlers, '/plug-mcp/repo', { fullName: target.fullName })
    check('仓库详情', r2.ok === true && r2.repo.fullName === target.fullName && Array.isArray(r2.candidates) === true, JSON.stringify(r2).slice(0, 300))
  }
  const r3 = await callRoute(handlers, '/plug-mcp/proxy-test')
  check('代理测试', r3.ok === true && typeof r3.latencyMs === 'number', JSON.stringify(r3).slice(0, 200))
}

// ------------------------------------------------------------ 清理
rmSync(DSH_HOME, { recursive: true, force: true })
console.log('')
console.log(passed + ' passed, ' + failed + ' failed' + (NET === false ? '（offline；--net 追加联网用例）' : ''))
process.exit(failed === 0 ? 0 : 1)
