// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
function y(e) {
  return e;
}
function a(e) {
  return e;
}
var s = se(new Map(), (e) => e.clear()),
  g = se({}, (e) => {
    e.names = void 0;
  }),
  Tza = () => (g.names ??= new Set(s.keys()));
function l(e) {
  let n = a(e);
  return [...s].filter(([, t]) => a(t.name) === n);
}
function v(e, n) {
  for (let [t, o] of l(e)) if (d(o.name) === n) s.delete(t);
}
var i = se({ isOpen: !1 }, (e) => {
    e.isOpen = !1;
  }),
  f = se(new Map(), (e) => e.clear());
function nxd(e, n, t) {
  f.set(e, { value: n, stands: t });
}
function Ean() {
  return new Map(
    i.isOpen ? [] : [...f].flatMap(([e, { value: n, stands: t }]) => (t() ? [[e, n]] : [])),
  );
}
function d(e) {
  return process.env[e];
}
function c(e, n) {
  if (n === void 0) {
    delete process.env[e];
    return;
  }
  process.env[e] = n;
}
function h(e) {
  return d(e.name) === e.theirs;
}
function p() {
  let e = [...s.values()];
  return i.isOpen ? e : e.filter(h);
}
function oxd(e, n) {
  let t = y(e);
  g.names?.add(t);
  for (let [r, u] of i.isOpen ? [] : l(e)) if (!h(u)) s.delete(r);
  let o = s.get(t) ?? { name: e, before: d(e) };
  return () => {
    s.set(t, { ...o, theirs: void 0, writer: n });
    for (let [r, u] of l(e)) s.set(r, { ...u, theirs: d(u.name), writer: n });
  };
}
function rxd(e) {
  return () => {
    v(e, d(e));
  };
}
function sxd(e) {
  if (i.isOpen) return;
  for (let [n, t] of Object.entries(e)) if (t !== void 0) v(n, t);
}
function Qct() {
  return [...p().flatMap(({ name: e }) => (f.has(e) ? [] : [e])), ...f.keys()];
}
function ixd(e) {
  let n = new Set(e.map(a));
  return p().some((t) => (t.theirs || void 0) !== (t.before || void 0) && n.has(a(t.name)));
}
function UZ(e, n) {
  if (i.isOpen) return e();
  let t = p();
  if (t.length === 0 && f.size === 0) return e();
  let o = t.filter((r) => r.writer === void 0 || n === void 0 || !n(r.writer));
  for (let r = o.length - 1; r >= 0; r--) c(o[r].name, o[r].before);
  i.isOpen = !0;
  try {
    return e();
  } finally {
    for (let r of o) c(r.name, r.theirs);
    i.isOpen = !1;
  }
}
export { Tza, nxd, Ean, oxd, rxd, sxd, Qct, ixd, UZ };
