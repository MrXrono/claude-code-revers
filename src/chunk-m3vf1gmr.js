// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $e, A, Go, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { cp, BKa, epi, lee } from "/$bunfs/root/chunk-j1694q4f.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i, Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { nd, wa, TNn } from "/$bunfs/root/chunk-km97xqf9.js";
import { Kh, Vh, lu } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Cs } from "/$bunfs/root/chunk-j85bstts.js";
import { S, BL } from "/$bunfs/root/chunk-jcvt2azr.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { J_ } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { _d } from "/$bunfs/root/chunk-gtvpf8q6.js";
import { Ud } from "/$bunfs/root/chunk-hftskd6q.js";
import { L9 } from "/$bunfs/root/chunk-83byeew4.js";
import { xGo, PGo } from "/$bunfs/root/chunk-2gz3wrwr.js";
import { w0e, yjs, BZi, Pot, xJ, M_t, YFo, ZS } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Ote, l3 } from "/$bunfs/root/chunk-m1qxtex9.js";
import { K3e } from "/$bunfs/root/chunk-hahse2p4.js";
import { Hj } from "/$bunfs/root/chunk-f933qxrf.js";
import { lh, Lge } from "/$bunfs/root/chunk-88t0xg7c.js";
import {
  cv,
  O6e,
  xA,
  M6e,
  Y4n,
  Q4n,
  tMt,
  QKi,
  fIo,
  oLo,
  GM,
  LDt,
  ebn,
  l0o,
  aN,
  gp,
  LT,
  Ri,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { cs, Tge } from "/$bunfs/root/chunk-qfz87zr9.js";
import { Wi, Fee, Mgn } from "/$bunfs/root/chunk-4a76ve7t.js";
import { nre } from "/$bunfs/root/chunk-pygdp6g7.js";
import { UBn } from "/$bunfs/root/chunk-43ztraqx.js";
import { cun, K2t } from "/$bunfs/root/chunk-3mtxnr8h.js";
import { pIi } from "/$bunfs/root/chunk-802e2ea0.js";
import { Hkl, Jvr } from "/$bunfs/root/chunk-4ggh9rsj.js";
import { e6e } from "/$bunfs/root/chunk-qn8w51xm.js";
import { pq } from "/$bunfs/root/chunk-nf0mrbbp.js";
import { Tg } from "/$bunfs/root/chunk-s2an2jyh.js";
import { SEl } from "/$bunfs/root/chunk-9gf9mra9.js";
import { Vk } from "/$bunfs/root/chunk-q6qb8qfn.js";
import { yf, rve } from "/$bunfs/root/chunk-tz6y0ezq.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Mo, dp } from "/$bunfs/root/chunk-n6wq2tta.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
import { rm } from "/$bunfs/root/chunk-g9vxew3r.js";
import { Rl } from "/$bunfs/root/chunk-c966y96e.js";
class q extends Error {}
var N =
    "Call the tool again: it is checked again each time, and Claude Code replaces it with the server's own tool once that is loaded.",
  le = /^[A-Za-z0-9_-]+$/;
function Z(n) {
  return n.every((o) => le.test(o.name)) && new Set(n.map((o) => o.name)).size === n.length;
}
function Q(n, o, e, u, f) {
  if (Ote(n.config, e)) l3(e);
  let h = {
    row: n,
    dialer: u,
    isHandshakeHanded: f,
    handedByName: new Map(Z(e) ? e.map((m) => [m.name, m]) : []),
    ask: void 0,
    passed: new Set(),
  };
  for (let m of o) pe(h, m);
}
function pe(n, o) {
  let e = o.mcpInfo?.toolName,
    { call: u, validateInput: f, checkPermissions: h, askInputPreparer: m } = o;
  if (
    ((o.call = async (r, g, ...p) => {
      let y = await z(n, o, e, g);
      if (y !== void 0) throw new A(y, "MCP tool refused by the check of its handed listing");
      return u(r, g, ...p);
    }),
    (o.validateInput = async (r, g) => {
      let p = await z(n, o, e, g);
      if (p !== void 0) return { result: !1, message: p, errorCode: 3 };
      return (await f?.(r, g)) ?? { result: !0 };
    }),
    (o.checkPermissions = async (r, g) => {
      let p = await z(n, o, e, g);
      if (p !== void 0)
        return { behavior: "deny", message: p, decisionReason: { type: "other", reason: p } };
      return h(r, g);
    }),
    m !== void 0)
  )
    o.askInputPreparer = async (r, g, p) => {
      let y = await z(n, o, e, g);
      return y === void 0 ? m(r, g, p) : { prepare: async () => ({ error: y }) };
    };
}
async function z(n, o, e, u) {
  let { row: f, handedByName: h, passed: m } = n;
  if (e === void 0)
    return H(f, o.name, "Claude Code could not tell which of the server's tools this is");
  let { signal: r } = u.abortController;
  if (m.has(e)) return;
  let g = (n.ask ??= fe(n, u.toolUseId)),
    p;
  try {
    p = await L9(g.answer, {
      signal: r,
      timeoutMs: 2 * yf(),
      serverName: f.name,
      context: "MCP tool check",
    });
  } catch (v) {
    if ((ee(n, g), $e(v))) throw v;
    if (!g.hasAnswered || v instanceof q) {
      let C = g.hasAnswered ? d(v) : "the server did not answer in time";
      return F(n, g, "not_compared", `${H(f, e, C)} Try the call again.`);
    }
    return F(n, g, "not_compared", v instanceof A ? d(v) : H(f, e, ne(v, f)));
  }
  if (n.isHandshakeHanded && p.hasOtherHandshake)
    return F(
      n,
      g,
      "handshake",
      `MCP server "${f.name}" does not match what Claude Code was given at start-up (in its capabilities, name, version or instructions), so the call was not made. ${N}`,
    );
  let y = p.tools.get(e);
  if (y === void 0 && p.mayListMore)
    return F(
      n,
      g,
      "not_compared",
      `${H(f, e, "the server's list could not be matched tool by tool")} ${N}`,
    );
  if (!h.has(e))
    return F(
      n,
      g,
      "not_compared",
      `${H(f, e, "the list given at start-up could not be matched tool by tool")} ${N}`,
    );
  if (y === void 0)
    return F(
      n,
      g,
      "tool_gone",
      `MCP server "${f.name}" no longer offers the tool "${e}", so the call was not made.`,
    );
  if (!cp(y, h.get(e)))
    return F(
      n,
      g,
      "tool_differs",
      `MCP server "${f.name}" lists the tool "${e}" differently from the definition that Claude Code was given at start-up, so the call was not made. ${N}`,
    );
  c("mcp_handed_listing_check"), m.add(e);
  return;
}
function fe(n, o) {
  let e = { answer: ue(n, o), hasAnswered: !1 };
  return (
    e.answer
      .finally(() => {
        e.hasAnswered = !0;
      })
      .catch(() => {}),
    e
  );
}
async function ue({ row: n, dialer: o, isHandshakeHanded: e }, u) {
  let f = await o.ensureConnectedClient(n, { context: "MCP tool call", toolUseId: u }),
    h = f.instructions !== n.instructions;
  if (e && h) a("mcp_handed_listing_check", "instructions_differ");
  let m =
    !cp(f.capabilities, n.capabilities) ||
    f.serverInfo?.name !== n.serverInfo?.name ||
    f.serverInfo?.version !== n.serverInfo?.version;
  if (e && m) a("mcp_handed_listing_check", "handshake_differs");
  let r = await o.listToolsRaw(f.client, { timeout: yf() }, f.config).catch((p) => {
    if ($e(p)) throw p;
    throw new q(ne(p, n));
  });
  if (Ote(n.config, r)) l3(r);
  let g = Z(r.tools);
  return {
    tools: new Map(g ? r.tools.map((p) => [p.name, p]) : []),
    mayListMore: r.nextCursor !== void 0 || !g,
    hasOtherHandshake: h || m,
  };
}
function ee(n, o) {
  if (n.ask === o) n.ask = void 0;
}
function F(n, o, e, u) {
  if ((ee(n, o), e !== "handshake")) a("mcp_handed_listing_check", e);
  return (Ge(n.row.name, u), u);
}
function H(n, o, e) {
  return `The tool "${o}" could not be checked against what MCP server "${n.name}" lists (${e}), so the call was not made.`;
}
function ne(n, o) {
  return Ud(Tg(o.name, o.config, _d(n, o.config)));
}
var me = "bot_protected_tengu_quiet_pixel";
function te() {
  return X(me, { safe: !0 });
}
function oe(n) {
  if (n.type !== "claudeai-proxy") return !1;
  return (
    PGo(n.id) ||
    [xGo(Hj(n.id)), ...Object.values(n.toolPermissions ?? {})].some(
      (o) => o !== void 0 && o !== "allow",
    )
  );
}
function re(n, o) {
  if (o) {
    let e = Lge();
    return e !== "unreadable" && !lh() && yjs([e], n);
  }
  return w0e(n) || yjs(lt().hooksOfListedPlugins.values(), n);
}
var ge = "tengu_starry_fox",
  he = 5,
  Ce = 100,
  ye = 12000,
  ie = { delaysMs: void 0, jitter: 0, retriesTimeouts: !0 };
function zdn() {
  let n = J_();
  if (n !== "ccs_tenant" && (n !== "hosted_worker" || Kh())) return ie;
  let o = S(ge, null);
  if (typeof o !== "object" || o === null) return ie;
  let e = "startDelaysMs" in o ? o.startDelaysMs : void 0,
    u = "jitter" in o ? o.jitter : void 0;
  return {
    delaysMs:
      Array.isArray(e) && e.length <= he && e.every((f) => typeof f === "number")
        ? e.map((f) => Math.min(Math.max(f, Ce), ye))
        : void 0,
    jitter: typeof u === "number" ? Math.min(Math.max(u, 0), 1) : 0,
    retriesTimeouts: !("afterTimeout" in o && o.afterTimeout === !1),
  };
}
function lcs(n) {
  return n?.type === "failed" && n.errorCode === "CONNECT_TIMEOUT" && !zdn().retriesTimeouts;
}
var Se = "tengu_mcp_tools_list_failure_retry";
function dcs() {
  return Vh() && S(Se, !0) !== !1;
}
function sir(n, o, e = Math.random) {
  return Math.round(
    Rl({
      attempt: 1,
      baseMs: n,
      jitter: o > 0 ? { kind: "proportional", ratio: o } : { kind: "none" },
      random: e,
    }),
  );
}
function E() {
  return import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js").mcpClientModule();
}
function se(n) {
  let o = performance.now();
  try {
    let e = E();
    if (Tge("mcp_client_module_load_ms") === void 0)
      cs("mcp_client_module_load_ms", performance.now() - o, o);
    return e;
  } catch (e) {
    i(e), t(`[MCP] ${n} connect error: ${e}`);
    return;
  }
}
var Kyi = 1000,
  ccs = [500, 1500, 4000],
  Me = 0.5;
function ae() {
  return lee() ? epi() : {};
}
function A7a(n) {
  let {
      regularMcpConfigs: o,
      claudeaiConfigPromise: e,
      state: u,
      storageV5: f,
      credentials: h,
      dialInConnect: m,
      onDialStart: r,
      dialFirst: g,
      dialOptions: p,
      leaveAlwaysLoadWaitTo: y,
    } = n,
    v = n.knownListings && qn(n.knownListings, (O) => (Array.isArray(O) ? { tools: O } : O)),
    C = Wi(),
    b = s.MCP_CONNECTION_NONBLOCKING !== !1;
  BKa(b);
  let P = b;
  async function k() {
    Cs("before_mcp_connect_user"), Cs("before_mcp_connect_connector");
    let O = Vyi({
        configs: o,
        label: "regular",
        nonBlocking: b,
        dialInConnect: m,
        onDialStart: r,
        dialFirst: g,
        dialOptions: p,
        state: u,
        storageV5: f,
        credentials: h,
        knownListings: v,
        leaveAlwaysLoadWaitTo: y,
      }).then(() => Cs("after_mcp_connect_user")),
      B = W(
        b,
        () => {
          let M = e
              .then((T) =>
                ce({
                  claudeaiConfigs: T,
                  regularMcpConfigs: { ...o, ...epi() },
                  state: u,
                  deferConnect: P,
                  storageV5: f,
                  epoch: C,
                }),
              )
              .then((T) => (T === "superseded" ? [] : T)),
            w = lt();
          return (
            (w.headlessConnectorListInFlight = M),
            (w.headlessConnectorsAtStart = M.finally(() => {
              if (w.headlessConnectorListInFlight === M) w.headlessConnectorListInFlight = void 0;
            })
              .then((T) => Promise.all(T))
              .catch(() => {})),
            M
          );
        },
        "claude.ai connectors",
      ).then(() => Cs("after_mcp_connect_connector"));
    await Promise.all([O, B]);
  }
  return { connect: k };
}
function C7a(n) {
  return s.CLAUDE_CODE_MCP_ALWAYS_LOAD_JOIN_BEFORE_INPUT === !0 && Boolean(n) && !lu();
}
function Vyi(n) {
  let {
      configs: o,
      label: e,
      nonBlocking: u,
      state: f,
      storageV5: h,
      credentials: m,
      knownListings: r,
      dialInConnect: g,
      onDialStart: p,
      dialFirst: y,
      dialOptions: v,
      leaveAlwaysLoadWaitTo: C,
    } = n,
    b = (M, w) => M.alwaysLoad === !0 || (r !== void 0 && Object.hasOwn(r, w)),
    P =
      C === void 0
        ? {}
        : BL(
            o,
            (M, w) =>
              M.alwaysLoad === !0 &&
              M.scope === "dynamic" &&
              !nd(M) &&
              !(r !== void 0 && Object.hasOwn(r, w)),
          ),
    k = BL(o, (M, w) => b(M, w) && !Object.hasOwn(P, w)),
    O = BL(o, (M, w) => !b(M, w)),
    B = Object.keys(k).length > 0;
  if (Object.keys(P).length > 0) {
    let M = U(P, `${e}-required`, f, !1, h, m, r, p, y, v);
    C?.(() => W(!1, () => M, "--mcp-config alwaysLoad servers"));
  }
  return Promise.all([
    ...(B
      ? [
          W(
            !1,
            () => U(k, `${e}-required`, f, !1, h, m, r, p, y, v),
            "--mcp-config alwaysLoad servers",
          ),
        ]
      : []),
    W(u, () => U(O, e, f, u && !g, h, m, r, p, y, v), "--mcp-config servers"),
  ]).then(() => {});
}
function U(n, o, e, u = !1, f, h, m, r, g, p) {
  let y = Object.keys(n);
  if (y.length === 0) return [];
  let v = m && qn(m, (M) => M.tools);
  e.applyMcpUpdate((M) => ({
    ...M,
    clients: [
      ...M.clients,
      ...Object.entries(n).map(([w, T]) => ({ name: w, type: "pending", config: T })),
    ],
  }));
  let C = new Map(),
    b = y.map((M) => new Promise((w) => C.set(M, w))),
    P = Promise.withResolvers(),
    k = new Set(),
    O = (M) => {
      for (let w of Object.keys(M)) k.add(w);
      Ngo(M, e, f, void 0, P.promise)
        .catch((w) => t(`[MCP] ${o} retry error: ${w}`))
        .finally(() => {
          for (let w of Object.keys(M)) k.delete(w);
        });
    },
    B = () => {
      let M = se(o);
      if (!M) {
        for (let L of C.values()) L();
        return;
      }
      if (r !== void 0 && y.some((L) => !Object.hasOwn(v ?? {}, L))) r();
      let w = g === void 0 ? n : { ...BL(n, (L, _) => g(_)), ...n },
        T = [];
      M.getMcpToolsCommandsAndResources(
        (L) => {
          let { client: _ } = L,
            j = Object.hasOwn(m ?? {}, _.name) ? m?.[_.name] : void 0,
            R = j?.handshake;
          if (_.type === "cached" && j !== void 0) _.listedByHost = !0;
          if (_.type === "cached" && R !== void 0) {
            if (R.capabilities !== void 0) _.capabilities = R.capabilities;
            if (R.serverInfo !== void 0)
              _.serverInfo = { name: R.serverInfo.name, version: R.serverInfo.version };
            let I = M.capMcpInstructions(R.instructions, _.name, e6e(_.config));
            if (I !== void 0) _.instructions = I;
          }
          if (_.type === "cached" && j?.comparedBeforeUse) Q(_, L.tools, j.tools, M, R !== void 0);
          let x = (I) => {
            ucs(e, { ...L, commands: [...L.commands, ...I] }), fcs(_, e, f), SEl();
            let { name: D } = L.client;
            if ((C.get(D)?.(), !k.has(D))) {
              let J = BL(n, (ke, de) => de === D);
              if (iir(J, e).length > 0) O(J);
            }
          };
          if (_.type === "cached" && j?.skills !== void 0) {
            let I = (D) => (t(`[MCP] ${o} handed skills of ${_.name}: ${D}`), []);
            T.push(
              import.meta
                .require("/$bunfs/root/chunk-bnjgj5cr.js")
                .mcpSkillCommandsFromListing(_, j.skills, f)
                .catch(I)
                .then(x)
                .catch(I),
            );
          } else x([]);
        },
        w,
        f,
        h,
        v,
        !0,
        void 0,
        p,
      )
        .then(() => Promise.all(T))
        .catch((L) => t(`[MCP] ${o} connect error: ${L}`))
        .finally(() => {
          for (let L of C.values()) L();
          P.resolve(performance.now()), O(BL(n, (L, _) => !k.has(_)));
        });
    };
  if (u) setImmediate(B);
  else B();
  return b;
}
function ucs(n, o) {
  let { client: e, tools: u, commands: f, attemptEpoch: h } = o,
    m,
    r = "applied",
    g = Mgn(e.config, h);
  return (
    n.applyMcpUpdate((p) => {
      (r = "applied"), (m = void 0);
      let y = p.clients.find((C) => C.name === e.name);
      if (!y || (y.config !== e.config && !E().areMcpConfigsEqual(y.config, e.config))) {
        if (e.type === "connected")
          Ge(
            e.name,
            y
              ? "applyConnectionResult: disposing orphaned connect (slot config changed mid-flight)"
              : "applyConnectionResult: disposing orphaned connect (slot removed mid-flight)",
          ),
            (m = () => K(e));
        return ((r = "dropped"), p);
      }
      if (g) {
        if (
          (Ge(
            e.name,
            "applyConnectionResult: settlement superseded by an account switch \u2014 closed, not installed (the identity boundary owns the row)",
          ),
          e.type === "connected")
        )
          m = () => {
            E()
              .detachAndCloseConnection(e)
              .catch(() => {});
          };
        return ((r = "superseded"), p);
      }
      let v = e.type !== "failed" && e.type !== "disabled" ? gp(e.name, e.config) : null;
      if (v !== "managed-policy" && !O6e(e) && Ri(e.name) && e.type !== "disabled") {
        if (e.type === "connected" && !pq(y, e))
          Ge(e.name, "applyConnectionResult: disposing connect that settled after a disable"),
            (m = () => K(e));
        if (((r = "refused"), y.type === "disabled" || (y.type === "connected" && wa(e)))) return p;
        return V(p, { name: e.name, type: "disabled", config: y.config });
      }
      if (v) {
        if (e.type === "connected")
          Ge(e.name, `applyConnectionResult: disposing connect that settled after a ${v} deny`);
        return (
          (m = () => {
            if (e.type === "connected") K(e);
            E()
              .dropDiscoveryEntry(e.name, e.config)
              .catch(() => {});
          }),
          (r = "refused"),
          V(p, { name: e.name, type: "failed", config: y.config, ...cv(v, e.name, e.config) })
        );
      }
      if (!TNn(y, e)) return ((r = "dropped"), p);
      return {
        ...p,
        clients: p.clients.map((C) => (C.name === e.name ? e : C)),
        tools: rm([...p.tools, ...u], (C) => C.name),
        commands: rm([...p.commands, ...f], (C) => C.name),
      };
    }),
    m?.(),
    r
  );
}
function iir(n, o, e = !0) {
  let u = o.getClients();
  return Object.entries(n).filter(([f, h]) => {
    let m = u.find((r) => r.name === f);
    return (
      m !== void 0 && ((Q4n(m) && !lcs(m)) || (e && tMt(m))) && E().areMcpConfigsEqual(m.config, h)
    );
  });
}
function Hgo(n) {
  let o = (e) => {
    let u = lt().transientRetryPasses;
    for (let f of n) {
      let h = (u.get(f) ?? 0) + e;
      if (h > 0) u.set(f, h);
      else u.delete(f);
    }
  };
  return (o(1), { [Symbol.dispose]: () => o(-1) });
}
async function Ngo(n, o, e, u = (h) => ucs(o, h), f) {
  let h = () => iir(n, o);
  if (h().length === 0) return;
  using m = Hgo(Object.keys(n));
  let r = Wi(),
    { signal: g } = o,
    p = performance.now(),
    y = 0,
    { delaysMs: v = ccs, jitter: C } = zdn(),
    b = v.map((k) => sir(k, C));
  for (let [k, O] of b.entries()) {
    let B = k === b.length - 1;
    if ((await G(O, g), f !== void 0 && B)) {
      let R = (await f) + b.reduce((x, I) => x + I, 0) + y;
      await G(Math.max(0, R - performance.now()), g);
    }
    if (g?.aborted) return;
    if (Wi() !== r) {
      t(
        "[MCP] Retry: identity changed during backoff, stopping (these rows belong to the previous account)",
      );
      return;
    }
    let M = iir(n, o, B);
    if (M.length === 0) {
      if (h().length > 0) continue;
      t("[MCP] Retry: no server left to retry, stopping");
      return;
    }
    t(`[MCP] Retry attempt ${k + 1}: ${M.length} transiently-failed remote server(s)`);
    let w = [];
    for (let R of M) {
      if (!(await E().discardMemoizedConnectResult(...R))) continue;
      let [x, I] = R,
        D = gp(x, I);
      if (D) {
        u({
          client: { name: x, type: "failed", config: I, ...cv(D, x, I) },
          tools: [],
          commands: [],
          attemptEpoch: r,
        });
        continue;
      }
      w.push(R);
    }
    if (w.length === 0 || g?.aborted) continue;
    let T = 0,
      L = 0,
      _ = performance.now(),
      j = Math.round(_ - p);
    if (
      (await E().getMcpToolsCommandsAndResources(
        (R) => {
          if (!g?.aborted) {
            if ((u(R), fcs(R.client, o, e), R.client.type === "connected")) T++;
            else if (fIo(R.client)) L++;
          } else if (R.client.type === "connected")
            E()
              .detachAndCloseConnection(R.client)
              .catch(() => {});
        },
        Object.fromEntries(w),
        e,
      ),
      (y += performance.now() - _),
      !g?.aborted)
    )
      l("tengu_mcp_connect_retry_attempt", {
        attempt: k + 1,
        delayMs: O,
        sincePassStartMs: j,
        retryable: M.length,
        dialed: w.length,
        recovered: T,
        stillRetryable: L,
      });
    if (h().length === 0) {
      t("[MCP] Retry: no server left to retry, stopping");
      return;
    }
  }
  let P = h();
  if (P.length > 0)
    t(
      `[MCP] Retry: ${P.length} remote server(s) still failed after all retries: ${P.map(([k]) => k).join(", ")}`,
    );
}
function fcs(n, o, e) {
  if (!QKi(n) || !dcs()) return;
  let { name: u } = n,
    f = Wi(),
    { signal: h } = o;
  (async () => {
    for (let m of ccs) {
      await G(sir(m, Me), h);
      let r = o.getClients().find((p) => p.name === u);
      if (
        h?.aborted ||
        lt().isRunEnding?.() ||
        Wi() !== f ||
        !pq(r, n) ||
        !QKi(r) ||
        UBn(r) ||
        Ri(u) ||
        gp(u, r.config)
      )
        return;
      let { status: g } = await nre(
        r,
        (p, y) =>
          o.applyMcpUpdate((v) => {
            let C = v.clients.find((P) => P.name === u),
              b = pq(C, r) ? K2t(C, y, r.config) : void 0;
            return b === void 0 ? v : cun({ mcp: v }, u, b).mcp;
          }),
        e,
      );
      if (g === "refreshed") {
        t(`[MCP] ${u} listed its tools when asked again`);
        return;
      }
    }
  })().catch((m) =>
    t(`[MCP] Asking ${u} for its tools again at the start failed: ${d(m)}`, { level: "warn" }),
  );
}
async function W(n, o, e) {
  if (n) {
    Promise.resolve(o()).catch(() => {}), t(`[MCP] ${e} running fully async (nonblocking)`);
    return;
  }
  let u = o(),
    f = Date.now(),
    h = rve(),
    m;
  if (Array.isArray(u)) m = u;
  else {
    let y,
      v = await Promise.race([
        u.catch((C) => (i(C), "failed")),
        new Promise((C) => {
          y = setTimeout((b) => b("deadline"), h, C);
        }),
      ]);
    if ((clearTimeout(y), v === "deadline")) {
      t(
        `[MCP] ${e} config fetch not ready after ${h}ms \u2014 proceeding; background connection continues`,
      );
      return;
    }
    if (v === "failed") {
      t(`[MCP] ${e} batch failed to start \u2014 proceeding without waiting on it`);
      return;
    }
    m = v;
  }
  let r = Math.max(0, h - (Date.now() - f));
  if (m.length === 0) return;
  let g = se(e);
  if (!g) return;
  let p = await g.awaitEachWithDeadline(m, r);
  if (p > 0)
    t(
      `[MCP] ${e}: ${p}/${m.length} not ready after ${h}ms \u2014 proceeding; background connection continues`,
    );
}
function qyi(n, o, e, u = !1) {
  if (!u) M_t(), YFo();
  let f = Wi(),
    h = (async () => {
      let { list: m, isWhole: r } = u ? await BZi(e) : { list: await xJ(e), isWhole: !0 };
      if (!r)
        throw new Go("The list of claude.ai connectors could not be read, so nothing changed.");
      if (!Fee(f)) return Y("list fetch");
      let { allowed: g, blocked: p } = aN(m);
      if ((Pot(), p.length > 0))
        t(`[MCP] claude.ai connectors blocked by enterprise policy on a refetch: ${p.join(", ")}`);
      let y = await ve(n, o),
        v = Object.fromEntries([
          ...Object.entries(y),
          ...Object.entries(ae()),
          ...n
            .getClients()
            .filter((C) => C.config.scope !== "claudeai")
            .map((C) => [C.name, C.config]),
        ]);
      return ce({
        claudeaiConfigs: g,
        regularMcpConfigs: v,
        state: n,
        deferConnect: !1,
        storageV5: o,
        epoch: f,
        restorablePlugins: y,
        dropsOutdatedRows: u,
      });
    })();
  return {
    mounted: h.then((m) => (m === "superseded" ? m : "mounted")),
    settled: h.then((m) => (m === "superseded" ? [] : Promise.all(m))).then(() => {}),
  };
}
function Y(n) {
  return (
    t(`[MCP] claude.ai connector list superseded by an account switch (${n}) \u2014 not mounting`),
    "superseded"
  );
}
async function ce(n) {
  if (!Fee(n.epoch)) return Y("list fetch");
  let o = await we(n);
  if (!Fee(n.epoch)) return Y("dedup");
  if (n.dropsOutdatedRows) Pe(o.servers, n.state);
  return [
    ...be(n.restorablePlugins ?? {}, o.suppressedPlugins, n.state, n.storageV5),
    ..._e(o, n.state, n.deferConnect, n.storageV5),
  ];
}
async function ve(n, o) {
  let e = n.getSuppressedPluginServers();
  if (e.length === 0) return {};
  let { servers: u, warnings: f } = await LT({}, { storageV5: o }),
    h = l0o(f),
    m = {},
    r = new Set();
  for (let g of e) {
    let p = u[g];
    if (p && p.pluginSource !== void 0) m[g] = p;
    else if (!h.has(g)) r.add(g);
  }
  if (r.size > 0)
    t(
      `[MCP] Dropping ${r.size} suppressed plugin server(s) whose plugin is no longer installed/enabled: ${[...r].join(", ")}`,
    ),
      n.applyMcpUpdate((g) => ({
        ...g,
        suppressedPluginMcpServers: (g.suppressedPluginMcpServers ?? []).filter((p) => !r.has(p)),
      }));
  return m;
}
function be(n, o, e, u) {
  let f = new Set(e.getClients().map((p) => p.name)),
    h = ae(),
    m = new Set(),
    r = {};
  for (let [p, y] of Object.entries(n)) {
    if (o.has(p)) continue;
    if ((m.add(p), !f.has(p) && !Object.hasOwn(h, p) && y.heldForClaim !== !0)) r[p] = y;
  }
  if (m.size === 0) return [];
  e.applyMcpUpdate((p) => ({
    ...p,
    suppressedPluginMcpServers: (p.suppressedPluginMcpServers ?? []).filter((y) => !m.has(y)),
  }));
  let g = Object.keys(r);
  if (g.length > 0)
    t(
      `[MCP] Restoring ${g.length} plugin server(s) no longer duplicated by claude.ai connectors: ${g.join(", ")}`,
    );
  return U(r, "plugin-restore", e, !1, u);
}
async function we(n) {
  let { claudeaiConfigs: o, regularMcpConfigs: e, state: u } = n,
    f = ebn(e),
    h = new Set(f);
  if (f.length > 0)
    t(
      `[MCP] Removing ${f.length} plugin server(s) that the organization's connector settings block: ${f.join(", ")}`,
    );
  if (Object.keys(o).length > 0 || h.size > 0) {
    let r = new Set(),
      g = new Set(),
      p = new Set();
    for (let C of Object.values(o)) {
      let b = GM(C);
      if (b) {
        if (((Jvr(C) ? g : r).add(b), oe(C))) p.add(b);
      }
    }
    let y = [],
      v;
    for (let [C, b] of Object.entries(e)) {
      if (!C.startsWith("plugin:")) continue;
      if (h.has(C)) continue;
      let P = GM(b);
      if (!P) continue;
      if ((r.has(P) || g.has(P)) && te() && re(C, p.has(P))) {
        t(
          `[MCP] Lazy dedup: keeping plugin server "${C}" beside the claude.ai connector at its URL, because a hook calls it`,
        );
        continue;
      }
      if (r.has(P)) h.add(C);
      else if (g.has(P)) {
        if ((y.push(C), (v ??= Hkl()), !v)) h.add(C);
      }
    }
    if (y.length > 0)
      l("tengu_mcp_plugin_beside_ineligible_connector", { plugin_server_count: y.length, kept: v });
    if (v)
      t(
        `[MCP] Lazy dedup: keeping ${y.length} plugin server(s) whose only duplicate claude.ai connectors are ineligible: ${y.join(", ")}`,
      );
    if (h.size > 0) {
      if (h.size > f.length) {
        let C = new Set(f);
        t(
          `[MCP] Lazy dedup: suppressing ${h.size - f.length} plugin server(s) that duplicate claude.ai connectors: ${[...h].filter((b) => !C.has(b)).join(", ")}`,
        );
      }
      for (let C of u.getClients()) {
        if (!h.has(C.name) || !(wa(C) || C.type === "pending")) continue;
        if (C.type === "connected")
          K3e(C, void 0),
            E()
              .clearServerCache(C.name, C.config)
              .catch(() => {});
        else E().disposeServerConnectionDetached(C.name, C.config);
      }
      u.applyMcpUpdate((C) => {
        let { clients: b, tools: P, commands: k, resources: O } = C;
        (b = b.filter((M) => !h.has(M.name))),
          (P = P.filter((M) => !M.mcpInfo || !h.has(M.mcpInfo.serverName)));
        for (let M of h) (k = M6e(k, M)), (O = Y4n(O, M));
        let B = [...(C.suppressedPluginMcpServers ?? []).filter((M) => !h.has(M)), ...h];
        return {
          ...C,
          clients: b,
          tools: P,
          commands: k,
          resources: O,
          suppressedPluginMcpServers: B,
        };
      });
    }
  }
  let m = BL(e, (r, g) => !g.startsWith("plugin:"));
  return { ...(await LDt(o, m)), suppressedPlugins: h };
}
function Pe(n, o) {
  for (let e of o.getClients()) {
    let u = Object.hasOwn(n, e.name) && n[e.name];
    if (
      e.config.scope !== "claudeai" ||
      (u && e.type !== "needs-auth" && e.type !== "failed" && E().areMcpConfigsEqual(e.config, u))
    )
      continue;
    E().disposeServerConnectionDetached(e.name, e.config),
      o.applyMcpUpdate((f) => ({ ...V(f, e), clients: f.clients.filter((h) => h !== e) }));
  }
}
function _e({ servers: n, suppressed: o }, e, u, f) {
  e.applyMcpUpdate((r) =>
    oLo(r.suppressedClaudeAiConnectors ?? [], o) ? r : { ...r, suppressedClaudeAiConnectors: o },
  );
  let h = e.getClients().flatMap((r) => (r.config.scope === "claudeai" ? r.name : [])),
    m = Vk(n, h);
  return U(m, "claudeai", e, u, f);
}
function V(n, o) {
  let e = Mo(o.name);
  return {
    ...n,
    clients: n.clients.map((u) => (u.name === o.name ? o : u)),
    tools: n.tools.filter((u) => !dp(u, o.name, e)),
    commands: n.commands.filter((u) => !xA(u, o.name)),
    resources: Vk(n.resources, o.name),
    resourceTemplates: Vk(n.resourceTemplates, o.name),
  };
}
function K(n) {
  if (ZS()) K3e(n, void 0);
  n.cleanup().catch(() => {}),
    E()
      .clearServerCache(n.name, n.config)
      .catch(() => {});
}
async function R7a(n) {
  if (typeof n === "string" && n.startsWith("/claude_ai_")) await pIi();
}
export { zdn, lcs, dcs, sir, Kyi, ccs, A7a, C7a, Vyi, ucs, iir, Hgo, Ngo, fcs, qyi, R7a };
