// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { fi } from "/$bunfs/root/chunk-f9b7rdza.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
function Nw(n) {
  let i = v(5),
    { title: o, children: c } = n,
    t;
  if (i[0] !== o) (t = e(fi, { children: o })), (i[0] = o), (i[1] = t);
  else t = i[1];
  let a;
  if (i[2] !== c || i[3] !== t)
    (a = r(g, { flexDirection: "column", children: [t, c] })), (i[2] = c), (i[3] = t), (i[4] = a);
  else a = i[4];
  return a;
}
export { Nw };
