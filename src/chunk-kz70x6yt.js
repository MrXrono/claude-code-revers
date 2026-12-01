// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie, Gm, H, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue, gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { $H } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { OEt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Iie, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { FOe, lW } from "/$bunfs/root/chunk-c06abttg.js";
import { qd } from "/$bunfs/root/chunk-26vejj70.js";
import { Mue } from "/$bunfs/root/chunk-y08vgvnd.js";
import { Vf, gKe } from "/$bunfs/root/chunk-pxm1nak9.js";
import { _9, PTn } from "/$bunfs/root/chunk-hahse2p4.js";
import { xc } from "/$bunfs/root/chunk-n8pccja5.js";
import {
  bQ,
  zg,
  e5r,
  t5r,
  Poo,
  Ioo,
  rkt,
  t7,
  hld,
  oOn,
  pen,
  Nqo,
  B9s,
  d5r,
  _ld,
  bva,
  Sld,
  wld,
  u5r,
  vld,
  Tld,
  vne,
  nie,
  Xk,
} from "/$bunfs/root/chunk-xzkd689e.js";
import { xPe } from "/$bunfs/root/chunk-razd1qav.js";
import { jHe, Kbe, XJ } from "/$bunfs/root/chunk-h4ftnyhr.js";
import { fet, yCo, Bmt } from "/$bunfs/root/chunk-jte905bz.js";
import { Ud } from "/$bunfs/root/chunk-hftskd6q.js";
import { tWs, bw } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Y_l, X_l } from "/$bunfs/root/chunk-2bq15h6r.js";
import { Vm, pCo } from "/$bunfs/root/chunk-195kc071.js";
import { mCo, hCo, gCo } from "/$bunfs/root/chunk-0apb93ck.js";
import { ure } from "/$bunfs/root/chunk-44bfj2b9.js";
import { YMt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { cB, iHe, OSt } from "/$bunfs/root/chunk-n78ecyxc.js";
import { Yr } from "/$bunfs/root/chunk-8k17a733.js";
import { Of } from "/$bunfs/root/chunk-tnxbyfgh.js";
import { go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { De, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
function _e() {
  try {
    return S("tengu_violin_scroll", !1);
  } catch {
    return !1;
  }
}
function B() {
  return import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js").mcpClientModule();
}
class se {
  #e = new WeakMap();
  reinitialize(e) {
    let n = this.#e.get(e);
    if (n) return n;
    let r = B()
      .clearServerCache(e.name, e.config)
      .catch(() => {});
    return (this.#e.set(e, r), r);
  }
}
var Ge = -32000;
async function z(e, n, r) {
  let o = await ve(e, n, r);
  if (o.kind !== "session_expired") return be(e, o);
  await n.recovery.reinitialize(o.connection);
  let u = await ve(e, n, r);
  return u.kind === "session_expired" ? { kind: "expired_twice" } : be(e, u);
}
async function be(e, n) {
  if (n.kind === "connect_failed")
    await B()
      .evictStaleFailedConnectMemoForServe(e.name, e.config)
      .catch(() => {});
  return n;
}
async function ve(e, { deadlineAt: n, signal: r, idempotent: o = !1 }, u) {
  let a = B(),
    c;
  try {
    c = await a.ensureConnectedClient(e, {
      signal: r,
      timeoutMs: Math.max(1, n - Date.now()),
      context: "remote tool execution",
    });
  } catch (f) {
    return { kind: "connect_failed", error: f };
  }
  let m = n - Date.now();
  if (m <= 0)
    return {
      kind: "connect_failed",
      error: Error("deadline reached before the request could be sent"),
    };
  try {
    return { kind: "ok", value: await u(c, m) };
  } catch (f) {
    return f instanceof Error && (a.isMcpSessionExpiredError(f) || (o && Ye(f, c)))
      ? { kind: "session_expired", connection: c }
      : { kind: "failed", error: f };
  }
}
function Ye(e, n) {
  return (
    (("code" in e && e.code === Ge && e.message.includes("Connection closed")) ||
      b(e) === "CONNECTION_CLOSED") &&
    (n.config.type === "http" || n.config.type === "claudeai-proxy")
  );
}
var ze = { maxRequestBytes: 4128768, defaultDeadlineMs: 58000 },
  Xe = -32001,
  Je = "office_bridge.kind",
  Qe = "office_bridge.bound_miss",
  Ze = new Set(["not_connected", "send_failed", "contested", "unsupported_on_bound"]),
  en = new Set(["disconnected", "cancelled"]),
  nn = new Set(["timeout"]),
  tn = /not connected|not reachable|offline/i,
  on = /disconnected before responding|connection may be closing/i,
  rn = /did not respond within/i,
  sn = 200;
function ke(e, n) {
  return {
    kind: "bridge",
    limits: ze,
    call: (r, o, u, a) => ye(e, n, r, o, u, a, void 0),
    callAdmitted: (r, o, u, a, c) => ye(e, n, r, o, u, a, { admit: c, refused: Ioo }),
    callPlumbing: (r, o, u) => an(e, n, r, o, u),
  };
}
async function an(e, n, r, o, u) {
  if (!OSt.has(r)) throw Error("callPlumbing: not a bridge plumbing tool");
  let a = Date.now(),
    c = nie(u.deadlineMs),
    m = await z(
      e,
      { deadlineAt: a + c, recovery: n, signal: u.signal, idempotent: u.idempotent },
      (f, _) => _9(f, { name: r, arguments: { ...o } }, { signal: u.signal, timeout: _ }),
    );
  if (m.kind === "ok") {
    let f = vne(m.value),
      _ = Ce(f.content),
      g = f.isError && f.envelope.status === "absent" ? Te(m.value, _, c) : void 0;
    if (g !== void 0) return we(g);
    return {
      kind: "result",
      structuredContent: it(m.value, "structuredContent"),
      text: _,
      isError: f.isError,
    };
  }
  if (u.signal.aborted) return { kind: "cancelled" };
  switch (m.kind) {
    case "connect_failed":
      return { kind: "unreachable", detail: Ud(d(m.error)) };
    case "expired_twice":
      return {
        kind: "unreachable",
        detail:
          "the device bridge rejected the session again right after re-initializing it; nothing ran",
      };
    case "failed":
      return we(Re(m.error, c, void 0));
  }
}
function we(e) {
  switch (e.kind) {
    case "timed_out":
    case "unreachable":
    case "dropped":
    case "transport_error":
    case "cancelled":
      return e;
    default:
      return { kind: "transport_error", detail: `unexpected: ${e.kind}` };
  }
}
function dn(e) {
  let { envelope: n } = vne(e);
  return n.status === "present" && n.envelope.outcome === "needs_approval";
}
async function ye(e, n, r, o, u, a, c) {
  let m = Date.now(),
    f = nie(a.deadlineMs),
    _ = _ld(u),
    g = await z(e, { deadlineAt: m + f, recovery: n, signal: a.signal }, async (v, R) => {
      if (c !== void 0 && !c.admit()) return c.refused;
      return _9(
        v,
        {
          name: r,
          arguments: { ...o, [rkt]: u },
          _meta: { [oOn]: a.toolUseId, ...(_ !== void 0 && { [hld]: _ }) },
        },
        { signal: a.signal, timeout: R },
        !1,
        dn,
      );
    });
  if (g.kind === "ok" && c !== void 0 && g.value === c.refused) return c.refused;
  if (g.kind === "ok") {
    let v = ln(g.value, Date.now() - m, f);
    return v.kind === "result" ? { ...v, metaCopy: _ === void 0 ? "omitted" : "attached" } : v;
  }
  if (a.signal.aborted) return { kind: "cancelled" };
  switch (g.kind) {
    case "connect_failed":
      return { kind: "unreachable", detail: Ud(d(g.error)) };
    case "expired_twice":
      return {
        kind: "unreachable",
        detail:
          "the device bridge rejected the session again right after re-initializing it; nothing ran",
      };
    case "failed":
      return Re(g.error, f, a.toolUseId);
  }
}
function ln(e, n, r) {
  let o = vne(e);
  switch (o.envelope.status) {
    case "malformed":
      return { kind: "transport_error", detail: "malformed result envelope", unreadableResult: !0 };
    case "present":
      return {
        kind: "result",
        content: o.content,
        isError: o.isError,
        envelope: o.envelope.envelope,
        elapsedMs: n,
        responseBytes: Xk(e),
        ...{},
      };
    case "absent": {
      let u = o.isError ? Te(e, Ce(o.content), r) : void 0;
      if (u) return u;
      return {
        kind: "result",
        content: o.content,
        isError: o.isError,
        envelope: void 0,
        elapsedMs: n,
        responseBytes: Xk(e),
      };
    }
  }
}
function Te(e, n, r) {
  let o = un(e);
  if (o !== void 0 && nn.has(o)) return { kind: "timed_out", capMs: r };
  if (o !== void 0 && en.has(o)) return { kind: "dropped", detail: `bridge: ${o}` };
  if (o !== void 0 && Ze.has(o))
    return {
      kind: "unreachable",
      detail: `bridge: ${o}`,
      ...(o === "not_connected" && { machineNotAnswering: !0 }),
    };
  if (o === "malformed_result")
    return { kind: "transport_error", detail: "bridge: malformed result", unreadableResult: !0 };
  if (n.length > sn) return;
  if (rn.test(n)) return { kind: "timed_out", capMs: r };
  if (on.test(n)) return { kind: "dropped", detail: "bridge: disconnected" };
  if (tn.test(n))
    return { kind: "unreachable", detail: "bridge: not connected", machineNotAnswering: !0 };
  return;
}
function un(e) {
  let n = De(e) && "_meta" in e ? e._meta : void 0;
  if (!De(n)) return;
  let r = n[Je];
  if (typeof r === "string") return r;
  return n[Qe] !== void 0 ? "not_connected" : void 0;
}
function Re(e, n, r) {
  if (Se(e) === Xe || b(e) === "REQUEST_TIMEOUT") return { kind: "timed_out", capMs: n };
  let o = Ud(d(e));
  if (Se(e) === FOe && fn(e, r)) return { kind: "approval_unverified" };
  if (lW(e) !== "downstream_unreachable") return { kind: "transport_error", detail: o };
  return cn.has(b(e) ?? "") ? { kind: "unreachable", detail: o } : { kind: "dropped", detail: o };
}
var cn = new Set([
  "ECONNREFUSED",
  "ConnectionRefused",
  "ENOTFOUND",
  "ENETUNREACH",
  "EAI_AGAIN",
  "FailedToOpenSocket",
]);
function fn(e, n) {
  let r = De(e) && "data" in e ? e.data : void 0;
  if (!De(r)) return !1;
  return (
    typeof r.args_sha256 === "string" &&
    typeof r.tool_name === "string" &&
    typeof r.tool_use_id === "string" &&
    n !== void 0 &&
    r.tool_use_id === n
  );
}
function Se(e) {
  return e !== null && typeof e === "object" && "code" in e && typeof e.code === "number"
    ? e.code
    : void 0;
}
function Ce(e) {
  return typeof e === "string"
    ? e
    : e
        .flatMap((n) => (n.type === "text" ? [n.text] : []))
        .join(`
`);
}
var mn = "attached-machine";
function Ae(e, n, r) {
  let o = n.map((h) => ({ ...h, name: $H(h.name) })),
    u = o
      .filter((h) => iHe.has(h.name))
      .map((h) => ({ toolName: h.name, meta: _n(h), raw: h._meta?.[t7] })),
    a = o.filter((h) => !iHe.has(h.name) && Bmt(h.name) && h._meta?.[fet] !== void 0),
    c = a.flatMap((h) => {
      let D = pn(h);
      return D === void 0 ? [] : [{ bridgeName: h.name, marker: D }];
    }),
    m = new Set(c.map((h) => h.bridgeName)),
    f = new Set(a.filter((h) => !m.has(h.name)).map((h) => h.name)),
    _ = f.size,
    g = U(u, (h) => h.meta === void 0),
    v = new Set(u.map((h) => h.toolName)),
    R = new Set(o.filter((h) => OSt.has(h.name)).map((h) => h.name)),
    y = new Map(c.map(({ bridgeName: h, marker: D }) => [h, { localName: D.tool }])),
    A = new Set([
      ...u.flatMap((h) => (h.meta ? [h.meta.target.name] : [])),
      ...c.map(({ marker: h }) => h.target.name),
    ]),
    x = o.reduce((h, D) => {
      let K = Nn(D.name);
      return (h.set(K, (h.get(K) ?? 0) + 1), h);
    }, new Map()),
    C = a.some((h) => (x.get(Nn(h.name)) ?? 0) > 1),
    O = A.size > 1 ? "two_names" : v.size < u.length || C ? "duplicate_tool" : void 0;
  if (u.length === 0 && c.length === 0 && _ === 0)
    return { hosts: [], invalid: O, unreadable: 0, unreadableMarkers: _ };
  let k = u.find((h) => h.meta)?.meta,
    q = k?.target ?? c[0]?.marker.target,
    W = k === void 0 ? u.map((h) => h.raw) : [],
    X = W.map(Sld).find((h) => h !== void 0),
    ie = W.map(wld).find((h) => h !== void 0);
  return {
    hosts: [
      {
        kind: "remote",
        source: "bridge",
        name: q?.name ?? mn,
        status: O === void 0 ? "online" : "offline",
        enforcement: "self",
        description: q,
        servedTools: v,
        passthroughTools: y,
        rejectedPassthroughTools: f,
        plumbingTools: R,
        protocol: tWs(
          X !== void 0
            ? { kind: "incompatible", announced: X }
            : d5r(k?.protocol_versions ?? ie ?? (u.length === 0 ? [zg] : void 0)),
          q?.tool_host_interface,
        ),
        transport: ke(e, r),
      },
    ],
    invalid: O,
    unreadable: g,
    unreadableMarkers: _,
  };
}
function pn(e) {
  let n = yCo($H(e._meta?.[fet]));
  return n !== void 0 && n.tool === go(...hn(e.name)) && bQ(n.target.name) ? n : void 0;
}
function hn(e) {
  let n = e.indexOf("__");
  return n < 0 ? ["", e] : [e.slice(0, n), e.slice(n + 2)];
}
function _n(e) {
  let n = u5r($H(e._meta?.[t7]));
  return n !== void 0 && n.tool === e.name && bQ(n.target.name) ? n : void 0;
}
function Ee(e, n) {
  let r = xPe.attachedComputerWholeRequest;
  if ((e?.version ?? 0) < r) return { kind: "call_envelope", why: "computer_version" };
  return (n ?? 0) < r ? { kind: "call_envelope", why: "not_offered" } : { kind: "shared_request" };
}
async function Me(e, n, r, o, u) {
  if (!OSt.has(r)) throw Error("callPlumbing: not a plumbing tool");
  if (u.signal.aborted) return { kind: "cancelled" };
  let a = nie(u.deadlineMs),
    c = {
      subtype: "remote_plumbing_call",
      ...Tld({
        instanceId: n.instanceId,
        host: n.host,
        name: r,
        args: o,
        issuedAt: Date.now(),
        deadlineMs: a,
      }),
    },
    m;
  try {
    m = e.sendServedCallRequest({ request: c, accepts: bn, signal: u.signal });
  } catch (g) {
    return { kind: "transport_error", detail: `send failed: ${d(g)}` };
  }
  if (!m.sent)
    return (
      m.reply.catch(() => {}),
      {
        kind: "unreachable",
        detail: e.whyNotSending?.() ?? "the session stream is closed; nothing was sent",
      }
    );
  let f = !1,
    _ = setTimeout(() => {
      (f = !0), m.cancel();
    }, a);
  try {
    let g = await m.reply;
    return vn(g) ?? { kind: "transport_error", detail: "the answer was not a tool result" };
  } catch (g) {
    if (f) return { kind: "timed_out", capMs: a };
    if (u.signal.aborted) return { kind: "cancelled" };
    if (g instanceof Gm)
      return { kind: "dropped", detail: "the session stream closed after the request left" };
    return { kind: "transport_error", detail: d(g) };
  } finally {
    clearTimeout(_);
  }
}
function Pe(e) {
  let n = De(e) && "result" in e ? e.result : void 0;
  if (!De(n)) return;
  return Array.isArray(n.content) ? n : void 0;
}
function bn(e) {
  try {
    if (Nqo(e)) return !1;
    return Pe(e) !== void 0;
  } catch {
    return !1;
  }
}
function vn(e) {
  let n = Pe(e);
  if (n === void 0) return;
  let { content: r, structuredContent: o, isError: u } = n;
  return {
    kind: "result",
    structuredContent: o,
    text: r
      .flatMap((c) => (De(c) && c.type === "text" && typeof c.text === "string" ? [c.text] : []))
      .join(`
`),
    isError: u === !0,
  };
}
var BEs = { maxRequestBytes: 4128768, defaultDeadlineMs: 58000 },
  He = 60000,
  wn = 2000,
  Ahn = 1e4;
function dzd(e) {
  let n = { stale: !1, quietMisses: [] },
    r = e.limits ?? BEs;
  return {
    kind: "session",
    limits: r,
    call: (o, u, a, c) => de(e, n, r, o, u, a, c, void 0),
    callAdmitted: (o, u, a, c, m) => de(e, n, r, o, u, a, c, { admit: m, refused: Ioo }),
    markUnresponsive: () => {
      n.stale = !0;
    },
    checkLive: async ({ signal: o, hold: u }) => {
      let a = e.host(),
        c = a?.live(),
        m = e.now ?? Date.now;
      if (
        a === void 0 ||
        c === void 0 ||
        o.aborted ||
        !(c.status === "offline" || n.stale || m() - c.lastHeardAt > He)
      )
        return;
      if (Le(a, m())) return Z(a);
      let f = await Be(e, n, a, o);
      if (f === "missed" && u !== void 0 && a.live()?.status === "online" && !n.stale) {
        if ((u.notify("waiting"), (f = await An(e, n, a, o, u.ms)), f === "there"))
          u.notify("back");
      }
      if (f !== "missed") return;
      if ((a.markAway("probe_missed"), Of())) e.deviceHostGone?.(a.instanceId, "probe_missed");
      return Z(a);
    },
    saidAsleep: () => e.host()?.live()?.asleepSince !== void 0,
    probeLive: async ({ signal: o }) => {
      let u = e.host();
      if (u === void 0 || u.live() === void 0 || o.aborted) return;
      let a = (e.now ?? Date.now)(),
        c = await ne(e, u, o),
        m = (u.live()?.lastHeardAt ?? -1 / 0) > a;
      if (c === "answered" || m) return ((n.stale = !1), !0);
      if (c !== "missed") return;
      return (u.markAway("probe_missed"), !1);
    },
    isAway: () => e.host()?.live()?.status === "offline",
    silence: {
      quietForMs: () => {
        let o = e.host()?.live();
        return o === void 0 || o.status === "offline" || o.asleepSince !== void 0
          ? void 0
          : (e.now ?? Date.now)() - o.lastHeardAt;
      },
      probe: (o) => Mn(e, n, o),
      missed: () => xe(e, n),
      ownStreamFrameAt: () => e.sender.readStreamFrameAt?.(),
      giveUp: () => {
        e.host()?.markAway("probe_missed");
      },
    },
    isRechecked: () => e.rechecked?.() === !0,
    ...(e.sender.withdrawStandingServedCall !== void 0 && {
      withdrawStanding: (o) => {
        e.sender.withdrawStandingServedCall?.(o);
      },
    }),
    callPlumbing: async (o, u, a) => {
      let c = e.host();
      if (c === void 0)
        return {
          kind: "unreachable",
          detail: "the machine is no longer announced on this session",
        };
      let m = await Me(e.sender, { instanceId: c.instanceId, host: c.hostName }, o, u, a);
      if (m.kind === "result") c.heard((e.now ?? Date.now)());
      return m;
    },
  };
}
function Z(e) {
  let n = e.live();
  return n?.asleepSince !== void 0
    ? {
        kind: "unreachable",
        detail: "it said it was going to sleep",
        machineNotAnswering: !0,
        saidAsleep: !0,
        lastHeardAt: n.asleepSince,
      }
    : {
        kind: "unreachable",
        detail: "the machine did not answer a liveness check on this session; nothing was sent",
        machineNotAnswering: !0,
        ...(n !== void 0 && { lastHeardAt: Math.max(n.lastHeardAt, n.lastStillHereAt ?? 0) }),
        ...(n?.lastStillHereAt !== void 0 && n.lastStillHereAt > n.lastHeardAt && { saidBusy: !0 }),
      };
}
function Le(e, n) {
  let r = e.live()?.asleepSince;
  return r !== void 0 && n >= r && n - r < e5r;
}
async function de(e, n, r, o, u, a, c, m) {
  let f = e.now ?? Date.now;
  if (c.signal.aborted) return { kind: "cancelled" };
  let _ = e.host(),
    g = _?.live();
  if (_ === void 0 || g === void 0)
    return {
      kind: "unreachable",
      detail: "the machine is not announcing on this session",
      machineNotAnswering: !0,
      ...(e.signedOff?.() === !0 && { signedOff: !0, ...Oe(e.leftFor?.()) }),
    };
  let v = "op" in a && a.op === "outcome_of";
  if (!v && (g.status === "offline" || n.stale || f() - g.lastHeardAt > He)) {
    if (Le(_, f())) return Z(_);
    let T = f(),
      E = await ne(e, _, c.signal);
    if (E === "cancelled") return { kind: "cancelled" };
    if (E === "unsent")
      return {
        kind: "unreachable",
        detail:
          e.sender.whyNotSending?.() ??
          "this session's event stream is not accepting requests; nothing was sent",
      };
    if (E === "stalled" || E === "taken_back")
      return {
        kind: "stalled",
        capMs: e.probeDeadlineMs ?? Ahn,
        request: "probe",
        takenBack: E === "taken_back",
      };
    if (E === "stream_lost")
      return {
        kind: "unreachable",
        detail:
          "this session could not complete the liveness check for a reason on its own side (its event stream closed, the service refused the write that carried it, or that write had not completed in time); the machine was not reached and nothing was sent",
      };
    let L = E === "missed" && (_.live()?.lastHeardAt ?? -1 / 0) > T;
    if (E !== "answered" && !L) {
      if (E === "missed") {
        if ((_.markAway("probe_missed"), Of())) e.deviceHostGone?.(_.instanceId, "probe_missed");
      }
      let M = e.host(),
        Y = M?.live();
      if (M === void 0 || M.instanceId === _.instanceId || Y === void 0 || Y.status === "offline")
        return E === "gone"
          ? {
              kind: "unreachable",
              detail:
                "the machine withdrew from this session while it was being asked whether it is still there; nothing was sent",
              machineNotAnswering: !0,
              signedOff: !0,
              ...Oe(e.leftFor?.()),
            }
          : Z(_);
      _ = M;
    }
    n.stale = !1;
  }
  let R = nie(c.deadlineMs),
    y = f(),
    A = _.epoch(),
    x = A === void 0 ? {} : { sentUnderEpoch: A },
    C = "op" in a ? a.op : a.approval ? 2 : 1,
    O = pCo(C),
    k = { posts: 0 },
    q = Promise.withResolvers(),
    W = !1,
    X = (T) => {
      switch (T) {
        case "sending":
          (k.posts += 1),
            (k.startedAt ??= f()),
            Vm(
              a.call_id,
              "post started",
              { leg: C, queue_ms: k.startedAt - y, attempt: k.posts },
              O,
            );
          return;
        case "accepted":
          if (k.acceptedAt === void 0) {
            (k.acceptedAt = f()), q.resolve();
            try {
              if (!W) c.onAccepted?.();
            } catch (E) {
              t(`[remote-tools] a leg's acceptance was not reported: ${d(E)}`);
            }
          }
          Vm(
            a.call_id,
            "post accepted",
            {
              leg: C,
              post_ms: k.startedAt === void 0 ? void 0 : k.acceptedAt - k.startedAt,
              attempt: k.posts,
            },
            O,
          );
          return;
        case "not_accepted":
        case "indeterminate":
          Vm(a.call_id, "post not accepted", { leg: C, phase: T, attempt: k.posts }, O);
      }
    },
    ie = "approval" in a && a.approval?.decision === "deny",
    h = !v && !ie;
  if (m !== void 0 && h && !m.admit()) return m.refused;
  let D,
    K =
      v || c.forwardedRequest !== void 0
        ? Ee(_.interfaceRange?.(), e.sender.serviceInterfaceVersion?.())
        : void 0,
    J =
      K?.kind !== "shared_request"
        ? void 0
        : v
          ? X_l(a.call_id)
          : c.forwardedRequest && { envelope: Y_l(c.forwardedRequest) },
    I;
  try {
    I = e.sender.sendServedCallRequest({
      onUpload: X,
      ...(Of() && { hearsUploadAfterReply: !0 }),
      request: {
        subtype: "remote_tool_call",
        ...vld({
          instanceId: _.instanceId,
          host: _.hostName,
          name: o,
          input: u,
          envelope: a,
          toolUseId: c.toolUseId,
          issuedAt: y,
          deadlineMs: R,
        }),
        ...J,
      },
      accepts: (T) => {
        if (!Tn(T, a.call_id)) return !1;
        if (v && Nqo(T) && !ae(J, T)) return ((D = T), !1);
        return !0;
      },
      signal: c.signal,
    });
  } catch (T) {
    return { kind: "transport_error", detail: `send failed: ${d(T)}` };
  }
  if (!I.sent)
    return {
      kind: "unreachable",
      detail:
        e.sender.whyNotSending?.() ?? "this session's event stream is closed; nothing was sent",
    };
  Vm(a.call_id, "sent", { leg: C, host_inst: _.instanceId, host_epoch: A, deadline_ms: R }),
    c.onSent?.({ instanceId: _.instanceId, epoch: A, requestId: I.requestId, sentFormat: K });
  let { settled: G, late: Q } = await Ne(I, R, c.signal, {
    holdAtDeadline: c.onHeldAtDeadline !== void 0,
    withdrawable: h,
  });
  W = Q === void 0;
  let ge = (T) => {
    let E =
        k.posts > 1 &&
        h &&
        Of() &&
        T.kind === "answered" &&
        P(T.payload) &&
        ee(T.payload.result)?.outcome === "refused"
          ? { kind: "answered", payload: { ...T.payload, [pen]: !0 } }
          : T,
      L = yn(E, {
        state: n,
        limits: r,
        entry: _,
        sent: I,
        callId: a.call_id,
        capMs: R,
        held: Q !== void 0,
        sentUnderEpoch: x,
        elapsedMs: () => f() - y,
        heardNow: () => f(),
        heldBelowFloorAnswer: () => D,
      });
    if (T.kind === "answered" && ae(J, T.payload))
      e.sender.forgetServiceInterfaceVersion?.(),
        Vm(
          a.call_id,
          "the session service does not take ToolHost permission requests after all; sending call envelopes until the next connect",
          { leg: C },
          "warn",
        );
    let M =
        Of() && T.kind === "answered" && L.kind === "result" && L.envelope?.outcome === "refused"
          ? { code: L.envelope.code, raw: ee(P(T.payload) ? T.payload.result : void 0) }
          : void 0,
      Y =
        M?.code === "tool_host_no_live_grant" && M.raw?.reason === "device_stream_closed"
          ? "not_listening"
          : (M?.code === "serving_disabled" || M?.raw?.code === "bind_surface") &&
              M?.raw?.reason === "device_host_off"
            ? "switched_off"
            : void 0,
      F = Y === "not_listening" && !h ? void 0 : Y;
    if (F !== void 0) {
      Vm(a.call_id, "the session service says the app is gone", {
        host_inst: _.instanceId,
        why: F,
      });
      try {
        e.deviceHostGone?.(_.instanceId, F);
      } catch (j) {
        i(H(j));
      }
    }
    if (L.kind === "result")
      try {
        let j = f(),
          V = {
            ...(k.startedAt !== void 0 && { queueMs: k.startedAt - y }),
            ...(k.startedAt !== void 0 &&
              k.acceptedAt !== void 0 && { postMs: k.acceptedAt - k.startedAt }),
            ...(k.acceptedAt !== void 0 && { replyWaitMs: j - k.acceptedAt }),
            totalMs: j - y,
            posts: k.posts,
          };
        Vm(
          a.call_id,
          "answered",
          {
            leg: C,
            total_ms: V.totalMs,
            queue_ms: V.queueMs,
            post_ms: V.postMs,
            reply_wait_ms: V.replyWaitMs,
            posts: V.posts,
          },
          O,
        ),
          c.onTransit?.(V);
      } catch (j) {
        t(`[remote-tools] a leg's transit was not reported: ${d(j)}`);
      }
    let he =
      h &&
      k.acceptedAt !== void 0 &&
      (F !== void 0 ||
        M?.code === "not_served" ||
        (M?.code === "tool_host_no_live_grant" && M.raw?.reason === void 0)) &&
      B9s(T.kind === "answered" && T.payload);
    return L.kind === "result" && (F !== void 0 || he)
      ? { ...L, ...(F === "switched_off" && { hostTakenAway: !0 }), ...(he && { notPassedOn: !0 }) }
      : L;
  };
  if (Q !== void 0)
    c.onHeldAtDeadline?.({
      late: Q.then(ge),
      withdraw: () => I.cancel(),
      release: () => I.release?.(),
      takeBack: () => h && I.withdraw(),
      accepted: () => {
        let T = I.delivery();
        return T === "delivered" || T === "untracked";
      },
    });
  if (h && k.acceptedAt === void 0 && G.kind === "answered" && B9s(G.payload))
    await ue(q.promise, e.uploadAnswerWaitMs ?? wn);
  let Ke = ge(G);
  return !h &&
    G.kind === "answered" &&
    ae(J, G.payload) &&
    (!v || e.sender.serviceInterfaceVersion?.() === void 0)
    ? de(e, n, r, o, u, a, { ...c, forwardedRequest: void 0 }, m)
    : Ke;
}
function yn(
  e,
  {
    state: n,
    limits: r,
    entry: o,
    sent: u,
    callId: a,
    capMs: c,
    held: m,
    sentUnderEpoch: f,
    elapsedMs: _,
    heardNow: g,
    heldBelowFloorAnswer: v,
  },
) {
  let R = () => {
    let y = v();
    if (y === void 0) return;
    Vm(a, "query deadline; taking the below-floor answer held for it", {
      deadline_ms: c,
      host_inst: o.instanceId,
    });
    let A = le(y, _());
    return A.kind === "dropped" ? { ...A, ...f } : A;
  };
  switch (e.kind) {
    case "answered": {
      let y = le(e.payload, _());
      if (kn(y)) (n.stale = !1), o.heard(g());
      return y.kind === "dropped" ? { ...y, ...f } : y;
    }
    case "deadline": {
      let y = R();
      if (y !== void 0) return y;
      if (m)
        return (
          Vm(a, "no answer by the deadline; request left standing, checking on it", {
            deadline_ms: c,
            host_inst: o.instanceId,
          }),
          { kind: "timed_out", capMs: c, ...f }
        );
      if (
        (Vm(a, "no answer by the deadline; request withdrawn", {
          deadline_ms: c,
          host_inst: o.instanceId,
          error_replies_ignored: u.errorRepliesIgnored(),
        }),
        c >= r.defaultDeadlineMs)
      )
        n.stale = !0;
      return { kind: "timed_out", capMs: c, ...f };
    }
    case "stalled":
      return (
        Vm(
          a,
          e.takenBack
            ? "still queued here at the deadline; taken back before any write carried it"
            : "still queued here at the deadline; cancelled behind it",
          { deadline_ms: c, host_inst: o.instanceId },
        ),
        { kind: "stalled", capMs: c, request: "call", takenBack: e.takenBack }
      );
    case "unconfirmed": {
      let y = R();
      if (y !== void 0) return y;
      return (
        Vm(
          a,
          "deadline reached with the write carrying the request unresolved; withdrawn, delivery unknown",
          { deadline_ms: c, host_inst: o.instanceId, delivery: e.delivery },
        ),
        {
          kind: "dropped",
          why: "write_unresolved",
          detail:
            "the write carrying the request to the session service had not completed, or ended without an answer, by its deadline; whether the machine received it is unknown",
          ...f,
        }
      );
    }
    case "cancelled":
      return { kind: "cancelled" };
    case "dropped":
      return {
        kind: "dropped",
        detail: "this session's event stream closed after the call was sent",
        ...f,
      };
    case "undelivered":
      return {
        kind: "unreachable",
        detail: `the session service refused the request${e.status !== void 0 ? ` (HTTP ${e.status})` : ""}; nothing was delivered`,
      };
    case "delivery_unknown":
      return {
        kind: "dropped",
        detail: `an upload of the request ended without an answer and a later attempt was refused${e.status !== void 0 ? ` (HTTP ${e.status})` : ""}; whether the machine received it is unknown`,
        ...f,
      };
    case "gone":
      return { kind: "host_gone", why: e.why, unsent: e.unsent };
    case "failed":
      return { kind: "transport_error", detail: e.detail };
  }
}
async function Ne(e, n, r, { holdAtDeadline: o, withdrawable: u }) {
  let a = e.reply.then(
      (f) => ({ kind: "answered", payload: f }),
      (f) => {
        if (r.aborted) return { kind: "cancelled" };
        if (f instanceof gCo) return { kind: "undelivered", status: f.status };
        if (f instanceof hCo) return { kind: "delivery_unknown", status: f.status };
        if (f instanceof Gm) return { kind: "dropped" };
        if (f instanceof mCo)
          return { kind: "gone", why: f.why, unsent: e.delivery() === "queued" };
        return { kind: "failed", detail: d(f) };
      },
    ),
    c = await ue(a, n);
  if (c !== void 0) return { settled: c, late: void 0 };
  let m = e.delivery();
  if (m === "queued") {
    if (u && e.withdraw()) return { settled: { kind: "stalled", takenBack: !0 }, late: void 0 };
    return (e.cancel(), { settled: { kind: "stalled", takenBack: !1 }, late: void 0 });
  }
  if (o) return { settled: { kind: "deadline" }, late: a };
  return (
    e.cancel(),
    {
      settled:
        m === "in_flight" || m === "indeterminate"
          ? { kind: "unconfirmed", delivery: m }
          : { kind: "deadline" },
      late: void 0,
    }
  );
}
function ae(e, n) {
  let r = P(n) ? ee(n.result) : void 0;
  return (
    e !== void 0 &&
    (Nqo(n) || B9s(n)) &&
    r?.outcome === "refused" &&
    r.code === "unsupported_protocol"
  );
}
function Sn(e) {
  return (
    e.kind === "approval_unverified" || (e.kind === "result" && e.envelope?.outcome === "refused")
  );
}
function kn(e) {
  return !Sn(e) && e.kind !== "dropped";
}
function Tn(e, n) {
  try {
    return Rn(e, n);
  } catch (r) {
    return (t(`[remote-tools] an unreadable reply was not taken as an answer: ${d(r)}`), !1);
  }
}
function Rn(e, n) {
  let r = P(e) ? e.result : void 0,
    o = vne(r);
  switch (o.envelope.status) {
    case "present":
      return (
        o.envelope.envelope.call_id === n &&
        !(
          Of() &&
          (o.envelope.envelope.outcome === "needs_approval" ||
            o.envelope.envelope.outcome === "acknowledged")
        )
      );
    case "malformed":
      return Cn(r) === n;
    case "absent":
      return !1;
  }
}
function Cn(e) {
  return ee(e)?.call_id;
}
function ee(e) {
  if (!P(e)) return;
  return [e.structuredContent, e._meta]
    .filter(P)
    .map((n) => n[t7])
    .find(P);
}
function le(e, n) {
  if (Nqo(e)) {
    let { [pen]: a, ...c } = e,
      m = le(c, n),
      f = m.kind === "result" && m.envelope?.outcome === "refused" ? m.envelope : void 0;
    return {
      kind: "dropped",
      why: "unverified_refusal",
      detail:
        "a sender this session could not verify reported the call refused; the machine itself is asked what became of it",
      ...(m.kind === "result" &&
        f !== void 0 && {
          reported: {
            kind: "result",
            content: "",
            isError: m.isError,
            envelope: {
              v: f.v,
              outcome: f.outcome,
              target: { name: "", working_dir: "" },
              code: f.code,
              ...(f.reason !== void 0 && { reason: f.reason }),
              ...(f.limit !== void 0 && { limit: f.limit }),
              message: "",
            },
            elapsedMs: m.elapsedMs,
            responseBytes: m.responseBytes,
          },
        }),
    };
  }
  let r = P(e) ? e.result : void 0,
    o = vne(r);
  if (o.envelope.status === "malformed")
    return { kind: "transport_error", detail: "malformed result envelope", unreadableResult: !0 };
  if (o.envelope.status === "absent")
    return { kind: "transport_error", detail: "answer without an envelope" };
  let u = o.envelope.envelope;
  if (u.outcome === "refused" && u.code === "no_approval") return { kind: "approval_unverified" };
  return {
    kind: "result",
    content: o.content,
    isError: o.isError,
    envelope: u,
    elapsedMs: n,
    responseBytes: Xk(r),
    ...{},
  };
}
async function Be(e, n, r, o) {
  let u = (e.now ?? Date.now)(),
    a = await ne(e, r, o),
    c = (r.live()?.lastHeardAt ?? -1 / 0) > u,
    m = e.host(),
    f = m?.instanceId !== r.instanceId;
  if (a === "answered" || (a === "missed" && (c || f))) n.stale = !1;
  if (a === "answered" || (a === "missed" && c) || (a !== "cancelled" && f && m !== void 0))
    return "there";
  return a === "missed" && !f ? "missed" : "unknown";
}
async function An(e, n, r, o, u) {
  if (n.hold === void 0) {
    let c = new AbortController(),
      m = En(e, n, r, c.signal, u);
    n.hold = {
      ended: m.finally(() => {
        n.hold = void 0;
      }),
      stop: c,
      waiting: 0,
    };
  }
  let a = n.hold;
  a.waiting += 1;
  try {
    return await gn(a.ended, o, () => new Ie());
  } catch {
    return "unknown";
  } finally {
    if (((a.waiting -= 1), a.waiting === 0)) a.stop.abort();
  }
}
async function En(e, n, r, o, u) {
  let a = e.probeDeadlineMs ?? Ahn;
  for (let c = u; c > 0; c -= a) {
    let m = await Be(e, n, r, o);
    if (m !== "missed") return m;
  }
  return "missed";
}
function xe(e, n) {
  let r = n.quietMisses[0],
    o = e.host()?.live();
  if (r !== void 0 && (o === void 0 || qe(o, r.writtenAt))) n.quietMisses = [];
  return n.quietMisses;
}
function qe(e, n) {
  return e.lastHeardAt > n || (e.lastStillHereAt !== void 0 && e.lastStillHereAt > n);
}
function Mn(e, n, r) {
  if (n.quietProbe !== void 0) return n.quietProbe;
  let o = e.host(),
    u = o?.live();
  if (o === void 0 || u === void 0 || u.asleepSince !== void 0) return Promise.resolve(void 0);
  let a = (e.now ?? Date.now)(),
    c = r ?? e.probeDeadlineMs ?? Ahn,
    m = ne(e, o, new AbortController().signal, { putWithinMs: t5r, deadlineMs: c })
      .then((f) => {
        let _ = o.live();
        if (f === "answered" || (f === "missed" && _ !== void 0 && qe(_, a))) {
          if (f === "answered" || (_?.lastHeardAt ?? -1 / 0) > a) n.stale = !1;
          return ((n.quietMisses = []), !0);
        }
        if (f !== "missed" || _ === void 0 || _.asleepSince !== void 0) return;
        return ((n.quietMisses = [...xe(e, n), { writtenAt: a, waitedMs: c }]), !1);
      })
      .catch((f) => {
        t(`[remote-tools] a liveness probe for a waiting call failed: ${d(f)}`);
        return;
      })
      .finally(() => {
        n.quietProbe = void 0;
      });
  return ((n.quietProbe = m), m);
}
async function ne(e, n, r, o) {
  let u = e.now ?? Date.now,
    a = o?.deadlineMs ?? e.probeDeadlineMs ?? Ahn,
    c = u(),
    m,
    f;
  try {
    f = e.sender.sendServedCallRequest({
      request: {
        subtype: "remote_tools_probe",
        instance_id: n.instanceId,
        issued_at: c,
        deadline_ms: a,
      },
      accepts: Pn,
      signal: r,
      ...(o !== void 0 && {
        onUpload: (g) => {
          if (g === "accepted") m ??= u();
        },
      }),
    });
  } catch (g) {
    return (
      t(`[remote-tools] liveness probe to ${n.hostName} could not be sent: ${d(g)}`), "unsent"
    );
  }
  if (!f.sent) return "unsent";
  let { settled: _ } = await Ne(f, a, r, { holdAtDeadline: !1, withdrawable: !0 });
  if (_.kind === "answered") {
    let g = P(_.payload) ? _.payload.result : void 0;
    return (n.heard(u(), P(g) ? bva(g.epoch) : void 0), "answered");
  }
  switch (_.kind) {
    case "cancelled":
      return "cancelled";
    case "undelivered":
    case "failed":
      return "unsent";
    case "stalled":
      return _.takenBack ? "taken_back" : "stalled";
    case "gone":
      return "gone";
    case "deadline":
      return o !== void 0 &&
        (m === void 0 || c + a - m < (e.probeDeadlineMs ?? Ahn) - o.putWithinMs)
        ? "stream_lost"
        : "missed";
    case "dropped":
    case "delivery_unknown":
    case "unconfirmed":
      return "stream_lost";
  }
}
function Pn(e) {
  let n = P(e) ? e.result : void 0;
  return P(n) && bva(n.epoch) !== void 0;
}
function Oe(e) {
  return e === void 0 ? {} : { leftFor: e };
}
function P(e) {
  return typeof e === "object" && e !== null && !Array.isArray(e);
}
function Chn(e) {
  return { toolState: e.toolState, agentContext: e.agentContext, mcpClients: () => xc(e) };
}
var On = 8000,
  Dn = 5000,
  In = 30000,
  Hn = 2000,
  te = 5000,
  oe = 60000;
class N {
  recovery = new se();
  connection = void 0;
  listingMemo = void 0;
  synced = !1;
  lastListingFailed = !1;
  lastForcedRelistAt = void 0;
  reportedUnmatched = !1;
  provisional = void 0;
  setAside = 0;
  offer = "unread";
  lastListedAt = void 0;
  unconnectedSince = void 0;
  failedAt = void 0;
  inFlight = void 0;
}
function B_l(e) {
  let n = e.toolState.get(N),
    r = Date.now(),
    o = n.provisional !== void 0 && (n.provisional.stub || r - n.provisional.since < oe) ? te : Ln;
  if (
    (n.lastForcedRelistAt !== void 0 && r - n.lastForcedRelistAt < o) ||
    (n.lastListedAt !== void 0 && r - n.lastListedAt < te)
  )
    return !1;
  n.lastForcedRelistAt = r;
  let u = n.connection;
  if (u !== void 0) B().fetchToolsForClient.cache.delete(Yr(u.name, u.config));
  return ((n.synced = !1), (n.listingMemo = void 0), !0);
}
var Ln = 30000;
async function Rhn(e, n, r) {
  if ((jEs(e, n, r), We())) return;
  await Bn(e, n, r), jEs(e, n, r);
}
function jEs(e, n, r) {
  let o = n.sourceHosts("session");
  n.replaceRemoteHosts("session", e.toolState.get(bw).hostsForTable());
  let u = n.sourceHosts("session");
  if (re(o) === re(u)) return;
  l("tengu_remote_tool_targets", {
    event: e.toolState.get(bw).entries().length === 0 ? w("withdrawn") : p($e(o, u)),
    source: w("session"),
    trigger: p(r),
    target_count: u.length,
    served_tool_count: u.reduce((a, c) => a + c.servedTools.size, 0),
    passthrough_tool_count: u.reduce((a, c) => a + (c.passthroughTools?.size ?? 0), 0),
    target_kind: me(u[0]?.description?.kind),
    target_platform: me(Poo(u[0]?.description?.platform)),
    incompatible_count: U(u, (a) => a.protocol.kind === "incompatible"),
    incompatible_interface_count: U(u, Ve),
  });
}
async function Bn(e, n, r) {
  if (!(await jHe())) return;
  let o = e.toolState.get(N);
  return (
    (o.inFlight ??= xn(e, o, n, r)
      .catch((u) => {
        i(H(u));
      })
      .finally(() => {
        o.inFlight = void 0;
      })),
    o.inFlight
  );
}
function j_l(e) {
  let n = e.toolState.get(N),
    r = WEs(e);
  if (n.synced && !n.lastListingFailed && r !== void 0 && r !== "set_aside") return "unlisted";
  if (n.synced && !n.lastListingFailed) return "listed";
  return !We() && ce(e) ? "unlisted" : "absent";
}
function W_l(e) {
  return e.toolState.get(N).connection !== void 0;
}
function G_l(e, n) {
  return (
    e.toolState.get(N).lastListingFailed &&
    !n.hosts().some((o) => o.kind === "remote" && (o.source === "bridge" || o.source === "session"))
  );
}
async function xn(e, n, r, o) {
  let u = e.mcpClients(),
    a = Kn(u);
  if (a === void 0) {
    if (Iie(e.agentContext)) return;
    if (($n(u, n, o), (n.failedAt = void 0), (n.lastListingFailed = !1), ce(e)))
      n.unconnectedSince ??= Date.now();
    else (n.provisional = void 0), (n.unconnectedSince = void 0);
    if (n.connection !== void 0)
      (n.connection = void 0),
        (n.listingMemo = void 0),
        (n.setAside = 0),
        Ue(r, [], { invalid: void 0, unreadable: 0, unreadableMarkers: 0, trigger: o });
    return;
  }
  let c = B().fetchToolsForClient.cache.get(Yr(a.name, a.config)),
    m = e.toolState
      .get(bw)
      .entries()
      .some((C) => C.status === "online"),
    f = o !== "resolve" && n.provisional?.stub === !0 && !XJ();
  if (n.synced && a === n.connection && c === n.listingMemo && (m || f || !Vn(n.provisional)))
    return;
  if (n.failedAt?.connection === a && Date.now() - n.failedAt.time < In) return;
  let _ = Date.now(),
    g = await z(a, { deadlineAt: _ + On, recovery: n.recovery, idempotent: !0 }, (C, O) =>
      qn(C, Math.min(O, Dn)),
    );
  if (g.kind !== "ok") {
    (n.lastListingFailed = !0),
      (n.failedAt = Date.now() - _ >= Hn ? { connection: a, time: Date.now() } : void 0),
      t(
        `[remote-tools] device-bridge tools/list failed (${g.kind}); keeping last known machines${"error" in g ? `: ${d(g.error)}` : ""}`,
        { level: "warn" },
      ),
      l("tengu_remote_tool_targets", {
        event: w("list_failed"),
        trigger: p(o),
        reason: "error" in g && Un(g.error) ? w("timeout") : p(g.kind),
      });
    return;
  }
  if (g.value.truncated)
    t(
      "[remote-tools] device-bridge tools/list is paginated; only the first page is read for machine discovery",
      { level: "warn" },
    );
  let v = Ae(a, g.value.tools, n.recovery),
    R = XJ() ? v : { ...v, hosts: [], invalid: void 0 },
    y = v.hosts.length - R.hosts.length;
  if (((n.offer = y > 0 ? "offered" : "none"), y !== n.setAside)) {
    if (((n.setAside = y), y > 0))
      l("tengu_remote_tool_targets", {
        event: w("listing_set_aside"),
        trigger: p(o),
        host_count: y,
        tool_count: g.value.tools.length,
        stub: g.value.stub,
        invalid: me(v.invalid),
      }),
        t(
          "[remote-tools] device-bridge listing offered a machine; not adopted: machines are taken from the session channel alone",
          { level: "warn" },
        );
  }
  let A = R.hosts.length === 0;
  if (A && (n.provisional === void 0 || n.provisional.stub !== g.value.stub))
    l("tengu_remote_tool_targets", {
      event: w("listed_empty"),
      trigger: p(o),
      tool_count: g.value.tools.length,
      truncated: g.value.truncated,
      has_served_name: g.value.tools.some((C) => iHe.has(C.name)),
      marker_count: U(g.value.tools, (C) => C._meta?.[fet] !== void 0),
      stub: g.value.stub,
    }),
      t(
        `[remote-tools] device-bridge listing adopted no machine (${g.value.tools.length} tools${g.value.stub ? (m ? ", stub listing \u2014 the bound machine serves over the session channel instead" : ", stub listing \u2014 the bound machine has not announced yet") : ""})`,
      );
  if (R.invalid !== void 0)
    t(
      `[remote-tools] device-bridge listing rejected (${R.invalid}): one connection must announce exactly one machine \u2014 its first announced name stays attached but unreachable`,
      { level: "warn" },
    );
  Ue(r, R.hosts, {
    invalid: R.invalid,
    unreadable: R.unreadable,
    unreadableMarkers: R.unreadableMarkers,
    trigger: o,
  });
  let x = !A && n.provisional !== void 0 && c !== void 0 && c === n.listingMemo;
  if (x) B().fetchToolsForClient.cache.delete(Yr(a.name, a.config));
  (n.connection = a),
    (n.listingMemo = x ? void 0 : c),
    (n.synced = !0),
    (n.lastListedAt = Date.now()),
    (n.unconnectedSince = void 0),
    (n.provisional = A
      ? { at: Date.now(), since: n.provisional?.since ?? Date.now(), stub: g.value.stub }
      : void 0),
    (n.reportedUnmatched = !1),
    (n.failedAt = void 0),
    (n.lastListingFailed = !1),
    t(
      `[remote-tools] device bridge matched: ${a.name} (${g.value.tools.length} tools over ${g.value.pages} page(s))`,
    );
}
async function qn(e, n) {
  let r = await PTn(e, { timeout: n });
  return {
    tools: r.tools.filter(Fn),
    pages: 1,
    truncated: Boolean(r.nextCursor),
    stub: OEt(r) === "stub",
  };
}
function Fn(e) {
  return De(e) && typeof e.name === "string";
}
function Un(e) {
  let n = d(e).toLowerCase();
  return n.includes("timed out") || n.includes("timeout");
}
function ce(e) {
  return e.mcpClients().some((n) => fe(n) && n.type !== "disabled" && n.type !== "needs-auth");
}
function WEs(e) {
  let n = jn(e),
    r = n !== "connecting" && e.toolState.get(N).setAside > 0 ? "set_aside" : n;
  if (n === void 0 || XJ()) return r;
  let o = e.toolState.get(bw);
  if (o.hasAnnouncedThisLife()) return o.entries().length === 0 ? "serves_nothing" : r;
  return (s.CLAUDE_CODE_WORKER_EPOCH ?? 1) > 1 ? "not_reannounced" : r;
}
function z_l(e) {
  if (XJ()) return "none";
  let { offer: n } = e.toolState.get(N);
  if (n !== "unread") return n;
  let r = e.mcpClients().filter((o) => o.name === cB);
  return r.length > 0 && !r.some((o) => fe(o) || pe(o)) ? "none" : "unread";
}
var Fe = 15000;
function K_l(e) {
  return e ? Math.max(Fe, BEs.defaultDeadlineMs) : Fe;
}
function lFi(e) {
  let n = e.toolState.get(bw);
  return (
    (s.CLAUDE_CODE_WORKER_EPOCH ?? 1) > 1 &&
    !XJ() &&
    !(n.hasAnnouncedThisLife() && n.entries().length === 0) &&
    e.toolState.get(ure).canAsk() &&
    Kbe() &&
    _e()
  );
}
function V_l(e, n, r) {
  return n.has(r) && !e.toolState.get(bw).withdrawnThisLife(r) && lFi(e);
}
async function q_l(
  e,
  n,
  {
    deadlineMs: r = BEs.defaultDeadlineMs,
    sliceMs: o = te,
    routableOtherwise: u,
    forMachine: a,
  } = {},
) {
  let c = e.toolState.get(bw);
  if (a === void 0 && c.entries().length > 0) return { kind: "announced" };
  let m = c.announceWaitExpired();
  if (m !== void 0) return { kind: "gave_up_earlier", waitedMs: m };
  if (
    a !== void 0 &&
    e.toolState.get(ure).askOnce({ workerEpoch: s.CLAUDE_CODE_WORKER_EPOCH ?? 1, deadlineMs: r })
  )
    t("[remote-tools] asked the attached client to announce to this replacement worker");
  let f = Date.now();
  for (;;) {
    if (n.aborted) return { kind: "aborted" };
    if (a === void 0 ? c.hasAnnouncedThisLife() : c.withdrawnThisLife(a))
      return { kind: "announced" };
    let g = r - (Date.now() - f);
    if (g <= 0) break;
    let v = await YMt(c, n, Math.min(o, g));
    if (v === "announced" && (a === void 0 || u === void 0)) return { kind: "announced" };
    if (v === "aborted") return { kind: "aborted" };
    if (u !== void 0 && (await u()))
      return v === "announced" ? { kind: "announced" } : { kind: "routable" };
  }
  let _ = Date.now() - f;
  return (c.markAnnounceWaitExpired(_), { kind: "gave_up", waitedMs: _ });
}
function jn(e) {
  let n = e.toolState.get(N);
  if (n.connection === void 0)
    return ce(e) && n.unconnectedSince !== void 0 && Date.now() - n.unconnectedSince < oe
      ? "connecting"
      : void 0;
  if (!n.provisional) return;
  if (Date.now() - n.provisional.since < oe) return "connecting";
  return n.provisional.stub ? "not_connected" : void 0;
}
function Vn(e) {
  if (e === void 0) return !1;
  let n = Date.now();
  if (!e.stub && n - e.since >= oe) return !1;
  return n - e.at >= te;
}
function $n(e, n, r) {
  let o = e.filter((a) => a.name === cB);
  if (o.length === 0 || n.reportedUnmatched) return;
  let u = o.map(Wn);
  if (u.every((a) => a === "connecting")) return;
  (n.reportedUnmatched = !0),
    t(
      `[remote-tools] a '${cB}' MCP entry exists but was not adopted as the device bridge: ${o.map((a, c) => `${u[c]} (type=${a.type}, scope=${a.config.scope})`).join("; ")}`,
      { level: "warn" },
    ),
    l("tengu_remote_tool_targets", {
      event: w("no_bridge_connection"),
      trigger: p(r),
      servers_seen: o.length,
      reason: p(u[0] ?? "none"),
      ingress_base_unset: qd.atStartup === void 0,
    });
}
function Wn(e) {
  if (pe(e)) return "scoped_entry";
  if (!("url" in e.config) || typeof e.config.url !== "string") return "no_url";
  if (!Vf(e.config.url)) return "not_ccr_proxy_url";
  if (!gKe(e.config.url)) return "not_devices_upstream";
  if (!je(e.config.url)) return "routing_shape";
  switch (e.type) {
    case "connected":
      return "none";
    case "disabled":
      return "disabled";
    case "needs-auth":
      return "needs_auth";
    default:
      return "connecting";
  }
}
function Kn(e) {
  return e.find((n) => n.type === "connected" && fe(n));
}
function fe(e) {
  return (
    e.name === cB &&
    !pe(e) &&
    "url" in e.config &&
    typeof e.config.url === "string" &&
    gKe(e.config.url) &&
    je(e.config.url)
  );
}
function pe(e) {
  let { scope: n, pluginSource: r, agentSource: o } = e.config;
  return n === "project" || n === "local" || n === "agent" || r !== void 0 || o !== void 0;
}
function je(e) {
  try {
    let n = new URL(e),
      r = n.searchParams.getAll("toolbox_mcp_server_id"),
      o = /\/v2\/ccr-sessions\/([^/]+)\/mcp$/.exec(n.pathname)?.[1],
      u = r[0];
    return (
      n.searchParams.getAll("mcp_url").length === 1 &&
      (r.length === 0 || (r.length === 1 && (u === cB || (o !== void 0 && u === Gn(o)))))
    );
  } catch {
    return !1;
  }
}
function Gn(e) {
  return Mue(e, cB);
}
function Ue(e, n, { invalid: r, unreadable: o, unreadableMarkers: u, trigger: a }) {
  let c = e.sourceHosts("bridge"),
    { dropped: m } = e.replaceRemoteHosts("bridge", n);
  if (m.length > 0)
    t(
      `[remote-tools] the bridge announced ${m.length} machine(s) under a name this session cannot adopt; not adopted: ${m.join(", ")}`,
      { level: "warn" },
    );
  let f = e.sourceHosts("bridge"),
    _ = re(c) !== re(f);
  if (r !== void 0)
    l("tengu_remote_tool_targets", { event: w("listing_invalid"), reason: p(r), trigger: p(a) });
  let g = _ ? $e(c, f) : void 0;
  if (g !== void 0)
    l("tengu_remote_tool_targets", {
      event: p(g),
      trigger: p(a),
      target_count: f.length,
      served_tool_count: f.reduce((v, R) => v + R.servedTools.size, 0),
      passthrough_tool_count: f.reduce((v, R) => v + (R.passthroughTools?.size ?? 0), 0),
      target_kind: me(f[0]?.description?.kind),
      target_platform: me(Poo(f[0]?.description?.platform)),
      incompatible_count: U(f, (v) => v.protocol.kind === "incompatible"),
      incompatible_interface_count: U(f, Ve),
      protocol_version: f[0]?.protocol.kind === "compatible" ? f[0].protocol.version : void 0,
      interface_agreed_version:
        f[0]?.protocol.kind === "compatible" ? f[0].protocol.interfaceVersion : void 0,
    });
  if (o > 0 || u > 0)
    l("tengu_remote_tool_targets", {
      event: w("unreadable"),
      trigger: p(a),
      unreadable_count: o,
      unreadable_marker_count: u,
    });
}
function Ve(e) {
  return e.protocol.kind === "incompatible" && e.protocol.cause === "interface";
}
function re(e) {
  return e
    .map(
      (n) =>
        `${n.name}\x00${n.status}\x00${n.servedTools.size}\x00${n.passthroughTools?.size ?? 0}`,
    )
    .sort()
    .join(`
`);
}
function $e(e, n) {
  let r = e.some((u) => u.status === "online"),
    o = n.some((u) => u.status === "online");
  if (e.length === 0) return n.length === 0 ? "changed" : "discovered";
  if (r && !o) return "went_offline";
  if (!r && o) return "came_online";
  return "changed";
}
export { BEs, Ahn, dzd, Chn, B_l, Rhn, jEs, j_l, W_l, G_l, WEs, z_l, K_l, lFi, V_l, q_l };
