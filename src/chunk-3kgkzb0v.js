// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { apt } from "/$bunfs/root/chunk-ymmgsn31.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function $y(c) {
  let p = v(2),
    { children: r } = c;
  if (!apt(r)) {
    return null;
  }
  let t;
  if (p[0] !== r) (t = e(g, { gap: 1, children: r })), (p[0] = r), (p[1] = t);
  else t = p[1];
  return t;
}
export { $y };
