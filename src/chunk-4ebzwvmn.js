// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Xa, ne, N6, Jae } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rd } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { mc } from "/$bunfs/root/chunk-v8tvdgmb.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { vlo } from "/$bunfs/root/chunk-gex1cjhc.js";
import { EAe, TP, oms, g, n, NM, Ci, kr } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { wC } from "/$bunfs/root/chunk-7tegzmrq.js";
import { i2 } from "/$bunfs/root/chunk-d00s86y0.js";
import { Gn } from "/$bunfs/root/chunk-wepv0qt2.js";
import { QPe, Ld } from "/$bunfs/root/chunk-x38cttzz.js";
import { Jl } from "/$bunfs/root/chunk-gtqys1d1.js";
import { LM } from "/$bunfs/root/chunk-qvjv3b6y.js";
import { ry, Ki, id, f2, vP } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Bf, be, D, Or, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
import { isDeepStrictEqual as eo } from "util";
class Ue extends Map {
  first;
  last;
  constructor(t) {
    let o = [],
      i,
      f,
      c,
      u = 0;
    for (let l of t) {
      let s = { value: l.value, previous: c, next: void 0, index: u };
      if (c) c.next = s;
      (i ||= s), (f = s), o.push([l.value, s]), u++, (c = s);
    }
    super(o);
    (this.first = i), (this.last = f);
  }
}
function Ge(t) {
  let { visibleFromIndex: o, visibleToIndex: i } = t;
  return t.moreRows === "slotEach"
    ? { from: o > 0 ? o + 1 : o, to: i < t.optionMap.size ? i - 1 : i }
    : { from: o, to: i };
}
function Yn(t) {
  let o = t.focusedValue === void 0 ? void 0 : t.optionMap.get(t.focusedValue)?.index,
    { from: i, to: f } = Ge(t),
    c = o === void 0 ? 0 : o < i ? -1 : o >= f ? 1 : 0;
  return c === 0 || t.moreRows !== "slotEach"
    ? t
    : { ...t, visibleFromIndex: t.visibleFromIndex + c, visibleToIndex: t.visibleToIndex + c };
}
function He(t, o, i) {
  return (t * o < 0 || t === 1 / 0 ? t : t % (2 * i)) + o;
}
var no = (t, o) => {
    let i = Yn(to(t, o)),
      f =
        (o.type === "set-focus" ? o.overshoot : void 0) ??
        (i.focusedValue === t.focusedValue ? i.overshoot : 0);
    return f === i.overshoot ? i : { ...i, overshoot: f };
  },
  to = (t, o) => {
    let i = Ge(t),
      { size: f } = t.optionMap,
      c = t.moreRows === "slotEach" ? i.to - i.from : t.visibleOptionCount;
    switch (o.type) {
      case "focus-next-option": {
        if (t.focusedValue === void 0) return t;
        let u = t.optionMap.get(t.focusedValue);
        if (!u) return t;
        if (t.overshoot < 0 || (!u.next && o.stopsAtLastRow))
          return { ...t, overshoot: He(t.overshoot, 1, f) };
        let l = u.next || t.optionMap.first;
        if (!l) return t;
        if (!u.next && l === t.optionMap.first)
          return {
            ...t,
            focusedValue: l.value,
            visibleFromIndex: 0,
            visibleToIndex: t.visibleOptionCount,
          };
        if (!(l.index >= t.visibleToIndex)) return { ...t, focusedValue: l.value };
        let h = Math.min(t.optionMap.size, t.visibleToIndex + 1),
          a = h - t.visibleOptionCount;
        return { ...t, focusedValue: l.value, visibleFromIndex: a, visibleToIndex: h };
      }
      case "focus-previous-option": {
        if (t.focusedValue === void 0) return t;
        let u = t.optionMap.get(t.focusedValue);
        if (!u) return t;
        if (t.overshoot > 0 || (!u.previous && o.holdsFirstRow))
          return { ...t, overshoot: He(t.overshoot, -1, f) };
        let l = u.previous || t.optionMap.last;
        if (!l) return t;
        if (!u.previous && l === t.optionMap.last) {
          let y = t.optionMap.size,
            p = Math.max(0, y - t.visibleOptionCount);
          return { ...t, focusedValue: l.value, visibleFromIndex: p, visibleToIndex: y };
        }
        if (!(l.index <= t.visibleFromIndex)) return { ...t, focusedValue: l.value };
        let h = Math.max(0, t.visibleFromIndex - 1),
          a = h + t.visibleOptionCount;
        return { ...t, focusedValue: l.value, visibleFromIndex: h, visibleToIndex: a };
      }
      case "focus-next-page": {
        if (t.focusedValue === void 0) return t;
        let u = t.optionMap.get(t.focusedValue);
        if (!u) return t;
        let l = Math.min(t.optionMap.size - 1, u.index + c),
          s = t.optionMap.first;
        while (s && s.index < l)
          if (s.next) s = s.next;
          else break;
        if (!s) return t;
        let h = Math.min(t.optionMap.size, s.index + 1),
          a = Math.max(0, h - t.visibleOptionCount);
        return {
          ...t,
          focusedValue: s.value,
          visibleFromIndex: a,
          visibleToIndex: h,
          overshoot: 0,
        };
      }
      case "focus-previous-page": {
        if (t.focusedValue === void 0) return t;
        let u = t.optionMap.get(t.focusedValue);
        if (!u) return t;
        let l = Math.max(0, u.index - c),
          s = t.optionMap.first;
        while (s && s.index < l)
          if (s.next) s = s.next;
          else break;
        if (!s) return t;
        let h = Math.max(0, s.index),
          a = Math.min(t.optionMap.size, h + t.visibleOptionCount);
        return {
          ...t,
          focusedValue: s.value,
          visibleFromIndex: h,
          visibleToIndex: a,
          overshoot: 0,
        };
      }
      case "reset":
        return { ...o.state, overshoot: t.overshoot };
      case "scroll-viewport": {
        let u = Math.min(
          Math.max(0, t.optionMap.size - t.visibleOptionCount),
          Math.max(0, t.visibleFromIndex + o.delta),
        );
        if (u === t.visibleFromIndex) return t;
        let l = Math.min(t.optionMap.size, u + t.visibleOptionCount),
          s = t.focusedValue === void 0 ? void 0 : t.optionMap.get(t.focusedValue),
          h = { ...t, visibleFromIndex: u, visibleToIndex: l },
          { from: a, to: y } = Ge(h);
        while (s?.next && s.index < a) s = s.next;
        while (s?.previous && s.index >= y) s = s.previous;
        return { ...h, focusedValue: s?.value };
      }
      case "set-focus": {
        if (t.focusedValue === o.value) return t;
        let u = t.optionMap.get(o.value);
        if (!u) return t;
        if (u.index >= t.visibleFromIndex && u.index < t.visibleToIndex)
          return { ...t, focusedValue: o.value };
        let l, s;
        if (u.index < t.visibleFromIndex)
          (l = u.index), (s = Math.min(t.optionMap.size, l + t.visibleOptionCount));
        else
          (s = Math.min(t.optionMap.size, u.index + 1)),
            (l = Math.max(0, s - t.visibleOptionCount));
        return { ...t, focusedValue: o.value, visibleFromIndex: l, visibleToIndex: s };
      }
    }
  },
  Xn = ({
    visibleOptionCount: t,
    options: o,
    initialFocusValue: i,
    currentViewport: f,
    focusAtMiddle: c = !1,
    moreRows: u = "none",
  }) => {
    let l = typeof t === "number" ? Math.min(t, o.length) : o.length,
      s = { slotEach: 3, slotShared: 3, linesKept: 1, none: 1 },
      h = l < o.length && l >= s[u] ? u : "none",
      a = h === "slotShared" ? l - 1 : l,
      y = new Ue(o),
      p = i !== void 0 && y.get(i),
      W = p ? i : y.first?.value,
      m = 0,
      b = a;
    if (p) {
      let C = p.index;
      if (c)
        (m = Math.max(0, Math.min(C - (a > 2 ? Math.floor(a / 2) : 0), y.size - a))),
          (b = Math.min(y.size, m + a));
      else if (f)
        if (C >= f.visibleFromIndex && C < f.visibleToIndex) {
          if (((m = f.visibleFromIndex), (b = Math.min(y.size, m + a)), C >= b))
            (b = Math.min(y.size, C + 1)), (m = Math.max(0, b - a));
          if (b - m < a) m = Math.max(0, b - a);
        } else if (C < f.visibleFromIndex) {
          if (((m = C), (b = Math.min(y.size, m + a)), b - m < a)) m = Math.max(0, b - a);
        } else (b = Math.min(y.size, C + 1)), (m = Math.max(0, b - a));
      else if (C >= a) (b = Math.min(y.size, C + 1)), (m = Math.max(0, b - a));
      (m = Math.max(0, Math.min(m, y.size - 1))), (b = Math.min(y.size, Math.max(a, b)));
    }
    return Yn({
      optionMap: y,
      visibleOptionCount: a,
      focusedValue: W,
      visibleFromIndex: m,
      visibleToIndex: b,
      moreRows: h,
      overshoot: 0,
    });
  };
