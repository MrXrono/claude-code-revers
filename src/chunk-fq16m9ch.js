// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { d_e, Ein, Tin, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { gs, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { et, co, g, n, NM, Ko } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Hk } from "/$bunfs/root/chunk-hgysy571.js";
import { Ql } from "/$bunfs/root/chunk-3wg0198d.js";
import { Xb } from "/$bunfs/root/chunk-hxth9wmx.js";
import { Fs } from "/$bunfs/root/chunk-nyxc7e5v.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function ut(Mt) {
  return ie(Mt.label);
}
var ke = 10,
  ge = 64,
  Ce = 22;
function aun(pt) {
  let a = v(53),
    { label: w, stops: s, value: y, onChange: le, reading: ft, note: c } = pt,
    je = Ke(),
    { columns: ce } = gs(je),
    me = O(null),
    He;
  if (a[0] !== ce)
    (He = () => (me.current && co(me.current).width) || ce), (a[0] = ce), (a[1] = He);
  else He = a[1];
  let P = Ko(He),
    vt = et(),
    ue = Hk(),
    [L, T] = _(null),
    Xe;
  if (a[2] === R) (Xe = [{ on: ["left", "right"], hint: "adjust" }]), (a[2] = Xe);
  else Xe = a[2];
  Ql(Xe);
  let qe;
  if (a[3] !== y) (qe = (ht) => ht.value === y), (a[3] = y), (a[4] = qe);
  else qe = a[4];
  let t = s.findIndex(qe),
    o = s.length - 1,
    f = ft ?? s[t]?.label ?? "",
    Q,
    S,
    ze,
    j,
    h;
  if (a[5] !== o || a[6] !== s)
    (h = s.map(ut)),
      (S = Math.floor(((h[0] ?? 1) - 1) / 2)),
      (j = Math.ceil(((h[o] ?? 1) - 1) / 2)),
      (Q = S + 1 + j),
      (ze = Math.max(0, ...h)),
      (a[5] = o),
      (a[6] = s),
      (a[7] = Q),
      (a[8] = S),
      (a[9] = ze),
      (a[10] = j),
      (a[11] = h);
  else (Q = a[7]), (S = a[8]), (ze = a[9]), (j = a[10]), (h = a[11]);
  let Je = ze,
    D = Math.max(
      Je + (Q + (Je + 2) * o <= P ? 2 : 1),
      Math.min(ke, Math.floor((Math.min(P, ge) - Q) / Math.max(1, o))),
    ),
    F = vt,
    K = !F && Q + D * o <= P && je.rows >= Ce,
    H = ie(`${w}: `),
    pe = c !== void 0 && H + ie(`${Ein} ${f} ${Tin} (${c})`) <= P;
  const fe = K ? 1 : 0,
    ve = K ? S + D * Math.max(0, t) : H + (F ? 0 : 2);
  let Pe;
  if (a[12] !== fe || a[13] !== ve)
    (Pe = { line: fe, column: ve, active: !0 }), (a[12] = fe), (a[13] = ve), (a[14] = Pe);
  else Pe = a[14];
  let he = NM(Pe),
    Qe;
  if (a[15] !== o || a[16] !== le || a[17] !== s || a[18] !== y)
    (Qe = function x(xt) {
      let xe = s[Math.max(0, Math.min(o, xt))];
      if (xe !== void 0 && xe.value !== y) le(xe.value);
    }),
      (a[15] = o),
      (a[16] = le),
      (a[17] = s),
      (a[18] = y),
      (a[19] = Qe);
  else Qe = a[19];
  let x = Qe,
    Ye;
  if (a[20] !== x || a[21] !== ue)
    (Ye = function E(bt, Ue) {
      if (!ue(Ue)) Ue.endClickChain(), x(bt);
    }),
      (a[20] = x),
      (a[21] = ue),
      (a[22] = Ye);
  else Ye = a[22];
  let E = Ye,
    Be;
  if (a[23] !== t || a[24] !== o || a[25] !== x)
    (Be = function Y(b) {
      if (b.ctrl || b.meta) {
        return;
      }
      let Ie =
        b.name === "left"
          ? t - 1
          : b.name === "right"
            ? t + 1
            : b.name === "home"
              ? 0
              : b.name === "end"
                ? o
                : void 0;
      if (Ie !== void 0) b.preventDefault(), x(Ie);
    }),
      (a[23] = t),
      (a[24] = o),
      (a[25] = x),
      (a[26] = Be);
  else Be = a[26];
  let Y = Be,
    Ne;
  if (a[27] !== f)
    (Ne = e(n, { bold: !0, color: "suggestion", children: f })), (a[27] = f), (a[28] = Ne);
  else Ne = a[28];
  let U = Ne,
    B;
  if (
    a[29] !== t ||
    a[30] !== E ||
    a[31] !== U ||
    a[32] !== K ||
    a[33] !== L ||
    a[34] !== F ||
    a[35] !== w ||
    a[36] !== o ||
    a[37] !== S ||
    a[38] !== c ||
    a[39] !== pe ||
    a[40] !== f ||
    a[41] !== D ||
    a[42] !== s ||
    a[43] !== j ||
    a[44] !== H ||
    a[45] !== h
  )
    (B = F
      ? r(n, {
          children: [
            w,
            ": ",
            f,
            e(Fs, { when: c !== void 0, children: c }),
            t === -1 ? "" : `, ${t + 1} of ${s.length}`,
          ],
        })
      : K
        ? r(de, {
            children: [
              r(n, { children: [w, ": ", U, e(Fs, { when: c !== void 0, children: c })] }),
              e(g, {
                children: s.map((Re, k) => {
                  let be = k === 0 ? S : Math.floor((D - 1) / 2);
                  let Ve = k === o ? j : Math.ceil((D - 1) / 2);
                  let A = k === t;
                  return r(
                    g,
                    {
                      flexDirection: "column",
                      flexShrink: 0,
                      width: be + 1 + Ve,
                      onClick: (kt) => E(k, kt),
                      onMouseEnter: () => T(k),
                      onMouseLeave: () => T(null),
                      children: [
                        r(n, {
                          children: [
                            e(n, { dimColor: !0, children: d_e.repeat(be) }),
                            e(n, { bold: A, dimColor: !A, children: A ? Fe.triangleUp : d_e }),
                            e(n, { dimColor: !0, children: d_e.repeat(Ve) }),
                          ],
                        }),
                        e(g, {
                          paddingLeft: be - Math.floor(((h[k] ?? 1) - 1) / 2),
                          backgroundColor: L === k ? Xb : void 0,
                          children: e(n, {
                            bold: A,
                            dimColor: !A,
                            color: A ? "suggestion" : void 0,
                            children: Re.label,
                          }),
                        }),
                      ],
                    },
                    Re.value,
                  );
                }),
              }),
            ],
          })
        : r(g, {
            children: [
              e(g, { flexShrink: 0, width: H, children: r(n, { children: [w, ":"] }) }),
              e(g, {
                flexShrink: 0,
                width: 2,
                onClick: (gt) => E(t - 1, gt),
                onMouseEnter: () => T(-1),
                onMouseLeave: () => T(null),
                backgroundColor: L === -1 && t > 0 ? Xb : void 0,
                children: e(n, { dimColor: !0, children: t > 0 ? Ein : " " }),
              }),
              e(n, { wrap: "truncate-end", children: U }),
              e(g, {
                flexShrink: 0,
                width: 2,
                paddingLeft: 1,
                onClick: (Ct) => E(t + 1, Ct),
                onMouseEnter: () => T(s.length),
                onMouseLeave: () => T(null),
                backgroundColor: L === s.length && t < o ? Xb : void 0,
                children: e(n, { dimColor: !0, children: t < o ? Tin : " " }),
              }),
              e(Fs, { when: pe, children: c }),
            ],
          })),
      (a[29] = t),
      (a[30] = E),
      (a[31] = U),
      (a[32] = K),
      (a[33] = L),
      (a[34] = F),
      (a[35] = w),
      (a[36] = o),
      (a[37] = S),
      (a[38] = c),
      (a[39] = pe),
      (a[40] = f),
      (a[41] = D),
      (a[42] = s),
      (a[43] = j),
      (a[44] = H),
      (a[45] = h),
      (a[46] = B);
  else B = a[46];
  let I;
  if (a[47] !== he || a[48] !== B)
    (I = e(g, { ref: he, flexDirection: "column", children: B })),
      (a[47] = he),
      (a[48] = B),
      (a[49] = I);
  else I = a[49];
  let Ze;
  if (a[50] !== Y || a[51] !== I)
    (Ze = e(g, {
      ref: me,
      flexDirection: "column",
      tabIndex: 0,
      autoFocus: !0,
      onKeyDown: Y,
      children: I,
    })),
      (a[50] = Y),
      (a[51] = I),
      (a[52] = Ze);
  else Ze = a[52];
  return Ze;
}
export { aun };
