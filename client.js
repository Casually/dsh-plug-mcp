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
			".mc-btn.primary{background:var(--dsw-alias-bg-base,#fff);border-color:var(--dsw-alias-border-l2,#bbb);color:var(--dsw-alias-label-primary,#111);font-weight:600;}",
			".mc-btn.primary:hover{border-color:var(--dsw-alias-label-primary,#111);}",
			".mc-btn.danger{color:var(--dsw-alias-state-error-primary,#d33);}",
			".mc-btn.ghost{background:transparent;border-color:transparent;color:var(--dsw-alias-label-secondary,#666);}",
			".mc-btn:disabled{opacity:.5;cursor:default;}",
			".mc-btn:active:not(:disabled){transform:translateY(1px);}",
			".mc-note{border:1px solid var(--dsw-alias-border-l1,#e5e5e5);border-radius:10px;background:var(--dsw-alias-bg-layer-1,#fff);padding:10px 14px;display:flex;flex-direction:column;gap:4px;}",
			".mc-muted{color:var(--dsw-alias-label-secondary,#777);font-size:12px;}",
			".mc-error{color:var(--dsw-alias-state-error-primary,#d33);background:rgba(192,57,43,.06);border:1px solid rgba(192,57,43,.25);border-radius:8px;padding:8px 12px;white-space:pre-wrap;word-break:break-all;}",
			".mc-success{color:var(--dsw-alias-state-success-primary,#2a9d4a);background:rgba(30,126,52,.07);border:1px solid rgba(30,126,52,.25);border-radius:8px;padding:8px 12px;white-space:pre-wrap;word-break:break-all;}",
			".mc-code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;background:var(--dsw-alias-bg-layer-2,#f7f7f7);border:1px solid var(--dsw-alias-border-l1,#eee);border-radius:6px;padding:2px 6px;word-break:break-all;}",
			".mc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px;}",
			".mc-card{border:1px solid var(--dsw-alias-border-l1,#ddd);border-radius:10px;background:var(--dsw-alias-bg-layer-1,#fff);padding:14px;display:flex;flex-direction:column;gap:8px;}",
			".mc-card-head{display:flex;gap:8px;align-items:center;}",
			".mc-avatar{width:22px;height:22px;border-radius:6px;flex:none;}",
			".mc-name{font-weight:600;font-size:13px;word-break:break-all;color:var(--dsw-alias-brand-primary,#4a6cf7);cursor:pointer;}",
			".mc-card-title{font-weight:600;font-size:13px;word-break:break-all;}",
			".mc-card-desc{color:var(--dsw-alias-label-secondary,#666);font-size:12px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;min-height:18px;}",
			".mc-badges{display:flex;gap:6px;flex-wrap:wrap;align-items:center;}",
			".mc-badge{font-size:11px;border:1px solid var(--dsw-alias-border-l1,#e0e0e0);border-radius:20px;padding:1px 8px;color:var(--dsw-alias-label-secondary,#666);background:var(--dsw-alias-bg-layer-2,#fafafa);white-space:nowrap;}",
			".mc-badge.warn{color:var(--dsw-alias-state-warn-primary,#c8860a);border-color:currentColor;}",
			".mc-badge.ok{color:var(--dsw-alias-state-success-primary,#2a9d4a);border-color:currentColor;}",
			".mc-pager{display:flex;gap:8px;align-items:center;justify-content:center;}",
			".mc-spacer{flex:1;}",
			".mc-overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:center;z-index:1200;padding:4vh 16px;animation:mc-fade .18s ease-out;}",
			".mc-modal{background:var(--dsw-alias-bg-layer-1,#fff);border:1px solid var(--dsw-alias-border-l1,#ddd);border-radius:14px;max-width:860px;width:100%;max-height:92vh;display:flex;flex-direction:column;box-shadow:0 16px 48px rgba(0,0,0,.28);animation:mc-pop .22s ease-out;}",
			".mc-modal.small{max-width:460px;}",
			"@keyframes mc-fade{from{opacity:0}to{opacity:1}}",
			"@keyframes mc-pop{from{opacity:0;transform:translateY(12px) scale(.985)}to{opacity:1;transform:none}}",
			".mc-modal-head{display:flex;flex-direction:column;gap:8px;padding:16px 20px 12px;border-bottom:1px solid var(--dsw-alias-border-l1,#eee);}",
			".mc-modal-body{overflow:auto;padding:16px 20px;display:flex;flex-direction:column;gap:14px;}",
			".mc-modal-foot{padding:12px 20px;border-top:1px solid var(--dsw-alias-border-l1,#eee);display:flex;gap:8px;align-items:center;flex-wrap:wrap;}",
			".mc-loading{display:flex;flex-direction:column;align-items:center;gap:12px;padding:48px 0;}",
			".mc-spin{width:34px;height:34px;border-radius:50%;border:3px solid var(--dsw-alias-border-l2,#bbb);border-top-color:var(--dsw-alias-label-primary,#111);animation:mc-rotate .9s linear infinite;}",
			"@keyframes mc-rotate{to{transform:rotate(360deg)}}",
			".mc-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;}",
			".mc-col{display:flex;flex-direction:column;gap:6px;}",
			".mc-label{font-size:12px;color:var(--dsw-alias-label-secondary,#666);}",
			".mc-textarea{width:100%;min-height:64px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;border:1px solid var(--dsw-alias-border-l1,#ddd);border-radius:8px;padding:7px 10px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#111);resize:vertical;}",
			".mc-readme{max-height:min(62vh,640px);overflow:auto;background:var(--dsw-alias-bg-layer-2,#f7f7f7);border:1px solid var(--dsw-alias-border-l1,#ddd);border-radius:8px;padding:14px;}",
			".mc-html{display:flex;flex-direction:column;gap:8px;}",
			".mc-html img,.mc-md img{max-width:100%;}",
			".mc-md{font-size:13px;line-height:1.65;word-break:break-word;color:var(--dsw-alias-label-primary,#222);}",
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
			".mc-md-table{border-collapse:collapse;margin:.6em 0;font-size:12px;display:block;overflow-x:auto;max-width:100%;}",
			".mc-md-table th,.mc-md-table td{border:1px solid var(--dsw-alias-border-l1,#ddd);padding:4px 10px;}",
			".mc-md-table th{background:var(--dsw-alias-bg-layer-1,#fff);}",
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
		// 迷你 Markdown → React 元素渲染器（与 dsh-plug-manager 同源）：不插入
		// 任何原始 HTML，文本一律经 React 转义，链接只放行 http(s)/锚点。
		// README 中的内联 / 块级 HTML 经 DOMParser 解析 + 白名单净化后转成
		// React 元素；支持链接图片 `[![alt](img)](url)`（徽章/统计图常用）。
		const MD_HEADING_RE = /^(#{1,6})\s+(.+?)\s*#*\s*$/;
		const MD_HR_RE = /^ {0,3}(?:-{3,}|\*{3,}|_{3,})\s*$/;
		const MD_FENCE_RE = /^(`{3,}|~{3,})\s*([A-Za-z0-9_+#.-]*)\s*$/;
		const MD_LIST_RE = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/;
		const MD_QUOTE_RE = /^ {0,3}>\s?(.*)$/;
		const MD_TABLE_SEP_RE = /^\s*\|?\s*:?-{2,}[^\s|]*\s*(\|\s*:?-{2,}[^\s|]*\s*)*\|?\s*$/;

		function mdSafeUrl(url) {
			if (typeof url !== "string") return null;
			const u = url.trim();
			if (/^https?:\/\//i.test(u)) return u;
			if (u.startsWith("#")) return u;
			return null;
		}

		function mdSplitTableRow(line) {
			let t = line.trim();
			if (t.startsWith("|")) t = t.slice(1);
			if (t.endsWith("|")) t = t.slice(0, -1);
			return t.split("|").map((c) => c.trim());
		}

		// ---- README 中的 HTML：DOMParser 解析 + 白名单净化后转 React 元素 ----
		const HTML_DROP_TAGS = { script: 1, style: 1, iframe: 1, frame: 1, frameset: 1, object: 1, embed: 1, link: 1, meta: 1, base: 1, form: 1, input: 1, textarea: 1, select: 1, button: 1, svg: 1, math: 1, template: 1, title: 1, noscript: 1, applet: 1, area: 1, map: 1 };
		const HTML_ALLOWED_TAGS = { a: 1, abbr: 1, b: 1, blockquote: 1, br: 1, caption: 1, center: 1, code: 1, dd: 1, del: 1, details: 1, div: 1, dl: 1, dt: 1, em: 1, figcaption: 1, figure: 1, h1: 1, h2: 1, h3: 1, h4: 1, h5: 1, h6: 1, hr: 1, i: 1, img: 1, ins: 1, kbd: 1, li: 1, mark: 1, ol: 1, p: 1, picture: 1, pre: 1, q: 1, s: 1, samp: 1, small: 1, source: 1, span: 1, strike: 1, strong: 1, sub: 1, summary: 1, sup: 1, table: 1, tbody: 1, td: 1, tfoot: 1, th: 1, thead: 1, tr: 1, u: 1, ul: 1, var: 1 };
		const HTML_VOID_TAGS = { br: 1, hr: 1, img: 1, source: 1 };
		const HTML_ALLOWED_ATTRS = { align: 1, alt: 1, colspan: 1, height: 1, rowspan: 1, start: 1, title: 1, valign: 1, width: 1 };
		const HTML_BLOCK_START_RE = /^\s*<(div|p|table|ul|ol|dl|blockquote|pre|figure|details|section|article|picture|center|summary|nav|header|footer|aside|main|h[1-6]|hr|br|img)([\s/>]|$)/i;

		function domNodeToReact(node, key, resolveImage) {
			if (node.nodeType === 3) {
				const text = node.nodeValue.replace(/\s+/g, " ");
				if (text === "" || text === " ") return null;
				return mdInline(text, key, resolveImage);
			}
			if (node.nodeType !== 1) return null;
			const tag = node.tagName.toLowerCase();
			if (HTML_DROP_TAGS[tag] === 1) return null;
			if (HTML_ALLOWED_TAGS[tag] !== 1) return domChildrenToReact(node, key, resolveImage);
			const props = { key };
			for (let ai = 0; ai < node.attributes.length; ai++) {
				const attr = node.attributes[ai];
				const name = attr.name.toLowerCase();
				const value = attr.value;
				if (typeof value !== "string" || value.length > 2000) continue;
				if (name === "href") {
					const u = mdSafeUrl(value);
					if (u !== null) props.href = u;
				} else if (name === "src") {
					const u = resolveImage(value);
					if (u !== null) props.src = u;
				} else if (HTML_ALLOWED_ATTRS[name] === 1 && value.length <= 200) {
					props[name] = value;
				}
			}
			if (tag === "a") {
				if (props.href === undefined) return domChildrenToReact(node, key, resolveImage);
				props.target = "_blank";
				props.rel = "noreferrer noopener";
			}
			if (tag === "img") {
				if (props.src === undefined) return null;
				props.loading = "lazy";
				return h("img", props);
			}
			if (HTML_VOID_TAGS[tag] === 1) return h(tag, props);
			return h(tag, props, domChildrenToReact(node, key, resolveImage));
		}
		function domChildrenToReact(parent, keyBase, resolveImage) {
			const out = [];
			for (let ni = 0; ni < parent.childNodes.length; ni++) {
				const converted = domNodeToReact(parent.childNodes[ni], keyBase + "-" + ni, resolveImage);
				if (converted !== null) out.push(converted);
			}
			return out;
		}
		function renderHtmlChunk(html, keyBase, resolveImage) {
			try {
				const doc = new DOMParser().parseFromString(html, "text/html");
				return domChildrenToReact(doc.body, keyBase, resolveImage);
			} catch (e) {
				return [html];
			}
		}

		function mdInline(text, keyBase, resolveImage) {
			const patterns = [
				{ re: /`([^`]+)`/, type: "code" },
				{ re: /\[!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/, type: "imglink" },
				{ re: /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/, type: "img" },
				{ re: /\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/, type: "link" },
				{ re: /\*\*([\s\S]+?)\*\*/, type: "bold" },
				{ re: /__([\s\S]+?)__/, type: "bold" },
				{ re: /~~([\s\S]+?)~~/, type: "strike" },
				{ re: /\*([^*\n]+)\*/, type: "italic" },
				{ re: /(^|[\s(])_([^_\n]+)_(?=[\s).,!?:;]|$)/, type: "italic2" },
				{ re: /<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s[^<>]*)?\s*\/?>/, type: "html" },
			];
			const nodes = [];
			let rest = text;
			let k = 0;
			while (rest.length > 0) {
				let best = null;
				for (const p of patterns) {
					const m = p.re.exec(rest);
					if (m !== null && (best === null || m.index < best.m.index || (m.index === best.m.index && m[0].length > best.m[0].length))) {
						best = { p, m };
					}
				}
				if (best === null) { nodes.push(rest); break; }
				const p = best.p;
				const m = best.m;
				if (m.index > 0) nodes.push(rest.slice(0, m.index));
				const kk = keyBase + "-" + (k++);
				let extraSkip = 0;
				if (p.type === "code") {
					nodes.push(h("code", { key: kk }, m[1]));
				} else if (p.type === "imglink") {
					const imgSrc = resolveImage(m[2]);
					const href = mdSafeUrl(m[3]);
					if (imgSrc !== null && href !== null) {
						nodes.push(h("a", { key: kk, href, target: "_blank", rel: "noreferrer noopener" }, h("img", { src: imgSrc, alt: m[1], loading: "lazy" })));
					} else if (imgSrc !== null) {
						nodes.push(h("img", { key: kk, src: imgSrc, alt: m[1], loading: "lazy" }));
					} else {
						nodes.push(m[1] !== "" ? m[1] : m[0]);
					}
				} else if (p.type === "img") {
					const src = resolveImage(m[2]);
					if (src !== null) nodes.push(h("img", { key: kk, src, alt: m[1], loading: "lazy" }));
					else nodes.push(m[1] !== "" ? m[1] : m[0]);
				} else if (p.type === "link") {
					const href = mdSafeUrl(m[2]);
					if (href !== null) nodes.push(h("a", { key: kk, href, target: "_blank", rel: "noreferrer noopener" }, mdInline(m[1], kk, resolveImage)));
					else nodes.push(m[1]);
				} else if (p.type === "bold") {
					nodes.push(h("strong", { key: kk }, mdInline(m[1], kk, resolveImage)));
				} else if (p.type === "strike") {
					nodes.push(h("del", { key: kk }, mdInline(m[1], kk, resolveImage)));
				} else if (p.type === "italic") {
					nodes.push(h("em", { key: kk }, mdInline(m[1], kk, resolveImage)));
				} else if (p.type === "html") {
					const tagNameMatch = /^<\/?([a-zA-Z][a-zA-Z0-9-]*)/.exec(m[0]);
					const tagName = tagNameMatch !== null ? tagNameMatch[1].toLowerCase() : "";
					const isClosing = m[0].charAt(0) === "<" && m[0].charAt(1) === "/";
					const selfClosing = /\/\s*>$/.test(m[0]) || HTML_VOID_TAGS[tagName] === 1;
					if (isClosing) {
						nodes.push(m[0]);
					} else if (selfClosing) {
						nodes.push(h(React.Fragment, { key: kk }, renderHtmlChunk(m[0], kk, resolveImage)));
					} else {
						const closeRe = new RegExp("</" + tagName + "\\s*>", "i");
						const after = rest.slice(m.index + m[0].length);
						const cm = closeRe.exec(after);
						if (cm !== null) {
							const chunk = m[0] + after.slice(0, cm.index) + cm[0];
							nodes.push(h(React.Fragment, { key: kk }, renderHtmlChunk(chunk, kk, resolveImage)));
							extraSkip = cm.index + cm[0].length;
						} else {
							nodes.push(h(React.Fragment, { key: kk }, renderHtmlChunk(m[0], kk, resolveImage)));
						}
					}
				} else {
					nodes.push(m[1]);
					nodes.push(h("em", { key: kk }, mdInline(m[2], kk, resolveImage)));
				}
				rest = rest.slice(m.index + m[0].length + extraSkip);
			}
			return nodes;
		}

		function mdBuildList(items, keyBase, resolveImage) {
			function build(from, indent) {
				const ordered = items[from].ordered;
				const lis = [];
				let idx = from;
				while (idx < items.length) {
					const it = items[idx];
					if (it.indent < indent) break;
					if (it.indent > indent) {
						const sub = build(idx, it.indent);
						if (lis.length === 0) lis.push(h("li", { key: keyBase + "-x" + idx }, sub.el));
						else {
							const last = lis[lis.length - 1];
							const prev = Array.isArray(last.props.children) ? last.props.children : [last.props.children];
							lis[lis.length - 1] = h("li", { key: last.key }, prev.concat(sub.el));
						}
						idx = sub.idx;
						continue;
					}
					lis.push(h("li", { key: keyBase + "-" + idx }, mdInline(it.text, keyBase + "-" + idx, resolveImage)));
					idx++;
				}
				return { el: h(ordered ? "ol" : "ul", { key: keyBase + "-l" + from }, lis), idx };
			}
			return build(0, items[0].indent).el;
		}

		function renderMarkdown(text, resolveImage) {
			const lines = String(text).split(/\r?\n/);
			const blocks = [];
			let i = 0;
			let key = 0;
			while (i < lines.length) {
				const line = lines[i];
				if (line.trim() === "") { i++; continue; }
				const fence = MD_FENCE_RE.exec(line);
				if (fence !== null) {
					const closer = new RegExp("^" + fence[1].slice(0, 3) + "+\\s*$");
					const buf = [];
					i++;
					while (i < lines.length && !closer.test(lines[i])) { buf.push(lines[i]); i++; }
					i++;
					blocks.push(h("pre", { key: "b" + (key++) }, h("code", null, buf.join("\n"))));
					continue;
				}
				const hd = MD_HEADING_RE.exec(line);
				if (hd !== null) {
					blocks.push(h("h" + hd[1].length, { key: "b" + (key++) }, mdInline(hd[2], "hd" + key, resolveImage)));
					i++;
					continue;
				}
				if (MD_HR_RE.test(line)) { blocks.push(h("hr", { key: "b" + (key++) })); i++; continue; }
				if (MD_QUOTE_RE.test(line)) {
					const buf = [];
					while (i < lines.length && lines[i].trim() !== "") {
						const qm = MD_QUOTE_RE.exec(lines[i]);
						if (qm === null) break;
						buf.push(qm[1]);
						i++;
					}
					blocks.push(h("blockquote", { key: "b" + (key++) }, renderMarkdown(buf.join("\n"), resolveImage)));
					continue;
				}
				if (line.indexOf("|") !== -1 && i + 1 < lines.length && lines[i + 1].indexOf("|") !== -1 && lines[i + 1].indexOf("-") !== -1 && MD_TABLE_SEP_RE.test(lines[i + 1])) {
					const header = mdSplitTableRow(line);
					i += 2;
					const rows = [];
					while (i < lines.length && lines[i].indexOf("|") !== -1 && lines[i].trim() !== "") { rows.push(mdSplitTableRow(lines[i])); i++; }
					blocks.push(h("table", { key: "b" + (key++), className: "mc-md-table" },
						h("thead", null, h("tr", null, header.map((c, ci) => h("th", { key: ci }, mdInline(c, "th" + key + "-" + ci, resolveImage))))),
						h("tbody", null, rows.map((r, ri) => h("tr", { key: ri }, r.map((c, ci) => h("td", { key: ci }, mdInline(c, "td" + key + "-" + ri + "-" + ci, resolveImage)))))),
					));
					continue;
				}
				if (MD_LIST_RE.test(line)) {
					const items = [];
					while (i < lines.length) {
						const m2 = MD_LIST_RE.exec(lines[i]);
						if (m2 === null) {
							if (/^\s{2,}\S/.test(lines[i]) && items.length > 0) {
								items[items.length - 1].text += " " + lines[i].trim();
								i++;
								continue;
							}
							break;
						}
						items.push({ indent: m2[1].replace(/\t/g, "  ").length, ordered: /^\d/.test(m2[2]), text: m2[3] });
						i++;
					}
					blocks.push(mdBuildList(items, "ls" + (key++), resolveImage));
					continue;
				}
				if (line.trim().startsWith("<!--")) {
					while (i < lines.length && lines[i].indexOf("-->") === -1) i++;
					i++;
					continue;
				}
				if (HTML_BLOCK_START_RE.test(line)) {
					const rootTagMatch = /^\s*<([a-zA-Z][a-zA-Z0-9-]*)/.exec(line);
					const rootTag = rootTagMatch !== null ? rootTagMatch[1].toLowerCase() : "";
					const chunk = [line];
					i++;
					if (HTML_VOID_TAGS[rootTag] !== 1 && /\/\s*>$/.test(line.trim()) === false && rootTag !== "") {
						const openRe = new RegExp("<" + rootTag + "(?=[\\s/>])", "gi");
						const closeRe = new RegExp("</" + rootTag + "\\s*>", "gi");
						let depth = 0;
						for (let ci = 0; ci < chunk.length; ci++) {
							depth += (chunk[ci].match(openRe) || []).length;
							depth -= (chunk[ci].match(closeRe) || []).length;
						}
						while (i < lines.length && depth > 0 && chunk.length < 400) {
							chunk.push(lines[i]);
							depth += (lines[i].match(openRe) || []).length;
							depth -= (lines[i].match(closeRe) || []).length;
							i++;
						}
					}
					blocks.push(h("div", { key: "b" + (key++), className: "mc-html" }, renderHtmlChunk(chunk.join("\n"), "html" + key, resolveImage)));
					continue;
				}
				const buf = [line];
				i++;
				while (i < lines.length && lines[i].trim() !== "" && !MD_HEADING_RE.test(lines[i]) && !MD_FENCE_RE.test(lines[i]) && !MD_HR_RE.test(lines[i]) && !MD_QUOTE_RE.test(lines[i]) && !MD_LIST_RE.test(lines[i]) && !HTML_BLOCK_START_RE.test(lines[i])) {
					buf.push(lines[i]);
					i++;
				}
				blocks.push(h("p", { key: "b" + (key++) }, mdInline(buf.join(" "), "p" + key, resolveImage)));
			}
			return h("div", { className: "mc-md" }, blocks);
		}

		function readmeResolveImage(repo) {
			return (src) => {
				if (/^https?:\/\//i.test(src)) return src;
				if (/^(data|javascript|vbscript):/i.test(src)) return null;
				if (src.startsWith("#")) return null;
				return "https://raw.githubusercontent.com/" + repo.fullName + "/" + repo.branch + "/" + src.replace(/^\.\//, "");
			};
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
			return h("div", { className: "mc-card" },
				h("div", { className: "mc-card-head" },
					repo.owner.avatar !== "" ? h("img", { className: "mc-avatar", src: repo.owner.avatar, alt: "" }) : null,
					h("span", { className: "mc-name", title: "查看详情", onClick: () => props.onOpen(repo.fullName) }, repo.fullName),
				),
				h("div", { className: "mc-card-desc" }, repo.description !== "" ? repo.description : "（无描述）"),
				h("div", { className: "mc-badges" },
					h("span", { className: "mc-badge" }, "★ " + repo.stars),
					repo.language !== "" ? h("span", { className: "mc-badge" }, repo.language) : null,
					repo.fork === true ? h("span", { className: "mc-badge" }, "fork") : null,
					repo.archived === true ? h("span", { className: "mc-badge warn" }, "已归档") : null,
					h("span", { className: "mc-badge" }, fmtDate(repo.updatedAt)),
				),
				h("div", { className: "mc-row" },
					h("button", { className: "mc-btn primary", onClick: () => props.onOpen(repo.fullName) }, "详情 / 安装"),
					h("a", { className: "mc-btn", href: repo.url, target: "_blank", rel: "noreferrer noopener" }, "GitHub ↗"),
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
					h("span", { className: "mc-spacer" }),
					h("button", { className: "mc-btn primary", disabled: busy === true, onClick: install }, busy === true ? "安装中…" : "安装 MCP 服务"),
				),
				h("div", { className: "mc-muted" },
					"安装 = 在 ", h("span", { className: "mc-code" }, props.homePatch ?? "$DSH_HOME/cordis.patch.yml"),
					" 追加一行 @deepseek-ai/dsh-mcp-client。DSH 热重载用户 patch 层，通常无需重启；每条 MCP 命令都是沙箱外的受信代码，只安装你信任的服务。"),
				message !== null ? h("div", { className: message.kind === "ok" ? "mc-success" : "mc-error" }, message.text) : null,
			);
		}

		// 详情获取：弹窗打开即显示加载过程，成功 / 失败都在弹窗内呈现。
		function useRepoDetail(fullName) {
			const [data, setData] = React.useState(null);
			const [error, setError] = React.useState("");
			React.useEffect(() => {
				let alive = true;
				setData(null);
				setError("");
				rpc("repo", { fullName })
					.then((r) => {
						if (!alive) return;
						if (r && r.ok === true) setData(r);
						else setError(r && r.error ? r.error : "加载仓库详情失败");
					})
					.catch((e) => { if (alive) setError(errMsg(e)); });
				return () => { alive = false; };
			}, [fullName]);
			return { data, error };
		}

		function DetailModal(props) {
			const fullName = props.fullName;
			const state = useRepoDetail(fullName);
			React.useEffect(() => {
				const onKey = (e) => { if (e.key === "Escape") props.onClose(); };
				window.addEventListener("keydown", onKey);
				return () => window.removeEventListener("keydown", onKey);
			}, []);
			let body;
			if (state.error !== "") {
				body = h("div", { className: "mc-error" }, "加载 GitHub 仓库详情失败：" + state.error);
			} else if (state.data === null) {
				body = h("div", { className: "mc-loading" },
					h("div", { className: "mc-spin" }),
					h("div", { className: "mc-muted" }, "正在加载仓库详情（元数据 / README / npm / PyPI 探测）…"));
			} else {
				const detail = state.data;
				const repo = detail.repo;
				body = h(React.Fragment, null,
					h("div", { className: "mc-badges" },
						h("span", { className: "mc-badge" }, "★ " + repo.stars),
						h("span", { className: "mc-badge" }, "派生 " + repo.forks),
						repo.license !== "" ? h("span", { className: "mc-badge" }, repo.license) : null,
						repo.archived === true ? h("span", { className: "mc-badge warn" }, "已归档") : null,
						repo.topics.map((t) => h("span", { className: "mc-badge", key: t }, t)),
					),
					repo.description !== "" ? h("div", { className: "mc-muted" }, repo.description) : null,
					h(McpInstallPanel, { detail, localMcp: props.localMcp, homePatch: props.homePatch, onChanged: props.onChanged }),
					h("hr", { style: { width: "100%", borderColor: "var(--dsw-alias-border-l1,#eee)" } }),
					detail.readme.text !== ""
						? h("div", { className: "mc-readme" }, renderMarkdown(detail.readme.text, readmeResolveImage(repo)))
						: h("div", { className: "mc-muted" }, "该仓库没有 README。"),
				);
			}
			return h("div", { className: "mc-overlay", onClick: props.onClose },
				h("div", { className: "mc-modal", onClick: (e) => e.stopPropagation() },
					h("div", { className: "mc-modal-head" },
						h("div", { className: "mc-row" },
							h("span", { className: "mc-card-title", style: { fontSize: 15 } }, fullName),
							h("span", { className: "mc-spacer" }),
							h("a", { className: "mc-btn", href: "https://github.com/" + fullName, target: "_blank", rel: "noreferrer noopener" }, "GitHub ↗"),
							h("button", { className: "mc-btn ghost", onClick: props.onClose }, "✕"),
						),
					),
					h("div", { className: "mc-modal-body" }, body),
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
			const [selected, setSelected] = React.useState(null);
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
					result !== null
						? h(React.Fragment, null,
							h("div", { className: "mc-muted" }, "共 " + result.total + " 个仓库（topic:" + result.topic + "，第 " + result.page + " 页）"),
							h("div", { className: "mc-grid" }, result.repos.map((repo) => h(RepoCard, { key: repo.fullName, repo, onOpen: setSelected }))),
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
						localMcp.map((row) => h("div", { className: "mc-card", key: row.scope + ":" + (row.id !== "" ? row.id : row.serverName) },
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

				selected !== null
					? h(DetailModal, {
						fullName: selected,
						localMcp,
						homePatch,
						onClose: () => setSelected(null),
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
