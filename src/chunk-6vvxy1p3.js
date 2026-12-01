// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Go, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, OM } from "/$bunfs/root/chunk-rvqzspvp.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E7 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { _N, eFr, n$o, ZS } from "/$bunfs/root/chunk-nmxv13n0.js";
import { pg } from "/$bunfs/root/chunk-f933qxrf.js";
import {
  Yo,
  cv,
  O6e,
  xA,
  _we,
  _je,
  nMt,
  rte,
  LNs,
  gp,
  zM,
  V3t,
  Ri,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { PG } from "/$bunfs/root/chunk-mhwf42g5.js";
import { mst } from "/$bunfs/root/chunk-nb5tkh7r.js";
import { m5l } from "/$bunfs/root/chunk-hahse2p4.js";
import { V4t, Wi, Fee, Mgn, bxo } from "/$bunfs/root/chunk-4a76ve7t.js";
import { nre } from "/$bunfs/root/chunk-pygdp6g7.js";
import { zdn, Hgo, Ngo, qyi } from "/$bunfs/root/chunk-m3vf1gmr.js";
import { ZSe, Oet, Fle } from "/$bunfs/root/chunk-gxz2ekks.js";
import { ucn, nSi, car } from "/$bunfs/root/chunk-vjgm8e76.js";
import { j1n } from "/$bunfs/root/chunk-85fyxjz4.js";
import { WMe, cZa, cun, K2t } from "/$bunfs/root/chunk-3mtxnr8h.js";
import { Lkl } from "/$bunfs/root/chunk-9gak00cq.js";
import { R8, pq } from "/$bunfs/root/chunk-nf0mrbbp.js";
import { Tg } from "/$bunfs/root/chunk-s2an2jyh.js";
import { sTr } from "/$bunfs/root/chunk-7b983meh.js";
import { x8 } from "/$bunfs/root/chunk-z81dkdgq.js";
import { $F } from "/$bunfs/root/chunk-t2bgn12n.js";
import { dce, LQl, HQl, Kpa, NQl, uRn, KZn, Qzr } from "/$bunfs/root/chunk-aagnn98d.js";
import { Yr } from "/$bunfs/root/chunk-8k17a733.js";
import { Vk } from "/$bunfs/root/chunk-q6qb8qfn.js";
import { Xze, Jen } from "/$bunfs/root/chunk-npy2k0zt.js";
import { Mo, dp } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Pp, C } from "/$bunfs/root/chunk-g9vxew3r.js";
function X() {
  return import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js").mcpClientModule();
}
function w7a(e, n) {
  return {
    ...n,
    clients: Pp(n.clients, e.clients) ? e.clients : n.clients,
    tools: Pp(n.tools, e.tools) ? e.tools : n.tools,
  };
}
function jyi(e, n, o, f) {
  if (Object.hasOwn(n, e)) return n[e];
  if (o && !rte.has(o.scope)) return o;
  return f ? f(e) : (o ?? null);
}
function b7a(e, n) {
  if (!e.clients.some((o) => o.name === n)) return e;
  return {
    ...e,
    clients: e.clients.map((o) =>
      o.name === n ? { name: n, type: "disabled", config: o.config } : o,
    ),
    tools: _we(e.tools, n),
  };
}
function oir(e) {
  return e.client.type === "needs-auth" ? { ...e, tools: Fle(e.client.name, e.client.config) } : e;
}
function acs(e, n) {
  let o = Mo(n);
  return {
    tools: e.tools.filter((f) => dp(f, n, o)),
    commands: e.commands.filter((f) => xA(f, n)),
    resources: e.resources[n],
    resourceTemplates: e.resourceTemplates[n],
  };
}
function Lzt(e, n) {
  let o = n.type !== "failed" ? gp(e, n.config) : void 0;
  if (o === "managed-policy") return N(e, n.config, o);
  if (Ri(e) && !O6e(n)) return { name: e, type: "disabled", config: n.config };
  return o ? N(e, n.config, o) : void 0;
}
function N(e, n, o) {
  return { name: e, type: "failed", config: n, ...cv(o, e, n) };
}
function ae(e, n) {
  return n.asked || e === void 0 || x8(n.client, e.config) === n.client ? n : R8(e.config, n);
}
function fe(e, n, o) {
  let { incoming: f, result: P, outcome: A } = o;
  if (A === "refused") {
    let g = f.asked ? P.client : j1n(P.client, n.config);
    return g === P.client ? P : { ...P, client: g };
  }
  if (x8(P.client, n.config) === P.client) return P;
  let p = ae(n, f);
  if (p.client.type === "disabled") return p;
  let b = Lzt(e, p.client);
  return b ? { ...p, client: b, tools: [], commands: [] } : p;
}
function nBe(e, n, o) {
  let { getAppState: f, setAppState: P, getDynamicMcpState: A, setDynamicMcpState: p } = e,
    b = () => {
      if (o.client.type === "connected")
        X()
          .detachAndCloseConnection(o.client)
          .catch(() => {});
    },
    g = f().mcp.clients.find((y) => y.name === n),
    S = A().clients.find((y) => y.name === n);
  if (!g && !S) return (b(), "dropped");
  let i = Yr(n, o.client.config),
    T = (y) => y !== void 0 && Yr(n, y.config) !== i;
  if (T(g) || T(S))
    return (
      t(`[MCP] ${n}: dropping a settlement whose slot config changed mid-flight`), b(), "dropped"
    );
  if (Mgn(o.client.config, o.attemptEpoch))
    return (
      t(
        `[MCP] ${n}: settlement superseded by an account switch \u2014 closed, not installed (the identity boundary owns the row)`,
      ),
      b(),
      "superseded"
    );
  let u = ae(g ?? S, o),
    h = u,
    _ = "applied";
  if (u.client.type !== "disabled") {
    let y = Lzt(n, u.client);
    if (y) {
      if ((b(), y.type === "failed"))
        X()
          .dropDiscoveryEntry(n, u.client.config)
          .catch(() => {});
      (h = { client: y, tools: [], commands: [], resources: [], attemptEpoch: o.attemptEpoch }),
        (_ = "refused");
    }
  }
  if (
    (P((y) => {
      let k = WMe(y, n, h, { appendIfAbsent: h.client.config.type !== "sdk" }),
        U = !!h.resources && h.resources.length > 0,
        x = !!h.resourceTemplates && h.resourceTemplates.length > 0;
      return U && x
        ? k
        : {
            ...k,
            mcp: {
              ...k.mcp,
              resources: U ? k.mcp.resources : Vk(k.mcp.resources, n),
              resourceTemplates: x ? k.mcp.resourceTemplates : Vk(k.mcp.resourceTemplates, n),
            },
          };
    }),
    !S)
  )
    return _;
  let r = Mo(n),
    R = A(),
    B = g === void 0 ? h : fe(n, S, { incoming: o, result: h, outcome: _ });
  return (
    p({
      ...R,
      clients: R.clients.map((y) => (y.name === n ? B.client : y)),
      tools: C([...R.tools.filter((y) => !dp(y, n, r)), ...B.tools]),
    }),
    _
  );
}
function le({ getAppState: e, setAppState: n, getDynamicMcpState: o, setDynamicMcpState: f }) {
  return {
    getClients: () => e().mcp.clients,
    getSuppressedPluginServers: () => e().mcp.suppressedPluginMcpServers ?? [],
    applyMcpUpdate: (P) => {
      let A = new Set();
      if (
        (n((g) => {
          let S = P(g.mcp),
            i = new Set(S.clients.map((T) => T.name));
          return (
            (A = new Set(g.mcp.clients.filter((T) => !i.has(T.name)).map((T) => T.name))),
            { ...g, mcp: S }
          );
        }),
        A.size === 0)
      )
        return;
      let p = o();
      if (!p.clients.some((g) => A.has(g.name))) return;
      let b = [...A].map((g) => [g, Mo(g)]);
      f({
        ...p,
        clients: p.clients.filter((g) => !A.has(g.name)),
        tools: p.tools.filter((g) => !b.some(([S, i]) => dp(g, S, i))),
      });
    },
  };
}
function k7a(e) {
  let n = lt(),
    o = Promise.all([n.headlessConnectorMountInFlight, n.headlessConnectorsAtStart]).then(() => {
      if (!V3t()) throw new Go("This session does not load claude.ai connectors.");
      return (Oet(e.storageV5), qyi(le(e), e.storageV5, e.credentials, !0));
    }),
    f = o
      .then((P) => P.settled)
      .catch(() => {})
      .finally(() => {
        if (n.headlessConnectorMountInFlight === f) n.headlessConnectorMountInFlight = void 0;
      });
  return ((n.headlessConnectorMountInFlight = f), o.then((P) => P.mounted).then(() => {}));
}
function rir(e) {
  if (!ZS()) return;
  let {
    getAppState: n,
    setAppState: o,
    getDynamicMcpState: f,
    setDynamicMcpState: P,
    storageV5: A,
    credentials: p,
    force: b = !1,
    spareUnchangedFrom: g,
  } = e;
  Oet(A);
  let S = X(),
    i = lt();
  if (!S.mcpIdentityChangedSinceLastCheck() && !b) return i.headlessConnectorMountInFlight;
  let T = !b || !n$o(V4t()),
    u = f(),
    h = [...n().mcp.clients, ...u.clients],
    _ = new Set(),
    r = new Set(),
    R = new Set(),
    B = new Set();
  if (g) {
    for (let s of h) B.add(s.name);
    for (let s of h) if (!g.has(s) || s.type === "pending") B.delete(s.name);
  }
  for (let s of h) {
    if (!_N(s.config) || B.has(s.name)) {
      R.add(Yr(s.name, s.config));
      continue;
    }
    if ((S.disposeServerConnectionDetached(s.name, s.config), s.config.scope === "claudeai")) {
      r.add(s.name);
      continue;
    }
    if (s.type !== "disabled") _.add(s.name);
  }
  S.evictAllMcpMemosOnIdentityChange(R, eFr(h)), PG().clear();
  let y = Object.create(null),
    k = new Set(),
    U = e.getHostOwnedConfigs?.() ?? u.configs;
  for (let s of h) {
    if (!_.has(s.name) || !T) continue;
    let D = y[s.name] ?? jyi(s.name, U, s.config, zM);
    if (!D) {
      k.add(s.name);
      continue;
    }
    let O = (y[s.name] ??= D);
    if (O !== s.config && Yr(s.name, O) !== Yr(s.name, s.config))
      t(
        `[MCP] ${s.name}: appState and dynamic-store rows disagree on config at the identity boundary \u2014 converging both under the ${Object.hasOwn(U, s.name) ? "host's" : "appState row's"} config and re-dialing it`,
        { level: "warn" },
      );
  }
  let x = new Map(),
    V = V3t() && T,
    L = Object.create(null);
  for (let [s, D] of Object.entries(y)) {
    if (V && LNs(D)) {
      (L[s] = D), delete y[s];
      continue;
    }
    let O = gp(s, D);
    if (O) x.set(s, N(s, D, O)), delete y[s];
  }
  let j = [..._, ...r];
  if (j.length > 0) {
    let s = j.map((v) => [v, Mo(v)]),
      D = (v) => s.some(([F, q]) => dp(v, F, q)),
      O = (v) =>
        r.has(v.name)
          ? []
          : _.has(v.name)
            ? [
                !T || k.has(v.name)
                  ? bxo(v.name, v.config)
                  : (x.get(v.name) ?? {
                      name: v.name,
                      type: "pending",
                      config: y[v.name] ?? L[v.name] ?? v.config,
                    }),
              ]
            : [v];
    o((v) => ({
      ...v,
      mcp: {
        ...v.mcp,
        clients: v.mcp.clients.flatMap(O),
        tools: v.mcp.tools.filter((F) => !D(F)),
        commands: v.mcp.commands.filter((F) => !j.some((q) => xA(F, q))),
        resources: Vk(v.mcp.resources, j),
        resourceTemplates: Vk(v.mcp.resourceTemplates, j),
      },
    })),
      P({ ...u, clients: u.clients.flatMap(O), tools: u.tools.filter((v) => !D(v)) });
  }
  let z, Y;
  if (V) {
    let s = qyi(le(e), A, p);
    s.settled.catch(() => {}), (Y = s.mounted.catch(() => "mounted"));
    let D = s.mounted
      .then(
        () => {},
        (O) => t(`MCP connector refetch after account switch failed: ${d(O)}`, { level: "warn" }),
      )
      .finally(() => {
        if (i.headlessConnectorMountInFlight === D) i.headlessConnectorMountInFlight = void 0;
      });
    i.headlessConnectorMountInFlight = z = D;
  }
  if (_.size === 0 || !T) return z;
  let Q = (s) => void Wyi(e, s, "MCP re-dial after account switch");
  if ((Q(y), Object.keys(L).length === 0 || !Y)) return z;
  let J = Wi(),
    M = Y.then((s) => {
      if (s === "superseded" || !Fee(J)) return;
      let D = Object.create(null);
      for (let [O, v] of Object.entries(L)) {
        let F = gp(O, v);
        if (F) nBe(e, O, { client: N(O, v, F), tools: [], commands: [], attemptEpoch: J });
        else D[O] = v;
      }
      if (Object.keys(D).length > 0) Q(D);
    }).catch((s) =>
      t(`MCP re-dial of held claude.ai proxy entries after account switch failed: ${d(s)}`, {
        level: "warn",
      }),
    ),
    E = Promise.all([z, M])
      .then(() => {})
      .finally(() => {
        if (i.headlessConnectorMountInFlight === E) i.headlessConnectorMountInFlight = void 0;
      });
  return ((i.headlessConnectorMountInFlight = E), E);
}
function Wyi(e, n, o, f) {
  let { getAppState: P, setAppState: A, getDynamicMcpState: p } = e,
    { storageV5: b, credentials: g } = e,
    S = X(),
    i = (u) => {
      if (!f?.aborted) nBe(e, u.client.name, u);
      else if (u.client.type === "connected") S.detachAndCloseConnection(u.client).catch(() => {});
    },
    T = {
      getClients: () => [...P().mcp.clients, ...p().clients],
      getSuppressedPluginServers: () => P().mcp.suppressedPluginMcpServers ?? [],
      applyMcpUpdate: (u) => A((h) => ({ ...h, mcp: u(h.mcp) })),
      signal: f,
    };
  return S.getMcpToolsCommandsAndResources(i, n, b, g)
    .catch((u) => t(`${o} failed: ${d(u)}`, { level: "warn" }))
    .finally(() => {
      Ngo(n, T, b, i).catch((u) => t(`${o}: the retry failed: ${d(u)}`, { level: "warn" }));
    });
}
function Gyi(e, n, o, f) {
  let P = pq(o, e),
    A = o !== void 0 && o.type !== "disabled" && Yr(e.name, o.config) === Yr(e.name, n);
  return !P && (!f || !A);
}
var ue = 5,
  ge = 1000;
