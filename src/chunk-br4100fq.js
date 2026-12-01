// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, g } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function lf(s) {
  let b = v(6),
    { children: r, paddingX: a, marginTop: o, marginBottom: n } = s,
    d = a === void 0 ? 1 : a;
  const t = et() ? void 0 : "dashed";
  let i;
  if (b[0] !== r || b[1] !== n || b[2] !== o || b[3] !== d || b[4] !== t)
    (i = e(g, {
      borderStyle: t,
      borderColor: "subtle",
      borderLeft: !1,
      borderRight: !1,
      flexDirection: "column",
      overflow: "hidden",
      paddingX: d,
      marginTop: o,
      marginBottom: n,
      children: r,
    })),
      (b[0] = r),
      (b[1] = n),
      (b[2] = o),
      (b[3] = d),
      (b[4] = t),
      (b[5] = i);
  else i = b[5];
  return i;
}
export { lf };
