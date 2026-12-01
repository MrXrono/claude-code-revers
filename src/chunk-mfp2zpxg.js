// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Cxt } from "/$bunfs/root/chunk-1nrkc85p.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function wl(a) {
  let d = v(4),
    { multiline: i, children: t } = a,
    o = et(),
    n;
  if (d[0] !== t || d[1] !== o || d[2] !== i)
    (n = i || o ? e(Cxt, { children: t }) : t), (d[0] = t), (d[1] = o), (d[2] = i), (d[3] = n);
  else n = d[3];
  return n;
}
export { wl };
