// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Api, Cpi, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ut, RE, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { QH, nms, QMe } from "/$bunfs/root/chunk-v0gafg2n.js";
import { Iv, Rao } from "/$bunfs/root/chunk-jcvt2azr.js";
import { hr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { eo, upt, hpe, CBe, R0, QV, HM, Ci } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Zps, Oi } from "/$bunfs/root/chunk-9pb1vy5f.js";
import { Ejn, Xe, Nk } from "/$bunfs/root/chunk-e02svrb3.js";
import { JPn } from "/$bunfs/root/chunk-rcesre88.js";
import { IZa, USo, _jn, oc } from "/$bunfs/root/chunk-ajj1z57p.js";
import { Ujt, BTd } from "/$bunfs/root/chunk-thm4dr08.js";
import {
  yhe,
  MJ,
  XM,
  iXn,
  J2l,
  dj,
  IRe,
  qWe,
  tUo,
  qot,
  aGs,
  nUo,
} from "/$bunfs/root/chunk-axthnxg7.js";
import { vps, Eps, SC } from "/$bunfs/root/chunk-cfbf51xx.js";
import { vi } from "/$bunfs/root/chunk-zrbddt86.js";
import { oHe } from "/$bunfs/root/chunk-ny8905g4.js";
import { Y2t } from "/$bunfs/root/chunk-99e3szyf.js";
import { dun } from "/$bunfs/root/chunk-7vwc3y28.js";
import { qfn, YWn } from "/$bunfs/root/chunk-38vpdxf0.js";
import { tki, _un } from "/$bunfs/root/chunk-xp7tgcp0.js";
import { sps } from "/$bunfs/root/chunk-z4j5hfwe.js";
import { Rki, kA } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { gps, yps } from "/$bunfs/root/chunk-fjx4cw7z.js";
import { q2t, Xlr } from "/$bunfs/root/chunk-ny40f1ka.js";
import { iSo, aSo, Tbi } from "/$bunfs/root/chunk-t9x79fj2.js";
import { Wfn } from "/$bunfs/root/chunk-fg1yqr83.js";
import { Qps } from "/$bunfs/root/chunk-90jzmabg.js";
import { B1n } from "/$bunfs/root/chunk-gmggspmp.js";
import { sSo, rps } from "/$bunfs/root/chunk-gnj33h06.js";
import { dSo } from "/$bunfs/root/chunk-bs5srnj0.js";
import { de, e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { i5 } from "/$bunfs/root/chunk-nnr7kdgj.js";
import { lre } from "/$bunfs/root/chunk-0fye54zd.js";
import { fn, be, Se, D, Or, St, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
var ne = fn(void 0);
function kbi() {
  return Se(ne);
}
V();
function ke(o, s) {
  let n = (s / 100) * (o.length - 1),
    a = Math.floor(n),
    u = Math.ceil(n);
  if (a === u) return o[a];
  return o[a] + (o[u] - o[a]) * (n - a);
}
var Te = 1024;
function nps() {
  let o = new Map();
  return {
    observe(s, n) {
      let a = o.get(s);
      if (!a) (a = { reservoir: [], count: 0, sum: 0, min: n, max: n }), o.set(s, a);
      if ((a.count++, (a.sum += n), n < a.min)) a.min = n;
      if (n > a.max) a.max = n;
      if (a.reservoir.length < Te) a.reservoir.push(n);
      else {
        let u = Math.floor(Math.random() * a.count);
        if (u < Te) a.reservoir[u] = n;
      }
    },
    getAll() {
      let s = {};
      for (let [n, a] of o) {
        if (a.count === 0) continue;
        (s[`${n}_count`] = a.count),
          (s[`${n}_min`] = a.min),
          (s[`${n}_max`] = a.max),
          (s[`${n}_avg`] = a.sum / a.count);
        let u = [...a.reservoir].sort((w, K) => w - K);
        (s[`${n}_p50`] = ke(u, 50)), (s[`${n}_p95`] = ke(u, 95)), (s[`${n}_p99`] = ke(u, 99));
      }
      return s;
    },
  };
}
var Be = fn(null);
function ie(o) {
  let a = v(8),
    { store: s, children: n } = o,
    u;
  if (a[0] === R) (u = nps()), (a[0] = u);
  else u = a[0];
  let K = s ?? u,
    { storageV5: j } = Xe(),
    L,
    c;
  if (a[1] !== j || a[2] !== K)
    (L = () => {
      let N = !1;
      let W =
        ae() && j !== void 0
          ? RE(async () => {
              let l = K.getAll();
              if (Object.keys(l).length > 0) await Iv((B) => ({ ...B, lastSessionMetrics: l }), j);
              N = !0;
            })
          : void 0;
      let I = () => {
        if (N) {
          return;
        }
        let T = K.getAll();
        if (Object.keys(T).length > 0) Rao((U) => ({ ...U, lastSessionMetrics: T }));
      };
      return (
        process.on("exit", I),
        () => {
          W?.(), process.off("exit", I);
        }
      );
    }),
      (c = [K, j]),
      (a[1] = j),
      (a[2] = K),
      (a[3] = L),
      (a[4] = c);
  else (L = a[3]), (c = a[4]);
  D(L, c);
  let x;
  if (a[5] !== n || a[6] !== K)
    (x = e(Be.Provider, { value: K, children: n })), (a[5] = n), (a[6] = K), (a[7] = x);
  else x = a[7];
  return x;
}
V();
class Ulr extends upt {
  action;
  sourceEvent;
  isChordCompletion;
  origin;
  constructor(o, s) {
    super("action", { bubbles: !0, cancelable: !0 });
    (this.action = o),
      (this.sourceEvent = s?.sourceEvent ?? null),
      (this.isChordCompletion = s?.isChordCompletion ?? !1),
      (this.origin = s?.origin ?? "single");
  }
  consume() {
    this.stopPropagation(),
      this.sourceEvent?.preventDefault(),
      this.sourceEvent?.stopImmediatePropagation();
  }
  get consumed() {
    return this._isPropagationStopped();
  }
}
var jMe = se(Br({ counts: new Map() }), (o) => o.setState(() => ({ counts: new Map() })));
function Fe(o) {
  jMe.setState((s) => {
    let n = new Map(s.counts);
    return (n.set(o, (n.get(o) ?? 0) + 1), { counts: n });
  });
}
function We(o) {
  jMe.setState((s) => {
    let n = s.counts.get(o);
    if (n === void 0) return s;
    let a = new Map(s.counts);
    if (n <= 1) a.delete(o);
    else a.set(o, n - 1);
    return { counts: a };
  });
}
function lun(o, s) {
  return o.counts.has(s);
}
function Blr(o) {
  return o.counts.has("Pane") || o.counts.has("AbovePrompt");
}
var Ge = 3000;
function Yft(o) {
  let a = v(4),
    { children: s } = o;
  if (oc()) {
    let u;
    if (a[0] !== s) (u = e(de, { children: s })), (a[0] = s), (a[1] = u);
    else u = a[1];
    return u;
  }
  let u;
  if (a[2] !== s) (u = e($e, { children: s })), (a[2] = s), (a[3] = u);
  else u = a[3];
  return u;
}
function $e({ children: o }) {
  let [{ bindings: s }, n] = _(() => {
      let d = iXn(XM);
      return (
        t(
          `[keybindings] KeybindingSetup initialized with ${d.bindings.length} bindings, ${d.warnings.length} warnings`,
        ),
        d
      );
    }),
    a = eo(),
    { addNotification: u } = Oi(),
    w = O(null),
    [K, j] = _(null),
    L = O(null),
    c = O(new Map()),
    N = O(new Set()),
    l = O(new Set()),
    B = O(null),
    [W] = _(USo),
    T = be((d) => {
      N.current.add(d), Fe(d);
    }, []),
    U = be((d) => {
      N.current.delete(d), We(d);
    }, []),
    I = be(() => {
      L.current?.(), (L.current = null);
    }, []),
    x = be(
      (d) => {
        if ((I(), d !== null))
          L.current = a.setTimeout(() => {
            t("[keybindings] Chord timeout - cancelling"), (w.current = null), j(null);
            let r = MJ(d, dj());
            u({
              key: "chord-timeout",
              kind: "feedback",
              text: `${r} cancelled \xB7 no next key within ${Ge / 1000}s`,
              row1Hint: `${r} timed out`,
              priority: "immediate",
              timeoutMs: 3000,
            });
          }, Ge);
        (w.current = d), j(d);
      },
      [u, I, a],
    );
  return (
    D(() => {
      J2l(XM);
      let d = XM.changed.subscribe((r) => {
        n(r),
          t(`[keybindings] Reloaded: ${r.bindings.length} bindings, ${r.warnings.length} warnings`);
      });
      return () => {
        d(), I();
      };
    }, [I]),
    e(_jn, {
      bindings: s,
      pendingChordRef: w,
      pendingChord: K,
      activeContexts: N.current,
      registerActiveContext: T,
      unregisterActiveContext: U,
      handlerRegistryRef: c,
      preDispatchRef: l,
      singleKeyEventRef: B,
      keyHandlerRegistry: W,
      children: e(Bt, {
        bindings: s,
        pendingChordRef: w,
        setPendingChord: x,
        activeContexts: N.current,
        handlerRegistryRef: c,
        preDispatchRef: l,
        singleKeyEventRef: B,
        keyHandlerRegistry: W,
        children: o,
      }),
    })
  );
}
function Ue(o) {
  let s = [...o],
    n = new Set(s.filter((a) => !a.fallback).map((a) => a.action));
  return [...s.filter((a) => !a.fallback), ...s.filter((a) => a.fallback && !n.has(a.action))];
}
function Qe(o) {
  return !o.ctrl && !o.meta && !o.superKey;
}
var Tt = Ujt.map((o) => yhe(o.key));
function qe(o) {
  let s = IRe(o);
  return s !== null && Tt.some((n) => qWe(n, s));
}
function Bt({
  bindings: o,
  pendingChordRef: s,
  setPendingChord: n,
  activeContexts: a,
  handlerRegistryRef: u,
  preDispatchRef: w,
  singleKeyEventRef: K,
  keyHandlerRegistry: j,
  children: L,
}) {
  let c = O([]),
    N = O(null),
    l = O("legacy"),
    B = be(
      (r, f, p, S) => {
        for (let m of w.current)
          try {
            if (m.handler(r, f, p) === !0) return (S(), !0);
          } catch (h) {
            i(h);
          }
        return !1;
      },
      [w],
    ),
    W = (r, f, p, S) => {
      let m = u.current;
      if (!m) return !1;
      let h = [...m.values()].flatMap((y) => [...y]),
        k = [...new Set(h.filter((y) => !y.fallback).map((y) => y.context)), ...a, "Global"],
        g = qot(r, k, o, f),
        A =
          g.type === "match" && h.some((y) => !y.fallback && y.action === g.action)
            ? g.action
            : null,
        G = A === null ? [p] : [A, p],
        C = qe(r);
      for (let y of G) {
        let [F] = Ue(m.get(y) ?? []).filter((P) => !(P.fallback && C));
        if (F) return (F.handler(), nUo(y), S(), !0);
      }
      if (C) return !1;
      return (S(), !0);
    },
    T = (r, f, p, S, m, h = !1) => {
      let k = u.current,
        g = qe(r),
        A = new Set();
      if (k) {
        for (let E of k.values()) for (let M of E) if (!(g && M.fallback)) A.add(M.context);
      }
      let G = [...A, ...a, "Global"],
        C = s.current,
        y = C !== null,
        F = qot(r, G, o, C);
      switch (F.type) {
        case "chord_started":
          (l.current = "legacy"), n(F.pending), m();
          return;
        case "chord_cancelled":
          n(null), m();
          return;
        case "unbound":
          if ((n(null), y)) {
            m();
            return;
          }
          break;
        case "match":
          if ((n(null), y)) {
            W(r, C, F.action, m);
            return;
          }
          break;
        case "none":
          break;
      }
      if (!k) return;
      if (!h && B(f, p, S, m)) return;
      if (
        !tUo(r, o).some(
          ({ action: E, context: M }) =>
            E !== null &&
            [...(k.get(E) ?? [])].some((Q) => Q.context === M || M === "Global" || a.has(M)),
        )
      )
        return;
      let b = new Map(),
        Y = Ue([...k.values()].flatMap((E) => [...E])),
        Z = Qe(r) || g,
        ee;
      for (let E of Y) {
        if (!E.singleKey || (E.fallback && Z)) continue;
        let M;
        if (E.fallback && !a.has(E.context))
          (ee ??= (() => {
            let Q = qot(r, [...a, "Global"], o, null);
            return Q.type === "match" ? Q.action : null;
          })()),
            (M = ee);
        else M = b.get(E.context);
        if (M === void 0) {
          let Q = qot(r, [...a, E.context, "Global"], o, null);
          (M = Q.type === "match" ? Q.action : null), b.set(E.context, M);
        }
        if (M === E.action) {
          let Q = K.current;
          K.current = r;
          let te;
          try {
            te = E.handler();
          } finally {
            K.current = Q;
          }
          if (te !== !1) {
            nUo(M), m();
            return;
          }
        }
      }
    },
    U = (r, f, p, S, m, h) => {
      let k = j,
        g = (F, P) => {};
      if (k.swallowAll.size > 0) {
        g(null, !0), h();
        return;
      }
      if (s.current !== null && l.current === "legacy") {
        g(null, !1), T(f, p, S, m, h);
        return;
      }
      if (s.current === null && tUo(f, o).length === 0) {
        g(null, !1), B(p, S, m, h);
        return;
      }
      let A = _t(r.target),
        G = s.current !== null && l.current === "scopeChain";
      if (A.length === 0 && k.preemptiveScopes.size === 0 && !G) {
        g(null, !1), T(f, p, S, m, h);
        return;
      }
      let C = le(r.target);
      if (k.preemptiveScopes.size > 0 && !G) {
        let F = [...k.preemptiveScopes.keys(), "Global"],
          P = aGs(f, F, o, null);
        if (P.type === "match" && C) {
          if (Ee(C, r, P.action, !1, r.type === "wheel" ? "wheel" : "single")) {
            g(P.action, !0), nUo(P.action);
            return;
          }
        }
      }
      if (!G && C?.attributes.textEntry === !0 && Qe(f) && [...f.key].length === 1) {
        g(null, B(p, S, m, h));
        return;
      }
      if (G) {
        let F = s.current,
          P = aGs(f, c.current, o, F);
        if (P.type === "chord_started") {
          (l.current = "scopeChain"), n(P.pending), h(), g(null, !0);
          return;
        }
        if (P.type === "match") {
          n(null);
          let b = N.current;
          (N.current = null), (c.current = []);
          let Y = b && C && hpe(b, CBe(C)) ? b : C;
          if (Y) {
            if (Ee(Y, r, P.action, !0, "chord")) {
              g(P.action, !0), nUo(P.action);
              return;
            }
          }
          g(P.action, W(f, F, P.action, h));
          return;
        }
        (N.current = null), (c.current = []), g(null, !1), T(f, p, S, m, h);
        return;
      }
      let y = aGs(f, A, o, null);
      switch (y.type) {
        case "chord_started":
          (c.current = A),
            (N.current = C ?? null),
            (l.current = "scopeChain"),
            n(y.pending),
            h(),
            g(null, !0);
          return;
        case "match": {
          if (!C) {
            g(y.action, !1), T(f, p, S, m, h);
            return;
          }
          if (B(p, S, m, h)) {
            n(null), g(y.action, !0);
            return;
          }
          if (Ee(C, r, y.action, !1, r.type === "wheel" ? "wheel" : "single")) {
            n(null), g(y.action, !0), nUo(y.action);
            return;
          }
          g(y.action, !1), T(f, p, S, m, h, !0);
          return;
        }
        case "unbound":
          if (B(p, S, m, h)) {
            n(null), g(null, !0);
            return;
          }
          n(null), g(null, !1);
          return;
        default:
          g(null, !1), T(f, p, S, m, h);
          return;
      }
    },
    I = (r) => {
      let { input: f, key: p } = IZa(r);
      U(r, r, f, p, r.sequence, () => Je(r));
    },
    x = (r) => {
      if (Vt(r.target, r.currentTarget, r.col, r.row)) return;
      let f = {
          name: r.deltaY < 0 ? "wheelup" : "wheeldown",
          key: "",
          ctrl: r.ctrl,
          shift: r.shift,
          meta: r.meta,
          superKey: !1,
        },
        p = {
          upArrow: !1,
          downArrow: !1,
          leftArrow: !1,
          rightArrow: !1,
          pageDown: !1,
          pageUp: !1,
          wheelUp: r.deltaY < 0,
          wheelDown: r.deltaY > 0,
          home: !1,
          end: !1,
          return: !1,
          escape: !1,
          tab: !1,
          backspace: !1,
          delete: !1,
          ctrl: r.ctrl,
          shift: r.shift,
          meta: r.meta,
          super: !1,
        };
      U(r, f, "", p, "", () => Je(r));
    },
    d = O(null);
  return (
    St(() => {
      if (!d.current) return;
      let r = R0(d.current),
        f = () => {
          let p = d.current;
          if (!p || r.activeElement === p) return;
          if (r.activeElement === null) {
            r.focus(p);
            return;
          }
          let S = p.parentNode;
          while (S) {
            if (S === r.activeElement) {
              r.focus(p);
              return;
            }
            S = S.parentNode;
          }
        };
      return (f(), r.subscribe(f));
    }, []),
    e(Nk, {
      ref: d,
      keybindingScope: "Global",
      tabIndex: -1,
      flexDirection: "column",
      flexGrow: 1,
      onKeyDownCapture: I,
      onWheelCapture: x,
      children: L,
    })
  );
}
function Je(o) {
  o.preventDefault(), o.stopImmediatePropagation();
}
function Ot(o) {
  return o !== null && "attributes" in o;
}
function le(o) {
  return Ot(o) ? o : void 0;
}
function Vt(o, s, n, a) {
  let u = le(o),
    w = le(s);
  while (u && u !== w) {
    if (
      u._eventHandlers?.onWheel &&
      (n === void 0 ||
        a === void 0 ||
        typeof u.attributes.tabIndex === "number" ||
        QV(u, n, a) !== null)
    )
      return !0;
    u = u.parentNode;
  }
  return !1;
}
function _t(o) {
  let s = [],
    n = le(o);
  while (n) {
    let a = n.attributes.keybindingScope;
    if (typeof a === "string" && BTd(a)) s.push(a);
    n = n.parentNode;
  }
  return s;
}
function Ee(o, s, n, a, u) {
  let w = new Ulr(n, { sourceEvent: s, isChordCompletion: a, origin: u });
  return (HM.dispatch(o, w), w.consumed);
}
V();
V();
class ce {
  #e = null;
  setHandler = (o) => {
    this.#e = o;
  };
  tryDelete = (o) => this.#e?.(o) ?? !1;
}
function jlr() {
  let o = Se(QMe)?.inputSelectionBridge;
  if (!o)
    throw ReferenceError(
      "useInputSelectionBridge cannot be called outside of an <AppStateProvider />",
    );
  return o;
}
V();
function z2t(o) {
  let s = Or(o);
  D(
    () =>
      vi.subscribe((n, a) => {
        let u = hr();
        s(n, u, a);
      }),
    [],
  );
}
class ue {
  queue = [];
  waiters = [];
  changed = ze();
  _revision = 0;
  get length() {
    return this.queue.length;
  }
  get revision() {
    return this._revision;
  }
  send(o) {
    this._revision++;
    let s = this.waiters.findIndex((n) => n.fn(o));
    if (s !== -1) {
      let n = this.waiters.splice(s, 1)[0];
      if (n) {
        n.resolve(o), this.notify();
        return;
      }
    }
    this.queue.push(o), this.notify();
  }
  poll(o = () => !0) {
    let s = this.queue.findIndex(o);
    if (s === -1) return;
    return this.queue.splice(s, 1)[0];
  }
  receive(o = () => !0) {
    let s = this.queue.findIndex(o);
    if (s !== -1) {
      let n = this.queue.splice(s, 1)[0];
      if (n) return (this.notify(), Promise.resolve(n));
    }
    return new Promise((n) => {
      this.waiters.push({ fn: o, resolve: n });
    });
  }
  subscribe = this.changed.subscribe;
  notify() {
    this.changed.emit();
  }
}
function sn(je) {
  return je.expandedView === "tasks" ? { ...je, expandedView: "none" } : je;
}
var z = null;
function fe(o) {
  let c = v(93),
    {
      children: s,
      store: n,
      initialState: a,
      onChangeAppState: u,
      fleetNudgeStore: w,
      writesExitHandoff: K,
      sessionHooks: j,
    } = o,
    L = K === void 0 ? !1 : K;
  if (Se(QMe)) {
    throw Error("AppStateProvider can not be nested within another AppStateProvider");
  }
  let N;
  if (c[0] !== a || c[1] !== u || c[2] !== n)
    (N = () => n ?? Br(a ?? B1n(), u)), (c[0] = a), (c[1] = u), (c[2] = n), (c[3] = N);
  else N = c[3];
  let [l] = _(N),
    B;
  if (c[4] !== j) (B = () => j ?? oHe()), (c[4] = j), (c[5] = B);
  else B = c[5];
  let [W] = _(B),
    T = Ci(),
    U;
  if (c[6] !== T) (U = () => Rki(T)), (c[6] = T), (c[7] = U);
  else U = c[7];
  let [I] = _(U),
    [x] = _(tki),
    { storageV5: d } = Xe(),
    r = SC(),
    f;
  if (c[8] !== d || c[9] !== l)
    (f = () => new gps(d, globalThis, () => l.setState(sn))), (c[8] = d), (c[9] = l), (c[10] = f);
  else f = c[10];
  let [p] = _(f),
    S;
  if (c[11] !== w || c[12] !== d)
    (S = () => w ?? new q2t({ storageV5: d })), (c[11] = w), (c[12] = d), (c[13] = S);
  else S = c[13];
  let [m] = _(S),
    h;
  if (c[14] !== d)
    (h = () => (z ? new z.SessionRosterStore({ storageV5: d }) : null)), (c[14] = d), (c[15] = h);
  else h = c[15];
  let [k] = _(h),
    [g] = _(L),
    [A] = _(d),
    G,
    C;
  if (c[16] !== A || c[17] !== l || c[18] !== g)
    (G = () => {
      let y = g ? () => sSo(l.getState().tasks, A) : () => rps(l.getState().tasks);
      let F = Ut(y);
      return () => {
        y(), F();
      };
    }),
      (C = [l, g, A]),
      (c[16] = A),
      (c[17] = l),
      (c[18] = g),
      (c[19] = G),
      (c[20] = C);
  else (G = c[19]), (C = c[20]);
  D(G, C);
  let P;
  if (c[21] !== l) (P = () => dun.over(l)), (c[21] = l), (c[22] = P);
  else P = c[22];
  let [b] = _(P),
    Y;
  if (c[23] !== l) (Y = () => lre.over(l)), (c[23] = l), (c[24] = Y);
  else Y = c[24];
  let [Z] = _(Y),
    ee;
  if (c[25] !== Z || c[26] !== b || c[27] !== W)
    (ee = () => ({
      mcpConnections: b,
      activePlugins: Z,
      sessionHooks: W,
      mailbox: new ue(),
      inputSelectionBridge: new ce(),
    })),
      (c[25] = Z),
      (c[26] = b),
      (c[27] = W),
      (c[28] = ee);
  else ee = c[28];
  let [E] = _(ee),
    M;
  if (c[29] !== b || c[30] !== r?.mcpSessionWiring)
    (M = () => r?.mcpSessionWiring.acquireConnections(b)),
      (c[29] = b),
      (c[30] = r?.mcpSessionWiring),
      (c[31] = M);
  else M = c[31];
  let Q;
  if (c[32] !== b || c[33] !== r) (Q = [r, b]), (c[32] = b), (c[33] = r), (c[34] = Q);
  else Q = c[34];
  D(M, Q);
  let te;
  if (c[35] !== l) (te = () => qfn.over(l)), (c[35] = l), (c[36] = te);
  else te = c[36];
  let [me] = _(te),
    dt,
    pt;
  if (c[37] !== me || c[38] !== r)
    (dt = () => {
      if (r === void 0) {
        return;
      }
      return YWn.of(r).acquire(me);
    }),
      (pt = [r, me]),
      (c[37] = me),
      (c[38] = r),
      (c[39] = dt),
      (c[40] = pt);
  else (dt = c[39]), (pt = c[40]);
  D(dt, pt);
  let ft, mt;
  if (c[41] !== b)
    (ft = () => Api(() => b.get().clients)), (mt = [b]), (c[41] = b), (c[42] = ft), (c[43] = mt);
  else (ft = c[42]), (mt = c[43]);
  D(ft, mt);
  let gt, ht;
  if (c[44] !== b)
    (gt = () => Cpi((bn, vn, xn) => b.swapServerTools(bn, vn, xn))),
      (ht = [b]),
      (c[44] = b),
      (c[45] = gt),
      (c[46] = ht);
  else (gt = c[45]), (ht = c[46]);
  D(gt, ht);
  let yt;
  if (c[47] !== l.setState) (yt = () => dSo(l.setState)), (c[47] = l.setState), (c[48] = yt);
  else yt = c[48];
  let bt;
  if (c[49] !== l) (bt = [l]), (c[49] = l), (c[50] = bt);
  else bt = c[50];
  D(yt, bt);
  let vt;
  if (c[51] !== x.resampleVerbs)
    (vt = () => i5().working.subscribe(x.resampleVerbs)), (c[51] = x.resampleVerbs), (c[52] = vt);
  else vt = c[52];
  let xt;
  if (c[53] !== x) (xt = [x]), (c[53] = x), (c[54] = xt);
  else xt = c[54];
  D(vt, xt);
  let Ct;
  if (c[55] !== r || c[56] !== d || c[57] !== l || c[58] !== n)
    (Ct = (Cn, mr, wn) => {
      if ((iSo(r, Cn, l.setState, d, { ...wn, isSessionStore: n !== void 0 }), !jn()))
        Wfn(l.getState().toolPermissionContext, l.setState, l.getState().fastMode);
    }),
      (c[55] = r),
      (c[56] = d),
      (c[57] = l),
      (c[58] = n),
      (c[59] = Ct);
  else Ct = c[59];
  let ge = Or(Ct);
  z2t(ge);
  let wt;
  if (c[60] !== ge)
    (wt = () => {
      aSo(() => ge("policySettings"));
    }),
      (c[60] = ge),
      (c[61] = wt);
  else wt = c[61];
  let Rt;
  if (c[62] === R) (Rt = []), (c[62] = Rt);
  else Rt = c[62];
  D(wt, Rt);
  let Kt, kt;
  if (c[63] !== l || c[64] !== n)
    (Kt = () => {
      if (n !== void 0) Tbi(l.getState().settings);
    }),
      (kt = [l, n]),
      (c[63] = l),
      (c[64] = n),
      (c[65] = Kt),
      (c[66] = kt);
  else (Kt = c[65]), (kt = c[66]);
  D(Kt, kt);
  const De = r ?? null;
  let he;
  if (c[67] !== s || c[68] !== k)
    (he = z && k ? e(z.SessionRosterStoreContext.Provider, { value: k, children: s }) : s),
      (c[67] = s),
      (c[68] = k),
      (c[69] = he);
  else he = c[69];
  let ye;
  if (c[70] !== he) (ye = e(sps, { children: he })), (c[70] = he), (c[71] = ye);
  else ye = c[71];
  let ve;
  if (c[72] !== m || c[73] !== ye)
    (ve = e(Xlr.Provider, { value: m, children: ye })), (c[72] = m), (c[73] = ye), (c[74] = ve);
  else ve = c[74];
  let xe;
  if (c[75] !== ve || c[76] !== p)
    (xe = e(yps.Provider, { value: p, children: ve })), (c[75] = ve), (c[76] = p), (c[77] = xe);
  else xe = c[77];
  let Ce;
  if (c[78] !== x || c[79] !== xe)
    (Ce = e(_un.Provider, { value: x, children: xe })), (c[78] = x), (c[79] = xe), (c[80] = Ce);
  else Ce = c[80];
  let we;
  if (c[81] !== I || c[82] !== Ce)
    (we = e(Qps, { children: e(kA.Provider, { value: I, children: Ce }) })),
      (c[81] = I),
      (c[82] = Ce),
      (c[83] = we);
  else we = c[83];
  let Re;
  if (c[84] !== De || c[85] !== we)
    (Re = e(nms.Provider, { value: De, children: we })), (c[84] = De), (c[85] = we), (c[86] = Re);
  else Re = c[86];
  let Ke;
  if (c[87] !== l || c[88] !== Re)
    (Ke = e(QH.Provider, { value: l, children: Re })), (c[87] = l), (c[88] = Re), (c[89] = Ke);
  else Ke = c[89];
  let Pt;
  if (c[90] !== E || c[91] !== Ke)
    (Pt = e(QMe.Provider, { value: E, children: Ke })), (c[90] = E), (c[91] = Ke), (c[92] = Pt);
  else Pt = c[92];
  return Pt;
}
function _C(o) {
  let x = v(32),
    {
      session: s,
      host: n,
      project: a,
      storageV5: u,
      messageQueue: w,
      store: K,
      initialState: j,
      onChangeAppState: L,
      fleetNudgeStore: c,
      sessionHooks: N,
      writesExitHandoff: l,
      getFpsMetrics: B,
      stats: W,
      keybindings: T,
      children: U,
    } = o,
    I = T === void 0 ? !0 : T,
    d;
  if (x[0] !== u) (d = JPn(u)), (x[0] = u), (x[1] = d);
  else d = x[1];
  let r = d,
    f;
  if (x[2] !== U || x[3] !== I)
    (f = I ? e(Yft, { children: U }) : U), (x[2] = U), (x[3] = I), (x[4] = f);
  else f = x[4];
  let p;
  if (x[5] !== f) (p = e(Zps, { children: f })), (x[5] = f), (x[6] = p);
  else p = x[6];
  let S;
  if (
    x[7] !== c ||
    x[8] !== j ||
    x[9] !== L ||
    x[10] !== N ||
    x[11] !== K ||
    x[12] !== p ||
    x[13] !== l
  )
    (S = e(fe, {
      store: K,
      initialState: j,
      onChangeAppState: L,
      fleetNudgeStore: c,
      sessionHooks: N,
      writesExitHandoff: l,
      children: p,
    })),
      (x[7] = c),
      (x[8] = j),
      (x[9] = L),
      (x[10] = N),
      (x[11] = K),
      (x[12] = p),
      (x[13] = l),
      (x[14] = S);
  else S = x[14];
  let m = S,
    h;
  if (x[15] !== m || x[16] !== n || x[17] !== a || x[18] !== s)
    (h =
      s !== void 0
        ? e(vps, { session: s, children: m })
        : n !== void 0
          ? e(Eps, { host: n, project: a, children: m })
          : m),
      (x[15] = m),
      (x[16] = n),
      (x[17] = a),
      (x[18] = s),
      (x[19] = h);
  else h = x[19];
  let k;
  if (x[20] !== W || x[21] !== h)
    (k = e(ie, { store: W, children: h })), (x[20] = W), (x[21] = h), (x[22] = k);
  else k = x[22];
  let g;
  if (x[23] !== B || x[24] !== k)
    (g = e(ne, { value: B, children: k })), (x[23] = B), (x[24] = k), (x[25] = g);
  else g = x[25];
  let A = g,
    G;
  if (x[26] !== w || x[27] !== A)
    (G = w === void 0 ? A : e(Y2t, { value: w, children: A })),
      (x[26] = w),
      (x[27] = A),
      (x[28] = G);
  else G = x[28];
  let C = G;
  if (u === void 0) {
    return C;
  }
  let y;
  if (x[29] !== C || x[30] !== r)
    (y = e(Ejn, { ...r, children: C })), (x[29] = C), (x[30] = r), (x[31] = y);
  else y = x[31];
  return y;
}
export { kbi, nps, Ulr, jMe, lun, Blr, Yft, jlr, z2t, _C };
