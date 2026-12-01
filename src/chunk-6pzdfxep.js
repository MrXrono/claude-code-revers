// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
function yC(T) {
  let h = v(10),
    { children: i, color: o, title: t } = T,
    f = et();
  const l = f ? void 0 : "round",
    m = f ? 0 : 1,
    a = t ? 1 : 0;
  let c;
  if (h[0] !== o || h[1] !== t)
    (c = t && e(n, { bold: !0, color: o, children: t })), (h[0] = o), (h[1] = t), (h[2] = c);
  else c = h[2];
  let s;
  if (h[3] !== i || h[4] !== o || h[5] !== l || h[6] !== m || h[7] !== a || h[8] !== c)
    (s = r(g, {
      borderStyle: l,
      borderColor: o,
      flexDirection: "column",
      paddingX: m,
      gap: a,
      children: [c, i],
    })),
      (h[3] = i),
      (h[4] = o),
      (h[5] = l),
      (h[6] = m),
      (h[7] = a),
      (h[8] = c),
      (h[9] = s);
  else s = h[9];
  return s;
}
export { yC };
