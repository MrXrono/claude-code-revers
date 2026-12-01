// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import {
  Jt,
  ph,
  Ju,
  tM,
  a9o,
  Ion,
  Yn,
  sZ,
  CD,
  bo,
  w9o,
  p1t,
  qK,
} from "/$bunfs/root/chunk-146dcaqz.js";
import { xa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { pw } from "/$bunfs/root/chunk-0pz3wppe.js";
import { gM, An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { bv } from "/$bunfs/root/chunk-xqza341a.js";
import { fS, Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Ege, tr, Gi, Eu, fk } from "/$bunfs/root/chunk-w7t30t52.js";
import { Lqr, TL, DFt } from "/$bunfs/root/chunk-6n4d71ge.js";
import { fke, Pxn } from "/$bunfs/root/chunk-2h34ry6c.js";
import { nFt } from "/$bunfs/root/chunk-748k66eg.js";
import { Kn, Z5r } from "/$bunfs/root/chunk-tv3459zj.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
var T = /^([A-Za-z][A-Za-z0-9+.-]*):\/\/([^/?#]*)(.*)$/;
function A(e) {
  let n = e.match(T);
  if (!n) return e;
  let t = L(n, 1).toLowerCase();
  if (t === "http") t = "https";
  let o = L(n, 2)
    .toLowerCase()
    .replace(/:(?:443|80)$/, "")
    .replace(/\.(?=$|:\d+$)/, "");
  return `${t}://${o}${n[3] ?? ""}`;
}
function Eeo(e, n, t, o = "url") {
  if (e.size === 0) return null;
  let r = p1t(n),
    l = new Set([...w9o(n), r, `${r}/`]);
  if (typeof t === "string") l.add(sZ(t).trim());
  for (let [s, a] of e) {
    let i = s.indexOf(":");
    if (i <= 0) continue;
    let u = s.slice(0, i).trim(),
      c = s.slice(i + 1).trim();
    if (u !== o || c === "") continue;
    let d = CD(c.replace(/\*$/, ""));
    if (d?.slug === n.slug && d.env === n.env) return a;
    let f = new Set([c, A(c)]);
    for (let m of f) for (let g of l) if (gM(m, g)) return a;
  }
  return null;
}
function _(e) {
  let n = Yn(e),
    t = CD(e);
  return [
    ...(n !== null ? [n] : []),
    ...(t !== null && (n === null || n.slug !== t.slug || n.env !== t.env) ? [t] : []),
  ];
}
function R(e, n) {
  if (e.size === 0 || !De(n)) return null;
  let { url: t, type_url: o, from_url: r, files: l } = n,
    s =
      typeof l === "object" && l !== null && !Array.isArray(l)
        ? Object.values(l).map((i) => (De(i) ? i.artifact : void 0))
        : [],
    a = [
      [t, ["url"]],
      [o, ["url", "type_url"]],
      [r, ["url", "from_url"]],
      ...s.map((i) => [i, ["url", "from_url"]]),
    ];
  for (let [i, u] of a) {
    if (typeof i !== "string") continue;
    for (let c of _(i))
      for (let d of u) {
        let f = Eeo(e, c, i, d);
        if (f !== null) return f;
      }
  }
  return null;
}
var Szo = { comments: ph, data: Ju, check: tM };
function DRn(e, n) {
  let t = n?.action,
    o = typeof t === "string" && Object.hasOwn(fke, t) ? fke[t] : void 0;
  return o === void 0
    ? void 0
    : { tool: { name: Szo[o], ruleContentField: e.ruleContentField }, input: Pxn(o, n) };
}
function LRn(e, n, t, o) {
  let r = DRn(n, t);
  if (r === void 0) return null;
  return (o === "deny" ? tr(e, r.tool) : Gi(e, r.tool)) ?? Eu(e, r.tool, r.input, o);
}
function S3(e, n, t) {
  let o = DRn({ name: Jt }, n)?.tool.name;
  for (let r of [Jt, ...(o ? [o] : [])]) {
    let l = R(fk(e, r, t), n);
    if (l !== null) return l;
  }
  return null;
}
function wzo(e, n, t, o) {
  let r = DRn(n, t);
  return Eu(e, n, t, o) ?? (r === void 0 ? null : Eu(e, r.tool, r.input, o));
}
var y = { name: Kn, mcpInfo: void 0, ruleContentField: Z5r },
  Jwt = { name: Jt, mcpInfo: void 0, ruleContentField: a9o };
function p(e, n, t, o) {
  let r = n ?? Ion;
  return {
    webFetch: { url: e, prompt: r, offset: void 0 },
    artifact: {
      action: "read",
      url: e,
      prompt: r,
      ...(t !== void 0 && { page: t }),
      ...(o !== void 0 && { version: o }),
    },
  };
}
var p6s = new Set([
  "read",
  "read_db",
  "comments",
  "list_files",
  "read_file",
  "list_assets",
  "read_asset",
  "get_endpoints",
  "call_endpoint",
  "run_script",
]);
function QJt(e, n, t, o, r) {
  let l = r === void 0 ? null : Eu(e, y, p(t, r.prompt).webFetch, o);
  if (l !== null) return l;
  let s = fk(e, Kn, o);
  if (s.size === 0) return null;
  let a = new Set([new URL(bo(n)).hostname, new URL(p1t(n)).hostname]);
  if (typeof t === "string")
    try {
      a.add(new URL(t).hostname);
    } catch {}
  for (let i of a) {
    let u = nFt(s, `domain:${i}`);
    if (u !== void 0) return u;
  }
  return null;
}
function FI(e, n, t, o, r = {}) {
  let l = DRn({ name: Jt }, { action: r.action })?.tool.name,
    s = QJt(e, n, t, o, r.read);
  if (s !== null) return s;
  for (let a of [Jt, ...(l ? [l] : [])]) {
    let i = fk(e, a, o),
      u = Eeo(i, n, t) ?? (r.copySource === !0 ? Eeo(i, n, t, "from_url") : null);
    if (u !== null) return u;
  }
  return null;
}
function bzo(e) {
  if (!Ege.some((t) => (e.alwaysDenyRules[t]?.length ?? 0) > 0)) return e;
  let n = { ...e.alwaysDenyRules };
  for (let t of Ege) delete n[t];
  return { ...e, alwaysDenyRules: n };
}
function kzo(e, n, t, o) {
  let { action: r, ...l } = t;
  return (r === void 0 ? null : Eu(bzo(e), n, { action: r }, o)) ?? Eu(e, n, l, o);
}
function Jma(e, n, t, o, r = {}) {
  let l = bzo(e);
  return (
    (o === "deny" ? tr(l, Jwt) : Gi(l, Jwt)) ??
    kzo(e, Jwt, p(t, r.prompt, r.page, r.version).artifact, o) ??
    Eeo(fk(e, Jt, o), n, t)
  );
}
function m$(e, n, t, o, r) {
  let l = {
      ...r.fields,
      ...(r.read !== void 0
        ? p(t, r.read.prompt, r.read.page, r.read.version).artifact
        : { ...(typeof r.action === "string" && { action: r.action }), url: bo(n) }),
    },
    s = DRn(Jwt, l),
    a = bzo(e),
    i = (u) =>
      o === "deny" ? tr(a, u) : r.wholeToolAskAnswered === !0 && u.name === Jt ? null : Gi(a, u);
  return (
    i(Jwt) ??
    kzo(e, Jwt, l, o) ??
    (s === void 0 ? null : (i(s.tool) ?? kzo(e, s.tool, s.input, o))) ??
    FI(e, n, t, o, r)
  );
}
var m6s = [{ action: "list_files" }, { action: "list", fields: { scope: "files" } }];
function h6s(e, n, t, o) {
  for (let r of m6s) {
    let l = m$(e, n, t, o, { ...r, wholeToolAskAnswered: !0 });
    if (l !== null) return l;
  }
  return null;
}
function Xst(e) {
  return `the ${qK(An(e.ruleValue))} deny rule from ${pw(e.source)}`;
}
var HRn =
  'some tag-like sequences or line-opening turn markers in the copy below carry an inserted "\\"';
function q2r(e, n, t, o = {}) {
  let r = Y(e),
    l = { action: "read", read: o };
  return (
    P(e, n) &&
    !(bv(n.slug) && !xa(e.agentContext)) &&
    m$(r, n, t, "deny", l) === null &&
    m$(r, n, t, "ask", l) === null
  );
}
function P(e, n) {
  let { mode: t, modeBeforeRewrite: o } = Y(e);
  return t !== "plan" && ((t !== "auto" && o !== "auto") || TL(n) || DFt(n.slug));
}
function Qma(e, n, t, o = {}) {
  return Y(e).mode !== "dontAsk" && !fS(e) && q2r(e, n, t, o);
}
function Teo(e, n, t, o = {}) {
  return Lqr(e.artifactRegistries, n.slug) && q2r(e, n, t, o);
}
export {
  Eeo,
  Szo,
  DRn,
  LRn,
  S3,
  wzo,
  Jwt,
  p6s,
  QJt,
  FI,
  bzo,
  kzo,
  Jma,
  m$,
  m6s,
  h6s,
  Xst,
  HRn,
  q2r,
  Qma,
  Teo,
};
