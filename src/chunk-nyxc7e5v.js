// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { r } from "/$bunfs/root/chunk-zwbb8f7v.js";
function Fs(h) {
  let p = v(2),
    { children: e, when: o } = h;
  if (!(o === void 0 ? !0 : o)) {
    return null;
  }
  let t;
  if (p[0] !== e) (t = r(n, { dimColor: !0, children: [" (", e, ")"] })), (p[0] = e), (p[1] = t);
  else t = p[1];
  return t;
}
export { Fs };
