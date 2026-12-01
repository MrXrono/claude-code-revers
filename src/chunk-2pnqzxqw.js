// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { uKt, Ci } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { _De } from "/$bunfs/root/chunk-j7egmdrt.js";
import { Ton } from "/$bunfs/root/chunk-gex1cjhc.js";
import { fn, be, Se, Nq, St, O, _, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
V();
class D {
  #e = new Map();
  #t = 0;
  #n = ze();
  subscribe = (e) => this.#n.subscribe(e);
  join(e) {
    if (e.settled || this.#e.has(e)) return;
    this.#e.set(
      e,
      e.onSettle(() => this.#o(e)),
    ),
      this.#n.emit();
  }
  positionLabel(e) {
    if (!this.#e.has(e)) return null;
    let t = this.#t + this.#e.size;
    return t < 2 ? null : `${this.#t + 1} of ${t}`;
  }
  #o(e) {
    let t = this.#e.get(e);
    if (t === void 0) return;
    t(), this.#e.delete(e), (this.#t = this.#e.size === 0 ? 0 : this.#t + 1), this.#n.emit();
  }
}
V();
var ry = 150,
  Ki = 250,
  XV = 700,
  HX = 1000,
  MU = 600;
function id(e, t, o = ry) {
  return f2(e, t, o) || Aki(e, Math.min(o, ry));
}
function Aki(e, t = ry) {
  let o = e.resumedAt?.();
  return o !== void 0 && f2(e, o, t);
}
function f2(e, t, o) {
  let i = e() - t;
  if (i >= 0) return i < o;
  return t <= Date.now();
}
function xdr(e) {
  let t = Ci(),
    [o, i] = _(() => ({ key: e, at: Date.now() }));
  if (o.key !== e) i({ key: e, at: Date.now() });
  let u = vP(o.at);
  return function () {
    return id(t, u(o.at));
  };
}
function vP(e) {
  let [t] = _(() => (e !== 0 && Date.now() - e >= ry ? e : 0)),
    o = e === t ? 0 : e,
    i = O({ stamp: 0, at: 0, painted: !1 }),
    u = Se(uKt) ?? C;
  return (
    Nq(() => {
      if (o === 0 || (i.current.stamp === o && i.current.painted)) return;
      let c = i.current.stamp === o ? i.current.at : o;
      i.current = { stamp: o, at: c, painted: !1 };
      let a = u(() => {
        (i.current = { stamp: o, at: Math.max(i.current.at, Date.now()), painted: !0 }), a();
      });
      return a;
    }, [o, u]),
    St(() => {
      if (o !== 0 && i.current.stamp === o && !i.current.painted)
        i.current = { stamp: o, at: Math.max(o, Date.now()), painted: !1 };
    }, [o]),
    be((c) => (c === i.current.stamp ? i.current.at : c), [])
  );
}
function C() {
  return () => {};
}
function rS(e) {
  return e.open.findLast((t) => !t.userInvoked) ?? null;
}
function ABe(e) {
  return e?.yields === !0 && e.holdsTop === !0;
}
function jQe(e) {
  return ABe(rS(e))
    ? (e.open.slice(h(e.open)).findLast((t) => !t.userInvoked && !t.yields) ?? null)
    : null;
}
function A(e, t) {
  let o = e.slice(0, e.findIndex((i) => i.id === t) + 1);
  return ABe(o.at(-1) ?? null) && !!jQe({ open: o });
}
function JMe(e) {
  return e.open.findLast((t) => t.userInvoked === !0) ?? null;
}
function Cki(e, t) {
  return e.open.some((o) => o.kind === t);
}
function wle(e) {
  return e.open.length > 0;
}
function Rki(e = () => Date.now()) {
  let t = Br({ open: [] }),
    o = [rS(t.getState()), JMe(t.getState())];
  t.subscribe(() => {
    let n = [rS(t.getState()), JMe(t.getState())];
    if (n.some((r, s) => r !== null && r !== o[s])) Ton();
    o = n;
  });
  let i = ze(),
    u = new D(),
    c = Number.NEGATIVE_INFINITY,
    a,
    f = new Set(),
    m = (n, r) => `${n}:${r}`,
    l = (n) => {
      for (let r of f) if (r.startsWith(`${n}:`)) f.delete(r);
    },
    p = (n) => {
      let { removed: r, closedBlockingTopBare: s } = E(t, n);
      if (!r) return !1;
      if (s) c = Date.now();
      return (l(n), !0);
    },
    x = {
      getState: t.getState,
      subscribe: t.subscribe,
      onClosed: i.subscribe,
      askTally: u,
      open(n) {
        if (n.countedAsk !== void 0) u.join(n.countedAsk);
        t.setState((r) => {
          let s = n.place === "queue" ? H(r.open, n) : void 0;
          if (s !== void 0) return { open: [...r.open.slice(0, s), n, ...r.open.slice(s)] };
          let d = rS(r),
            b =
              d?.holdsTop === !0 &&
              v(d, n) &&
              n.succeeds !== !0 &&
              (d.yields !== !0 || bAe(n, "panel")),
            S = n.yields === !0 || I(n),
            g = bAe(n, "panel") ? [] : r.open,
            y = S ? 0 : Math.max(h(r.open), g.findLastIndex(ABe) + 1);
          if (
            (n.place === "under" || b || S) &&
            r.open.slice(y).some((k) => !k.userInvoked && (S || b || !k.yields))
          )
            return { open: r.open.toSpliced(y, 0, n) };
          let T =
              r.open.some((k) => v(k, n)) ||
              (n.userInvoked !== !0 && r.open.some((k) => k.userInvoked === !0)),
            w = n.userInvoked !== !0 && id(e, c),
            R = T || w ? { ...n, shownAt: Date.now() } : n;
          return { open: n.yields ? [R, ...r.open] : [...r.open, R] };
        });
      },
      holdTop(n, r) {
        t.setState((s) => {
          let d = s.open.find((g) => g.id === n && g.yields),
            b = d === rS(s);
          if (!d || ABe(d) === r || (r ? !b : A(s.open, n))) return s;
          if (r) {
            let g = { ...d, holdsTop: !0 };
            return { open: s.open.map((y) => (y === d ? g : y)) };
          }
          let S = { ...d, holdsTop: void 0 };
          return { open: s.open.filter((g) => g !== d).toSpliced(h(s.open), 0, S) };
        });
      },
      update(n, r) {
        t.setState((s) => {
          let d = s.open.findIndex((S) => S.id === n);
          if (d === -1) return s;
          let b = s.open.slice();
          return ((b[d] = { ...L(s.open, d), payload: r, shownAt: Date.now() }), { open: b });
        });
      },
      answer(n, r) {
        if (
          (t
            .getState()
            .open.find((s) => s.id === n)
            ?.countedAsk?.settle(),
          !p(n))
        )
          return;
        i.emit({ id: n, type: "answered", result: r });
      },
      dismiss(n) {
        if (A(t.getState().open, n) || !p(n)) return;
        i.emit({ id: n, type: "dismissed" });
      },
      firstReveal(n, r) {
        if (!t.getState().open.some((d) => d.id === n)) return !1;
        let s = m(n, r);
        if (f.has(s)) return !1;
        return (f.add(s), !0);
      },
      hasRevealed(n, r) {
        return f.has(m(n, r));
      },
      noteEscapeRecovered() {
        a = e();
      },
      isBehindRecoveredEscape() {
        return a === e();
      },
      dismissKind(n) {
        for (let r of t.getState().open) {
          let s = r.yields && Object(r.payload).isKept;
          if (r.kind === n && !s) x.dismiss(r.id);
        }
      },
    };
  return x;
}
function E(e, t) {
  let o = !1,
    i = !1;
  return (
    e.setState((u) => {
      let c = u.open.find((p) => p.id === t);
      if (!c) return u;
      o = !0;
      let a = u.open.filter((p) => p !== c),
        f = u.open.filter((p) => v(p, c)),
        m = f.at(-1) === c,
        l = f.at(-2);
      if (((i = m && !l && c.userInvoked !== !0), !m || !l)) return { open: a };
      return { open: a.map((p) => (p === l ? B(p) : p)) };
    }),
    { removed: o, closedBlockingTopBare: i }
  );
}
function B(e) {
  return { ...e, shownAt: Date.now(), revealSeq: (e.revealSeq ?? 0) + 1 };
}
function I(e) {
  return e.place === "under" && _De.has(e.kind);
}
function h(e) {
  return (
    e
      .slice(0, e.findLastIndex((t) => t.yields) + 1)
      .findLastIndex((t) => (t.yields ? !ABe(t) : I(t))) + 1
  );
}
function H(e, t) {
  let o = t.askOrder ?? Number.POSITIVE_INFINITY,
    i = e.findIndex((a) => a.place !== void 0 && a.askOrder !== void 0 && a.askOrder <= o);
  if (i === -1) {
    let a = e.findLastIndex((l) => l.place === "queue" && l.askOrder !== void 0),
      f = e.findLastIndex((l) => l.place !== void 0 && l.askOrder !== void 0),
      m = e
        .slice(f + 1)
        .some((l) => l.askOrder === void 0 && l.holdsTop !== !0 && l.userInvoked !== !0);
    i = a !== -1 && !m ? f + 1 : e.findIndex((l) => l.place === void 0 && l.askOrder !== void 0);
  }
  if (i === -1) return;
  let u = e.findIndex((a) => a.place === void 0 && a.askOrder !== void 0);
  if (u !== -1 && u < i) i = u;
  return e.slice(i).some((a) => a.userInvoked !== !0) ? i : void 0;
}
function v(e, t) {
  return (e.userInvoked === !0) === (t.userInvoked === !0);
}
var kA = fn(null);
function Eg() {
  let e = Se(kA);
  if (!e)
    throw ReferenceError(
      "useDialogStore cannot be called outside of a DialogStoreContext provider (mounted by <AppStateProvider />)",
    );
  return e;
}
function Joe() {
  let e = Eg(),
    t = () => wle(e.getState());
  return Pt(e.subscribe, t, t);
}
function ble() {
  let e = Eg(),
    t = () => rS(e.getState()) !== null;
  return Pt(e.subscribe, t, t);
}
function EP(e) {
  let t = Eg(),
    o = () => Cki(t.getState(), e);
  return Pt(t.subscribe, o, o);
}
function Pdr() {
  let e = Eg(),
    t = () => JMe(e.getState());
  return Pt(e.subscribe, t, t);
}
function $So(e) {
  let t = Eg(),
    o = () => bAe(rS(t.getState()), e);
  return Pt(t.subscribe, o, o);
}
function bAe(e, t) {
  return e?.hideWhile?.includes(t) === !0;
}
function xki() {
  let e = Eg(),
    t = () => rS(e.getState())?.kind;
  return Pt(e.subscribe, t, t);
}
function BE(e) {
  let t = Eg(),
    o = () => e(t.getState());
  return Pt(t.subscribe, o, o);
}
export {
  ry,
  Ki,
  XV,
  HX,
  MU,
  id,
  Aki,
  f2,
  xdr,
  vP,
  rS,
  ABe,
  jQe,
  JMe,
  Cki,
  wle,
  Rki,
  kA,
  Eg,
  Joe,
  ble,
  EP,
  Pdr,
  $So,
  bAe,
  xki,
  BE,
};
