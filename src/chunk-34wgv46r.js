// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { je, que } from "/$bunfs/root/chunk-8em4d3fw.js";
import {
  vE,
  dV,
  pHn,
  mTd,
  hTd,
  gTd,
  yTd,
  hHn,
  vii,
  _Ua,
  qes,
  bTd,
  kTd,
} from "/$bunfs/root/chunk-ykvwkyyn.js";
import {
  zc,
  EEe,
  wIe,
  vXe,
  fts,
  lO,
  xts,
  Pts,
  Ots,
  Its,
  K$e,
  DJo,
  Mts,
  Dts,
  RTt,
  dO,
} from "/$bunfs/root/chunk-551rmmxf.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ko } from "/$bunfs/root/chunk-spp0288m.js";
import { Ps } from "/$bunfs/root/chunk-gbyrvd0p.js";
import { xuo, jjt } from "/$bunfs/root/chunk-kvsk6k4n.js";
import { nse, X5 } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { $l } from "/$bunfs/root/chunk-mkmtpesx.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import {
  rse,
  lEn,
  mta,
  Bot,
  O0e,
  u$r,
  jot,
  RWs,
  xWs,
  PWs,
  jta,
  IWs,
  MWs,
  S$r,
  L$o,
} from "/$bunfs/root/chunk-nmxv13n0.js";
import { xG } from "/$bunfs/root/chunk-3717t06w.js";
import { Yde } from "/$bunfs/root/chunk-3vhyxxfc.js";
import { nje, h_n, x3t } from "/$bunfs/root/chunk-80fdvzwc.js";
import { VS } from "/$bunfs/root/chunk-8ve7antc.js";
import { rxe } from "/$bunfs/root/chunk-cf3fe025.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { q$e } from "/$bunfs/root/chunk-4kn6frdf.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var xAe = {};
yo(xAe, {
  clientFocusStore: () => FBe,
  default: () => xAe,
  focusClient: () => NKt,
  focusedClientId: () => lol,
  releaseClientFocus: () => rTi,
});
function nTi(o = {}) {
  let i = o.run ?? L$o,
    p =
      o.schedule ??
      ((u) => {
        let g = setTimeout(u, VS);
        return () => {
          clearTimeout(g);
        };
      }),
    C =
      o.warn ??
      ((u) => {
        t(u, { level: "warn" });
      }),
    c = new Map(),
    E,
    f = 0;
  function x() {
    E = void 0;
    let u = [...c.values()];
    c.clear();
    for (let { message: g, reply: S } of u)
      (f += 1),
        i(g).then(S, (M) => {
          C(`ui.message ${g.plugin}/${g.message.element}: the chain threw (${d(M)}); no reply`);
        });
  }
  return {
    post(u, g, S) {
      c.set(u, { message: g, reply: S }), (E ??= p(x));
    },
    cancel(u) {
      if ((c.delete(u), c.size === 0 && E !== void 0)) E(), (E = void 0);
    },
    dispatched: () => f,
  };
}
var Ke = nTi();
var oTi = (o, i) => `${o}\x00client\x00${i}`;
var Ce = (o) => ({
  component: o.component,
  requestId: oTi(o.requestId, o.key),
  surface: o.surface,
});
var ae = (o, i, p) => `Client ${i}: ${PWs(o, i, p)}`;
var FBe = se(Br({ focusedId: null }), (o) => o.setState(() => ({ focusedId: null })));
var NKt = (o) => FBe.setState((i) => (i.focusedId === o ? i : { focusedId: o }));
var lol = () => FBe.getState().focusedId;
var rTi = (o) => FBe.setState((i) => (i.focusedId === o ? { focusedId: null } : i));
var L = (o) => (o === vXe ? 1 : 0);
function ye(o, i) {
  let p = { surface: o.drawing.surface, component: i, requestId: o.requestId };
  return { site: p, bornAt: jot(p), holders: 0 };
}
var Se = (o, i) => ({ plugin: o, handle: i });
function ke(o, i, p) {
  function C(c) {
    if (!k(c)) return c;
    let { props: E, hover: f, children: x, held: u } = c,
      g = { type: c.type };
    if (E !== void 0) g.props = E;
    if (f !== void 0) g.hover = f;
    if (pHn(c.type) && RTt(f) !== void 0) g.group = { plugin: o };
    if (typeof u === "number") g.press = Se(o, p(u));
    if ((typeof u !== "number" || c.type === "Button") && Array.isArray(x)) g.children = x.map(C);
    return g;
  }
  return q$e(C(EEe(te(i))));
}
var V = (o) => [o.plugin, o.surface, o.requestId, o.key].join(" ");
var fe = 20;
var me = 8;
var ve = 3;
var Te = (o) => ({
  plugin: o.plugin,
  module: o.module,
  component: o.drawing.component,
  requestId: o.requestId,
  key: o.element,
});
var Re = (o, i) => ({
  id: V(o),
  plugin: o.plugin,
  module: o.module,
  element: o.key,
  drawing: Ce(o),
  requestId: o.requestId,
  clock: o.clock,
  props: o.props,
  handedProps: o.props,
  beneath: [],
  columns: 0,
  rows: 0,
  isWindowFocused: !0,
  isMotionReduced: !1,
  surface: void 0,
  snapshot: { status: "loading" },
  listeners: new Set(),
  held: [],
  holders: 1,
  dialogHolders: L(o.component),
  rowSite: L(o.component) === 0 ? o.component : void 0,
  drawnSite: void 0,
  isOverBudget: !1,
  isDirty: !1,
  isRendering: !1,
  unpromptedRenders: 0,
  renderTimer: void 0,
  measurings: 0,
  frameOutcome: "unmeasured",
  isUnsettled: !1,
  terminal: i,
  selfDrawnTimer: void 0,
  renderedAt: i,
  thrownAt: void 0,
  toldLast: void 0,
  isDestroyed: !1,
  destroyTimer: void 0,
  mountGeneration: 0,
  heldIn: new Map(),
  environmentId: void 0,
});
var B = (o, i, p) =>
  Bot({
    key: [`${o.plugin}#${o.environmentId}`, `Client ${o.module}`, i].join(" "),
    lead: o.plugin,
    text: ae(o.plugin, o.module, p),
  });
