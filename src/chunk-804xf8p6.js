// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { SA } from "/$bunfs/root/chunk-ewbkvr84.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { F_, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function M(g) {
  return g ? [g] : [];
}
function N(s, w) {
  let { label: A, value: f, gapAbove: P } = s;
  return [
    P &&
      w > 0 &&
      r(SA.Row, { children: [e(de, { children: " " }), e(de, { children: "" })] }, `gap-${w}`),
    r(
      SA.Row,
      {
        children: [
          e(de, { children: A === void 0 ? "" : `${A}:` }),
          F_(f) ? f : e(de, { children: f }),
        ],
      },
      w,
    ),
  ];
}
function Wa(s) {
  let o = v(10),
    { rows: b, dimLabels: m } = s,
    d = m === void 0 ? !1 : m,
    a;
  if (o[0] !== d) (a = d ? { dim: !0 } : { bold: !0 }), (o[0] = d), (o[1] = a);
  else a = o[1];
  let y;
  if (o[2] === R) (y = { width: "fill" }), (o[2] = y);
  else y = o[2];
  let l;
  if (o[3] !== a) (l = [a, y]), (o[3] = a), (o[4] = l);
  else l = o[4];
  let t;
  if (o[5] !== b) (t = b.flatMap(M).flatMap(N)), (o[5] = b), (o[6] = t);
  else t = o[6];
  let c;
  if (o[7] !== l || o[8] !== t)
    (c = e(SA, { columns: l, children: t })), (o[7] = l), (o[8] = t), (o[9] = c);
  else c = o[9];
  return c;
}
export { Wa };
