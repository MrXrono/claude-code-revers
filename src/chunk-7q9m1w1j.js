// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function cut(n) {
  if (!ZAt(n) || WFn(n) !== "Object") return !1;
  let t = Object.getPrototypeOf(n);
  return t === null || (Object.hasOwn(t, "constructor") && i(t.constructor));
}
function wM(n) {
  let t = Object(n),
    e = WFn(n);
  if (e === "Map" || e === "Set") return t.size === 0;
  if (e === "Array" || e === "String") return t.length === 0;
  for (let r in t) if (Object.hasOwn(t, r)) return !1;
  return !0;
}
function WFn(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function bUe(n) {
  return n === null || n === void 0;
}
function ZAt(n) {
  return typeof n === "object" && n !== null;
}
function $an(n) {
  return ZAt(n) || typeof n === "function";
}
function Uui(n) {
  return typeof n === "function" && n instanceof n;
}
function GFn(n, t) {
  return n === t || Object.is(n, t);
}
function i(n) {
  let t = Function.prototype.toString;
  return n === Object || (Uui(n) && t.call(n) === t.call(Object));
}
function a2a(n) {
  let t = [];
  for (let e in Object(n)) t.push(e);
  return t;
}
function Ver(n) {
  return o(Object.keys(n), n);
}
function Pss(n) {
  let t = a2a(n);
  for (let e = n; e; e = Object.getPrototypeOf(e)) o(t, Object(e));
  return t;
}
function lMe(n, t, e) {
  if (t === "__proto__")
    Object.defineProperty(n, t, { configurable: !0, enumerable: !0, value: e, writable: !0 });
  else n[t] = e;
}
function l2a(n, t, e) {
  if (!(Object.hasOwn(n, t) && GFn(n[t], e))) lMe(n, t, e);
}
function o(n, t) {
  for (let e of Object.getOwnPropertySymbols(t))
    if (Object.prototype.propertyIsEnumerable.call(t, e)) n.push(e);
  return n;
}
export { cut, wM, WFn, bUe, ZAt, $an, Uui, GFn, a2a, Ver, Pss, lMe, l2a };
