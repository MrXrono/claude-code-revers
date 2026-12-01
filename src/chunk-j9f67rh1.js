// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { qr } from "/$bunfs/root/chunk-npdh2m4n.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
function lx(h) {
  let N = v(11),
    { title: t, children: i, yes: c, no: d, risky: a, onYes: l, onNo: o } = h,
    s = d === void 0 ? "No, cancel" : d,
    n;
  if (N[0] !== s || N[1] !== o || N[2] !== l || N[3] !== a || N[4] !== c)
    (n = e(qr, { confirmLabel: c, cancelLabel: s, risky: a, onConfirm: l, onCancel: o })),
      (N[0] = s),
      (N[1] = o),
      (N[2] = l),
      (N[3] = a),
      (N[4] = c),
      (N[5] = n);
  else n = N[5];
  let p;
  if (N[6] !== i || N[7] !== o || N[8] !== n || N[9] !== t)
    (p = r(Je, { title: t, onCancel: o, children: [i, n] })),
      (N[6] = i),
      (N[7] = o),
      (N[8] = n),
      (N[9] = t),
      (N[10] = p);
  else p = N[10];
  return p;
}
export { lx };
