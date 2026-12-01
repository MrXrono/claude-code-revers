// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { apt } from "/$bunfs/root/chunk-ymmgsn31.js";
import { IF } from "/$bunfs/root/chunk-jt3m1t4f.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
var o = 2;
function Ks(c) {
  let i = v(2),
    { children: r } = c;
  if (!apt(r)) {
    return null;
  }
  let n;
  if (i[0] !== r)
    (n = e(g, {
      flexDirection: "column",
      paddingLeft: o,
      children: e(IF, { count: o, children: r }),
    })),
      (i[0] = r),
      (i[1] = n);
  else n = i[1];
  return n;
}
export { Ks };
