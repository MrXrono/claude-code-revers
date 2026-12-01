// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, NM } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function J1n(p) {
  let i = v(10),
    o,
    r,
    t;
  if (i[0] !== p)
    ({ active: o, children: t, ...r } = p), (i[0] = p), (i[1] = o), (i[2] = r), (i[3] = t);
  else (o = i[1]), (r = i[2]), (t = i[3]);
  let c;
  if (i[4] !== o) (c = { line: 0, column: 0, active: o }), (i[4] = o), (i[5] = c);
  else c = i[5];
  let s = NM(c),
    f;
  if (i[6] !== r || i[7] !== t || i[8] !== s)
    (f = e(g, { ...r, ref: s, children: t })), (i[6] = r), (i[7] = t), (i[8] = s), (i[9] = f);
  else f = i[9];
  return f;
}
export { J1n };
