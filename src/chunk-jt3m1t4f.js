// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { gs, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var o = fn(0);
function IF(r) {
  let i = v(3),
    { count: f, children: t } = r;
  const c = Se(o) + f;
  let n;
  if (i[0] !== t || i[1] !== c)
    (n = e(o, { value: c, children: t })), (i[0] = t), (i[1] = c), (i[2] = n);
  else n = i[2];
  return n;
}
function bA() {
  let { columns: r } = gs(Ke());
  return Math.max(1, r - Se(o));
}
export { IF, bA };
