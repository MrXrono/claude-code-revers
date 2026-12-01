// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { gs, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { g } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, O, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var n = fn(null),
  YV = 1;
function TBe(D) {
  let m = v(12),
    { box: k, reserve: l, onKeyDown: t, children: u } = D,
    E = O(null),
    o = k ?? E,
    { rows: c } = gs(Ke()),
    h = LM(),
    a = t !== void 0 || !!h?.takesUnusedKeys,
    r;
  if (m[0] !== o || m[1] !== l || m[2] !== c || m[3] !== a)
    (r = { box: o, rows: c, reserve: l, takesUnusedKeys: a }),
      (m[0] = o),
      (m[1] = l),
      (m[2] = c),
      (m[3] = a),
      (m[4] = r);
  else r = m[4];
  let s;
  if (m[5] !== o || m[6] !== u || m[7] !== t)
    (s = e(g, { ref: o, flexDirection: "column", onKeyDown: t, children: u })),
      (m[5] = o),
      (m[6] = u),
      (m[7] = t),
      (m[8] = s);
  else s = m[8];
  let d;
  if (m[9] !== r || m[10] !== s)
    (d = e(n, { value: r, children: s })), (m[9] = r), (m[10] = s), (m[11] = d);
  else d = m[11];
  return d;
}
function LM() {
  return Se(n);
}
export { YV, TBe, LM };
