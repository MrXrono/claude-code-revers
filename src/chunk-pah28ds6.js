// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function Di(i) {
  let c = v(3),
    { children: o, addMargin: r } = i;
  const a = (r === void 0 ? !1 : r) ? 1 : 0;
  let d;
  if (c[0] !== o || c[1] !== a)
    (d = e(g, { flexDirection: "column", marginTop: a, width: "100%", children: o })),
      (c[0] = o),
      (c[1] = a),
      (c[2] = d);
  else d = c[2];
  return d;
}
export { Di };
