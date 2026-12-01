// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Gn } from "/$bunfs/root/chunk-wepv0qt2.js";
import { l2 } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { Ea, vdr, wh } from "/$bunfs/root/chunk-3jjndvwz.js";
import { D_ } from "/$bunfs/root/chunk-n1h0gvmk.js";
import { DX } from "/$bunfs/root/chunk-3y9f4ttc.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
function epe(a) {
  let o = v(20),
    c,
    l,
    t,
    m,
    s;
  if (o[0] !== a)
    ({ tabHasKeys: l, footer: t, onClose: c, onDiscard: m, ...s } = a),
      (o[0] = a),
      (o[1] = c),
      (o[2] = l),
      (o[3] = t),
      (o[4] = m),
      (o[5] = s);
  else (c = o[1]), (l = o[2]), (t = o[3]), (m = o[4]), (s = o[5]);
  let x = l === void 0 ? !1 : l,
    H;
  if (o[6] !== t)
    (H = t === void 0 ? e(wh, { enterAction: "select", escapeAction: "close" }) : t),
      (o[6] = t),
      (o[7] = H);
  else H = o[7];
  let p = H,
    F = m === void 0 ? c : m,
    { entries: f, exitState: b } = l2(F);
  const d = !x;
  let K;
  if (o[8] !== d) (K = { context: "Settings", isActive: d }), (o[8] = d), (o[9] = K);
  else K = o[9];
  Gn("confirm:no", c, K);
  const y = !x;
  let n;
  if (o[10] !== y || o[11] !== s)
    (n = e(DX, { navFromContent: y, ...s, color: "permission" })),
      (o[10] = y),
      (o[11] = s),
      (o[12] = n);
  else n = o[12];
  let i;
  if (o[13] !== b || o[14] !== p || o[15] !== n)
    (i = r(vdr, { value: b, children: [n, p] })),
      (o[13] = b),
      (o[14] = p),
      (o[15] = n),
      (o[16] = i);
  else i = o[16];
  let P;
  if (o[17] !== f || o[18] !== i)
    (P = e(D_, {
      color: "permission",
      children: e(Ea, { claimFocus: !0, flexDirection: "column", bindings: f, children: i }),
    })),
      (o[17] = f),
      (o[18] = i),
      (o[19] = P);
  else P = o[19];
  return P;
}
export { epe };
