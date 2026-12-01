// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { KS, gs, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { bh } from "/$bunfs/root/chunk-e02svrb3.js";
import { mr } from "/$bunfs/root/chunk-09sg9z2y.js";
import { NY, gV, Eja, uR, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { et, Zf, bu, co, g, n, xO, Uy, mpt, Ko } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { i2 } from "/$bunfs/root/chunk-d00s86y0.js";
import { wC } from "/$bunfs/root/chunk-7tegzmrq.js";
import { oc } from "/$bunfs/root/chunk-ajj1z57p.js";
import { ni } from "/$bunfs/root/chunk-wepv0qt2.js";
import { Jl } from "/$bunfs/root/chunk-gtqys1d1.js";
import { KMe } from "/$bunfs/root/chunk-4ebzwvmn.js";
import { YV, LM } from "/$bunfs/root/chunk-qvjv3b6y.js";
import { Hk } from "/$bunfs/root/chunk-hgysy571.js";
import { Ql } from "/$bunfs/root/chunk-3wg0198d.js";
import { yAe, Km, idr, kps, $Qe, UQe, opt, Zu } from "/$bunfs/root/chunk-hxth9wmx.js";
import { rSo } from "/$bunfs/root/chunk-117xjwp9.js";
import { lpe } from "/$bunfs/root/chunk-fzmtn0qn.js";
import { mAe, Sxt } from "/$bunfs/root/chunk-pwm5d3cy.js";
import { Hun, Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { wo } from "/$bunfs/root/chunk-wmbadymh.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { ww, fn, F_, Se, D, Or, St, oe, O, _, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
import { R, to } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
V();
V();
function Po() {
  let o = Se(rSo),
    { subscribeHoverTracked: t, isHoverTracked: s } = Se(bu),
    d = Pt(t, s);
  return o ?? d;
}
V();
var Ln = 5;
function ro(o) {
  let p = v(50),
    { offset: t, visible: s, total: d, height: l, onScrollTo: m, onScrollBy: c, arrows: E } = o,
    W = l === void 0 ? s : l,
    M = E === void 0 ? !1 : E,
    x = O(null),
    [k, b] = _(!1),
    [w, G] = _(!1),
    F = m !== void 0,
    L,
    H;
  if (p[0] !== F)
    (L = () => {
      if (!F && x.current !== null && x.current.jump !== null) x.current = null;
    }),
      (H = [F]),
      (p[0] = F),
      (p[1] = L),
      (p[2] = H);
  else (L = p[1]), (H = p[2]);
  if ((D(L, H), d <= s || W < 1)) {
    return null;
  }
  let y = M && W >= Ln,
    S = y ? W - 2 : W,
    Z;
  if (p[3] !== S || p[4] !== t || p[5] !== d || p[6] !== s)
    (Z = Ao({ offset: t, visible: s, total: d, height: S })),
      (p[3] = S),
      (p[4] = t),
      (p[5] = d),
      (p[6] = s),
      (p[7] = Z);
  else Z = p[7];
  let { top: B, size: P } = Z,
    te = S - B - P,
    ee;
  if (
    p[8] !== S ||
    p[9] !== t ||
    p[10] !== m ||
    p[11] !== P ||
    p[12] !== B ||
    p[13] !== d ||
    p[14] !== s
  ) {
    ee = function ee(C) {
      let T = x.current;
      if (C.type === "up") {
        if (
          ((x.current = null),
          b(!1),
          T !== null && T.jump !== null && !C.isUnreported && kps(T.jump, C))
        )
          I({ ...T, asked: t }, C.row, !1);
        return;
      }
      if (C.type === "down" && C.button === 0) {
        let U = C.localRow >= B && C.localRow < B + P;
        let X = {
          trackRow: C.row - C.localRow,
          visible: s,
          total: d,
          height: S,
          grab: U ? C.localRow - B : Math.floor(P / 2),
          asked: t,
          jump: U ? null : { col: C.col, row: C.row },
        };
        if (((x.current = X), b(!0), U)) I(X, C.row, !0);
        return;
      }
      if (T === null) {
        return;
      }
      if (T.jump !== null) {
        if (Math.abs(C.row - T.jump.row) <= idr) {
          return;
        }
        T.jump = null;
      }
      I(T, C.row, !1);
    };
    function I(N, ae, me) {
      let a = Tn({
        top: ae - N.trackRow - N.grab,
        visible: N.visible,
        total: N.total,
        height: N.height,
      });
      let h = a >= N.total - N.visible ? N.total - Math.min(N.visible, s) : a;
      if (h === N.asked) {
        return;
      }
      if (((N.asked = h), !me)) m?.(h);
    }
    (p[8] = S),
      (p[9] = t),
      (p[10] = m),
      (p[11] = P),
      (p[12] = B),
      (p[13] = d),
      (p[14] = s),
      (p[15] = ee);
  } else ee = p[15];
  let u = w || k ? "suggestion" : void 0,
    re;
  if (p[16] !== y || p[17] !== t || p[18] !== c)
    (re = y && e($Qe, { repeat: !0, onPress: c && t > 0 ? () => c(-1) : void 0, children: NY })),
      (p[16] = y),
      (p[17] = t),
      (p[18] = c),
      (p[19] = re);
  else re = p[19];
  const K = m || k ? ee : void 0;
  let z;
  if (p[20] !== m) (z = m && (() => G(!0))), (p[20] = m), (p[21] = z);
  else z = p[21];
  let Y;
  if (p[22] !== m) (Y = m && (() => G(!1))), (p[22] = m), (p[23] = Y);
  else Y = p[23];
  let se;
  if (p[24] !== B)
    (se = B > 0 && e(n, { dimColor: !0, children: He(uR.pipe, B) })), (p[24] = B), (p[25] = se);
  else se = p[25];
  let j;
  if (p[26] !== P) (j = He(Eja, P)), (p[26] = P), (p[27] = j);
  else j = p[27];
  let pe;
  if (p[28] !== j || p[29] !== u)
    (pe = e(n, { color: u, children: j })), (p[28] = j), (p[29] = u), (p[30] = pe);
  else pe = p[30];
  let ge;
  if (p[31] !== te)
    (ge = te > 0 && e(n, { dimColor: !0, children: He(uR.pipe, te) })), (p[31] = te), (p[32] = ge);
  else ge = p[32];
  let xe;
  if (p[33] !== se || p[34] !== pe || p[35] !== ge || p[36] !== K || p[37] !== z || p[38] !== Y)
    (xe = r(Uy, {
      flexDirection: "column",
      flexShrink: 0,
      onPointer: K,
      onMouseEnter: z,
      onMouseLeave: Y,
      children: [se, pe, ge],
    })),
      (p[33] = se),
      (p[34] = pe),
      (p[35] = ge),
      (p[36] = K),
      (p[37] = z),
      (p[38] = Y),
      (p[39] = xe);
  else xe = p[39];
  let q;
  if (p[40] !== y || p[41] !== t || p[42] !== c || p[43] !== d || p[44] !== s)
    (q = y && e($Qe, { repeat: !0, onPress: c && t < d - s ? () => c(1) : void 0, children: gV })),
      (p[40] = y),
      (p[41] = t),
      (p[42] = c),
      (p[43] = d),
      (p[44] = s),
      (p[45] = q);
  else q = p[45];
  let qe;
  if (p[46] !== xe || p[47] !== q || p[48] !== re)
    (qe = e(xO, {
      children: r(g, { flexDirection: "column", flexShrink: 0, children: [re, xe, q] }),
    })),
      (p[46] = xe),
      (p[47] = q),
      (p[48] = re),
      (p[49] = qe);
  else qe = p[49];
  return qe;
}
function Ao({ offset: o, visible: t, total: s, height: d }) {
  let l = Zf(Math.round((t / s) * d), 1, Math.max(1, d - 1)),
    m = d - l,
    c = s - t;
  if (o <= 0) return { top: 0, size: l };
  if (o >= c) return { top: m, size: l };
  let E = Math.round((o / c) * m);
  if (m < 2) return { top: E, size: l };
  return { top: Zf(E, 1, m - 1), size: l };
}
function Tn({ top: o, visible: t, total: s, height: d }) {
  let { size: l } = Ao({ offset: 0, visible: t, total: s, height: d }),
    m = d - l,
    c = s - t;
  if (o <= 0) return 0;
  if (o >= m) return c;
  let E = Math.round((o / m) * c);
  if (c < 2) return E;
  return Zf(E, 1, c - 1);
}
function He(o, t) {
  return Array.from({ length: t }, () => o).join(`
`);
}
function io(o) {
  let W = v(12),
    { bar: t, height: s, children: d } = o,
    [l, m] = _(!1),
    c = Po();
  if (l && !c) m(!1);
  let E = c && t.total > t.visible,
    M,
    x;
  if (W[0] === R) (M = () => m(!0)), (x = () => m(!1)), (W[0] = M), (W[1] = x);
  else (M = W[0]), (x = W[1]);
  let k;
  if (W[2] !== d)
    (k = e(g, { flexDirection: "column", flexGrow: 1, children: d })), (W[2] = d), (W[3] = k);
  else k = W[3];
  let b;
  if (W[4] !== t || W[5] !== E || W[6] !== s || W[7] !== l)
    (b = E && (l ? e(ro, { ...t, height: s }) : e(g, { width: 1, flexShrink: 0 }))),
      (W[4] = t),
      (W[5] = E),
      (W[6] = s),
      (W[7] = l),
      (W[8] = b);
  else b = W[8];
  let w;
  if (W[9] !== k || W[10] !== b)
    (w = r(g, { gap: 1, onMouseEnter: M, onMouseLeave: x, children: [k, b] })),
      (W[9] = k),
      (W[10] = b),
      (W[11] = w);
  else w = W[11];
  return w;
}
V();
function bbi(o, t, s) {
  let d = Zf(o - s + 1, 0, Math.max(0, t - s)),
    l = Math.min(d + s, t);
  return { windowStart: d, windowEnd: l, moreAbove: d, moreBelow: t - l };
}
var cr = new Set();
function jn({
  lineCount: o,
  visibleCount: t,
  cursorLine: s,
  getCursorLine: d,
  headings: l = cr,
  boundaries: m,
  markerLines: c = 0,
  onScroll: E,
}) {
  let W = Math.max(0, o - 1),
    M = Zf(s, 0, W),
    x = () => Zf(d(), 0, W),
    k = t + 2 * c,
    b = 0;
  while (b < o && l.has(b)) b++;
  let w = o - 1;
  while (w >= 0 && l.has(w)) w--;
  function G(a, h) {
    return (a > b ? c : 0) + (h <= w ? c : 0);
  }
  function F(a) {
    return a <= 0 || a >= o || m === void 0 || m.has(a) || l.has(a);
  }
  function p(a) {
    let h = Math.min(a + 1, o);
    while (!F(h)) h++;
    return h;
  }
  function L(a) {
    return F(a) && !(a > b && a <= b + c);
  }
  function H(a, h) {
    let u = a + h;
    while (u > 0 && u < o && !L(u)) u += h;
    return Zf(u, 0, o);
  }
  function y(a) {
    for (let h = Math.min(a + k, o); h > a; h--) if (F(h) && h - a + G(a, h) <= k) return h;
    return p(a);
  }
  let S = 0;
  for (let a = o - 1; a >= 0; a--)
    if (L(a) && y(a) < o) {
      S = H(a, 1);
      break;
    }
  function Z(a) {
    let h = y(a);
    return l.has(h - 1) && h < o;
  }
  function B(a) {
    let h = y(a);
    for (let u = a; u < h; u++) if (!l.has(u)) return !0;
    return !1;
  }
  function P(a, h) {
    let u = a;
    while (!F(u)) u--;
    let re = p(u),
      K = re > w ? o : re,
      z = Math.min(u, S);
    while (!L(z)) z--;
    let Y = u <= b ? 0 : z;
    while (Y < z && y(Y) < re) Y = H(Y, 1);
    let se = Math.min(z, Math.max(0, K - k));
    while (se < z && (!L(se) || y(se) < K)) se++;
    let j = Zf(h ?? se, Math.min(se, Y), Y);
    while (!L(j)) j--;
    if (h !== null && h > u)
      for (let pe = H(j, -1); pe < j && y(pe) >= K && (l.has(j - 1) || Z(j)); pe = H(pe, -1))
        j = pe;
    return j;
  }
  let [te, ee, C] = Jl(null, (a) => (a === null ? null : P(M, a))),
    T = te ?? P(M, null),
    I = y(T);
  function U(a) {
    let h = P(x(), C()),
      u = Zf(a, 0, S);
    while (!L(u)) u--;
    let re = u < h ? -1 : 1;
    while (u !== h && u > 0 && u < S && ((l.has(u - 1) && (re < 0 || !l.has(u))) || Z(u) || !B(u)))
      u = H(u, re);
    let K = B(u) ? u : h;
    ee(K);
    let z = K,
      Y = y(K);
    while (z < Y && P(z, K) !== K) z++;
    while (Y > z && P(Y - 1, K) !== K) Y--;
    E?.(z, Y);
  }
  function X(a) {
    let h = P(x(), C());
    for (let u = 0; u < Math.abs(a); u++) h = H(h, a < 0 ? -1 : 1);
    if (a !== 0) U(h);
  }
  let N = I - T >= o,
    ae = N ? 0 : Math.max(0, k - G(T, I) - I + T),
    me = I - T + ae;
  return {
    windowStart: T,
    windowEnd: I,
    spareLines: ae,
    fits: N,
    getWindow: () => {
      let a = P(x(), C());
      return { windowStart: a, windowEnd: y(a) };
    },
    scrollBy: X,
    scrollTo: U,
    pin: () => ee(P(x(), C())),
    bar: {
      offset: T,
      visible: me,
      total: o,
      onScrollTo: N ? void 0 : (a) => U(a + me >= o ? S : a),
      onScrollBy: N ? void 0 : X,
    },
  };
}
function zo({
  count: o,
  visibleCount: t,
  headingLines: s,
  rowHeights: d,
  moreRowLines: l = !1,
  rowKeys: m,
  resetKey: c,
  initialCursor: E = 0,
  isDisabled: W = !1,
  onAccept: M,
  onRowKeyDown: x,
  rowActions: k = [],
  namesEnter: b = !0,
  onCursorChange: w,
  edge: G = "wrap",
  onUpFromFirstItem: F,
  onDownFromLastItem: p,
  declineHomeEnd: L = !1,
  keybindingContext: H = "Select",
}) {
  let y = O(null),
    S = Math.max(0, o - 1),
    Z = lpe(y),
    { focusDirection: B } = mpt(),
    P = hle(W);
  function te(i) {
    if (!Object.is(i.resetKey, c)) return 0;
    let f = Zf(i.index, 0, S);
    if (i.key === void 0 || m?.[f] === i.key) return f;
    let Q = m?.indexOf(i.key) ?? -1;
    return Q < 0 ? f : Q;
  }
  function ee(i, f) {
    let Q = m?.[i];
    return f?.index === i && f.key === Q && Object.is(f.resetKey, c)
      ? f
      : { index: i, key: Q, resetKey: c };
  }
  let [{ index: C }, T, I] = Jl(
    () => ee(Zf(E, 0, S)),
    (i) => ee(te(i), i),
  );
  function U() {
    return te(I());
  }
  let X = new Set(s),
    N = X.size;
  for (let i = 0; i < o; i++) N += d?.[i] ?? 1;
  let ae = [],
    me = [0],
    a = new Set();
  for (let i = 0, f = 0; i < N; i++) {
    if (i >= f) {
      if ((a.add(i), !X.has(i))) (f = i + (d?.[ae.length] ?? 1)), ae.push(i);
    }
    me.push(ae.length);
  }
  let h = l ? 1 : 0;
  function u(i) {
    if (J.fits) return !1;
    j((f) => {
      let Q = J.getWindow(),
        le = Zf((ae[f] ?? 0) + i * (Q.windowEnd - Q.windowStart), 0, N - 1);
      while (!a.has(le)) le--;
      return Zf(
        i > 0 ? Math.max((me[le + 1] ?? 0) - 1, f + 1) : Math.min(me[le] ?? 0, f - 1),
        0,
        S,
      );
    });
  }
  function re(i) {
    if (U() === (i < 0 ? 0 : S)) {
      let f = i < 0 ? F : p;
      if (f) {
        f();
        return;
      }
      if (B(i < 0 ? "up" : "down")) return;
    }
    j((f) => (G === "wrap" && o > 0 ? (f + i + o) % o : f + i));
  }
  function K(i) {
    if (L && J.fits) return !1;
    j(i);
  }
  let z = O(null),
    Y = Or(se);
  D(() => Y(C), [C, o]);
  function se(i) {
    let f = z.current;
    if (
      ((z.current = o === 0 ? null : { cursor: i, count: o }),
      o > 0 && (f?.cursor !== i || f.count !== o))
    )
      w?.(i);
  }
  function j(i) {
    let f = Zf(typeof i === "function" ? i(U()) : i, 0, S);
    T((Q) => ee(f, Q)), se(f);
  }
  let pe = {
    "select:next": () => re(1),
    "select:previous": () => re(-1),
    "select:pageDown": () => u(1),
    "select:pageUp": () => u(-1),
    "select:first": () => K(0),
    "select:last": () => K(S),
    ...(M && { "select:accept": () => M(U()) }),
  };
  ni(
    qn(pe, (i) => () => (hle(W) ? !1 : i())),
    { context: H, isActive: Z && !P && o > 0 },
  );
  let [ge, xe] = _(!1);
  if (Z && !ge) xe(!0);
  let q = [];
  if (o > 1 || F) q.push("select:previous");
  if (o > 1 || p) q.push("select:next");
  if (o > 0 && M && b) q.push("select:accept");
  Ql(
    P || (ge && !Z)
      ? null
      : [
          ...q.map((i) => ({ action: i, scope: H })),
          ...(o > 0 ? k.map(({ on: i, hint: f }) => ({ on: i, hint: f })) : []),
        ],
  );
  let qe = oc() !== null;
  function A(i) {
    if (hle(W) || o === 0) return;
    let f = U();
    if (i.key === "return" && M && !qe) {
      M(f), i.preventDefault(), i.stopImmediatePropagation();
      return;
    }
    let Q = k.find(({ on: le }) => le === i.key);
    if (Q && !i.ctrl && !i.defaultPrevented) {
      i.preventDefault(), Q.run(f);
      return;
    }
    x?.(i, f);
  }
  let J = jn({
    lineCount: N,
    visibleCount: t,
    cursorLine: ae[C] ?? 0,
    getCursorLine: () => ae[U()] ?? 0,
    headings: X,
    boundaries: a,
    markerLines: h,
    onScroll: (i, f) => {
      let Q = U(),
        le = me[i] ?? 0,
        fe = (me[f] ?? o) - 1;
      j(le > fe ? Q : Zf(Q, le, fe));
    },
  });
  function ue(i) {
    if (i.deltaY === 0 || hle(W)) return;
    J.scrollBy(i.deltaY > 0 ? 1 : -1), i.stopImmediatePropagation();
  }
  function Do(i, f = !1) {
    if (!f && hle(W)) return;
    J.scrollTo(i < 0 ? 0 : N);
  }
  function Eo(i) {
    J.pin(), j(Zf(i, 0, S));
  }
  return {
    cursor: C,
    windowStart: J.windowStart,
    windowEnd: J.windowEnd,
    spareLines: J.spareLines,
    moreAbove: me[J.windowStart] ?? 0,
    moreBelow: o - (me[J.windowEnd] ?? o),
    getCursor: U,
    isCursor: (i) => i === C && o > 0,
    hasFocus: Z,
    scrollBar: {
      ...J.bar,
      onScrollTo: P ? void 0 : J.bar.onScrollTo,
      onScrollBy: P ? void 0 : J.bar.onScrollBy,
    },
    setCursor: Eo,
    scrollToEdge: Do,
    containerRef: y,
    bind: { ref: y, tabIndex: 0, onKeyDown: A, onWheel: !P && !J.fits ? ue : void 0 },
  };
}
function hle(o) {
  return typeof o === "function" ? o() : o === !0;
}
V();
function OU(o) {
  let t = O(null),
    s = LM(),
    d = Ke(),
    l = Se(KS),
    m = Se(mAe),
    c = l === null ? m : null,
    E = l === null ? d.rows : (s?.rows ?? l.rows);
  function W() {
    let p = t.current,
      L = s?.box.current ?? (c && p);
    if (p === null || (s !== null && s.box.current === null)) return null;
    let H = Number.POSITIVE_INFINITY,
      y = 0;
    while (p !== L && p.parentNode !== void 0) {
      (y += dr(p, p.parentNode)), (p = p.parentNode);
      for (let B of [p.style.height, p.style.maxHeight])
        if (typeof B === "number") H = Math.min(H, B - y);
    }
    let S = c?.();
    if (S === null) return null;
    let Z = S !== void 0 ? S + co(p).height : l !== null ? E : E - (s?.reserve ?? YV);
    return { rows: Math.min(H, Z - y), beside: y };
  }
  let M = Ko(() => W()?.rows ?? null),
    x = Ko(() => W()?.beside ?? 0),
    k = Ko(() => (t.current === null ? 0 : co(t.current).width)),
    b = `${E} ${k}`,
    [w, G] = _({ size: b, beside: x });
  if (w.size !== b || x > w.beside) G({ size: b, beside: x });
  let F = Se(Sxt);
  return (
    St(
      () =>
        c === null
          ? void 0
          : F?.({ rows: () => (t.current === null ? 0 : co(t.current).height), owed: o }),
      [c, F, o],
    ),
    {
      box: t,
      rows: M === null ? null : M - (w.beside - x),
      rowsNow: M,
      isCutFromTheBottom: l !== null || c !== null,
    }
  );
}
function dr(o, t) {
  let s = t.nodeName === "ink-root" || t.style.flexDirection?.startsWith("column"),
    d = 0;
  for (let { yogaNode: l, style: m } of s ? t.childNodes : [o])
    if (l !== void 0 && m.position !== "absolute")
      d = Math.max(d, l.getComputedTop() + l.getComputedHeight() + l.getComputedMargin(3));
  return (
    d -
    co(o).height +
    (t.yogaNode?.getComputedPadding(3) ?? 0) +
    (t.yogaNode?.getComputedBorder(3) ?? 0)
  );
}
function Yr(L, H) {
  return { label: L, value: H };
}
function Gr(F, p) {
  return F + p;
}
var so = 3,
  Un = 7,
  bo = fn(!1);
function rG() {
  return Se(bo);
}
function xt(o) {
  let l = v(30),
    t = et(),
    { onFocus: s, onSelect: d } = o,
    m;
  if (l[0] !== t || l[1] !== d)
    (m = t && d !== void 0 ? [] : null), (l[0] = t), (l[1] = d), (l[2] = m);
  else m = l[2];
  if ((Ql(m), t && d !== void 0)) {
    let c, E;
    if (l[3] !== o.children) {
      E = [];
      c = new Map();
      for (const W of ww.toArray(o.children)) {
        if (!ve(W)) {
          E.push(W);
          continue;
        }
        c.set(E.length, [...(c.get(E.length) ?? []), W]);
      }
      (l[3] = o.children), (l[4] = c), (l[5] = E);
    } else (c = l[4]), (E = l[5]);
    if (E.length === 0) {
      let M;
      if (l[6] !== o.emptyMessage)
        (M = o.emptyMessage ? e(wo, { children: o.emptyMessage }) : null),
          (l[6] = o.emptyMessage),
          (l[7] = M);
      else M = l[7];
      return M;
    }
    let M;
    if (l[8] !== o.isDisabled)
      (M = (x) => {
        if (hle(o.isDisabled) || x.ctrl) {
          return;
        }
        if (x.key === "return" || x.key === " ") x.stopPropagation();
      }),
        (l[8] = o.isDisabled),
        (l[9] = M);
    else M = l[9];
    let k;
    if (l[10] !== E) (k = E.map(Yr)), (l[10] = E), (l[11] = k);
    else k = l[11];
    let b;
    if (l[12] !== o.isDisabled) (b = hle(o.isDisabled)), (l[12] = o.isDisabled), (l[13] = b);
    else b = l[13];
    let w;
    if (l[14] !== s || l[15] !== d)
      (w = (G) => {
        s?.(G), d(G);
      }),
        (l[14] = s),
        (l[15] = d),
        (l[16] = w);
    else w = l[16];
    let F;
    if (l[17] !== c || l[18] !== s || l[19] !== k || l[20] !== b || l[21] !== w)
      (F = e(KMe, {
        options: k,
        headings: c,
        drawLabels: !0,
        isDisabled: b,
        onFocus: s,
        onChange: w,
      })),
        (l[17] = c),
        (l[18] = s),
        (l[19] = k),
        (l[20] = b),
        (l[21] = w),
        (l[22] = F);
    else F = l[22];
    let p;
    if (l[23] !== M || l[24] !== F)
      (p = e(g, { flexDirection: "column", onKeyDown: M, children: F })),
        (l[23] = M),
        (l[24] = F),
        (l[25] = p);
    else p = l[25];
    return p;
  }
  if (o.visibleCount === void 0) {
    let M;
    if (l[26] !== o) (M = e(ln, { ...o })), (l[26] = o), (l[27] = M);
    else M = l[27];
    return M;
  }
  let M;
  if (l[28] !== o)
    (M = e(Ye, { props: o, visibleCount: o.visibleCount })), (l[28] = o), (l[29] = M);
  else M = l[29];
  return M;
}
function ln(o) {
  let s = v(12),
    t = Ke(),
    d;
  if (s[0] !== o.children || s[1] !== o.emptyMessage) {
    let l = ww.toArray(o.children);
    d = l.every(ve) ? Number(Boolean(o.emptyMessage)) : l.map(ho).reduce(Gr, 0);
    (s[0] = o.children), (s[1] = o.emptyMessage), (s[2] = d);
  } else d = s[2];
  let m = d,
    { box: c, rows: E, isCutFromTheBottom: W } = OU(Math.min(m, o.maxVisibleCount ?? m)),
    M = o.maxVisibleCount ?? (W ? Infinity : Math.max(Un, Math.floor(t.rows / 2))),
    x = Math.max(1, Math.min(E ?? so, M)),
    k =
      x === 1
        ? "none"
        : x < so && o.overflowHint !== "none"
          ? "glyph"
          : o.overflowHint === "count"
            ? void 0
            : o.overflowHint,
    b;
  if (s[3] !== k || s[4] !== o) (b = { ...o, overflowHint: k }), (s[3] = k), (s[4] = o), (s[5] = b);
  else b = s[5];
  let w;
  if (s[6] !== x || s[7] !== b)
    (w = e(Ye, { props: b, visibleCount: x })), (s[6] = x), (s[7] = b), (s[8] = w);
  else w = s[8];
  let G;
  if (s[9] !== c || s[10] !== w)
    (G = e(g, { ref: c, flexDirection: "column", children: w })),
      (s[9] = c),
      (s[10] = w),
      (s[11] = G);
  else G = s[11];
  return G;
}
function Ye(o) {
  let I = v(46),
    { props: t, visibleCount: s } = o,
    {
      children: d,
      defaultFocusIndex: l,
      resetKey: m,
      onSelect: c,
      onFocus: E,
      onRowKeyDown: W,
      rowActions: M,
      isDisabled: x,
      onDisabledRowClick: k,
      wrap: b,
      onUpFromFirstItem: w,
      onDownFromLastItem: G,
      declineHomeEnd: F,
      keybindingContext: p,
      overflowHint: L,
      scrollBar: H,
      emptyMessage: y,
      hoverStyle: S,
      rowClick: Z,
      styled: B,
    } = t,
    P = b === void 0 ? !0 : b,
    te = F === void 0 ? !1 : F,
    ee = H === void 0 ? !0 : H,
    C = Z === void 0 ? "select" : Z,
    T = B === void 0 ? !1 : B,
    U;
  if (I[0] !== d) (U = ww.toArray(d)), (I[0] = d), (I[1] = U);
  else U = I[1];
  let X = U,
    N,
    ae;
  if (I[2] !== X) {
    ae = [];
    N = 0;
    for (const me of X) ae.push(ho(me)), (N = N + (ae.at(-1) ?? 1));
    (I[2] = X), (I[3] = N), (I[4] = ae);
  } else (N = I[3]), (ae = I[4]);
  let a = L === void 0 && N > s,
    h = a ? Math.max(1, s - 2) : s,
    u = a && h === s - 2,
    re = [],
    K = [],
    z = [],
    Y = [],
    se = [],
    j = 0;
  for (const [pe, ge] of X.entries()) {
    if ((Y.push(K.length), se.push(j), ve(ge))) {
      re.push(j++);
      continue;
    }
    K.push(Math.min(ae[pe] ?? 1, h)),
      z.push(F_(ge) ? (ge.key ?? void 0) : void 0),
      (j = j + (K.at(-1) ?? 1));
  }
  let xe = K.length,
    q = hle(x),
    { containerRef: qe, ...A } = zo({
      count: xe,
      visibleCount: h,
      moreRowLines: u,
      headingLines: re,
      rowHeights: K,
      rowKeys: z,
      resetKey: m,
      initialCursor: l,
      isDisabled: x,
      edge: P ? "wrap" : "clamp",
      onUpFromFirstItem: w,
      onDownFromLastItem: G,
      declineHomeEnd: te,
      keybindingContext: p,
      onAccept: c,
      onRowKeyDown: W,
      rowActions: M,
      namesEnter: C === "select",
      onCursorChange: E,
    });
  wC(qe, !q);
  let J = Hk(),
    ue = UQe(),
    Do;
  if (I[5] !== J || I[6] !== ue)
    (Do = (Eo) => J(Eo) || ue.dropsClick(Eo)), (I[5] = J), (I[6] = ue), (I[7] = Do);
  else Do = I[7];
  let i = Do;
  if (xe === 0) {
    let f;
    if (I[8] !== y) (f = y && e(wo, { children: y })), (I[8] = y), (I[9] = f);
    else f = I[9];
    let Q = f;
    const le = ee
      ? e(g, { flexDirection: "column", ...A.bind, children: Q })
      : e(yAe, { ...A.bind, children: Q });
    let fe;
    if (I[10] !== le || I[11] !== ue.dropsClick)
      (fe = e(opt, { value: ue.dropsClick, children: le })),
        (I[10] = le),
        (I[11] = ue.dropsClick),
        (I[12] = fe);
    else fe = I[12];
    return fe;
  }
  let De = L === void 0 || (L === "glyph" && s === 1) ? "count" : L,
    { windowStart: Ee, windowEnd: hi, moreAbove: Kt, moreBelow: jt } = A,
    zt = X.flatMap((wi, Ut) => {
      let Rn = se[Ut] ?? 0;
      return Rn >= Ee && Rn < hi ? [{ child: wi, index: Ut, line: Rn }] : [];
    }),
    Vt = (vi) =>
      q && k === void 0
        ? void 0
        : (gi) => {
            if ((A.scrollToEdge(vi, q), ue.pressed(gi), q)) k?.(A.getCursor());
          },
    Je = De === "count" && e(Zu, { direction: "above", count: Kt, onPress: Vt(-1) }),
    Qe = De === "count" && e(Zu, { direction: "below", count: jt, onPress: Vt(1) }),
    Ae = zt.map((f, xn) => {
      let { child: Te, index: _t, line: $t } = f;
      let Yt = F_(Te) ? (Te.key ?? $t) : $t;
      let Gt = xn === 0 && Kt > 0;
      let kn = xn === zt.length - 1 && jt > 0;
      if (ve(Te)) {
        let yi = De === "count" && kn && xn > 0 && !ve(X[_t + 1]);
        return e(
          Km,
          {
            isFocused: !1,
            showScrollUp: De === "glyph" && Gt,
            showScrollDown: De === "glyph" && kn,
            styled: !1,
            children: yi ? e(nu.Heading, {}) : Te,
          },
          Yt,
        );
      }
      let Oe = Y[_t] ?? 0;
      let Xt = A.isCursor(Oe);
      return e(
        bo.Provider,
        {
          value: Xt && !q,
          children: e(g, {
            flexDirection: "column",
            height: K[Oe],
            overflow: "hidden",
            onClick:
              q && k !== void 0
                ? (qt) => {
                    if (qt.droppedAsStray || i(qt)) {
                      return;
                    }
                    A.setCursor(Oe), k(Oe);
                  }
                : C === "move" && !q && c !== void 0
                  ? (Jt) => {
                      if (Jt.droppedAsStray || i(Jt) || hle(x)) {
                        return;
                      }
                      A.setCursor(Oe);
                    }
                  : void 0,
            children: e(Km, {
              isFocused: Xt,
              idle: q,
              showScrollUp: De === "glyph" && Gt,
              showScrollDown: De === "glyph" && kn,
              styled: T,
              hoverStyle: S,
              declareCursor: !q && cn(Te)?.declareCursor !== !1,
              onClick:
                q || c === void 0 || C === "move"
                  ? void 0
                  : (Ri) => {
                      if (i(Ri) || hle(x)) {
                        return;
                      }
                      A.setCursor(Oe), c(Oe);
                    },
              children: Te,
            }),
          }),
        },
        Yt,
      );
    }),
    le;
  if (I[13] !== A.spareLines)
    (le = A.spareLines > 0 && e(g, { flexShrink: 0, height: A.spareLines })),
      (I[13] = A.spareLines),
      (I[14] = le);
  else le = I[14];
  let je = le;
  if (!ee) {
    let fe;
    if (
      I[15] !== Je ||
      I[16] !== Qe ||
      I[17] !== A.bind ||
      I[18] !== Ae ||
      I[19] !== je ||
      I[20] !== Ee
    )
      (fe = r(yAe, { windowStart: Ee, ...A.bind, children: [Je, Ae, je, Qe] })),
        (I[15] = Je),
        (I[16] = Qe),
        (I[17] = A.bind),
        (I[18] = Ae),
        (I[19] = je),
        (I[20] = Ee),
        (I[21] = fe);
    else fe = I[21];
    let Ue;
    if (I[22] !== fe || I[23] !== ue.dropsClick)
      (Ue = e(opt, { value: ue.dropsClick, children: fe })),
        (I[22] = fe),
        (I[23] = ue.dropsClick),
        (I[24] = Ue);
    else Ue = I[24];
    return Ue;
  }
  let fe;
  if (I[25] !== Ae || I[26] !== je || I[27] !== Ee)
    (fe = r(yAe, { windowStart: Ee, children: [Ae, je] })),
      (I[25] = Ae),
      (I[26] = je),
      (I[27] = Ee),
      (I[28] = fe);
  else fe = I[28];
  let Cn = fe;
  const Ue = u ? null : Je;
  let Oo;
  if (I[29] !== u || I[30] !== A.scrollBar)
    (Oo = u ? { ...A.scrollBar, arrows: !0 } : A.scrollBar),
      (I[29] = u),
      (I[30] = A.scrollBar),
      (I[31] = Oo);
  else Oo = I[31];
  const Mn = u ? s : void 0,
    Dn = u ? Je : null,
    En = u ? Qe : null;
  let Lo;
  if (I[32] !== Cn || I[33] !== Oo || I[34] !== Mn || I[35] !== Dn || I[36] !== En)
    (Lo = r(io, { bar: Oo, height: Mn, children: [Dn, Cn, En] })),
      (I[32] = Cn),
      (I[33] = Oo),
      (I[34] = Mn),
      (I[35] = Dn),
      (I[36] = En),
      (I[37] = Lo);
  else Lo = I[37];
  const On = u ? null : Qe;
  let Bo;
  if (I[38] !== A.bind || I[39] !== Ue || I[40] !== Lo || I[41] !== On)
    (Bo = r(g, { flexDirection: "column", ...A.bind, children: [Ue, Lo, On] })),
      (I[38] = A.bind),
      (I[39] = Ue),
      (I[40] = Lo),
      (I[41] = On),
      (I[42] = Bo);
  else Bo = I[42];
  let Qt;
  if (I[43] !== Bo || I[44] !== ue.dropsClick)
    (Qt = e(opt, { value: ue.dropsClick, children: Bo })),
      (I[43] = Bo),
      (I[44] = ue.dropsClick),
      (I[45] = Qt);
  else Qt = I[45];
  return Qt;
}
function dn(o) {
  let s = v(2),
    { children: t } = o,
    d;
  if (s[0] !== t) (d = e(de, { children: t })), (s[0] = t), (s[1] = d);
  else d = s[1];
  return d;
}
function an(o) {
  let s = v(2),
    { children: t } = o,
    d;
  if (s[0] !== t) (d = e(de, { children: t })), (s[0] = t), (s[1] = d);
  else d = s[1];
  return d;
}
function ve(o) {
  return F_(o) && o.type === an;
}
function ho(o) {
  let t = cn(o)?.lines ?? 1;
  return Number.isFinite(t) ? Math.max(1, Math.trunc(t)) : 1;
}
function cn(o) {
  return F_(o) && o.type === dn ? o.props : void 0;
}
var nu = Object.assign(xt, { Item: dn, Heading: an });
function ai() {
  return new Set();
}
function ui(ee) {
  return ko(ee) ? 0 : ie(i2(ee.props.icon));
}
function mi(o) {
  let { props: C } = o;
  return { label: C.label, facts: Co(C.meta) };
}
function pi(T) {
  return T.facts.length > 0;
}
function fi(I) {
  return ie(fSe(I.label));
}
function bi(U) {
  return ie(U.facts.join(" \xB7 "));
}
var kt = 2,
  So = 3,
  Ct = 50,
  Mt = 6;
function Tt(o) {
  let t = v(18),
    s,
    d;
  if (t[0] !== o) ({ children: s, ...d } = o), (t[0] = o), (t[1] = s), (t[2] = d);
  else (s = t[1]), (d = t[2]);
  let l = gs(Se(bh) ?? { rows: 0, columns: 0 }),
    m = O(null),
    [c] = _(ai),
    E;
  if (t[3] !== c || t[4] !== l)
    (E = () => {
      let [W] = c;
      if (W) {
        return co(W).width;
      }
      return ((m.current && co(m.current).width) || l.columns) - kt;
    }),
      (t[3] = c),
      (t[4] = l),
      (t[5] = E);
  else E = t[5];
  let M = Ko(E),
    x;
  if (t[6] !== s || t[7] !== c || t[8] !== M) {
    let k = ww.toArray(s);
    let b = k.filter(xo);
    let w = Math.max(b.some(ko) ? Hun() : 0, ...b.map(ui));
    let G = b.map(mi).filter(pi);
    let F = Math.min(Ct, Math.max(0, ...G.map(fi)));
    let p = Math.max(0, ...G.map(bi));
    let L = M - (w > 0 ? w + 1 : 0) - So;
    let H = L - Math.min(F, Math.max(Math.ceil(L / 2), L - p));
    let S =
      F + p > L && L < 2 * Mt
        ? 0
        : p <= H
          ? p
          : Math.min(H, Math.max(0, ...G.map((y) => ie(Mo(y.facts, H)))));
    let Z = Math.min(F, L - S);
    let B;
    if (t[10] !== S || t[11] !== w || t[12] !== Z || t[13] !== c)
      (B = (P) =>
        xo(P)
          ? e(
              nu.Item,
              {
                lines: fSe(P.props.description) ? 2 : 1,
                children: e(yn, {
                  item: P.props,
                  iconWidth: w,
                  nameWidth: Z,
                  factsWidth: S,
                  rowLines: c,
                }),
              },
              P.key,
            )
          : P),
        (t[10] = S),
        (t[11] = w),
        (t[12] = Z),
        (t[13] = c),
        (t[14] = B);
    else B = t[14];
    x = k.map(B);
    (t[6] = s), (t[7] = c), (t[8] = M), (t[9] = x);
  } else x = t[9];
  let te = x,
    B;
  if (t[15] !== d || t[16] !== te)
    (B = e(g, { ref: m, flexDirection: "column", children: e(nu, { ...d, children: te }) })),
      (t[15] = d),
      (t[16] = te),
      (t[17] = B);
  else B = t[17];
  return B;
}
function yn(o) {
  let w = v(42),
    { item: t, iconWidth: s, nameWidth: d, factsWidth: l, rowLines: m } = o,
    { icon: c, meta: E, ...W } = t,
    M = rG(),
    x = et(),
    k = fSe(W.label),
    b = fSe(W.description),
    G,
    F;
  if (w[0] !== b || w[1] !== l || w[2] !== c || w[3] !== x || w[4] !== k || w[5] !== E) {
    F = to;
    Z: {
      let p = Co(E);
      if (x) {
        const L = p.length > 0 && `, ${p.join(" \xB7 ")}`;
        const H = b && `. ${b}`;
        let y;
        if (w[8] !== k || w[9] !== L || w[10] !== H)
          (y = r(n, { children: [k, L, H] })), (w[8] = k), (w[9] = L), (w[10] = H), (w[11] = y);
        else y = w[11];
        let S;
        if (w[12] !== c || w[13] !== y)
          (S = r(g, { children: [c, y] })), (w[12] = c), (w[13] = y), (w[14] = S);
        else S = w[14];
        F = S;
        break Z;
      }
      G = l > 0 && p.length > 0 ? Mo(p, l) : void 0;
    }
    (w[0] = b), (w[1] = l), (w[2] = c), (w[3] = x), (w[4] = k), (w[5] = E), (w[6] = G), (w[7] = F);
  } else (G = w[6]), (F = w[7]);
  if (F !== to) return F;
  let B = G,
    L;
  if (w[15] !== m)
    (L = (P) => {
      if (!P) {
        return;
      }
      return (
        m.add(P),
        () => {
          m.delete(P);
        }
      );
    }),
      (w[15] = m),
      (w[16] = L);
  else L = w[16];
  let H;
  if (w[17] !== c || w[18] !== s)
    (H = s > 0 && e(g, { flexShrink: 0, width: s, marginRight: 1, children: c })),
      (w[17] = c),
      (w[18] = s),
      (w[19] = H);
  else H = w[19];
  const y = B === void 0 ? 1 : 0,
    S = B === void 0 ? void 0 : d,
    te = B === void 0 ? 0 : So,
    ee = M ? "suggestion" : void 0;
  let C;
  if (w[20] !== k || w[21] !== ee)
    (C = e(n, { color: ee, wrap: "truncate-end", children: k })),
      (w[20] = k),
      (w[21] = ee),
      (w[22] = C);
  else C = w[22];
  let T;
  if (w[23] !== C || w[24] !== y || w[25] !== S || w[26] !== te)
    (T = e(g, { flexShrink: y, width: S, marginRight: te, children: C })),
      (w[23] = C),
      (w[24] = y),
      (w[25] = S),
      (w[26] = te),
      (w[27] = T);
  else T = w[27];
  let I;
  if (w[28] !== l || w[29] !== B)
    (I =
      B !== void 0 &&
      e(g, {
        flexShrink: 1,
        maxWidth: l,
        children: e(n, { dimColor: !0, wrap: "truncate-end", children: B }),
      })),
      (w[28] = l),
      (w[29] = B),
      (w[30] = I);
  else I = w[30];
  let U;
  if (w[31] !== T || w[32] !== I || w[33] !== L || w[34] !== H)
    (U = r(g, { ref: L, children: [H, T, I] })),
      (w[31] = T),
      (w[32] = I),
      (w[33] = L),
      (w[34] = H),
      (w[35] = U);
  else U = w[35];
  let X;
  if (w[36] !== b || w[37] !== s)
    (X =
      b &&
      e(g, {
        paddingLeft: s > 0 ? s + 1 : 0,
        children: e(n, { dimColor: !0, wrap: "truncate-end", children: b }),
      })),
      (w[36] = b),
      (w[37] = s),
      (w[38] = X);
  else X = w[38];
  let N;
  if (w[39] !== U || w[40] !== X)
    (N = r(g, { flexDirection: "column", flexGrow: 1, flexShrink: 1, children: [U, X] })),
      (w[39] = U),
      (w[40] = X),
      (w[41] = N);
  else N = w[41];
  return N;
}
function At(o) {
  return null;
}
function xo(o) {
  return F_(o) && o.type === At;
}
function ko(o) {
  let { icon: t } = o.props;
  return F_(t) && t.type === Sn;
}
function Co(o) {
  return (o ?? []).map(fSe).filter((t) => t !== "");
}
function Mo(o, t) {
  for (let s = o.length; s > 1; s--) {
    let d = o.slice(0, s).join(" \xB7 ");
    if (ie(d) <= t) return d;
  }
  return o[0] ?? "";
}
function fSe(o) {
  if (typeof o === "string") return mr(o);
  return typeof o === "number" || typeof o === "boolean" ? String(o) : "";
}
var Fo = Object.assign(Tt, { Item: At });
export { bbi, hle, OU, rG, nu, fSe, Fo };
