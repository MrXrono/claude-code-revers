// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { DQe } from "/$bunfs/root/chunk-n5f6x9x9.js";
import { Sle, Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
function Q(V, X) {
  return e(n, { dimColor: !0, wrap: "truncate", children: V }, X);
}
var O = { completed: "success", running: "running", pending: "pending", failed: "error" },
  a = 2;
function OF(T) {
  let o = v(24),
    { status: t, label: m, annotation: x, detail: s, detailOverflow: L, output: d } = T,
    h = L === void 0 ? "truncate" : L,
    M;
  if (o[0] !== d) (M = d === void 0 ? [] : d), (o[0] = d), (o[1] = M);
  else M = o[1];
  let w = M,
    U = et(),
    S = t === "running" && !U,
    P = Sle(),
    y = t === "running" || t === "failed",
    l;
  if (o[2] !== S || o[3] !== t)
    (l = e(g, { width: P, flexShrink: 0, children: S ? e(DQe, {}) : e(Sn, { status: O[t] }) })),
      (o[2] = S),
      (o[3] = t),
      (o[4] = l);
  else l = o[4];
  const R = t === "failed" ? "error" : void 0,
    C = t === "pending",
    b = t === "running" && "\u2026";
  let u;
  if (o[5] !== x) (u = e(n, { dimColor: !0, children: x })), (o[5] = x), (o[6] = u);
  else u = o[6];
  let p;
  if (o[7] !== m || o[8] !== R || o[9] !== C || o[10] !== b || o[11] !== u)
    (p = r(n, { color: R, dimColor: C, children: [m, b, u] })),
      (o[7] = m),
      (o[8] = R),
      (o[9] = C),
      (o[10] = b),
      (o[11] = u),
      (o[12] = p);
  else p = o[12];
  let c;
  if (o[13] !== l || o[14] !== p)
    (c = r(g, { children: [l, p] })), (o[13] = l), (o[14] = p), (o[15] = c);
  else c = o[15];
  let f;
  if (o[16] !== s || o[17] !== h || o[18] !== y || o[19] !== w)
    (f =
      y &&
      r(g, {
        flexDirection: "column",
        paddingLeft: P + a,
        children: [s && e(n, { dimColor: !0, wrap: h, children: s }), w.map(Q)],
      })),
      (o[16] = s),
      (o[17] = h),
      (o[18] = y),
      (o[19] = w),
      (o[20] = f);
  else f = o[20];
  let B;
  if (o[21] !== c || o[22] !== f)
    (B = r(g, { flexDirection: "column", paddingLeft: a, children: [c, f] })),
      (o[21] = c),
      (o[22] = f),
      (o[23] = B);
  else B = o[23];
  return B;
}
export { OF };
