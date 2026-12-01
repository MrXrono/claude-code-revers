// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { gs, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { hi } from "/$bunfs/root/chunk-e02svrb3.js";
import { et, QV, EAe, TP, co, g, n, Rn, Ro, NM, L_, mpt, Ko } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { wC } from "/$bunfs/root/chunk-7tegzmrq.js";
import { N6 } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { ht } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Sue } from "/$bunfs/root/chunk-d8nsajt0.js";
import { Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { sh } from "/$bunfs/root/chunk-tpf1mmqg.js";
import { AA } from "/$bunfs/root/chunk-f4dse1e0.js";
import { i2 } from "/$bunfs/root/chunk-d00s86y0.js";
import { Ql } from "/$bunfs/root/chunk-3wg0198d.js";
import { Xb, npt, yAe, xxt, Km, UQe, Zu } from "/$bunfs/root/chunk-hxth9wmx.js";
import { Iun, kki, Hk, yjn } from "/$bunfs/root/chunk-hgysy571.js";
import { oc } from "/$bunfs/root/chunk-ajj1z57p.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { Nc } from "/$bunfs/root/chunk-d5nfvkaf.js";
import { ra } from "/$bunfs/root/chunk-v0gafg2n.js";
import { Sle, Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { mc } from "/$bunfs/root/chunk-v8tvdgmb.js";
import { Gn, ni } from "/$bunfs/root/chunk-wepv0qt2.js";
import { rdr, yle, KMe } from "/$bunfs/root/chunk-4ebzwvmn.js";
import { m4e } from "/$bunfs/root/chunk-ckc2m15q.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { qMe, DSo, gjn, kP } from "/$bunfs/root/chunk-hcewqach.js";
import { iki } from "/$bunfs/root/chunk-z89037zg.js";
import { pi } from "/$bunfs/root/chunk-kx7csh4v.js";
import { wo } from "/$bunfs/root/chunk-wmbadymh.js";
import { kee } from "/$bunfs/root/chunk-p1f0399c.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Ws } from "/$bunfs/root/chunk-hp6ztmkk.js";
import { W5 } from "/$bunfs/root/chunk-3ww4hjjp.js";
import { fn, be, Se, D, Or, St, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { du } from "/$bunfs/root/chunk-qd7a6mhx.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { R, to } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var Ut = 2;
function Go(o) {
  let i = v(62),
    s,
    c,
    a,
    f,
    d;
  if (i[0] !== o)
    ({ label: f, description: s, dimDescription: c, hangAfter: a, ...d } = o),
      (i[0] = o),
      (i[1] = s),
      (i[2] = c),
      (i[3] = a),
      (i[4] = f),
      (i[5] = d);
  else (s = i[1]), (c = i[2]), (a = i[3]), (f = i[4]), (d = i[5]);
  let b = s ? ` ${s}` : "",
    p,
    u,
    C,
    l,
    z,
    N,
    K,
    F,
    H,
    j,
    re,
    Q,
    pe;
  if (i[6] !== c || i[7] !== a || i[8] !== f || i[9] !== d || i[10] !== b) {
    pe = to;
    Ce: {
      let Y =
        typeof f === "string" &&
        a > Ut &&
        !(f + b).includes("\x1B") &&
        !(f + b).includes(`
`)
          ? qMe(f + b, a).lines[1]?.startOffset
          : void 0;
      if (typeof f !== "string" || Y === void 0) {
        let w;
        if (i[24] !== c || i[25] !== b)
          (w = b && e(n, { dimColor: c, children: b })), (i[24] = c), (i[25] = b), (i[26] = w);
        else w = i[26];
        let P;
        if (i[27] !== f || i[28] !== d || i[29] !== w)
          (P = r(n, { ...d, children: [f, w] })),
            (i[27] = f),
            (i[28] = d),
            (i[29] = w),
            (i[30] = P);
        else P = i[30];
        pe = P;
        break Ce;
      }
      let Ie = Math.max(0, Y - f.length);
      let Ee = f.slice(Y).trimStart();
      let x = b.slice(Ie);
      l = g;
      j = "column";
      const w = f + b;
      if (i[31] !== w)
        (re = e(g, { height: 0, overflow: "hidden", children: e(n, { children: w }) })),
          (i[31] = w),
          (i[32] = re);
      else re = i[32];
      const P = f.slice(0, Y);
      let G;
      if (i[33] !== b || i[34] !== Ie) (G = b.slice(0, Ie)), (i[33] = b), (i[34] = Ie), (i[35] = G);
      else G = i[35];
      let W;
      if (i[36] !== c || i[37] !== G)
        (W = e(n, { dimColor: c, children: G })), (i[36] = c), (i[37] = G), (i[38] = W);
      else W = i[38];
      if (i[39] !== d || i[40] !== P || i[41] !== W)
        (Q = r(n, { ...d, children: [P, W] })), (i[39] = d), (i[40] = P), (i[41] = W), (i[42] = Q);
      else Q = i[42];
      C = g;
      H = Ut;
      u = n;
      K = d;
      F = Ee;
      p = n;
      z = c;
      N = Ee ? x : x.trimStart();
    }
    (i[6] = c),
      (i[7] = a),
      (i[8] = f),
      (i[9] = d),
      (i[10] = b),
      (i[11] = p),
      (i[12] = u),
      (i[13] = C),
      (i[14] = l),
      (i[15] = z),
      (i[16] = N),
      (i[17] = K),
      (i[18] = F),
      (i[19] = H),
      (i[20] = j),
      (i[21] = re),
      (i[22] = Q),
      (i[23] = pe);
  } else
    (p = i[11]),
      (u = i[12]),
      (C = i[13]),
      (l = i[14]),
      (z = i[15]),
      (N = i[16]),
      (K = i[17]),
      (F = i[18]),
      (H = i[19]),
      (j = i[20]),
      (re = i[21]),
      (Q = i[22]),
      (pe = i[23]);
  if (pe !== to) return pe;
  let w;
  if (i[43] !== p || i[44] !== z || i[45] !== N)
    (w = e(p, { dimColor: z, children: N })), (i[43] = p), (i[44] = z), (i[45] = N), (i[46] = w);
  else w = i[46];
  let P;
  if (i[47] !== u || i[48] !== w || i[49] !== K || i[50] !== F)
    (P = r(u, { ...K, children: [F, w] })),
      (i[47] = u),
      (i[48] = w),
      (i[49] = K),
      (i[50] = F),
      (i[51] = P);
  else P = i[51];
  let G;
  if (i[52] !== C || i[53] !== P || i[54] !== H)
    (G = e(C, { paddingLeft: H, children: P })), (i[52] = C), (i[53] = P), (i[54] = H), (i[55] = G);
  else G = i[55];
  let W;
  if (i[56] !== l || i[57] !== G || i[58] !== j || i[59] !== re || i[60] !== Q)
    (W = r(l, { flexDirection: j, children: [re, Q, G] })),
      (i[56] = l),
      (i[57] = G),
      (i[58] = j),
      (i[59] = re),
      (i[60] = Q),
      (i[61] = W);
  else W = i[61];
  return W;
}
V();
var vun = fn(!1);
function lt(o, i, s) {
  return Se(vun) && !o && (s === void 0 || i.at(-1)?.value === s);
}
V();
function Ht(o) {
  let b = v(13),
    { imageId: i, isSelected: s } = o,
    c = s === void 0 ? !1 : s,
    f = ra((a) => a.storedImagePaths.get(i) ?? null) ?? null,
    d = `[Image #${i}]`,
    p;
  if (b[0] !== f) (p = f && AA() ? W5(f) : null), (b[0] = f), (b[1] = p);
  else p = b[1];
  let u = p;
  if (u) {
    let C, l;
    if (b[2] !== d || b[3] !== c)
      (C = e(n, { inverse: c, children: d })),
        (l = e(n, { inverse: c, bold: c, children: d })),
        (b[2] = d),
        (b[3] = c),
        (b[4] = C),
        (b[5] = l);
    else (C = b[4]), (l = b[5]);
    let z;
    if (b[6] !== u || b[7] !== C || b[8] !== l)
      (z = e(Rn, { url: u, fallback: C, children: l })),
        (b[6] = u),
        (b[7] = C),
        (b[8] = l),
        (b[9] = z);
    else z = b[9];
    return z;
  }
  let C;
  if (b[10] !== d || b[11] !== c)
    (C = e(n, { inverse: c, children: d })), (b[10] = d), (b[11] = c), (b[12] = C);
  else C = b[12];
  return C;
}
V();
function dl(Wo) {
  return Wo;
}
function Eun(o) {
  let d = v(75),
    [i] = hi(),
    s = sh(),
    c = kee(),
    a = et();
  const f = !!o.onImagePaste;
  let b;
  if (d[0] !== s || d[1] !== f)
    (b = { isTerminalFocused: s, canPasteImages: f }), (d[0] = s), (d[1] = f), (d[2] = b);
  else b = d[2];
  DSo(b);
  const {
      value: p,
      onChange: u,
      onSubmit: C,
      onExit: l,
      onExitMessage: z,
      onLeftArrowOnEmpty: N,
      leftArrowConfirmHint: K,
      onHistoryReset: F,
      onHistoryUp: H,
      onHistoryDown: j,
      focus: re,
      mask: Q,
      maskWhole: pe,
      multiline: Y,
      disableBackslashReturn: w,
      clearOnSubmit: P,
      keptBySubmit: Ce,
      disableCtrlCClear: Ie,
    } = o,
    Ee = o.showCursor && !c ? " " : "",
    x = s ? Sue : dl;
  let G;
  if (d[3] !== i) (G = Ws("text", i)), (d[3] = i), (d[4] = G);
  else G = d[4];
  const W = a ? void 0 : o.virtualTexts;
  let X;
  if (
    d[5] !== a ||
    d[6] !== o.clearOnSubmit ||
    d[7] !== o.columns ||
    d[8] !== o.commitEdit ||
    d[9] !== o.cursorOffset ||
    d[10] !== o.disableBackslashReturn ||
    d[11] !== o.disableCtrlCClear ||
    d[12] !== o.disableCursorMovementForUpDownKeys ||
    d[13] !== o.disableEscapeDoublePress ||
    d[14] !== o.editRelay ||
    d[15] !== o.focus ||
    d[16] !== o.getInputMode ||
    d[17] !== o.getPastedContents ||
    d[18] !== o.inputFilter ||
    d[19] !== o.keptBySubmit ||
    d[20] !== o.leadingPill ||
    d[21] !== o.leftArrowConfirmHint ||
    d[22] !== o.mask ||
    d[23] !== o.maskWhole ||
    d[24] !== o.maxVisibleLines ||
    d[25] !== o.measuredBuffer ||
    d[26] !== o.multiline ||
    d[27] !== o.onChange ||
    d[28] !== o.onChangeCursorOffset ||
    d[29] !== o.onExit ||
    d[30] !== o.onExitMessage ||
    d[31] !== o.onHistoryDown ||
    d[32] !== o.onHistoryReset ||
    d[33] !== o.onHistoryUp ||
    d[34] !== o.onLeftArrowOnEmpty ||
    d[35] !== o.onModeChange ||
    d[36] !== o.onOpenHistorySearch ||
    d[37] !== o.onSubmit ||
    d[38] !== o.onToggleHelp ||
    d[39] !== o.onUndo ||
    d[40] !== o.value ||
    d[41] !== Ee ||
    d[42] !== x ||
    d[43] !== G ||
    d[44] !== W
  )
    (X = {
      value: p,
      onChange: u,
      onSubmit: C,
      onExit: l,
      onExitMessage: z,
      onLeftArrowOnEmpty: N,
      leftArrowConfirmHint: K,
      onHistoryReset: F,
      onHistoryUp: H,
      onHistoryDown: j,
      focus: re,
      mask: Q,
      maskWhole: pe,
      multiline: Y,
      disableBackslashReturn: w,
      clearOnSubmit: P,
      keptBySubmit: Ce,
      disableCtrlCClear: Ie,
      cursorChar: Ee,
      preserveTrailingWhitespace: a,
      invert: x,
      themeText: G,
      columns: o.columns,
      leadingPill: o.leadingPill,
      measuredBuffer: o.measuredBuffer,
      maxVisibleLines: o.maxVisibleLines,
      disableCursorMovementForUpDownKeys: o.disableCursorMovementForUpDownKeys,
      disableEscapeDoublePress: o.disableEscapeDoublePress,
      externalOffset: o.cursorOffset,
      onOffsetChange: o.onChangeCursorOffset,
      inputFilter: o.inputFilter,
      editRelay: o.editRelay,
      commitEdit: o.commitEdit,
      virtualTexts: W,
      getPastedContents: o.getPastedContents,
      getInputMode: o.getInputMode,
      onModeChange: o.onModeChange,
      onUndo: o.onUndo,
      onOpenHistorySearch: o.onOpenHistorySearch,
      onToggleHelp: o.onToggleHelp,
    }),
      (d[5] = a),
      (d[6] = o.clearOnSubmit),
      (d[7] = o.columns),
      (d[8] = o.commitEdit),
      (d[9] = o.cursorOffset),
      (d[10] = o.disableBackslashReturn),
      (d[11] = o.disableCtrlCClear),
      (d[12] = o.disableCursorMovementForUpDownKeys),
      (d[13] = o.disableEscapeDoublePress),
      (d[14] = o.editRelay),
      (d[15] = o.focus),
      (d[16] = o.getInputMode),
      (d[17] = o.getPastedContents),
      (d[18] = o.inputFilter),
      (d[19] = o.keptBySubmit),
      (d[20] = o.leadingPill),
      (d[21] = o.leftArrowConfirmHint),
      (d[22] = o.mask),
      (d[23] = o.maskWhole),
      (d[24] = o.maxVisibleLines),
      (d[25] = o.measuredBuffer),
      (d[26] = o.multiline),
      (d[27] = o.onChange),
      (d[28] = o.onChangeCursorOffset),
      (d[29] = o.onExit),
      (d[30] = o.onExitMessage),
      (d[31] = o.onHistoryDown),
      (d[32] = o.onHistoryReset),
      (d[33] = o.onHistoryUp),
      (d[34] = o.onLeftArrowOnEmpty),
      (d[35] = o.onModeChange),
      (d[36] = o.onOpenHistorySearch),
      (d[37] = o.onSubmit),
      (d[38] = o.onToggleHelp),
      (d[39] = o.onUndo),
      (d[40] = o.value),
      (d[41] = Ee),
      (d[42] = x),
      (d[43] = G),
      (d[44] = W),
      (d[45] = X);
  else X = d[45];
  let A = iki(X),
    { mode: S, setMode: B, cancelPendingRemap: h, forgetColumn: De, isCommandPending: M } = A,
    k = O(!1),
    y = Or(B),
    ze;
  if (d[46] !== y || d[47] !== S || d[48] !== o.initialMode)
    (ze = () => {
      let Ne = !k.current;
      k.current = !0;
      let ne =
        Ne && (o.initialMode === "VISUAL" || o.initialMode === "VISUAL LINE")
          ? "NORMAL"
          : o.initialMode;
      if (ne && ne !== S) y(ne);
    }),
      (d[46] = y),
      (d[47] = S),
      (d[48] = o.initialMode),
      (d[49] = ze);
  else ze = d[49];
  let lo;
  if (d[50] !== S || d[51] !== o.initialMode)
    (lo = [o.initialMode, S]), (d[50] = S), (d[51] = o.initialMode), (d[52] = lo);
  else lo = d[52];
  D(ze, lo);
  let { recordInsertRef: Be } = o,
    { recordInsert: He } = A,
    se,
    we;
  if (d[53] !== He || d[54] !== Be)
    (se = () => {
      if (!Be) {
        return;
      }
      return (
        (Be.current = He),
        () => {
          Be.current = null;
        }
      );
    }),
      (we = [Be, He]),
      (d[53] = He),
      (d[54] = Be),
      (d[55] = se),
      (d[56] = we);
  else (se = d[55]), (we = d[56]);
  D(se, we);
  let { cancelRemapRef: je } = o,
    bo,
    Rt;
  if (d[57] !== h || d[58] !== je)
    (bo = () => {
      if (!je) {
        return;
      }
      return (
        (je.current = h),
        () => {
          je.current = null;
        }
      );
    }),
      (Rt = [je, h]),
      (d[57] = h),
      (d[58] = je),
      (d[59] = bo),
      (d[60] = Rt);
  else (bo = d[59]), (Rt = d[60]);
  D(bo, Rt);
  let { forgetColumnRef: ee } = o,
    ro,
    xe;
  if (d[61] !== De || d[62] !== ee)
    (ro = () => {
      if (!ee) {
        return;
      }
      return (
        (ee.current = De),
        () => {
          ee.current = null;
        }
      );
    }),
      (xe = [ee, De]),
      (d[61] = De),
      (d[62] = ee),
      (d[63] = ro),
      (d[64] = xe);
  else (ro = d[63]), (xe = d[64]);
  D(ro, xe);
  let { onEditingStateChange: Ge } = o,
    T = o.focus !== !1,
    Ze = S !== "NORMAL" || M,
    vo,
    xo;
  if (d[65] !== S || d[66] !== Ge || d[67] !== Ze || d[68] !== T)
    (vo = () => {
      if (!Ge || !T) {
        return;
      }
      return (Ge({ mode: S, takesEscape: Ze }), () => Ge(null));
    }),
      (xo = [Ge, T, S, Ze]),
      (d[65] = S),
      (d[66] = Ge),
      (d[67] = Ze),
      (d[68] = T),
      (d[69] = vo),
      (d[70] = xo);
  else (vo = d[69]), (xo = d[70]);
  St(vo, xo);
  let Z;
  if (d[71] !== s || d[72] !== o || d[73] !== A)
    (Z = e(g, {
      flexDirection: "column",
      children: e(gjn, { inputState: A, terminalFocus: s, highlights: o.highlights, ...o }),
    })),
      (d[71] = s),
      (d[72] = o),
      (d[73] = A),
      (d[74] = Z);
  else Z = d[74];
  return Z;
}
function bBe(o) {
  let N = v(10),
    {
      isFocused: i,
      idle: s,
      isSelected: c,
      children: a,
      shouldShowDownArrow: f,
      shouldShowUpArrow: d,
      declareCursor: b,
      onClick: p,
      hoverStyle: u,
    } = o,
    C = s === void 0 ? !1 : s;
  const l = i || C,
    z = !C && b;
  let K;
  if (
    N[0] !== a ||
    N[1] !== u ||
    N[2] !== C ||
    N[3] !== c ||
    N[4] !== p ||
    N[5] !== f ||
    N[6] !== d ||
    N[7] !== l ||
    N[8] !== z
  )
    (K = e(Km, {
      isFocused: l,
      idle: C,
      isSelected: c,
      showScrollDown: f,
      showScrollUp: d,
      styled: !1,
      declareCursor: z,
      onClick: p,
      hoverStyle: u,
      children: a,
    })),
      (N[0] = a),
      (N[1] = u),
      (N[2] = C),
      (N[3] = c),
      (N[4] = p),
      (N[5] = f),
      (N[6] = d),
      (N[7] = l),
      (N[8] = z),
      (N[9] = K);
  else K = N[9];
  return K;
}
function zt(o) {
  return o?.name === "escape" && !o.ctrl && !o.meta;
}
function Al(Ai) {
  return Ai.type === "image";
}
function rs(o, i, s, c) {
  let a = 2 + i + 2;
  return Math.max(1, o - a - s - c);
}
function tpt(o) {
  let h = v(107),
    {
      option: i,
      isFocused: s,
      isSelected: c,
      shouldShowDownArrow: a,
      shouldShowUpArrow: f,
      maxIndexWidth: d,
      index: b,
      hideIndex: p,
      inputValue: u,
      onInputChange: C,
      onSubmit: l,
      onExit: z,
      layout: N,
      children: K,
      showLabel: F,
      onOpenEditor: H,
      resetCursorOnUpdate: j,
      canPasteImage: re,
      onImagePaste: Q,
      pastedContents: pe,
      onRemoveImage: Y,
      imagesSelected: w,
      selectedImageIndex: P,
      onImagesSelectedChange: Ce,
      onSelectedImageIndexChange: Ie,
      extraChromeWidth: Ee,
      onClick: x,
      hoverStyle: G,
    } = o,
    W = p === void 0 ? !1 : p,
    X = F === void 0 ? !1 : F,
    A = j === void 0 ? !1 : j,
    S = P === void 0 ? 0 : P,
    B = Ee === void 0 ? 0 : Ee,
    De;
  if (h[0] !== pe) (De = pe ? Object.values(pe).filter(Al) : []), (h[0] = pe), (h[1] = De);
  else De = h[1];
  let M = De,
    k = X || i.showLabelWithValue === !0,
    [y, ze] = _(u.length),
    Ne = O(!1),
    ne;
  if (h[2] !== u.length || h[3] !== s || h[4] !== A)
    (ne = () => {
      if (A && s) {
        if (Ne.current) Ne.current = !1;
        else ze(u.length);
      }
    }),
      (h[2] = u.length),
      (h[3] = s),
      (h[4] = A),
      (h[5] = ne);
  else ne = h[5];
  let lo;
  if (h[6] !== u || h[7] !== s || h[8] !== A)
    (lo = [A, s, u]), (h[6] = u), (h[7] = s), (h[8] = A), (h[9] = lo);
  else lo = h[9];
  D(ne, lo);
  let Be;
  if (h[10] !== u || h[11] !== C || h[12] !== H)
    (Be = () => {
      H?.(u, C);
    }),
      (h[10] = u),
      (h[11] = C),
      (h[12] = H),
      (h[13] = Be);
  else Be = h[13];
  const He = s && !!H;
  let se;
  if (h[14] !== He) (se = { context: "Chat", isActive: He }), (h[14] = He), (h[15] = se);
  else se = h[15];
  Gn("chat:externalEditor", Be, se);
  let we;
  if (h[16] !== re || h[17] !== Q)
    (we = () => {
      if (!Q) {
        return;
      }
      if (re?.() === !1) {
        return;
      }
      m4e(du(ht())).then((je) => {
        if (je) Q(je.base64, { mediaType: je.mediaType, dimensions: je.dimensions });
      });
    }),
      (h[16] = re),
      (h[17] = Q),
      (h[18] = we);
  else we = h[18];
  const bo = s && !!Q;
  let Rt;
  if (h[19] !== bo) (Rt = { context: "Chat", isActive: bo }), (h[19] = bo), (h[20] = Rt);
  else Rt = h[20];
  Gn("chat:imagePaste", we, Rt);
  let ee;
  if (h[21] !== M || h[22] !== Y)
    (ee = () => {
      let ro = M.at(-1);
      if (ro !== void 0 && Y) Y(ro.id);
    }),
      (h[21] = M),
      (h[22] = Y),
      (h[23] = ee);
  else ee = h[23];
  const xe = s && !w && u === "" && M.length > 0 && !!Y;
  let Ge;
  if (h[24] !== xe) (Ge = { context: "Attachments", isActive: xe }), (h[24] = xe), (h[25] = Ge);
  else Ge = h[25];
  Gn("attachments:remove", ee, Ge);
  let T, Ze;
  if (h[26] !== M.length || h[27] !== Ie || h[28] !== S)
    (T = () => {
      if (M.length > 1) Ie?.((S + 1) % M.length);
    }),
      (Ze = () => {
        if (M.length > 1) Ie?.((S - 1 + M.length) % M.length);
      }),
      (h[26] = M.length),
      (h[27] = Ie),
      (h[28] = S),
      (h[29] = T),
      (h[30] = Ze);
  else (T = h[29]), (Ze = h[30]);
  let vo;
  if (h[31] !== M || h[32] !== Ce || h[33] !== Y || h[34] !== Ie || h[35] !== S)
    (vo = () => {
      let xo = M[S];
      if (xo && Y) {
        if (Y(xo.id) === !1) {
          return;
        }
        if (M.length <= 1) Ce?.(!1);
        else Ie?.(Math.min(S, M.length - 2));
      }
    }),
      (h[31] = M),
      (h[32] = Ce),
      (h[33] = Y),
      (h[34] = Ie),
      (h[35] = S),
      (h[36] = vo);
  else vo = h[36];
  let Z;
  if (h[37] !== Ce)
    (Z = () => {
      Ce?.(!1);
    }),
      (h[37] = Ce),
      (h[38] = Z);
  else Z = h[38];
  let Wo;
  if (h[39] !== T || h[40] !== Ze || h[41] !== vo || h[42] !== Z)
    (Wo = {
      "attachments:next": T,
      "attachments:previous": Ze,
      "attachments:remove": vo,
      "attachments:exit": Z,
    }),
      (h[39] = T),
      (h[40] = Ze),
      (h[41] = vo),
      (h[42] = Z),
      (h[43] = Wo);
  else Wo = h[43];
  const Dt = s && !!w;
  let xn;
  if (h[44] !== Dt) (xn = { context: "Attachments", isActive: Dt }), (h[44] = Dt), (h[45] = xn);
  else xn = h[45];
  ni(Wo, xn);
  let { vimEditing: yo } = i,
    nt = yo ? Eun : kP,
    Ye = O(null),
    yn,
    Vi;
  if (h[46] !== w || h[47] !== s || h[48] !== Ce)
    (yn = () => {
      if (!s && w) Ce?.(!1);
    }),
      (Vi = [s, w, Ce]),
      (h[46] = w),
      (h[47] = s),
      (h[48] = Ce),
      (h[49] = yn),
      (h[50] = Vi);
  else (yn = h[49]), (Vi = h[50]);
  D(yn, Vi);
  let po = N === "expanded" ? d + 3 : d + 4,
    { columns: In } = gs(Ke()),
    Tt = k && typeof i.label === "string" ? ie(i.label) + ie(i.labelValueSeparator ?? ", ") : 0,
    wn;
  if (h[51] !== In || h[52] !== B || h[53] !== Tt || h[54] !== d)
    (wn = rs(In, d, Tt, B)), (h[51] = In), (h[52] = B), (h[53] = Tt), (h[54] = d), (h[55] = wn);
  else wn = h[55];
  let Lo = wn;
  const Io = yo?.takesEscape ? ks : void 0,
    qe = N === "compact" && s ? 0 : void 0;
  let Uo;
  if (h[56] !== W || h[57] !== b || h[58] !== d)
    (Uo =
      !W &&
      e(g, { flexShrink: 0, children: e(n, { dimColor: !0, children: `${b}.`.padEnd(d + 2) }) })),
      (h[56] = W),
      (h[57] = b),
      (h[58] = d),
      (h[59] = Uo);
  else Uo = h[59];
  let No;
  if (
    h[60] !== nt ||
    h[61] !== y ||
    h[62] !== w ||
    h[63] !== u ||
    h[64] !== s ||
    h[65] !== z ||
    h[66] !== Q ||
    h[67] !== C ||
    h[68] !== l ||
    h[69] !== i ||
    h[70] !== k ||
    h[71] !== Lo ||
    h[72] !== yo?.onStateChange
  )
    (No = k
      ? s
        ? r(de, {
            children: [
              r(n, { color: "suggestion", children: [i.label, i.labelValueSeparator ?? ", "] }),
              e(nt, {
                value: u,
                onChange: (Cn) => {
                  if (i.onChange(Cn) === !1) {
                    return;
                  }
                  (Ne.current = !0), C(Cn);
                },
                onSubmit: l,
                onExit: z,
                placeholder: i.placeholder,
                focus: !w,
                showCursor: !0,
                multiline: !0,
                cursorOffset: y,
                onChangeCursorOffset: ze,
                columns: Lo,
                onEditingStateChange: yo?.onStateChange,
                cancelRemapRef: Ye,
                onImagePaste: Q,
                onPaste: (t) => {
                  if (!t) {
                    return;
                  }
                  Ye.current?.();
                  let kt = u.slice(0, y);
                  let Fi = u.slice(y);
                  let So = kt + t + Fi;
                  if (i.onChange(So) === !1) {
                    return;
                  }
                  (Ne.current = !0), C(So), ze(kt.length + t.length);
                },
              }),
            ],
          })
        : r(n, { children: [i.label, u ? (i.labelValueSeparator ?? ", ") : null, u || null] })
      : s
        ? e(nt, {
            value: u,
            onChange: (On) => {
              if (i.onChange(On) === !1) {
                return;
              }
              (Ne.current = !0), C(On);
            },
            onSubmit: l,
            onExit: z,
            placeholder: i.placeholder || (typeof i.label === "string" ? i.label : void 0),
            focus: !w,
            showCursor: !0,
            multiline: !0,
            cursorOffset: y,
            onChangeCursorOffset: ze,
            columns: Lo,
            onEditingStateChange: yo?.onStateChange,
            cancelRemapRef: Ye,
            onImagePaste: Q,
            onPaste: (Dn) => {
              if (!Dn) {
                return;
              }
              Ye.current?.();
              let Pi = u.slice(0, y);
              let Ei = u.slice(y);
              let Vt = Pi + Dn + Ei;
              if (i.onChange(Vt) === !1) {
                return;
              }
              (Ne.current = !0), C(Vt), ze(Pi.length + Dn.length);
            },
          })
        : e(n, { color: u ? void 0 : "inactive", children: u || i.placeholder || i.label })),
      (h[60] = nt),
      (h[61] = y),
      (h[62] = w),
      (h[63] = u),
      (h[64] = s),
      (h[65] = z),
      (h[66] = Q),
      (h[67] = C),
      (h[68] = l),
      (h[69] = i),
      (h[70] = k),
      (h[71] = Lo),
      (h[72] = yo?.onStateChange),
      (h[73] = No);
  else No = h[73];
  let Ft;
  if (h[74] !== K || h[75] !== qe || h[76] !== Uo || h[77] !== No)
    (Ft = r(g, { flexDirection: "row", flexShrink: qe, children: [Uo, K, No] })),
      (h[74] = K),
      (h[75] = qe),
      (h[76] = Uo),
      (h[77] = No),
      (h[78] = Ft);
  else Ft = h[78];
  let Bo;
  if (
    h[79] !== G ||
    h[80] !== s ||
    h[81] !== c ||
    h[82] !== x ||
    h[83] !== a ||
    h[84] !== f ||
    h[85] !== Ft
  )
    (Bo = e(bBe, {
      isFocused: s,
      isSelected: c,
      shouldShowDownArrow: a,
      shouldShowUpArrow: f,
      declareCursor: !1,
      onClick: x,
      hoverStyle: G,
      children: Ft,
    })),
      (h[79] = G),
      (h[80] = s),
      (h[81] = c),
      (h[82] = x),
      (h[83] = a),
      (h[84] = f),
      (h[85] = Ft),
      (h[86] = Bo);
  else Bo = h[86];
  let Ho;
  if (
    h[87] !== po ||
    h[88] !== s ||
    h[89] !== c ||
    h[90] !== i.description ||
    h[91] !== i.dimDescription
  )
    (Ho =
      i.description &&
      e(g, {
        paddingLeft: po,
        children: e(n, {
          dimColor: i.dimDescription !== !1,
          color: c ? "success" : s ? "suggestion" : void 0,
          children: i.description,
        }),
      })),
      (h[87] = po),
      (h[88] = s),
      (h[89] = c),
      (h[90] = i.description),
      (h[91] = i.dimDescription),
      (h[92] = Ho);
  else Ho = h[92];
  let eo;
  if (h[93] !== po || h[94] !== M || h[95] !== w || h[96] !== s || h[97] !== S)
    (eo =
      M.length > 0 &&
      r(g, {
        flexDirection: "row",
        gap: 1,
        paddingLeft: po,
        children: [
          M.map((Pt, jo) => e(Ht, { imageId: Pt.id, isSelected: !!w && jo === S }, Pt.id)),
          e(g, {
            flexGrow: 1,
            justifyContent: "flex-start",
            flexDirection: "row",
            children: e(n, {
              dimColor: !0,
              children: w
                ? r(ft, {
                    children: [
                      M.length > 1 &&
                        r(de, {
                          children: [
                            e(pi, {
                              action: "attachments:next",
                              context: "Attachments",
                              fallback: "\u2192",
                              description: "next",
                            }),
                            e(pi, {
                              action: "attachments:previous",
                              context: "Attachments",
                              fallback: "\u2190",
                              description: "prev",
                            }),
                          ],
                        }),
                      e(pi, {
                        action: "attachments:remove",
                        context: "Attachments",
                        fallback: "backspace",
                        description: "remove",
                      }),
                      e(pi, {
                        action: "attachments:exit",
                        context: "Attachments",
                        fallback: "esc",
                        description: "cancel",
                      }),
                    ],
                  })
                : s
                  ? e(Ae, { chord: "down", action: "select", parens: !0 })
                  : null,
            }),
          }),
        ],
      })),
      (h[93] = po),
      (h[94] = M),
      (h[95] = w),
      (h[96] = s),
      (h[97] = S),
      (h[98] = eo);
  else eo = h[98];
  let _o;
  if (h[99] !== N) (_o = N === "expanded" && e(n, { children: " " })), (h[99] = N), (h[100] = _o);
  else _o = h[100];
  let Et;
  if (h[101] !== Io || h[102] !== Bo || h[103] !== Ho || h[104] !== eo || h[105] !== _o)
    (Et = r(g, {
      flexDirection: "column",
      flexShrink: 0,
      onKeyDown: Io,
      children: [Bo, Ho, eo, _o],
    })),
      (h[101] = Io),
      (h[102] = Bo),
      (h[103] = Ho),
      (h[104] = eo),
      (h[105] = _o),
      (h[106] = Et);
  else Et = h[106];
  return Et;
}
function ks(o) {
  if (zt(o)) o.stopImmediatePropagation();
}
function ejn(o) {
  let p = v(26),
    { state: i, wheel: s, onMorePress: c, children: a } = o,
    f = i.moreRows !== "none",
    d = f ? i.visibleFromIndex : 0,
    b = f ? i.options.length - i.visibleToIndex : 0,
    u;
  if (p[0] !== i.moreRows)
    (u = i.moreRows === "linesKept" && { position: "absolute", top: -1 }),
      (p[0] = i.moreRows),
      (p[1] = u);
  else u = p[1];
  let C;
  if (p[2] !== c) (C = c && ((l) => c(-1, l))), (p[2] = c), (p[3] = C);
  else C = p[3];
  let z;
  if (p[4] !== d || p[5] !== C)
    (z = e(Zu, { direction: "above", count: d, onPress: C })), (p[4] = d), (p[5] = C), (p[6] = z);
  else z = p[6];
  let N;
  if (p[7] !== u || p[8] !== z)
    (N = e(g, { ...u, children: z })), (p[7] = u), (p[8] = z), (p[9] = N);
  else N = p[9];
  let K;
  if (p[10] !== c) (K = c && ((F) => c(1, F))), (p[10] = c), (p[11] = K);
  else K = p[11];
  let H;
  if (p[12] !== b || p[13] !== K)
    (H = e(Zu, { direction: "below", count: b, onPress: K })),
      (p[12] = b),
      (p[13] = K),
      (p[14] = H);
  else H = p[14];
  let j;
  if (p[15] !== d || p[16] !== b || p[17] !== f || p[18] !== i.moreRows)
    (j =
      ((i.moreRows === "slotShared" && d === 0) || (f && i.moreRows !== "slotEach" && b === 0)) &&
      e(g, { height: 1, flexShrink: 0 })),
      (p[15] = d),
      (p[16] = b),
      (p[17] = f),
      (p[18] = i.moreRows),
      (p[19] = j);
  else j = p[19];
  let re;
  if (p[20] !== a || p[21] !== N || p[22] !== H || p[23] !== j || p[24] !== s)
    (re = r(yAe, { ...s, children: [N, a, H, j] })),
      (p[20] = a),
      (p[21] = N),
      (p[22] = H),
      (p[23] = j),
      (p[24] = s),
      (p[25] = re);
  else re = p[25];
  return re;
}
V();
function Tun(o) {
  let { dispatchPasteEvent: i } = L_(),
    [s, c] = _([]);
  return (
    D(() => {
      if (s.length === 0) return;
      if ((c([]), o)) for (let a of s) i(a);
    }, [s, o, i]),
    (a) => {
      c((f) => [...f, a]);
    }
  );
}
function Aun(o, i) {
  if (o.defaultPrevented) return !1;
  let s = o.rawEndedWithFocusTail ? o.text.replace(/\[[IO]$/, "") : o.text,
    c = E(),
    a = o.rawEmpty && (c === "macos" || c === "wsl");
  return (s !== "" || a) && i?.() !== !1;
}
function kSo({ options: o, focusedValue: i, focusOption: s, canPaste: c }) {
  let a = o.find(
      (d) => d.type === "input" && d.takesPasteFromOtherRows === !0 && d.disabled !== !0,
    ),
    f = Tun(a !== void 0 && i === a.value);
  if (!a) return;
  return (d) => {
    if (i === a.value || !Aun(d, c)) return;
    d.preventDefault(), f(d), s(a.value);
  };
}
V();
var FQe = fn(!1);
V();
function Ps(o, i, s) {
  let c = o && i.getFocusedValue() === s[0]?.value;
  if (c) i.focusOption(s[0]?.value, -1);
  return c;
}
var Yn = ({
  isDisabled: o = !1,
  jumpsGoToNo: i = !1,
  pagesAsPicker: s,
  disablePrintableKeybindings: c = !1,
  declineValue: a,
  holdsUpAfterText: f,
  stopsAtLastRow: d = !1,
  disableSelection: b = !1,
  state: p,
  options: u,
  holdsFirstRow: C = !1,
  onUpFromFirstItem: l = C ? p.focusPreviousOption : void 0,
  onDownFromLastItem: z,
  onInputModeToggle: N,
  inputValues: K,
  imagesSelected: F = !1,
  onEnterImageSelection: H,
  onExitImageSelection: j,
  hasInkFocus: re = !0,
}) => {
  let { focusDirection: Q } = mpt(),
    pe = oc();
  mc("select", !!p.onCancel);
  let Y = oe(
      () => u.find((G) => G.value === p.focusedValue)?.type === "input",
      [u, p.focusedValue],
    ),
    w = p.visibleToIndex - p.visibleFromIndex < u.length,
    P = i ? a : void 0,
    Ce = oe(() => {
      let x = {};
      if (!Y) {
        if (
          ((x["select:next"] = () => {
            let W = u.at(-1);
            if (W && p.getFocusedValue() === W.value) {
              if (z) {
                z();
                return;
              }
              if (Q("down")) return;
            }
            p.focusNextOption();
          }),
          (x["select:previous"] = () => {
            let W = u[0];
            if (W && p.getFocusedValue() === W.value) {
              if (l) {
                l();
                return;
              }
              if (Q("up")) return;
            }
            p.focusPreviousOption();
          }),
          (x["select:first"] = () => {
            p.focusOption(P ?? u[0]?.value);
          }),
          (x["select:last"] = () => {
            if (!Ps(C, p, u)) p.focusOption(P ?? u.at(-1)?.value);
          }),
          s && w)
        )
          (x["select:pageDown"] = p.focusNextPage), (x["select:pageUp"] = p.focusPreviousPage);
        x["select:accept"] = () => {
          if (b === !0) return;
          let W = p.getFocusedValue();
          if (W === void 0) return;
          let X = u.find((A) => A.value === W);
          if (X?.disabled === !0) return;
          if (X?.type === "input") return;
          p.selectFocusedOption?.(), p.onChange?.(W);
        };
      }
      let { onCancel: G } = p;
      if (G)
        x["select:cancel"] = () => {
          let W = p.getFocusedValue(),
            X = u.find((A) => A.value === W);
          if (X?.type === "input" && X.vimEditing?.takesEscape && zt(pe?.singleKeyEvent() ?? null))
            return !1;
          G();
        };
      return x;
    }, [u, p, z, l, C, P, Y, s, w, b, Q, pe]);
  ni(Ce, { context: "Select", isActive: !o && re });
  let Ie = yle();
  return {
    handleKeyDown: (x) => {
      if (o) return;
      let G = N6(Ie(x)),
        W = p.getFocusedValue(),
        A = u.find((h) => h.value === W)?.type === "input";
      if (c && a !== void 0 && !A && TP(x)) {
        p.focusOption(a, f ? 1 / 0 : 0);
        return;
      }
      if (EAe(x)) return;
      if (x.key === "tab") {
        if ((x.preventDefault(), N && W !== void 0)) N(W);
        return;
      }
      if (A) {
        if (F) {
          if (x.key === "up") x.preventDefault(), j?.();
          return;
        }
        if (x.key === "down" && H?.()) {
          x.stopImmediatePropagation();
          return;
        }
      }
      let S = x.key === "down" || (x.ctrl && x.key === "n"),
        B = x.key === "up" || (x.ctrl && x.key === "p");
      if ((A || Y) && (S || B)) {
        let h = S ? z : l;
        if (h && W === u.at(S ? -1 : 0)?.value) h();
        else if (S) p.focusNextOption();
        else p.focusPreviousOption();
        x.stopImmediatePropagation();
        return;
      }
      if (A) return;
      if (P !== void 0 && /^page(up|down)$/.test(x.key)) {
        x.preventDefault(), p.focusOption(P);
        return;
      }
      if (x.key === "pagedown" && (!s || w)) {
        if ((x.preventDefault(), !Ps(C, p, u))) p.focusNextPage();
        return;
      }
      if (x.key === "pageup" && (!s || w)) {
        x.preventDefault(), p.focusPreviousPage();
        return;
      }
      if (b !== !0) {
        if (b !== "numeric" && /^[0-9]$/.test(G)) {
          x.preventDefault();
          let h = p.options.filter((M) => M.marker === void 0),
            De = parseInt(G) - 1;
          if (De >= 0 && De < h.length) {
            let M = L(h, De);
            if (M.disabled === !0) return;
            if (M.type === "input" && !K?.get(M.value)?.trim() && !M.allowEmptySubmitToCancel)
              p.focusOption(M.value);
            else p.onChange?.(M.value);
          } else if (De >= h.length && d && a !== void 0 && W !== a)
            p.focusOption(a, u.findIndex((M) => M.value === W) + 1);
        }
      }
    },
  };
};
V();
function Xn({
  visibleOptionCount: o = 5,
  moreRows: i,
  options: s,
  defaultValue: c,
  selectedValue: a,
  onChange: f,
  onCancel: d,
  onFocus: b,
  focusValue: p,
  scrollFocusToMiddleOnOptionsChange: u,
  stopsAtLastRow: C,
  holdsFirstRow: l,
}) {
  let [z, N] = _(c),
    K = rdr({
      visibleOptionCount: o,
      moreRows: i,
      options: s,
      onFocus: b,
      focusValue: p,
      scrollFocusToMiddleOnOptionsChange: u,
      stopsAtLastRow: C,
      holdsFirstRow: l,
    }),
    { getFocusedValue: F } = K,
    H = be(() => {
      N(F());
    }, [F]);
  return { ...K, value: a !== void 0 ? a : z, selectFocusedOption: H, onChange: f, onCancel: d };
}
V();
function vSo({
  isDisabled: o,
  visibleFromIndex: i,
  visibleToIndex: s,
  optionCount: c,
  scrollViewport: a,
  shouldDropWheel: f,
}) {
  let d = O(null);
  if (o || s - i >= c) return { ref: d, onWheel: void 0 };
  return {
    ref: d,
    onWheel: (p) => {
      if (p.deltaY === 0 || f()) return;
      let u = d.current;
      if (u !== null && p.col !== void 0 && p.row !== void 0 && QV(u, p.col, p.row) === null)
        return;
      if (a(p.deltaY > 0 ? 1 : -1)) p.stopImmediatePropagation();
    },
  };
}
function Kd(Bp) {
  return Bp.type === "input";
}
function jd(Hp) {
  return Hp.description;
}
function _d(Kp) {
  return Kp.description;
}
function $d(jp) {
  return jp.marker === void 0;
}
function zd(_p) {
  return _p.type === "image";
}
function Gd($p) {
  return $p.type === "image";
}
function qd(zp) {
  return zp.type === "image";
}
function Qd(Gp) {
  return Gp.type === "input";
}
var Jr = Symbol("NO_COMMITTED_ROW");
function yt(o) {
  let c = v(26),
    i = et(),
    s = lt(o.hideIndexes === !0 && o.declineValue === void 0, o.options, o.declineValue),
    a;
  if (c[0] !== i)
    (a = i ? [{ on: "enter", hint: "confirm", onlyIn: "question" }] : null), (c[0] = i), (c[1] = a);
  else a = c[1];
  if ((Ql(a), i)) {
    let f;
    if (c[2] !== o.emptyMessage || c[3] !== o.options.length)
      (f = o.options.length === 0 && o.emptyMessage && e(wo, { children: o.emptyMessage })),
        (c[2] = o.emptyMessage),
        (c[3] = o.options.length),
        (c[4] = f);
    else f = c[4];
    const d = o.selectedValue === Jr ? o.defaultValue : (o.selectedValue ?? o.defaultValue);
    let b;
    if (
      c[5] !== o.disableSelection ||
      c[6] !== o.hidePromptWhileDisabled ||
      c[7] !== o.holdsFirstRow ||
      c[8] !== o.isDisabled ||
      c[9] !== o.onCancel ||
      c[10] !== o.onChange ||
      c[11] !== o.onFocus ||
      c[12] !== o.onOpenEditor ||
      c[13] !== o.onUpFromFirstItem ||
      c[14] !== o.options ||
      c[15] !== o.refuseInput ||
      c[16] !== o.refuseStrayText ||
      c[17] !== o.repeatsOptionsOnRefusal ||
      c[18] !== s ||
      c[19] !== d
    )
      (b = e(KMe, {
        options: o.options,
        onChange: o.onChange,
        onFocus: o.onFocus,
        onCancel: o.onCancel,
        onOpenEditor: o.onOpenEditor,
        isDisabled: o.isDisabled,
        disableSelection: o.disableSelection,
        refuseInput: o.refuseInput,
        refuseStrayText: o.refuseStrayText,
        repeatsOptionsOnRefusal: o.repeatsOptionsOnRefusal,
        holdsFirstRow: o.holdsFirstRow,
        onUpFromFirstItem: o.onUpFromFirstItem,
        hidePromptWhileDisabled: o.hidePromptWhileDisabled,
        stopsAtLastRow: s,
        defaultValue: d,
      })),
        (c[5] = o.disableSelection),
        (c[6] = o.hidePromptWhileDisabled),
        (c[7] = o.holdsFirstRow),
        (c[8] = o.isDisabled),
        (c[9] = o.onCancel),
        (c[10] = o.onChange),
        (c[11] = o.onFocus),
        (c[12] = o.onOpenEditor),
        (c[13] = o.onUpFromFirstItem),
        (c[14] = o.options),
        (c[15] = o.refuseInput),
        (c[16] = o.refuseStrayText),
        (c[17] = o.repeatsOptionsOnRefusal),
        (c[18] = s),
        (c[19] = d),
        (c[20] = b);
    else b = c[20];
    let p;
    if (c[21] !== f || c[22] !== b)
      (p = r(de, { children: [f, b] })), (c[21] = f), (c[22] = b), (c[23] = p);
    else p = c[23];
    return p;
  }
  let f;
  if (c[24] !== o) (f = e(Di, { ...o })), (c[24] = o), (c[25] = f);
  else f = c[25];
  return f;
}
var As = [
    { action: "select:previous", scope: "Select", onlyIn: "list" },
    { action: "select:next", scope: "Select", onlyIn: "list" },
  ],
  Ms = [{ action: "select:accept", scope: "Select", hint: "confirm" }];
function Di(o) {
  let T = v(331),
    {
      isDisabled: i,
      hideIndexes: s,
      disablePrintableKeybindings: c,
      declineValue: a,
      declineTakesClick: f,
      refuseInput: d,
      visibleOptionCount: b,
      overflowHint: p,
      hiddenBelowUnit: u,
      emptyMessage: C,
      options: l,
      columnSizingOptions: z,
      defaultValue: N,
      selectedValue: K,
      onCancel: F,
      onChange: H,
      onFocus: j,
      defaultFocusValue: re,
      scrollFocusToMiddleOnOptionsChange: Q,
      layout: pe,
      disableSelection: Y,
      inlineDescriptions: w,
      hoverStyle: P,
      inputChromeWidth: Ce,
      jumpsGoToNo: Ie,
      onUpFromFirstItem: Ee,
      holdsFirstRow: x,
      onDownFromLastItem: G,
      onInputModeToggle: W,
      onOpenEditor: X,
      canPasteImage: A,
      onImagePaste: S,
      pastedContents: B,
      onRemoveImage: h,
      pointerWhileDisabled: De,
      showsFocusWhileDisabled: M,
    } = o,
    k = i === void 0 ? !1 : i,
    y = s === void 0 ? !1 : s,
    ze = c === void 0 ? !1 : c,
    Ne = f === void 0 ? !1 : f,
    ne = z === void 0 ? l : z,
    lo = Q === void 0 ? !1 : Q,
    Be = pe === void 0 ? "compact" : pe,
    He = Y === void 0 ? !1 : Y,
    se = w === void 0 ? !1 : w,
    we = Ce === void 0 ? 0 : Ce,
    je = Ie === void 0 ? !1 : Ie,
    bo = De === void 0 ? !1 : De,
    Rt = M === void 0 ? !1 : M,
    [ee, ro] = _(!1),
    [xe, Ge] = _(0),
    Ze;
  if (T[0] !== l)
    (Ze = () => {
      let vo = new Map();
      return (
        l.forEach((xo) => {
          if (xo.type === "input" && xo.initialValue) vo.set(xo.value, xo.initialValue);
        }),
        vo
      );
    }),
      (T[0] = l),
      (T[1] = Ze);
  else Ze = T[1];
  let [Z, Wo] = _(Ze),
    Dt;
  if (T[2] === R) (Dt = new Map()), (T[2] = Dt);
  else Dt = T[2];
  let xn = O(Dt),
    yo,
    nt;
  if (T[3] !== Z || T[4] !== l)
    (yo = () => {
      for (const Ye of l) {
        if (Ye.type === "input" && Ye.initialValue !== void 0) {
          let yn = xn.current.get(Ye.value) ?? "";
          let Vi = Z.get(Ye.value) ?? "";
          let po = Ye.initialValue;
          if (po !== yn && Vi === yn)
            Wo((In) => {
              let Tt = new Map(In);
              return (Tt.set(Ye.value, po), Tt);
            });
          xn.current.set(Ye.value, po);
        }
      }
    }),
      (nt = [l, Z]),
      (T[3] = Z),
      (T[4] = l),
      (T[5] = yo),
      (T[6] = nt);
  else (yo = T[5]), (nt = T[6]);
  D(yo, nt);
  let wn = Be === "compact" && !se && !ne.some(Kd) && ne.some(jd),
    { columns: Lo } = gs(Ke()),
    Io = !Se(FQe) || a !== void 0 || d !== void 0 || ze || K === Jr,
    qe = lt(y, l, a);
  const Uo = Rxt(b ?? 5, wn ? "compact-vertical" : Be),
    No =
      u !== void 0 || p === "glyph" || (Io && l.length <= (b ?? Infinity))
        ? "none"
        : p === "count"
          ? "linesKept"
          : Be === "expanded" || (Be === "compact-vertical" && l.every(_d))
            ? "slotShared"
            : "slotEach";
  let Cn;
  if (
    T[7] !== re ||
    T[8] !== N ||
    T[9] !== x ||
    T[10] !== F ||
    T[11] !== H ||
    T[12] !== j ||
    T[13] !== l ||
    T[14] !== lo ||
    T[15] !== K ||
    T[16] !== qe ||
    T[17] !== Uo ||
    T[18] !== No
  )
    (Cn = {
      visibleOptionCount: Uo,
      moreRows: No,
      options: l,
      defaultValue: N,
      selectedValue: K,
      onChange: H,
      onCancel: F,
      onFocus: j,
      focusValue: re,
      scrollFocusToMiddleOnOptionsChange: lo,
      stopsAtLastRow: qe,
      holdsFirstRow: x,
    }),
      (T[7] = re),
      (T[8] = N),
      (T[9] = x),
      (T[10] = F),
      (T[11] = H),
      (T[12] = j),
      (T[13] = l),
      (T[14] = lo),
      (T[15] = K),
      (T[16] = qe),
      (T[17] = Uo),
      (T[18] = No),
      (T[19] = Cn);
  else Cn = T[19];
  let t = Xn(Cn),
    [kt, Fi] = _(!0),
    So = O(null),
    On;
  if (T[20] !== a || T[21] !== l || T[22] !== t)
    (On = () => {
      let Ei = function Ei(Dn) {
        return l.filter($d).findIndex((Pi) => Pi.value === Dn) + 1;
      };
      if (!So.current) {
        return;
      }
      So.current.no =
        a === void 0
          ? void 0
          : {
              key: `"${Ei(a)}"`,
              isBeingTyped: () =>
                l.some(
                  (Vt) => Vt.type === "input" && Vt.value === a && Vt.value === t.getFocusedValue(),
                ),
              goTo() {
                let Ft = t.getFocusedValue();
                return (t.focusOption(a), () => t.focusOption(Ft));
              },
            };
    }),
      (T[20] = a),
      (T[21] = l),
      (T[22] = t),
      (T[23] = On);
  else On = T[23];
  St(On);
  let Bo = Hk(),
    Ho = Se(Iun),
    eo = UQe(),
    Pt = yjn(),
    [jo, _o, Et] = kki(a !== void 0),
    Ai;
  if (T[24] !== a || T[25] !== d || T[26] !== _o || T[27] !== t)
    (Ai = function Tn(it, Ta) {
      _o(!0);
      let Yd = it.type === "input" && (a !== void 0 || it.allowEmptySubmitToCancel === !0);
      if (Ta && it.type !== "input") {
        if (it.value !== a) t.onChange?.(it.value);
      } else if ((Ta || !Yd) && !d?.()) t.focusOption(it.value);
    }),
      (T[24] = a),
      (T[25] = d),
      (T[26] = _o),
      (T[27] = t),
      (T[28] = Ai);
  else Ai = T[28];
  let Tn = Ai,
    ka;
  if (
    T[29] !== Ne ||
    T[30] !== a ||
    T[31] !== He ||
    T[32] !== Et ||
    T[33] !== Tn ||
    T[34] !== k ||
    T[35] !== Io ||
    T[36] !== Ho ||
    T[37] !== bo ||
    T[38] !== Bo ||
    T[39] !== t ||
    T[40] !== eo
  )
    (ka = (uo) =>
      (k && !bo) || He === !0 || uo.disabled === !0
        ? void 0
        : (kn) => {
            let Va = Ne && uo.value === a && !kn.isWindowActivation;
            if (Va) Ho?.(kn, !0);
            if (
              !Va &&
              (eo.dropsClick(kn) ||
                Bo(kn, (Xd) => Tn(uo, Xd), a === void 0 ? void 0 : uo.value === a))
            ) {
              return;
            }
            if (uo.value !== a) Et();
            if (uo.type === "input" || !Io) t.focusOption(uo.value);
            if (uo.type !== "input") t.onChange?.(uo.value);
          }),
      (T[29] = Ne),
      (T[30] = a),
      (T[31] = He),
      (T[32] = Et),
      (T[33] = Tn),
      (T[34] = k),
      (T[35] = Io),
      (T[36] = Ho),
      (T[37] = bo),
      (T[38] = Bo),
      (T[39] = t),
      (T[40] = eo),
      (T[41] = ka);
  else ka = T[41];
  let ue = ka,
    Fa;
  if (T[42] !== F || T[43] !== H || T[44] !== B)
    (Fa = function ke(Mi, Jd) {
      let Zd = B && Object.values(B).some(zd);
      if (Jd.trim() || Zd || Mi.allowEmptySubmitToCancel) H?.(Mi.value);
      else if (!Mi.ignoreEmptySubmit) F?.();
    }),
      (T[42] = F),
      (T[43] = H),
      (T[44] = B),
      (T[45] = Fa);
  else Fa = T[45];
  let ke = Fa;
  const Wi = !Io,
    Li = ze || jo;
  let Vn;
  if (T[46] !== jo || T[47] !== l || T[48] !== qe)
    (Vn = jo && qe && l.at(-1)?.type !== "input"),
      (T[46] = jo),
      (T[47] = l),
      (T[48] = qe),
      (T[49] = Vn);
  else Vn = T[49];
  const Ui = He || (y || jo ? "numeric" : !1);
  let Fn;
  if (T[50] !== B)
    (Fn = () => {
      if (B && Object.values(B).some(Gd)) {
        let ep = U(Object.values(B), qd);
        return (ro(!0), Ge(ep - 1), !0);
      }
      return !1;
    }),
      (T[50] = B),
      (T[51] = Fn);
  else Fn = T[51];
  let Pa;
  if (T[52] === R)
    (Pa = () => {
      ro(!1);
    }),
      (T[52] = Pa);
  else Pa = T[52];
  let Ea;
  if (
    T[53] !== a ||
    T[54] !== kt ||
    T[55] !== x ||
    T[56] !== ee ||
    T[57] !== Z ||
    T[58] !== k ||
    T[59] !== je ||
    T[60] !== G ||
    T[61] !== W ||
    T[62] !== Ee ||
    T[63] !== l ||
    T[64] !== t ||
    T[65] !== qe ||
    T[66] !== Wi ||
    T[67] !== Li ||
    T[68] !== Vn ||
    T[69] !== Ui ||
    T[70] !== Fn
  )
    (Ea = {
      pagesAsPicker: Wi,
      jumpsGoToNo: je,
      isDisabled: k,
      disablePrintableKeybindings: Li,
      declineValue: a,
      holdsUpAfterText: Vn,
      stopsAtLastRow: qe,
      hasInkFocus: kt,
      disableSelection: Ui,
      state: t,
      options: l,
      onUpFromFirstItem: Ee,
      holdsFirstRow: x,
      onDownFromLastItem: G,
      onInputModeToggle: W,
      inputValues: Z,
      imagesSelected: ee,
      onEnterImageSelection: Fn,
      onExitImageSelection: Pa,
    }),
      (T[53] = a),
      (T[54] = kt),
      (T[55] = x),
      (T[56] = ee),
      (T[57] = Z),
      (T[58] = k),
      (T[59] = je),
      (T[60] = G),
      (T[61] = W),
      (T[62] = Ee),
      (T[63] = l),
      (T[64] = t),
      (T[65] = qe),
      (T[66] = Wi),
      (T[67] = Li),
      (T[68] = Vn),
      (T[69] = Ui),
      (T[70] = Fn),
      (T[71] = Ea);
  else Ea = T[71];
  let { handleKeyDown: op } = Yn(Ea),
    Aa;
  if (T[72] !== A || T[73] !== l || T[74] !== t.focusOption || T[75] !== t.focusedValue)
    (Aa = { options: l, focusedValue: t.focusedValue, focusOption: t.focusOption, canPaste: A }),
      (T[72] = A),
      (T[73] = l),
      (T[74] = t.focusOption),
      (T[75] = t.focusedValue),
      (T[76] = Aa);
  else Aa = T[76];
  let tp = kSo(Aa);
  wC(So, !k);
  let Ni = Se(FQe) && y,
    Ma;
  if (T[77] !== Ni)
    (Ma = () => (Ni && So.current ? co(So.current).width - 2 : 0)), (T[77] = Ni), (T[78] = Ma);
  else Ma = T[78];
  let oo = Ko(Ma),
    Oe = k && Rt,
    Wa;
  if (T[79] !== He || T[80] !== k || T[81] !== l.length)
    (Wa = k ? null : [...(l.length > 1 ? As : []), ...(He === !0 ? [] : Ms)]),
      (T[79] = He),
      (T[80] = k),
      (T[81] = l.length),
      (T[82] = Wa);
  else Wa = T[82];
  Ql(Wa);
  let Pn = {
    container: () => ({
      flexDirection: "column",
      ref: So,
      ...(k
        ? {}
        : {
            tabIndex: 0,
            textEntry: ze || jo || void 0,
            onKeyDown: op,
            onPaste: tp,
            onFocus: () => Fi(!0),
            onBlur: () => Fi(!1),
          }),
    }),
  };
  const Bi = k || je;
  let La;
  if (
    T[83] !== l.length ||
    T[84] !== Pt ||
    T[85] !== t.scrollViewport ||
    T[86] !== t.visibleFromIndex ||
    T[87] !== t.visibleToIndex ||
    T[88] !== Bi
  )
    (La = {
      isDisabled: Bi,
      visibleFromIndex: t.visibleFromIndex,
      visibleToIndex: t.visibleToIndex,
      optionCount: l.length,
      scrollViewport: t.scrollViewport,
      shouldDropWheel: Pt,
    }),
      (T[83] = l.length),
      (T[84] = Pt),
      (T[85] = t.scrollViewport),
      (T[86] = t.visibleFromIndex),
      (T[87] = t.visibleToIndex),
      (T[88] = Bi),
      (T[89] = La);
  else La = T[89];
  let Hi = vSo(La),
    En;
  if (T[90] !== k || T[91] !== l.length || T[92] !== t || T[93] !== eo)
    (En = k
      ? void 0
      : (np, ip) => {
          t.scrollViewport(np * l.length), eo.pressed(ip);
        }),
      (T[90] = k),
      (T[91] = l.length),
      (T[92] = t),
      (T[93] = eo),
      (T[94] = En);
  else En = T[94];
  let Ua;
  if (T[95] !== t || T[96] !== En || T[97] !== Hi)
    (Ua = { state: t, wheel: Hi, onMorePress: En }),
      (T[95] = t),
      (T[96] = En),
      (T[97] = Hi),
      (T[98] = Ua);
  else Ua = T[98];
  let st = Ua,
    Na;
  if (
    T[99] !== C ||
    T[100] !== u ||
    T[101] !== l.length ||
    T[102] !== t.visibleFromIndex ||
    T[103] !== t.visibleToIndex
  )
    (Na =
      l.length === 0 && C
        ? e(wo, { children: C })
        : u !== void 0 && t.visibleToIndex - t.visibleFromIndex < l.length
          ? e(g, {
              paddingLeft: 3,
              height: 1,
              children: e(Nc, { count: l.length - t.visibleToIndex, unit: u }),
            })
          : null),
      (T[99] = C),
      (T[100] = u),
      (T[101] = l.length),
      (T[102] = t.visibleFromIndex),
      (T[103] = t.visibleToIndex),
      (T[104] = Na);
  else Na = T[104];
  let Ki = Na,
    Ba;
  if (T[105] !== Ki) (Ba = e(de, { children: Ki })), (T[105] = Ki), (T[106] = Ba);
  else Ba = T[106];
  let Co = Ba,
    me = t.moreRows === "none" && t.visibleToIndex < l.length,
    fe = t.moreRows === "none" && t.visibleFromIndex > 0;
  if (Be === "expanded") {
    let Oo;
    if (T[107] !== y || T[108] !== t.options)
      (Oo = y ? 0 : t.options.length.toString().length),
        (T[107] = y),
        (T[108] = t.options),
        (T[109] = Oo);
    else Oo = T[109];
    let At = Oo;
    let Do = t.moreRows !== "none" && t.visibleToIndex < l.length;
    const at = Pn.container();
    let Me;
    if (T[110] !== Co || T[111] !== Do)
      (Me = Do ? e(de, { children: e(n, { children: " " }) }) : Co),
        (T[110] = Co),
        (T[111] = Do),
        (T[112] = Me);
    else Me = T[112];
    let We;
    if (
      T[113] !== fe ||
      T[114] !== me ||
      T[115] !== A ||
      T[116] !== ue ||
      T[117] !== Do ||
      T[118] !== y ||
      T[119] !== P ||
      T[120] !== ee ||
      T[121] !== se ||
      T[122] !== we ||
      T[123] !== Z ||
      T[124] !== k ||
      T[125] !== Oe ||
      T[126] !== At ||
      T[127] !== F ||
      T[128] !== S ||
      T[129] !== X ||
      T[130] !== h ||
      T[131] !== B ||
      T[132] !== xe ||
      T[133] !== t.focusedValue ||
      T[134] !== t.value ||
      T[135] !== t.visibleFromIndex ||
      T[136] !== t.visibleOptions ||
      T[137] !== t.visibleToIndex ||
      T[138] !== ke
    ) {
      let Xe;
      if (
        T[140] !== fe ||
        T[141] !== me ||
        T[142] !== A ||
        T[143] !== ue ||
        T[144] !== Do ||
        T[145] !== y ||
        T[146] !== P ||
        T[147] !== ee ||
        T[148] !== se ||
        T[149] !== we ||
        T[150] !== Z ||
        T[151] !== k ||
        T[152] !== Oe ||
        T[153] !== At ||
        T[154] !== F ||
        T[155] !== S ||
        T[156] !== X ||
        T[157] !== h ||
        T[158] !== B ||
        T[159] !== xe ||
        T[160] !== t.focusedValue ||
        T[161] !== t.value ||
        T[162] !== t.visibleFromIndex ||
        T[163] !== t.visibleToIndex ||
        T[164] !== ke
      )
        (Xe = (ye, sp) => {
          let Ha = ye.index === t.visibleFromIndex;
          let ji = ye.index === t.visibleToIndex - 1;
          let ap = t.visibleFromIndex + sp + 1;
          let Ka = !k && t.focusedValue === ye.value;
          let ja = t.value === ye.value;
          if (ye.type === "input") {
            let lp = Z.get(ye.value) ?? (ye.initialValue || "");
            return e(
              tpt,
              {
                option: ye,
                onClick: ue(ye),
                hoverStyle: P,
                isFocused: Ka,
                isSelected: ja,
                shouldShowDownArrow: me && ji,
                shouldShowUpArrow: fe && Ha,
                maxIndexWidth: At,
                index: ap,
                hideIndex: y,
                extraChromeWidth: we,
                inputValue: lp,
                onInputChange: (rp) => {
                  Wo((dp) => {
                    let _a = new Map(dp);
                    return (_a.set(ye.value, rp), _a);
                  });
                },
                onSubmit: (pp) => ke(ye, pp),
                onExit: F,
                layout: "expanded",
                showLabel: se,
                onOpenEditor: X,
                resetCursorOnUpdate: ye.resetCursorOnUpdate,
                canPasteImage: A,
                onImagePaste: S,
                pastedContents: B,
                onRemoveImage: h,
                imagesSelected: ee,
                selectedImageIndex: xe,
                onImagesSelectedChange: ro,
                onSelectedImageIndexChange: Ge,
              },
              String(ye.value),
            );
          }
          return e(
            Ti,
            {
              idle: Oe && t.focusedValue === ye.value,
              isFocused: Ka,
              isSelected: ja,
              shouldShowDownArrow: me && ji,
              shouldShowUpArrow: fe && Ha,
              onClick: ue(ye),
              hoverStyle: P,
              label: ye.label,
              description: ye.description,
              dimDescription: ye.dimDescription !== !1,
              isOptionDisabled: ye.disabled === !0,
              endsInBlankLine: !(Do && ji),
            },
            String(ye.value),
          );
        }),
          (T[140] = fe),
          (T[141] = me),
          (T[142] = A),
          (T[143] = ue),
          (T[144] = Do),
          (T[145] = y),
          (T[146] = P),
          (T[147] = ee),
          (T[148] = se),
          (T[149] = we),
          (T[150] = Z),
          (T[151] = k),
          (T[152] = Oe),
          (T[153] = At),
          (T[154] = F),
          (T[155] = S),
          (T[156] = X),
          (T[157] = h),
          (T[158] = B),
          (T[159] = xe),
          (T[160] = t.focusedValue),
          (T[161] = t.value),
          (T[162] = t.visibleFromIndex),
          (T[163] = t.visibleToIndex),
          (T[164] = ke),
          (T[165] = Xe);
      else Xe = T[165];
      We = t.visibleOptions.map(Xe);
      (T[113] = fe),
        (T[114] = me),
        (T[115] = A),
        (T[116] = ue),
        (T[117] = Do),
        (T[118] = y),
        (T[119] = P),
        (T[120] = ee),
        (T[121] = se),
        (T[122] = we),
        (T[123] = Z),
        (T[124] = k),
        (T[125] = Oe),
        (T[126] = At),
        (T[127] = F),
        (T[128] = S),
        (T[129] = X),
        (T[130] = h),
        (T[131] = B),
        (T[132] = xe),
        (T[133] = t.focusedValue),
        (T[134] = t.value),
        (T[135] = t.visibleFromIndex),
        (T[136] = t.visibleOptions),
        (T[137] = t.visibleToIndex),
        (T[138] = ke),
        (T[139] = We);
    } else We = T[139];
    return e(ao, { container: at, rows: st, below: Me, children: We });
  }
  if (Be === "compact-vertical") {
    let Oo;
    if (T[166] !== y || T[167] !== t.options)
      (Oo = y ? 0 : t.options.length.toString().length),
        (T[166] = y),
        (T[167] = t.options),
        (T[168] = Oo);
    else Oo = T[168];
    let $o = Oo;
    const at = Pn.container();
    let Me;
    if (
      T[169] !== fe ||
      T[170] !== me ||
      T[171] !== A ||
      T[172] !== ue ||
      T[173] !== y ||
      T[174] !== P ||
      T[175] !== ee ||
      T[176] !== se ||
      T[177] !== we ||
      T[178] !== Z ||
      T[179] !== k ||
      T[180] !== Oe ||
      T[181] !== $o ||
      T[182] !== F ||
      T[183] !== S ||
      T[184] !== X ||
      T[185] !== h ||
      T[186] !== B ||
      T[187] !== xe ||
      T[188] !== t.focusedValue ||
      T[189] !== t.value ||
      T[190] !== t.visibleFromIndex ||
      T[191] !== t.visibleOptions ||
      T[192] !== t.visibleToIndex ||
      T[193] !== ke ||
      T[194] !== oo
    ) {
      let We;
      if (
        T[196] !== fe ||
        T[197] !== me ||
        T[198] !== A ||
        T[199] !== ue ||
        T[200] !== y ||
        T[201] !== P ||
        T[202] !== ee ||
        T[203] !== se ||
        T[204] !== we ||
        T[205] !== Z ||
        T[206] !== k ||
        T[207] !== Oe ||
        T[208] !== $o ||
        T[209] !== F ||
        T[210] !== S ||
        T[211] !== X ||
        T[212] !== h ||
        T[213] !== B ||
        T[214] !== xe ||
        T[215] !== t.focusedValue ||
        T[216] !== t.value ||
        T[217] !== t.visibleFromIndex ||
        T[218] !== t.visibleToIndex ||
        T[219] !== ke ||
        T[220] !== oo
      )
        (We = (he, cp) => {
          let $a = he.index === t.visibleFromIndex;
          let za = he.index === t.visibleToIndex - 1;
          let Ga = t.visibleFromIndex + cp + 1;
          let An = !k && t.focusedValue === he.value;
          let Mt = t.value === he.value;
          if (he.type === "input") {
            let up = Z.get(he.value) ?? (he.initialValue || "");
            return e(
              tpt,
              {
                option: he,
                onClick: ue(he),
                hoverStyle: P,
                isFocused: An,
                isSelected: Mt,
                shouldShowDownArrow: me && za,
                shouldShowUpArrow: fe && $a,
                maxIndexWidth: $o,
                index: Ga,
                hideIndex: y,
                extraChromeWidth: we,
                inputValue: up,
                onInputChange: (mp) => {
                  Wo((fp) => {
                    let qa = new Map(fp);
                    return (qa.set(he.value, mp), qa);
                  });
                },
                onSubmit: (hp) => ke(he, hp),
                onExit: F,
                layout: "compact",
                showLabel: se,
                onOpenEditor: X,
                resetCursorOnUpdate: he.resetCursorOnUpdate,
                canPasteImage: A,
                onImagePaste: S,
                pastedContents: B,
                onRemoveImage: h,
                imagesSelected: ee,
                selectedImageIndex: xe,
                onImagesSelectedChange: ro,
                onSelectedImageIndexChange: Ge,
              },
              String(he.value),
            );
          }
          let gp = he.label;
          let Mn = he.disabled === !0;
          return r(
            g,
            {
              flexDirection: "column",
              flexShrink: 0,
              children: [
                e(bBe, {
                  idle: Oe && t.focusedValue === he.value,
                  isFocused: An,
                  isSelected: Mt,
                  shouldShowDownArrow: me && za,
                  shouldShowUpArrow: fe && $a,
                  onClick: ue(he),
                  hoverStyle: P,
                  children: r(de, {
                    children: [
                      !y && e(n, { dimColor: !0, children: `${Ga}.`.padEnd($o + 1) }),
                      e(Go, {
                        label: gp,
                        hangAfter: oo - (Mt ? 2 : 0),
                        dimColor: Mn,
                        color: Mn ? void 0 : Mt ? "success" : An ? "suggestion" : void 0,
                      }),
                    ],
                  }),
                }),
                he.description &&
                  e(g, {
                    paddingLeft: y ? 4 : $o + 4,
                    children: e(n, {
                      dimColor: Mn || he.dimDescription !== !1,
                      color: Mn ? void 0 : Mt ? "success" : An ? "suggestion" : void 0,
                      children: e(Ro, { children: he.description }),
                    }),
                  }),
              ],
            },
            String(he.value),
          );
        }),
          (T[196] = fe),
          (T[197] = me),
          (T[198] = A),
          (T[199] = ue),
          (T[200] = y),
          (T[201] = P),
          (T[202] = ee),
          (T[203] = se),
          (T[204] = we),
          (T[205] = Z),
          (T[206] = k),
          (T[207] = Oe),
          (T[208] = $o),
          (T[209] = F),
          (T[210] = S),
          (T[211] = X),
          (T[212] = h),
          (T[213] = B),
          (T[214] = xe),
          (T[215] = t.focusedValue),
          (T[216] = t.value),
          (T[217] = t.visibleFromIndex),
          (T[218] = t.visibleToIndex),
          (T[219] = ke),
          (T[220] = oo),
          (T[221] = We);
      else We = T[221];
      Me = t.visibleOptions.map(We);
      (T[169] = fe),
        (T[170] = me),
        (T[171] = A),
        (T[172] = ue),
        (T[173] = y),
        (T[174] = P),
        (T[175] = ee),
        (T[176] = se),
        (T[177] = we),
        (T[178] = Z),
        (T[179] = k),
        (T[180] = Oe),
        (T[181] = $o),
        (T[182] = F),
        (T[183] = S),
        (T[184] = X),
        (T[185] = h),
        (T[186] = B),
        (T[187] = xe),
        (T[188] = t.focusedValue),
        (T[189] = t.value),
        (T[190] = t.visibleFromIndex),
        (T[191] = t.visibleOptions),
        (T[192] = t.visibleToIndex),
        (T[193] = ke),
        (T[194] = oo),
        (T[195] = Me);
    } else Me = T[195];
    return e(ao, { container: at, rows: st, below: Co, children: Me });
  }
  let Oo;
  if (T[222] !== ne || T[223] !== y)
    (Oo = y ? 0 : U(ne, gn).toString().length), (T[222] = ne), (T[223] = y), (T[224] = Oo);
  else Oo = T[224];
  let Qe = Oo,
    at;
  if (T[225] !== ne || T[226] !== N || T[227] !== y || T[228] !== d || T[229] !== K)
    (at = y && d === void 0 && !ne.some(Qd) && ne.some((bp) => bp.value === (K ?? N))),
      (T[225] = ne),
      (T[226] = N),
      (T[227] = y),
      (T[228] = d),
      (T[229] = K),
      (T[230] = at);
  else at = T[230];
  let ge = at;
  if (wn) {
    let no, zo;
    if (
      T[231] !== Lo ||
      T[232] !== ge ||
      T[233] !== ne ||
      T[234] !== y ||
      T[235] !== Qe ||
      T[236] !== t.value
    ) {
      no = ge ? Sle() : y ? 0 : Qe + 2;
      let Me;
      if (T[239] !== ge || T[240] !== ne || T[241] !== no || T[242] !== t.value) {
        let We;
        if (T[244] !== ge || T[245] !== no || T[246] !== t.value)
          (We = (_i) => {
            if (_i.type === "input") {
              return 0;
            }
            let vp = !ge && t.value === _i.value ? 2 : 0;
            return 2 + no + ie(i2(_i.label)) + vp;
          }),
            (T[244] = ge),
            (T[245] = no),
            (T[246] = t.value),
            (T[247] = We);
        else We = T[247];
        Me = Math.max(...ne.map(We));
        (T[239] = ge), (T[240] = ne), (T[241] = no), (T[242] = t.value), (T[243] = Me);
      } else Me = T[243];
      zo = Math.min(Me, Math.floor(Lo * Sps));
      (T[231] = Lo),
        (T[232] = ge),
        (T[233] = ne),
        (T[234] = y),
        (T[235] = Qe),
        (T[236] = t.value),
        (T[237] = no),
        (T[238] = zo);
    } else (no = T[237]), (zo = T[238]);
    let Me;
    if (
      T[248] !== fe ||
      T[249] !== me ||
      T[250] !== ge ||
      T[251] !== no ||
      T[252] !== k ||
      T[253] !== zo ||
      T[254] !== l ||
      T[255] !== t.focusedValue ||
      T[256] !== t.value ||
      T[257] !== t.visibleFromIndex ||
      T[258] !== t.visibleToIndex
    )
      (Me = (mo, xp) => {
        let yp = mo.index === t.visibleFromIndex;
        let Ip = mo.index === t.visibleToIndex - 1;
        let wp = t.visibleFromIndex + xp + 1;
        let Sp = !k && t.focusedValue === mo.value;
        let Qa = !ge && t.value === mo.value;
        let Cp = mo.disabled === !0;
        let Ya = Qa ? 2 : 0;
        let Wt = i2(mo.label);
        let Xa = mo.label;
        let Ja = zo - 2 - no - Ya;
        if (ie(Wt) > Ja) (Wt = Ot(Wt, Ja)), (Xa = Wt);
        return {
          option: mo,
          index: mo.marker ?? `${U(l.slice(0, wp), gn)}.`,
          label: Xa,
          labelWidth: 2 + no + ie(Wt) + Ya,
          isFocused: Sp,
          isSelected: Qa,
          isOptionDisabled: Cp,
          shouldShowDownArrow: me && Ip,
          shouldShowUpArrow: fe && yp,
        };
      }),
        (T[248] = fe),
        (T[249] = me),
        (T[250] = ge),
        (T[251] = no),
        (T[252] = k),
        (T[253] = zo),
        (T[254] = l),
        (T[255] = t.focusedValue),
        (T[256] = t.value),
        (T[257] = t.visibleFromIndex),
        (T[258] = t.visibleToIndex),
        (T[259] = Me);
    else Me = T[259];
    let Op = t.visibleOptions.map(Me);
    const We = Pn.container();
    let Xe;
    if (
      T[260] !== ge ||
      T[261] !== ue ||
      T[262] !== y ||
      T[263] !== P ||
      T[264] !== Oe ||
      T[265] !== Qe ||
      T[266] !== zo ||
      T[267] !== t.focusedValue ||
      T[268] !== t.value
    )
      (Xe = (Te) => {
        if (Te.option.type === "input") {
          return null;
        }
        let Rp = zo - Te.labelWidth;
        return e(
          ki,
          {
            idle: Oe && t.focusedValue === Te.option.value,
            isFocused: Te.isFocused,
            shouldShowDownArrow: Te.shouldShowDownArrow,
            shouldShowUpArrow: Te.shouldShowUpArrow,
            onClick: ue(Te.option),
            hoverStyle: P,
            isChecked: ge ? t.value === Te.option.value : void 0,
            index: y ? void 0 : Te.index.padEnd(Qe + 2),
            label: Te.label,
            labelColor: Te.option.labelColor,
            padding: Rp,
            description: Te.option.description,
            descriptionColor: Te.option.descriptionColor,
            dimDescription: Te.option.dimDescription !== !1,
            isSelected: Te.isSelected,
            isDisabled: Te.isOptionDisabled,
          },
          String(Te.option.value),
        );
      }),
        (T[260] = ge),
        (T[261] = ue),
        (T[262] = y),
        (T[263] = P),
        (T[264] = Oe),
        (T[265] = Qe),
        (T[266] = zo),
        (T[267] = t.focusedValue),
        (T[268] = t.value),
        (T[269] = Xe);
    else Xe = T[269];
    return e(ao, { container: We, rows: st, below: Co, children: Op.map(Xe) });
  }
  const $i = ao,
    Me = Pn.container();
  let We;
  if (
    T[270] !== fe ||
    T[271] !== me ||
    T[272] !== A ||
    T[273] !== ge ||
    T[274] !== ue ||
    T[275] !== y ||
    T[276] !== P ||
    T[277] !== ee ||
    T[278] !== se ||
    T[279] !== we ||
    T[280] !== Z ||
    T[281] !== k ||
    T[282] !== Oe ||
    T[283] !== Qe ||
    T[284] !== F ||
    T[285] !== S ||
    T[286] !== X ||
    T[287] !== h ||
    T[288] !== B ||
    T[289] !== xe ||
    T[290] !== t.focusedValue ||
    T[291] !== t.value ||
    T[292] !== t.visibleFromIndex ||
    T[293] !== t.visibleOptions ||
    T[294] !== t.visibleToIndex ||
    T[295] !== ke ||
    T[296] !== oo
  ) {
    let Xe;
    if (
      T[298] !== fe ||
      T[299] !== me ||
      T[300] !== A ||
      T[301] !== ge ||
      T[302] !== ue ||
      T[303] !== y ||
      T[304] !== P ||
      T[305] !== ee ||
      T[306] !== se ||
      T[307] !== we ||
      T[308] !== Z ||
      T[309] !== k ||
      T[310] !== Oe ||
      T[311] !== Qe ||
      T[312] !== F ||
      T[313] !== S ||
      T[314] !== X ||
      T[315] !== h ||
      T[316] !== B ||
      T[317] !== xe ||
      T[318] !== t.focusedValue ||
      T[319] !== t.value ||
      T[320] !== t.visibleFromIndex ||
      T[321] !== t.visibleToIndex ||
      T[322] !== ke ||
      T[323] !== oo
    )
      (Xe = (J, Za) => {
        if (J.type === "input") {
          let Dp = Z.get(J.value) ?? (J.initialValue || "");
          let Tp = J.index === t.visibleFromIndex;
          let kp = J.index === t.visibleToIndex - 1;
          let Vp = t.visibleFromIndex + Za + 1;
          let Fp = !k && t.focusedValue === J.value;
          let Pp = t.value === J.value;
          return e(
            tpt,
            {
              option: J,
              onClick: ue(J),
              hoverStyle: P,
              isFocused: Fp,
              isSelected: Pp,
              shouldShowDownArrow: me && kp,
              shouldShowUpArrow: fe && Tp,
              maxIndexWidth: Qe,
              index: Vp,
              hideIndex: y,
              extraChromeWidth: we,
              inputValue: Dp,
              onInputChange: (Ep) => {
                Wo((Ap) => {
                  let el = new Map(Ap);
                  return (el.set(J.value, Ep), el);
                });
              },
              onSubmit: (Mp) => ke(J, Mp),
              onExit: F,
              layout: "compact",
              showLabel: se,
              onOpenEditor: X,
              resetCursorOnUpdate: J.resetCursorOnUpdate,
              canPasteImage: A,
              onImagePaste: S,
              pastedContents: B,
              onRemoveImage: h,
              imagesSelected: ee,
              selectedImageIndex: xe,
              onImagesSelectedChange: ro,
              onSelectedImageIndexChange: Ge,
            },
            String(J.value),
          );
        }
        let Wp = J.label;
        let Lp = J.index === t.visibleFromIndex;
        let Up = J.index === t.visibleToIndex - 1;
        let Np = t.visibleFromIndex + Za + 1;
        let zi = !k && t.focusedValue === J.value;
        let Wn = !ge && t.value === J.value;
        let Lt = J.disabled === !0;
        return r(
          bBe,
          {
            idle: Oe && t.focusedValue === J.value,
            isFocused: zi,
            isSelected: Wn,
            shouldShowDownArrow: me && Up,
            shouldShowUpArrow: fe && Lp,
            onClick: ue(J),
            hoverStyle: P,
            children: [
              r(g, {
                flexDirection: "row",
                children: [
                  ge && e(Ct, { isChecked: t.value === J.value }),
                  !y &&
                    e(g, {
                      flexShrink: 0,
                      children: e(n, { dimColor: !0, children: `${Np}.`.padEnd(Qe + 2) }),
                    }),
                  e(Go, {
                    label: Wp,
                    description: se ? J.description : void 0,
                    dimDescription: Lt || J.dimDescription !== !1,
                    hangAfter: J.description && !se ? 0 : oo - (ge ? Sle() : 0) - (Wn ? 2 : 0),
                    dimColor: Lt,
                    color: Lt ? void 0 : Wn ? "success" : zi ? "suggestion" : void 0,
                  }),
                ],
              }),
              !se &&
                J.description &&
                e(g, {
                  flexShrink: 99,
                  marginLeft: 2,
                  children: e(n, {
                    wrap: "wrap-trim",
                    dimColor: Lt || J.dimDescription !== !1,
                    color: Lt ? void 0 : Wn ? "success" : zi ? "suggestion" : void 0,
                    children: e(Ro, { children: J.description }),
                  }),
                }),
            ],
          },
          String(J.value),
        );
      }),
        (T[298] = fe),
        (T[299] = me),
        (T[300] = A),
        (T[301] = ge),
        (T[302] = ue),
        (T[303] = y),
        (T[304] = P),
        (T[305] = ee),
        (T[306] = se),
        (T[307] = we),
        (T[308] = Z),
        (T[309] = k),
        (T[310] = Oe),
        (T[311] = Qe),
        (T[312] = F),
        (T[313] = S),
        (T[314] = X),
        (T[315] = h),
        (T[316] = B),
        (T[317] = xe),
        (T[318] = t.focusedValue),
        (T[319] = t.value),
        (T[320] = t.visibleFromIndex),
        (T[321] = t.visibleToIndex),
        (T[322] = ke),
        (T[323] = oo),
        (T[324] = Xe);
    else Xe = T[324];
    We = t.visibleOptions.map(Xe);
    (T[270] = fe),
      (T[271] = me),
      (T[272] = A),
      (T[273] = ge),
      (T[274] = ue),
      (T[275] = y),
      (T[276] = P),
      (T[277] = ee),
      (T[278] = se),
      (T[279] = we),
      (T[280] = Z),
      (T[281] = k),
      (T[282] = Oe),
      (T[283] = Qe),
      (T[284] = F),
      (T[285] = S),
      (T[286] = X),
      (T[287] = h),
      (T[288] = B),
      (T[289] = xe),
      (T[290] = t.focusedValue),
      (T[291] = t.value),
      (T[292] = t.visibleFromIndex),
      (T[293] = t.visibleOptions),
      (T[294] = t.visibleToIndex),
      (T[295] = ke),
      (T[296] = oo),
      (T[297] = We);
  } else We = T[297];
  let Xe;
  if (T[325] !== $i || T[326] !== Co || T[327] !== st || T[328] !== Me || T[329] !== We)
    (Xe = e($i, { container: Me, rows: st, below: Co, children: We })),
      (T[325] = $i),
      (T[326] = Co),
      (T[327] = st),
      (T[328] = Me),
      (T[329] = We),
      (T[330] = Xe);
  else Xe = T[330];
  return Xe;
}
function Ti(o) {
  let K = v(24),
    {
      idle: i,
      isFocused: s,
      isSelected: c,
      shouldShowDownArrow: a,
      shouldShowUpArrow: f,
      onClick: d,
      hoverStyle: b,
      label: p,
      description: u,
      dimDescription: C,
      isOptionDisabled: l,
      endsInBlankLine: z,
    } = o,
    N = l ? void 0 : c ? "success" : s ? "suggestion" : void 0,
    F;
  if (K[0] !== N || K[1] !== l || K[2] !== p)
    (F = e(n, { dimColor: l, color: N, wrap: "truncate-end", children: p })),
      (K[0] = N),
      (K[1] = l),
      (K[2] = p),
      (K[3] = F);
  else F = K[3];
  let H;
  if (
    K[4] !== b ||
    K[5] !== i ||
    K[6] !== s ||
    K[7] !== c ||
    K[8] !== d ||
    K[9] !== a ||
    K[10] !== f ||
    K[11] !== F
  )
    (H = e(bBe, {
      idle: i,
      isFocused: s,
      isSelected: c,
      shouldShowDownArrow: a,
      shouldShowUpArrow: f,
      onClick: d,
      hoverStyle: b,
      children: F,
    })),
      (K[4] = b),
      (K[5] = i),
      (K[6] = s),
      (K[7] = c),
      (K[8] = d),
      (K[9] = a),
      (K[10] = f),
      (K[11] = F),
      (K[12] = H);
  else H = K[12];
  let j;
  if (K[13] !== N || K[14] !== u || K[15] !== C || K[16] !== l)
    (j = u
      ?.split(`
`)
      .map((re, Q) =>
        e(
          g,
          {
            paddingLeft: 2,
            children: e(n, {
              dimColor: l || C,
              color: N,
              wrap: Q === 0 ? "truncate-middle" : "truncate-end",
              children: e(Ro, { children: re }),
            }),
          },
          Q,
        ),
      )),
      (K[13] = N),
      (K[14] = u),
      (K[15] = C),
      (K[16] = l),
      (K[17] = j);
  else j = K[17];
  let pe;
  if (K[18] !== z) (pe = z && e(n, { children: " " })), (K[18] = z), (K[19] = pe);
  else pe = K[19];
  let Y;
  if (K[20] !== H || K[21] !== j || K[22] !== pe)
    (Y = r(g, { flexDirection: "column", flexShrink: 0, children: [H, j, pe] })),
      (K[20] = H),
      (K[21] = j),
      (K[22] = pe),
      (K[23] = Y);
  else Y = K[23];
  return Y;
}
function Ct(o) {
  let c = v(2),
    { isChecked: i } = o;
  const s = i ? "success" : void 0;
  let a;
  if (c[0] !== s)
    (a = e(g, { flexShrink: 0, children: e(Sn, { slot: "leading", status: s }) })),
      (c[0] = s),
      (c[1] = a);
  else a = c[1];
  return a;
}
function gn(o) {
  return o.marker === void 0;
}
var Ia = 8,
  Sps = 0.6;
function Rxt(o, i) {
  let s = i === void 0 ? "compact" : i,
    { rows: c } = gs(Ke()),
    a = s === "expanded" ? 3 : s === "compact" ? 1 : 2,
    f = Math.max(1, Math.floor((c - Ia) / a));
  return Math.min(o, f);
}
function ao(o) {
  let f = v(7),
    { container: i, rows: s, below: c, children: a } = o,
    d;
  if (f[0] !== a || f[1] !== s)
    (d = e(ejn, { ...s, children: a })), (f[0] = a), (f[1] = s), (f[2] = d);
  else d = f[2];
  let b;
  if (f[3] !== c || f[4] !== i || f[5] !== d)
    (b = r(g, { ...i, children: [d, c] })), (f[3] = c), (f[4] = i), (f[5] = d), (f[6] = b);
  else b = f[6];
  return b;
}
function ki(o) {
  let w = v(51),
    {
      isFocused: i,
      idle: s,
      shouldShowDownArrow: c,
      shouldShowUpArrow: a,
      onClick: f,
      hoverStyle: d,
      isChecked: b,
      index: p,
      label: u,
      labelColor: C,
      padding: l,
      description: z,
      descriptionColor: N,
      dimDescription: K,
      isSelected: F,
      isDisabled: H,
    } = o,
    j = f !== void 0,
    [re, Q] = xxt(j),
    pe = npt(d),
    Y = j && re && pe === "inverse",
    P;
  if (w[0] !== i) (P = { line: 0, column: 0, active: i }), (w[0] = i), (w[1] = P);
  else P = w[1];
  let Ce = NM(P);
  const Ie = j && re && pe === "tint" ? Xb : void 0;
  let Ee;
  if (w[2] !== j || w[3] !== Q)
    (Ee = j ? () => Q(!0) : void 0), (w[2] = j), (w[3] = Q), (w[4] = Ee);
  else Ee = w[4];
  let x;
  if (w[5] !== j || w[6] !== Q) (x = j ? () => Q(!1) : void 0), (w[5] = j), (w[6] = Q), (w[7] = x);
  else x = w[7];
  let G;
  if (
    w[8] !== j ||
    w[9] !== pe ||
    w[10] !== re ||
    w[11] !== s ||
    w[12] !== Y ||
    w[13] !== i ||
    w[14] !== c ||
    w[15] !== a
  )
    (G = e(g, {
      flexShrink: 0,
      children: i
        ? e(n, { color: "suggestion", inverse: Y, children: Fe.pointer })
        : s
          ? e(n, { dimColor: !0, inverse: Y, children: Fe.pointer })
          : c
            ? e(n, { dimColor: !0, inverse: Y, children: Fe.arrowDown })
            : a
              ? e(n, { dimColor: !0, inverse: Y, children: Fe.arrowUp })
              : j && re && pe === "pointer"
                ? e(n, { dimColor: !0, children: Fe.pointer })
                : e(n, { inverse: Y, children: " " }),
    })),
      (w[8] = j),
      (w[9] = pe),
      (w[10] = re),
      (w[11] = s),
      (w[12] = Y),
      (w[13] = i),
      (w[14] = c),
      (w[15] = a),
      (w[16] = G);
  else G = w[16];
  let W;
  if (w[17] === R) (W = e(n, { children: " " })), (w[17] = W);
  else W = w[17];
  let X;
  if (w[18] !== b) (X = b !== void 0 && e(Ct, { isChecked: b })), (w[18] = b), (w[19] = X);
  else X = w[19];
  const A = H ? void 0 : F ? "success" : i ? "suggestion" : C;
  let S;
  if (w[20] !== p)
    (S = p !== void 0 && e(n, { dimColor: !0, children: p })), (w[20] = p), (w[21] = S);
  else S = w[21];
  let B;
  if (w[22] !== H || w[23] !== u || w[24] !== A || w[25] !== S)
    (B = r(n, { dimColor: H, color: A, children: [S, u] })),
      (w[22] = H),
      (w[23] = u),
      (w[24] = A),
      (w[25] = S),
      (w[26] = B);
  else B = w[26];
  let h;
  if (w[27] !== F)
    (h = F && r(n, { children: [" ", e(Sn, { status: "success" })] })), (w[27] = F), (w[28] = h);
  else h = w[28];
  let De;
  if (w[29] !== l) (De = l > 0 && e(n, { children: " ".repeat(l) })), (w[29] = l), (w[30] = De);
  else De = w[30];
  let M;
  if (w[31] !== B || w[32] !== h || w[33] !== De || w[34] !== X)
    (M = r(g, { flexDirection: "row", flexShrink: 0, children: [W, X, B, h, De] })),
      (w[31] = B),
      (w[32] = h),
      (w[33] = De),
      (w[34] = X),
      (w[35] = M);
  else M = w[35];
  const k = N === void 0 && (H || K),
    y = H ? N : F ? "success" : i ? "suggestion" : N,
    ze = z || " ";
  let Ne;
  if (w[36] !== ze) (Ne = e(Ro, { children: ze })), (w[36] = ze), (w[37] = Ne);
  else Ne = w[37];
  let ne;
  if (w[38] !== k || w[39] !== y || w[40] !== Ne)
    (ne = e(g, {
      flexGrow: 1,
      marginLeft: 2,
      children: e(n, { wrap: "wrap", dimColor: k, color: y, children: Ne }),
    })),
      (w[38] = k),
      (w[39] = y),
      (w[40] = Ne),
      (w[41] = ne);
  else ne = w[41];
  let lo;
  if (
    w[42] !== Ce ||
    w[43] !== f ||
    w[44] !== M ||
    w[45] !== ne ||
    w[46] !== Ie ||
    w[47] !== Ee ||
    w[48] !== x ||
    w[49] !== G
  )
    (lo = r(g, {
      ref: Ce,
      flexDirection: "row",
      flexShrink: 0,
      backgroundColor: Ie,
      onClick: f,
      onMouseEnter: Ee,
      onMouseLeave: x,
      children: [G, M, ne],
    })),
      (w[42] = Ce),
      (w[43] = f),
      (w[44] = M),
      (w[45] = ne),
      (w[46] = Ie),
      (w[47] = Ee),
      (w[48] = x),
      (w[49] = G),
      (w[50] = lo);
  else lo = w[50];
  return lo;
}
export { FQe, vun, Eun, bBe, tpt, ejn, Tun, Aun, kSo, vSo, Jr, yt, Sps, Rxt };