function v7a(e) {
  let { getAppState: n, getDynamicMcpState: o, now: f = Date.now, random: P = Math.random } = e,
    A = new WeakSet(),
    p = new WeakMap(),
    b = new WeakMap(),
    g = (S, i, T) => {
      let u = i > 1 ? KZn(i - 1, P) - T : 0,
        h = [...n().mcp.clients, ...o().clients].some((_) => pq(_, S));
      if (u <= 0 || !h || e.isControlReconnectInFlight(S.name)) return 0;
      try {
        e.onHeldOff?.(i, u);
      } catch (_) {
        t(`MCP reconnect hold-off observer failed for ${S.name}: ${d(_)}`, { level: "warn" });
      }
      return (
        Ge(
          S.name,
          `${S.config.type} transport closed again soon after it connected: reconnecting in ${u}ms`,
        ),
        u
      );
    };
  return (S) => {
    for (let i of S) {
      if (i.type === "connected") b.set(i.client, i);
      if (i.type !== "connected" || A.has(i.client) || !Se(i.config)) continue;
      A.add(i.client);
      let T = f(),
        u = (h) => {
          if (Yo() || e.isRunEnding()) return;
          i.cleanup().catch(() => {});
          let _ = Math.max(0, f() - T),
            r = _ < LQl ? (p.get(i.client) ?? 0) + 1 : 0;
          (async () => {
            let R = g(i, r, _),
              B = e.sleep ?? de;
            if (R > 0) await B(R);
            let y = () => b.get(i.client) ?? i;
            for (
              let k = 0;
              R > 0 && k < ue && (await X().hasUnsettledDial(y().name, y().config));
              k++
            )
              await B(ge);
            await Ce(e, y(), h, r, R > 0, (k, U) => p.set(k.client, U));
          })().catch((R) =>
            t(`MCP reconnect after close failed for ${i.name}: ${d(R)}`, { level: "warn" }),
          );
        };
      if ((m5l(i, () => u(!1)), $F(i))) setImmediate(u, !0);
    }
  };
}
function de(e) {
  return G(e, void 0, { unref: !0 });
}
function Se(e) {
  return e.type !== void 0 && e.type !== "stdio" && e.type !== "sdk";
}
async function Ce(e, n, o, f, P, A) {
  let {
      getAppState: p,
      getDynamicMcpState: b,
      storageV5: g,
      credentials: S,
      isControlReconnectInFlight: i,
      isRunEnding: T,
      onReconnected: u,
      sleep: h = de,
      random: _ = Math.random,
    } = e,
    { name: r, config: R } = n,
    B = Wi(),
    y = () => Yo() || T() || (Wi() !== B && _N(R)),
    k = () => p().mcp.clients.find((M) => M.name === r) ?? b().clients.find((M) => M.name === r),
    U = n,
    x = () => k() === U,
    V = (M) => {
      nBe(e, r, M);
    },
    L = X(),
    j = n,
    z = dce + HQl,
    Y = dce + uRn,
    Q = !0,
    J = (M) => M <= z || (M <= Y && Q && ucn(j));
  for (let M = 1; J(M); M++) {
    let E = M - dce,
      s = M > z,
      D = s && M < Y ? "no_longer_allowed" : "gave_up";
    if (M > 1) {
      let I = zdn().jitter;
      await h(
        s
          ? Qzr(E, _)
          : E > 0
            ? OM({ baseMs: Kpa, capMs: NQl, floorMs: Kpa / 2, attempt: E - 1, random: _ })
            : KZn(M - 1, _, I > 0 ? { kind: "proportional", ratio: I } : void 0),
      );
    }
    using O = E > 0 ? Hgo([r]) : void 0;
    if (y() || !x()) return;
    let v = Wi(),
      F = { name: r, type: "pending", config: R };
    if (E > 0) {
      if (Lzt(r, F)) {
        V({ client: F, tools: [], commands: [], attemptEpoch: v });
        return;
      }
      if (ucn(j)) Q = await nSi(j);
      let I = await L.hasUnsettledDial(r, R);
      if (I && J(M + 1)) {
        Ge(
          r,
          `Background reconnect attempt ${E} skipped: another reconnect to this server is in progress; will try again at the next attempt`,
        );
        continue;
      }
      if (y() || !x() || i(r)) return;
      if (I || !J(M)) {
        Ge(
          r,
          `Reconnect gave up after ${M} attempts${I ? ": another reconnect to this server is still in progress; leaving it to finish" : ""}`,
        ),
          m("mcp_slow_reconnect", D, { attempts: M, found_closed: o });
        return;
      }
    } else {
      let I = { ...F, reconnectAttempt: M, maxReconnectAttempts: dce };
      V({ client: I, ...acs(p().mcp, r), attemptEpoch: v }), (U = I);
    }
    if (!x() || i(r)) return;
    Ge(
      r,
      M === 1
        ? `${R.type} transport ${o ? "had already closed when wired" : "closed"} \u2014 reconnecting (attempt 1/${dce})`
        : E > 0
          ? `Background reconnect attempt ${E}`
          : `Reconnect attempt ${M}/${dce}`,
    );
    let q = P && M === 1 ? await L.peekSettledConnection(r, R) : void 0,
      ee = q?.type === "connected" && !$F(q) ? x8(q, R) : void 0,
      pe = async () =>
        (s && (!(await car(j)) || (await L.hasUnsettledDial(r, R)))) ||
        y() ||
        !x() ||
        Lzt(r, F) !== void 0,
      K = {
        ...(ee !== void 0
          ? { client: ee, ...acs(p().mcp, r) }
          : await ZSe(L, r, R, async () =>
              E > 0 && (await pe())
                ? { client: j, tools: [], commands: [] }
                : L.reconnectMcpServerImpl(r, R, g, S, { keepConnectionInUse: !0 }),
            ).catch((I) => ({
              client: { name: r, type: "failed", config: R, error: Tg(r, R, d(I)) },
              tools: [],
              commands: [],
            }))),
        attemptEpoch: v,
      };
    if (K.client.type === "disabled" && K.client.heldBy) {
      if (!y() && x()) V(K);
      return;
    }
    let H = K.client.type === "connected" ? K.client : void 0,
      ce = H !== void 0 && pq(await L.peekSettledConnection(r, R), H),
      re = () => {
        if (H && Gyi(H, R, k(), ce && !T())) L.detachAndCloseConnection(H).catch(() => {});
      };
    if (y() || !x() || i(r)) {
      re();
      return;
    }
    let se = K.keptConnectionInUse === !0 && H?.toolsListError !== void 0 && Lzt(r, H) === void 0;
    if (H && ce && !se) {
      if ((A(H, f + M - 1), V(K), k() === H)) {
        if (H === ee)
          nre(
            H,
            (I, me) => {
              oe(e, I, me, H.config);
            },
            g,
          ).catch((I) =>
            t(`MCP tools refresh over a kept connection failed for ${r}: ${d(I)}`, {
              level: "warn",
            }),
          );
        Ge(r, `Reconnected (attempt ${M})`),
          c(E > 0 ? "mcp_slow_reconnect" : "mcp_auto_reconnect", {
            attempts: M,
            found_closed: o,
            young_closes: f,
          }),
          u(H);
      }
      return;
    }
    re();
    let te = H && {
        name: r,
        type: "failed",
        config: R,
        error: se ? "Its tools could not be listed" : "Connection closed again while reconnecting",
      },
      W = te ?? K.client,
      ie = te ? { ...te, errorCode: "ConnectionClosed" } : W,
      Z = _je(ie);
    if (((j = ie), M === dce || O6e(W) || (E > 0 && (!Z || !J(M + 1))))) {
      if (
        (Ge(
          r,
          E <= 0 && Z
            ? `Still failing after ${M} attempts`
            : `Reconnect gave up after ${M} attempts: ${W.type}`,
        ),
        V({
          client: W,
          tools: W.type === "needs-auth" ? Fle(r, R) : [],
          commands: [],
          attemptEpoch: v,
        }),
        k() !== W)
      )
        return;
      if (O6e(W)) return;
      if (W.type === "needs-auth") {
        a(E > 0 ? "mcp_slow_reconnect" : "mcp_auto_reconnect", "needs_auth", {
          attempts: M,
          found_closed: o,
          young_closes: f,
        });
        return;
      }
      if (E > 0) {
        m("mcp_slow_reconnect", Z ? D : "not_retryable", { attempts: M, found_closed: o });
        return;
      }
      if (
        (m("mcp_auto_reconnect", "exhausted", {
          attempts: M,
          found_closed: o,
          young_closes: f,
          goes_slow: Z,
        }),
        !Z)
      )
        return;
      (U = W), Ge(r, "Reconnect attempts spent; retrying in the background");
      continue;
    }
    Ge(
      r,
      E > 0
        ? `Background reconnect attempt ${E} did not connect (${W.type})`
        : `Reconnect attempt ${M} did not connect (${W.type})`,
    );
  }
}
var ne = new WeakMap();
function E7a(e) {
  return ne.get(e);
}
function oe(e, n, o, f) {
  let { setAppState: P, getDynamicMcpState: A, setDynamicMcpState: p } = e,
    b = !1,
    g = !1,
    S;
  P((h) => {
    let _ = h.mcp.clients.find((B) => B.name === n),
      r = K2t(_, o, f);
    if (r === void 0) return ((g = !0), h);
    let R = cun(h, n, r);
    return ((b = R !== h), (S = b && _ !== void 0 ? { row: _, tools: r } : void 0), R);
  });
  let i = A(),
    T = i.clients.find((h) => h.name === n),
    u = K2t(T, o, f);
  if (u === void 0) g = !0;
  else {
    let h = cZa(i, n, u);
    if (h !== i) p(h), (b = !0);
  }
  if (S !== void 0)
    if (T?.type === "pending") ne.set(S.row, S.tools);
    else ne.delete(S.row);
  if (g) Ge(n, "A re-queried tool list was not applied: another server holds the name");
  return b;
}
function zyi(e) {
  return (n, o, f) => oe(e, n, o, f);
}
function T7a(e) {
  let { getAppState: n, getDynamicMcpState: o } = e.stores,
    f = new WeakSet(),
    P = new WeakMap();
  return (A) => {
    for (let p of A) {
      if (p.type === "connected") P.set(p.client, p);
      if (p.type !== "connected" || f.has(p.client)) continue;
      if (
        (f.add(p.client),
        !p.capabilities?.tools?.listChanged && !sTr(p) && !(pg(p.config) !== void 0 && mst(p)))
      )
        continue;
      let b = p.name;
      X().onMcpToolListChanged(p, async (g) => {
        Ge(
          b,
          g === Xze
            ? "Synthesized tools refetch after listen-stream reopen (no notification received)"
            : g === Jen
              ? "Refreshing tools for a tools/list_changed notification received before this handler was registered"
              : "Received tools/list_changed notification, refreshing tools",
        );
        let S = n().mcp.clients.find((r) => r.name === b) ?? o().clients.find((r) => r.name === b),
          i = P.get(p.client) ?? p,
          T = S !== void 0 && Yr(b, S.config) === Yr(b, i.config) ? x8(i, S.config) : i;
        P.set(p.client, T);
        let u = await nre(
          T,
          (r, R) => {
            oe(e.stores, r, R, T.config);
          },
          e.storageV5,
        );
        if (u.status === "kept-previous") {
          Ge(b, "tools/list failed after list_changed \u2014 keeping previous tool set");
          return;
        }
        let h = u.newTools.length,
          _ = (r) =>
            l("tengu_mcp_list_changed", {
              mcpServerKeyHash: E7(b),
              type: w("tools"),
              cause: nMt(g),
              previousCount: r,
              newCount: h,
              ...Lkl(p),
            });
        if (u.previousToolsPromise)
          u.previousToolsPromise.then(
            (r) => _(r.length),
            () => _(),
          );
        else _();
      });
    }
  };
}
export { w7a, jyi, b7a, oir, acs, Lzt, nBe, k7a, rir, Wyi, Gyi, v7a, E7a, zyi, T7a };
