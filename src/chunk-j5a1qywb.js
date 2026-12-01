// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { fpe, Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
function rt(k) {
  let t = v(18),
    { status: a, children: R, hint: o, detail: l, "aria-label": f } = k,
    { color: i } = fpe[a],
    c;
  if (t[0] !== f || t[1] !== a)
    (c = e(g, { width: 2, flexShrink: 0, children: e(Sn, { status: a, "aria-label": f }) })),
      (t[0] = f),
      (t[1] = a),
      (t[2] = c);
  else c = t[2];
  const p = !i;
  let s;
  if (t[3] !== o)
    (s = o ? r(n, { dimColor: !0, children: [" \xB7 ", o] }) : null), (t[3] = o), (t[4] = s);
  else s = t[4];
  let d;
  if (t[5] !== R || t[6] !== i || t[7] !== p || t[8] !== s)
    (d = r(n, { color: i, dimColor: p, children: [R, s] })),
      (t[5] = R),
      (t[6] = i),
      (t[7] = p),
      (t[8] = s),
      (t[9] = d);
  else d = t[9];
  let u;
  if (t[10] !== l) (u = l ? e(n, { dimColor: !0, children: l }) : null), (t[10] = l), (t[11] = u);
  else u = t[11];
  let h;
  if (t[12] !== d || t[13] !== u)
    (h = r(g, { flexDirection: "column", flexShrink: 1, children: [d, u] })),
      (t[12] = d),
      (t[13] = u),
      (t[14] = h);
  else h = t[14];
  let N;
  if (t[15] !== c || t[16] !== h)
    (N = r(g, { flexDirection: "row", children: [c, h] })), (t[15] = c), (t[16] = h), (t[17] = N);
  else N = t[17];
  return N;
}
export { rt };
