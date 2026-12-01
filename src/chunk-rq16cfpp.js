// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { Ac, _h } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Au, aAt, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n, Hxt, ku } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { eN } from "/$bunfs/root/chunk-e02svrb3.js";
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { iKt, MF, JH, f8 } from "/$bunfs/root/chunk-d3tqjb36.js";
import { am } from "/$bunfs/root/chunk-ena3eadq.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { VS } from "/$bunfs/root/chunk-8ve7antc.js";
var fpe = {
    success: { icon: Fe.tick, color: "success", ariaLabel: "done:" },
    error: { icon: Fe.cross, color: "error", ariaLabel: "failed:" },
    warning: { icon: Fe.warning, color: "warning", ariaLabel: "warning:" },
    info: { icon: Fe.info, color: "suggestion", ariaLabel: "note:" },
    pending: { icon: Fe.circle, color: void 0, ariaLabel: "pending:" },
    loading: { icon: "\u2026", color: void 0, ariaLabel: "loading:" },
    running: { icon: Au, color: void 0, ariaLabel: "running:" },
    on: { icon: Fe.tick, color: "success", ariaLabel: "on:" },
    off: { icon: Fe.circle, color: void 0, ariaLabel: "off:" },
    working: { icon: aAt, color: void 0, ariaLabel: "working:" },
    needsYou: { icon: aAt, color: "warning", ariaLabel: "needs you:" },
    idle: { icon: aAt, color: void 0, ariaLabel: "idle:" },
    failed: { icon: aAt, color: "error", ariaLabel: "error:" },
  },
  C = { working: aAt, needsYou: "!", idle: "\u25E6", failed: "\xD7" },
  k = 8,
  M = 200;
function Hun() {
  return Math.max(...Object.values(fpe).map((u) => ie(u.icon)));
}
function Sle() {
  return Hun() + 1;
}
function Sn(u) {
  let c = v(20),
    { status: i, "aria-label": s, withSpace: d, slot: o } = u,
    a = d === void 0 ? !1 : d;
  if (i === void 0) {
    let m;
    if (c[0] !== o) (m = o && e(n, { children: " ".repeat(Sle()) })), (c[0] = o), (c[1] = m);
    else m = c[1];
    return m;
  }
  let t = fpe[i],
    m;
  if (c[2] !== s || c[3] !== t || c[4] !== o)
    (m = s ?? (o === "trailing" ? _h(t.ariaLabel, ":") : t.ariaLabel)),
      (c[2] = s),
      (c[3] = t),
      (c[4] = o),
      (c[5] = m);
  else m = c[5];
  let l = m;
  if (B(i)) {
    let f;
    if (c[6] !== o || c[7] !== l || c[8] !== i || c[9] !== a)
      (f = e(I, { status: i, spoken: l, slot: o, withSpace: a })),
        (c[6] = o),
        (c[7] = l),
        (c[8] = i),
        (c[9] = a),
        (c[10] = f);
    else f = c[10];
    return f;
  }
  const f = t.color,
    p = !t.color;
  let g;
  if (c[11] !== t.icon || c[12] !== o || c[13] !== l || c[14] !== a)
    (g = y(t.icon, l, o, a)), (c[11] = t.icon), (c[12] = o), (c[13] = l), (c[14] = a), (c[15] = g);
  else g = c[15];
  let h;
  if (c[16] !== t.color || c[17] !== p || c[18] !== g)
    (h = e(n, { color: f, dimColor: p, children: g })),
      (c[16] = t.color),
      (c[17] = p),
      (c[18] = g),
      (c[19] = h);
  else h = c[19];
  return h;
}
function y(u, i, s, d) {
  let o = s === void 0 ? d && " " : Ac(" ", Sle() - ie(u));
  return r(de, {
    children: [
      s === "trailing" && o,
      e(n, { "aria-label": i, children: u }),
      s !== "trailing" && o,
    ],
  });
}
function B(u) {
  return u in C;
}
function I(u) {
  let c = v(17),
    { status: i, spoken: s, slot: d, withSpace: o } = u,
    a = eN(),
    m;
  if (c[0] !== a.subtle) (m = f8(a.subtle)), (c[0] = a.subtle), (c[1] = m);
  else m = c[1];
  let t = m,
    l;
  if (c[2] !== a.inactive) (l = f8(a.inactive)), (c[2] = a.inactive), (c[3] = l);
  else l = c[3];
  let f = l,
    { color: p } = fpe[i],
    g = Pe.level >= 2 && t !== null && f !== null;
  const h = g ? aAt : C[i];
  let K;
  if (c[4] !== d || c[5] !== s || c[6] !== h || c[7] !== o)
    (K = y(h, s, d, o)), (c[4] = d), (c[5] = s), (c[6] = h), (c[7] = o), (c[8] = K);
  else K = c[8];
  let b = K;
  if (g && i === "working") {
    let S;
    if (c[9] !== f || c[10] !== t || c[11] !== b)
      (S = e(N, { dimmer: t, dim: f, children: b })),
        (c[9] = f),
        (c[10] = t),
        (c[11] = b),
        (c[12] = S);
    else S = c[12];
    return S;
  }
  const S = !p;
  let Q;
  if (c[13] !== p || c[14] !== b || c[15] !== S)
    (Q = e(n, { color: p, dimColor: S, children: b })),
      (c[13] = p),
      (c[14] = b),
      (c[15] = S),
      (c[16] = Q);
  else Q = c[16];
  return Q;
}
function N(u) {
  let m = v(8),
    { dimmer: i, dim: s, children: d } = u,
    o = am(),
    a = Math.ceil(Hxt(M) / VS) * VS,
    [, c] = ku(o ? null : a),
    t;
  if (m[0] !== s || m[1] !== i || m[2] !== o || m[3] !== c)
    (t = o ? "subtle" : JH(MF(i, s, iKt(Math.floor(c / a) % k, k)))),
      (m[0] = s),
      (m[1] = i),
      (m[2] = o),
      (m[3] = c),
      (m[4] = t);
  else t = m[4];
  let l = t,
    f;
  if (m[5] !== d || m[6] !== l)
    (f = e(n, { color: l, children: d })), (m[5] = d), (m[6] = l), (m[7] = f);
  else f = m[7];
  return f;
}
export { fpe, Hun, Sle, Sn };
