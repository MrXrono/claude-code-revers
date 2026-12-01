// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Ql } from "/$bunfs/root/chunk-3wg0198d.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
function wo(f) {
  let i = v(11),
    { children: o, hint: c } = f,
    m,
    p;
  if (i[0] === R) (m = []), (p = { isEmptyList: !0 }), (i[0] = m), (i[1] = p);
  else (m = i[0]), (p = i[1]);
  if ((Ql(m, p), !c)) {
    let t;
    if (i[2] !== o) (t = e(n, { dimColor: !0, children: o })), (i[2] = o), (i[3] = t);
    else t = i[3];
    return t;
  }
  let t;
  if (i[4] !== o) (t = e(n, { dimColor: !0, children: o })), (i[4] = o), (i[5] = t);
  else t = i[5];
  let d;
  if (i[6] !== c) (d = e(n, { dimColor: !0, children: c })), (i[6] = c), (i[7] = d);
  else d = i[7];
  let a;
  if (i[8] !== t || i[9] !== d)
    (a = r(g, { flexDirection: "column", children: [t, d] })), (i[8] = t), (i[9] = d), (i[10] = a);
  else a = i[10];
  return a;
}
export { wo };
