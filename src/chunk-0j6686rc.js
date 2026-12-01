// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pl } from "/$bunfs/root/chunk-2tdrdvt9.js";
import {
  zc,
  Dg,
  OUa,
  Jco,
  _Jo,
  SIe,
  Iy,
  lts,
  z$e,
  vEe,
  fct,
  Zye,
  euo,
  tai,
  _oe,
  kae,
  e0,
  Bts,
  TXe,
  hct,
  Wts,
  Yai,
  xTt,
  BJo,
  KJo,
  eBa,
  LHn,
  mu,
  AY,
} from "/$bunfs/root/chunk-551rmmxf.js";
import {
  JKe,
  hii,
  _Xe,
  SXe,
  dc,
  yii,
  _Tt,
  _ii,
  oUa,
  nJo,
  Nes,
  bae,
  cTd,
  rUa,
  Fco,
  ZT,
  Ues,
  B$e,
  bXe,
  lUa,
  oJo,
  J$d,
  Bes,
  Q$d,
  dUa,
  Z$d,
  fTd,
  eUd,
  tUd,
  nUd,
  jes,
  cUa,
  oUd,
  Wes,
  pTd,
  sUd,
  bii,
  EY,
  $co,
  iUd,
  Ges,
  zes,
  kii,
  yHn,
  act,
  hIe,
  _sn,
  fUd,
  zco,
  SUa,
} from "/$bunfs/root/chunk-ykvwkyyn.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { je, aQo, ins, Pli, ans, que } from "/$bunfs/root/chunk-8em4d3fw.js";
import { lct } from "/$bunfs/root/chunk-3smsj43k.js";
import { eg, dBa } from "/$bunfs/root/chunk-4kn6frdf.js";
import { Dl } from "/$bunfs/root/chunk-sd318h3n.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var le = () => qn(SIe, (e, t) => eBa(t));
var J = "classic.PostToolUse";
var ae = "this could not be given to a hook that checks it, so it was not done";
var Q = "this tool input could not be given to a hook that checks it, so the tool was not run";
function ye(e, t) {
  let o = {
      "classic.PreToolUse": { deny: Q },
      "classic.PermissionRequest": { decision: { behavior: "deny", message: Q } },
      "classic.PreSkillShellCommand": { block: ae },
    },
    s = e === "tool.call" || e === "tool.check" || e === "tool.judge" || e === "tool.run",
    i = (n) => e === "session.append",
    p =
      e === "session.compact" ||
      e === "session.load" ||
      e === "agent.report" ||
      e.startsWith("vcs.") ||
      (i(t) && !LHn(t))
        ? void 0
        : xTt[e];
  return Object.hasOwn(xTt, e) ? p?.(s ? Q : ae) : o[e];
}
var ZXo = "a hook that checks this result could not hand back its answer";
var ge = new Set([
  "tool.check",
  "tool.judge",
  "tool.offer",
  "agent.offer",
  "plugin.register",
  "classic.PreToolUse",
  "classic.PermissionRequest",
  "classic.PreSkillShellCommand",
]);
function X$a(e, t) {
  if (e === J) return { isNoted: !0 };
  let o = ye(e, t);
  if (o === void 0) return;
  if (ge.has(e)) return { answer: o, afterNext: o };
  return e === "tool.call" || e === "tool.run"
    ? { answer: o, afterNext: { deny: ZXo }, isWithholding: !0 }
    : { answer: o };
}
var yEe = (e, t, o) =>
  e.findLast(
    (s) =>
      s.plugin !== Dg &&
      (s.outcome === "returned" || s.outcome === "caught") &&
      k(s.returned) &&
      s.returned[t] === o,
  );
