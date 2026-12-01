// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { $d } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function zBn(s) {
  let b = v(3),
    { children: u, exitActive: o, onInterrupt: x, italic: r } = s,
    R = o === void 0 ? !0 : o,
    t = r === void 0 ? !1 : r,
    { pending: y, keyName: N } = $d(void 0, x, R);
  const i = y ? `Press ${N} again to exit` : u;
  let a;
  if (b[0] !== t || b[1] !== i)
    (a = e(n, { dimColor: !0, italic: t, children: i })), (b[0] = t), (b[1] = i), (b[2] = a);
  else a = b[2];
  return a;
}
export { zBn };
