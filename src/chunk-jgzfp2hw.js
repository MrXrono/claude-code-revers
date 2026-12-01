// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Nr } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ve, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { eo, et, g, n, xO } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { ga } from "/$bunfs/root/chunk-8824gtc5.js";
import { Xus, nlr, uAe, fAe } from "/$bunfs/root/chunk-d0805hs0.js";
import { n5 } from "/$bunfs/root/chunk-ena3eadq.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { D, Or, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { nC, w6 } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
V();
var u = 3,
  n2 = 9,
  h_o = 60,
  y = { pose: "default", offset: 0 };
function A() {
  return [
    { pose: "default", offset: 1, poof: "dot" },
    { pose: "default", offset: 1, poof: "wave" },
  ];
}
function o(t, a, { offset: s = 0, x: l, poof: f, shadow: d } = {}) {
  return Array.from({ length: a }, () => ({ pose: t, offset: s, x: l, poof: f, shadow: d }));
}
function I(t, a) {
  return t.flatMap((s) => o({ facing: s }, 1, { shadow: a }));
}
function m(t, a = "down", s = "both") {
  return { eyes: t, arms: a, feet: s };
}
var xe = [
    ...A(),
    ...o("arms-up", 3),
    ...o("default", 1),
    ...A(),
    ...o("arms-up", 3),
    ...o("default", 1),
  ],
  Oe = [...o("look-right", 5), ...o("look-left", 5), ...o("default", 1)],
  le = [...o("default", 12), ...o("look-right", 5), ...o("look-left", 5)],
  Me = [...xe, ...o("default", 3, { offset: 1 })],
  ve = [
    ...o("look-left", 2),
    ...o("look-right", 2),
    ...o("look-left", 2),
    ...o("arms-up", 3),
    ...o("default", 1),
  ],
  Ie = [
    ...o("default", 1, { offset: 1, x: -n2 }),
    ...o("arms-up", 2, { x: -6 }),
    ...o("default", 1, { x: -6 }),
    ...o("default", 1, { offset: 1, x: -6 }),
    ...o("arms-up", 2, { x: -3 }),
    ...o("default", 1, { x: -3 }),
    ...o("default", 1, { offset: 1, x: -3 }),
    ...o("arms-up", 2),
    ...A(),
    ...o("default", 1),
  ],
  B = [...o(m("closed"), 1), y],
  Ae = [
    ...o("default", 1, { offset: u }),
    ...o("default", 3, { offset: 2 }),
    ...o("look-right", 3, { offset: 2 }),
    ...o("look-left", 3, { offset: 2 }),
    ...o("default", 2, { offset: 2 }),
    ...o("default", 1, { offset: 1 }),
    ...o("arms-up", 4),
    ...o("default", 2),
    ...B,
  ],
  De = [
    ...o("arms-up", 1, { offset: -u }),
    ...o("arms-up", 2, { offset: -2 }),
    ...o("arms-up", 2, { offset: -1 }),
    ...o("arms-up", 1),
    ...A(),
    ...o("default", 3),
    ...B,
  ],
  Te = [
    ...o("look-right", 1, { x: -n2 }),
    ...[-6, -5, -4, -3, -2, -1].flatMap((t) =>
      o(m("right", "down", t % 2 === 0 ? "left" : "right"), 2, { x: t }),
    ),
    ...o("look-right", 2),
    ...o("default", 2),
    ...B,
  ],
  Ke = [
    ...o("look-right", 1, { x: -n2 }),
    ...o("look-right", 5, { x: -6 }),
    ...o("look-right", 3, { x: -n2 }),
    ...o("look-right", 4, { x: -5 }),
    ...o("arms-up", 2, { x: -3 }),
    ...o("arms-up", 2),
    ...A(),
    y,
  ],
  Ue = [...o(m("wink"), 5), y],
  Be = [
    ...o(m("closed"), 1, { offset: 1, poof: "dot" }),
    ...o(m("closed"), 2, { offset: 1, poof: "wave" }),
    ...o("look-left", 4),
    ...o("default", 2),
    ...B,
  ],
  Ye = [
    ...o(m("open", "down", "left"), 2),
    ...o(m("open", "down", "right"), 2),
    ...o(m("open", "down", "left"), 2),
    ...o(m("open", "down", "right"), 2),
    ...o(m("open", "down", "left"), 1),
    ...o(m("open", "down", "right"), 1),
    ...o("arms-up", 3),
    y,
  ],
  je = [
    ...o(m("closed", "up"), 4),
    ...o(m("closed"), 2, { offset: 1, poof: "wave" }),
    ...o(m("closed"), 2),
    ...o("default", 2),
    ...B,
  ],
  ze = [
    ...I(["right-12", "right-30", "right-55", "right-75", "edge"]),
    ...I(["back-105", "back-125", "back-150", "back", "back"]),
    ...I(["back-150", "back-125", "back-105", "edge"]),
    ...I(["left-75", "left-55", "left-30", "left-12"]),
    y,
  ],
  We = [
    ...o("default", 2, { offset: 1 }),
    ...o("arms-up", 1, { shadow: "wide" }),
    ...I(["right-55", "edge", "back-125", "back"], "narrow"),
    ...I(["back-125", "edge", "left-55"], "narrow"),
    ...o("arms-up", 1, { shadow: "wide" }),
    ...A(),
    y,
  ],
  C = {
    jump: xe,
    look: Oe,
    celebrate: Me,
    skip: Ie,
    spin: ve,
    peekaboo: Ae,
    drop: De,
    waddle: Te,
    peek: Ke,
    wink: Ue,
    boop: Be,
    tap: Ye,
    sneeze: je,
    turn: ze,
    "coin-hop": We,
  },
  fe = [
    "skip",
    "jump",
    "look",
    "spin",
    "peekaboo",
    "drop",
    "waddle",
    "peek",
    "wink",
    "boop",
    "tap",
    "sneeze",
    "turn",
    "coin-hop",
  ],
  ce = fe.filter((t) => (C[t][0]?.x ?? 0) === 0);
