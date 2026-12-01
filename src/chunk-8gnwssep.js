// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { Ht } from "/$bunfs/root/chunk-hweee1jf.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function X6(r) {
  let i = v(6),
    { title: t, message: s, onClose: a } = r,
    o;
  if (i[0] !== s) (o = e(Ht, { message: s })), (i[0] = s), (i[1] = o);
  else o = i[1];
  let l;
  if (i[2] !== a || i[3] !== o || i[4] !== t)
    (l = e(Je, { title: t, onCancel: a, escapeAction: "close", children: o })),
      (i[2] = a),
      (i[3] = o),
      (i[4] = t),
      (i[5] = l);
  else l = i[5];
  return l;
}
export { X6 };
