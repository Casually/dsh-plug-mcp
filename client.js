window.__ModuleLoader__.load({
	id: "dsh-plug-mcp",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		const React = require("react");
		const h = React.createElement;

		const CSS = [
			".mc-root{display:flex;flex-direction:column;gap:16px;padding:20px;max-width:980px;margin:0 auto;color:var(--dsw-alias-label-primary,#111);font-size:13px;line-height:1.5;}",
			".mc-toolbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;}",
			".mc-input{flex:1;min-width:160px;padding:7px 10px;border:1px solid var(--dsw-alias-border-l1,#ddd);border-radius:8px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#111);font-size:13px;outline:none;}",
			".mc-input:focus{border-color:var(--dsw-alias-brand-primary,#4a6cf7);}",
			".mc-input.small{flex:0 1 180px;min-width:120px;}",
			".mc-select{padding:7px 10px;border:1px solid var(--dsw-alias-border-l1,#ddd);border-radius:8px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#111);}",
			".mc-btn{padding:6px 12px;border:1px solid var(--dsw-alias-border-l1,#ddd);border-radius:8px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#111);cursor:pointer;font-size:12px;white-space:nowrap;text-decoration:none;display:inline-block;}",
			".mc-btn:hover{border-color:var(--dsw-alias-border-l2,#bbb);}",
			".mc-btn.primary{background:var(--dsw-alias-brand-primary,#4a6cf7);border-color:var(--dsw-alias-brand-primary,#4a6cf7);color:#fff;}",
			".mc-btn.primary:hover{opacity:.9;}",
			".mc-btn.danger{color:#c0392b;border-color:#e0b4ae;}",
			".mc-btn.ghost{background:transparent;border-color:transparent;color:var(--dsw-alias-label-secondary,#666);}",
			".mc-btn:disabled{opacity:.5;cursor:not-allowed;}",
			".mc-note{border:1px solid var(--dsw-alias-border-l1,#e5e5e5);border-radius:10px;background:var(--dsw-alias-bg-layer-1,#fff);padding:10px 14px;display:flex;flex-direction:column;gap:4px;}",
			".mc-muted{color:var(--dsw-alias-label-secondary,#777);font-size:12px;}",
			".mc-error{color:#c0392b;background:rgba(192,57,43,.06);border:1px solid rgba(192,57,43,.25);border-radius:8px;padding:8px 12px;white-space:pre-wrap;word-break:break-all;}",
			".mc-success{color:#1e7e34;background:rgba(30,126,52,.07);border:1px solid rgba(30,126,52,.25);border-radius:8px;padding:8px 12px;white-space:pre-wrap;word-break:break-all;}",
			".mc-code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;background:var(--dsw-alias-bg-layer-2,#f7f7f7);border:1px solid var(--dsw-alias-border-l1,#eee);border-radius:6px;padding:2px 6px;word-break:break-all;}",
			".mc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px;}",
			".mc-card{border:1px solid var(--dsw-alias-border-l1,#ddd);border-radius:10px;background:var(--dsw-alias-bg-layer-1,#fff);padding:14px;display:flex;flex-direction:column;gap:8px;cursor:pointer;transition:border-color .15s;}",
			".mc-card:hover{border-color:var(--dsw-alias-brand-primary,#4a6cf7);}",
			".mc-card.static{cursor:default;}",
			".mc-card.static:hover{border-color:var(--dsw-alias-border-l1,#ddd);}",
			".mc-card-head{display:flex;gap:8px;align-items:center;}",
			".mc-avatar{width:22px;height:22px;border-radius:6px;flex:none;}",
			".mc-card-title{font-weight:600;font-size:13px;word-break:break-all;}",
			".mc-card-desc{color:var(--dsw-alias-label-secondary,#666);font-size:12px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;min-height:18px;}",
			".mc-badges{display:flex;gap:6px;flex-wrap:wrap;align-items:center;}",
			".mc-badge{font-size:11px;border:1px solid var(--dsw-alias-border-l1,#e0e0e0);border-radius:20px;padding:1px 8px;color:var(--dsw-alias-label-secondary,#666);background:var(--dsw-alias-bg-layer-2,#fafafa);white-space:nowrap;}",
			".mc-badge.warn{color:#a06000;border-color:#e8cf9a;background:rgba(230,180,60,.1);}",
			".mc-badge.ok{color:#1e7e34;border-color:#b7dcbf;background:rgba(30,126,52,.08);}",
			".mc-pager{display:flex;gap:8px;align-items:center;justify-content:center;}",
			".mc-overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:1200;padding:24px;}",
			".mc-modal{background:var(--dsw-alias-bg-base,#fff);border-radius:14px;max-width:860px;width:100%;max-height:88vh;display:flex;flex-direction:column;box-shadow:0 18px 60px rgba(0,0,0,.3);animation:mc-pop .16s ease-out;}",
			".mc-modal.small{max-width:460px;}",
			"@keyframes mc-pop{from{transform:scale(.96);opacity:.4}to{transform:scale(1);opacity:1}}",
			".mc-modal-head{display:flex;flex-direction:column;gap:8px;padding:16px 20px 12px;border-bottom:1px solid var(--dsw-alias-border-l1,#eee);}",
			".mc-modal-body{overflow:auto;padding:16px 20px;display:flex;flex-direction:column;gap:14px;}",
			".mc-modal-foot{padding:12px 20px;border-top:1px solid var(--dsw-alias-border-l1,#eee);display:flex;gap:8px;align-items:center;flex-wrap:wrap;}",
			".mc-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;}",
			".mc-col{display:flex;flex-direction:column;gap:6px;}",
			".mc-label{font-size:12px;color:var(--dsw-alias-label-secondary,#666);}",
			".mc-textarea{width:100%;min-height:64px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;border:1px solid var(--dsw-alias-border-l1,#ddd);border-radius:8px;padding:7px 10px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#111);resize:vertical;}",
			".mc-md{font-size:13px;line-height:1.65;word-break:break-word;}",
			".mc-md h1{font-size:1.35em;margin:.6em 0 .4em;padding-bottom:.25em;border-bottom:1px solid var(--dsw-alias-border-l1,#e5e5e5);}",
			".mc-md h2{font-size:1.2em;margin:.7em 0 .4em;padding-bottom:.2em;border-bottom:1px solid var(--dsw-alias-border-l1,#e5e5e5);}",
			".mc-md h3{font-size:1.08em;margin:.6em 0 .3em;}",
			".mc-md h4,.mc-md h5,.mc-md h6{font-size:1em;margin:.5em 0 .3em;color:var(--dsw-alias-label-secondary,#555);}",
			".mc-md p{margin:.45em 0;}",
			".mc-md a{color:var(--dsw-alias-brand-primary,#4a6cf7);text-decoration:none;}",
			".mc-md a:hover{text-decoration:underline;}",
			".mc-md code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.92em;background:var(--dsw-alias-bg-layer-1,#fff);border:1px solid var(--dsw-alias-border-l1,#e5e5e5);border-radius:4px;padding:.08em .35em;}",
			".mc-md pre{background:var(--dsw-alias-bg-layer-1,#fff);border:1px solid var(--dsw-alias-border-l1,#e5e5e5);border-radius:8px;padding:10px;overflow:auto;margin:.5em 0;}",
			".mc-md pre code{background:transparent;border:none;padding:0;font-size:11px;white-space:pre;}",
			".mc-md blockquote{margin:.5em 0;padding:.2em .8em;border-left:3px solid var(--dsw-alias-border-l2,#ccc);color:var(--dsw-alias-label-secondary,#666);}",
			".mc-md ul,.mc-md ol{margin:.4em 0;padding-left:1.6em;}",
			".mc-md li{margin:.15em 0;}",
			".mc-md img{max-width:100%;border-radius:6px;margin:.2em 0;}",
			".mc-md hr{border:none;border-top:1px solid var(--dsw-alias-border-l1,#e5e5e5);margin:1em 0;}",
			".mc-section-title{font-size:13px;font-weight:600;display:flex;gap:8px;align-items:center;flex-wrap:wrap;}",
		].join("\n");

		function rpc(path, params) {
			const entries = [];
			if (params) {
				for (const key of Object.keys(params)) {
					const value = params[key];
					if (value === undefined || value === null || value === "") continue;
					entries.push(encodeURIComponent(key) + "=" + encodeURIComponent(String(value)));
				}
			}
			const url = "/plug-mcp/" + path + (entries.length > 0 ? "?" + entries.join("&") : "");
			return fetch(url, { headers: { accept: "application/json" } }).then((res) => {
				if (!res.ok) return { ok: false, error: "请求 /plug-mcp/" + path + " 返回 HTTP " + res.status };
				return res.json();
			});
		}

		function errMsg(error) {
			if (error === null || error === undefined) return "未知错误";
			if (typeof error === "string") return error;
			if (typeof error.message === "string") return error.message;
			return String(error);
		}

		function sanitizeServerName(name) {
			let out = String(name ?? "").trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+/, "");
			if (out === "") out = "mcp";
			return out.slice(0, 32);
		}

		function fmtDate(iso) {
			if (typeof iso !== "string" || iso === "") return "";
			return iso.slice(0, 10);
		}

		// ------------------------------------------------------- Markdown 渲染
		// 迷你 Markdown → React 元素渲染器：不插入任何原始 HTML，文本一律经
		// React 转义，链接只放行 http(s)/锚点，相对图片改写为 raw 地址。
		function mdSafeUrl(url, resolveImage) {
			if (typeof url !== "string") return null;
			const u = url.trim();
			if (/^https?:\/\//i.test(u)) return u;
			if (u.startsWith("#")) return u;
			if (resolveImage !== undefined) return resolveImage(u);
			return null;
		}

		const MD_INLINE_RE = /(`[^`\n]+`)|(\*\*[^*\n]+\*\*)|(\*[^*\s\n][^*\n]*\*)|(!\[[^\]\n]*\]\([^)\s]+\))|(\[[^\]\n]+\]\([^)\s]+\))/;

		function mdInline(text, keyBase, resolveImage) {
			const out = [];
			let rest = String(text);
			let key = 0;
			while (rest !== "") {
				const m = MD_INLINE_RE.exec(rest);
				if (m === null) { out.push(rest); break; }
				if (m.index > 0) out.push(rest.slice(0, m.index));
				const tok = m[0];
				const k = keyBase + "-" + (key++);
				if (tok.charAt(0) === "`") {
					out.push(h("code", { key: k }, tok.slice(1, -1)));
				} else if (tok.startsWith("**")) {
					out.push(h("strong", { key: k }, mdInline(tok.slice(2, -2), k, resolveImage)));
				} else if (tok.startsWith("![")) {
					const mm = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(tok);
					const u = mm !== null ? mdSafeUrl(mm[2], resolveImage) : null;
					if (u !== null) out.push(h("img", { key: k, src: u, alt: mm[1], loading: "lazy" }));
				} else if (tok.charAt(0) === "[") {
					const mm = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(tok);
					const u = mm !== null ? mdSafeUrl(mm[2], undefined) : null;
					if (u !== null) out.push(h("a", { key: k, href: u, target: "_blank", rel: "noreferrer noopener" }, mdInline(mm[1], k, resolveImage)));
					else out.push(tok);
				} else if (tok.charAt(0) === "*") {
					out.push(h("em", { key: k }, mdInline(tok.slice(1, -1), k, resolveImage)));
				} else {
					out.push(tok);
				}
				rest = rest.slice(m.index + tok.length);
			}
			return out;
		}

		function MdView(props) {
			const text = String(props.text ?? "");
			const resolveImage = props.resolveImage;
			const lines = text.split(/\r?\n/);
			const blocks = [];
			let i = 0;
			let key = 0;
			while (i < lines.length) {
				const line = lines[i];
				const trimmed = line.trim();
				const k = "b" + (key++);
				if (trimmed === "") { i += 1; continue; }
				const fence = /^(`{3,}|~{3,})\s*([A-Za-z0-9_+#.-]*)\s*$/.exec(trimmed);
				if (fence !== null) {
					const buf = [];
					i += 1;
					while (i < lines.length && !lines[i].trim().startsWith(fence[1])) { buf.push(lines[i]); i += 1; }
					i += 1;
					blocks.push(h("pre", { key: k }, h("code", null, buf.join("\n"))));
					continue;
				}
				const heading = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(trimmed);
				if (heading !== null) {
					const level = Math.min(heading[1].length, 4);
					blocks.push(h("h" + level, { key: k }, mdInline(heading[2], k, resolveImage)));
					i += 1;
					continue;
				}
				if (/^ {0,3}(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)) { blocks.push(h("hr", { key: k })); i += 1; continue; }
				if (/^ {0,3}>\s?/.test(line)) {
					const buf = [];
					while (i < lines.length && /^ {0,3}>\s?/.test(lines[i])) { buf.push(lines[i].replace(/^ {0,3}>\s?/, "")); i += 1; }
					blocks.push(h("blockquote", { key: k }, mdInline(buf.join(" "), k, resolveImage)));
					continue;
				}
				const listMatch = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/.exec(line);
				if (listMatch !== null) {
					const ordered = /^\d/.test(listMatch[2]);
					const items = [];
					while (i < lines.length) {
						const lm = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/.exec(lines[i]);
						if (lm === null) break;
						items.push(lm[3]);
						i += 1;
					}
					blocks.push(h(ordered ? "ol" : "ul", { key: k },
						items.map((item, idx) => h("li", { key: k + "-" + idx }, mdInline(item, k + "-" + idx, resolveImage)))));
					continue;
				}
				if (trimmed.startsWith("|")) {
					const buf = [];
					while (i < lines.length && lines[i].trim().startsWith("|")) { buf.push(lines[i].trim()); i += 1; }
					blocks.push(h("pre", { key: k }, h("code", null, buf.join("\n"))));
					continue;
				}
				const buf = [line];
				i += 1;
				while (i < lines.length && lines[i].trim() !== "" && !/^(#{1,6}\s|```|~~~| {0,3}>\s?|\s*([-*+]|\d{1,9}[.)])\s|\|)/.test(lines[i])) {
					buf.push(lines[i]);
					i += 1;
				}
				blocks.push(h("p", { key: k }, mdInline(buf.join(" "), k, resolveImage)));
			}
			return h("div", { className: "mc-md" }, blocks);
		}

		// ------------------------------------------------------------- 组件
		function ProxyPanel() {
			const [state, setState] = React.useState(null);
			const [value, setValue] = React.useState("");
			const [busy, setBusy] = React.useState(false);
			const [test, setTest] = React.useState("");
			const [error, setError] = React.useState("");

			function refresh() {
				rpc("proxy").then((r) => {
					if (r && r.ok) { setState(r); setError(""); }
					else setError(errMsg(r && r.error));
				}).catch((e) => setError(errMsg(e)));
			}
			React.useEffect(() => { refresh(); }, []);

			function applyProxy(clear) {
				setBusy(true); setError("");
				const params = clear === true ? { clear: "1" } : { set: value.trim() };
				rpc("proxy", params).then((r) => {
					setBusy(false);
					if (r && r.ok) { setState(r); setValue(""); }
					else setError(errMsg(r && r.error));
				}).catch((e) => { setBusy(false); setError(errMsg(e)); });
			}
			function testProxy() {
				setBusy(true); setTest(""); setError("");
				rpc("proxy-test").then((r) => {
					setBusy(false);
					if (r && r.ok === true) setTest("连通正常（" + r.latencyMs + "ms，" + r.source + "）");
					else setTest("连接失败：" + errMsg(r && r.error) + "（" + r.source + "）");
				}).catch((e) => { setBusy(false); setTest("连接失败：" + errMsg(e)); });
			}

			return h("div", { className: "mc-note" },
				h("div", { className: "mc-row" },
					h("span", { className: "mc-label" }, "GitHub 代理："),
					state !== null
						? h("span", { className: "mc-code" }, state.proxy === "" ? "直连" : state.proxy, "（" + state.source + "）")
						: h("span", { className: "mc-muted" }, "加载中…"),
					h("span", { className: "mc-muted" }, state !== null && state.curl === false ? "⚠ 宿主缺少 curl，代理不可用" : ""),
				),
				h("div", { className: "mc-row" },
					h("input", {
						className: "mc-input small",
						style: { flex: "1 1 260px" },
						placeholder: "http://127.0.0.1:7890（支持 http/https/socks5/socks5h/socks4；direct 强制直连）",
						value: value,
						onChange: (e) => setValue(e.target.value),
					}),
					h("button", { className: "mc-btn", disabled: busy, onClick: () => applyProxy(false) }, "应用"),
					h("button", { className: "mc-btn", disabled: busy, onClick: () => applyProxy(true) }, "清除"),
					h("button", { className: "mc-btn", disabled: busy, onClick: testProxy }, "测试连接"),
				),
				error !== "" ? h("div", { className: "mc-error" }, error) : null,
				test !== "" ? h("div", { className: "mc-muted" }, test) : null,
			);
		}

		function RepoCard(props) {
			const repo = props.repo;
			return h("div", { className: "mc-card", onClick: () => props.onOpen(repo) },
				h("div", { className: "mc-card-head" },
					repo.owner.avatar !== "" ? h("img", { className: "mc-avatar", src: repo.owner.avatar, alt: "" }) : null,
					h("span", { className: "mc-card-title" }, repo.fullName),
				),
				h("div", { className: "mc-card-desc" }, repo.description !== "" ? repo.description : "（无描述）"),
				h("div", { className: "mc-badges" },
					h("span", { className: "mc-badge" }, "★ " + repo.stars),
					repo.language !== "" ? h("span", { className: "mc-badge" }, repo.language) : null,
					repo.fork === true ? h("span", { className: "mc-badge" }, "fork") : null,
					repo.archived === true ? h("span", { className: "mc-badge warn" }, "已归档") : null,
					h("span", { className: "mc-badge" }, fmtDate(repo.updatedAt)),
				),
			);
		}

		function ConfirmDialog(props) {
			React.useEffect(() => {
				const onKey = (e) => { if (e.key === "Escape") props.onCancel(); };
				window.addEventListener("keydown", onKey);
				return () => window.removeEventListener("keydown", onKey);
			}, []);
			return h("div", { className: "mc-overlay", onClick: props.onCancel },
				h("div", { className: "mc-modal small", onClick: (e) => e.stopPropagation() },
					h("div", { className: "mc-modal-head" },
						h("div", { className: "mc-section-title" }, props.title),
						h("div", { className: "mc-muted", style: { whiteSpace: "pre-wrap" } }, props.message),
					),
					h("div", { className: "mc-modal-foot" },
						h("button", { className: "mc-btn danger", disabled: props.busy === true, onClick: props.onConfirm }, props.confirmLabel ?? "确认"),
						h("button", { className: "mc-btn", onClick: props.onCancel }, "取消"),
					),
				),
			);
		}

		function parseEnvText(text) {
			const out = {};
			for (const raw of String(text).split("\n")) {
				const line = raw.trim();
				if (line === "" || line.startsWith("#")) continue;
				const at = line.indexOf("=");
				if (at <= 0) throw new Error("env 行格式应为 KEY=VALUE：" + line);
				const key = line.slice(0, at).trim();
				if (!/^[A-Za-z_][A-Za-z0-9_]{0,63}$/.test(key)) throw new Error("env 变量名无效：" + key);
				out[key] = line.slice(at + 1).trim();
			}
			return out;
		}
		function parseHeadersText(text) {
			const out = {};
			for (const raw of String(text).split("\n")) {
				const line = raw.trim();
				if (line === "" || line.startsWith("#")) continue;
				const at = line.indexOf(":");
				if (at <= 0) throw new Error("headers 行格式应为 Key: Value：" + line);
				out[line.slice(0, at).trim()] = line.slice(at + 1).trim();
			}
			return out;
		}

		function McpInstallPanel(props) {
			const detail = props.detail;
			const candidates = Array.isArray(detail.candidates) ? detail.candidates : [];
			const existing = props.localMcp.map((row) => row.serverName);
			const defaultName = sanitizeServerName(detail.repo.fullName.split("/")[1] ?? "mcp");
			const [serverName, setServerName] = React.useState(defaultName);
			const [transport, setTransport] = React.useState("stdio");
			const [command, setCommand] = React.useState("");
			const [argsText, setArgsText] = React.useState("");
			const [envText, setEnvText] = React.useState("");
			const [url, setUrl] = React.useState("");
			const [headersText, setHeadersText] = React.useState("");
			const [replace, setReplace] = React.useState(false);
			const [busy, setBusy] = React.useState(false);
			const [message, setMessage] = React.useState(null);

			function applyCandidate(c) {
				setCommand(c.command);
				setArgsText(JSON.stringify(c.args ?? []));
				setTransport("stdio");
			}

			function install() {
				setMessage(null);
				let argsJson = "";
				if (transport === "stdio") {
					if (command.trim() === "") { setMessage({ kind: "error", text: "请填写启动命令（command）" }); return; }
					let args;
					try {
						args = argsText.trim() === "" ? [] : JSON.parse(argsText);
						if (!Array.isArray(args)) throw new Error("args 应为数组");
					} catch (e) {
						setMessage({ kind: "error", text: "args 不是有效的 JSON 数组：" + errMsg(e) });
						return;
					}
					argsJson = JSON.stringify(args);
				}
				let envJson = "";
				try {
					const env = parseEnvText(envText);
					if (Object.keys(env).length > 0) envJson = JSON.stringify(env);
				} catch (e) {
					setMessage({ kind: "error", text: errMsg(e) });
					return;
				}
				let headersJson = "";
				try {
					const headers = parseHeadersText(headersText);
					if (Object.keys(headers).length > 0) headersJson = JSON.stringify(headers);
				} catch (e) {
					setMessage({ kind: "error", text: errMsg(e) });
					return;
				}
				setBusy(true);
				rpc("install", {
					serverName: serverName.trim(),
					transport,
					command: command.trim(),
					args: argsJson,
					env: envJson,
					url: url.trim(),
					headers: headersJson,
					replace: replace === true ? "1" : undefined,
				}).then((r) => {
					setBusy(false);
					if (r && r.ok === true) { setMessage({ kind: "ok", text: r.message }); props.onChanged(); }
					else setMessage({ kind: "error", text: errMsg(r && r.error) });
				}).catch((e) => { setBusy(false); setMessage({ kind: "error", text: errMsg(e) }); });
			}

			return h(React.Fragment, null,
				candidates.length > 0 ? h("div", { className: "mc-col" },
					h("span", { className: "mc-section-title" }, "探测到的启动方式（点击填入）"),
					h("div", { className: "mc-row" },
						candidates.map((c, idx) => h("button", {
							key: idx,
							className: "mc-btn",
							title: c.note,
							onClick: () => applyCandidate(c),
						}, (c.command !== "" ? c.command + " " + c.args.join(" ") : "（源码运行）") + "　·　" + c.note)),
					),
				) : h("div", { className: "mc-muted" }, "未自动探测到启动方式——请在下方手工填写该 MCP 服务的连接参数。"),
				h("div", { className: "mc-col" },
					h("div", { className: "mc-row" },
						h("div", { className: "mc-col", style: { flex: "0 0 220px" } },
							h("span", { className: "mc-label" }, "服务名（serverName，工具前缀）"),
							h("input", { className: "mc-input", value: serverName, onChange: (e) => setServerName(e.target.value) }),
						),
						h("div", { className: "mc-col", style: { flex: "0 0 180px" } },
							h("span", { className: "mc-label" }, "传输方式"),
							h("select", { className: "mc-select", value: transport, onChange: (e) => setTransport(e.target.value) },
								h("option", { value: "stdio" }, "stdio（本地命令）"),
								h("option", { value: "streamable-http" }, "streamable-http（远程）"),
							),
						),
						existing.indexOf(serverName.trim()) !== -1
							? h("span", { className: "mc-badge warn" }, "同名服务已存在" + (replace === true ? "（将替换 home 层旧行）" : ""))
							: null,
					),
					transport === "stdio"
						? h(React.Fragment, null,
							h("div", { className: "mc-row" },
								h("div", { className: "mc-col", style: { flex: "0 0 220px" } },
									h("span", { className: "mc-label" }, "命令（command）"),
									h("input", { className: "mc-input", placeholder: "npx / uvx / docker / node…", value: command, onChange: (e) => setCommand(e.target.value) }),
								),
								h("div", { className: "mc-col", style: { flex: 1 } },
									h("span", { className: "mc-label" }, "参数（args，JSON 字符串数组）"),
									h("input", { className: "mc-input", placeholder: '["-y", "@scope/server-xxx"]', value: argsText, onChange: (e) => setArgsText(e.target.value) }),
								),
							),
							h("div", { className: "mc-col" },
								h("span", { className: "mc-label" }, "环境变量（每行 KEY=VALUE，可留空）"),
								h("textarea", { className: "mc-textarea", placeholder: "API_KEY=xxx", value: envText, onChange: (e) => setEnvText(e.target.value) }),
							),
						)
						: h(React.Fragment, null,
							h("div", { className: "mc-col" },
								h("span", { className: "mc-label" }, "服务地址（url）"),
								h("input", { className: "mc-input", placeholder: "https://example.com/mcp", value: url, onChange: (e) => setUrl(e.target.value) }),
							),
							h("div", { className: "mc-col" },
								h("span", { className: "mc-label" }, "请求头（每行 Key: Value，可留空）"),
								h("textarea", { className: "mc-textarea", placeholder: "Authorization: Bearer xxx", value: headersText, onChange: (e) => setHeadersText(e.target.value) }),
							),
						),
				),
				h("div", { className: "mc-row" },
					h("label", { className: "mc-muted" },
						h("input", { type: "checkbox", checked: replace, onChange: (e) => setReplace(e.target.checked) }),
						" 替换同名服务（若已存在）",
					),
					h("span", { style: { flex: 1 } }),
					h("button", { className: "mc-btn primary", disabled: busy === true, onClick: install }, busy === true ? "安装中…" : "安装 MCP 服务"),
				),
				h("div", { className: "mc-muted" },
					"安装 = 在 ", h("span", { className: "mc-code" }, props.homePatch ?? "$DSH_HOME/cordis.patch.yml"),
					" 追加一行 @deepseek-ai/dsh-mcp-client。DSH 热重载用户 patch 层，通常无需重启；每条 MCP 命令都是沙箱外的受信代码，只安装你信任的服务。"),
				message !== null ? h("div", { className: message.kind === "ok" ? "mc-success" : "mc-error" }, message.text) : null,
			);
		}

		function DetailModal(props) {
			const detail = props.detail;
			const repo = detail.repo;
			React.useEffect(() => {
				const onKey = (e) => { if (e.key === "Escape") props.onClose(); };
				window.addEventListener("keydown", onKey);
				return () => window.removeEventListener("keydown", onKey);
			}, []);
			const resolveImage = (u) => {
				if (/^https?:\/\//i.test(u)) return u;
				if (u.startsWith("#") || u.startsWith("data:")) return null;
				return "https://raw.githubusercontent.com/" + repo.fullName + "/" + repo.branch + "/" + u.replace(/^\.\//, "");
			};
			return h("div", { className: "mc-overlay", onClick: props.onClose },
				h("div", { className: "mc-modal", onClick: (e) => e.stopPropagation() },
					h("div", { className: "mc-modal-head" },
						h("div", { className: "mc-row" },
							h("span", { className: "mc-card-title", style: { fontSize: 15 } }, repo.fullName),
							h("span", { className: "mc-badge" }, "★ " + repo.stars),
							repo.license !== "" ? h("span", { className: "mc-badge" }, repo.license) : null,
							repo.archived === true ? h("span", { className: "mc-badge warn" }, "已归档") : null,
							h("span", { style: { flex: 1 } }),
							h("a", { className: "mc-btn", href: repo.url, target: "_blank", rel: "noreferrer noopener" }, "GitHub ↗"),
							h("button", { className: "mc-btn ghost", onClick: props.onClose }, "✕"),
						),
						repo.description !== "" ? h("div", { className: "mc-muted" }, repo.description) : null,
						repo.topics.length > 0 ? h("div", { className: "mc-badges" }, repo.topics.map((t) => h("span", { className: "mc-badge", key: t }, t))) : null,
					),
					h("div", { className: "mc-modal-body" },
						h(McpInstallPanel, { detail, localMcp: props.localMcp, homePatch: props.homePatch, onChanged: props.onChanged }),
						h("hr", { style: { width: "100%", borderColor: "var(--dsw-alias-border-l1,#eee)" } }),
						detail.readme.text !== ""
							? h(MdView, { text: detail.readme.text, resolveImage })
							: h("div", { className: "mc-muted" }, "该仓库没有 README。"),
					),
				),
			);
		}

		const TOPICS = ["mcp-server", "modelcontextprotocol"];

		function McpMarketplace() {
			const [view, setView] = React.useState("discover");
			const [topic, setTopic] = React.useState(TOPICS[0]);
			const [query, setQuery] = React.useState("");
			const [sort, setSort] = React.useState("");
			const [page, setPage] = React.useState(1);
			const [result, setResult] = React.useState(null);
			const [loading, setLoading] = React.useState(false);
			const [error, setError] = React.useState("");
			const [detail, setDetail] = React.useState(null);
			const [detailLoading, setDetailLoading] = React.useState(false);
			const [local, setLocal] = React.useState(null);
			const [confirm, setConfirm] = React.useState(null);
			const [busy, setBusy] = React.useState(false);
			const [message, setMessage] = React.useState(null);

			function refreshLocal() {
				rpc("local").then((r) => {
					if (r && r.ok === true) { setLocal(r); setError(""); }
					else setError(errMsg(r && r.error));
				}).catch((e) => setError(errMsg(e)));
			}
			React.useEffect(() => { refreshLocal(); }, []);

			function search(nextPage, overrides) {
				setLoading(true); setError("");
				const targetPage = nextPage !== undefined ? nextPage : 1;
				const o = overrides ?? {};
				rpc("search", {
					topic: o.topic ?? topic,
					query: query.trim(),
					sort,
					page: targetPage,
				}).then((r) => {
					setLoading(false);
					if (r && r.ok === true) { setResult(r); setPage(r.page); }
					else setError(errMsg(r && r.error));
				}).catch((e) => { setLoading(false); setError(errMsg(e)); });
			}
			React.useEffect(() => { search(1); }, []);

			function openRepo(repo) {
				setDetailLoading(true); setError("");
				rpc("repo", { fullName: repo.fullName }).then((r) => {
					setDetailLoading(false);
					if (r && r.ok === true) setDetail(r);
					else setError(errMsg(r && r.error));
				}).catch((e) => { setDetailLoading(false); setError(errMsg(e)); });
			}

			function act(fn) {
				setBusy(true); setMessage(null);
				fn().then((r) => {
					setBusy(false);
					setConfirm(null);
					if (r && r.ok === true) { setMessage({ kind: "ok", text: r.message }); refreshLocal(); }
					else setMessage({ kind: "error", text: errMsg(r && r.error) });
				}).catch((e) => { setBusy(false); setMessage({ kind: "error", text: errMsg(e) }); });
			}

			const localMcp = local !== null ? local.mcp : [];
			const homePatch = local !== null ? local.homePatch : undefined;
			const totalPages = result !== null ? Math.max(1, Math.ceil(Math.min(result.total, 1000) / result.perPage)) : 1;

			return h("div", { className: "mc-root" },
				h("div", { className: "mc-toolbar" },
					h("button", { className: "mc-btn" + (view === "discover" ? " primary" : ""), onClick: () => setView("discover") }, "发现"),
					h("button", { className: "mc-btn" + (view === "installed" ? " primary" : ""), onClick: () => setView("installed") }, "已安装"),
				),
				h(ProxyPanel, null),
				error !== "" ? h("div", { className: "mc-error" }, error) : null,
				message !== null ? h("div", { className: message.kind === "ok" ? "mc-success" : "mc-error" }, message.text) : null,

				view === "discover" ? h(React.Fragment, null,
					h("div", { className: "mc-toolbar" },
						h("select", { className: "mc-select", value: topic, onChange: (e) => { setTopic(e.target.value); setPage(1); search(1, { topic: e.target.value }); } },
							TOPICS.map((t) => h("option", { key: t, value: t }, "topic:" + t)),
						),
						h("input", {
							className: "mc-input",
							placeholder: "追加关键词（可选）…",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							onKeyDown: (e) => { if (e.key === "Enter") search(1); },
						}),
						h("select", { className: "mc-select", value: sort, onChange: (e) => setSort(e.target.value) },
							h("option", { value: "" }, "最佳匹配"),
							h("option", { value: "stars" }, "最多 Star"),
							h("option", { value: "updated" }, "最近更新"),
						),
						h("button", { className: "mc-btn primary", disabled: loading, onClick: () => search(1) }, loading ? "搜索中…" : "搜索"),
					),
					detailLoading === true ? h("div", { className: "mc-muted" }, "正在加载仓库详情…") : null,
					result !== null
						? h(React.Fragment, null,
							h("div", { className: "mc-muted" }, "共 " + result.total + " 个仓库（topic:" + result.topic + "，第 " + result.page + " 页）"),
							h("div", { className: "mc-grid" }, result.repos.map((repo) => h(RepoCard, { key: repo.fullName, repo, onOpen: openRepo }))),
							result.repos.length === 0 ? h("div", { className: "mc-muted" }, "没有匹配的仓库。") : null,
							h("div", { className: "mc-pager" },
								h("button", { className: "mc-btn", disabled: page <= 1 || loading, onClick: () => search(page - 1) }, "上一页"),
								h("span", { className: "mc-muted" }, page + " / " + totalPages),
								h("button", { className: "mc-btn", disabled: page >= totalPages || loading, onClick: () => search(page + 1) }, "下一页"),
							),
						)
						: (loading === false ? h("div", { className: "mc-muted" }, "点击「搜索」开始发现。") : null),
				) : h(React.Fragment, null,
					h("div", { className: "mc-note" },
						h("div", null, "DSH 主目录：", h("span", { className: "mc-code" }, local !== null ? local.dshHome : "…")),
						h("div", null, "MCP 配置：", h("span", { className: "mc-code" }, local !== null ? local.homePatch : "…"),
							h("span", { className: "mc-muted" }, "（home 层，作用于所有 profile；各 profile 自己的同名文件也会被列出）")),
						h("div", { className: "mc-muted" }, "MCP 配置为热重载：安装 / 移除后通常立即生效，无需重启。"),
					),
					h("div", { className: "mc-section-title" }, "MCP 服务（" + localMcp.length + "）",
						h("button", { className: "mc-btn", onClick: refreshLocal }, "刷新")),
					localMcp.length === 0
						? h("div", { className: "mc-muted" }, "尚未配置任何 MCP 服务。去「发现」搜索 topic:mcp-server 看看。")
						: null,
					h("div", { className: "mc-grid" },
						localMcp.map((row) => h("div", { className: "mc-card static", key: row.scope + ":" + (row.id !== "" ? row.id : row.serverName) },
							h("div", { className: "mc-card-head" },
								h("span", { className: "mc-card-title" }, row.serverName !== "" ? row.serverName : row.id),
							),
							h("div", { className: "mc-badges" },
								h("span", { className: "mc-badge" }, row.transport),
								h("span", { className: "mc-badge" }, row.scope === "home" ? "home 层" : row.scope),
								row.disabled === true ? h("span", { className: "mc-badge warn" }, "已禁用") : null,
							),
							row.transport === "stdio"
								? h("div", { className: "mc-code" }, [row.command].concat(row.args).join(" "))
								: h("div", { className: "mc-code" }, row.url),
							row.envKeys.length > 0 ? h("div", { className: "mc-muted" }, "env：" + row.envKeys.join("、")) : null,
							h("div", { className: "mc-row" },
								row.id !== ""
									? h("button", {
										className: "mc-btn danger",
										onClick: () => setConfirm({
											title: "移除 MCP 服务 " + (row.serverName !== "" ? row.serverName : row.id),
											message: "将从 " + row.path + " 删除条目 " + row.id + "。该服务的 mcp__* 工具将消失（热重载）。确认移除？",
											confirmLabel: "删除",
											run: () => rpc("remove", { id: row.id, scope: row.scope }),
										}),
									}, "移除")
									: h("span", { className: "mc-muted" }, "该条目没有 id，请手工编辑 patch 文件移除"),
							),
						))),
				),

				detail !== null
					? h(DetailModal, {
						detail,
						localMcp,
						homePatch,
						onClose: () => setDetail(null),
						onChanged: refreshLocal,
					})
					: null,
				confirm !== null
					? h(ConfirmDialog, {
						title: confirm.title,
						message: confirm.message,
						confirmLabel: confirm.confirmLabel,
						busy,
						onConfirm: () => act(confirm.run),
						onCancel: () => setConfirm(null),
					})
					: null,
			);
		}

		function apply(ctx) {
			ctx.effect(() => {
				const tag = document.createElement("style");
				tag.dataset.plugin = "dsh-plug-mcp";
				tag.dataset.pluginCss = "dsh-plug-mcp/marketplace.css";
				tag.textContent = CSS;
				document.head.appendChild(tag);
				return () => { tag.remove(); };
			}, "plug-mcp: css");
			const slots = ctx.get("slots");
			if (slots === undefined) return;
			slots.inject("settings.plugins.tab", () => slots.register(
				{ name: "settings.plugins.tab", id: "mcp-marketplace", order: 41, label: "MCP" },
				() => h(McpMarketplace, null),
			));
		}

		exports.apply = apply;
		return module.exports;
	}
});
