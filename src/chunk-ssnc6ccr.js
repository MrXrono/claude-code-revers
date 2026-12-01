// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d_e, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { bA } from "/$bunfs/root/chunk-jt3m1t4f.js";
import { n, Ro, xO } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
function Oh(B) {
  let c = v(27),
    { width: E, color: t, char: M, padding: w, title: i, titleAlign: x } = B,
    o = M === void 0 ? d_e : M,
    F = w === void 0 ? 0 : w,
    G = x === void 0 ? "center" : x,
    H = bA(),
    m = Math.max(0, (E ?? H) - F),
    D;
  if (c[0] !== t || c[1] !== i)
    (D = i ? e(n, { color: t, dimColor: !t, children: e(Ro, { children: i }) }) : null),
      (c[0] = t),
      (c[1] = i),
      (c[2] = D);
  else D = c[2];
  let b = D;
  if (i) {
    let I = ie(i) + 2;
    let k = Math.max(0, m - I);
    let s = G === "start" ? Math.min(4, k) : Math.floor(k / 2);
    let y = k - s;
    const d = !t;
    let l;
    if (c[3] !== o || c[4] !== s) (l = o.repeat(s)), (c[3] = o), (c[4] = s), (c[5] = l);
    else l = c[5];
    let h;
    if (c[6] !== i)
      (h = e(n, { dimColor: !0, children: e(Ro, { children: i }) })), (c[6] = i), (c[7] = h);
    else h = c[7];
    let p;
    if (c[8] !== o || c[9] !== y) (p = o.repeat(y)), (c[8] = o), (c[9] = y), (c[10] = p);
    else p = c[10];
    let W;
    if (c[11] !== t || c[12] !== d || c[13] !== l || c[14] !== h || c[15] !== p)
      (W = r(n, { color: t, dimColor: d, children: [l, " ", h, " ", p] })),
        (c[11] = t),
        (c[12] = d),
        (c[13] = l),
        (c[14] = h),
        (c[15] = p),
        (c[16] = W);
    else W = c[16];
    let R;
    if (c[17] !== b || c[18] !== W)
      (R = e(xO, { fallback: b, children: W })), (c[17] = b), (c[18] = W), (c[19] = R);
    else R = c[19];
    return R;
  }
  const d = !t;
  let l;
  if (c[20] !== o || c[21] !== m) (l = o.repeat(m)), (c[20] = o), (c[21] = m), (c[22] = l);
  else l = c[22];
  let h;
  if (c[23] !== t || c[24] !== d || c[25] !== l)
    (h = e(xO, { children: e(n, { color: t, dimColor: d, children: l }) })),
      (c[23] = t),
      (c[24] = d),
      (c[25] = l),
      (c[26] = h);
  else h = c[26];
  return h;
}
export { Oh };
