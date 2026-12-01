// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { apt } from "/$bunfs/root/chunk-ymmgsn31.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function ee(n) {
  let i = v(3),
    { children: o, compact: r } = n,
    l = r === void 0 ? !1 : r;
  if (!apt(o)) {
    return null;
  }
  const c = l ? 0 : 1;
  let a;
  if (i[0] !== o || i[1] !== c)
    (a = e(g, { flexDirection: "column", gap: c, children: o })),
      (i[0] = o),
      (i[1] = c),
      (i[2] = a);
  else a = i[2];
  return a;
}
export { ee };
