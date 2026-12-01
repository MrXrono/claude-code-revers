// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { kZe, AA } from "/$bunfs/root/chunk-f4dse1e0.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ll } from "/$bunfs/root/chunk-831b47zw.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n, Rn } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Q } from "/$bunfs/root/chunk-v0gafg2n.js";
import { ARe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { D, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
V();
var Nus = "current-pr";
function XSi(o, i) {
  if (!o || !i) return null;
  let l = o.kind === "cr" && !1,
    g = o.kind === "mr";
  return {
    prefix: g ? "MR" : "PR",
    label: `${g ? "!" : "#"}${o.number}`,
    url: i,
    dedupUrl: o.url,
    color: ee(o.reviewState),
  };
}
function ee(o) {
  switch (o) {
    case "approved":
      return "success";
    case "changes_requested":
      return "error";
    case "pending":
      return "warning";
    case "merged":
      return "merged";
    default:
      return;
  }
}
function P(o, i, l) {
  return;
}
function JSi(o, i, l) {
  D(() => {
    if (i === void 0) return;
    P(o, i, l === "cr" || l === "mr");
  }, [o, i, l]);
}
function ue(ae) {
  return ae.settings?.prUrlTemplate;
}
function dBe(o) {
  let m = v(39),
    {
      number: i,
      url: l,
      reviewState: g,
      bold: d,
      color: x,
      dimColor: y,
      underline: j,
      hidePrefix: U,
      kind: q,
    } = o,
    F = j === void 0 ? !0 : j,
    p = q === "cr" && !1,
    u = q === "mr",
    R = u ? "!" : "#",
    O = Q(ue),
    K;
  if (m[0] !== p || m[1] !== u || m[2] !== O || m[3] !== l)
    (K = p || u ? l : ARe(l, O)), (m[0] = p), (m[1] = u), (m[2] = O), (m[3] = l), (m[4] = K);
  else K = m[4];
  let f = K,
    z,
    J;
  if (m[5] !== p || m[6] !== u || m[7] !== l || m[8] !== f)
    (z = () => {
      P(f, l, p || u);
    }),
      (J = [f, l, p, u]),
      (m[5] = p),
      (m[6] = u),
      (m[7] = l),
      (m[8] = f),
      (m[9] = z),
      (m[10] = J);
  else (z = m[9]), (J = m[10]);
  D(z, J);
  let W;
  if (m[11] !== x || m[12] !== g) (W = x ?? G(g)), (m[11] = x), (m[12] = g), (m[13] = W);
  else W = m[13];
  let b = W,
    _ = y || (!b && !d),
    X;
  if (m[14] !== d || m[15] !== _ || m[16] !== R || m[17] !== i || m[18] !== b)
    (X = r(n, { color: b, dimColor: _, bold: d, children: [R, i] })),
      (m[14] = d),
      (m[15] = _),
      (m[16] = R),
      (m[17] = i),
      (m[18] = b),
      (m[19] = X);
  else X = m[19];
  let H = X,
    T;
  if (m[20] !== d || m[21] !== y || m[22] !== U || m[23] !== u)
    (T = !U && r(de, { children: [e(n, { dimColor: y || !d, children: u ? "MR" : "PR" }), " "] })),
      (m[20] = d),
      (m[21] = y),
      (m[22] = U),
      (m[23] = u),
      (m[24] = T);
  else T = m[24];
  let w;
  if (m[25] !== d || m[26] !== _ || m[27] !== R || m[28] !== i || m[29] !== b || m[30] !== F)
    (w = r(n, { color: b, dimColor: _, underline: F, bold: d, children: [R, i] })),
      (m[25] = d),
      (m[26] = _),
      (m[27] = R),
      (m[28] = i),
      (m[29] = b),
      (m[30] = F),
      (m[31] = w);
  else w = m[31];
  let h;
  if (m[32] !== H || m[33] !== w || m[34] !== f)
    (h = e(Rn, { url: f, fallback: H, assumeSupport: !0, children: w })),
      (m[32] = H),
      (m[33] = w),
      (m[34] = f),
      (m[35] = h);
  else h = m[35];
  let Z;
  if (m[36] !== T || m[37] !== h)
    (Z = r(n, { children: [T, h] })), (m[36] = T), (m[37] = h), (m[38] = Z);
  else Z = m[38];
  return Z;
}
function G(o) {
  switch (o) {
    case "approved":
      return "success";
    case "changes_requested":
      return "error";
    case "pending":
      return "warning";
    case "merged":
      return "merged";
    default:
      return;
  }
}
export { Nus, XSi, JSi, dBe };
