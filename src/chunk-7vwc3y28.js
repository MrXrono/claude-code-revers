// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Zp } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { wa, TNn } from "/$bunfs/root/chunk-km97xqf9.js";
import { jl } from "/$bunfs/root/chunk-dbp7h2th.js";
import { _N, ZS } from "/$bunfs/root/chunk-nmxv13n0.js";
import { n2r } from "/$bunfs/root/chunk-hftskd6q.js";
import { cv, xA, X4n, pIo, ZKi, CPl, oLo, gp, Ri } from "/$bunfs/root/chunk-80fdvzwc.js";
import { j1n } from "/$bunfs/root/chunk-85fyxjz4.js";
import { dZa, WMe, cun, K2t } from "/$bunfs/root/chunk-3mtxnr8h.js";
import { nCe } from "/$bunfs/root/chunk-g7jvbd92.js";
import { rwe } from "/$bunfs/root/chunk-dwrfx8te.js";
import { x8 } from "/$bunfs/root/chunk-z81dkdgq.js";
import { Yr } from "/$bunfs/root/chunk-8k17a733.js";
import { Vk } from "/$bunfs/root/chunk-q6qb8qfn.js";
import { Jdt } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { Mo, dp, KY } from "/$bunfs/root/chunk-n6wq2tta.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function f() {
  return import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js").mcpClientModule();
}
function w(e) {
  (Zp(e.client).onclose = void 0),
    f()
      .clearServerCache(e.name, e.config)
      .catch(() => {});
}
function R(e, n, s) {
  return {
    tools: e.tools.filter((i) => !KY(i)?.startsWith(s)),
    commands: e.commands.filter((i) => !xA(i, n)),
    resources: Vk(e.resources, n),
    resourceTemplates: Vk(e.resourceTemplates, n),
  };
}
class dun {
  #e;
  constructor(e) {
    this.#e = e;
  }
  static over(e) {
    return new dun(Jdt(e.getState, e.setState, "mcp"));
  }
  get() {
    return this.#e.get();
  }
  markNeedsAuth(e) {
    this.#e.set((n) => dZa(n, e));
  }
  async clearNeedsAuth(e) {
    let n = this.get().clients.find((i) => i.name === e);
    if (n?.type !== "needs-auth") return;
    let s = await f().peekSettledConnection(e, n.config);
    if (s?.type !== "connected") return;
    this.#e.set((i) => ({ ...i, clients: i.clients.map((t) => (t === n ? x8(s, n.config) : t)) }));
  }
  adoptServer(e, n, s) {
    let i = "adopted";
    return (
      this.#e.set((t) => {
        if (s?.asked === !0) return WMe({ mcp: t }, e, n).mcp;
        let r = t.clients.find((c) => c.name === e);
        if (((i = J(r, n) ?? "adopted"), r === void 0)) return t;
        if (i !== "adopted") return A(t, r, i);
        return WMe({ mcp: t }, e, V(r, n), { appendIfAbsent: !1 }).mcp;
      }),
      i
    );
  }
  markReconnectDiscarded(e, n) {
    this.#e.set((s) => {
      let i = s.clients.find((t) => t.name === e);
      if (i === void 0 || Yr(e, i.config) !== Yr(e, n)) return s;
      if (Ri(e)) return A(s, i, "disabled");
      if (gp(e, i.config) !== null) return A(s, i, "policy-blocked");
      if (i.type !== "connected") return s;
      return {
        ...s,
        clients: s.clients.map((t) =>
          t === i ? { name: e, type: "failed", config: i.config, error: n2r } : t,
        ),
        ...U(s, e),
      };
    });
  }
  swapServerTools(e, n, s) {
    let i = !1;
    return (
      this.#e.set((t) => {
        let r = K2t(
          t.clients.find((d) => d.name === e),
          n,
          s,
        );
        if (r === void 0)
          return (
            Ge(e, "A re-queried tool list was not applied: another server holds the name"), t
          );
        let c = cun({ mcp: t }, e, r);
        return ((i = c.mcp !== t), c.mcp);
      }),
      i
    );
  }
  swapListedCommands(e, n, s) {
    this.#e.set((i) => {
      let t = i.clients.find((r) => r.name === e.name);
      return t?.type === "connected" && t.client === e.client
        ? { ...i, commands: [...i.commands.filter((r) => !n(r)), ...rwe(t, s)] }
        : i;
    });
  }
  setSuppressedClaudeAiConnectors(e) {
    this.#e.set((n) =>
      oLo(n.suppressedClaudeAiConnectors ?? [], e) ? n : { ...n, suppressedClaudeAiConnectors: e },
    );
  }
  setReservedNameRefusals(e) {
    this.#e.set((n) => {
      let s = n.reservedNameRefusals ?? [];
      return s.length === e.length &&
        s.every((t, r) => t.scope === e[r]?.scope && t.name === e[r]?.name)
        ? n
        : { ...n, reservedNameRefusals: e };
    });
  }
  addPendingServers(e) {
    this.#e.set((n) => {
      let s = I(n, e);
      if (s.length === 0) return n;
      return { ...n, clients: [...n.clients, ...s] };
    });
  }
  reconcileConfiguredServers(e, n, s) {
    this.#e.set((i) => {
      let { stale: t, ...r } = CPl(i, e, n);
      s(t);
      let c = I(r, e);
      if (c.length === 0 && t.length === 0) {
        if (i.clientsInitialized) return i;
        return { ...i, clientsInitialized: !0 };
      }
      return { ...i, ...r, clientsInitialized: !0, clients: [...r.clients, ...c] };
    });
  }
  dropRemovedServers(e, n, s, i) {
    this.#e.set((t) => {
      let { stale: r, ...c } = X4n(t, (d) => e.has(d.name) && (pIo(d.config, s) || ZKi(d, n)));
      if (r.length === 0) return t;
      return (i(r), { ...t, ...c });
    });
  }
  applyIdentityBoundary(e, n) {
    let s = [...e, ...n];
    if (s.length === 0) return;
    this.#e.set((i) => {
      let t = s.map((c) => [c, Mo(c)]),
        r = (c) => t.some(([d, u]) => dp(c, d, u));
      return {
        ...i,
        clients: i.clients.flatMap((c) =>
          n.has(c.name)
            ? []
            : e.has(c.name)
              ? [{ name: c.name, type: "pending", config: c.config }]
              : [c],
        ),
        tools: i.tools.filter((c) => !r(c)),
        commands: i.commands.filter((c) => !s.some((d) => xA(c, d))),
        resources: Vk(i.resources, s),
        resourceTemplates: Vk(i.resourceTemplates, s),
      };
    });
  }
  applyQueuedUpdates(e, n) {
    let s = [];
    if (
      (this.#e.set((i) => {
        let t = i;
        for (let r of e) {
          if (r.epoch !== n.currentEpoch && _N(r.config)) {
            if (r.type === "connected") f().detachAndCloseConnection(r);
            continue;
          }
          let c = t.clients.find((a) => a.name === r.name),
            d = G(c, r),
            u = d === "stands" && c !== void 0 ? H(c, r) : r,
            {
              tools: S,
              commands: p,
              resources: b,
              resourceTemplates: T,
              replaceOnly: g,
              epoch: X,
              asked: Y,
              superseded: E,
              ...Q
            } = u,
            o = Q,
            h = o.type === "disabled" || o.type === "failed",
            k = h ? (S ?? []) : S,
            P = h ? (p ?? []) : p,
            y = h ? (b ?? []) : b,
            M = h ? (T ?? []) : T,
            v = Mo(o.name),
            l = t.clients.findIndex((a) => a.name === o.name),
            m = l !== -1 ? t.clients[l] : void 0,
            F = o.type === "connected" && m?.type === "connected" && m.client === o.client,
            O = wa(o) && gp(o.name, o.config) === "managed-policy";
          if (o.type !== "disabled" && !F && Ri(o.name) && !(O && m?.type !== "disabled")) {
            if (O) n.onDoorDenied(o.name);
            if (o.type === "connected") w(o);
            if (
              (n.onOrphanedDisable(o.name),
              m && m.type !== "disabled" && (m.type !== "connected" || !wa(o)))
            )
              t = {
                ...t,
                clients: t.clients.map((a) =>
                  a.name === o.name
                    ? {
                        name: o.name,
                        type: "disabled",
                        config: d === "elsewhere" ? a.config : o.config,
                      }
                    : a,
                ),
                ...R(t, o.name, v),
              };
            continue;
          }
          if (d === "elsewhere" && m !== void 0) {
            if (o.type !== "disabled" || o.heldBy !== void 0) {
              if (o.type === "connected") w(o);
              Ge(o.name, `A late ${o.type} result was dropped: another server holds the name`);
              continue;
            }
            if (m.type === "connected") w(m);
            o = { name: o.name, type: "disabled", config: m.config };
          }
          let x = wa(o) ? gp(o.name, o.config) : null;
          if (x) {
            n.onDoorDenied(o.name);
            let a = o.config;
            if (o.type === "connected") Zp(o.client).onclose = void 0;
            else if (m?.type === "connected") (Zp(m.client).onclose = void 0), (a = m.config);
            if (
              (f()
                .clearServerCache(o.name, a)
                .catch(() => {}),
              l === -1)
            )
              continue;
            t = {
              ...t,
              clients: t.clients.map((D) =>
                D.name === o.name
                  ? { name: o.name, type: "failed", config: o.config, ...cv(x, o.name, o.config) }
                  : D,
              ),
              ...R(t, o.name, v),
            };
            continue;
          }
          if (
            g &&
            l !== -1 &&
            (t.clients[l]?.type === "needs-auth" || t.clients[l]?.type === "disabled")
          ) {
            if (o.type === "connected")
              (Zp(o.client).onclose = void 0),
                f()
                  .clearServerCache(o.name, o.config)
                  .catch(() => {});
            continue;
          }
          if (l === -1 && (g || (d === "nowhere" && !E))) {
            if (o.type === "connected")
              (Zp(o.client).onclose = void 0),
                f()
                  .clearServerCache(o.name, o.config)
                  .catch(() => {});
            if (!g)
              n.onOrphanedDisable(o.name),
                Ge(o.name, `A late ${o.type} result was dropped: no row holds the name`);
            continue;
          }
          if (
            g &&
            ZS() &&
            l !== -1 &&
            Yr(o.name, L(t.clients, l).config) !== Yr(o.name, o.config)
          ) {
            if (o.type === "connected") f().detachAndCloseConnection(o);
            continue;
          }
          if (l !== -1 && !TNn(t.clients[l], o)) {
            if (d === "asked") t = K(t, o);
            continue;
          }
          if (l === -1) s.push(o.name);
          let W = l === -1 ? [...t.clients, o] : t.clients.map((a) => (a.name === o.name ? o : a)),
            _ = k === void 0 ? t.tools : C([...R(t, o.name, v).tools, ...k]),
            j = P === void 0 ? t.commands : [...t.commands.filter((a) => !xA(a, o.name)), ...P],
            B =
              y === void 0
                ? t.resources
                : y.length > 0
                  ? { ...t.resources, [o.name]: y }
                  : Vk(t.resources, o.name),
            z =
              M === void 0
                ? t.resourceTemplates
                : M.length > 0
                  ? { ...t.resourceTemplates, [o.name]: M }
                  : Vk(t.resourceTemplates, o.name);
          t = { ...t, clients: W, tools: _, commands: j, resources: B, resourceTemplates: z };
        }
        return t;
      }),
      s.length > 0)
    )
      n.onRowsCreated(s);
  }
}
function I(e, n) {
  let s = new Set(e.clients.map((i) => i.name));
  return Object.entries(n)
    .filter(([i]) => !s.has(i))
    .map(([i, t]) => ({ name: i, type: Ri(i) ? "disabled" : "pending", config: t }));
}
function U(e, n) {
  let s = Mo(n);
  return {
    tools: e.tools.filter((i) => !dp(i, n, s)),
    commands: e.commands.filter((i) => !xA(i, n)),
    resources: Vk(e.resources, n),
    resourceTemplates: Vk(e.resourceTemplates, n),
  };
}
function G(e, n) {
  if (n.asked === !0) return "asked";
  if (e === void 0) return "nowhere";
  return Yr(n.name, e.config) === Yr(n.name, n.config) ? "stands" : "elsewhere";
}
function H(e, n) {
  let s = { name: n.name, config: e.config };
  return {
    ...j1n(n, e.config),
    ...(n.tools !== void 0 && { tools: nCe(s, n.tools) }),
    ...(n.commands !== void 0 && { commands: rwe(s, n.commands) }),
  };
}
function K(e, n) {
  let s = e.clients.find((p) => p.name === n.name);
  if (s === void 0 || Yr(n.name, s.config) !== Yr(n.name, n.config)) return e;
  let i = j1n(s, n.config);
  if (i === s) return e;
  let t = { name: n.name, config: n.config },
    r = Mo(n.name),
    [c, d] = jl(e.tools, (p) => dp(p, n.name, r)),
    [u, S] = jl(e.commands, (p) => xA(p, n.name));
  return {
    ...e,
    clients: e.clients.map((p) => (p === s ? i : p)),
    tools: [...d, ...nCe(t, c)],
    commands: [...S, ...rwe(t, u)],
  };
}
function J(e, n) {
  let { name: s } = n.client;
  if (e === void 0) return "no-row";
  if (Yr(s, e.config) !== Yr(s, n.client.config)) return "another-server";
  if (Ri(s)) return "disabled";
  if (gp(s, e.config) !== null) return "policy-blocked";
  return;
}
function A(e, n, s) {
  if (s !== "disabled" && s !== "policy-blocked") return e;
  let { name: i, config: t } = n,
    r = s === "policy-blocked" ? gp(i, t) : null;
  if (r === null && n.type === "disabled") return e;
  let c =
    r === null
      ? { name: i, type: "disabled", config: t }
      : { name: i, type: "failed", config: t, ...cv(r, i, t) };
  return { ...e, clients: e.clients.map((d) => (d === n ? c : d)), ...U(e, i) };
}
function V(e, n) {
  let s = { name: e.name, config: e.config };
  return {
    ...n,
    client: j1n(n.client, e.config),
    tools: nCe(s, n.tools),
    commands: rwe(s, n.commands),
  };
}
export { dun };
