// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Tdo, y$e } from "/$bunfs/root/chunk-tgngjq0q.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n, Rn } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function sG(H) {
  let y = v(10),
    { children: r, color: u, bold: m, linkHref: a } = H,
    o;
  if (y[0] !== r || y[1] !== a) {
    o = [];
    let l = 0;
    for (const i of r.matchAll(Tdo)) {
      let x = y$e(i[0]);
      let k = a === void 0 ? x : a(x);
      if (k === void 0) {
        continue;
      }
      if (i.index > l) o.push(r.slice(l, i.index));
      o.push(e(Rn, { url: k, children: k }, i.index)), (l = i.index + x.length);
    }
    let s;
    if (y[3] !== r || y[4] !== l) (s = r.slice(l)), (y[3] = r), (y[4] = l), (y[5] = s);
    else s = y[5];
    o.push(s);
    (y[0] = r), (y[1] = a), (y[2] = o);
  } else o = y[2];
  let s;
  if (y[6] !== m || y[7] !== u || y[8] !== o)
    (s = e(n, { color: u, bold: m, children: o })), (y[6] = m), (y[7] = u), (y[8] = o), (y[9] = s);
  else s = y[9];
  return s;
}
export { sG };
