// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { co, g, n, L_ } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { ni } from "/$bunfs/root/chunk-wepv0qt2.js";
import { Wu } from "/$bunfs/root/chunk-4m23xpy1.js";
import { hSe } from "/$bunfs/root/chunk-s82y3e5t.js";
import { KS } from "/$bunfs/root/chunk-mn7esqyv.js";
import { Ea, wh } from "/$bunfs/root/chunk-3jjndvwz.js";
import { _le } from "/$bunfs/root/chunk-n6tm4rf4.js";
import { D_ } from "/$bunfs/root/chunk-n1h0gvmk.js";
import { upe } from "/$bunfs/root/chunk-zr9e8c4h.js";
import { c2 } from "/$bunfs/root/chunk-8r71m8ay.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { be, Se, St, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function $d(x, i, o = !0) {
  let { handleInterrupt: l, handleExit: t, exitState: d } = Lps(i, x),
    a = oe(() => ({ "app:interrupt": l, "app:exit": t }), [l, t]);
  return (ni(a, { context: "Global", isActive: o }), d);
}
function l2(x, i, o = !0) {
  let { handleInterrupt: l, handleExit: t, exitState: d } = Lps(i, x);
  return {
    entries: oe(
      () =>
        o
          ? [
              { action: "app:interrupt", run: l },
              { action: "app:exit", run: t },
            ]
          : [],
      [o, l, t],
    ),
    exitState: d,
  };
}
function Lps(x, i) {
  let { exit: o } = L_(),
    [l, t] = _({ pending: !1, keyName: null }),
    d = oe(() => i ?? o, [i, o]),
    a = c2(),
    p = Wu("app:interrupt", "Global", "Ctrl-C"),
    c = Wu("app:exit", "Global", "Ctrl-D"),
    E = a && p ? p : "Ctrl-C",
    C = a && c ? c : "Ctrl-D",
    f = hSe((s) => t({ pending: s, keyName: E }), d),
    b = hSe((s) => t({ pending: s, keyName: C }), d),
    u = be(() => {
      if (x?.()) return;
      f();
    }, [f, x]),
    y = be(() => {
      b();
    }, [b]);
  return { handleInterrupt: u, handleExit: y, exitState: l };
}
V();
function Nt() {
  return !1;
}
function At() {
  return !1;
}
function Je(x) {
  let m = v(53),
    {
      title: i,
      titleEnd: o,
      titleSuffix: l,
      subtitle: t,
      isSubtitleDimmed: d,
      children: a,
      onCancel: p,
      escapeAction: c,
      enterAction: E,
      keys: C,
      pressAgainAction: f,
      color: b,
      hideInputGuide: u,
      hideBorder: y,
      inputGuide: s,
      truncateInputGuide: A,
      isCancelActive: Pe,
      onInterrupt: kt,
      exitOnCtrlCD: Te,
      onExit: Me,
    } = x,
    Y = d === void 0 ? !0 : d,
    Z = f === void 0 ? (c ?? "cancel") : f,
    ee = b === void 0 ? "permission" : b,
    K = Pe === void 0 ? !0 : Pe,
    Gt = Te === void 0 ? !1 : Te,
    P = _le(),
    [Ot] = _(Nt),
    te = P || Ot,
    _e;
  if (m[0] !== ee || m[1] !== te) (_e = djn(ee, te)), (m[0] = ee), (m[1] = te), (m[2] = _e);
  else _e = m[2];
  let T = _e,
    ie = P ? void 0 : T,
    M = Gt || Me !== void 0,
    { entries: ne, exitState: S } = l2(M ? Me : p, kt, K),
    B;
  if (m[3] !== c || m[4] !== K || m[5] !== p)
    (B = K ? [{ action: "confirm:no", run: p, hint: c }] : []),
      (m[3] = c),
      (m[4] = K),
      (m[5] = p),
      (m[6] = B);
  else B = m[6];
  let j;
  if (m[7] !== C) (j = C ?? []), (m[7] = C), (m[8] = j);
  else j = m[8];
  let Be;
  if (m[9] !== ne || m[10] !== B || m[11] !== j)
    (Be = [...B, ...ne, ...j]), (m[9] = ne), (m[10] = B), (m[11] = j), (m[12] = Be);
  else Be = m[12];
  let re = Be,
    h = Se(KS),
    le = O(null),
    [L, vt] = _(t ? 2 : 1),
    je;
  if (m[13] !== h || m[14] !== L)
    (je = () => {
      if (!h || !le.current) {
        return;
      }
      let Le = co(le.current).height;
      if (Le !== L) vt(Le);
    }),
      (m[13] = h),
      (m[14] = L),
      (m[15] = je);
  else je = m[15];
  St(je);
  let ce = (i === null ? 0 : L + 1) + (u ? 0 : 2),
    Xe;
  if (m[16] !== h || m[17] !== ce)
    (Xe = h ? { ...h, rows: Math.max(0, h.rows - ce) } : null),
      (m[16] = h),
      (m[17] = ce),
      (m[18] = Xe);
  else Xe = m[18];
  let se = Xe,
    Fe;
  if (m[19] !== M || m[20] !== S || m[21] !== s || m[22] !== Z)
    (Fe =
      typeof s === "function"
        ? s(S)
        : S.pending
          ? r(n, { children: ["Press ", S.keyName, " again to", " ", M ? "exit" : Z] })
          : s != null
            ? s
            : void 0),
      (m[19] = M),
      (m[20] = S),
      (m[21] = s),
      (m[22] = Z),
      (m[23] = Fe);
  else Fe = m[23];
  let ae = Fe,
    ue = typeof s === "function" || S.pending || s != null,
    Ue;
  if (m[24] !== ae || m[25] !== E || m[26] !== c || m[27] !== u || m[28] !== ue || m[29] !== A)
    (Ue =
      !u &&
      e(wh, {
        enterAction: E,
        escapeAction: c,
        children: ue
          ? e(n, { dimColor: !0, italic: !0, wrap: A ? "truncate" : void 0, children: ae })
          : void 0,
      })),
      (m[24] = ae),
      (m[25] = E),
      (m[26] = c),
      (m[27] = u),
      (m[28] = ue),
      (m[29] = A),
      (m[30] = Ue);
  else Ue = m[30];
  let me = Ue;
  const pe = y || P ? 0 : 1;
  let X;
  if (m[31] !== Y || m[32] !== t || m[33] !== i || m[34] !== ie || m[35] !== o || m[36] !== l)
    (X =
      i !== null &&
      e(g, {
        ref: le,
        flexDirection: "column",
        children: e(N, {
          title: i,
          titleEnd: o,
          titleSuffix: l,
          subtitle: t,
          isSubtitleDimmed: Y,
          color: ie,
        }),
      })),
      (m[31] = Y),
      (m[32] = t),
      (m[33] = i),
      (m[34] = ie),
      (m[35] = o),
      (m[36] = l),
      (m[37] = X);
  else X = m[37];
  let F;
  if (m[38] !== se || m[39] !== a)
    (F = e(KS, { value: se, children: a })), (m[38] = se), (m[39] = a), (m[40] = F);
  else F = m[40];
  let U;
  if (m[41] !== X || m[42] !== F)
    (U = r(g, { flexDirection: "column", gap: 1, children: [X, F] })),
      (m[41] = X),
      (m[42] = F),
      (m[43] = U);
  else U = m[43];
  let He;
  if (m[44] === R) (He = e(upe, {})), (m[44] = He);
  else He = m[44];
  let qe;
  if (m[45] !== re || m[46] !== me || m[47] !== pe || m[48] !== U)
    (qe = r(Ea, {
      scope: "Confirmation",
      claimFocus: !0,
      flexGrow: pe,
      flexDirection: "column",
      bindings: re,
      children: [U, me, He],
    })),
      (m[45] = re),
      (m[46] = me),
      (m[47] = pe),
      (m[48] = U),
      (m[49] = qe);
  else qe = m[49];
  let H = qe;
  if (y || P) {
    return H;
  }
  let ze;
  if (m[50] !== H || m[51] !== T)
    (ze = e(D_, { color: T, children: H })), (m[50] = H), (m[51] = T), (m[52] = ze);
  else ze = m[52];
  return ze;
}
function d2(x) {
  let f = v(17),
    {
      title: i,
      titleEnd: o,
      titleSuffix: l,
      subtitle: t,
      isSubtitleDimmed: d,
      color: a,
      insetX: p,
      children: c,
    } = x,
    E = a === void 0 ? "permission" : a,
    [C] = _(At),
    b;
  if (f[0] !== E || f[1] !== C) (b = djn(E, C)), (f[0] = E), (f[1] = C), (f[2] = b);
  else b = f[2];
  let u = b,
    y;
  if (f[3] !== u || f[4] !== d || f[5] !== t || f[6] !== i || f[7] !== o || f[8] !== l)
    (y = e(g, {
      flexDirection: "column",
      flexShrink: 0,
      children: e(N, {
        title: i,
        titleEnd: o,
        titleSuffix: l,
        subtitle: t,
        isSubtitleDimmed: d,
        color: u,
      }),
    })),
      (f[3] = u),
      (f[4] = d),
      (f[5] = t),
      (f[6] = i),
      (f[7] = o),
      (f[8] = l),
      (f[9] = y);
  else y = f[9];
  let s;
  if (f[10] !== c || f[11] !== y)
    (s = r(g, { flexDirection: "column", gap: 1, children: [y, c] })),
      (f[10] = c),
      (f[11] = y),
      (f[12] = s);
  else s = f[12];
  let A;
  if (f[13] !== u || f[14] !== p || f[15] !== s)
    (A = e(D_, { color: u, insetX: p, children: s })),
      (f[13] = u),
      (f[14] = p),
      (f[15] = s),
      (f[16] = A);
  else A = f[16];
  return A;
}
function N(x) {
  let c = v(13),
    { title: i, titleEnd: o, titleSuffix: l, subtitle: t, isSubtitleDimmed: d, color: a } = x,
    p = d === void 0 ? !0 : d,
    E;
  if (c[0] !== a || c[1] !== i || c[2] !== l)
    (E =
      l == null
        ? e(n, { bold: !0, color: a, children: i })
        : r(n, { children: [e(n, { bold: !0, color: a, children: i }), l] })),
      (c[0] = a),
      (c[1] = i),
      (c[2] = l),
      (c[3] = E);
  else E = c[3];
  let C = E,
    f;
  if (c[4] !== o || c[5] !== C)
    (f = o
      ? r(g, {
          justifyContent: "space-between",
          gap: 2,
          children: [C, e(n, { dimColor: !0, wrap: "truncate-start", children: o })],
        })
      : C),
      (c[4] = o),
      (c[5] = C),
      (c[6] = f);
  else f = c[6];
  let b;
  if (c[7] !== p || c[8] !== t)
    (b = t && (p ? e(n, { dimColor: !0, children: t }) : t)), (c[7] = p), (c[8] = t), (c[9] = b);
  else b = c[9];
  let u;
  if (c[10] !== f || c[11] !== b)
    (u = r(de, { children: [f, b] })), (c[10] = f), (c[11] = b), (c[12] = u);
  else u = c[12];
  return u;
}
function djn(x, i) {
  return x;
}
export { $d, l2, Lps, Je, d2, djn };
