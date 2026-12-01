// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { r } from "/$bunfs/root/chunk-zwbb8f7v.js";
function vI(u) {
  let t = v(10),
    { added: d, removed: e, bold: o } = u;
  if (d === 0 && e === 0) {
    return null;
  }
  let m;
  if (t[0] !== d || t[1] !== o)
    (m = d > 0 && r(n, { color: "diffAddedWord", bold: o, children: ["+", d] })),
      (t[0] = d),
      (t[1] = o),
      (t[2] = m);
  else m = t[2];
  const f = d > 0 && e > 0 && " ";
  let b;
  if (t[3] !== o || t[4] !== e)
    (b = e > 0 && r(n, { color: "diffRemovedWord", bold: o, children: ["-", e] })),
      (t[3] = o),
      (t[4] = e),
      (t[5] = b);
  else b = t[5];
  let c;
  if (t[6] !== m || t[7] !== f || t[8] !== b)
    (c = r(n, { children: [m, f, b] })), (t[6] = m), (t[7] = f), (t[8] = b), (t[9] = c);
  else c = t[9];
  return c;
}
export { vI };
