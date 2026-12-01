// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { T5a, oy } from "/$bunfs/root/chunk-6w9kfknr.js";
function r(e) {
  return { parse: (n) => e(l(n)) };
}
function f(e) {
  let n = e?.trim();
  return n ? n : void 0;
}
function l(e) {
  return e === void 0 ? void 0 : String(e);
}
var s = r(f),
  a = r((e) => e),
  m = r((e) => Le(e)),
  t = r((e) => {
    if (Le(e)) return !0;
    if (ui(e)) return !1;
    return;
  }),
  b = u();
function wPd(e) {
  if (typeof e === "boolean") return e ? "1" : "0";
  return String(e);
}
var N = {
  str: () => s,
  rawStr: () => a,
  bool: () => m,
  triBool: () => t,
  triBoolOr: (e) => r((n) => (n?.trim().toLowerCase() === e ? e : t.parse(n))),
  int: (e) => (e ? u(e) : b),
  names: (e) =>
    r((n) => {
      let i = new Set();
      for (let o of n?.split(",") ?? []) {
        let d = o.trim();
        if (d.length > 0) i.add(d);
        if (i.size === e) break;
      }
      return i.size > 0 ? Object.freeze([...i]) : void 0;
    }),
  enum: (e) => r((n) => (n !== void 0 && e.includes(n.trim()) ? n.trim() : void 0)),
};
function u(e) {
  return r((n) => {
    if (n === void 0) return;
    if (e?.digitsOnly && !/^[+-]?\d+$/.test(n.trim())) return;
    if (e?.wholeValue && !/^[+-]?\d+$/.test(n.trim()) && T5a(n.trim()) === void 0) return;
    let i = oy(n);
    if (!Number.isFinite(i)) return;
    if (e?.min !== void 0 && i < e.min) return;
    if (e?.max !== void 0 && i > e.max) return;
    return Math.max(Number.MIN_SAFE_INTEGER, Math.min(i, Number.MAX_SAFE_INTEGER));
  });
}
export { wPd, N };
