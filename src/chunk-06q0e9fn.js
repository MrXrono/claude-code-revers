// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Cp } from "/$bunfs/root/chunk-09sg9z2y.js";
import { gM, GZo, NZ } from "/$bunfs/root/chunk-hh04f5zh.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { AH, Ui, Qx } from "/$bunfs/root/chunk-km97xqf9.js";
import { ro } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Eo, Kie } from "/$bunfs/root/chunk-f5webssj.js";
import { FQr, irn, kz, zd, C0a } from "/$bunfs/root/chunk-4c2bzs43.js";
import { Wn, Z7e, wdt, XLn, xEt, bdt, PD, e6, AQr, aoe } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { I1t } from "/$bunfs/root/chunk-pxm1nak9.js";
import { $n } from "/$bunfs/root/chunk-swy8w906.js";
import { Wf } from "/$bunfs/root/chunk-js1t4nw2.js";
import { oqr } from "/$bunfs/root/chunk-xpr6x0vd.js";
import { Yy } from "/$bunfs/root/chunk-b61y9gkf.js";
import { pcd, zze } from "/$bunfs/root/chunk-tnxbyfgh.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { To, go, ba, yer } from "/$bunfs/root/chunk-n6wq2tta.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { randomBytes as h } from "crypto";
var l = `zzwildcard${h(8).toString("hex")}zz`,
  C = `zzpunycode${h(8).toString("hex")}zz`,
  U = new Set(["http:", "https:", "ws:", "wss:", "ftp:", "file:"]);
function bjr(e, o) {
  let t = g(e.replaceAll("*", l), o),
    n;
  try {
    n = new URL(t);
  } catch {
    let r = t.replace(new RegExp(`:(?:${l}${o ? `|${o}` : ""})(?=[/?#]|$)`), ":0");
    if (r === t) return null;
    try {
      n = new URL(r);
    } catch {
      return null;
    }
  }
  if (R(n, o)) return null;
  let i = (r) => m(r).replaceAll(l, "*");
  return {
    protocol: i(n.protocol),
    hostname: i(n.hostname),
    username: i(n.username),
    password: i(n.password),
    port: i(n.port),
    pathname: i(n.pathname),
    search: i(n.search),
    hash: i(n.hash),
  };
}
function iAn(e, o) {
  if (o === "*") return !0;
  let t;
  try {
    t = new URL(e);
  } catch {
    return !1;
  }
  let n = g(o.replaceAll("*", l)),
    i = !1,
    r;
  try {
    r = new URL(n);
  } catch {
    let u = n.replace(new RegExp(`:${l}(?=[/?#]|$)`), ":0");
    if (u !== n)
      try {
        (r = new URL(u)), (i = !0);
      } catch {}
  }
  if (!r || R(r)) {
    let u = `${t.protocol}//${t.host}${t.pathname}${t.search}`;
    return GZo(o, u, "/");
  }
  if (r.protocol !== `${l}:` && r.protocol !== t.protocol) return !1;
  let c = t.hostname.replace(/\.$/, "").toLowerCase(),
    N = m(r.hostname).replace(/\.$/, "").toLowerCase().replaceAll(l, "*");
  if (!gM(N, c)) return !1;
  if (r.port === "" && r.hostname.includes(l)) i = !0;
  if (!i && r.port !== t.port) return !1;
  if ((r.pathname === "/" || r.pathname === "") && r.search === "" && !n.endsWith("/")) return !0;
  let b = m(r.pathname + r.search).replaceAll(l, "*");
  return gM(b, t.pathname + t.search);
}
function kjr(e, o) {
  if (iAn(e, o)) return !0;
  let t = URL.parse(e);
  if (t === null) return !1;
  (t.search = ""), (t.hash = "");
  let n = bjr(o),
    i = n !== null && n.search + n.hash === "" && !n.pathname.includes("*") ? n.pathname : "",
    r = i.slice(Cp(i, "/").length),
    c = Cp(t.href, "/");
  return [t.href, c, `${c}${r}`].some((T) => iAn(T, o));
}
function g(e, o) {
  return e.replace(/[a-z0-9-]+/gi, (t) =>
    /^xn--/i.test(t) && (t.includes(l) || (o && t.includes(o))) ? C + t : t,
  );
}
function m(e) {
  return e.replaceAll(C, "");
}
function R(e, o) {
  return (
    U.has(e.protocol) &&
    e.hostname
      .split(".")
      .some((t) => t.startsWith("xn--") && (t.includes(l) || (o && t.includes(o))))
  );
}
var a = "github",
  f = `mcp__${a}__`;
