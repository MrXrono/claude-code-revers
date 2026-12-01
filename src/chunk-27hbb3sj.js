// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { mAe } from "/$bunfs/root/chunk-pwm5d3cy.js";
import { gl, gs, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Ai, Vc, bu, RO, co, Ko, kr } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { YV, LM } from "/$bunfs/root/chunk-qvjv3b6y.js";
import { Za } from "/$bunfs/root/chunk-wepv0qt2.js";
import { ry } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { be, Se, Or, St, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var x = 2,
  fe = 6,
  we = 20;
function fcn(e, n, o, s = 0) {
  let r = Vc(e, Math.max(1, n), "wrap").split(`
`),
    a = Math.max(x, o);
  if (r.length <= a) return { text: e, hiddenRows: 0, hiddenAbove: 0, nextStart: 0 };
  let d = a - 1,
    t = Math.min(Math.max(0, s), r.length - d),
    u = r.slice(t, t + d),
    S = r.length - t - u.length;
  return {
    text: u.join(`
`),
    hiddenRows: S,
    hiddenAbove: t,
    nextStart: S === 0 ? 0 : t + u.length,
  };
}
function BRt(e, n) {
  if (!e.isHeldForGood || !n.some((o) => o.disabled === !0)) return;
  return e.isHeldOverLateBody
    ? "One-time Yes only: diff was loading"
    : "One-time Yes only: prompt didn't fit";
}
function ye(e, n, o) {
  let s = e?.chromeWithout ?? e?.chromeWith ?? null,
    r = e?.chromeWith ?? e?.chromeWithout ?? null;
  if (e === null || s === null || r === null)
    return {
      offersStanding: o === "standing",
      isStandingHeld: o === "standing",
      room: x,
      settles: null,
    };
  let a = e.overdraw === 0 && r + n <= e.available;
  if (o === "bare" || (o === "unsettled" && !a))
    return {
      offersStanding: !1,
      isStandingHeld: !1,
      room: Math.max(x, e.available - s - e.overdraw),
      settles: e.chromeWithout === null ? null : "bare",
    };
  return {
    offersStanding: !0,
    isStandingHeld: !a,
    room: a ? n : Math.max(x, e.available - r - e.overdraw),
    settles: e.chromeWith === null ? null : "standing",
  };
}
function rAe(
  e,
  {
    isActive: n,
    isCut: o,
    contentKey: s,
    maxRows: r,
    lateBody: a,
    measuresAgain: d = !1,
    keptForRequest: t,
  },
) {
  let u = O(null),
    S = O(null),
    C = LM(),
    m = Ke(),
    { rows: X } = gs(m),
    D = gl(),
    { subscribeLayout: P } = Se(bu),
    [B, Z] = _(null),
    [q, ee] = _(!0),
    l = B?.contentKey === s ? B : null,
    c = l?.columns ?? Math.max(we, m.columns - fe),
    N = oe(
      () =>
        n
          ? It(
              Vc(e, Math.max(1, c), "wrap"),
              `
`,
            ) + 1
          : 0,
      [n, e, c],
    ),
    [H, ne] = _(null),
    U = H !== null && H.contentKey === s && H.columns === c ? H.start : 0,
    [h, L] = _(() => (t?.has("bare") === !0 ? "bare" : "unsettled")),
    te = l === null && h === "standing" && B !== null ? B.fit : (l?.fit ?? null),
    W = n && a === "pending",
    {
      offersStanding: f,
      isStandingHeld: re,
      room: E,
      settles: v,
    } = n
      ? ye(te, N, W && h === "unsettled" ? "standing" : h)
      : { offersStanding: !0, isStandingHeld: !1, room: N, settles: null },
    le = kr(n && h === "unsettled" ? ry : null);
  if (n && h === "unsettled") {
    if (v !== null && l !== null && a === void 0) L(v);
    else if (le) L(f ? "standing" : "bare");
  }
  let K = re || W,
    [M, se] = _(() => t?.has("held") ?? !1),
    [ae, de] = _(!1);
  if (n && h === "standing" && (l !== null || W) && K && !M) se(!0), de(W);
  let ie = K || M;
  St(() => {
    if (t === void 0) return;
    if (M) t.keep("held");
    if (h === "bare") t.keep("bare");
  }, [t, M, h]);
  let w = oe(
      () =>
        n && o
          ? fcn(e, c, Math.min(E, r ?? E), U)
          : { text: e, hiddenRows: 0, hiddenAbove: 0, nextStart: 0 },
      [n, o, e, c, E, r, U],
    ),
    A = (f ? l?.fit.chromeWith : l?.fit.chromeWithout) ?? null,
    ue = n && l !== null && A !== null ? Math.max(0, A + x + l.fit.overdraw - l.fit.available) : 0,
    G = w.nextStart,
    me = be(() => ne({ contentKey: s, columns: c, start: G }), [s, c, G]),
    j = Or(() => {
      if (!n || u.current === null || S.current === null) return;
      let y = C?.box.current ?? u.current;
      while (C === null && y.parentNode !== void 0) y = y.parentNode;
      let g = co(u.current).height;
      if (g === 0) return;
      let R = co(y).height,
        F = R - g;
      if (F <= 0) {
        if (d) ee(!1);
        return;
      }
      let I = D ? (C?.rows ?? X) : Q(y, m.rows, C?.reserve ?? YV),
        z = RO(u.current, y),
        Y = co(S.current),
        p = {
          contentKey: s,
          text: e,
          columns: Y.width,
          terminalRows: m.rows,
          terminalColumns: m.columns,
        },
        ce =
          w.hiddenRows + w.hiddenAbove === 0
            ? N
            : It(
                w.text,
                `
`,
              ) + 1;
      Z((i) => {
        let b =
            i !== null &&
            i.contentKey === p.contentKey &&
            i.columns === p.columns &&
            i.terminalRows === p.terminalRows &&
            i.terminalColumns === p.terminalColumns
              ? i.fit
              : { available: I, chromeWithout: null, chromeWith: null, overdraw: 0 },
          T = Math.max(
            i?.text === e && i.columns === p.columns ? i.fit.overdraw : 0,
            c === p.columns ? Y.height - ce : 0,
          ),
          he = f ? b.chromeWith : b.chromeWithout,
          k = Math.min(g, x + T),
          J = (D ? z + k : R - z - g + k) <= I && (b !== i?.fit || i.isBodyOnScreen);
        if (
          b === i?.fit &&
          he === F &&
          b.available === I &&
          b.overdraw === T &&
          i.isBodyOnScreen === J
        )
          return i;
        return {
          ...p,
          isBodyOnScreen: J,
          fit: {
            ...b,
            available: I,
            overdraw: T,
            chromeWith: f ? F : b.chromeWith,
            chromeWithout: f ? b.chromeWithout : F,
          },
        };
      });
    });
  return (
    St(() => (j(), P(j)), [P, q]),
    Za(
      (y, g) => {
        if (g.wheelUp || g.wheelDown) return !1;
        if (t !== void 0 && !f) t.keep("bare");
        return (L((R) => (R === "unsettled" ? (f ? "standing" : "bare") : R)), !1);
      },
      { isActive: n && h === "unsettled" },
    ),
    {
      text: w.text,
      hiddenRows: w.hiddenRows,
      hiddenAbove: w.hiddenAbove,
      showNextRows: me,
      offersStanding: f,
      isStandingHeld: ie,
      isHeldForGood: M,
      isHeldOverLateBody: ae,
      isMeasured:
        v !== null && l !== null && l.terminalRows === m.rows && l.terminalColumns === m.columns,
      fitsScreen:
        v !== null &&
        l !== null &&
        l.terminalRows === m.rows &&
        l.terminalColumns === m.columns &&
        ((f ? l.fit.chromeWith : l.fit.chromeWithout) ?? Number.POSITIVE_INFINITY) +
          Math.min(N, E) +
          l.fit.overdraw <=
          l.fit.available,
      box: u,
      textBox: S,
      columns: c,
      shortRows: ue,
      isBodyOnScreen: l?.isBodyOnScreen ?? null,
    }
  );
}
function O1() {
  let e = O(null),
    n = Ke(),
    o = LM()?.reserve ?? YV,
    s = Se(mAe);
  function r() {
    if (e.current === null) return null;
    let d = s?.() ?? null;
    return d === null ? Q(e.current, n.rows, o, !0) : d + co(e.current).height;
  }
  let a = Ko(r);
  return {
    box: e,
    rows: a ?? n.rows - o,
    rowsNow: () => r() ?? n.rows - o,
    isCutFromTheBottom: s !== null,
  };
}
function Q(e, n, o, s = !1) {
  let r = 0,
    a = e;
  while (a.parentNode !== void 0) {
    let d = a.parentNode;
    if ((d.style.overflowY ?? d.style.overflow) === "scroll") {
      let t =
        co(d).height -
        (d.yogaNode?.getComputedPadding(1) ?? 0) -
        (d.yogaNode?.getComputedPadding(3) ?? 0);
      return Math.min(t, n - YV) - r;
    }
    for (let t of d.childNodes.slice(d.childNodes.indexOf(a) + 1))
      if (t.nodeName !== "#text" && t.style.position !== "absolute" && !(t.style.flexGrow ?? 0))
        r +=
          co(t).height +
          (s
            ? (t.yogaNode?.getComputedMargin(1) ?? 0) + (t.yogaNode?.getComputedMargin(3) ?? 0)
            : 0);
    a = d;
  }
  return n - Math.max(o, YV + r);
}
function fle(e) {
  let { columns: n, rows: o } = Ke(),
    [s, r] = _({ columns: n, rows: o, overflow: -1 / 0 }),
    a = s.columns === n && s.rows === o,
    { subscribeFrames: d } = Se(bu),
    t = Or(() => {
      if (!a) r({ columns: n, rows: o, overflow: -1 / 0 });
      else if (e > s.overflow) r({ columns: n, rows: o, overflow: e });
    });
  return (St(() => d(t), [d]), Ai() ? e : Math.max(e, a ? s.overflow : -1 / 0));
}
export { fcn, BRt, rAe, O1, fle };
