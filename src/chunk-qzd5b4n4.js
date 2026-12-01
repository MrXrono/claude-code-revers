// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Au } from "/$bunfs/root/chunk-km97xqf9.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n, Uy } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
function Qi(P) {
  let s = v(9),
    { children: i, addMargin: h, glyph: m, color: d, dimColor: t, "aria-label": o } = P,
    T = h === void 0 ? !1 : h,
    l = m === void 0 ? Au : m;
  const p = T ? 1 : 0;
  let a;
  if (s[0] !== d || s[1] !== t || s[2] !== l || s[3] !== o)
    (a =
      l !== !1 &&
      e(Uy, {
        fromLeftEdge: !0,
        minWidth: 2,
        children: e(n, {
          "aria-hidden": o === void 0,
          "aria-label": o,
          color: d,
          dimColor: t,
          children: l,
        }),
      })),
      (s[0] = d),
      (s[1] = t),
      (s[2] = l),
      (s[3] = o),
      (s[4] = a);
  else a = s[4];
  let b;
  if (s[5] !== i || s[6] !== p || s[7] !== a)
    (b = r(g, { flexDirection: "row", marginTop: p, width: "100%", children: [a, i] })),
      (s[5] = i),
      (s[6] = p),
      (s[7] = a),
      (s[8] = b);
  else b = s[8];
  return b;
}
export { Qi };
