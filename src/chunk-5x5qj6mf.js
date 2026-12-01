// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { hi } from "/$bunfs/root/chunk-e02svrb3.js";
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Iki, Ro } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { yko } from "/$bunfs/root/chunk-f4dse1e0.js";
import { IU } from "/$bunfs/root/chunk-7f6bn42b.js";
import { Nt } from "/$bunfs/root/chunk-mqdb1wcd.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { TA } from "/$bunfs/root/chunk-213t36v6.js";
import { gXi } from "/$bunfs/root/chunk-v90q7x56.js";
import { fn, Se, oe, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
V();
V();
var l = fn(!1);
function efs(t) {
  let s = v(2),
    { children: r } = t,
    o;
  if (s[0] !== r) (o = e(l.Provider, { value: !0, children: r })), (s[0] = r), (s[1] = o);
  else o = s[1];
  return o;
}
function u() {
  return Se(l);
}
function E(t) {
  if (/^\s/.test(t)) return t;
  try {
    let r = te(t),
      s = y(r),
      o = t.replaceAll("\\/", "/").replace(/\s+/g, ""),
      i = s.replace(/\s+/g, "");
    if (o !== i) return t;
    return y(r, null, 2);
  } catch {
    return t;
  }
}
var A = 1e4;
function R(t) {
  if (t.length > A) return t;
  return t
    .split(`
`)
    .map(E)
    .join(`
`);
}
var H = /https?:\/\/[^\s"'<>\\\x00-\x1f]+/g,
  I = 1e5;
function tfs(t, r) {
  if (t.length > I) return t;
  let s = (o) => o.replace(H, (i) => TA(i, void 0, { themeName: r, mayWriteHyperlink: yko(i) }));
  if (!t.includes(Iki)) return s(t);
  return t
    .split(`
`)
    .map((o) => (o.includes(Iki) ? o : s(o)))
    .join(`
`);
}
function YH(t) {
  let a = v(14),
    { content: r, verbose: s, isError: o } = t,
    { columns: i } = Ke(),
    [d] = hi(),
    j = u(),
    h = Se(IU),
    w = s || j,
    F;
  if (a[0] !== r || a[1] !== d) (F = tfs(R(r), d)), (a[0] = r), (a[1] = d), (a[2] = F);
  else F = a[2];
  let m = F,
    g;
  mt: {
    if (w) {
      let n;
      if (a[3] !== m) (n = c(m)), (a[3] = m), (a[4] = n);
      else n = a[4];
      g = n;
      break mt;
    }
    let n;
    if (a[5] !== i || a[6] !== m || a[7] !== h)
      (n = c(gXi(m, i, h))), (a[5] = i), (a[6] = m), (a[7] = h), (a[8] = n);
    else n = a[8];
    g = n;
  }
  let N = g;
  const n = o ? "error" : "plain";
  let f;
  if (a[9] !== N) (f = e(Ro, { children: N })), (a[9] = N), (a[10] = f);
  else f = a[10];
  let O;
  if (a[11] !== n || a[12] !== f)
    (O = e(Nt, { tone: n, children: f })), (a[11] = n), (a[12] = f), (a[13] = O);
  else O = a[13];
  return O;
}
function c(t) {
  return t.replace(/\u001b\[([0-9]+;)*4(;[0-9]+)*m|\u001b\[4(;[0-9]+)*m|\u001b\[([0-9]+;)*4m/g, "");
}
export { efs, tfs, YH };