function rdr({
  visibleOptionCount: t = 5,
  moreRows: o,
  options: i,
  onFocus: f,
  focusValue: c,
  scrollFocusToMiddleOnOptionsChange: u = !1,
  stopsAtLastRow: l = !1,
  holdsFirstRow: s = !1,
}) {
  let [h, a, y] = Jl(() =>
      Xn({ visibleOptionCount: t, moreRows: o, options: i, initialFocusValue: c }),
    ),
    p = be(
      (A) => {
        a((G) => no(G, A));
      },
      [a],
    ),
    W = Or((A) => f?.(A)),
    m = O(void 0),
    [b, C] = _(i),
    [F, T] = _(t),
    [N, I] = _(o),
    Y = i !== b && !eo(i, b),
    z = t !== F || o !== N;
  if (Y || z) {
    let A = y();
    if (
      (p({
        type: "reset",
        state: Xn({
          visibleOptionCount: t,
          moreRows: o,
          options: i,
          initialFocusValue: Y ? (c ?? A.focusedValue) : (A.focusedValue ?? c),
          currentViewport: {
            visibleFromIndex: A.visibleFromIndex,
            visibleToIndex: A.visibleToIndex,
          },
          focusAtMiddle: Y && u,
        }),
      }),
      Y)
    )
      C(i);
    if (z) T(t), I(o);
  }
  let w = be(
      (A) => {
        p(A);
        let G = Rn(y().focusedValue, i);
        if (G !== void 0 && G !== m.current) (m.current = G), f?.(G);
      },
      [p, y, i, f],
    ),
    H = be(() => {
      w({ type: "focus-next-option", stopsAtLastRow: l });
    }, [w, l]),
    E = be(() => {
      w({ type: "focus-previous-option", holdsFirstRow: s });
    }, [w, s]),
    K = be(() => {
      w({ type: "focus-next-page" });
    }, [w]),
    x = be(() => {
      w({ type: "focus-previous-page" });
    }, [w]),
    M = be(
      (A) => {
        let G = y().visibleFromIndex;
        return (w({ type: "scroll-viewport", delta: A }), y().visibleFromIndex !== G);
      },
      [w, y],
    ),
    re = be(
      (A, G = 0) => {
        if (A !== void 0) w({ type: "set-focus", value: A, overshoot: G });
      },
      [w],
    ),
    ue = Ge(h),
    me = oe(() => i.map((A, G) => ({ ...A, index: G })).slice(ue.from, ue.to), [i, ue.from, ue.to]),
    fe = oe(() => Rn(h.focusedValue, i), [h.focusedValue, i]),
    Fe = be(() => Rn(y().focusedValue, i), [y, i]);
  return (
    D(() => {
      if (fe === void 0) {
        m.current = void 0;
        return;
      }
      if (fe !== m.current) (m.current = fe), W(fe);
    }, [fe]),
    D(() => {
      if (c !== void 0) p({ type: "set-focus", value: c });
    }, [c, p]),
    {
      focusedValue: fe,
      getFocusedValue: Fe,
      visibleFromIndex: ue.from,
      visibleToIndex: ue.to,
      moreRows: h.moreRows,
      visibleOptions: me,
      focusNextOption: H,
      focusPreviousOption: E,
      focusNextPage: K,
      focusPreviousPage: x,
      focusOption: re,
      scrollViewport: M,
      options: i,
    }
  );
}
function Rn(t, o) {
  if (t === void 0) return;
  if (o.some((i) => i.value === t)) return t;
  return o[0]?.value;
}
function yle() {
  let t = !LM()?.takesUnusedKeys;
  return (o) => o.key || oms(o, t);
}
V();
function Fd(t = ry) {
  let o = Ci(),
    i = Dk();
  return be(() => id(o, i(), t), [o, i, t]);
}
function Dk() {
  let [t] = _(Date.now),
    o = vP(t);
  return be(() => o(t), [o, t]);
}
function Lk(t, o = ry) {
  let i = kr(o, t);
  return { remountKey: i ? "settled" : "held", settled: i };
}
function Q2t() {
  let [t, o] = _(0),
    i = be(() => o((f) => f + 1), []);
  return { epoch: t, noteAttempt: i };
}
function va() {
  let t = Ci(),
    o = O(null),
    { epoch: i, noteAttempt: f } = Q2t(),
    c = be((l = ry) => o.current !== null && f2(t, o.current, l), [t]),
    u = be(() => {
      (o.current = Date.now()), f();
    }, [f]);
  return { refusedWithin: c, noteRefused: u, epoch: i };
}
function Wo(vr) {
  return String(vr.value);
}
function zo() {
  return null;
}
function Lo() {
  return null;
}
function jo() {
  return "";
}
function _o() {
  return null;
}
function Uo() {
  return "";
}
function Go() {
  return "";
}
function Ho() {
  return null;
}
function qo() {
  return null;
}
function Jo() {
  return null;
}
function Qo() {
  return "";
}
function Xo() {
  return "";
}
function Yo() {
  return "";
}
function Zo() {
  return "";
}
function er() {
  return null;
}
function nr() {
  return null;
}
function tr() {
  return null;
}
function or(br) {
  return br.type !== "input";
}
function rr() {
  return "";
}
function ir(xr, hr) {
  return xr - hr;
}
function ur(gr) {
  return String(gr + 1);
}
function sr() {
  return null;
}
function lr() {
  return "";
}
function ar() {
  return null;
}
function fr() {
  return null;
}
function ae(t) {
  let c = v(3),
    [o, i] = _(t),
    f = O(t),
    u;
  if (c[0] === R)
    (u = (l) => {
      (f.current = l(f.current)), i(f.current);
    }),
      (c[0] = u);
  else u = c[0];
  let s = u,
    h;
  if (c[1] !== o) (h = [o, f, s]), (c[1] = o), (c[2] = h);
  else h = c[2];
  return h;
}
function Ke() {
  return ae("");
}
function Kn(t) {
  if (t.length <= 1) return t[0] ?? "";
  if (t.length === 2) return `${t[0]} or ${t[1]}`;
  return `${t.slice(0, -1).join(", ")}, or ${t.at(-1)}`;
}
var Mn = 300;
function so(t) {
  return ` \u2026 +${t} more characters`;
}
function et(t) {
  if (t.length <= Mn) return t;
  let o = Xa(t, Mn);
  if (o === t) return t;
  let i = [...t].length - Mn;
  return o + so(i);
}
function kt(t, o, i) {
  let l = v(22),
    f = o === void 0 ? ry : o,
    c = Ci(),
    u = Fd(f),
    s;
  if (l[0] !== t || l[1] !== c || l[2] !== u || l[3] !== f)
    (s = t === void 0 ? u : () => id(c, t(), f)),
      (l[0] = t),
      (l[1] = c),
      (l[2] = u),
      (l[3] = f),
      (l[4] = s);
  else s = l[4];
  let h = s,
    a;
  if (l[5] !== c || l[6] !== h || l[7] !== i)
    (a = () => {
      let y = i();
      return h() || (y !== void 0 && f2(c, y, Ki));
    }),
      (l[5] = c),
      (l[6] = h),
      (l[7] = i),
      (l[8] = a);
  else a = l[8];
  let p = a,
    { refusedWithin: W, noteRefused: m } = va(),
    b;
  if (l[9] !== p || l[10] !== m || l[11] !== W || l[12] !== f)
    (b = () => {
      if (p() || W(f)) {
        return (m(), !0);
      }
      return !1;
    }),
      (l[9] = p),
      (l[10] = m),
      (l[11] = W),
      (l[12] = f),
      (l[13] = b);
  else b = l[13];
  let C = b,
    F;
  if (l[14] !== p || l[15] !== m || l[16] !== W || l[17] !== f)
    (F = () => {
      if (!p() && !W(f)) {
        return !1;
      }
      return (m(), !0);
    }),
      (l[14] = p),
      (l[15] = m),
      (l[16] = W),
      (l[17] = f),
      (l[18] = F);
  else F = l[18];
  let T = F,
    N;
  if (l[19] !== C || l[20] !== T)
    (N = { refuse: C, refuseCharacter: T }), (l[19] = C), (l[20] = T), (l[21] = N);
  else N = l[21];
  return N;
}
function Bn(t) {
  return t.superKey && !t.ctrl && !t.meta && t.shortcutKey.length === 1;
}
function Wn(t, o, i, f) {
  let c = t.rawEndedWithFocusTail ? t.text.replace(/\[[IO]$/, "") : t.text;
  if (c === "") return;
  t.preventDefault();
  let u = i.current + c;
  if (o.onChange(u) === !1) return;
  f(() => u);
}
function KMe({
  options: t,
  onChange: o,
  onFocus: i,
  onCancel: f,
  isDisabled: c = !1,
  disableSelection: u = !1,
  defaultValue: l,
  refuseInput: s,
  refuseStrayText: h = !1,
  repeatsOptionsOnRefusal: a = !1,
  holdsFirstRow: y = !1,
  onUpFromFirstItem: p,
  headings: W,
  drawLabels: m = !1,
  hidePromptWhileDisabled: b = !1,
  stopsAtLastRow: C = !1,
  onOpenEditor: F,
}) {
  let [T, N, I] = Ke(),
    [Y, z] = _(null),
    w = O(null),
    { refusedWithin: H, noteRefused: E } = va(),
    K = vlo(),
    [x, M, re] = ae(null),
    ue = O(0),
    me = t.map((d) => String(d.value)).join("\x00"),
    [fe, Fe] = _(me);
  if (fe !== me) Fe(me), re(() => null), I(() => "");
  let [A, G, ve] = ae(null);
  if (fe !== me && A !== null) ve(() => null), I(() => "");
  let k = A && t[A.index - 1]?.type === "input" ? t[A.index - 1] : null,
    We = O(null);
  wC(We, !c), mc("select", !!f && !c);
  let ye = (d) => {
    if (u) return;
    if (k) {
      if (d === "" && !k.screenReaderEmptySubmit) {
        z("Enter some text, or Escape for the list.");
        return;
      }
      if (o?.(k.value) === !1) return;
      I(() => ""), ve(() => null);
      return;
    }
    let U = Number.parseInt(d, 10);
    if (!Number.isFinite(U) || U < 1 || U > t.length) {
      z(
        t.length === 0
          ? `"${d}" isn't an option. Nothing to select.`
          : `"${d}" isn't an option. Enter a number between 1 and ${t.length}.`,
      ),
        I(() => "");
      return;
    }
    let J = L(t, U - 1);
    if (J.disabled) {
      z(`Option ${U} is disabled.`), I(() => "");
      return;
    }
    if (J.type === "input") {
      ve(() => ({ index: U })), re(() => null);
      let P = J.initialValue ?? "";
      I(() => P), J.onChange(P), i?.(J.value);
      return;
    }
    if (o?.(J.value) === !1) return;
    I(() => ""), re(() => null);
  };
  D(
    () => () => {
      G.current = null;
    },
    [G],
  ),
    Gn(
      "chat:externalEditor",
      () => {
        let d = G.current;
        if (d === null || !k || !F) return;
        F(N.current, (U) => {
          if (G.current !== d) return;
          if (k.onChange(U) === !1) return;
          I(() => U);
        });
      },
      { context: "Chat", isActive: !c && !u && !!F && k !== null },
    );
  let Te = yle(),
    { refusedWithin: an, noteRefused: zn } = va(),
    fn = (d) => {
      if (c) return;
      if (d.key === "escape" && d.name === "escape") {
        if ((d.preventDefault(), k)) {
          if (k.onChange(k.initialValue ?? "") === !1) return;
          ve(() => null), I(() => "");
          let P = t.find((Q) => Q.type !== "input") ?? t[0];
          if (P) i?.(P.value);
          return;
        }
        f?.();
        return;
      }
      if (u) {
        if (h && (TP(d) || Bn(d))) q();
        return;
      }
      if (d.key === "return" && d.name === "return") {
        if ((d.preventDefault(), ee() && w.current !== "digit")) return;
        if (w.current !== null) {
          (w.current = null),
            I(() => ""),
            re(() => null),
            z(`Nothing was chosen. Enter a number between 1 and ${t.length}.`),
            E();
          return;
        }
        if (k || N.current.length > 0) {
          ye(N.current);
          return;
        }
        if (K && M.current !== null) ye(String(M.current + 1));
        else if (a) {
          if (!an()) {
            let P = `Enter a number between 1 and ${t.length}.`,
              Q = `Nothing was chosen. ${P}`;
            z((le) => (le === Q ? P : Q));
          }
          zn();
        }
        return;
      }
      if ((d.key === "backspace" || d.key === "delete") && d.name === d.key) {
        d.preventDefault();
        let P = N.current,
          Q = ne(P, P.length - 1);
        if (k && k.onChange(Q) === !1) return;
        I(() => Q);
        return;
      }
      if (K && !k && G.current === null && (d.name === "up" || d.name === "down")) {
        if ((d.preventDefault(), ee())) return;
        (w.current = null), z(null), I(() => "");
        let P = t.length;
        if (P === 0) return;
        let Q = M.current,
          le = d.name === "down" ? 1 : -1;
        if (y && le === -1 && Q === 0) p?.();
        let ze = Q === null ? 0 : ue.current,
          Le = ze * le < 0 || (le === 1 ? C && Q === P - 1 : y && (Q ?? 0) === 0);
        ue.current = Le ? He(ze, le, P) : 0;
        let Ve = Le ? (Q ?? 0) : Q === null ? (le === 1 ? 0 : P - 1) : (Q + le + P) % P;
        re(() => Ve);
        let de = t[Ve];
        if (de) i?.(de.value);
        return;
      }
      if (k) {
        if ((d.preventDefault(), TP(d))) {
          let P = N.current + d.key;
          if (k.onChange(P) === !1) return;
          I(() => P);
        }
        return;
      }
      let U = N6(Te(d)),
        J = h && (d.ctrl || d.meta || d.superKey);
      if (/^[0-9]$/.test(U) && !J) {
        if ((d.preventDefault(), w.current !== null)) return;
        if (ee()) {
          if (h) (w.current = H() ? "text" : "digit"), z(null);
          return;
        }
        z(null), I((P) => P + U), re(() => null);
      } else if (h && (TP(d) || Bn(d))) d.preventDefault(), q();
    };
  function q() {
    (w.current = "text"), z(null), I(() => ""), re(() => null), E();
  }
  function ee() {
    if (s?.()) return !0;
    if (!H()) return !1;
    return (E(), !0);
  }
  function se(d) {
    if (!u && k) Wn(d, k, N, I);
    else if (h) q();
  }
  let S = k
      ? `Enter text for option ${A?.index} (${i2(k.label)}), or Escape for the list: ${Ld(QPe(T))}`
      : t.length === 0
        ? `Nothing to select${f ? ". Escape to cancel" : ""}: ${T}`
        : `Select with numbers [1-${t.length}]${K ? " or up / down arrow keys" : ""}. Then ${Kn(["Enter to submit", ...(f ? ["Escape to cancel"] : [])])}: ${T}`,
    cn = NM({ line: 0, column: ie(S), active: !c && !u && x === null, visible: !0 });
  return r(g, {
    ref: We,
    flexDirection: "column",
    ...(c ? {} : { tabIndex: 0, onKeyDown: fn, onPaste: se }),
    children: [
      t.map((d, U) =>
        r(
          Bf,
          {
            children: [
              W?.get(U),
              e(Be, {
                index: U + 1,
                option: d,
                selected: l !== void 0 && d.value === l,
                focused: x === U && !c && !u,
                drawLabel: m,
              }),
            ],
          },
          String(d.value),
        ),
      ),
      W?.get(t.length),
      Y && e(n, { children: Y }),
      Y &&
        a &&
        !u &&
        t.map((d, U) => e(Be, { index: U + 1, option: d, focused: !1 }, String(d.value))),
      !u && !(c && b) && e(g, { ref: cn, children: e(n, { children: S }) }),
    ],
  });
}
function wps(t) {
  let p = v(108),
    {
      options: o,
      defaultValue: i,
      onChange: f,
      onSubmit: c,
      onFocus: u,
      onCancel: l,
      isDisabled: s,
      submitButtonText: h,
      refuseInput: a,
      onOpenEditor: y,
    } = t,
    W;
  if (p[0] !== i) (W = i === void 0 ? [] : i), (p[0] = i), (p[1] = W);
  else W = p[1];
  let m = W,
    b = s === void 0 ? !1 : s,
    [C, F, T] = Ke(),
    [N, I] = _(null),
    Y;
  if (p[2] === R) (Y = vlo()), (p[2] = Y);
  else Y = p[2];
  let z = Y,
    [w, H, E] = ae(null),
    [K, x, M] = ae(null),
    re;
  if (p[3] !== o) (re = o.map(Wo).join("\x00")), (p[3] = o), (p[4] = re);
  else re = p[4];
  let ue = re,
    [me, fe] = _(ue);
  if (me !== ue) fe(ue), E(zo), M(Lo), T(jo);
  let Fe;
  if (p[5] !== m || p[6] !== o)
    (Fe = () => new Set(o.flatMap((A, G) => (!A.disabled && m.includes(A.value) ? [G] : [])))),
      (p[5] = m),
      (p[6] = o),
      (p[7] = Fe);
  else Fe = p[7];
  let ve = Fe,
    [k, We] = _(null),
    ye = O(!1),
    Te = O(!1),
    an;
  if (p[8] !== c || p[9] !== k)
    (an = () => {
      if (k !== null) {
        let zn = [...k];
        We(null), (ye.current = !1), c?.(zn);
      }
    }),
      (p[8] = c),
      (p[9] = k),
      (p[10] = an);
  else an = p[10];
  let fn;
  if (p[11] !== k) (fn = [k]), (p[11] = k), (p[12] = fn);
  else fn = p[12];
  D(an, fn);
  let [q, ee, se] = ae(null);
  if (me !== ue && q !== null) se(_o), T(Uo);
  let S = q && o[q.index - 1]?.type === "input" ? o[q.index - 1] : null,
    cn = O(null);
  wC(cn, !b), mc("multi-select", !!l && !b);
  let d;
  if (p[13] !== f || p[14] !== T || p[15] !== E || p[16] !== se || p[17] !== M)
    (d = (U) => {
      if (((ye.current = !0), f?.([...U]) === !1)) {
        ye.current = !1;
        return;
      }
      We(U), T(Go), se(Ho), E(qo), M(Jo);
    }),
      (p[13] = f),
      (p[14] = T),
      (p[15] = E),
      (p[16] = se),
      (p[17] = M),
      (p[18] = d);
  else d = p[18];
  let J = d,
    P;
  if (
    p[19] !== m ||
    p[20] !== J ||
    p[21] !== S ||
    p[22] !== q ||
    p[23] !== u ||
    p[24] !== o ||
    p[25] !== T ||
    p[26] !== E ||
    p[27] !== se ||
    p[28] !== M
  )
    (P = (Q) => {
      if (S && q) {
        if (Q === "") {
          I("Enter some text, or Escape for the list.");
          return;
        }
        J([...q.stashed, S.value]);
        return;
      }
      let le = Q.trim();
      if (le === "") {
        J(m);
        return;
      }
      let ze = le.split(/[\s,]+/).filter(Boolean);
      if (ze.length === 0) {
        J(m);
        return;
      }
      let Le = new Set();
      let Ve = [];
      let de = null;
      for (const dn of ze) {
        if (!/^\d+$/.test(dn)) {
          I(
            `"${dn}" isn't an option. Enter numbers between 1 and ${o.length}, comma- or space-separated.`,
          ),
            T(Qo);
          return;
        }
        let Ie = Number.parseInt(dn, 10);
        if (Le.has(Ie)) {
          continue;
        }
        if ((Le.add(Ie), Ie < 1 || Ie > o.length)) {
          I(
            `"${dn}" isn't an option. Enter numbers between 1 and ${o.length}, comma- or space-separated.`,
          ),
            T(Xo);
          return;
        }
        let pn = L(o, Ie - 1);
        if (pn.disabled) {
          I(`Option ${Ie} is disabled.`), T(Yo);
          return;
        }
        if (pn.type === "input") {
          if (de) {
            I("Only one free-text option can be included per selection."), T(Zo);
            return;
          }
          de = { index: Ie, opt: pn };
          continue;
        }
        Ve.push(pn.value);
      }
      if (de?.opt) {
        se(() => ({ index: de.index, stashed: Ve, raw: le })), E(er), M(nr);
        let Ct = de.opt.initialValue ?? "";
        T(() => Ct), de.opt.onChange(Ct), u?.(de.opt.value);
        return;
      }
      J(Ve);
    }),
      (p[19] = m),
      (p[20] = J),
      (p[21] = S),
      (p[22] = q),
      (p[23] = u),
      (p[24] = o),
      (p[25] = T),
      (p[26] = E),
      (p[27] = se),
      (p[28] = M),
      (p[29] = P);
  else P = p[29];
  let mn = P,
    At,
    Pt;
  if (p[30] !== ee)
    (At = () => () => {
      ee.current = null;
    }),
      (Pt = [ee]),
      (p[30] = ee),
      (p[31] = At),
      (p[32] = Pt);
  else (At = p[31]), (Pt = p[32]);
  D(At, Pt);
  let Nt;
  if (p[33] !== F || p[34] !== S || p[35] !== ee || p[36] !== y || p[37] !== T)
    (Nt = () => {
      let $t = ee.current;
      if ($t === null || !S || !y) {
        return;
      }
      y(F.current, (Kt) => {
        if (ee.current !== $t) {
          return;
        }
        if (S.onChange(Kt) === !1) {
          return;
        }
        T(() => Kt);
      });
    }),
      (p[33] = F),
      (p[34] = S),
      (p[35] = ee),
      (p[36] = y),
      (p[37] = T),
      (p[38] = Nt);
  else Nt = p[38];
  const Ln = !b && !!y && S !== null;
  let Bt;
  if (p[39] !== Ln) (Bt = { context: "Chat", isActive: Ln }), (p[39] = Ln), (p[40] = Bt);
  else Bt = p[40];
  Gn("chat:externalEditor", Nt, Bt);
  let vn = yle(),
    Wt;
  if (
    p[41] !== F ||
    p[42] !== ve ||
    p[43] !== J ||
    p[44] !== H ||
    p[45] !== S ||
    p[46] !== q ||
    p[47] !== ee ||
    p[48] !== b ||
    p[49] !== vn ||
    p[50] !== l ||
    p[51] !== u ||
    p[52] !== o ||
    p[53] !== a ||
    p[54] !== T ||
    p[55] !== E ||
    p[56] !== se ||
    p[57] !== M ||
    p[58] !== mn ||
    p[59] !== x
  )
    (Wt = (j) => {
      if (b) {
        return;
      }
      if (j.key === "escape" && j.name === "escape") {
        if ((j.preventDefault(), q)) {
          let { raw: cr } = q;
          se(tr), T(() => cr);
          let zt = o.find(or) ?? o[0];
          if (zt) u?.(zt.value);
          return;
        }
        l?.();
        return;
      }
      if (j.key === "return" && j.name === "return") {
        if ((j.preventDefault(), Te.current)) {
          a?.(),
            (Te.current = !1),
            T(rr),
            I(
              "Part of that entry arrived before the list was ready \u2014 enter your selection again.",
            );
          return;
        }
        if (a?.()) {
          return;
        }
        if (ye.current) {
          return;
        }
        if (z && !S && F.current.length === 0 && x.current !== null) {
          let Lt = [...x.current].sort(ir);
          if (Lt.length === 0) J([]);
          else mn(Lt.map(ur).join(" "));
          return;
        }
        mn(F.current);
        return;
      }
      if ((j.key === "backspace" || j.key === "delete") && j.name === j.key) {
        j.preventDefault();
        let jn = F.current;
        let _n = ne(jn, jn.length - 1);
        if (S && S.onChange(_n) === !1) {
          return;
        }
        if ((T(() => _n), !S && jn !== _n)) M(sr);
        return;
      }
      if (z && !S && ee.current === null && (j.name === "up" || j.name === "down")) {
        if ((j.preventDefault(), a?.())) {
          return;
        }
        I(null), T(lr), (Te.current = !1);
        let bn = o.length;
        if (bn === 0) {
          return;
        }
        let jt = H.current;
        let _t =
          jt === null
            ? j.name === "down"
              ? 0
              : bn - 1
            : (jt + (j.name === "down" ? 1 : -1) + bn) % bn;
        E(() => _t);
        let Ut = o[_t];
        if (Ut) u?.(Ut.value);
        return;
      }
      if (z && !S && ee.current === null && H.current !== null && Jae(vn(j)) === " ") {
        if ((j.preventDefault(), a?.())) {
          return;
        }
        let je = H.current;
        let Gt = o[je];
        if (!Gt) {
          return;
        }
        if (Gt.disabled) {
          I(`Option ${je + 1} is disabled.`);
          return;
        }
        I(null),
          M((dr) => {
            let xn = new Set(dr ?? ve());
            if (xn.has(je)) xn.delete(je);
            else xn.add(je);
            return xn;
          });
        return;
      }
      if (S) {
        if ((j.preventDefault(), TP(j))) {
          let Ht = F.current + j.key;
          if (S.onChange(Ht) === !1) {
            return;
          }
          T(() => Ht);
        }
        return;
      }
      let qt = Jae(N6(vn(j)))
        .replace("\uFF0C", ",")
        .replace("\u3001", ",");
      if (/^[0-9, ]$/.test(qt)) {
        if ((j.preventDefault(), Te.current)) {
          a?.();
          return;
        }
        if (a?.()) {
          Te.current = !0;
          return;
        }
        I(null), T((pr) => pr + qt), E(ar), M(fr);
      }
    }),
      (p[41] = F),
      (p[42] = ve),
      (p[43] = J),
      (p[44] = H),
      (p[45] = S),
      (p[46] = q),
      (p[47] = ee),
      (p[48] = b),
      (p[49] = vn),
      (p[50] = l),
      (p[51] = u),
      (p[52] = o),
      (p[53] = a),
      (p[54] = T),
      (p[55] = E),
      (p[56] = se),
      (p[57] = M),
      (p[58] = mn),
      (p[59] = x),
      (p[60] = Wt);
  else Wt = p[60];
  let Un = Wt,
    Jt;
  if (p[61] !== F || p[62] !== S || p[63] !== T)
    (Jt = function hn(mr) {
      if (S) Wn(mr, S, F, T);
    }),
      (p[61] = F),
      (p[62] = S),
      (p[63] = T),
      (p[64] = Jt);
  else Jt = p[64];
  let hn = Jt,
    Qt;
  if (
    p[65] !== C ||
    p[66] !== m ||
    p[67] !== S ||
    p[68] !== q?.index ||
    p[69] !== l ||
    p[70] !== o.length ||
    p[71] !== h ||
    p[72] !== K
  )
    (Qt = S
      ? `Enter text for option ${q?.index} (${i2(S.label)}), or Escape for the list: ${Ld(QPe(C))}`
      : `Select with numbers [1-${o.length}] (comma- or space-separated for several)${z ? " or up / down arrow keys" : ""}. Then ${Kn([...(z ? ["Space to toggle"] : []), `Enter to ${h ?? "submit"}`, ...(m.length > 0 && K === null ? ["bare Enter for defaults"] : []), ...(l ? ["Escape to cancel"] : [])])}: ${C}`),
      (p[65] = C),
      (p[66] = m),
      (p[67] = S),
      (p[68] = q?.index),
      (p[69] = l),
      (p[70] = o.length),
      (p[71] = h),
      (p[72] = K),
      (p[73] = Qt);
  else Qt = p[73];
  let De = Qt,
    gn;
  if (p[74] !== De) (gn = ie(De)), (p[74] = De), (p[75] = gn);
  else gn = p[75];
  const Hn = !b && w === null;
  let Xt;
  if (p[76] !== gn || p[77] !== Hn)
    (Xt = { line: 0, column: gn, active: Hn, visible: !0 }),
      (p[76] = gn),
      (p[77] = Hn),
      (p[78] = Xt);
  else Xt = p[78];
  let qn = NM(Xt),
    Yt;
  if (p[79] !== m) (Yt = new Set(m)), (p[79] = m), (p[80] = Yt);
  else Yt = p[80];
  let _e = Yt,
    yn;
  if (p[81] !== Un || p[82] !== hn || p[83] !== b)
    (yn = b ? {} : { tabIndex: 0, onKeyDown: Un, onPaste: hn }),
      (p[81] = Un),
      (p[82] = hn),
      (p[83] = b),
      (p[84] = yn);
  else yn = p[84];
  let Tn;
  if (p[85] !== _e || p[86] !== w || p[87] !== b || p[88] !== o || p[89] !== K) {
    let we;
    if (p[91] !== _e || p[92] !== w || p[93] !== b || p[94] !== K)
      (we = (Jn, Qn) =>
        e(
          Be,
          {
            index: Qn + 1,
            option: Jn,
            selected: K ? K.has(Qn) : _e.has(Jn.value),
            focused: w === Qn && !b,
          },
          String(Jn.value),
        )),
        (p[91] = _e),
        (p[92] = w),
        (p[93] = b),
        (p[94] = K),
        (p[95] = we);
    else we = p[95];
    Tn = o.map(we);
    (p[85] = _e), (p[86] = w), (p[87] = b), (p[88] = o), (p[89] = K), (p[90] = Tn);
  } else Tn = p[90];
  let we;
  if (p[96] !== N) (we = N && e(n, { children: N })), (p[96] = N), (p[97] = we);
  else we = p[97];
  let In;
  if (p[98] !== De) (In = e(n, { children: De })), (p[98] = De), (p[99] = In);
  else In = p[99];
  let wn;
  if (p[100] !== qn || p[101] !== In)
    (wn = e(g, { ref: qn, children: In })), (p[100] = qn), (p[101] = In), (p[102] = wn);
  else wn = p[102];
  let Zt;
  if (p[103] !== yn || p[104] !== Tn || p[105] !== we || p[106] !== wn)
    (Zt = r(g, { ref: cn, flexDirection: "column", ...yn, children: [Tn, we, wn] })),
      (p[103] = yn),
      (p[104] = Tn),
      (p[105] = we),
      (p[106] = wn),
      (p[107] = Zt);
  else Zt = p[107];
  return Zt;
}
function Be(t) {
  let s = v(28),
    { index: o, option: i, selected: f, focused: c, drawLabel: u } = t,
    l = u === void 0 ? !1 : u,
    h;
  if (s[0] !== c) (h = { line: 0, column: 0, active: c, visible: !0 }), (s[0] = c), (s[1] = h);
  else h = s[1];
  let a = NM(h),
    y;
  if (s[2] !== i.label) (y = i2(i.label)), (s[2] = i.label), (s[3] = y);
  else y = s[3];
  let p = y;
  const W = i.description ?? "";
  let m;
  if (s[4] !== W) (m = rd(W)), (s[4] = W), (s[5] = m);
  else m = s[5];
  let b = m,
    C = b ? ` \u2014 ${b}` : "";
  const F = `${p}${C}`;
  let T;
  if (s[6] !== F) (T = et(F)), (s[6] = F), (s[7] = T);
  else T = s[7];
  let N = T;
  const I = i.disabled ? "(disabled)" : null,
    Y = f ? "(selected)" : null;
  let z;
  if (s[8] !== I || s[9] !== Y) (z = [I, Y].filter(Boolean)), (s[8] = I), (s[9] = Y), (s[10] = z);
  else z = s[10];
  let w = z.join(" ");
  if (l) {
    const H = w ? ` ${w}` : "";
    let E;
    if (s[11] !== o || s[12] !== H)
      (E = r(n, { children: [o, ".", H] })), (s[11] = o), (s[12] = H), (s[13] = E);
    else E = s[13];
    let K;
    if (s[14] !== b) (K = b && r(n, { children: ["\u2014 ", b] })), (s[14] = b), (s[15] = K);
    else K = s[15];
    let x;
    if (s[16] !== a || s[17] !== i.label || s[18] !== E || s[19] !== K)
      (x = r(g, { ref: a, children: [E, i.label, K] })),
        (s[16] = a),
        (s[17] = i.label),
        (s[18] = E),
        (s[19] = K),
        (s[20] = x);
    else x = s[20];
    return x;
  }
  const H = w ? `${w} ` : "";
  let E;
  if (s[21] !== N || s[22] !== o || s[23] !== H)
    (E = r(n, { children: [o, ". ", H, N] })), (s[21] = N), (s[22] = o), (s[23] = H), (s[24] = E);
  else E = s[24];
  let K;
  if (s[25] !== a || s[26] !== E)
    (K = e(g, { ref: a, children: E })), (s[25] = a), (s[26] = E), (s[27] = K);
  else K = s[27];
  return K;
}
function aki({
  confirmLabel: t,
  cancelLabel: o,
  onConfirm: i,
  onCancel: f,
  refuseInput: c,
  openedAt: u,
  windowMs: l,
}) {
  let [s, h, a] = Ke(),
    [y, p] = _(null),
    W = O(null);
  wC(W, !0), mc("select", !0);
  let { refuse: m, refuseCharacter: b } = kt(u, l, () => I()?.endedAt);
  function C() {
    return (c?.() ?? !1) || m();
  }
  function F() {
    return (c?.() ?? !1) || b();
  }
  function T() {
    let x = I();
    return x !== void 0 && x.endedAt === void 0;
  }
  function N() {
    p(null), Y(void 0);
  }
  function I() {
    let x = W.current?.parentNode?.confirmEntry;
    return x?.openedAt === u ? x : void 0;
  }
  function Y(x) {
    let M = W.current?.parentNode;
    if (M !== void 0) M.confirmEntry = { openedAt: u, endedAt: x };
  }
  let z = (x) => {
      let M = x.trim().toLowerCase();
      if (M === "y" || M === "yes") return i();
      if (M === "n" || M === "no") return f();
      p("Answer y or n."), a(() => "");
    },
    w = (x) => {
      if (x.key === "escape" && x.name === "escape") {
        if ((x.preventDefault(), C())) {
          N();
          return;
        }
        return f();
      }
      if (x.key === "return" && x.name === "return") {
        if ((x.preventDefault(), T() || C())) return (Y(Date.now()), z(""));
        return z(h.current);
      }
      if ((x.key === "backspace" || x.key === "delete") && x.name === x.key) {
        x.preventDefault(), a((M) => M.slice(0, -1));
        return;
      }
      if (Bn(x)) {
        x.preventDefault(), N();
        return;
      }
      if (x.key.length === 1 && !x.ctrl) {
        if ((x.preventDefault(), T())) {
          F();
          return;
        }
        if (F()) {
          N();
          return;
        }
        p(null), a((M) => M + x.key);
        return;
      }
      if (x.key.length > 1 && !x.ctrl && !x.meta) {
        let M = EAe(x);
        if (F() || (M && h.current === "")) N();
        else if (M) a((re) => re + x.key);
      }
    };
  function H() {
    if (F() || h.current !== "") a(() => ""), N();
  }
  let E = `Enter y/n: ${s}`,
    K = NM({ line: 0, column: ie(E), active: !0, visible: !0 });
  return r(g, {
    ref: W,
    flexDirection: "column",
    tabIndex: 0,
    onKeyDown: w,
    onPaste: H,
    children: [
      r(n, { children: ["y. ", i2(t)] }),
      r(n, { children: ["n. ", i2(o)] }),
      y && e(n, { children: y }),
      e(g, { ref: K, children: e(n, { children: E }) }),
    ],
  });
}
export { rdr, yle, Fd, Dk, Lk, Q2t, va, KMe, wps, aki };
