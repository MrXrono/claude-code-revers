// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ve, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { W1l, IFo, c3e } from "/$bunfs/root/chunk-nmxv13n0.js";
function H1(n = _e()) {
  let o = n.firstWeek?.marks;
  return Array.isArray(o) ? W1l.filter((e) => o.includes(e)) : [];
}
function Lzn(n = _e()) {
  return n.firstWeek?.over === !0;
}
var g = 86400000,
  c = 60;
function d(n) {
  let o = n.firstWeek?.since;
  return typeof o === "string" && /^\d{4}-\d{2}-\d{2}$/.test(o) && Date.parse(o) <= Date.now() + g
    ? o
    : void 0;
}
function FEo(n = _e()) {
  let o = d(n);
  return o !== void 0 && Date.now() - Date.parse(o) >= c * g;
}
function l(n, o, e) {
  let t = d(n) ?? new Date().toISOString().slice(0, 10);
  return { ...n, firstWeek: { marks: o, since: t, ...(e && { over: e }) } };
}
function fpl(n, o) {
  Ve(
    (e) => (a(e, n) && H1(e).length > 0 && d(e) === void 0 ? l(e, H1(e), Lzn(e) || void 0) : e),
    o,
  ).catch(i);
}
function Obs() {
  let n = H1();
  return n.includes("in") && IFo(new Set(n)).length > 0 && !Lzn() && !FEo();
}
function ppl(n, o, e) {
  Ve((t) => {
    let s = H1(t),
      r = n.filter((k) => !s.includes(k));
    return a(t, o) && !Lzn(t) && r.length > 0 && (r.includes("in") || s.includes("in"))
      ? l(t, [...s, ...r])
      : t;
  }, e).catch(i);
}
function f(n) {
  return /^q\d-/.test(n);
}
function Ibs({ accountUuid: n, hasEntered: o }, e) {
  Ve(
    (t) =>
      a(t, n) && !Lzn(t) && H1(t).includes("in") === o && (!o || c3e(new Set(H1(t))))
        ? { ...t, firstWeek: { ...t.firstWeek, marks: H1(t).filter((s) => !f(s)), over: !0 } }
        : t,
    e,
  ).catch(i);
}
async function MMi(n, o) {
  let e = !1;
  return (
    await Ve((t) => {
      let s = H1(t);
      return (
        (e = a(t, n) && c3e(new Set(s)) && s.some(f)),
        e ? { ...t, firstWeek: { ...t.firstWeek, marks: s.filter((r) => !f(r)) } } : t
      );
    }, o).catch(i),
    e
  );
}
function mpl(n, o) {
  Ve(
    (e) =>
      a(e, n) && FEo(e)
        ? l(
            e,
            H1(e).filter((t) => t === "in"),
            !0,
          )
        : e,
    o,
  ).catch(i);
}
function Hzn(n, o) {
  if (_e().firstWeek !== void 0)
    Ve((e) => (o === void 0 || a(e, o) ? { ...e, firstWeek: void 0 } : e), n).catch(i);
}
function a(n, o) {
  return n.oauthAccount?.accountUuid === o;
}
export { H1, Lzn, FEo, fpl, Obs, ppl, Ibs, MMi, mpl, Hzn };
