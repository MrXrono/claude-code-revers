// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { G_, UR } from "/$bunfs/root/chunk-3n1sb95q.js";
import { Wo, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i_e, Kc, o0, ap, FXe } from "/$bunfs/root/chunk-dp4gr656.js";
import { T1t } from "/$bunfs/root/chunk-nj56fbjs.js";
import { yMa, hk, ol, Tu } from "/$bunfs/root/chunk-amve48s7.js";
import { wt } from "/$bunfs/root/chunk-e94tej22.js";
import { nv, KBt, qvt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Etr, Hy, UH, S0, Mis, F, We, Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Fmd, wOe, Rt, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ru } from "/$bunfs/root/chunk-16659z4r.js";
import { lFn } from "/$bunfs/root/chunk-m9h4vw38.js";
import { Yl } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Py, _Ke } from "/$bunfs/root/chunk-we8hdwty.js";
import { Tr } from "/$bunfs/root/chunk-47fzd4y3.js";
import { hke } from "/$bunfs/root/chunk-a3zzgn1p.js";
import { K8e } from "/$bunfs/root/chunk-dndsed2h.js";
import { hs } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { g_, HG } from "/$bunfs/root/chunk-h3xamas4.js";
import { $n } from "/$bunfs/root/chunk-swy8w906.js";
import { nnd, fbt, ake } from "/$bunfs/root/chunk-2gj2hwj5.js";
import { Wd } from "/$bunfs/root/chunk-zma8mkdx.js";
import { mit } from "/$bunfs/root/chunk-1vf0th0c.js";
import { CQt } from "/$bunfs/root/chunk-rsm2np3b.js";
import { l6r } from "/$bunfs/root/chunk-kxvjrg72.js";
import { Z9, d$t, Yse } from "/$bunfs/root/chunk-t3j4zcrq.js";
import { y6r } from "/$bunfs/root/chunk-wnj5abtq.js";
import { vn } from "/$bunfs/root/chunk-tvkg5ts3.js";
import { Mo, han, Nae } from "/$bunfs/root/chunk-n6wq2tta.js";
import { k, De } from "/$bunfs/root/chunk-grpz3ary.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { C, No } from "/$bunfs/root/chunk-g9vxew3r.js";
function cto(e) {
  return `${G_}
${Mis(e)}
${UR}`;
}
var V = new RegExp(`^${Wo(G_)}
<${S0}>([^<
]*)</${S0}>
${Wo(UR)}
?$`);
function uto(e) {
  return V.exec(e)?.[1];
}
var L5s = `${Mis([Wd])}
The line above is a marker that the app adds for data handling. It does not mean that a tool ran or that earlier messages were summarized.`;
function aVr(e) {
  let n = e?.match(/^[a-z][a-z0-9+.-]*:\/\/([^/?#]*)/i)?.[1];
  return (
    e !== null && n !== void 0 && n !== "" && !n.includes("@") && !/[\\\u0000-\u001f\u007f]/.test(e)
  );
}
var j = 2048,
  K = 255,
  q = /^[!#-[\]-~]+$/,
  X = /^[A-Za-z0-9.:[\]-]+$/;
function A() {
  return s.CLAUDE_CODE_REMOTE === !0 && S("tengu_lazy_spindle", !1);
}
function I({ unansweredFlag: e = !1 } = {}) {
  return Ru() && S(Fmd, e) === !0 && Rt() && Yse();
}
function m2o() {
  return S("tengu_precious_ember", !0) && (d$t() || (We() && Z9() && A()));
}
function x(e) {
  let n = e.match(/^[a-z][a-z0-9+.-]*:\/\/([^/?#]*)/i)?.[1];
  if (!aVr(e) || n === void 0 || !X.test(n)) return;
  let t;
  try {
    t = new URL(e);
  } catch {
    return;
  }
  if (t.protocol !== "https:" || t.host !== n.toLowerCase().replace(/:443$/, "")) return;
  let o = `${t.origin}${t.pathname}`;
  return Buffer.byteLength(o, "utf8") <= j ? o : void 0;
}
function b(e) {
  return q.test(e) && Buffer.byteLength(e, "utf8") <= K ? e : void 0;
}
function lVr(e, n, t) {
  let o = typeof n === "string" && b(n) === n ? n : void 0,
    r = (o !== void 0 || n === void 0) && typeof e === "string" && x(e) === e ? e : void 0;
  return {
    ...(r !== void 0 && { url: r }),
    ...(o !== void 0 && { directory_entry: o }),
    ...(((t !== void 0 && t !== !1) ||
      (n !== void 0 && o === void 0) ||
      (e !== void 0 && r === void 0)) && { unresolved: !0 }),
  };
}
var L = new Ue(() => ({
  byConnector: new Map(),
  connectorByTool: new Map(),
  cloudFieldsByTool: new Map(),
  cloudFieldsByServer: new Map(),
  offeredFromMcp: new Set(),
  fieldsSentReported: !1,
  refusalsReported: new Set(),
}));
function Wtd(e) {
  try {
    let n = L.of(F()),
      t = new Set();
    for (let { id: o, url: r, directoryEntry: l, urlWithheld: _ } of e) {
      let y = l === void 0 ? void 0 : b(l),
        p = l !== void 0 && y === void 0,
        f = r === void 0 || p ? void 0 : x(r),
        m = r !== void 0 && !p && f === void 0;
      if (p) t.add("entry_refused");
      else if (m) t.add("url_refused");
      else if (_ === !0) t.add("url_withheld");
      if (l === void 0 && r === void 0 && _ !== !0) n.byConnector.delete(o);
      else
        n.byConnector.set(o, {
          ...(f !== void 0 && { url: f }),
          ...(y !== void 0 && { directory_entry: y }),
          ...((p || m || _ === !0) && { unresolved: !0 }),
        });
    }
    for (let o of t)
      if (!n.refusalsReported.has(o) && m2o())
        n.refusalsReported.add(o), a("api_tools_used_connector_fields", o);
  } catch (n) {
    i(n);
  }
}
function w(e, n, t) {
  if (e.serverProvenance !== "connector" || n === void 0 || !nnd(n)) return;
  if (e.serverUrl !== void 0) {
    if (!t.has(e.serverUrl)) t.set(e.serverUrl, fbt(x(e.serverUrl)));
    let o = t.get(e.serverUrl);
    if (o !== void 0) return { url: o };
  }
  return e.serverOrigin === "directory" || e.serverOrigin === "statsig"
    ? { unresolved: !0 }
    : void 0;
}
function Gtd(e, n = []) {
  try {
    let {
        connectorByTool: t,
        cloudFieldsByTool: o,
        cloudFieldsByServer: r,
        offeredFromMcp: l,
      } = L.of(F()),
      _ = A(),
      y = _ || I({ unansweredFlag: !0 }),
      p = new Map();
    for (let f of y ? n : [])
      r.set(
        f.name,
        f.config.scope === "claudeai" || (!_ && f.config.type !== "sdk")
          ? void 0
          : w(ake(f), f.name, p),
      );
    for (let { name: f, mcpInfo: m } of e) {
      if (m?.scope === "claudeai" && m.serverId !== void 0) t.set(f, m.serverId);
      else t.delete(f);
      if (m !== void 0) l.add(f);
      o.set(f, y && m !== void 0 && (_ || m.serverType === "sdk") ? w(m, m.serverName, p) : void 0);
    }
  } catch (t) {
    i(t);
  }
}
function rze(e, n, t) {
  try {
    let o = Ct();
    if (A()) o.record([han(e)]);
    if (n !== void 0) o.recordEvent(t, void 0, { server: n });
  } catch (o) {
    i(o);
  }
}
function J() {
  return Py() || _Ke() || nv() || wOe();
}
function ztd() {
  let e = L.of(F());
  if (e.fieldsSentReported) return;
  (e.fieldsSentReported = !0), c("api_tools_used_connector_fields");
}
function Ktd(e) {
  return L.peek(F())?.byConnector.get(e)?.directory_entry;
}
function Vtd(e) {
  let n = L.peek(F()),
    t = n?.connectorByTool.get(e),
    o = n?.cloudFieldsByTool.has(e) === !0,
    r =
      o || Nae({ name: e }).length !== 1
        ? []
        : [...(n?.cloudFieldsByServer ?? [])].filter(([m]) => e.startsWith(Mo(m))),
    l = r.length > 1,
    _ = A() || I(),
    y = !_ ? void 0 : o ? n?.cloudFieldsByTool.get(e) : r.length === 1 ? r[0]?.[1] : void 0,
    p = l && _ && r.some(([, m]) => m !== void 0),
    f = t !== void 0 ? n?.byConnector.get(t) : (y ?? (p ? { unresolved: !0 } : void 0));
  return f?.url !== void 0 && f.directory_entry === void 0 && J() ? void 0 : f;
}
function qtd(e) {
  return L.peek(F())?.offeredFromMcp.has(e) ?? !1;
}
function Ytd() {
  try {
    L.drop(F());
  } catch (e) {
    i(e);
  }
}
var qga = "PostCompact [",
  pit =
    "This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.";
function D(e) {
  return e.startsWith(`<${ap}>`) && e.includes(qga);
}
function h2o(e) {
  if (typeof e === "string") return D(e);
  if (!Array.isArray(e) || e.length !== 1) return !1;
  let n = e[0];
  return mit(n) && D(n.text);
}
var P = `(?:${Kc}
.*
)?`,
  B = `<${S0}>([^<]*)</${S0}>`,
  N = new RegExp(`^(${P}${Wo(pit)}

${P})(?:${Wo(G_)}
${B}
${Wo(UR)}|${B})
?`),
  Z = new RegExp(
    `(?:</(?:${FXe}|task-notification)>\\n|^[ \\t]*)<${S0}>([^<\\n]*)</${S0}>[ \\t]*$`,
    "gm",
  ),
  Q = `
${T1t}
`,
  ee = new Map([
    [wt, "frame"],
    [vn, "frame"],
    [Tr, "manifest"],
  ]);
function ne(e) {
  return hs(e) || e === K8e || e === $n;
}
var te = /^<system>authentic event nonces[^\n]*<\/system>\n/,
  oe = new RegExp(`^<${S0}>([^<]*)</${S0}>$`);
function Yga(e) {
  if (!k(e)) return [];
  let n = Array.isArray(e.toolsUsed)
    ? e.toolsUsed
    : k(e.inlineHandback) && Array.isArray(e.inlineHandback.toolsUsed)
      ? e.inlineHandback.toolsUsed
      : void 0;
  if (n !== void 0) return n.filter((o) => typeof o === "string").map(UH);
  let t = typeof e.toolsUsedLine === "string" ? oe.exec(e.toolsUsedLine)?.[1] : void 0;
  return t === void 0 ? [] : t.split(",").map(H).map(UH);
}
function tne(e) {
  return e.replaceAll(/<(?=\s*(?:\/\s*)?tools-used-before-summary\b)/gi, "&lt;");
}
function zP(e, n, t = !0, o = !1) {
  let r = new Set(),
    l = t !== !1,
    _ = l && hke(),
    y = l && (o || _),
    p = typeof t === "function" ? t : n,
    f = new Map(),
    m = new Map();
  for (let [W, u] of e.entries()) {
    let z =
      u.type === "user"
        ? [u, u.mcpSkillEntries]
        : u.type === "attachment" && u.attachment?.type === "invoked_skills"
          ? [u.attachment.skills, u.attachment.mcpSkillEntries]
          : [];
    for (let d of z.flat()) {
      let E = Object(d).mcpSkill?.serverName;
      if (typeof E === "string" && E !== "" && A()) O(r, han(E), n);
    }
    if (u.type === "attachment") {
      if (u.attachment?.type === "project_doc_reads" && (HG(u.attachment)?.length ?? 0) > 0)
        r.add(g_);
      if (
        (u.attachment?.type === "cowork_memory_context" &&
          u.attachment.prefetched === !0 &&
          typeof u.attachment.content === "string") ||
        (u.attachment?.type === "relevant_memories" && u.attachment.fromTools !== void 0)
      )
        r.add(l6r);
      if (
        u.attachment?.type === "skill_listing" &&
        typeof u.attachment.contentWithoutServedSkills === "string" &&
        A()
      ) {
        let d = new Set(No(u.attachment.names).filter((g) => g.indexOf(":") > 0)),
          E = new Set(Array.from(d, (g) => g.length)),
          T =
            d.size === 0
              ? []
              : u.attachment.contentWithoutServedSkills.split(`
`);
        for (let g of T) {
          if (!g.startsWith("- ")) continue;
          d.delete(g.slice(2));
          for (let R of [": ", " ("])
            for (let h = g.indexOf(R, 2); h !== -1; h = g.indexOf(R, h + 1))
              if (E.has(h - 2)) d.delete(g.slice(2, h));
        }
        for (let g of d) O(r, han(qe(g, ":")), n);
      }
      if (l) {
        O(r, ue(u.attachment), p);
        for (let { text: d, envelopeTag: E, position: T } of fe(u.attachment))
          v(d, E, T).forEach((g) => O(r, g, p));
      }
      continue;
    }
    if (u.type !== "user" && u.type !== "assistant") continue;
    let M = u.message?.content;
    if (u.type === "user") {
      let d = de(u, e[W + 1]);
      if (d !== void 0) {
        if (l) O(r, d, p);
        continue;
      }
    }
    let U = Array.isArray(M) ? M : [{ type: "text", text: M }];
    for (let d of U)
      if (uFt(d?.type) && typeof d.name === "string") {
        let E =
          d.type === "tool_use"
            ? Yl(d.name.trim())
            : AQt({ type: d.type, name: d.name, server_name: d.server_name });
        if (E === "") {
          if (o) r.add(Hy);
          continue;
        }
        let T = UH(E);
        if (d.type === "tool_use" && typeof d.id === "string") {
          if (
            (f.set(d.id, T),
            CQt.has(T) &&
              A() &&
              k(d.input) &&
              typeof d.input.server === "string" &&
              d.input.server !== "")
          )
            m.set(d.id, han(d.input.server));
        }
        if (d.type !== "tool_use" || n === void 0 || n(T)) r.add(T), r.add(lFn(T));
      } else if (
        u.type === "user" &&
        d?.type === "tool_result" &&
        typeof d.tool_use_id === "string" &&
        m.has(d.tool_use_id)
      ) {
        let E =
          U.length === 1 && k(u.toolUseResult)
            ? (u.toolUseResult.contents ?? u.toolUseResult.resources)
            : void 0;
        if (d.is_error !== !0 && d.content !== y6r && !(Array.isArray(E) && E.length === 0))
          O(r, m.get(d.tool_use_id) ?? "", n);
      } else if (o && uFt(d?.type)) r.add(Hy);
      else if (
        u.type === "user" &&
        u.isCompactSummary &&
        d?.type === "text" &&
        typeof d.text === "string"
      )
        O(r, me(d.text) ?? "", n);
      else if (u.type === "user" && l) {
        let E = G(u.origin);
        if (d?.type === "text" && typeof d.text === "string" && E !== void 0)
          v(d.text, E).forEach((T) => O(r, T, p));
        else if (d?.type === "tool_result" && typeof d.tool_use_id === "string") {
          let T = f.get(d.tool_use_id) ?? "",
            g = ee.get(T);
          if (g === "manifest" || (g === "frame" && y))
            for (let R of le(d))
              v(R, void 0, g).forEach((h) => O(r, g === "frame" && !_ ? Hy : h, p));
          else if (ne(T)) {
            for (let R of Yga(u.toolUseResult)) if (p === void 0 || p(R)) r.add(R), r.add(lFn(R));
          }
        }
      }
  }
  return [...r].sort();
}
function O(e, n, t) {
  for (let o of n.split(",")) {
    let r = H(o);
    if (r === "") continue;
    let l = UH(r);
    if (t === void 0 || t(l)) e.add(l), e.add(lFn(l));
  }
}
function uFt(e) {
  return e === "tool_use" || e === "server_tool_use" || e === "mcp_tool_use";
}
function AQt(e) {
  if (e.type !== "mcp_tool_use") return Yl(e.name.trim());
  let n = typeof e.server_name === "string" ? e.server_name.trim() : "",
    t = e.name.trim();
  return n === "" || t === "" ? Hy : `${n}:${t}`;
}
var re = new RegExp(`^<${S0}>([^<\\n]*)</${S0}>\\n`),
  se = new Set(["web_search", "web_search_fast"]);
function ie(e) {
  if (
    e.type !== "user" ||
    e.isMeta !== !0 ||
    e.origin !== void 0 ||
    e.queueTranscriptOnly !== !0 ||
    e.queueSkipAttachments !== !0 ||
    (e.clientPlatform !== "claude_code_cli" && e.clientPlatform !== "claude_code_vscode")
  )
    return;
  let n = e.message?.content,
    t = Array.isArray(n) ? n[0] : null,
    o = t?.type === "text" ? t.text : n;
  return typeof o === "string" ? re.exec(o)?.[1] : void 0;
}
function Xtd(e) {
  let n = new Set();
  return (
    O(n, e.flatMap((t) => ie(t) ?? []).join(",")), [...n].filter((t) => !se.has(t.toLowerCase()))
  );
}
function H(e) {
  return e.replace(/^ +| +$/g, "");
}
function de(e, n) {
  if (
    e.type !== "user" ||
    e.isMeta !== !0 ||
    e.turnCompanion !== !0 ||
    e.origin !== void 0 ||
    e.sourceToolUseID !== void 0 ||
    e.sourceToolAssistantUUID !== void 0 ||
    n?.type !== "user" ||
    n.origin === void 0
  )
    return;
  let t = e.message?.content,
    o = Array.isArray(t) && t.length === 1 ? t[0] : null,
    r = typeof t === "string" ? t : o?.type === "text" ? o.text : void 0;
  return typeof r === "string" ? uto(r) : void 0;
}
function ue(e) {
  let n = De(e) ? e : null;
  return n?.type === "queued_command" && Array.isArray(n.toolsUsedDelta)
    ? n.toolsUsedDelta
        .filter((t) => typeof t === "string")
        .map(UH)
        .join(",")
    : "";
}
function fe(e) {
  let n = De(e) ? e : null;
  if (n?.type === "queued_command" && typeof n.prompt === "string") {
    let t = G(ae(e));
    return t === void 0 ? [] : [{ text: n.prompt, envelopeTag: t }];
  }
  if (n?.type === "poll_events" && Array.isArray(n.toolsUsed))
    return [
      {
        text: nne(n.toolsUsed.filter((t) => typeof t === "string")).trimEnd(),
        position: "manifest",
      },
    ];
  return [];
}
function le(e) {
  if (typeof e?.content === "string") return [e.content];
  if (Array.isArray(e?.content))
    return e.content.flatMap((n) =>
      n?.type === "text" && typeof n.text === "string" ? [n.text] : [],
    );
  return [];
}
function G(e) {
  if (e?.kind === "task-notification") return "task-notification";
  if (e?.kind === "peer" && e.senderTaskId !== void 0) return FXe;
  return;
}
function ae(e) {
  let n = e;
  if (n?.type !== "queued_command") return;
  return n.commandMode === "task-notification" && n.origin === void 0
    ? { kind: "task-notification" }
    : n.origin;
}
function v(e, n, t = "frame") {
  let o = `
${e}`.indexOf(Q),
    r = n === void 0 ? void 0 : `</${n}>`,
    l = r === void 0 ? -1 : e.lastIndexOf(r),
    _ = [];
  for (let y of e.matchAll(Z)) {
    let p = y[0].startsWith("</"),
      f;
    if (r !== void 0)
      f =
        p &&
        y.index === l &&
        y[0].startsWith(`${r}
`);
    else if (p) f = !1;
    else if (t === "frame") f = o !== -1 && y.index < o;
    else f = y.index === (te.exec(e)?.[0].length ?? 0);
    if (f) _.push(y[1]);
  }
  return _;
}
function nne(e = []) {
  return `${Mis(e)}
`;
}
function sze(e, n = [], t = []) {
  let o = C([...zP(e, void 0, !0, !0), ...t.map(UH)]).sort();
  return (
    (o.length > 0 ? nne(o) : "") +
    (n.includes(hk) || qvt(e, hk)
      ? `${hk}
`
      : "") +
    (n.includes(Kc) || KBt(e) ? o0 : "")
  );
}
var ce = new RegExp(`</?(?:${S0}|${i_e}|${yMa})\\b`, "i");
function dVr(e) {
  return ce.test(e);
}
var Y = `(?:${Etr.source.replace(/^\^|\$$/g, "")})`,
  pe = new RegExp(`^(?:${Y}(?:, ${Y})*)?$`);
function Jtd(e) {
  return e.replace(N, (n, t, o, r) => {
    let l = r ?? o ?? "";
    return o !== void 0 && pe.test(o)
      ? t
      : l
        ? `${t}Tools called before this summary: ${l}
`
        : t;
  });
}
function Qtd(e, [n = "", ...t]) {
  let o = N.exec(e)?.[0] ?? "",
    r = [n.replace(N, ""), ...t].map(tne),
    l = Tu(
      ol(e),
      o +
        r.join(`
`),
    );
  return r.with(0, o + l + r[0]);
}
function me(e) {
  let n = e.match(N);
  return n === null ? void 0 : (n[2] ?? n[3]);
}
export {
  cto,
  uto,
  L5s,
  aVr,
  m2o,
  lVr,
  Wtd,
  Gtd,
  rze,
  ztd,
  Ktd,
  Vtd,
  qtd,
  Ytd,
  qga,
  pit,
  h2o,
  Yga,
  tne,
  zP,
  uFt,
  AQt,
  Xtd,
  nne,
  sze,
  dVr,
  Jtd,
  Qtd,
};
