// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { sqe } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { D_e } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { vd } from "/$bunfs/root/chunk-xs6bnakv.js";
import { FL } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Xne } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { k3r } from "/$bunfs/root/chunk-88t0xg7c.js";
import { l7, f9e, mat } from "/$bunfs/root/chunk-kbbmkpst.js";
import { aEo } from "/$bunfs/root/chunk-xtz2tqjr.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { sl } from "/$bunfs/root/chunk-x83fnzv5.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { isAbsolute as j } from "path";
function l(t) {
  return Yt(t) ? mat(t) : l7(vd(t), t);
}
function a() {
  return { sources: R(), read: vd, rules: l };
}
var R = () => {
  let { gateProject: t } = f9e(),
    e = FL({ onIndeterminate: "tracked" });
  return [
    ...(t ? [["projectSettings", ".claude/settings.json"]] : []),
    ...(e ? [["localSettings", ".claude/settings.local.json"]] : []),
  ];
};
function rhs(t) {
  if (t === null) return !1;
  if (t.statusLine) return !0;
  if (t.fileSuggestion) return !0;
  if (t.subagentStatusLine) return !0;
  if (!t.hooks) return !1;
  for (let e of Object.values(t.hooks)) if (e.length > 0) return !0;
  return !1;
}
function jcr(
  t = {
    sources: [
      ["projectSettings", ".claude/settings.json"],
      ["localSettings", ".claude/settings.local.json"],
    ],
    read: vd,
    rules: l,
  },
  e = ke(),
) {
  let o = [];
  for (let [s, i] of t.sources) if (rhs(t.read(s))) o.push(i);
  let r = k3r(e);
  if (r !== null) o.push(Xne(r));
  return o;
}
function Fwo(t = a(), e = ke()) {
  return C([...t.sources.filter(([o]) => t.read(o) !== null).map(([, o]) => o), ...jcr(t, e)]);
}
function aEi(t, e, { backstop: o }) {
  let r = e.some(aEo) ? [".claude/agents"] : [];
  if (o) return r;
  let s = t.filter(aEo);
  return [
    ...jcr(a()),
    ...(s.some((i) => !g(i)) ? [".claude/skills"] : []),
    ...(s.some(g) ? [".claude/commands"] : []),
    ...r,
  ];
}
function g(t) {
  return t.type === "prompt" && t.loadedFrom === "commands_DEPRECATED";
}
function p(t) {
  return t.some(
    (e) =>
      e.ruleBehavior === "allow" &&
      (e.ruleValue.toolName === Ee || e.ruleValue.toolName.startsWith(Ee + "(")),
  );
}
var x = /[\x00-\x1f\x7f-\x9f\u2028\u2029]|\p{Cf}/gu,
  f = 60;
