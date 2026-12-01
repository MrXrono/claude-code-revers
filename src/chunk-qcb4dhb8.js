// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Yne } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, HM, bjn, g, n, Ci, kr } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { xK, hie, HQ } from "/$bunfs/root/chunk-91sf71kv.js";
import { Za } from "/$bunfs/root/chunk-wepv0qt2.js";
import { $d } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { gl } from "/$bunfs/root/chunk-mn7esqyv.js";
import { id } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { I1 } from "/$bunfs/root/chunk-zr9e8c4h.js";
import { Il, Yo } from "/$bunfs/root/chunk-80fdvzwc.js";
import { u8, gAe } from "/$bunfs/root/chunk-npdh2m4n.js";
import { wSo, Q1n } from "/$bunfs/root/chunk-40tj259x.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { AW } from "/$bunfs/root/chunk-789n3rpq.js";
V();
function Xe(nt) {
  return nt;
}
function Ze(Oe) {
  return Oe.slice(0, -(AW(Oe).length || 1));
}
function Ie(ne) {
  return /[^\n]$/.test(ne)
    ? ne +
        `
`
    : ne;
}
function tt() {
  return Il(1);
}
function te(p, a) {
  let o = v(26),
    [w, F] = _(0),
    m = kr(u8, w),
    y = gAe() && m,
    u = et(),
    h = Ci(),
    E;
  if (o[0] !== p) (E = () => p && xK()), (o[0] = p), (o[1] = E);
  else E = o[1];
  let [k, T] = _(E),
    [d, A] = _();
  if (d !== void 0 && !y) A(void 0), T(!0);
  let oe;
  if (o[2] !== d) (oe = { follows: d, isEscape: !1 }), (o[2] = d), (o[3] = oe);
  else oe = o[3];
  let f = O(oe),
    W = O(0),
    B;
  if (o[4] !== h) (B = () => id(h, W.current, bjn)), (o[4] = h), (o[5] = B);
  else B = o[5];
  let c = B,
    x;
  if (o[6] !== p || o[7] !== u)
    (x = function s(N) {
      if (u) {
        return;
      }
      if ((T(!0), A(void 0), (W.current = Date.now()), p)) hie(N(HQ()));
    }),
      (o[6] = p),
      (o[7] = u),
      (o[8] = x);
  else x = o[8];
  let s = x;
  I1();
  let D;
  if (o[9] !== d || o[10] !== y || o[11] !== k || o[12] !== c || o[13] !== s)
    (D = (C, t, P) => {
      let U = !t.ctrl && !t.meta && !t.super;
      let H = t.ctrl ? C === "n" : t.downArrow;
      let b = t.ctrl ? C === "p" : t.upArrow;
      let Y = C || P;
      f.current = { follows: d, isEscape: t.escape };
      let se = y && !c() && !t.shift && !t.meta;
      if ((A(se && H ? "down" : se && b ? "up" : void 0), (H || b) && !se)) s(Xe);
      else if (t.backspace) s(Ze);
      else if (t.return && k && d === void 0) s(Ie);
      else if (U && /^\P{Cc}/u.test(Y)) s((ot) => ot + Y);
    }),
      (o[9] = d),
      (o[10] = y),
      (o[11] = k),
      (o[12] = c),
      (o[13] = s),
      (o[14] = D);
  else D = o[14];
  Za(D);
  const re = k && !u;
  let xe;
  if (
    o[15] !== p ||
    o[16] !== a ||
    o[17] !== k ||
    o[18] !== u ||
    o[19] !== c ||
    o[20] !== s ||
    o[21] !== w ||
    o[22] !== re
  ) {
    let Ce;
    if (o[24] !== s)
      (Ce = (st) =>
        s(
          (rt) =>
            rt +
            st.replace(
              /\r\n?/g,
              `
`,
            ),
        )),
        (o[24] = s),
        (o[25] = Ce);
    else Ce = o[25];
    xe = {
      refusals: w,
      isHeld: re,
      takes(He) {
        if (u) {
          return !0;
        }
        let be = HM.currentEvent === null;
        let { follows: Re, isEscape: ve } = f.current;
        let Ee = He ? !a && (be || Re === "down") : be || (ve ? !c() : !k || Re !== void 0);
        if (!Ee) T(!0), F(w + (He || !ve ? 1 : 0));
        else if (p && HQ().trim().length === 1) hie("");
        return Ee;
      },
      noteText: Ce,
    };
    (o[15] = p),
      (o[16] = a),
      (o[17] = k),
      (o[18] = u),
      (o[19] = c),
      (o[20] = s),
      (o[21] = w),
      (o[22] = re),
      (o[23] = xe);
  } else xe = o[23];
  return xe;
}
function X2t(p) {
  let f = v(33),
    { folder: a, atStartup: w, onAnswer: F } = p,
    m = w === void 0 ? !1 : w;
  $d(tt, void 0, m);
  let { frame: y, isShort: u, isCutOff: h } = wSo(),
    o = gl() && h,
    { refusals: E, isHeld: k, takes: T, noteText: d } = te(m, o),
    A = `Esc to ${m ? "exit" : "cancel"}`,
    oe = m && xK() ? " (your text is kept)" : "",
    W;
  if (f[0] !== m || f[1] !== F)
    (W = (B) => {
      l("tengu_added_folder_trust_answered", { trusted: B, atStartup: m }), F(B);
    }),
      (f[0] = m),
      (f[1] = F),
      (f[2] = W);
  else W = f[2];
  let c = W,
    x;
  if (f[3] !== o || f[4] !== A)
    (x =
      o &&
      r(n, { color: "warning", children: [A, " \xB7 To add it, first make the window taller"] })),
      (f[3] = o),
      (f[4] = A),
      (f[5] = x);
  else x = f[5];
  let N;
  if (f[6] !== d) (N = (s) => d(s.text)), (f[6] = d), (f[7] = N);
  else N = f[7];
  const D = m ? "at startup" : "later",
    C = k ? `${A} \xB7 To add it, press \u2193 to Yes, then Enter${oe}` : void 0;
  let t, P;
  if (f[8] !== c)
    (t = () => {
      if (!Yo()) c(!0);
    }),
      (P = () => c(!1)),
      (f[8] = c),
      (f[9] = t),
      (f[10] = P);
  else (t = f[9]), (P = f[10]);
  let U;
  if (
    f[11] !== a.path ||
    f[12] !== a.repository ||
    f[13] !== u ||
    f[14] !== D ||
    f[15] !== C ||
    f[16] !== t ||
    f[17] !== P ||
    f[18] !== T
  )
    (U = e(Q1n, {
      adding: D,
      isShort: u,
      takes: T,
      hint: C,
      directory: a.path,
      trustRoot: a.repository,
      onConfirm: t,
      onCancel: P,
    })),
      (f[11] = a.path),
      (f[12] = a.repository),
      (f[13] = u),
      (f[14] = D),
      (f[15] = C),
      (f[16] = t),
      (f[17] = P),
      (f[18] = T),
      (f[19] = U);
  else U = f[19];
  let H;
  if (f[20] !== y || f[21] !== E || f[22] !== N || f[23] !== U)
    (H = e(
      g,
      {
        ref: y,
        flexDirection: "column",
        flexShrink: 0,
        tabIndex: 0,
        autoFocus: !0,
        onPaste: N,
        children: U,
      },
      E,
    )),
      (f[20] = y),
      (f[21] = E),
      (f[22] = N),
      (f[23] = U),
      (f[24] = H);
  else H = f[24];
  let b;
  if (f[25] !== a.path || f[26] !== o || f[27] !== h)
    (b = h && !o && r(n, { bold: !0, children: [" Adding: ", Yne(a.path)] })),
      (f[25] = a.path),
      (f[26] = o),
      (f[27] = h),
      (f[28] = b);
  else b = f[28];
  let Y;
  if (f[29] !== H || f[30] !== b || f[31] !== x)
    (Y = r(ee, { compact: !0, children: [x, H, b] })),
      (f[29] = H),
      (f[30] = b),
      (f[31] = x),
      (f[32] = Y);
  else Y = f[32];
  return Y;
}
export { X2t };
