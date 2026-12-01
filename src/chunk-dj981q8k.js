// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lBa, Qts } from "/$bunfs/root/chunk-1mz2b839.js";
import { _Ud, Yes, SUd, dJo } from "/$bunfs/root/chunk-551rmmxf.js";
import { uns, ein, Luo, Dli } from "/$bunfs/root/chunk-7x5110ep.js";
import { ko } from "/$bunfs/root/chunk-spp0288m.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var Bii = se(ko(), (o) => o.set(void 0));
var jii = () => Bii.get();
var Mz = () => jii() !== void 0;
function pUd(o) {
  let e = o !== void 0 && o !== null;
  uns.set(e ? _Ud(o) : null);
}
function mUd(o) {
  return dJo(o) !== void 0 ? (Dli() ?? void 0) : void 0;
}
function hUd(o) {
  return dJo(o) !== void 0 ? ein.get()?.() : void 0;
}
function gUd(o, e, r) {
  if (dJo(o) !== void 0) uns.set(e ?? null), ein.set(r === void 0 ? null : () => r);
}
var b = /^(tool\.(call|run|check|judge)|classic\.PreToolUse)$/,
  A = /^(tool\.(check|judge)|classic\.(PreToolUse|PermissionRequest))$/;
function H(o, { names: e, calls: r }, s, l) {
  let d = s === "classic.PermissionRequest" && l !== void 0,
    n = b.test(s) ? it(l, "tool_use_id") : d && Luo.getStore(),
    f = typeof n === "string" && Object.hasOwn(r, n),
    h = { ...o, ...e },
    x = (t) => (f ? t === `${r[n]}${e[t]}` : l === void 0 || !A.test(s) || o[t] === e[t]);
  return (t, m, p = "") => {
    let a = Object.hasOwn(e, t) ? [] : Yes(h, t).filter((c) => Object.hasOwn(e, c) && x(c)),
      u = l !== void 0 && lBa.test(p);
    if (a.length === 0 || (u && !/mcp|__|_\{2/i.test(p))) return m(t);
    return u && m(t.replace(/[a-z]/g, "z").replace(/[A-Z]/g, "Z"))
      ? m(t) && (!f || a.some(m))
      : m(t) || a.some(m);
  };
}
function gIe(o, e, r) {
  let s = dJo(o),
    l = Dli() ?? SUd,
    d = Qts(o, e, r),
    n = r ? null : ein.get(),
    f = d !== void 0 ? { table: l, paths: s ?? [], agents: d } : s && { table: l, paths: s };
  return n === null || f === void 0 ? f : { ...f, held: H(l, n(), o, e) };
}
export { Bii, jii, Mz, pUd, mUd, hUd, gUd, gIe };
