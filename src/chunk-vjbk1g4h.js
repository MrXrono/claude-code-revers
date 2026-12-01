// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { _h } from "/$bunfs/root/chunk-09sg9z2y.js";
import { jr } from "/$bunfs/root/chunk-fec5znh0.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { sg, Nc } from "/$bunfs/root/chunk-d5nfvkaf.js";
import { sm } from "/$bunfs/root/chunk-6g3wxcd7.js";
import { wA } from "/$bunfs/root/chunk-1w7cf8c3.js";
import { no } from "/$bunfs/root/chunk-djkba0fa.js";
import { mSe } from "/$bunfs/root/chunk-q0dsbzz5.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
var I = 10;
function Fft(Y) {
  let o = v(40),
    {
      file_path: s,
      operation: m,
      patch: f,
      firstLine: y,
      fileContent: H,
      content: p,
      style: _,
      verbose: c,
      isInterrupted: Z,
    } = Y,
    { columns: l } = Ke();
  const d = Z ? "Interrupted" : "Rejected";
  let h;
  if (o[0] !== m || o[1] !== d)
    (h = r(n, { dimColor: !0, children: [d, " ", m, " to", " "] })),
      (o[0] = m),
      (o[1] = d),
      (o[2] = h);
  else h = o[2];
  let x;
  if (o[3] !== s || o[4] !== c) (x = c ? s : jr(s)), (o[3] = s), (o[4] = c), (o[5] = x);
  else x = o[5];
  let P;
  if (o[6] !== s || o[7] !== x)
    (P = e(n, { bold: !0, dimColor: !0, children: e(sm, { filePath: s, children: x }) })),
      (o[6] = s),
      (o[7] = x),
      (o[8] = P);
  else P = o[8];
  let F;
  if (o[9] !== h || o[10] !== P)
    (F = r(g, { flexDirection: "row", children: [h, P] })), (o[9] = h), (o[10] = P), (o[11] = F);
  else F = o[11];
  let i = F;
  if (_ === "condensed" && !c) {
    let t;
    if (o[12] !== i) (t = e(no, { children: i })), (o[12] = i), (o[13] = t);
    else t = o[13];
    return t;
  }
  if (m === "write" && p !== void 0) {
    let a, t;
    if (o[14] !== p || o[15] !== c) {
      let C = _h(
        p,
        `
`,
      ).split(`
`);
      a = C.length - I;
      t = c
        ? p
        : C.slice(0, I).join(`
`);
      (o[14] = p), (o[15] = c), (o[16] = a), (o[17] = t);
    } else (a = o[16]), (t = o[17]);
    let z = t;
    const u = z || "(No content)";
    const b = l - 12;
    let A;
    if (o[18] !== s || o[19] !== u || o[20] !== b)
      (A = e(wA, { code: u, filePath: s, width: b, isWidthFixed: !0, dim: !0 })),
        (o[18] = s),
        (o[19] = u),
        (o[20] = b),
        (o[21] = A);
    else A = o[21];
    let S;
    if (o[22] !== a || o[23] !== c)
      (S = !c && e(Nc, { count: a, expandable: !0 })), (o[22] = a), (o[23] = c), (o[24] = S);
    else S = o[24];
    let D;
    if (o[25] !== S || o[26] !== A || o[27] !== i)
      (D = e(no, { children: r(ee, { compact: !0, children: [i, A, S] }) })),
        (o[25] = S),
        (o[26] = A),
        (o[27] = i),
        (o[28] = D);
    else D = o[28];
    return D;
  }
  if (!f || f.length === 0) {
    let t;
    if (o[29] !== i) (t = e(no, { children: i })), (o[29] = i), (o[30] = t);
    else t = o[30];
    return t;
  }
  const t = l - 12;
  let u;
  if (o[31] !== H || o[32] !== s || o[33] !== y || o[34] !== f || o[35] !== t)
    (u = e(mSe, { hunks: f, dim: !0, width: t, filePath: s, firstLine: y, fileContent: H })),
      (o[31] = H),
      (o[32] = s),
      (o[33] = y),
      (o[34] = f),
      (o[35] = t),
      (o[36] = u);
  else u = o[36];
  let b;
  if (o[37] !== u || o[38] !== i)
    (b = e(no, { children: r(ee, { compact: !0, children: [i, u] }) })),
      (o[37] = u),
      (o[38] = i),
      (o[39] = b);
  else b = o[39];
  return b;
}
function vt(u) {
  return u.startsWith("+");
}
function pt(b, A) {
  return b + U(A.lines, vt);
}
function Pt(S) {
  return S.startsWith("-");
}
function ht(D, xt) {
  return D + U(xt.lines, Pt);
}
function S_o(Y) {
  let o = v(25),
    {
      filePath: s,
      structuredPatch: m,
      firstLine: f,
      fileContent: y,
      style: H,
      verbose: p,
      previewHint: _,
      collapsed: c,
    } = Y,
    { columns: Z } = Ke(),
    l = m.reduce(pt, 0),
    d = m.reduce(ht, 0),
    h;
  if (o[0] !== l)
    (h =
      l > 0
        ? r(de, {
            children: ["Added ", e(n, { bold: !0, children: l }), " ", l > 1 ? "lines" : "line"],
          })
        : null),
      (o[0] = l),
      (o[1] = h);
  else h = o[1];
  const x = l > 0 && d > 0 ? ", " : null;
  let P;
  if (o[2] !== l || o[3] !== d)
    (P =
      d > 0
        ? r(de, {
            children: [
              l === 0 ? "R" : "r",
              "emoved ",
              e(n, { bold: !0, children: d }),
              " ",
              d > 1 ? "lines" : "line",
            ],
          })
        : null),
      (o[2] = l),
      (o[3] = d),
      (o[4] = P);
  else P = o[4];
  let F;
  if (o[5] !== h || o[6] !== x || o[7] !== P)
    (F = r(n, { children: [h, x, P] })), (o[5] = h), (o[6] = x), (o[7] = P), (o[8] = F);
  else F = o[8];
  let i = F;
  if (_) {
    if (H !== "condensed" && !p) {
      let t;
      if (o[9] !== _)
        (t = e(no, { children: e(n, { dimColor: !0, children: _ }) })), (o[9] = _), (o[10] = t);
      else t = o[10];
      return t;
    }
  } else if (H === "condensed" && !p) {
    return i;
  } else if (c && !p && l + d > 0) {
    let t;
    if (o[11] === R) (t = e(sg, {})), (o[11] = t);
    else t = o[11];
    let a;
    if (o[12] !== i)
      (a = e(no, { children: r(n, { children: [i, " ", t] }) })), (o[12] = i), (o[13] = a);
    else a = o[13];
    return a;
  }
  let t;
  if (o[14] !== i) (t = e(n, { children: i })), (o[14] = i), (o[15] = t);
  else t = o[15];
  const a = Z - 12;
  let C;
  if (o[16] !== y || o[17] !== s || o[18] !== f || o[19] !== m || o[20] !== a)
    (C = e(mSe, { hunks: m, dim: !1, width: a, filePath: s, firstLine: f, fileContent: y })),
      (o[16] = y),
      (o[17] = s),
      (o[18] = f),
      (o[19] = m),
      (o[20] = a),
      (o[21] = C);
  else C = o[21];
  let z;
  if (o[22] !== t || o[23] !== C)
    (z = e(no, { children: r(ee, { compact: !0, children: [t, C] }) })),
      (o[22] = t),
      (o[23] = C),
      (o[24] = z);
  else z = o[24];
  return z;
}
export { Fft, S_o };
