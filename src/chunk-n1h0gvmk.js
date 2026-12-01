// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { gl } from "/$bunfs/root/chunk-mn7esqyv.js";
import { g } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { IF } from "/$bunfs/root/chunk-jt3m1t4f.js";
import { Oh } from "/$bunfs/root/chunk-ssnc6ccr.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var gw = 2,
  M1 = 0,
  wAe = 2,
  cjn = fn(!1);
function D_(X) {
  let i = v(19),
    { children: s, color: f, insetX: m } = X,
    R = Se(cjn);
  if (gl() || R) {
    const o = m ?? M1;
    const n = 2 * (m ?? M1);
    let t;
    if (i[0] !== s || i[1] !== n)
      (t = e(IF, { count: n, children: s })), (i[0] = s), (i[1] = n), (i[2] = t);
    else t = i[2];
    let c;
    if (i[3] !== o || i[4] !== t)
      (c = e(g, { flexDirection: "column", paddingX: o, flexShrink: 0, children: t })),
        (i[3] = o),
        (i[4] = t),
        (i[5] = c);
    else c = i[5];
    return c;
  }
  let o;
  if (i[6] !== f) (o = e(Oh, { color: f })), (i[6] = f), (i[7] = o);
  else o = i[7];
  const n = m ?? gw,
    t = 2 * (m ?? gw);
  let c;
  if (i[8] !== s) (c = e(cjn, { value: !0, children: s })), (i[8] = s), (i[9] = c);
  else c = i[9];
  let l;
  if (i[10] !== t || i[11] !== c)
    (l = e(IF, { count: t, children: c })), (i[10] = t), (i[11] = c), (i[12] = l);
  else l = i[12];
  let a;
  if (i[13] !== n || i[14] !== l)
    (a = e(g, { flexDirection: "column", paddingX: n, children: l })),
      (i[13] = n),
      (i[14] = l),
      (i[15] = a);
  else a = i[15];
  let u;
  if (i[16] !== o || i[17] !== a)
    (u = r(g, { flexDirection: "column", paddingTop: 1, children: [o, a] })),
      (i[16] = o),
      (i[17] = a),
      (i[18] = u);
  else u = i[18];
  return u;
}
export { gw, M1, wAe, cjn, D_ };
