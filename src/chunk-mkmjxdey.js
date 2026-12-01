// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function ud(P) {
  let K = v(8),
    {
      onKeyDown: o,
      onPaste: t,
      flexDirection: s,
      gap: n,
      tabIndex: p,
      autoFocus: d,
      children: a,
    } = P,
    r = s === void 0 ? "column" : s,
    c = p === void 0 ? 0 : p,
    i = d === void 0 ? !0 : d,
    u;
  if (
    K[0] !== i ||
    K[1] !== a ||
    K[2] !== r ||
    K[3] !== n ||
    K[4] !== o ||
    K[5] !== t ||
    K[6] !== c
  )
    (u = e(g, {
      flexDirection: r,
      gap: n,
      tabIndex: c,
      autoFocus: i,
      onKeyDown: o,
      onPaste: t,
      children: a,
    })),
      (K[0] = i),
      (K[1] = a),
      (K[2] = r),
      (K[3] = n),
      (K[4] = o),
      (K[5] = t),
      (K[6] = c),
      (K[7] = u);
  else u = K[7];
  return u;
}
export { ud };
