// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { gs, UE } from "/$bunfs/root/chunk-mn7esqyv.js";
import { et, HM, o5, g } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { ry } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { Za } from "/$bunfs/root/chunk-wepv0qt2.js";
import { Jr, yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { Z6 } from "/$bunfs/root/chunk-kn41hkgd.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function $e(Ze) {
  return Ze + 1;
}
function ze(eo) {
  return eo + 1;
}
var ne = 4;
function qft() {
  let S = HM.currentEvent;
  return S instanceof o5 && S.soloKeypress === !1;
}
function _xt(S) {
  let o = v(54),
    {
      onLabel: K,
      offLabel: q,
      startsOn: i,
      saved: u,
      preselection: H,
      takesKeys: Ge,
      isSaving: he,
      isInSettings: Oe,
      movesToOffOnText: Se,
      onChoose: j,
      onCancel: X,
      onFocus: r,
    } = S,
    a = he === void 0 ? !1 : he,
    Je = Oe === void 0 ? !1 : Oe,
    E = Se === void 0 ? !1 : Se,
    s = et(),
    Qe = UE(),
    n = Je && !s ? Qe : null,
    ve;
  if (o[0] === R) (ve = { rows: 0, columns: 0 }), (o[0] = ve);
  else ve = o[0];
  let { rows: z } = gs(ve),
    G = O(null),
    Ee;
  if (o[1] !== n?.handle || o[2] !== z)
    (Ee = function m() {
      let p = n?.handle;
      if (!p) {
        return !0;
      }
      let We = p.getDomElement();
      let N = 0;
      for (let T = G.current ?? void 0; T && T !== We; T = T.parentNode)
        N = N + (T.yogaNode?.getComputedTop() ?? 0);
      let ge = G.current?.yogaNode?.getComputedHeight() ?? 0;
      let Ne = Math.min(p.getViewportHeight(), z + ne);
      let we = Math.min(p.getScrollTop(), Math.max(0, p.getFreshScrollHeight() - Ne));
      return ge > 0 && N >= we && N + ge <= we + Ne;
    }),
      (o[1] = n?.handle),
      (o[2] = z),
      (o[3] = Ee);
  else Ee = o[3];
  let m = Ee,
    { refuseInput: t } = Z6(m),
    _e;
  if (o[4] !== t)
    (_e = (Eo, go, ye) => /\r\n?\r/.test(ye) && t(!0, !0) && /^(\r\n?)+$/.test(ye)),
      (o[4] = t),
      (o[5] = _e);
  else _e = o[5];
  const J = !s;
  let Ce;
  if (o[6] !== J) (Ce = { isActive: J }), (o[6] = J), (o[7] = Ce);
  else Ce = o[7];
  Za(_e, Ce);
  let [Q, be] = _(0),
    c = i ? "CONSENT_STATE_OPTED_IN" : "CONSENT_STATE_OPTED_OUT",
    w;
  if (o[8] !== a || o[9] !== s || o[10] !== E || o[11] !== r)
    (w = () => {
      if (E && !a && !s) r?.("CONSENT_STATE_OPTED_OUT"), be($e);
    }),
      (o[8] = a),
      (o[9] = s),
      (o[10] = E),
      (o[11] = r),
      (o[12] = w);
  else w = o[12];
  let y;
  if (o[13] !== K) (y = { label: K, value: "CONSENT_STATE_OPTED_IN" }), (o[13] = K), (o[14] = y);
  else y = o[14];
  let C;
  if (o[15] !== q) (C = { label: q, value: "CONSENT_STATE_OPTED_OUT" }), (o[15] = q), (o[16] = C);
  else C = o[16];
  let b;
  if (o[17] !== y || o[18] !== C) (b = [y, C]), (o[17] = y), (o[18] = C), (o[19] = b);
  else b = o[19];
  const W = u ?? Jr,
    Y = E ? "CONSENT_STATE_OPTED_OUT" : void 0,
    Z = !Ge,
    ee = u === void 0;
  let D, I;
  if (o[20] !== n?.handle)
    (D = () => n?.handle?.scrollBy(-1)),
      (I = () => n?.handle?.scrollBy(1)),
      (o[20] = n?.handle),
      (o[21] = D),
      (o[22] = I);
  else (D = o[21]), (I = o[22]);
  let P;
  if (o[23] !== s || o[24] !== j || o[25] !== H || o[26] !== t || o[27] !== u || o[28] !== i)
    (P = (Re) => {
      let oe = Re === "CONSENT_STATE_OPTED_IN";
      let Ye = oe && !s && qft();
      if (t(oe, Ye, !oe && i && u === "CONSENT_STATE_OPTED_IN" ? ry : void 0)) {
        return !1;
      }
      j(Re, s ? "CONSENT_PRESELECTION_NONE" : H);
    }),
      (o[23] = s),
      (o[24] = j),
      (o[25] = H),
      (o[26] = t),
      (o[27] = u),
      (o[28] = i),
      (o[29] = P);
  else P = o[29];
  let x;
  if (
    o[30] !== a ||
    o[31] !== m ||
    o[32] !== r ||
    o[33] !== n?.handle ||
    o[34] !== c ||
    o[35] !== i
  )
    (x = (De) => {
      let Ie = !m();
      if (De !== c && (Ie || a)) {
        if ((be(ze), Ie)) n?.handle?.scrollBy(i ? 1 : -1);
        return;
      }
      r?.(De);
    }),
      (o[30] = a),
      (o[31] = m),
      (o[32] = r),
      (o[33] = n?.handle),
      (o[34] = c),
      (o[35] = i),
      (o[36] = x);
  else x = o[36];
  let U;
  if (
    o[37] !== Q ||
    o[38] !== X ||
    o[39] !== t ||
    o[40] !== c ||
    o[41] !== b ||
    o[42] !== W ||
    o[43] !== Y ||
    o[44] !== Z ||
    o[45] !== ee ||
    o[46] !== D ||
    o[47] !== I ||
    o[48] !== P ||
    o[49] !== x
  )
    (U = e(
      yt,
      {
        options: b,
        defaultFocusValue: c,
        selectedValue: W,
        hideIndexes: !0,
        disablePrintableKeybindings: !0,
        declineValue: Y,
        disableSelection: Z,
        refuseInput: t,
        refuseStrayText: !0,
        repeatsOptionsOnRefusal: ee,
        onUpFromFirstItem: D,
        onDownFromLastItem: I,
        onChange: P,
        onCancel: X,
        onFocus: x,
      },
      Q,
    )),
      (o[37] = Q),
      (o[38] = X),
      (o[39] = t),
      (o[40] = c),
      (o[41] = b),
      (o[42] = W),
      (o[43] = Y),
      (o[44] = Z),
      (o[45] = ee),
      (o[46] = D),
      (o[47] = I),
      (o[48] = P),
      (o[49] = x),
      (o[50] = U);
  else U = o[50];
  let Pe;
  if (o[51] !== U || o[52] !== w)
    (Pe = e(g, { ref: G, flexDirection: "column", flexShrink: 0, onPaste: w, children: U })),
      (o[51] = U),
      (o[52] = w),
      (o[53] = Pe);
  else Pe = o[53];
  return Pe;
}
export { qft, _xt };
