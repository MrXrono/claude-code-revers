// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n, Uy } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { IF } from "/$bunfs/root/chunk-jt3m1t4f.js";
import { iG } from "/$bunfs/root/chunk-r425180v.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
var a = 5;
function no(u) {
  let d = v(8),
    { children: t, height: i, settled: c } = u,
    w = c === void 0 ? !1 : c;
  if (Se(o)) {
    return t;
  }
  let x;
  if (d[0] === R)
    (x = e(Uy, {
      fromLeftEdge: !0,
      flexShrink: 0,
      children: r(n, { "aria-hidden": !0, dimColor: !0, children: ["  ", "\u23BF \xA0"] }),
    })),
      (d[0] = x);
  else x = d[0];
  let l;
  if (d[1] !== t)
    (l = e(g, { flexShrink: 1, flexGrow: 1, children: e(IF, { count: a, children: t }) })),
      (d[1] = t),
      (d[2] = l);
  else l = d[2];
  let N;
  if (d[3] !== i || d[4] !== l)
    (N = e(h, {
      children: r(g, { flexDirection: "row", height: i, overflowY: "hidden", children: [x, l] }),
    })),
      (d[3] = i),
      (d[4] = l),
      (d[5] = N);
  else N = d[5];
  let f = N;
  if (i !== void 0 || w) {
    return f;
  }
  let k;
  if (d[6] !== f) (k = e(iG, { lock: "offscreen", children: f })), (d[6] = f), (d[7] = k);
  else k = d[7];
  return k;
}
var o = fn(!1);
function ipt() {
  return Se(o);
}
function h(u) {
  let i = v(2),
    { children: t } = u,
    c;
  if (i[0] !== t) (c = e(o.Provider, { value: !0, children: t })), (i[0] = t), (i[1] = c);
  else c = i[1];
  return c;
}
export { no, ipt };
