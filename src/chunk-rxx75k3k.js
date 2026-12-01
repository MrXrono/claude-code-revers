// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { G$, mz, V2e, _lo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { zi } from "/$bunfs/root/chunk-n4zf9tpy.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { Qi } from "/$bunfs/root/chunk-qzd5b4n4.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { oe, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
var S = "cyan_FOR_SUBAGENTS_ONLY";
function o2(i) {
  if (!i) return S;
  if (mz(i)) return G$[i];
  return `ansi:${i}`;
}
function pAe(i) {
  let o = v(12),
    { name: p, color: d, source: l, summary: c } = i,
    a;
  if (o[0] !== l)
    (a = l ? r(n, { dimColor: !0, children: [" ", l] }) : null), (o[0] = l), (o[1] = a);
  else a = o[1];
  let f;
  if (o[2] === R) (f = e(n, { "aria-hidden": !0, children: Fe.pointer })), (o[2] = f);
  else f = o[2];
  let s;
  if (o[3] !== d || o[4] !== p || o[5] !== a)
    (s = r(n, { color: d, children: ["@ ", p, a, f] })),
      (o[3] = d),
      (o[4] = p),
      (o[5] = a),
      (o[6] = s);
  else s = o[6];
  let m;
  if (o[7] !== c) (m = c ? r(n, { children: [" ", c] }) : null), (o[7] = c), (o[8] = m);
  else m = o[8];
  let t;
  if (o[9] !== s || o[10] !== m)
    (t = r(g, { children: [s, m] })), (o[9] = s), (o[10] = m), (o[11] = t);
  else t = o[11];
  return t;
}
V();
var P = { keyCase: "lower" };
function hBe(i) {
  let t = v(18),
    { displayName: p, qualifier: d, count: l, addMargin: c, fallbackLabel: o, body: a } = i,
    f = l === void 0 ? 1 : l,
    s = c === void 0 ? !0 : c,
    m = zi("app:toggleTranscript", "Global", "ctrl+o"),
    q;
  if (t[0] !== p || t[1] !== o) (q = V2e(p) || o), (t[0] = p), (t[1] = o), (t[2] = q);
  else q = t[2];
  let C = q,
    w;
  if (t[3] !== a) (w = a ? _lo(a) : ""), (t[3] = a), (t[4] = w);
  else w = t[4];
  let u = w;
  const N = f === 1 ? "Message" : `${f} messages`,
    _ = d ? ` (${d})` : "";
  let y;
  if (t[5] !== u) (y = u ? r(n, { italic: !0, children: [": ", u] }) : ""), (t[5] = u), (t[6] = y);
  else y = t[6];
  let T;
  if (t[7] !== m)
    (T = e(Ae, { chord: m, action: "expand", parens: !0, format: P })), (t[7] = m), (t[8] = T);
  else T = t[8];
  let b;
  if (t[9] !== C || t[10] !== N || t[11] !== _ || t[12] !== y || t[13] !== T)
    (b = r(n, { dimColor: !0, children: [N, " from @", C, _, y, " ", T] })),
      (t[9] = C),
      (t[10] = N),
      (t[11] = _),
      (t[12] = y),
      (t[13] = T),
      (t[14] = b);
  else b = t[14];
  let G;
  if (t[15] !== s || t[16] !== b)
    (G = e(Qi, { addMargin: s, glyph: Fe.pointerSmall, dimColor: !0, children: b })),
      (t[15] = s),
      (t[16] = b),
      (t[17] = G);
  else G = t[17];
  return G;
}
export { o2, pAe, hBe };
