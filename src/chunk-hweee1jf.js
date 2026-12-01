// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Ql } from "/$bunfs/root/chunk-3wg0198d.js";
import { DQe } from "/$bunfs/root/chunk-n5f6x9x9.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
function Ht(x) {
  let t = v(9),
    { message: m, subtitle: o } = x,
    c;
  if (t[0] === R) (c = []), (t[0] = c);
  else c = t[0];
  Ql(c);
  let f;
  if (t[1] === R) (f = e(g, { flexShrink: 0, children: e(DQe, {}) })), (t[1] = f);
  else f = t[1];
  let i;
  if (t[2] !== m) (i = e(n, { children: m })), (t[2] = m), (t[3] = i);
  else i = t[3];
  let s;
  if (t[4] !== o) (s = o && e(n, { dimColor: !0, children: o })), (t[4] = o), (t[5] = s);
  else s = t[5];
  let l;
  if (t[6] !== i || t[7] !== s)
    (l = r(g, {
      flexDirection: "row",
      children: [f, r(g, { flexDirection: "column", flexShrink: 1, children: [i, s] })],
    })),
      (t[6] = i),
      (t[7] = s),
      (t[8] = l);
  else l = t[8];
  return l;
}
export { Ht };
