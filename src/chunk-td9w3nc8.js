// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { UZ } from "/$bunfs/root/chunk-804jst39.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
function g(e) {
  return e;
}
var i = se(new Map(), (e) => e.clear()),
  l = se(new Map(), (e) => e.clear()),
  u = se({ isOpen: !1 }, (e) => {
    e.isOpen = !1;
  });
function s(e) {
  return process.env[e];
}
function p(e, n) {
  if (n === void 0) {
    delete process.env[e];
    return;
  }
  process.env[e] = n;
}
function c(e) {
  return UZ(() => s(e));
}
function v(e) {
  return c(e.name) === e.theirs;
}
function gFa(e) {
  let n = g(e),
    t = i.get(n);
  if (t !== void 0 && !u.isOpen && !v(t)) i.delete(n);
  let f = i.get(n) ?? h(e) ?? { name: e, before: c(e) };
  return () => {
    let o = s(e);
    if ((i.set(n, { ...f, theirs: o }), o !== f.before))
      l.set(`${e}=${o}`, { name: e, value: o ?? "" });
  };
}
function rEd() {
  return [...l.values()];
}
function yFa(e) {
  i.delete(g(e));
  for (let [n, t] of y(e)) if (s(t.name) === s(e)) i.delete(n);
}
function y(e) {
  return [];
}
function aXe(e) {
  return a()
    .filter((n) => e?.(n.name, n.theirs) !== !0)
    .map((n) => n.name);
}
function PKe() {
  return a()
    .filter((e) => (e.theirs || void 0) !== (e.before || void 0))
    .map((e) => e.name);
}
function h(e) {
  for (let [, n] of y(e)) if (s(n.name) === s(e)) return { name: e, before: n.before };
  return;
}
function a() {
  let e = [...i.values()];
  return u.isOpen ? e : e.filter(v);
}
var d = { take: void 0 };
function sEd(e) {
  let n = d.take;
  return (
    (d.take = e),
    {
      [Symbol.dispose]() {
        d.take = n;
      },
    }
  );
}
function Xg(e, n) {
  if (u.isOpen) return e();
  return UZ(() => {
    let t = a(),
      f = d.take?.();
    if (t.length === 0 && f === void 0) return e();
    let o = t.filter((r) => n?.(r.name, r.theirs) !== !0);
    for (let r of o) p(r.name, r.before);
    u.isOpen = !0;
    try {
      return e();
    } finally {
      for (let r of o) p(r.name, r.theirs);
      f?.(), (u.isOpen = !1);
    }
  });
}
export { gFa, rEd, yFa, aXe, PKe, sEd, Xg };
