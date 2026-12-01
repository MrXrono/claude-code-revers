// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { u4t } from "/$bunfs/root/chunk-br7fsq18.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
var to = {
    default: { eyes: "open", arms: "down", feet: "both" },
    "arms-up": { eyes: "open", arms: "up", feet: "both" },
    "look-left": { eyes: "left", arms: "down", feet: "both" },
    "look-right": { eyes: "right", arms: "down", feet: "both" },
  },
  J = {
    down: { r1L: " \u2590", r1R: "", r2L: "\u259D\u259C", r2R: "\u2588\u2580" },
    up: { r1L: "\u2597\u259F", r1R: "\u2584", r2L: " \u259C", r2R: "\u2588\u2598" },
    "one-up": { r1L: " \u2590", r1R: "\u2584", r2L: "\u259D\u259C", r2R: "\u2588\u2598" },
  },
  K = {
    open: [{ glyphs: "\u259B\u2588\u2588\u2588\u259B\u2588" }],
    left: [{ glyphs: "\u259F\u2588\u2588\u2588\u259F\u2588" }],
    right: [{ glyphs: "\u2588\u259F\u2588\u2588\u2588\u259F" }],
    closed: [
      { glyphs: "\u2582", lid: !0 },
      { glyphs: "\u2588\u2588\u2588" },
      { glyphs: "\u2582", lid: !0 },
      { glyphs: "\u2588" },
    ],
    wink: [
      { glyphs: "\u259B\u2588\u2588\u2588" },
      { glyphs: "\u2582", lid: !0 },
      { glyphs: "\u2588" },
    ],
  },
  M = {
    both: " \u259D\u259D   \u259D\u259D ",
    left: " \u259D\u259D      ",
    right: "      \u259D\u259D ",
  },
  Q = {
    open: " \u2597   \u2596 ",
    left: " \u2598   \u2598 ",
    right: " \u259D   \u259D ",
    closed: " \u2582   \u2582 ",
    wink: " \u2597   \u2582 ",
  },
  U = {
    "right-12": [
      { glyphs: " \u2590\u2588\u259C\u2588\u2588\u259B\u2588 ", from: 2, to: 8 },
      { glyphs: "\u259D\u259C\u2588\u2588\u2588\u2588\u2588\u2588\u2580", from: 2, to: 7 },
      { glyphs: " \u259D\u259D   \u259D\u259D ", from: 0, to: 0 },
    ],
    "right-30": [
      { glyphs: "  \u2588\u259B\u2588\u2588\u259B\u258C ", from: 2, to: 7 },
      { glyphs: " \u259D\u2588\u2588\u2588\u2588\u2588\u259B ", from: 2, to: 7 },
      { glyphs: "  \u2598\u2598  \u2598\u2598 ", from: 0, to: 0 },
    ],
    "right-55": [
      { glyphs: "  \u2590\u2588\u259B\u2588\u259C  ", from: 3, to: 7 },
      { glyphs: "  \u2590\u2588\u2588\u2588\u2588  ", from: 3, to: 7 },
      { glyphs: "  \u259D\u259D \u259D\u259D  ", from: 0, to: 0 },
    ],
    "right-75": [
      { glyphs: "   \u2588\u2588\u259B\u258C  ", from: 3, to: 6 },
      { glyphs: "   \u2588\u2588\u2588\u258C  ", from: 3, to: 6 },
      { glyphs: "   \u2598  \u2598  ", from: 0, to: 0 },
    ],
    edge: [
      { glyphs: "   \u2590\u2588\u2588   ", from: 4, to: 6 },
      { glyphs: "   \u2590\u2588\u2588   ", from: 4, to: 6 },
      { glyphs: "   \u259D \u259D   ", from: 0, to: 0 },
    ],
    "back-105": [
      { glyphs: "   \u2588\u2588\u2588\u258C  ", from: 3, to: 6 },
      { glyphs: "   \u2588\u2588\u2588\u258C  ", from: 3, to: 6 },
      { glyphs: "   \u2598  \u2598  ", from: 0, to: 0 },
    ],
    "back-125": [
      { glyphs: "  \u2590\u2588\u2588\u2588\u2588  ", from: 3, to: 7 },
      { glyphs: "  \u2590\u2588\u2588\u2588\u2588  ", from: 3, to: 7 },
      { glyphs: "  \u259D\u259D \u259D\u259D  ", from: 0, to: 0 },
    ],
    "back-150": [
      { glyphs: "  \u2588\u2588\u2588\u2588\u2588\u258C ", from: 2, to: 7 },
      { glyphs: " \u259D\u2588\u2588\u2588\u2588\u2588\u259B ", from: 2, to: 7 },
      { glyphs: "  \u2598\u2598  \u2598\u2598 ", from: 0, to: 0 },
    ],
    back: [
      { glyphs: " \u2590\u2588\u2588\u2588\u2588\u2588\u2588 ", from: 2, to: 8 },
      { glyphs: "\u259D\u259C\u2588\u2588\u2588\u2588\u2588\u2588\u2580", from: 2, to: 7 },
      { glyphs: " \u259D\u259D   \u259D\u259D ", from: 0, to: 0 },
    ],
    "left-75": [
      { glyphs: "   \u259B\u2588\u2588\u258C  ", from: 3, to: 6 },
      { glyphs: "   \u2588\u2588\u2588\u258C  ", from: 3, to: 6 },
      { glyphs: "   \u2598  \u2598  ", from: 0, to: 0 },
    ],
    "left-55": [
      { glyphs: "  \u2590\u259C\u259B\u2588\u2588  ", from: 3, to: 7 },
      { glyphs: "  \u2590\u2588\u2588\u2588\u2588  ", from: 3, to: 7 },
      { glyphs: "  \u259D\u259D \u259D\u259D  ", from: 0, to: 0 },
    ],
    "left-30": [
      { glyphs: "  \u259B\u2588\u2588\u259B\u2588\u258C ", from: 2, to: 7 },
      { glyphs: " \u259D\u2588\u2588\u2588\u2588\u2588\u259B ", from: 2, to: 7 },
      { glyphs: "  \u2598\u2598  \u2598\u2598 ", from: 0, to: 0 },
    ],
    "left-12": [
      { glyphs: " \u2590\u259B\u2588\u2588\u2588\u259C\u2588 ", from: 2, to: 8 },
      { glyphs: "\u259D\u259C\u2588\u2588\u2588\u2588\u2588\u2588\u2580", from: 2, to: 7 },
      { glyphs: " \u259D\u259D   \u259D\u259D ", from: 0, to: 0 },
    ],
  };