function X(t, a) {
  if (a) return t;
  return t.filter((s) => {
    let l = C[s],
      f = l[0];
    if (f === void 0 || nlr(f.pose)) return !1;
    return (
      !l.some((d) => nlr(d.pose)) &&
      (Xus(f.pose).eyes !== "open" || f.offset !== 0 || (f.x ?? 0) !== 0)
    );
  });
}
function ie(t, a) {
  let s = C[t],
    l = s[0];
  if (!a || l === void 0) return s;
  let d = (l.x ?? 0) !== 0 || Math.abs(l.offset) >= u ? l : y,
    E = Math.max(1, Math.round(a / h_o));
  return [...Array.from({ length: E }, () => d), ...s];
}
function tlr() {
  let t = Nr.CLAUDE_CODE_FORCE_FIRST_LAUNCH;
  if (t === void 0) return;
  if (w6(t)) return { pretendLastSeen: t };
  return Le(t) ? { pretendLastSeen: void 0 } : void 0;
}
function Oqe(
  t,
  a = {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://code.claude.com/docs/en/overview",
    VERSION: "2.1.333",
    FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
    BUILD_TIME: "2026-11-30T17:08:29Z",
    GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
    HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
    DD_SOURCEMAP_GROUP: "default",
  }.VERSION,
) {
  if (!w6(a)) return !1;
  if (!w6(t)) return !0;
  try {
    return nC(a, t);
  } catch {
    return !0;
  }
}
function mo(p) {
  return Oqe(p.lastClawdEntranceVersion)
    ? {
        ...p,
        lastClawdEntranceVersion: {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.VERSION,
      }
    : p;
}
var G = { dot: "\xB7", wave: "~" },
  H = { wide: { glyphs: "\u2581\u2581\u2581", left: 3 }, narrow: { glyphs: "\u2581", left: 4 } },
  ke = (t) => t + 1;
function cAe(t) {
  let a = v(28),
    s;
  if (a[0] !== t) (s = t === void 0 ? {} : t), (a[0] = t), (a[1] = s);
  else s = a[1];
  let {
      autoplay: l,
      sequence: f,
      delayMs: d,
      onComplete: E,
      reserveCrouchRow: p,
      color: re,
      rest: c,
    } = s,
    ae = l === void 0 ? !1 : l,
    ge = p === void 0 ? !1 : p,
    {
      pose: w,
      bounceOffset: q,
      x: z,
      poof: h,
      shadow: N,
      isPlaying: P,
      onClick: W,
    } = Ce(ae, f, d, E),
    k = ge ? u + 1 : u,
    F = P ? void 0 : c;
  const J = n2 + (c?.heldWidth ?? 0),
    T = q > 1 ? q + k - u : q,
    Z = F?.pose ?? w,
    Q = F?.paint;
  let K;
  if (a[2] !== re || a[3] !== Z || a[4] !== Q)
    (K = e(fAe, { pose: Z, color: re, paint: Q })), (a[2] = re), (a[3] = Z), (a[4] = Q), (a[5] = K);
  else K = a[5];
  let R;
  if (a[6] !== T || a[7] !== K || a[8] !== z)
    (R = e(g, { marginTop: T, marginLeft: z, flexShrink: 0, children: K })),
      (a[6] = T),
      (a[7] = K),
      (a[8] = z),
      (a[9] = R);
  else R = a[9];
  let x;
  if (a[10] !== q || a[11] !== h)
    (x =
      h && q > 0
        ? r(de, {
            children: [
              e(g, {
                position: "absolute",
                top: u - 1,
                left: 0,
                children: e(n, { color: "inactive", children: G[h] }),
              }),
              e(g, {
                position: "absolute",
                top: u - 1,
                right: 0,
                children: e(n, { color: "inactive", children: G[h] }),
              }),
            ],
          })
        : null),
      (a[10] = q),
      (a[11] = h),
      (a[12] = x);
  else x = a[12];
  let U;
  if (a[13] !== N)
    (U = N
      ? e(g, {
          position: "absolute",
          top: u - 1,
          left: H[N].left,
          children: e(n, { color: "inactive", children: H[N].glyphs }),
        })
      : null),
      (a[13] = N),
      (a[14] = U);
  else U = a[14];
  let i;
  if (a[15] !== k || a[16] !== x || a[17] !== U || a[18] !== R)
    (i = r(g, {
      height: k,
      width: n2,
      flexDirection: "column",
      flexShrink: 0,
      overflow: "hidden",
      children: [R, x, U],
    })),
      (a[15] = k),
      (a[16] = x),
      (a[17] = U),
      (a[18] = R),
      (a[19] = i);
  else i = a[19];
  let M;
  if (a[20] !== F)
    (M = F ? e(g, { flexShrink: 0, children: F.held }) : null), (a[20] = F), (a[21] = M);
  else M = a[21];
  let se;
  if (a[22] !== k || a[23] !== W || a[24] !== i || a[25] !== M || a[26] !== J)
    (se = e(xO, {
      children: r(g, {
        height: k,
        width: J,
        flexShrink: 0,
        noSelect: !0,
        onClick: W,
        children: [i, M],
      }),
    })),
      (a[22] = k),
      (a[23] = W),
      (a[24] = i),
      (a[25] = M),
      (a[26] = J),
      (a[27] = se);
  else se = a[27];
  return se;
}
function Ce(t, a, s, l) {
  let d = v(45),
    f = et(),
    E;
  if (d[0] !== f) (E = () => n5(xt().prefersReducedMotion) || f), (d[0] = f), (d[1] = E);
  else E = d[1];
  let [p] = _(E),
    re = (t || a !== void 0) && !p,
    [c, ae] = _(re ? 0 : -1),
    ge;
  if (d[2] !== t || d[3] !== s || d[4] !== a)
    (ge = () => (a ? ie(a, s) : t ? le : C.jump)), (d[2] = t), (d[3] = s), (d[4] = a), (d[5] = ge);
  else ge = d[5];
  let [w, q] = _(ge),
    z;
  if (d[6] !== l) (z = () => l?.()), (d[6] = l), (d[7] = z);
  else z = d[7];
  let h = Or(z),
    N = O(!a),
    P = eo(),
    W;
  if (d[8] !== h || d[9] !== p)
    (W = () => {
      if (p) h();
    }),
      (d[8] = h),
      (d[9] = p),
      (d[10] = W);
  else W = d[10];
  let k;
  if (d[11] !== p) (k = [p]), (d[11] = p), (d[12] = k);
  else k = d[12];
  D(W, k);
  let F;
  if (d[13] !== t || d[14] !== c || d[15] !== p)
    (F = () => {
      if (t || p || c !== -1 || !N.current) {
        return;
      }
      let J = X(ce, uAe());
      q(C[J[Math.floor(Math.random() * J.length)]]), ae(0);
    }),
      (d[13] = t),
      (d[14] = c),
      (d[15] = p),
      (d[16] = F);
  else F = d[16];
  let T = F,
    Z;
  if (d[17] !== t || d[18] !== P || d[19] !== h || d[20] !== c || d[21] !== w || d[22] !== a)
    (Z = () => {
      if (c === -1) {
        return;
      }
      if (c >= w.length) {
        (N.current = !0), h(), ae(t && !a ? 0 : -1);
        return;
      }
      return P.setTimeout(() => ae(ke), h_o);
    }),
      (d[17] = t),
      (d[18] = P),
      (d[19] = h),
      (d[20] = c),
      (d[21] = w),
      (d[22] = a),
      (d[23] = Z);
  else Z = d[23];
  let Q;
  if (d[24] !== t || d[25] !== P || d[26] !== c || d[27] !== w || d[28] !== a)
    (Q = [c, w, t, a, P]),
      (d[24] = t),
      (d[25] = P),
      (d[26] = c),
      (d[27] = w),
      (d[28] = a),
      (d[29] = Q);
  else Q = d[29];
  D(Z, Q);
  let K;
  if (d[30] !== a) (K = a ? C[a].at(-1) : y), (d[30] = a), (d[31] = K);
  else K = d[31];
  let R = K,
    x = c >= 0 && c < w.length,
    U;
  if (d[32] !== c || d[33] !== x || d[34] !== R || d[35] !== w)
    (U = x ? L(w, c) : R), (d[32] = c), (d[33] = x), (d[34] = R), (d[35] = w), (d[36] = U);
  else U = d[36];
  let i = U;
  const M = i.x ?? 0;
  let se;
  if (
    d[37] !== i.offset ||
    d[38] !== i.poof ||
    d[39] !== i.pose ||
    d[40] !== i.shadow ||
    d[41] !== x ||
    d[42] !== T ||
    d[43] !== M
  )
    (se = {
      pose: i.pose,
      bounceOffset: i.offset,
      x: M,
      poof: i.poof,
      shadow: i.shadow,
      isPlaying: x,
      onClick: T,
    }),
      (d[37] = i.offset),
      (d[38] = i.poof),
      (d[39] = i.pose),
      (d[40] = i.shadow),
      (d[41] = x),
      (d[42] = T),
      (d[43] = M),
      (d[44] = se);
  else se = d[44];
  return se;
}
function Pe() {
  if (ga.clawdEntranceTaken) return;
  if (!tlr() && !Oqe(_e().lastClawdEntranceVersion)) return;
  ga.clawdEntranceTaken = !0;
  let t = X(fe, uAe());
  return t[Math.floor(Math.random() * t.length)];
}
function Yus(t) {
  let s = v(6),
    { storageV5: a } = Xe(),
    l;
  if (s[0] !== t) (l = () => (t ? Pe() : void 0)), (s[0] = t), (s[1] = l);
  else l = s[1];
  let [f] = _(l),
    d,
    E;
  if (s[2] !== f || s[3] !== a)
    (d = () => {
      if (f === void 0 || !Oqe(_e().lastClawdEntranceVersion)) {
        return;
      }
      Ve(mo, a);
    }),
      (E = [f, a]),
      (s[2] = f),
      (s[3] = a),
      (s[4] = d),
      (s[5] = E);
  else (d = s[4]), (E = s[5]);
  return (D(d, E), f);
}
export { n2, h_o, tlr, Oqe, cAe, Yus };
