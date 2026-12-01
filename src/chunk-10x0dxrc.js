// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function Rb(d) {
  let r = v(5),
    { title: t, subtitle: o, children: l, onClose: c } = d,
    i;
  if (r[0] !== l || r[1] !== c || r[2] !== o || r[3] !== t)
    (i = e(Je, { title: t, subtitle: o, onCancel: c, escapeAction: "close", children: l })),
      (r[0] = l),
      (r[1] = c),
      (r[2] = o),
      (r[3] = t),
      (r[4] = i);
  else i = r[4];
  return i;
}
export { Rb };