function Xus(a) {
  return typeof a === "string" ? to[a] : a;
}
function nlr(a) {
  return typeof a !== "string" && "facing" in a;
}
function uAe() {
  return !u4t();
}
function fAe(a) {
  let p = v(47),
    o;
  if (p[0] !== a) (o = a === void 0 ? {} : a), (p[0] = a), (p[1] = o);
  else o = p[1];
  let { pose: y, color: m, paint: f } = o,
    t = y === void 0 ? "default" : y,
    l = m === void 0 ? "clawd_body" : m;
  if (et()) {
    return null;
  }
  if (nlr(t)) {
    let d;
    if (p[2] !== l || p[3] !== t)
      (d = uAe() ? e(q, { facing: t.facing, color: l }) : e(P, { eyes: "open", color: l })),
        (p[2] = l),
        (p[3] = t),
        (p[4] = d);
    else d = p[4];
    return d;
  }
  let d;
  if (p[5] !== t) (d = Xus(t)), (p[5] = t), (p[6] = d);
  else d = p[6];
  let i = d;
  if (!uAe()) {
    let u;
    if (p[7] !== l || p[8] !== i.eyes)
      (u = e(P, { eyes: i.eyes, color: l })), (p[7] = l), (p[8] = i.eyes), (p[9] = u);
    else u = p[9];
    return u;
  }
  let h = J[i.arms],
    u;
  if (p[10] !== l || p[11] !== f) (u = f ?? (() => l)), (p[10] = l), (p[11] = f), (p[12] = u);
  else u = p[12];
  let s = u,
    b;
  if (p[13] !== i.eyes) {
    b = [];
    for (const yo of K[i.eyes]) {
      let z = b.at(-1);
      b.push({ span: yo, column: z ? z.column + z.span.glyphs.length : 2 });
    }
    (p[13] = i.eyes), (p[14] = b);
  } else b = p[14];
  let F;
  if (p[15] !== h.r1L || p[16] !== s)
    (F = e(c, { glyphs: h.r1L, column: 0, row: 0, paint: s })),
      (p[15] = h.r1L),
      (p[16] = s),
      (p[17] = F);
  else F = p[17];
  let _;
  if (p[18] !== s || p[19] !== b)
    (_ = b.map((k) => {
      let { span: oo, column: ro } = k;
      return e(
        c,
        { glyphs: oo.glyphs, column: ro, row: 0, paint: s, on: oo.lid ? "lid" : "eyes" },
        ro,
      );
    })),
      (p[18] = s),
      (p[19] = b),
      (p[20] = _);
  else _ = p[20];
  let k;
  if (p[21] !== h.r1R || p[22] !== s)
    (k = e(c, { glyphs: h.r1R, column: 8, row: 0, paint: s })),
      (p[21] = h.r1R),
      (p[22] = s),
      (p[23] = k);
  else k = p[23];
  let A;
  if (p[24] !== F || p[25] !== _ || p[26] !== k)
    (A = r(n, { children: [F, _, k] })), (p[24] = F), (p[25] = _), (p[26] = k), (p[27] = A);
  else A = p[27];
  let D;
  if (p[28] !== h.r2L || p[29] !== s)
    (D = e(c, { glyphs: h.r2L, column: 0, row: 1, paint: s })),
      (p[28] = h.r2L),
      (p[29] = s),
      (p[30] = D);
  else D = p[30];
  let T;
  if (p[31] !== s)
    (T = e(c, {
      glyphs: "\u2588\u2588\u2588\u2588\u2588",
      column: 2,
      row: 1,
      paint: s,
      on: "eyes",
    })),
      (p[31] = s),
      (p[32] = T);
  else T = p[32];
  let N;
  if (p[33] !== h.r2R || p[34] !== s)
    (N = e(c, { glyphs: h.r2R, column: 7, row: 1, paint: s })),
      (p[33] = h.r2R),
      (p[34] = s),
      (p[35] = N);
  else N = p[35];
  let B;
  if (p[36] !== D || p[37] !== T || p[38] !== N)
    (B = r(n, { children: [D, T, N] })), (p[36] = D), (p[37] = T), (p[38] = N), (p[39] = B);
  else B = p[39];
  const H = M[i.feet];
  let V;
  if (p[40] !== s || p[41] !== H)
    (V = e(n, { children: e(c, { glyphs: H, column: 0, row: 2, paint: s }) })),
      (p[40] = s),
      (p[41] = H),
      (p[42] = V);
  else V = p[42];
  let eo;
  if (p[43] !== B || p[44] !== V || p[45] !== A)
    (eo = r(g, { flexDirection: "column", flexShrink: 0, children: [A, B, V] })),
      (p[43] = B),
      (p[44] = V),
      (p[45] = A),
      (p[46] = eo);
  else eo = p[46];
  return eo;
}
function c({ glyphs: a, column: p, row: o, paint: y, on: m }) {
  let f = [];
  for (let [t, l] of Array.from(a).entries()) {
    let w = f.at(-1),
      d = l === " " && w ? w.color : y(p + t, o);
    if (w?.color === d) w.glyphs += l;
    else f.push({ glyphs: l, color: d });
  }
  return f.map((t, l) =>
    e(
      n,
      {
        color: m === "lid" ? "clawd_background" : t.color,
        backgroundColor: m === "lid" ? t.color : m && "clawd_background",
        children: t.glyphs,
      },
      l,
    ),
  );
}
function q(a) {
  let m = v(7),
    { facing: p, color: o } = a;
  const y = U[p];
  let f;
  if (m[0] !== o || m[1] !== y) {
    let t;
    if (m[3] !== o)
      (t = (l, w) => {
        let { glyphs: d, from: i, to: u } = l;
        return r(
          n,
          {
            color: o,
            children: [
              d.slice(0, i),
              e(n, { backgroundColor: "clawd_background", children: d.slice(i, u) }),
              d.slice(u),
            ],
          },
          w,
        );
      }),
        (m[3] = o),
        (m[4] = t);
    else t = m[4];
    f = y.map(t);
    (m[0] = o), (m[1] = y), (m[2] = f);
  } else f = m[2];
  let t;
  if (m[5] !== f)
    (t = e(g, { flexDirection: "column", flexShrink: 0, children: f })), (m[5] = f), (m[6] = t);
  else t = m[6];
  return t;
}
function P(a) {
  let y = v(19),
    { eyes: p, color: o } = a,
    m;
  if (y[0] !== o) (m = e(n, { color: o, children: "\u2597" })), (y[0] = o), (y[1] = m);
  else m = y[1];
  const f = Q[p];
  let t;
  if (y[2] !== o || y[3] !== f)
    (t = e(n, { color: "clawd_background", backgroundColor: o, children: f })),
      (y[2] = o),
      (y[3] = f),
      (y[4] = t);
  else t = y[4];
  let l;
  if (y[5] !== o) (l = e(n, { color: o, children: "\u2596" })), (y[5] = o), (y[6] = l);
  else l = y[6];
  let w;
  if (y[7] !== m || y[8] !== t || y[9] !== l)
    (w = r(n, { children: [m, t, l] })), (y[7] = m), (y[8] = t), (y[9] = l), (y[10] = w);
  else w = y[10];
  let d;
  if (y[11] === R) (d = " ".repeat(7)), (y[11] = d);
  else d = y[11];
  let i, u;
  if (y[12] !== o)
    (i = e(n, { backgroundColor: o, children: d })),
      (u = e(n, { color: o, children: "\u2598\u2598   \u259D\u259D" })),
      (y[12] = o),
      (y[13] = i),
      (y[14] = u);
  else (i = y[13]), (u = y[14]);
  let h;
  if (y[15] !== w || y[16] !== i || y[17] !== u)
    (h = r(g, { flexDirection: "column", alignItems: "center", children: [w, i, u] })),
      (y[15] = w),
      (y[16] = i),
      (y[17] = u),
      (y[18] = h);
  else h = y[18];
  return h;
}
export { Xus, nlr, uAe, fAe };