var Ye = 1000;
function he(e) {
  let t = BJo.ref,
    o = new Set(),
    s = [],
    i = (n) => (n === -1 ? 0 : t + 1 + n),
    u = (n) => s[Number(n) - t - 1],
    p = Yai(
      (n, y) => {
        let c = n === t ? p.deepest(y) : y,
          x = p.firstOf(c);
        if (n === t && o.has(c)) return t;
        return i(x === e ? -1 : s.push(x) - 1);
      },
      (n, y) => {
        let c = new Set(Object.values(y.props));
        return vEe(n, (g) => {
          if (typeof g !== "object" || g === null || c.has(g))
            return typeof g === "function" || typeof g === "symbol";
          return (c.add(g), Array.isArray(g) ? Iy(g) : Object.values(g));
        })
          ? "a function or a symbol, which cannot leave the sandbox"
          : void 0;
      },
    );
  return {
    site: p.site,
    reach: (n) => o.add(n),
    told: (n) => {
      let y = p.deepest(e),
        c = [...o].at(-1) === y,
        x = p.firstOf(y),
        g = c ? p.rewritten.get(x) : x,
        v = s.length === 0 ? [] : [...Zye([n])],
        m = [],
        h = new Map([[e, -1]]),
        w = TXe / 2;
      for (let P of [g, ...v.map(u)]) {
        let O = [];
        for (let H = P; H && !h.has(H); H = p.rewritten.get(H)) O.unshift(H);
        for (let H of O) {
          let U = p.rewritten.get(H) ?? e,
            z = h.get(U);
          if ((h.set(H, void 0), z === void 0 || m.length >= Ye)) continue;
          let { kept: K = [], changed: W = [] } = Object.groupBy(
              Object.entries(H.props),
              ([L, r]) => (r === Reflect.get(U.props, L) ? "kept" : "changed"),
            ),
            B = { props: Object.fromEntries(W), kept: K.map(([L]) => L), from: z },
            V = hct(B);
          if (P === g || V <= w) (w -= V), h.set(H, m.push(B) - 1);
        }
      }
      if (h.size === 1) return { result: n };
      return {
        result: Wts(n, (P) => {
          let O = u(P),
            H = h.get(O);
          return O === void 0 ? P : H === void 0 ? t : i(H);
        }),
        handedDown: { rewrites: m, standing: h.get(g) ?? -1, isReached: c },
      };
    },
  };
}
function ke(e) {
  let t = "kind" in e,
    o = "value" in e;
  return t ? "ui.input" : o ? "ui.select" : "ui.press";
}
function Se(e, t) {
  let o = e.answering.getStore();
  return o !== void 0 &&
    o.isLive &&
    Date.now() < o.answersUntil &&
    (o.event === "session.start" || o.environmentId === t)
    ? o.event
    : void 0;
}
var Qe = (e, t, o) => ({
  event: ke(o),
  isLive: !0,
  answersUntil: Date.now() + bae,
  environmentId: t,
  sent: e,
});
function tt(e, t) {
  let o = new WeakMap(),
    s = new WeakSet();
  return (i) => {
    let { stamp: u, environments: p } = e;
    if (u === void 0) return Jco(i);
    let n = u,
      y = Atomics.load(n, yHn),
      c = new Map(),
      x = (m) => Atomics.store(n, yHn, m ?? y);
    function g(m, h) {
      x(m);
      let w = h(),
        P = m !== void 0 && typeof w === "object" && w !== null;
      if (P) dBa(w, new Set((eg(w) ? Object.values(w) : []).filter((H) => eg(H) && o.has(H))));
      if (P && Object.isFrozen(w)) o.set(w, m);
      return w;
    }
    function v(m, h) {
      if (!c.has(m)) {
        let w = [...p].filter(([, P]) => P.name === m);
        c.set(m, w.length === 1 ? w[0]?.[0] : void 0);
      }
      return g(c.get(m), h);
    }
    try {
      return i(
        (m) => (x(m ? o.get(m) : void 0), m !== void 0 && s.has(m)),
        v,
        (m) => {
          let h = g(t, m);
          if (o.has(h)) s.add(h);
          return h;
        },
      );
    } finally {
      Atomics.store(n, yHn, y);
    }
  };
}
function pe(e) {
  let t = e.serving.getStore();
  return t !== void 0 && e.servingLive.has(t.callId) ? t.callers : [];
}
function Te(e, t, o) {
  let { result: s, resolver: i, plugin: u, mayDrawShader: p } = o;
  if (Pl(s))
    throw new je(
      "the ui.resolve answer is a Proxy or a vm context; a table of elements is a plain object",
    );
  if (!k(s)) return s;
  function n(c, x, g) {
    let v = t.invokeSync(c, g);
    if (p !== !0) {
      let m = pTd(v),
        h = m.length === 0 ? [] : pTd({ type: "Shader", props: t.cloneIn(g) });
      if (m.some((w) => !h.includes(w)))
        throw new je(
          `${u}: its ui.resolve hook's ${x} built a Shader it was not given, and its source never names Shader; name it there so that claude plugin validate lists it`,
        );
    }
    return v;
  }
  let y = Object.create(null);
  for (let c of Reflect.ownKeys(s)) {
    if (typeof c !== "string" || c === "then" || c === "__proto__") continue;
    let x = Reflect.getOwnPropertyDescriptor(s, c);
    if (x?.enumerable !== !0) continue;
    let g = x.value,
      v = !Pl(g) && typeof g === "function",
      m = v && KJo.nameOf(g) === c;
    y[c] = !v
      ? void 0
      : m
        ? g
        : (h) => fUd(e.stamp, () => SUa(e.stamp, [...pe(e), i], () => n(g, c, h)));
  }
  return y;
}
import { AsyncLocalStorage as Z } from "async_hooks";
var it = (e, t, o) => ({
  environments: new Map(),
  loading: new Map(),
  dispatching: new Z(),
  framing: new Z(),
  serving: new Z(),
  answering: new Z(),
  handing: new Z(),
  servingLive: new Set(),
  closing: new Map(),
  hostOps: e,
  hostStreamOps: t,
  presses: new Map(),
  taking: new Map(),
  resolving: new Map(),
  stamp: o,
});
function te({ environment: e, name: t, event: o, e: s }) {
  try {
    return e.argumentFor(s, o);
  } catch (i) {
    throw ans(new je(`${t}: ${o}: could not be given its argument: ${d(i)}`));
  }
}
function oe(e) {
  let t = new WeakMap();
  return (o, s) => {
    let i = t.get(o) ?? te({ ...e, e: o });
    return (t.set(o, i), e.environment.seated?.(i, s) ?? i);
  };
}
var G = (e, t) => `${e}\x00${t}`;
function ft(e, t, o) {
  let s = e.taking.get(t);
  if ((e.taking.delete(t), s === void 0)) return;
  let i = new Set();
  for (let { plugin: u, handle: p } of bXe(o))
    for (let [n, y] of e.environments) if (y.name === u) i.add(G(n, p));
  for (let u of s) if (!i.has(u)) e.presses.delete(u);
}
function C(e, t) {
  let o = e.environments.get(t);
  if (o === void 0) throw new je(`environment ${t} is not loaded`);
  return o;
}
function Ee(e, t) {
  let o = e.framing.getStore();
  return o?.environmentId === t ? o.registration : void 0;
}
var hsn = (e, t) => bii({ next: () => t(() => e.next()), return: () => t(() => lct(e)) });
function re(e, t, { event: o, raised: s, leftOut: i }) {
  let { environment: u, name: p, nextTo: n, scan: y } = e;
  for (let c of t) {
    if (_Jo(c) && !n.has(c))
      throw new je(
        `${p}: next.to("${c}") refused: its hooks module does not spell ${rUa(c)} in a literal the scan reads (host rule)`,
      );
    if (
      c === "user" &&
      !(s === void 0
        ? OUa(y, o)
        : Ues({
            clauses: u.activation.registrations.registered.filter((v, m) => i?.includes(m) !== !0),
            scan: y,
            event: o,
            raised: s,
          }))
    )
      throw new je(
        `${p}: next.to("user") refused: no hook of its module that spells it stands on this dispatch of ${o} (host rule)`,
      );
  }
}
function He({ name: e, result: t, component: o }, { counted: s }) {
  try {
    return eUd(t, e);
  } catch (i) {
    let u = [...s];
    if (
      !(
        (i instanceof Bts && hct(u) > TXe / 4) ||
        (i instanceof lts && u.some((n) => fct(n, _oe * 2)))
      )
    )
      throw i;
    return (
      zc().log(
        `ui.render: ${i.message}, over what next(e) handed it; drawing the engine's own`,
        "warn",
      ),
      euo.has(o) ? e0 : BJo
    );
  }
}
function Re(e, t, o) {
  let { environmentId: s, name: i, mayDrawShader: u } = t,
    p = He(t, o);
  if (
    (t.component === "Ask" || t.component === "CommandRow") &&
    !t.isVouched &&
    (fct(p, z$e - _oe) || hct(p) > kae / 2)
  )
    throw new je(
      `${i}: returned ${t.component === "Ask" ? "an Ask" : "a CommandRow"} tree past half a tree's depth or ${kae / 2} values`,
    );
  return fTd(p)
    ? sUd({
        tree: p,
        plugin: i,
        seen: o.seen,
        groups: o.groups,
        parts: o.parts,
        mayDrawShader: u,
        take: (y, c) => {
          let x = G(s, y),
            g = !e.presses.has(x);
          e.presses.set(x, c);
          let v = e.dispatching.getStore();
          if (g && v !== void 0) e.taking.get(v)?.add(x);
        },
      })
    : p;
}
function Oe(e, t, o) {
  let s = Pli(o) ? X$a(e, t) : void 0;
  return s === void 0 ? o : ins(o, s);
}
function X(e, t, o) {
  let {
      environmentId: s,
      event: i,
      resolver: u,
      leftOut: p,
      ended: n,
      caughtAnswered: y,
      endedReached: c,
      withheld: x,
    } = t,
    g = C(e, s),
    { environment: v, name: m, tier: h, isPersons: w, answersForEngine: P, scan: O } = g,
    H = O.namesShader === !0 || P,
    U = o ?? v.activation.registrations.get(i, p) ?? (p && { run: (a, l) => l(a) });
  if (!U) throw new je(`${m}: no ${i} handler`);
  let { run: z, catch: K } = U,
    W = w === !1 && (_Xe.some((a) => a === h) || P);
  function B(a, l, S) {
    return u !== void 0
      ? Te(e, v, { result: a, resolver: u, plugin: m, mayDrawShader: H })
      : i === "ui.render"
        ? Re(
            e,
            {
              environmentId: s,
              name: m,
              result: a,
              component: Object(S).component,
              mayDrawShader: H,
              isVouched: W,
            },
            l,
          )
        : v.leaving(a, i);
  }
  function V(a, { seen: l, groups: S, parts: F, counted: T }) {
    function b(E) {
      if (i === "ui.render" && E !== null && fTd(E) && !T.has(Object(E))) {
        T.add(Object(E));
        let A = B$e(E);
        for (let R of bXe(E, A)) l.add(jes(R.plugin, R.handle));
        for (let R of oJo(E, A)) l.add(lUa(R));
        for (let R of oUd(E, A)) l.add(cUa(R));
        for (let R of Z$d(E, A)) l.add(dUa(R));
        for (let R of tUd(E, A)) l.add(R);
        for (let R of A) {
          let M = Wes(R);
          if (M !== void 0) l.add(M);
        }
        for (let R of Q$d(E, A)) {
          let M = Bes(R);
          S.set(M, (S.get(M) ?? 0) + 1);
        }
        for (let R of nUd(E, A)) F.set(R, (F.get(R) ?? 0) + 1);
      }
      return E;
    }
    return {
      own: v.nextFor(
        _Tt({
          call: async (E) => (v.freezeForNext(aQo(E, m)), b(await a(E))),
          to: async (E, ...N) => (
            v.freezeForNext(aQo(E, m)), re(C(e, s), N, t), b(await nJo(E, a, N))
          ),
          signal: a.signal,
          is: a.is,
          event: a.event,
          origin: a.origin,
          trace: () => a.trace,
          budget: () => a.budget,
          caught: yii(a),
        }),
        i,
      ),
      noted: b,
    };
  }
  let L = oe({ environment: v, name: m, event: i });
  async function r(a, l, S) {
    let F = J$d();
    try {
      let T = L(l, S.signal),
        { own: b, noted: q } = V(S, F),
        E = i === "ui.render" ? e.handing.run(q, a, T, b) : a(T, b);
      return B(await E, F, l);
    } catch (T) {
      throw Oe(i, l, T);
    }
  }
  async function f(a, l, S) {
    if ((c?.(s, l), a.called))
      await S(l).then(void 0, () => {
        return;
      });
    throw new je(a.reason);
  }
  return {
    name: m,
    environmentId: s,
    tier: h,
    ...(W && { isVouched: W }),
    ...!1,
    ...(P && { answersForEngine: P }),
    ...(t.isToolBody === !0 && { isToolBody: () => !0 }),
    applied: v.applyIn,
    ...(K && {
      catch: async (a, l) => {
        let S = await r(K, a, l);
        if (S !== void 0) y?.(s);
        return S;
      },
    }),
    ...(x && { withheld: x }),
    run: (a, l) => (n === void 0 ? r(z, a, l) : f(n, a, l)),
  };
}
function ne(e, t, o) {
  let s = JKe.getStore(),
    i = Ges.get(o)?.over,
    u = i && s?.hold?.(e);
  if (u === void 0) return t;
  return (
    t.result.then(u, u),
    dc(i, { abort: u }),
    zes(EY(hsn(t, (p) => JKe.run(s, p))), () => void t.return(Object()).then(u, u))
  );
}
function Fe(e, t) {
  let o = e.answering.getStore();
  return o?.event === "ui.press" && o.environmentId === t ? o.sent : void 0;
}
function be(e) {
  let t = e.serving.getStore();
  return t !== void 0 && e.servingLive.has(t.callId) ? t.callId : e.closing.get(t?.stream);
}
function se(e, t) {
  return {
    environmentId: t,
    dispatchId: e.dispatching.getStore(),
    registration: Ee(e, t),
    serving: be(e),
    rootEvent: Se(e, t) ?? (SXe.getStore()?.holdsKey ? "ui.key" : void 0),
    pressing: Fe(e, t),
    ...!1,
  };
}
var At = (e, t) => (o, s, i) => {
  let u = (n) => {
    let y = {
      ...se(e, t),
      op: o,
      args: s,
      signal: n === void 0 || i === void 0 ? (n ?? i) : AbortSignal.any([i, n]),
    };
    return hii(() => e.hostOps(y));
  };
  if (act(o) || hIe(o)) return u();
  let p = cTd(_sn(o, s), u);
  return o === "ui.render" ? p.then(e.handing.getStore()) : p;
};
var Pt = (e, t) => (o, s, i, u) => {
  let p = new AbortController(),
    n = SXe.getStore()?.opCutOf(o),
    y = AbortSignal.any([i, p.signal, n].filter((m) => m !== void 0)),
    c = hsn(e.hostStreamOps({ ...se(e, t), op: o, args: s, signal: y }), (m) =>
      cTd(o, () => hii(m)),
    ),
    x = JKe.getStore()?.hold?.(t),
    g = dc(i, {
      abort: () =>
        void c
          .return(void 0)
          .catch(() => {})
          .finally(x),
    });
  async function* v() {
    try {
      let m = yield* c;
      if (m === void 0 && i?.aborted && !u) throw new je(`${o}: aborted`);
      return m ?? (i?.aborted ? u : void 0);
    } catch (m) {
      if (p.signal.aborted) return;
      if (i?.aborted && u !== void 0) return u;
      throw m;
    } finally {
      g(), x?.();
    }
  }
  return zes(EY(v), () => {
    g(), x?.(), p.abort(new je(`${o}: the stream was let go`));
  });
};
function Nt(e, { event: t, leftOut: o }, [s, i]) {
  let { environment: u, name: p } = C(e, s);
  return u.activation.registrations.catches(
    t,
    te({ environment: u, name: p, event: t, e: i }),
    o?.find((n) => n.environmentId === s)?.registrations,
  );
}
function _t(e, t) {
  let { environmentId: o, request: s, core: i } = t,
    u = C(e, o),
    p = s.environments.filter((y) => e.environments.has(y));
  if (p.length === 0) return Promise.resolve(i);
  let n = { surface: s.surface, component: s.component };
  return ZT({
    e: n,
    handlers: p.map((y) => X(e, { environmentId: y, event: "ui.resolve", resolver: o })),
    site: mu["ui.resolve"],
    bottom: () => Promise.resolve(i),
    origin: { plugin: u.name, tier: u.tier },
  });
}
var Kt = (e, t) => {
  e.delete(t);
};
var Wt = () => ({ event: "session.start", isLive: !0, answersUntil: Number.POSITIVE_INFINITY });
function ue(e, t) {
  let { environmentId: o, event: s, leftOut: i } = t,
    u = C(e, o),
    { environment: p, name: n, tier: y } = u,
    c = oe({ environment: p, name: n, event: s });
  function x(v) {
    return p.streamNextFor(
      _ii({
        ...Nes(v),
        ...!1,
        call: (m) => (p.freezeForNext(aQo(m, n)), ne(o, v(m), v.signal)),
        to: (m, ...h) => (
          p.freezeForNext(aQo(m, n)), re(C(e, o), h, t), ne(o, oUa(m, v, h), v.signal)
        ),
      }),
    );
  }
  let g = (v, m) => hsn(m, (h) => e.framing.run({ environmentId: o, registration: v }, h));
  return p.activation.registrations.streamClauses(s, i).map((v) => {
    if (v.kind === "value") return iUd(X(e, t, v.hook), (P, O) => ne(o, P, O));
    let { registration: m } = v,
      h = (P) => async (O, H) => g(m, await P(c(O, H.signal), x(H))),
      w = v.catch;
    return {
      name: n,
      environmentId: o,
      tier: y,
      ...!1,
      run: h(v.open),
      ...(w !== void 0 && { catch: h(w) }),
    };
  });
}
function zt(e, { request: t, hostNext: o, signal: s }) {
  let { event: i, leftOut: u, environments: p } = t,
    n = p.flatMap((c) =>
      ue(e, {
        environmentId: c,
        event: i,
        raised: t.payload,
        ...!1,
        leftOut: u?.find((x) => x.environmentId === c)?.registrations,
      }),
    ),
    y = (c, x, g = Fco) => o(c, x, g);
  return {
    e: t.payload,
    handlers: n,
    site: AY(i, t.raise),
    signal: s,
    isHopFold: !0,
    bottom: y,
    origin: t.origin,
    floors: t.floors,
    seal: t.seal,
  };
}
function J$a({
  hostOps: e,
  hostStreamOps: t,
  inputs: o,
  stamp: s,
  createEnvironment: i,
  servedBudgetMs: u = bae,
  namesAuthor: p,
}) {
  let n = it(e, t, s),
    {
      environments: y,
      loading: c,
      dispatching: x,
      framing: g,
      serving: v,
      answering: m,
      presses: h,
    } = n,
    w = (r, f) => f(),
    P = (r, f) => f(),
    O = new Map(),
    H = (r, f) => SXe.exit(() => g.run(void 0, () => m.run(void 0, () => v.run(r, P, r, f))));
  function U(r, f) {
    let a = O.get(r);
    O.delete(r),
      H(a?.closed && { callId: 0, callers: [], stream: r }, () =>
        w(a?.served, () => {
          a?.controller.abort(new je(f)),
            Promise.resolve(a?.steps)
              .then((l) => l?.return(void 0))
              .catch(() => {})
              .then(a?.closed);
        }),
      );
  }
  function z(r) {
    Kt(n.servingLive, r), U(r, `not answered within ${u}ms`);
  }
  async function K(r, f, a) {
    let { id: l } = r;
    if (f === "ui.render") n.taking.set(l, new Set());
    let S,
      T = f === "session.start" ? Wt() : void 0;
    try {
      return ((S = await x.run(l, () => w(r, () => m.run(T, a)))), S);
    } finally {
      if (T !== void 0) T.isLive = !1;
      ft(n, l, S);
    }
  }
  async function W(r, f, a) {
    let l = new Set(),
      S = r.event === J ? { isGiven: !1 } : void 0,
      F = new Map(),
      T = r.event === "ui.render" && tai(r.payload) ? he(r.payload) : void 0,
      b,
      q = [],
      E = p && r.event === "command.run";
    try {
      b = await K(r, r.event, () =>
        ZT({
          e: r.payload,
          handlers: r.environments.map((I) =>
            X(n, {
              environmentId: I,
              event: r.event,
              raised: r.payload,
              ...!1,
              leftOut: r.leftOut?.find((_) => _.environmentId === I)?.registrations,
              isToolBody: r.toolBodies?.includes(I),
              ended: r.ended,
              caughtAnswered: (_) => l.add(_),
              ...(S && {
                withheld: () => {
                  S.isGiven = !0;
                },
              }),
              endedReached: (_, Y) => F.set(_, Y),
            }),
          ),
          site: T?.site ?? AY(r.event, r.raise),
          signal: a,
          isHopFold: !0,
          trace: E ? (I) => void (q = I) : void 0,
          bottom: (I, _, Y = Fco) => (T?.reach(I), f(I, _, Y)),
          origin: r.origin,
          floors: r.floors,
          seal: r.seal,
          cutAt: r.cutAt,
        }),
      );
    } catch (I) {
      throw S?.isGiven === !0 ? ins(I, { isNoted: !0 }) : I;
    }
    let N = [...F].find(([I]) => I === r.ended?.kept),
      A = N !== void 0 && !l.has(N[0]) && !Nt(n, r, N),
      R = E && yEe(q, "text", Object(b).text),
      M =
        R &&
        Object(R.returned).ref === void 0 &&
        Object(R.received).args !== Object(r.payload).args;
    return {
      ...(T?.told(b) ?? { result: b }),
      ...(r.ended !== void 0 && { answered: [...l] }),
      ...(A && { unmatched: !0 }),
      ...(S?.isGiven === !0 && { withheld: !0 }),
      ...(R && !M && { textBy: R.plugin }),
    };
  }
  let B = (r, f) => hsn(f, (a) => x.run(r.id, () => w(r, () => m.run(void 0, a)))),
    V = (r, f, a) => EY(B(r, kii(zt(n, { request: r, hostNext: f, signal: a })))),
    L = (r) => r;
  return {
    opFailureOf: (r) =>
      Array.from(y.values(), (f) => f.environment.opFailureOf(r)).find((f) => f !== void 0),
    ownsValue: (r) => Array.from(y.values()).some((f) => f.environment.ownsValue(r)),
    has: (r) => y.has(r),
    async load(r, f) {
      let a = new AbortController();
      c.set(r, a);
      let l;
      try {
        l = await i(At(n, r), f, {
          stamp: s ? { view: s, environmentId: r } : void 0,
          signal: a.signal,
          hostStream: Pt(n, r),
          inputs: o?.(),
          framed: (S, F) => g.run({ environmentId: r, registration: S }, F),
          blamedFor: () => pe(n)[0],
          blamedWalk: tt(n, r),
        });
      } finally {
        c.delete(r);
      }
      return (
        y.set(r, {
          environment: l,
          name: f.pluginName,
          tier: f.tier,
          isPersons: f.isPersons,
          isRequired: f.isRequired,
          nextTo: new Set(f.scan.nextTo ?? []),
          scan: f.scan,
          answersForEngine: zco(f.modulePath),
        }),
        { registered: l.activation.registrations.registered }
      );
    },
    unload(r) {
      c.get(r)?.abort(), c.delete(r);
      let f = y.get(r);
      if (f) {
        for (let [a, l] of O) if (l.environmentId === r) U(a, que(f.name).message);
        y.delete(r), n.resolving.delete(r), f.environment.dispose();
      }
      for (let a of h.keys()) if (a.startsWith(G(r, 0).slice(0, -1))) h.delete(a);
    },
    dispatch: W,
    dispatchStream: V,
    link: (r) => X(n, L(r)),
    linkStreams: (r) => ue(n, L(r)),
    within: K,
    withinSteps: B,
    async resolveTables(r, f) {
      let { environment: a } = C(n, r),
        l = (n.resolving.get(r) ?? 0) + 1;
      n.resolving.set(r, l);
      let S = Dl(le),
        F = await Promise.all(
          f.map(async (b) => ({
            surface: b.surface,
            component: b.component,
            answer: await _t(n, { environmentId: r, request: b, core: S()[b.surface] }),
          })),
        );
      if (y.get(r)?.environment === a && n.resolving.get(r) === l) a.storeResolved(F);
    },
    build: (r, f, a) => {
      C(n, r).environment.activation.finalize(f, a);
    },
    callInterface(r, { name: f, method: a, args: l }, S) {
      let { environment: F } = C(n, r),
        T = S?.stream,
        b = T !== void 0,
        q = void 0,
        E = b && T < 0 ? O.get(-T) : void 0;
      if (S && b && E?.environmentId === r)
        return (
          n.closing.set(-T, S.callId),
          new Promise((D) => {
            (E.closed = D), O.set(T, { ...E, steps: void 0 });
          }).finally(() => {
            n.closing.delete(-T), O.delete(T);
          })
        );
      let N =
          b && T !== S?.callId
            ? O.get(T)
            : { environmentId: r, controller: new AbortController(), served: S },
        A = S;
      if (N?.environmentId !== r) throw new je(`$.${f}.${a}: no stream is open`);
      if (A) n.servingLive.add(A.callId), O.set(T ?? A.callId, N);
      let M =
        A !== void 0 && !b && !0 && u !== Number.POSITIVE_INFINITY
          ? setTimeout(z, u, A.callId)
          : void 0;
      function I() {
        if ((clearTimeout(M), A)) n.servingLive.delete(A.callId);
        if (A && !b) O.delete(A.callId);
      }
      let { signal: _ } = N.controller,
        Y = (D) => SUa(s, A?.callers ?? [], D),
        fe = () => ({ name: f, method: a, args: F.cloneIn(l) }),
        ce = void 0,
        yo = (D) => x.exit(() => n.handing.exit(() => H(ce ?? A, D))),
        de = () => {
          return;
        },
        Pe = () =>
          Y(() => de() ?? F.activation.callInterface(fe(), _)).then(ce ? void 0 : F.leaving),
        Ne = async () => {
          (N.raced ??= $co(new Promise((go, Ie) => dc(_, { abort: Ie })))),
            (N.steps ??= Y(() => de() ?? F.activation.openInterface(fe(), _)));
          let D = await N.raced(N.steps);
          _.throwIfAborted();
          let ie = await N.raced(Y(() => D.next()));
          if (ie.done === !0) O.delete(Number(T));
          return { done: ie.done === !0, value: F.leaving(ie.value) };
        };
      try {
        return H(A, b ? Ne : Pe).finally(I);
      } catch (D) {
        throw (I(), D);
      }
    },
    abortCall: U,
    press(r, { handle: f, sent: a }, l) {
      let { environment: S } = C(n, r),
        F = h.get(G(r, f));
      if (F === void 0)
        return Promise.reject(
          new je(`ui.press/ui.input/ui.select: no handler is held under handle ${f}`),
        );
      let T = Qe(a, r, l);
      return g.run(void 0, () =>
        m.run(T, w, void 0, () =>
          S.invoke(F, [S.cloneIn(l)])
            .then(() => {
              return;
            })
            .finally(() => {
              T.isLive = !1;
            }),
        ),
      );
    },
    releasePresses: (r, f) => {
      for (let a of f) h.delete(G(r, a));
    },
  };
}
function eJo(e, t) {
  for (let o of e.values()) o.reject(new je(t));
  e.clear();
}
function _Ee(e, t) {
  let o = e.get(t);
  return (e.delete(t), o);
}
var mii = 0;
var V$d = 3;
var Q$a = 2;
var Z$a = 1;
var xm = Object.freeze({ done: !0, value: void 0 });
export { ZXo, X$a, yEe, hsn, J$a, eJo, _Ee, mii, V$d, Q$a, Z$a };
