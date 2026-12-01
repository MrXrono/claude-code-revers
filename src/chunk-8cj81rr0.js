// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Fd, Dk, va } from "/$bunfs/root/chunk-4ebzwvmn.js";
import { Ki } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { Jr, yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { qr } from "/$bunfs/root/chunk-npdh2m4n.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { P5, Jv } from "/$bunfs/root/chunk-80fdvzwc.js";
import { g1n, awi, cBe, zus, dwi, cwi, uwi } from "/$bunfs/root/chunk-k9e0wanc.js";
import { bP } from "/$bunfs/root/chunk-ceysz27r.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R, to } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function he() {}
function Rft(ae) {
  let t = v(53),
    { offer: o, entry: d, credentials: i, onDone: a } = ae,
    [c, A] = _(!1),
    P = O(!1),
    m = Fd(Ki),
    { refusedWithin: f, noteRefused: s } = va(),
    u = Dk(),
    L,
    W,
    h,
    E,
    D,
    S,
    p,
    x,
    y,
    H,
    K,
    j,
    B,
    N;
  if (
    t[0] !== c ||
    t[1] !== i ||
    t[2] !== d ||
    t[3] !== m ||
    t[4] !== s ||
    t[5] !== o ||
    t[6] !== a ||
    t[7] !== f ||
    t[8] !== u
  ) {
    D = to;
    rr: {
      let b = P5();
      let g = cBe(o);
      let k;
      if (t[23] !== o) (k = awi(o)), (t[23] = o), (t[24] = k);
      else k = t[24];
      let Y = k;
      let w;
      if (t[25] !== m || t[26] !== s || t[27] !== f)
        (w = function I() {
          if (m() || f(Ki)) {
            return (s(), !0);
          }
          return !1;
        }),
          (t[25] = m),
          (t[26] = s),
          (t[27] = f),
          (t[28] = w);
      else w = t[28];
      let I = w;
      let de;
      if (t[29] !== d || t[30] !== o || t[31] !== a || t[32] !== I)
        (de = function h() {
          if (P.current || I()) {
            return;
          }
          (P.current = !0), a(dwi(d, o));
        }),
          (t[29] = d),
          (t[30] = o),
          (t[31] = a),
          (t[32] = I),
          (t[33] = de);
      else de = t[33];
      h = de;
      N = function N() {
        if (P.current || I()) {
          return;
        }
        (P.current = !0),
          A(!0),
          uwi(d, i, o)
            .then(a)
            .catch(() => {
              a({
                outcome: "unavailable",
                text: Jv(o.origin === "wall" ? b.unconfirmedLine : b.unconfirmedAnytimeLine, g),
              });
            });
      };
      if (c) {
        const q = Jv(b.confirmTitle, g);
        let ce;
        if (t[34] === R)
          (ce = e(n, {
            dimColor: !0,
            children: "Resetting your limits\u2026 this usually takes a few seconds",
          })),
            (t[34] = ce);
        else ce = t[34];
        D = e(Je, { title: q, onCancel: he, exitOnCtrlCD: !0, hideInputGuide: !0, children: ce });
        break rr;
      }
      W = Je;
      K = Jv(b.confirmTitle, g);
      j = h;
      let q;
      if (t[35] !== Y) (q = Y === void 0 ? null : e(n, { children: Y })), (t[35] = Y), (t[36] = q);
      else q = t[36];
      B = r(ee, {
        compact: !0,
        children: [
          q,
          e(n, { children: Jv(b.confirmBody, g) }),
          e(n, { dimColor: !0, children: Jv(b.confirmDetail, g) }),
        ],
      });
      L = qr;
      E = I;
      S = u;
      p = Ki;
      x = !0;
      y = Jv(b.confirmYes, g);
      H = Jv(b.confirmNo, g);
    }
    (t[0] = c),
      (t[1] = i),
      (t[2] = d),
      (t[3] = m),
      (t[4] = s),
      (t[5] = o),
      (t[6] = a),
      (t[7] = f),
      (t[8] = u),
      (t[9] = L),
      (t[10] = W),
      (t[11] = h),
      (t[12] = E),
      (t[13] = D),
      (t[14] = S),
      (t[15] = p),
      (t[16] = x),
      (t[17] = y),
      (t[18] = H),
      (t[19] = K),
      (t[20] = j),
      (t[21] = B),
      (t[22] = N);
  } else
    (L = t[9]),
      (W = t[10]),
      (h = t[11]),
      (E = t[12]),
      (D = t[13]),
      (S = t[14]),
      (p = t[15]),
      (x = t[16]),
      (y = t[17]),
      (H = t[18]),
      (K = t[19]),
      (j = t[20]),
      (B = t[21]),
      (N = t[22]);
  if (D !== to) return D;
  let k;
  if (
    t[37] !== L ||
    t[38] !== h ||
    t[39] !== E ||
    t[40] !== S ||
    t[41] !== p ||
    t[42] !== x ||
    t[43] !== y ||
    t[44] !== H ||
    t[45] !== N
  )
    (k = e(L, {
      refuseInput: E,
      openedAt: S,
      windowMs: p,
      hideIndexes: x,
      confirmLabel: y,
      cancelLabel: H,
      onConfirm: N,
      onCancel: h,
    })),
      (t[37] = L),
      (t[38] = h),
      (t[39] = E),
      (t[40] = S),
      (t[41] = p),
      (t[42] = x),
      (t[43] = y),
      (t[44] = H),
      (t[45] = N),
      (t[46] = k);
  else k = t[46];
  let w;
  if (t[47] !== W || t[48] !== k || t[49] !== K || t[50] !== j || t[51] !== B)
    (w = r(W, { title: K, onCancel: j, children: [B, k] })),
      (t[47] = W),
      (t[48] = k),
      (t[49] = K),
      (t[50] = j),
      (t[51] = B),
      (t[52] = w);
  else w = t[52];
  return w;
}
V();
function Se(K) {
  return { label: g1n(K), value: K.kind };
}
function xe(j) {
  return { label: j.text, value: j.kind, disabled: !0 };
}
function mcn(ae) {
  let s = v(26),
    { offers: o, unusable: d, entry: i, credentials: a, onDone: c } = ae,
    [A, P] = _(null),
    { refuseInput: m, give: f } = bP(Ki);
  if (A !== null) {
    let u;
    if (s[0] !== A || s[1] !== a || s[2] !== i || s[3] !== c)
      (u = e(Rft, { offer: A, entry: i, credentials: a, onDone: c })),
        (s[0] = A),
        (s[1] = a),
        (s[2] = i),
        (s[3] = c),
        (s[4] = u);
    else u = s[4];
    return u;
  }
  let u;
  if (s[5] !== i || s[6] !== f || s[7] !== o || s[8] !== c)
    (u = function t() {
      f(() => c(cwi(i, o)));
    }),
      (s[5] = i),
      (s[6] = f),
      (s[7] = o),
      (s[8] = c),
      (s[9] = u);
  else u = s[9];
  let t = u,
    L;
  if (s[10] !== i || s[11] !== f || s[12] !== o)
    (L = function D(W) {
      let E = o.find((h) => h.kind === W);
      if (E !== void 0)
        f(() => {
          zus(i, E), P(E);
        });
    }),
      (s[10] = i),
      (s[11] = f),
      (s[12] = o),
      (s[13] = L);
  else L = s[13];
  let D = L,
    S;
  if (s[14] !== o || s[15] !== d)
    (S = [...o.map(Se), ...d.map(xe)]), (s[14] = o), (s[15] = d), (s[16] = S);
  else S = s[16];
  let p = S,
    x;
  if (s[17] === R) (x = P5()), (s[17] = x);
  else x = s[17];
  let y;
  if (s[18] !== D || s[19] !== t || s[20] !== p || s[21] !== m)
    (y = e(yt, {
      options: p,
      onChange: D,
      onCancel: t,
      refuseInput: m,
      selectedValue: Jr,
      hideIndexes: !0,
      visibleOptionCount: p.length,
    })),
      (s[18] = D),
      (s[19] = t),
      (s[20] = p),
      (s[21] = m),
      (s[22] = y);
  else y = s[22];
  let H;
  if (s[23] !== t || s[24] !== y)
    (H = e(Je, { title: x.chooseTitle, onCancel: t, children: y })),
      (s[23] = t),
      (s[24] = y),
      (s[25] = H);
  else H = s[25];
  return H;
}
export { Rft, mcn };
