// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
function IM(f) {
  let c = v(3),
    { action: t } = f,
    o = t === void 0 ? "continue" : t,
    i;
  if (c[0] === R) (i = e(n, { bold: !0, children: "Enter" })), (c[0] = i);
  else i = c[0];
  let a;
  if (c[1] !== o)
    (a = r(n, { color: "permission", children: ["Press ", i, " to ", o] })), (c[1] = o), (c[2] = a);
  else a = c[2];
  return a;
}
export { IM };
