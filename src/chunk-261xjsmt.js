// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { u1n } from "/$bunfs/root/chunk-v10z51jh.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
var Yir = 200;
function TX(A) {
  let s = v(25),
    {
      title: t,
      subtitle: p,
      onClose: o,
      onBack: a,
      isEscapeBack: r,
      onStop: c,
      keys: d,
      children: b,
    } = A,
    W = r === void 0 ? !1 : r,
    D;
  if (s[0] !== d) (D = d === void 0 ? [] : d), (s[0] = d), (s[1] = D);
  else D = s[1];
  let g = D,
    C = W ? a : void 0;
  const T = C ?? o,
    E = C ? "go back" : "close",
    N = a && !C ? "go back" : "",
    S = a ?? o;
  let k;
  if (s[2] !== N || s[3] !== S)
    (k = { on: "left", hint: N, run: S }), (s[2] = N), (s[3] = S), (s[4] = k);
  else k = s[4];
  let u;
  if (s[5] !== c) (u = c ? [{ on: "x", hint: "stop", run: c }] : []), (s[5] = c), (s[6] = u);
  else u = s[6];
  let y;
  if (s[7] !== o) (y = { action: "confirm:yes", hint: "", run: o }), (s[7] = o), (s[8] = y);
  else y = s[8];
  let I;
  if (s[9] === R) (I = ["enter", " "]), (s[9] = I);
  else I = s[9];
  let f;
  if (s[10] !== o) (f = { on: I, hint: "close", run: o }), (s[10] = o), (s[11] = f);
  else f = s[11];
  let B;
  if (s[12] !== g || s[13] !== y || s[14] !== f || s[15] !== k || s[16] !== u)
    (B = [k, ...u, ...g, y, f]),
      (s[12] = g),
      (s[13] = y),
      (s[14] = f),
      (s[15] = k),
      (s[16] = u),
      (s[17] = B);
  else B = s[17];
  let K;
  if (s[18] !== b || s[19] !== p || s[20] !== B || s[21] !== T || s[22] !== E || s[23] !== t)
    (K = e(Je, { title: t, subtitle: p, onCancel: T, escapeAction: E, keys: B, children: b })),
      (s[18] = b),
      (s[19] = p),
      (s[20] = B),
      (s[21] = T),
      (s[22] = E),
      (s[23] = t),
      (s[24] = K);
  else K = s[24];
  return K;
}
function yQe(A) {
  let o = v(5),
    { status: t, children: p } = A,
    a;
  if (o[0] !== t)
    (a = t === "running" || t === "pending" ? void 0 : u1n(t)), (o[0] = t), (o[1] = a);
  else a = o[1];
  const r = p ?? (t === "killed" ? "stopped" : t);
  let c;
  if (o[2] !== a || o[3] !== r)
    (c = e(n, { color: a, children: r })), (o[2] = a), (o[3] = r), (o[4] = c);
  else c = o[4];
  return c;
}
export { Yir, TX, yQe };