function shs(t) {
  let e = sqe(t).replace(x, "").trim();
  return e.length > f ? `${ne(e, f)}\u2026` : e;
}
var y = new Set([
  Ee,
  "PowerShell",
  "Write",
  "Edit",
  "MultiEdit",
  "NotebookEdit",
  "WebFetch",
  "WebSearch",
]);
function S(t) {
  let { toolName: e, ruleContent: o } = t.ruleValue,
    r = y.has(e) || e.startsWith("mcp__"),
    s = o === void 0;
  if (r) return s ? 0 : 1;
  return s ? 2 : 3;
}
function Zjn(t = a()) {
  let e = [],
    o = [];
  for (let [c, n] of t.sources) {
    let u = t.rules(c).filter((h) => h.ruleBehavior === "allow");
    if (u.length > 0) e.push(n), o.push(...u);
  }
  let r = o.length;
  o.sort((c, n) => S(c) - S(n));
  let s = new Set(),
    i = [];
  for (let c of o) {
    let n = shs(An(c.ruleValue));
    if (n.length > 0 && !s.has(n)) s.add(n), i.push(n);
  }
  return { rules: i, sources: e, rawCount: r };
}
function d(t) {
  if (j(t) || t.startsWith("~")) return 0;
  if (t.includes("..")) return 1;
  return 2;
}
function eWn(t = a()) {
  let e = [],
    o = [];
  for (let [c, n] of t.sources) {
    let u = t.read(c)?.permissions?.additionalDirectories ?? [];
    if (u.length > 0) e.push(n), o.push(...u);
  }
  let r = o.length,
    s = new Set(),
    i = [];
  for (let c of o) {
    let n = shs(c);
    if (n.length > 0 && !s.has(n)) s.add(n), i.push(n);
  }
  return (i.sort((c, n) => d(c) - d(n)), { dirs: i, sources: e, rawCount: r });
}
function lEi() {
  let t = [],
    e = l("projectSettings");
  if (p(e)) t.push(".claude/settings.json");
  let o = l("localSettings");
  if (p(o)) t.push(".claude/settings.local.json");
  return t;
}
function av(t, e) {
  if (t.length === 0) return "";
  let o = e === 0 ? void 0 : e;
  if (!o || t.length <= o) {
    if (t.length === 1 && t[0] !== void 0) return t[0];
    if (t.length === 2) return `${t[0]} and ${t[1]}`;
    let i = sl(t);
    return `${t.slice(0, -1).join(", ")}, and ${i}`;
  }
  let r = t.slice(0, o),
    s = t.length - o;
  if (r.length === 1) return `${r[0]} and ${s} more`;
  return `${r.join(", ")}, and ${s} more`;
}
function ihs(t) {
  return !!t?.otelHeadersHelper;
}
function dEi() {
  let t = [],
    e = vd("projectSettings");
  if (ihs(e)) t.push(".claude/settings.json");
  let o = vd("localSettings");
  if (ihs(o)) t.push(".claude/settings.local.json");
  return t;
}
function $wo() {
  let t = [];
  if (vd("projectSettings")?.autoMemoryDirectory !== void 0) t.push(".claude/settings.json");
  if (vd("localSettings")?.autoMemoryDirectory !== void 0) t.push(".claude/settings.local.json");
  return t;
}
function ahs(t) {
  return !!t?.apiKeyHelper;
}
function cEi() {
  let t = [],
    e = vd("projectSettings");
  if (ahs(e)) t.push(".claude/settings.json");
  let o = vd("localSettings");
  if (ahs(o)) t.push(".claude/settings.local.json");
  return t;
}
function lhs(t) {
  return !!(t?.awsAuthRefresh || t?.awsCredentialExport);
}
function uEi() {
  let t = [],
    e = vd("projectSettings");
  if (lhs(e)) t.push(".claude/settings.json");
  let o = vd("localSettings");
  if (lhs(o)) t.push(".claude/settings.local.json");
  return t;
}
function dhs(t) {
  return !!t?.gcpAuthRefresh;
}
function fEi() {
  let t = [],
    e = vd("projectSettings");
  if (dhs(e)) t.push(".claude/settings.json");
  let o = vd("localSettings");
  if (dhs(o)) t.push(".claude/settings.local.json");
  return t;
}
function chs(t) {
  return !!t?.proxyAuthHelper;
}
function pEi() {
  let t = [],
    e = vd("projectSettings");
  if (chs(e)) t.push(".claude/settings.json");
  let o = vd("localSettings");
  if (chs(o)) t.push(".claude/settings.local.json");
  return t;
}
function m(t) {
  if (!t?.env) return !1;
  return Object.entries(t.env).some(([e, o]) => !D_e(e, o));
}
function Uwo() {
  let t = [],
    e = vd("projectSettings");
  if (m(e)) t.push(".claude/settings.json");
  let o = vd("localSettings");
  if (m(o)) t.push(".claude/settings.local.json");
  return t;
}
export {
  rhs,
  jcr,
  Fwo,
  aEi,
  shs,
  Zjn,
  eWn,
  lEi,
  av,
  ihs,
  dEi,
  $wo,
  ahs,
  cEi,
  lhs,
  uEi,
  dhs,
  fEi,
  chs,
  pEi,
  Uwo,
};
