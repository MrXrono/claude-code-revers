// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
function fi(p) {
  let l = v(7),
    { children: i, subtitle: t } = p,
    o;
  if (l[0] !== i) (o = e(n, { bold: !0, children: i })), (l[0] = i), (l[1] = o);
  else o = l[1];
  let c;
  if (l[2] !== t) (c = t && e(n, { dimColor: !0, children: t })), (l[2] = t), (l[3] = c);
  else c = l[3];
  let a;
  if (l[4] !== o || l[5] !== c)
    (a = r(g, { flexDirection: "column", children: [o, c] })), (l[4] = o), (l[5] = c), (l[6] = a);
  else a = l[6];
  return a;
}
export { fi };