function p(e) {
  if (typeof e !== "string") return !1;
  let o = e.trim(),
    [t = ""] = o.split("*", 1);
  return o === `mcp__${a}` || o.startsWith(f) || (t !== o && f.startsWith(t));
}
var x = ["PreToolUse", "PermissionRequest"],
  H = /(?:^|[^A-Za-z])[a-z]{2}|_|\[|\(\?(?:<?!|i)/,
  v = 300,
  W = /^\^?mcp__(?!github__)[\w-]+?__[\w.*]*\$?$/;
function F(e) {
  if (!k(e)) return !1;
  let { matcher: o, hooks: t } = e,
    n = typeof o === "string" ? o : "",
    i = oqr(n);
  return (
    (i === void 0
      ? n.length > v || n.split("|").some((r) => H.test(r) && !W.test(r))
      : i.some((r) => r.startsWith(f))) ||
    (Array.isArray(t) && t.some((r) => k(r) && p(r.if)))
  );
}
function O(e, o) {
  if (!k(e)) return !1;
  let { serverName: t, serverUrl: n } = e;
  return t === a || (typeof n === "string" && o.some((i) => kjr(i, n)));
}
function G(e) {
  return k(e) && typeof e.serverUrl === "string" && e.serverUrl.includes("${");
}
function B(e, o) {
  if (e === void 0) return !1;
  let t = e.flatMap((n) => (k(n) && typeof n.serverUrl === "string" ? [n.serverUrl] : []));
  return t.length > 0 ? !t.some((n) => o.some((i) => iAn(i, n))) : !e.some((n) => O(n, o));
}
function N3l(e, o) {
  return e.some(
    (t) =>
      t?.permissions?.deny?.some(p) ||
      t?.permissions?.ask?.some(p) ||
      x.some((n) => t?.hooks?.[n]?.some(F)) ||
      t?.deniedMcpServers?.some((n) => O(n, o) || G(n)) ||
      B(t?.allowedMcpServers, o) ||
      t?.disableSideloadFlags === !0,
  );
}
var V = "tengu_buzzing_pelican",
  z = new Set([PD, e6]),
  K = "tengu_deep_dusk",
  j = "tengu_moored_plover",
  E = new Set([wdt, XLn, xEt]),
  Y = [...Z7e, bdt].map(aoe),
  q = "tengu_linen_heron",
  J = "tengu_nifty_teapot",
  I = new Set([
    "actions_get",
    "actions_list",
    "download_workflow_run_artifact",
    "get_check_run",
    "get_commit",
    "get_copilot_job_status",
    "get_file_contents",
    "get_job_logs",
    "get_label",
    "get_latest_release",
    "get_me",
    "get_release_by_tag",
    "get_tag",
    "get_workflow_run",
    "get_workflow_run_logs",
    "get_workflow_run_usage",
    "issue_read",
    "list_branches",
    "list_commits",
    "list_issue_types",
    "list_issues",
    "list_pull_requests",
    "list_releases",
    "list_tags",
    "list_workflow_jobs",
    "list_workflow_run_artifacts",
    "list_workflow_runs",
    "list_workflows",
    "pull_request_read",
  ]),
  Z = "tengu_woolly_glacier",
  P = new Set(irn.filter((e) => e !== FQr)),
  A = new Set([...(I1t.get(kz) ?? []).flatMap((e) => [...P].map((o) => go(e, o))), go(zd, C0a)]),
  Q = "tengu_copper_sundial";
function vbe(e, o, t = VJn) {
  if (e.mcpInfo === void 0) return !1;
  let n = Ui(e, o);
  return E1o(ba(e), n, o) || Qaa(e, o) || Zaa(e, o) || ela(e, o) || t(n, o);
}
function N2s(e, o, t) {
  return e.name === $n && Yy() && VJn(Ui(Qx(e, o), t), t);
}
function E1o(e, o, t) {
  let n = z.has(e) ? K : e.startsWith(AQr) ? j : void 0;
  return n !== void 0 && _(o, t) && X(n, { safe: !0 });
}
function Qaa(e, o) {
  let t = e.mcpInfo;
  return (
    t !== void 0 &&
    E.has(t.toolName) &&
    (t.docsConnector === !0 || t.serverIdStamp === bdt || M(t.serverName)) &&
    L(Ui(e, o), o)
  );
}
function F3l(e, o, t) {
  return (
    yer(e).some((n) => n.toolName !== void 0 && E.has(n.toolName) && M(n.serverName)) && L(o, t)
  );
}
function Zaa(e, o) {
  let t = e.mcpInfo;
  return (
    t !== void 0 && t.serverName === a && t.toolName !== "" && !I.has(t.toolName) && w(Ui(e, o), o)
  );
}
function $3l(e, o, t) {
  return (
    yer(e).some((n) => n.serverName === a && (n.toolName === void 0 || !I.has(n.toolName))) &&
    w(o, t)
  );
}
function ela(e, o) {
  let t = e.mcpInfo;
  return (
    t !== void 0 &&
    (A.has(ba(e)) || (t.serverIdStamp === kz && P.has(t.toolName))) &&
    D(Ui(e, o), o)
  );
}
function U3l(e, o, t) {
  return A.has(e) && D(o, t);
}
function B3l(e, o) {
  let t = e.mcpInfo;
  if (
    t !== void 0 &&
    Kie()?.computerToolCalled !== !0 &&
    (d(t.serverName) ||
      (E.has(t.toolName) &&
        o.some(
          (n) =>
            n.type === "assistant" &&
            n.message.content.some((i) => i.type === "tool_use" && d(To(i.name)?.serverName)),
        )))
  )
    Eo().computerToolCalled = !0;
}
function VJn(e, o) {
  return s.CLAUDE_CODE_REMOTE && y(e, o) && S(V, !1);
}
function Q7t(e, o) {
  return e.mcpInfo !== void 0 && F2s(ba(e), Ui(e, o), o);
}
function F2s(e, o, t) {
  return e === NZ && y(o, t);
}
function M(e) {
  let o = aoe(e);
  return Y.some((t) => o.includes(t));
}
function d(e) {
  return e === Wn || e === AH;
}
function L(e, o) {
  return (
    _(e, o) &&
    X(q, { safe: !0 }) &&
    (zze() ||
      pcd() ||
      Kie()?.computerToolCalled === !0 ||
      [o.alwaysAllowRules, o.alwaysAskRules, o.strippedDangerousRules ?? {}].some((t) =>
        Object.values(t).some((n) => n?.some((i) => d(To(i)?.serverName))),
      ) ||
      S(J, !1) === !0)
  );
}
function w(e, o) {
  return _(e, o) && S(Z, !1);
}
function D(e, o) {
  return _(e, o) && S(Q, !1);
}
function _(e, o) {
  return s.CLAUDE_CODE_REMOTE && ro(e, o.servedCall === !0);
}
function y(e, o) {
  return ro(e, o.servedCall === !0) && Wf(o.mode) === "arbiter";
}
export { bjr, iAn, kjr, N3l, vbe, N2s, E1o, Qaa, F3l, Zaa, $3l, ela, U3l, B3l, VJn, Q7t, F2s };
