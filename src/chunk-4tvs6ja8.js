// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { gs, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { et, Zf, co, g, n, Ci, Ko } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { zl, kP } from "/$bunfs/root/chunk-hcewqach.js";
import { Zu } from "/$bunfs/root/chunk-hxth9wmx.js";
import { J2t } from "/$bunfs/root/chunk-arv4cr0n.js";
import { Ga } from "/$bunfs/root/chunk-30wtapgd.js";
import { rt } from "/$bunfs/root/chunk-j5a1qywb.js";
import { sy } from "/$bunfs/root/chunk-s9pwdrga.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var ve = 8,
  we = 2,
  Se = 12,
  Fe = 2;
function zm(re) {
  let o = v(85),
    x,
    a,
    m,
    b,
    h,
    C,
    B,
    je,
    w,
    ze,
    k,
    oe,
    ie,
    t,
    S,
    Je;
  if (o[0] !== re)
    ({
      label: C,
      prefix: k,
      hint: b,
      warning: S,
      error: m,
      isFocused: oe,
      width: Je,
      value: t,
      placeholder: ze,
      onChange: B,
      onSubmit: w,
      multiline: ie,
      inputFilter: h,
      cursorOffset: x,
      onChangeCursorOffset: je,
      ...a
    } = re),
      (o[0] = re),
      (o[1] = x),
      (o[2] = a),
      (o[3] = m),
      (o[4] = b),
      (o[5] = h),
      (o[6] = C),
      (o[7] = B),
      (o[8] = je),
      (o[9] = w),
      (o[10] = ze),
      (o[11] = k),
      (o[12] = oe),
      (o[13] = ie),
      (o[14] = t),
      (o[15] = S),
      (o[16] = Je);
  else
    (x = o[1]),
      (a = o[2]),
      (m = o[3]),
      (b = o[4]),
      (h = o[5]),
      (C = o[6]),
      (B = o[7]),
      (je = o[8]),
      (w = o[9]),
      (ze = o[10]),
      (k = o[11]),
      (oe = o[12]),
      (ie = o[13]),
      (t = o[14]),
      (S = o[15]),
      (Je = o[16]);
  let l = oe === void 0 ? !0 : oe,
    d = ie === void 0 ? !1 : ie,
    F = et(),
    [gt] = _(sy),
    D = !F && !gt,
    P = D ? k : k ? `> ${k}` : ">",
    R = Ke(),
    { rows: se } = gs(R),
    le = O(null),
    Qe;
  if (o[17] !== R)
    (Qe = () => (le.current && co(le.current).width) || R.columns), (o[17] = R), (o[18] = Qe);
  else Qe = o[18];
  let Ct = Ko(Qe),
    [s, Xe] = _(t.length),
    Ye;
  if (o[19] !== s || o[20] !== t)
    (Ye = { text: t, before: t, caret: s }), (o[19] = s), (o[20] = t), (o[21] = Ye);
  else Ye = o[21];
  let [u, ae] = _(Ye);
  if (t !== u.text) ae({ text: t, before: t, caret: s }), Xe(t === u.before ? u.caret : t.length);
  else if (t !== u.before) ae({ text: t, before: t, caret: s });
  let f = Math.max(Fe, Ct),
    y,
    ue,
    L,
    Ze;
  if (
    o[22] !== s ||
    o[23] !== x ||
    o[24] !== a ||
    o[25] !== F ||
    o[26] !== se ||
    o[27] !== f ||
    o[28] !== t
  ) {
    let ce = Zf(se - Se, we, ve);
    let tt = zl.fromText(t, f, x ?? s);
    ue = tt.measuredText.lineCount;
    y = !F && !a.mask && ue > ce;
    L = y ? ce - 1 : ce;
    Ze = tt.getViewportStartLine(L);
    (o[22] = s),
      (o[23] = x),
      (o[24] = a),
      (o[25] = F),
      (o[26] = se),
      (o[27] = f),
      (o[28] = t),
      (o[29] = y),
      (o[30] = ue),
      (o[31] = L),
      (o[32] = Ze);
  } else (y = o[29]), (ue = o[30]), (L = o[31]), (Ze = o[32]);
  let A = Ze,
    me = ue - A - L,
    N = Ci(),
    nt = O(void 0),
    de = O(!1);
  const fe = Je ?? "100%";
  let T;
  if (o[33] !== C) (T = C && e(n, { children: C })), (o[33] = C), (o[34] = T);
  else T = o[34];
  const pe = Boolean(m);
  let I;
  if (o[35] !== l || o[36] !== D || o[37] !== pe)
    (I = J2t({ isFramed: D, isFocused: l, isInvalid: pe })),
      (o[35] = l),
      (o[36] = D),
      (o[37] = pe),
      (o[38] = I);
  else I = o[38];
  let M;
  if (o[39] !== P)
    (M = P && e(g, { flexShrink: 0, children: e(n, { dimColor: !0, children: P }) })),
      (o[39] = P),
      (o[40] = M);
  else M = o[40];
  const xe = ze ?? void 0;
  let H;
  if (o[41] !== s || o[42] !== B || o[43] !== t)
    (H = (ot) => {
      ae({ text: ot, before: t, caret: s }), B(ot);
    }),
      (o[41] = s),
      (o[42] = B),
      (o[43] = t),
      (o[44] = H);
  else H = o[44];
  let U;
  if (o[45] !== N || o[46] !== w)
    (U =
      w &&
      ((vt) => {
        if (de.current || nt.current === N()) {
          return;
        }
        nt.current = N();
        let it = w(vt);
        if (it instanceof Promise)
          (de.current = !0),
            it.finally(() => {
              de.current = !1;
            });
      })),
      (o[45] = N),
      (o[46] = w),
      (o[47] = U);
  else U = o[47];
  const be = x ?? s,
    he = je ?? Xe,
    ge = F ? void 0 : L,
    Ce = !l;
  let q;
  if (o[48] !== h || o[49] !== d)
    (q = (st, wt) =>
      (h ? h(st, wt) : st).replace(
        /\r\n|\r|\n/g,
        d
          ? `
`
          : "",
      )),
      (o[48] = h),
      (o[49] = d),
      (o[50] = q);
  else q = o[50];
  let G;
  if (
    o[51] !== u.text ||
    o[52] !== a ||
    o[53] !== l ||
    o[54] !== d ||
    o[55] !== xe ||
    o[56] !== H ||
    o[57] !== U ||
    o[58] !== be ||
    o[59] !== he ||
    o[60] !== ge ||
    o[61] !== Ce ||
    o[62] !== q ||
    o[63] !== f
  )
    (G = e(kP, {
      ...a,
      placeholder: xe,
      value: u.text,
      onChange: H,
      onSubmit: U,
      cursorOffset: be,
      onChangeCursorOffset: he,
      columns: f,
      maxVisibleLines: ge,
      focus: l,
      showCursor: l,
      dimColor: Ce,
      multiline: d,
      inputFilter: q,
      disableBackslashReturn: !0,
      historyOnClear: !1,
      clearOnSubmit: !1,
    })),
      (o[51] = u.text),
      (o[52] = a),
      (o[53] = l),
      (o[54] = d),
      (o[55] = xe),
      (o[56] = H),
      (o[57] = U),
      (o[58] = be),
      (o[59] = he),
      (o[60] = ge),
      (o[61] = Ce),
      (o[62] = q),
      (o[63] = f),
      (o[64] = G);
  else G = o[64];
  let K;
  if (o[65] !== A || o[66] !== me || o[67] !== y)
    (K =
      y &&
      r(g, {
        children: [
          e(Zu, { direction: "above", count: A }),
          e(Zu, { direction: "below", count: me }),
        ],
      })),
      (o[65] = A),
      (o[66] = me),
      (o[67] = y),
      (o[68] = K);
  else K = o[68];
  let W;
  if (o[69] !== G || o[70] !== K)
    (W = r(g, {
      ref: le,
      flexDirection: "column",
      flexGrow: 1,
      flexBasis: 0,
      minHeight: 1,
      children: [G, K],
    })),
      (o[69] = G),
      (o[70] = K),
      (o[71] = W);
  else W = o[71];
  let j;
  if (o[72] !== M || o[73] !== W || o[74] !== I)
    (j = r(g, { ...I, gap: 1, children: [M, W] })),
      (o[72] = M),
      (o[73] = W),
      (o[74] = I),
      (o[75] = j);
  else j = o[75];
  let z;
  if (o[76] !== m || o[77] !== b || o[78] !== S)
    (z = m
      ? e(Ga, { error: m })
      : S
        ? e(rt, { status: "warning", children: S })
        : b
          ? e(n, { dimColor: !0, children: b })
          : null),
      (o[76] = m),
      (o[77] = b),
      (o[78] = S),
      (o[79] = z);
  else z = o[79];
  let lt;
  if (o[80] !== j || o[81] !== z || o[82] !== fe || o[83] !== T)
    (lt = r(g, { flexDirection: "column", flexShrink: 0, width: fe, children: [T, j, z] })),
      (o[80] = j),
      (o[81] = z),
      (o[82] = fe),
      (o[83] = T),
      (o[84] = lt);
  else lt = o[84];
  return lt;
}
export { zm };
