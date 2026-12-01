// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { kT, It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rd } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { jr } from "/$bunfs/root/chunk-fec5znh0.js";
import { uu } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Mn, Yw } from "/$bunfs/root/chunk-1fvrae1a.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n, Ro } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { no } from "/$bunfs/root/chunk-djkba0fa.js";
import { TI } from "/$bunfs/root/chunk-86cxz710.js";
import { sm } from "/$bunfs/root/chunk-6g3wxcd7.js";
import { Nt } from "/$bunfs/root/chunk-mqdb1wcd.js";
import { $y } from "/$bunfs/root/chunk-3kgkzb0v.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
function RQe(d) {
  let t = v(11),
    { elapsedTimeSeconds: s, timeoutMs: l } = d;
  if (s === void 0 && !l) {
    return null;
  }
  let o;
  if (t[0] !== s) (o = s !== void 0 && Mn(s * 1000)), (t[0] = s), (t[1] = o);
  else o = t[1];
  let i;
  if (t[2] !== l) (i = l && `timeout ${Mn(l, { hideTrailingZeros: !0 })}`), (t[2] = l), (t[3] = i);
  else i = t[3];
  let p;
  if (t[4] !== o || t[5] !== i) (p = [o, i]), (t[4] = o), (t[5] = i), (t[6] = p);
  else p = t[6];
  let u = p,
    a;
  if (t[7] !== u) (a = u.filter(Boolean)), (t[7] = u), (t[8] = a);
  else a = t[8];
  const m = a.join(" \xB7 ");
  let S;
  if (t[9] !== m) (S = r(n, { dimColor: !0, children: ["(", m, ")"] })), (t[9] = m), (t[10] = S);
  else S = t[10];
  return S;
}
var h = 5,
  _ = 5;
function gBe(d) {
  let m = v(31),
    {
      output: s,
      fullOutput: l,
      elapsedTimeSeconds: t,
      totalLines: o,
      totalBytes: i,
      timeoutMs: p,
      verbose: u,
    } = d,
    { columns: a } = Ke(),
    S;
  if (m[0] !== a || m[1] !== s || m[2] !== u)
    (S = u ? null : k(s, a)), (m[0] = a), (m[1] = s), (m[2] = u), (m[3] = S);
  else S = m[3];
  let c = S,
    U;
  if (m[4] !== l || m[5] !== c) (U = c ? c.text : rd(l.trim())), (m[4] = l), (m[5] = c), (m[6] = U);
  else U = m[6];
  let M = U;
  if (!M) {
    let T;
    if (m[7] === R) (T = e(n, { dimColor: !0, children: "Running\u2026 " })), (m[7] = T);
    else T = m[7];
    let f;
    if (m[8] !== t || m[9] !== p)
      (f = e(no, {
        children: r(TI, { children: [T, e(RQe, { elapsedTimeSeconds: t, timeoutMs: p })] }),
      })),
        (m[8] = t),
        (m[9] = p),
        (m[10] = f);
    else f = m[10];
    return f;
  }
  let X = c
      ? h
      : It(
          l,
          `
`,
        ) + 1,
    A = (o ? Math.max(0, o - X) : 0) + (c?.dropped ?? 0),
    T;
  if (m[11] !== A || m[12] !== i || m[13] !== o)
    (T = i && o ? `~${o} lines` : Yw(A)), (m[11] = A), (m[12] = i), (m[13] = o), (m[14] = T);
  else T = m[14];
  let y = T,
    f;
  if (m[15] !== M)
    (f = e(n, { dimColor: !0, children: e(Ro, { children: M }) })), (m[15] = M), (m[16] = f);
  else f = m[16];
  let x;
  if (m[17] !== y) (x = y ? e(n, { dimColor: !0, children: y }) : null), (m[17] = y), (m[18] = x);
  else x = m[18];
  let P;
  if (m[19] !== t || m[20] !== p)
    (P = e(RQe, { elapsedTimeSeconds: t, timeoutMs: p })), (m[19] = t), (m[20] = p), (m[21] = P);
  else P = m[21];
  let B;
  if (m[22] !== i)
    (B = i ? e(n, { dimColor: !0, children: wn(i) }) : null), (m[22] = i), (m[23] = B);
  else B = m[23];
  let O;
  if (m[24] !== x || m[25] !== P || m[26] !== B)
    (O = r($y, { children: [x, P, B] })), (m[24] = x), (m[25] = P), (m[26] = B), (m[27] = O);
  else O = m[27];
  let W;
  if (m[28] !== f || m[29] !== O)
    (W = e(no, { children: e(TI, { children: r(ee, { compact: !0, children: [f, O] }) }) })),
      (m[28] = f),
      (m[29] = O),
      (m[30] = W);
  else W = m[30];
  return W;
}
function Ewi({ output: d, fullOutput: s, totalLines: l }, t) {
  if (!s.trim()) return !1;
  return (l ?? 0) > h || k(d, t).clipped;
}
function k(d, s) {
  let l = Math.max(1, s - _),
    t = rd(d.trim())
      .replace(
        /\r\n?/g,
        `
`,
      )
      .split(`
`)
      .filter((u) => u),
    o = [],
    i = 0,
    p = t.length;
  while (p > 0 && i < h) {
    let u = L(t, --p),
      a = uu(u, l, { hard: !0, trim: !1 }).split(`
`),
      m = h - i;
    if (a.length > m)
      return (
        o.unshift(kT(a.slice(-m).join(""), " ")),
        {
          text: o.join(`
`),
          clipped: !0,
          dropped: p,
        }
      );
    o.unshift(u), (i += a.length);
  }
  return {
    text: o.join(`
`),
    clipped: p > 0,
    dropped: p,
  };
}
function k1n(d) {
  let t = v(10),
    { path: s, size: l } = d,
    o;
  if (t[0] !== l) (o = l ? ` (${wn(l)} in all)` : ""), (t[0] = l), (t[1] = o);
  else o = t[1];
  let i;
  if (t[2] !== s) (i = jr(s)), (t[2] = s), (t[3] = i);
  else i = t[3];
  let p;
  if (t[4] !== s || t[5] !== i)
    (p = e(sm, { filePath: s, children: i })), (t[4] = s), (t[5] = i), (t[6] = p);
  else p = t[6];
  let u;
  if (t[7] !== o || t[8] !== p)
    (u = r(Nt, { children: ["\u2026 more output", o, " saved to", " ", p] })),
      (t[7] = o),
      (t[8] = p),
      (t[9] = u);
  else u = t[9];
  return u;
}
export { RQe, gBe, Ewi, k1n };