var Oe = {
  instance: `its region changed size on each of ${me} measurings in one frame, so it is drawn as last measured; give the Client a height and a width, or draw no more than surface.rows and surface.columns`,
  frame: `the Clients on screen were measured again in ${fe} passes of one frame, this one in the next, so it is drawn as last measured; some change their region at every measuring: give each a height and a width, or draw no more than surface.rows and surface.columns`,
};
var So = (o, i) => B(o, `unsettled ${i}`, Oe[i]);
function q() {
  let o = xG.get();
  return [o?.columns, o?.rows, o?.conversationColumns].join("x");
}
function Oo() {
  let o = RWs();
  return (i) =>
    void o(i).catch((p) => {
      zc().log(`ui.fault ${i.plugin}/${i.fault.element}: the chain threw (${d(p)})`, "warn");
    });
}
function Pe(o, i) {
  let { name: p, message: C } = hHn(o) ? o : i(o);
  return C.trim() !== "" ? C : p === "Error" ? xWs : p;
}
var He = (o) =>
  `Client: a promise a surface module did not return was rejected: ${o}; the session goes on`;
var De = ({ pluginName: o, environmentId: i, owns: p }) =>
  h_n((C, c) => {
    if (![c, C].some((x) => !nje(x) && p(x))) return;
    let f = He(O0e(qes(C)));
    try {
      rse({ key: `${o}#${i} Client rejection`, lead: o, text: f });
    } catch (x) {
      t(`${o}: the fault could not be said: ${d(x)}`, { level: "error" });
    }
    return `${o}: ${f}`;
  });
