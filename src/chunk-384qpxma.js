// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { co, g, n, Ko } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { Ea } from "/$bunfs/root/chunk-3jjndvwz.js";
import { kP } from "/$bunfs/root/chunk-hcewqach.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { BMe } from "/$bunfs/root/chunk-ewbkvr84.js";
import { Vft } from "/$bunfs/root/chunk-3y9f4ttc.js";
import { Ga } from "/$bunfs/root/chunk-30wtapgd.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function Go(et) {
  return ie(et.label);
}
function Io(ot) {
  return ot !== null;
}
function $o() {}
function jo() {}
var We = 60;
function mle(eo) {
  let l = v(109),
    {
      title: o,
      subtitle: c,
      fields: t,
      values: i,
      onChange: F,
      onSubmit: L,
      onCancel: f,
      submitLabel: z,
    } = eo,
    W = z === void 0 ? "Save" : z,
    b = t.length + 1,
    [s, m] = _(0),
    A;
  if (l[0] !== t[0] || l[1] !== i)
    (A = () => {
      let te = t[0];
      return te?.type === "text" ? (i[te.key] ?? "").length : 0;
    }),
      (l[0] = t[0]),
      (l[1] = i),
      (l[2] = A);
  else A = l[2];
  let [M, ne] = _(A),
    u = s < t.length ? t[s] : null,
    J;
  if (l[3] !== t) (J = Math.max(...t.map(Go))), (l[3] = t), (l[4] = J);
  else J = l[4];
  let T = J,
    le;
  if (l[5] !== i)
    (le = function B(C) {
      if (C.type !== "text") {
        return null;
      }
      let Q = i[C.key] ?? "";
      if (C.required && Q.trim() === "") {
        return `${C.label} is required`;
      }
      return C.validate ? C.validate(Q, i) : null;
    }),
      (l[5] = i),
      (l[6] = le);
  else le = l[6];
  let B = le,
    re;
  if (l[7] !== B || l[8] !== t) (re = t.map(B).find(Io)), (l[7] = B), (l[8] = t), (l[9] = re);
  else re = l[9];
  let p = re,
    S;
  if (l[10] !== t || l[11] !== s || l[12] !== b || l[13] !== i)
    (S = function d(oo) {
      let H = Math.max(0, Math.min(b - 1, oo));
      if (H === s) {
        return;
      }
      m(H);
      let x = t[H];
      if (x?.type === "text") ne((i[x.key] ?? "").length);
    }),
      (l[10] = t),
      (l[11] = s),
      (l[12] = b),
      (l[13] = i),
      (l[14] = S);
  else S = l[14];
  let d = S,
    se;
  if (l[15] !== p || l[16] !== L)
    (se = function D() {
      if (p) {
        return;
      }
      L();
    }),
      (l[15] = p),
      (l[16] = L),
      (l[17] = se);
  else se = l[17];
  let D = se,
    to;
  if (l[18] !== u || l[19] !== F || l[20] !== i)
    (to = function P(zo) {
      if (u?.type !== "select") {
        return;
      }
      let X = u.options;
      let Jo = i[u.key] ?? X[0]?.value ?? "";
      let Xo = X.findIndex((Qo) => Qo.value === Jo);
      let no = X[(Xo + zo + X.length) % X.length];
      if (no) F(u.key, no.value);
    }),
      (l[18] = u),
      (l[19] = F),
      (l[20] = i),
      (l[21] = to);
  else to = l[21];
  let P = to,
    ue;
  if (l[22] !== s || l[23] !== d)
    (ue = { action: "select:previous", hint: "move", run: () => d(s - 1) }),
      (l[22] = s),
      (l[23] = d),
      (l[24] = ue);
  else ue = l[24];
  let de;
  if (l[25] !== s || l[26] !== d)
    (de = { action: "select:next", hint: "move", run: () => d(s + 1) }),
      (l[25] = s),
      (l[26] = d),
      (l[27] = de);
  else de = l[27];
  let ce;
  if (l[28] !== s || l[29] !== u || l[30] !== d || l[31] !== D)
    (ce = {
      action: "select:accept",
      hint: "continue",
      run: () => {
        if (u?.type === "text") {
          return !1;
        }
        return u ? d(s + 1) : D();
      },
    }),
      (l[28] = s),
      (l[29] = u),
      (l[30] = d),
      (l[31] = D),
      (l[32] = ce);
  else ce = l[32];
  let ae;
  if (l[33] !== f) (ae = { action: "select:cancel", run: f }), (l[33] = f), (l[34] = ae);
  else ae = l[34];
  let fe;
  if (l[35] !== P) (fe = { on: "left", hint: "", run: () => P(-1) }), (l[35] = P), (l[36] = fe);
  else fe = l[36];
  let lo;
  if (l[37] === R) (lo = ["left", "right"]), (l[37] = lo);
  else lo = l[37];
  const Ae = u?.type === "select" ? "change" : "";
  let me;
  if (l[38] !== P) (me = () => P(1)), (l[38] = P), (l[39] = me);
  else me = l[39];
  let pe;
  if (l[40] !== Ae || l[41] !== me)
    (pe = { on: lo, hint: Ae, run: me }), (l[40] = Ae), (l[41] = me), (l[42] = pe);
  else pe = l[42];
  let io, ro;
  if (l[43] === R)
    (io = { action: "confirm:nextField", run: $o }),
      (ro = { action: "confirm:cycleMode", run: jo }),
      (l[43] = io),
      (l[44] = ro);
  else (io = l[43]), (ro = l[44]);
  let so;
  if (l[45] !== de || l[46] !== ce || l[47] !== ae || l[48] !== fe || l[49] !== pe || l[50] !== ue)
    (so = [ue, de, ce, ae, fe, pe, io, ro]),
      (l[45] = de),
      (l[46] = ce),
      (l[47] = ae),
      (l[48] = fe),
      (l[49] = pe),
      (l[50] = ue),
      (l[51] = so);
  else so = l[51];
  let He = so;
  Vft();
  let N = u ? (i[u.key] ?? "") : "",
    uo;
  if (l[52] !== u || l[53] !== N || l[54] !== i)
    (uo = u?.type === "text" && u.validate ? u.validate(N, i) : null),
      (l[52] = u),
      (l[53] = N),
      (l[54] = i),
      (l[55] = uo);
  else uo = l[55];
  let q = uo,
    ao;
  if (l[56] !== q || l[57] !== u || l[58] !== N || l[59] !== i)
    (ao = !q && u?.hint ? u.hint(N, i) : void 0),
      (l[56] = q),
      (l[57] = u),
      (l[58] = N),
      (l[59] = i),
      (l[60] = ao);
  else ao = l[60];
  let ve = ao,
    ge;
  if (
    l[61] !== M ||
    l[62] !== t ||
    l[63] !== s ||
    l[64] !== T ||
    l[65] !== d ||
    l[66] !== f ||
    l[67] !== F ||
    l[68] !== D ||
    l[69] !== i
  ) {
    let U;
    if (
      l[71] !== M ||
      l[72] !== t.length ||
      l[73] !== s ||
      l[74] !== T ||
      l[75] !== d ||
      l[76] !== f ||
      l[77] !== F ||
      l[78] !== D ||
      l[79] !== i
    )
      (U = (he, Pe) => {
        let Yo = Pe === s;
        let Zo = i[he.key] ?? "";
        return e(
          Be,
          {
            field: he,
            value: Zo,
            isFocused: Yo,
            labelWidth: T,
            cursor: M,
            setCursor: ne,
            onChange: (_o) => F(he.key, _o),
            onCancel: f,
            onEnter: () => {
              if (Pe === t.length - 1) D();
              else d(Pe + 1);
            },
          },
          he.key,
        );
      }),
        (l[71] = M),
        (l[72] = t.length),
        (l[73] = s),
        (l[74] = T),
        (l[75] = d),
        (l[76] = f),
        (l[77] = F),
        (l[78] = D),
        (l[79] = i),
        (l[80] = U);
    else U = l[80];
    ge = t.map(U);
    (l[61] = M),
      (l[62] = t),
      (l[63] = s),
      (l[64] = T),
      (l[65] = d),
      (l[66] = f),
      (l[67] = F),
      (l[68] = D),
      (l[69] = i),
      (l[70] = ge);
  } else ge = l[70];
  const U = s === b - 1 ? "suggestion" : void 0,
    qe = s === b - 1 ? Fe.pointer : " ";
  let be;
  if (l[81] !== U || l[82] !== qe)
    (be = r(n, { color: U, children: [qe, " "] })), (l[81] = U), (l[82] = qe), (l[83] = be);
  else be = l[83];
  const Le = s === b - 1,
    Oe = !!p;
  let Ce;
  if (l[84] !== W || l[85] !== Le || l[86] !== Oe)
    (Ce = e(n, { bold: Le, dimColor: Oe, children: W })),
      (l[84] = W),
      (l[85] = Le),
      (l[86] = Oe),
      (l[87] = Ce);
  else Ce = l[87];
  let ye;
  if (l[88] !== p || l[89] !== s || l[90] !== b)
    (ye = p && s === b - 1 && r(n, { color: "error", children: [" \xB7 ", p] })),
      (l[88] = p),
      (l[89] = s),
      (l[90] = b),
      (l[91] = ye);
  else ye = l[91];
  let xe;
  if (l[92] !== be || l[93] !== Ce || l[94] !== ye)
    (xe = r(g, { marginTop: 1, children: [be, Ce, ye] })),
      (l[92] = be),
      (l[93] = Ce),
      (l[94] = ye),
      (l[95] = xe);
  else xe = l[95];
  let ke;
  if (l[96] !== q || l[97] !== ve)
    (ke = e(g, {
      marginTop: 1,
      minHeight: 1,
      children: q
        ? e(Ga, { error: q })
        : ve
          ? e(n, { dimColor: !0, children: ve })
          : e(n, { children: " " }),
    })),
      (l[96] = q),
      (l[97] = ve),
      (l[98] = ke);
  else ke = l[98];
  let Ee;
  if (l[99] !== He || l[100] !== ge || l[101] !== xe || l[102] !== ke)
    (Ee = r(Ea, {
      scope: "Select",
      claimFocus: !0,
      flexDirection: "column",
      bindings: He,
      children: [ge, xe, ke],
    })),
      (l[99] = He),
      (l[100] = ge),
      (l[101] = xe),
      (l[102] = ke),
      (l[103] = Ee);
  else Ee = l[103];
  let fo;
  if (l[104] !== f || l[105] !== c || l[106] !== Ee || l[107] !== o)
    (fo = e(Je, {
      title: o,
      subtitle: c,
      onCancel: f,
      enterAction: "continue",
      isCancelActive: !1,
      children: Ee,
    })),
      (l[104] = f),
      (l[105] = c),
      (l[106] = Ee),
      (l[107] = o),
      (l[108] = fo);
  else fo = l[108];
  return fo;
}
function Be(eo) {
  let m = v(49),
    {
      field: o,
      value: c,
      isFocused: t,
      labelWidth: i,
      cursor: F,
      setCursor: L,
      onChange: f,
      onCancel: z,
      onEnter: W,
    } = eo,
    b = O(null),
    { columns: s } = Ke(),
    l;
  if (m[0] !== s) (l = () => (b.current && co(b.current).width) || s), (m[0] = s), (m[1] = l);
  else l = m[1];
  let A = Ko(l),
    te;
  if (m[2] !== o.label || m[3] !== i)
    (te = " ".repeat(Math.max(0, i - ie(o.label)))), (m[2] = o.label), (m[3] = i), (m[4] = te);
  else te = m[4];
  let M = te,
    ne;
  if (m[5] !== o.required || m[6] !== o.type || m[7] !== c)
    (ne = o.type === "text" && o.required && c.trim() === ""),
      (m[5] = o.required),
      (m[6] = o.type),
      (m[7] = c),
      (m[8] = ne);
  else ne = m[8];
  let u = ne;
  const J = t ? "suggestion" : void 0,
    T = t ? Fe.pointer : " ";
  let le;
  if (m[9] !== J || m[10] !== T)
    (le = r(n, { color: J, children: [T, " "] })), (m[9] = J), (m[10] = T), (m[11] = le);
  else le = m[11];
  let C = le;
  const Q = !t;
  let B;
  if (m[12] !== u)
    (B = u ? e(n, { color: "error", children: "*" }) : " "), (m[12] = u), (m[13] = B);
  else B = m[13];
  let re;
  if (m[14] !== o.label || m[15] !== M || m[16] !== Q || m[17] !== B)
    (re = r(n, { dimColor: Q, children: [o.label, B, M, " "] })),
      (m[14] = o.label),
      (m[15] = M),
      (m[16] = Q),
      (m[17] = B),
      (m[18] = re);
  else re = m[18];
  let p = re;
  if (o.type === "select") {
    let S;
    if (m[19] !== o.options || m[20] !== c)
      (S = o.options.find((oo) => oo.value === c) ?? o.options[0]),
        (m[19] = o.options),
        (m[20] = c),
        (m[21] = S);
    else S = m[21];
    let H = S;
    let x;
    if (m[22] !== t || m[23] !== H?.label || m[24] !== c)
      (x = t
        ? r(n, {
            children: [
              r(n, { dimColor: !0, children: [Fe.triangleLeft, " "] }),
              H?.label ?? c,
              r(n, { dimColor: !0, children: [" ", Fe.triangleRight] }),
            ],
          })
        : e(n, { children: H?.label ?? c })),
        (m[22] = t),
        (m[23] = H?.label),
        (m[24] = c),
        (m[25] = x);
    else x = m[25];
    let d;
    if (m[26] !== p || m[27] !== C || m[28] !== x)
      (d = r(g, { children: [C, p, x] })), (m[26] = p), (m[27] = C), (m[28] = x), (m[29] = d);
    else d = m[29];
    return d;
  }
  let S;
  if (m[30] !== C) (S = e(g, { flexShrink: 0, children: C })), (m[30] = C), (m[31] = S);
  else S = m[31];
  let x;
  if (m[32] !== p) (x = e(g, { flexShrink: 1, children: p })), (m[32] = p), (m[33] = x);
  else x = m[33];
  let d;
  if (
    m[34] !== A ||
    m[35] !== F ||
    m[36] !== o.mask ||
    m[37] !== o.placeholder ||
    m[38] !== t ||
    m[39] !== z ||
    m[40] !== f ||
    m[41] !== W ||
    m[42] !== L ||
    m[43] !== c
  )
    (d = e(g, {
      ref: b,
      flexGrow: 1,
      flexShrink: 0,
      flexBasis: BMe,
      children: t
        ? e(kP, {
            value: c,
            onChange: f,
            onSubmit: () => W(),
            onExit: z,
            placeholder: o.placeholder,
            mask: o.mask,
            columns: o.mask ? Math.max(A, We) : A,
            cursorOffset: F,
            onChangeCursorOffset: L,
            disableCursorMovementForUpDownKeys: !0,
            disableEscapeDoublePress: !0,
            focus: !0,
            showCursor: !0,
          })
        : c
          ? e(n, { children: o.mask ? o.mask.repeat(Math.min(ie(c), A)) : c })
          : e(n, { dimColor: !0, children: o.placeholder ?? "" }),
    })),
      (m[34] = A),
      (m[35] = F),
      (m[36] = o.mask),
      (m[37] = o.placeholder),
      (m[38] = t),
      (m[39] = z),
      (m[40] = f),
      (m[41] = W),
      (m[42] = L),
      (m[43] = c),
      (m[44] = d);
  else d = m[44];
  let se;
  if (m[45] !== S || m[46] !== x || m[47] !== d)
    (se = r(g, { children: [S, x, d] })), (m[45] = S), (m[46] = x), (m[47] = d), (m[48] = se);
  else se = m[48];
  return se;
}
export { mle };
