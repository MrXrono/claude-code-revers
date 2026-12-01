// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { uR } from "/$bunfs/root/chunk-km97xqf9.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n, Uy } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { ww, fn, F_, Se, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function X(m, u) {
  return e(g, { width: 2, children: e(n, { dimColor: !0, children: D[m] }) }, u);
}
var D = { branch: uR.branch, last: uR.last, pipe: uR.pipe, space: "" };
function iun(d) {
  let l = v(7),
    { connectors: c, children: o } = d,
    t;
  if (l[0] !== c)
    (t =
      c.length > 0 &&
      e(Uy, {
        "aria-hidden": !0,
        fromLeftEdge: !0,
        flexShrink: 0,
        flexDirection: "row",
        children: c.map(X),
      })),
      (l[0] = c),
      (l[1] = t);
  else t = l[1];
  let a;
  if (l[2] !== o) (a = e(g, { flexGrow: 1, flexShrink: 1, children: o })), (l[2] = o), (l[3] = a);
  else a = l[3];
  let N;
  if (l[4] !== t || l[5] !== a)
    (N = r(g, { flexDirection: "row", children: [t, a] })), (l[4] = t), (l[5] = a), (l[6] = N);
  else N = l[6];
  return N;
}
var i = fn([]),
  p = fn(!0);
function s(d, c = !0) {
  let o = ww.toArray(d);
  return o.map((l, t) => e(p.Provider, { value: c && t === o.length - 1, children: l }, t));
}
function B(d) {
  let o = v(5),
    { children: c } = d,
    l;
  if (o[0] === R) (l = []), (o[0] = l);
  else l = o[0];
  let t;
  if (o[1] !== c) (t = s(c)), (o[1] = c), (o[2] = t);
  else t = o[2];
  let a;
  if (o[3] !== t)
    (a = e(i.Provider, { value: l, children: e(g, { flexDirection: "column", children: t }) })),
      (o[3] = t),
      (o[4] = a);
  else a = o[4];
  return a;
}
function G(d) {
  let f = v(18),
    { label: c, children: o, dimColor: l, color: t } = d,
    a = Se(i),
    N = Se(p),
    m = N ? "last" : "branch",
    u = N ? "space" : "pipe",
    C = c != null && c !== !1,
    h = C ? c : o,
    b;
  if (f[0] !== a || f[1] !== m) (b = [...a, m]), (f[0] = a), (f[1] = m), (f[2] = b);
  else b = f[2];
  let P;
  if (f[3] !== t || f[4] !== l || f[5] !== h)
    (P = F_(h) ? h : e(n, { dimColor: l, color: t, children: h })),
      (f[3] = t),
      (f[4] = l),
      (f[5] = h),
      (f[6] = P);
  else P = f[6];
  let x;
  if (f[7] !== b || f[8] !== P)
    (x = e(iun, { connectors: b, children: P })), (f[7] = b), (f[8] = P), (f[9] = x);
  else x = f[9];
  let y;
  if (f[10] !== a || f[11] !== o || f[12] !== u || f[13] !== C)
    (y = C && e(i.Provider, { value: [...a, u], children: s(o) })),
      (f[10] = a),
      (f[11] = o),
      (f[12] = u),
      (f[13] = C),
      (f[14] = y);
  else y = f[14];
  let j;
  if (f[15] !== x || f[16] !== y)
    (j = r(g, { flexDirection: "column", children: [x, y] })),
      (f[15] = x),
      (f[16] = y),
      (f[17] = j);
  else j = f[17];
  return j;
}
function O(d) {
  let l = v(3),
    { children: c } = d,
    o = Se(p),
    t;
  if (l[0] !== c || l[1] !== o) (t = s(c, o)), (l[0] = c), (l[1] = o), (l[2] = t);
  else t = l[2];
  return t;
}
var AI = Object.assign(B, { Node: G, Group: O });
export { iun, AI };
