// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, n, kr } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { sh } from "/$bunfs/root/chunk-tpf1mmqg.js";
import { aki } from "/$bunfs/root/chunk-4ebzwvmn.js";
import { Jr, yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var u8 = 500;
function gAe(I = u8) {
  let r = sh();
  return kr(I, r);
}
function me() {}
function qr(I) {
  let i = v(39),
    {
      onConfirm: r,
      onCancel: o,
      confirmLabel: Y,
      cancelLabel: j,
      risky: q,
      cancelFirst: z,
      onUpFromFirstItem: y,
      holdsFirstRow: L,
      focus: B,
      hideIndexes: H,
      disablePrintableKeybindings: J,
      refuseInput: m,
      openedAt: M,
      windowMs: de,
      armAfterMs: T,
      declineTakesClick: g,
    } = I,
    a = Y === void 0 ? "Yes" : Y,
    c = j === void 0 ? "No" : j,
    l = q === void 0 ? !1 : q,
    x = z === void 0 ? !1 : z,
    fe = B === void 0 ? (l ? "cancel" : "confirm") : B,
    N = H === void 0 ? l : H,
    P = J === void 0 ? l : J,
    [E] = _(fe),
    t = gAe(T ?? null) || T === void 0;
  if (et()) {
    const s = de ?? T;
    let f;
    if (
      i[0] !== c ||
      i[1] !== a ||
      i[2] !== o ||
      i[3] !== r ||
      i[4] !== M ||
      i[5] !== m ||
      i[6] !== s
    )
      (f = e(aki, {
        confirmLabel: a,
        cancelLabel: c,
        onConfirm: r,
        onCancel: o,
        refuseInput: m,
        openedAt: M,
        windowMs: s,
      })),
        (i[0] = c),
        (i[1] = a),
        (i[2] = o),
        (i[3] = r),
        (i[4] = M),
        (i[5] = m),
        (i[6] = s),
        (i[7] = f);
    else f = i[7];
    return f;
  }
  let s;
  if (i[8] !== a || i[9] !== t)
    (s = t ? a : e(n, { dimColor: !0, children: a })), (i[8] = a), (i[9] = t), (i[10] = s);
  else s = i[10];
  let f;
  if (i[11] !== s) (f = { label: s, value: "confirm" }), (i[11] = s), (i[12] = f);
  else f = i[12];
  let u = f,
    b;
  if (i[13] !== c || i[14] !== t)
    (b = t ? c : e(n, { dimColor: !0, children: c })), (i[13] = c), (i[14] = t), (i[15] = b);
  else b = i[15];
  let O;
  if (i[16] !== b) (O = { label: b, value: "cancel" }), (i[16] = b), (i[17] = O);
  else O = i[17];
  let p = O,
    F;
  if (i[18] !== p || i[19] !== x || i[20] !== u)
    (F = x ? [p, u] : [u, p]), (i[18] = p), (i[19] = x), (i[20] = u), (i[21] = F);
  else F = i[21];
  const S = !t,
    K = l ? me : void 0;
  let C;
  if (i[22] !== o || i[23] !== r)
    (C = (ue) => (ue === "confirm" ? r() : o())), (i[22] = o), (i[23] = r), (i[24] = C);
  else C = i[24];
  let Q;
  if (
    i[25] !== g ||
    i[26] !== P ||
    i[27] !== N ||
    i[28] !== L ||
    i[29] !== o ||
    i[30] !== y ||
    i[31] !== m ||
    i[32] !== l ||
    i[33] !== E ||
    i[34] !== F ||
    i[35] !== S ||
    i[36] !== K ||
    i[37] !== C
  )
    (Q = e(yt, {
      options: F,
      onUpFromFirstItem: y,
      holdsFirstRow: L,
      selectedValue: Jr,
      hideIndexes: N,
      disablePrintableKeybindings: P,
      declineValue: "cancel",
      declineTakesClick: g,
      jumpsGoToNo: l,
      isDisabled: S,
      onDownFromLastItem: K,
      refuseInput: m,
      defaultFocusValue: E,
      onChange: C,
      onCancel: o,
    })),
      (i[25] = g),
      (i[26] = P),
      (i[27] = N),
      (i[28] = L),
      (i[29] = o),
      (i[30] = y),
      (i[31] = m),
      (i[32] = l),
      (i[33] = E),
      (i[34] = F),
      (i[35] = S),
      (i[36] = K),
      (i[37] = C),
      (i[38] = Q);
  else Q = i[38];
  return Q;
}
export { u8, gAe, qr };