import * as pe from "vm";
var be = (o) => hHn(o) && b(o) === "ERR_SCRIPT_EXECUTION_TIMEOUT";
var Ie = 1000;
var Fe = 60000;
var $e = "__surface__.run()";
var _e = (o, i) => ({ ...o, timers: new Map(), tick: i });
async function Xo(o, i = {}) {
  let { pluginName: p, pluginRoot: C, environmentId: c, surfaceModules: E } = o,
    f = !1,
    { sandbox: x, context: u } = bTd(),
    g = gTd(u),
    S = (s) => q$e(g(s)),
    M = yTd(u, C),
    A = hTd(u),
    O = jjt(u),
    { intoEnvironment: D } = vii(O, M, A),
    y = kTd(u, D);
  Object.assign(x, { console: mTd(y, `[${p}] surface`) });
  let ue = De({ pluginName: p, environmentId: c, owns: A }),
    v = new Map(),
    P = 0,
    de = 0;
  function F(s) {
    let m = v.get(s);
    if (!m) throw new je(`${p}: no client instance ${s}`);
    return m;
  }
  function ce(s, m) {
    let l = F(s),
      I = `${p}: Client ${l.module}: post: the data`;
    if (m.length > fts)
      throw new je(`${I} serializes to ${m.length} characters, over the ${fts} limit; not sent`);
    let T = te(m),
      w = lO(T);
    if (w !== void 0) throw new je(`${I} ${w}; not sent`);
    l.host.post(T);
  }
  function Y(s, m) {
    let l = F(s),
      I = ++de;
    return (
      l.timers.set(
        I,
        l.host.startTimer(m, () => {
          if (v.get(s)?.timers.has(I) === !0) l.tick(I);
        }),
      ),
      I
    );
  }
  let R = vE({
      schedule: dV(
        y((s) => {
          v.get(s)?.host.schedule();
        }),
      ),
      post: dV(y(ce)),
      startTimer: dV(y(Y)),
      stopTimer: dV(
        y((s, m) => {
          let l = v.get(s);
          l?.timers.get(m)?.(), l?.timers.delete(m);
        }),
      ),
      fault: dV(
        y((s, m) => {
          let l = v.get(s);
          if (l === void 0) {
            t(
              `${p}: Client: a promise an instance since unmounted returned was rejected: ${O0e(m)}`,
              { level: "warn" },
            );
            return;
          }
          l.host.fault(
            new je(`${p}: Client ${l.module}: a promise it returned was rejected: ${m}`),
          );
        }),
      ),
    }),
    {
      mount: le,
      setProps: xe,
      setBeneath: G,
      resize: J,
      setWindowFocused: Q,
      setMotionReduced: ee,
      stage: oe,
      dropHeld: ge,
      hasListener: re,
      unmount: W,
    } = pe.runInContext(dO(IWs), u)(R, S(MWs())),
    he = new pe.Script(dO($e), { filename: `${p} surface` }),
    ne = i.budgetMs ?? Ie,
    ie = xuo(Ie, i.budgetMs),
    z = (s) => (be(s) ? `ran longer than its ${ne}ms budget` : Pe(s, O)),
    X = (s, m) => new je(`${p}: Client ${s}: ${z(m)}`);
  function H(s, m, l) {
    if (f) throw que(p);
    oe(s.id, m, l === void 0 ? void 0 : S(l));
    try {
      return he.runInContext(u, ie);
    } catch (I) {
      throw X(s.module, I);
    }
  }
  let N = _Ua({
      args: {
        pluginName: p,
        pluginRoot: C,
        linked: E.flatMap((s) => s.linked),
        links: E.flatMap((s) => s.links),
      },
      context: u,
      isScanned: !0,
      stamped: (s) => s(),
      evaluateOptions: ie,
    }),
    K = i.readyMs ?? x3t,
    U = new Map();
  for (let s of E) U.set(s.module, await we(s));
  async function we(s) {
    try {
      let m = await rn(N.load(s.modulePath, s.source), K, `its top level did not settle in ${K}ms`);
      return { component: s.component, exports: m };
    } catch (m) {
      return {
        error: new je(`${p}: Client ${s.module}: the surface module did not load: ${z(m)}`),
      };
    }
  }
  function e(s) {
    if (!v.delete(s.id)) return;
    for (let m of s.timers.values()) m();
    if ((s.timers.clear(), !f)) W(s.id);
  }
  function r(s) {
    let m = U.get(s);
    if (!m) {
      let w = [...U.keys()].join(", ") || "none";
      throw new je(
        `${p}: Client ${s}: the plugin loaded no surface module at that path (it loaded ${w})`,
      );
    }
    if ("error" in m) throw m.error;
    let { component: l, exports: I } = m,
      T = Object.hasOwn(I, l) && I[l];
    if (typeof T !== "function")
      throw new je(`${p}: Client ${s}: its export ${l} is not a function (props, surface) => tree`);
    return T;
  }
  function n(s) {
    if (!f) s();
  }
  function a(s) {
    let { props: m, host: l } = s;
    if (f) throw que(p);
    let I = r(s.module),
      T = ++P,
      w = _e({ id: T, module: s.module, host: l }, (h) => {
        H(w, "tick", h);
      });
    return (
      v.set(T, w),
      le(T, I, S(m)),
      {
        id: T,
        render: () => {
          let h = H(w, "render");
          if (typeof h !== "string") throw X(s.module, Error("the module returned no tree"));
          return h;
        },
        setProps: (h) => n(() => xe(T, S(h))),
        setBeneath: (h) => n(() => G(T, S(h))),
        resize: (h, _) => n(() => J(T, h, _)),
        setWindowFocused: (h) => n(() => Q(T, h)),
        setMotionReduced: (h) => n(() => ee(T, h)),
        pointer: (h) => {
          H(w, "pointer", h);
        },
        key: (h) => {
          H(w, "key", h);
        },
        runHeld: (h, _) => {
          H(w, "held", { handle: h, event: _ });
        },
        dropHeld: (h) => n(() => ge(T, S(h))),
        hasPointerListener: () => !f && re(T, "pointer"),
        hasKeyListener: () => !f && re(T, "key"),
        unmount: () => e(w),
      }
    );
  }
  return {
    pluginName: p,
    environmentId: c,
    mount: a,
    dispose() {
      if (f) return;
      for (let s of [...v.values()]) e(s);
      setTimeout(ue, Fe).unref(), (f = !0);
    },
    isDisposed: () => f,
  };
}
var Le = (o, i) => ({ environmentId: o, loading: i });
var Be = se(ko(), (o) => o.set(void 0));
function qe() {
  let o = new Map(),
    i = ze(),
    p;
  function C(f, x) {
    if (o.get(f) === x) o.delete(f);
    x.loading.then(
      (g) => {
        g.dispose(),
          lEn.forget(f),
          t(`surface environment of ${f} (environment ${x.environmentId}) disposed`);
      },
      () => {},
    ),
      queueMicrotask(() => i.emit(f));
  }
  function c() {
    let f = new Map(
      Z()
        .loadedModules.filter($l)
        .map((x) => [x.name, x.environmentId]),
    );
    for (let [x, u] of [...o]) if (f.get(x) !== u.environmentId) C(x, u);
  }
  function E(f) {
    let x = rxe(f);
    if (!x) return Promise.reject(new je(`${f}: Client: the plugin is not loaded`));
    let u = o.get(f);
    if (u?.environmentId === x.environmentId) return u.loading;
    if (u) C(f, u);
    let { surfaceModules: g, pluginRoot: S } = x.args;
    if (!g || g.length === 0)
      return Promise.reject(
        new je(
          `${f}: Client: the plugin loaded no surface module (its hooks module builds no Client from a literal path), so nothing can draw its Clients`,
        ),
      );
    let M = Be.get(),
      { environmentId: A } = x,
      O = Le(
        A,
        Xo(
          { pluginName: f, pluginRoot: S, environmentId: A, surfaceModules: g },
          M === void 0 ? {} : { budgetMs: M },
        ).then(
          (D) => (
            t(
              `surface environment of ${f} (environment ${A}) loaded ` +
                g.map((y) => y.module).join(", "),
            ),
            D
          ),
        ),
      );
    return (o.set(f, O), O.loading);
  }
  return {
    environmentFor(f) {
      return ((p ??= Yde(c)), E(f));
    },
    sweep: c,
    onDisposed: i.subscribe,
    disposeAll() {
      for (let [f, x] of [...o]) C(f, x);
      p?.(), (p = void 0);
    },
    count: () => o.size,
  };
}
var Ge = qe();
function sTi(o = {}) {
  let i = o.environments ?? Ge,
    p = o.port ?? Ke,
    C = o.raiseFault ?? Oo(),
    c = new Map(),
    E,
    f = 0,
    x = !1,
    u;
  function g(e, r) {
    e.snapshot = r;
    for (let n of e.listeners) n();
  }
  function S(e) {
    v(e, e.held), (e.held = []);
  }
  function M(e) {
    if (
      ((e.mountGeneration += 1),
      R(e),
      (e.isDirty = !1),
      (e.isOverBudget = !1),
      (e.thrownAt = void 0),
      (e.drawnSite = void 0),
      wIe.dropClient(F(e)),
      e.renderTimer)
    )
      clearImmediate(e.renderTimer), (e.renderTimer = void 0);
    clearImmediate(e.selfDrawnTimer),
      W(e),
      (e.measurings = 0),
      (e.frameOutcome = "unmeasured"),
      (e.isUnsettled = !1),
      X5.holdDrawing(e.plugin, e.drawing, []),
      S(e),
      e.surface?.unmount(),
      (e.surface = void 0),
      p.cancel(e.id),
      rTi(e.id);
  }
  function A(e, r, n) {
    let a = ae(e.plugin, e.module, r),
      s = `${e.plugin}: ${a}`;
    return (
      zc().log(`${s}; ${n}`, "warn"),
      nse(e.plugin, a, e.toldLast === a ? "once" : "again"),
      (e.toldLast = a),
      s
    );
  }
  function O(e, r, n) {
    let a = d(r),
      s = A(e, a, "the instance unmounted"),
      m = new Map(e.heldIn);
    M(e),
      g(e, { status: "failed", text: s }),
      C(
        jta(Te(e), e.drawing.surface, {
          phase: n,
          reason: a,
          sites: () =>
            [...e.heldIn.values()]
              .filter((l) => l.holders > 0)
              .map((l) => ({ site: l.site, bornAt: (m.get(l.site.component) ?? l).bornAt })),
        }),
      );
  }
  let D = (e, r) => `${r} ${Ps({ props: e.handedProps })}`;
  function y(e, r) {
    if (!e.surface || e.isDestroyed) return;
    try {
      r();
    } catch (n) {
      O(e, n, "run");
    }
  }
  function ue(e, r) {
    let n = [],
      a = [],
      s = [],
      m = 0,
      l = 0;
    try {
      let I = ke(e.plugin, r.render(), (w) => {
          let h = lEn.hold(e.plugin, (_) => {
            R(e), y(e, () => r.runHeld(w, _));
          });
          return (n.push({ surfaceHandle: h, environmentHandle: w }), h);
        }),
        T = K$e(I, void 0, {
          surface: e.drawing.surface,
          within: N(e),
          measured: (w, h) => {
            (m = w), (l = h);
          },
        });
      if (T !== void 0) throw new je(`returned a tree that does not validate (${T})`);
      return [
        Dts(
          Mts(
            DJo(I, (w) => B(e, "borderStyle", u$r(w))),
            (w) => {
              a.push(w);
            },
          ),
          e.drawing.surface,
          (w) => {
            s.push(w);
          },
        ),
        n,
        m,
        a,
        s,
        l,
      ];
    } catch (I) {
      throw (v(e, n), I);
    }
  }
  function v(e, r) {
    lEn.release(
      e.plugin,
      r.map((n) => n.surfaceHandle),
    ),
      e.surface?.dropHeld(r.map((n) => n.environmentHandle));
  }
  function P(e) {
    let { surface: r } = e;
    if (!r || e.isDestroyed) return;
    (e.isDirty = !1), (e.isRendering = !0), (e.renderedAt = q());
    let n;
    try {
      n = ue(e, r);
    } catch (j) {
      O(e, j, "render");
      return;
    } finally {
      e.isRendering = !1;
    }
    let [a, s, m, l, I, T] = n,
      w = N(e) === vXe;
    if (w && !wIe.fits(F(e), m, T)) {
      (e.isOverBudget = !0),
        v(e, s),
        A(
          e,
          `returned a tree of ${m} rows that, with the tree around the dialog and its other Clients, passes ${T}`,
          "the frame before it kept",
        );
      return;
    }
    e.isOverBudget = !1;
    let _ = e.held;
    e.held = s;
    let We = mta(a, e.drawing);
    v(e, _), (e.drawnSite = N(e)), g(e, { status: "drawn", tree: We });
    for (let j of l) B(e, xts(j), Pts(j));
    for (let j of I) B(e, `${e.drawing.surface} ${Ots(j)}`, Its(j));
    if (w) wIe.recordClient(F(e), m);
  }
  function de(e) {
    for (let r of c.values())
      if (
        r.isOverBudget &&
        r.requestId === e.requestId &&
        r.drawing.surface === e.surface &&
        !r.isDirty &&
        !r.isDestroyed &&
        r.surface !== void 0
      )
        (r.isDirty = !0), (r.unpromptedRenders = 0), (r.renderTimer = setImmediate(Y, r));
  }
  let F = (e) => ({
    requestId: e.requestId,
    surface: e.drawing.surface,
    plugin: e.plugin,
    key: e.element,
  });
  function ce(e) {
    if (e.isDirty || e.isDestroyed || !e.surface) return;
    if (e.unpromptedRenders >= ve) {
      let r = new je(
        `set its state again after each of ${e.unpromptedRenders} renders, nothing heard between; set state on a pointer or key event, a tick, a press or new props, and let a render settle`,
      );
      if (e.isRendering) throw r;
      O(e, r, "run");
      return;
    }
    (e.isDirty = !0), (e.renderTimer = setImmediate(Y, e));
  }
  function Y(e) {
    if (((e.renderTimer = void 0), e.isDirty))
      (e.unpromptedRenders += 1),
        clearImmediate(e.selfDrawnTimer),
        (e.selfDrawnTimer = setImmediate(W, e)),
        P(e);
  }
  function R(e) {
    for (let r of c.values()) if (r.plugin === e.plugin) r.unpromptedRenders = 0;
  }
  function le(e, r) {
    let n = e.mountGeneration;
    p.post(e.id, S$r(Te(e), e.drawing.surface, r), (a) => {
      if (a.props !== void 0 && !e.isDestroyed && e.mountGeneration === n) J(e, a.props);
    });
  }
  function xe(e, r) {
    if (e.isDestroyed || e.surface) return;
    if (e.thrownAt !== void 0) {
      if (e.thrownAt === D(e, q())) return;
      (e.thrownAt = void 0), (e.props = e.handedProps);
      for (let [n, a] of e.heldIn)
        if (a.holders > 0) e.heldIn.set(n, { ...a, bornAt: jot(a.site) });
    }
    try {
      (e.environmentId = r.environmentId),
        (e.surface = r.mount({
          module: e.module,
          props: e.props,
          host: {
            schedule: () => ce(e),
            post: (n) => le(e, n),
            startTimer: (n, a) =>
              e.clock.every(n, () => {
                R(e), y(e, a);
              }),
            fault: (n) =>
              y(e, () => {
                throw n;
              }),
          },
        })),
        e.surface.setBeneath(e.beneath),
        e.surface.resize(e.columns, e.rows),
        e.surface.setWindowFocused(e.isWindowFocused),
        e.surface.setMotionReduced(e.isMotionReduced);
    } catch (n) {
      O(e, n, "load");
      return;
    }
    P(e);
  }
  function G(e) {
    e.mountGeneration += 1;
    let r = e.mountGeneration,
      n = () => e.mountGeneration === r && !e.isDestroyed;
    i.environmentFor(e.plugin).then(
      (a) => {
        if (n()) xe(e, a);
      },
      (a) => {
        if (n()) O(e, a, "load");
      },
    );
  }
  function J(e, r) {
    if (Ps(r) === Ps(e.props)) return;
    (e.props = r),
      R(e),
      y(e, () => {
        e.surface?.setProps(r);
      }),
      P(e);
  }
  function Q(e, r) {
    (e.handedProps = r), J(e, r);
  }
  function ee(e) {
    if (e.isDestroyed) return;
    if (((e.isDestroyed = !0), clearTimeout(e.destroyTimer), M(e), c.get(e.id) === e))
      c.delete(e.id);
  }
  function oe() {
    (u = void 0), (f = 0);
    for (let e of c.values())
      (e.isUnsettled &&= e.frameOutcome !== "measured"),
        (e.measurings = 0),
        (e.frameOutcome = "unmeasured");
  }
  function ge(e) {
    let r = e.measurings >= (e.isUnsettled ? 1 : me),
      n = e.measurings > 0 && f > fe;
    return r ? "instance" : n ? "frame" : void 0;
  }
  function re(e, r) {
    if (((e.frameOutcome = "passed over"), e.surface?.resize(e.columns, e.rows), !e.isUnsettled))
      (e.isUnsettled = !0), So(e, r);
  }
  function W(e) {
    e.selfDrawnTimer = void 0;
  }
  function he(e) {
    if (e.holders === 0) ee(e);
  }
  function ne(e, r) {
    if (r.columns === e.columns && r.rows === e.rows) return;
    let n = q(),
      a = n !== e.terminal,
      s = x && !a && e.measurings > 0;
    if (((e.terminal = n), (e.columns = r.columns), (e.rows = r.rows), s)) (f += 1), (x = !1);
    let m = a ? void 0 : ge(e);
    if (m !== void 0) {
      re(e, m);
      return;
    }
    if (!a) e.measurings += 1;
    if (e.frameOutcome === "unmeasured") e.frameOutcome = "measured";
    if (((u ??= setImmediate(oe)), a || e.selfDrawnTimer === void 0)) R(e);
    if (e.surface) e.surface.resize(r.columns, r.rows), P(e);
  }
  function ie(e, r) {
    if (
      (H(e, r, -1),
      (e.holders = Math.max(0, e.holders - 1)),
      (e.dialogHolders = Math.max(0, e.dialogHolders - L(r))),
      e.holders === 0 && !e.isDestroyed)
    )
      clearTimeout(e.destroyTimer), (e.destroyTimer = setTimeout(he, 0, e));
    else if (!z(e)) X(e);
  }
  function z(e) {
    return e.surface === void 0 || e.drawnSite === N(e);
  }
  function X(e) {
    if ((R(e), wIe.dropClient(F(e)), (e.drawnSite = void 0), e.snapshot.status === "drawn"))
      g(e, { status: "loading" });
    P(e);
  }
  function H(e, r, n) {
    let a = e.heldIn.get(r) ?? ye(e, r);
    e.heldIn.set(r, { ...a, holders: Math.max(0, a.holders + n) });
  }
  function N(e) {
    return e.dialogHolders > 0 ? vXe : (e.rowSite ?? e.drawing.component);
  }
  let K = (e, r) => ({
    id: e.id,
    plugin: e.plugin,
    module: e.module,
    subscribe: (n) => (e.listeners.add(n), () => e.listeners.delete(n)),
    getSnapshot: () => e.snapshot,
    setProps: (n) => Q(e, n),
    laidOut: () => {
      x = !0;
    },
    setBeneath: (n, a = e) => {
      let s = Ps(n) !== Ps(e.beneath);
      if (s) (e.beneath = n), e.surface?.setBeneath(n);
      if (a.columns !== e.columns || a.rows !== e.rows) ne(e, a);
      else if (s) R(e), P(e);
    },
    resize: (n, a) => ne(e, { columns: n, rows: a }),
    setWindowFocused: (n) => {
      if (n === e.isWindowFocused) return;
      (e.isWindowFocused = n), R(e), e.surface?.setWindowFocused(n), P(e);
    },
    setMotionReduced: (n) => {
      if (n === e.isMotionReduced) return;
      (e.isMotionReduced = n), R(e), e.surface?.setMotionReduced(n), P(e);
    },
    pointer: (n) => {
      R(e), y(e, () => e.surface?.pointer(n));
    },
    key: (n) => {
      R(e), y(e, () => e.surface?.key(n));
    },
    acceptsPointer: () => r !== "Underlay" && e.surface?.hasPointerListener() === !0,
    acceptsKeys: () => r !== "BesidePrompt" && e.surface?.hasKeyListener() === !0,
    threw: (n) => {
      if (e.surface === void 0 || e.isDestroyed) return;
      O(e, n, "render"), (e.thrownAt = D(e, e.renderedAt));
    },
    drawnAgain: () =>
      e.thrownAt !== void 0 && e.thrownAt !== D(e, q()) && e.holders > 0 ? G(e) : void 0,
    release: () => ie(e, r),
  });
  function U(e) {
    for (let r of c.values()) {
      if (r.plugin !== e || r.isDestroyed) continue;
      if ((M(r), (r.toldLast = void 0), g(r, { status: "loading" }), r.holders > 0)) G(r);
    }
  }
  function we(e, r) {
    clearTimeout(e.destroyTimer),
      (e.destroyTimer = void 0),
      (e.holders += 1),
      H(e, r.component, 1),
      (e.clock = r.clock);
    let n = L(r.component);
    if (((e.dialogHolders += n), (e.rowSite = n === 0 ? r.component : e.rowSite), z(e)))
      Q(e, r.props);
    else
      (e.handedProps = r.props),
        (e.props = r.props),
        y(e, () => {
          e.surface?.setProps(r.props);
        }),
        X(e);
    return K(e, r.component);
  }
  return {
    acquire(e) {
      E ??= [i.onDisposed(U), wIe.onFreed(de)];
      let r = c.get(V(e));
      if (r !== void 0 && !r.isDestroyed && r.module === e.module) return we(r, e);
      if (r) ee(r);
      let a = Re(e, q());
      return (c.set(a.id, a), H(a, e.component, 1), G(a), K(a, e.component));
    },
    shown: (e) => c.get(V(e))?.snapshot,
    remountPlugin: U,
    count: () => c.size,
    dispose() {
      for (let e of E ?? []) e();
      (E = void 0), clearImmediate(u), oe();
      for (let e of c.values()) clearImmediate(e.selfDrawnTimer), W(e);
    },
  };
}
var bur = sTi();
export { nTi, oTi, FBe, NKt, lol, rTi, xAe, sTi, bur };
