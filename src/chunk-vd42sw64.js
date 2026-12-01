// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ie } from "/$bunfs/root/chunk-xjthbgqx.js";
import { gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Wn } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { VP } from "/$bunfs/root/chunk-n8pccja5.js";
import { _r, bQ, W6r, WNe, nkt, I3, BN, z6r, Lqo, Hqo } from "/$bunfs/root/chunk-xzkd689e.js";
import { Bmt } from "/$bunfs/root/chunk-jte905bz.js";
import { jHe, IR } from "/$bunfs/root/chunk-h4ftnyhr.js";
import { n9, bw } from "/$bunfs/root/chunk-nmxv13n0.js";
import {
  U_s,
  zmr,
  B_s,
  rdl,
  sdl,
  idl,
  vxi,
  j_s,
  Exi,
  adl,
  OGn,
  Kmr,
  ldl,
  SVt,
  Vmr,
  ddl,
  Axi,
  cdl,
  udl,
  fdl,
  pdl,
  mdl,
  vdl,
  wVt,
} from "/$bunfs/root/chunk-yt714bg6.js";
import { Eet } from "/$bunfs/root/chunk-akjkq27b.js";
import { jF } from "/$bunfs/root/chunk-80fdvzwc.js";
import { $a } from "/$bunfs/root/chunk-e2wt5w89.js";
import { Of } from "/$bunfs/root/chunk-tnxbyfgh.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var S = 3000,
  R = 2000;
async function odl(e, o, n, s) {
  if (SPt(e))
    return We() && n.toolState.get(jF).machineFor(e) === void 0
      ? { kind: "local", input: o }
      : y(e, o, n, s);
  let i = n.toolState.get(jF).machineFor(e);
  if (i !== void 0 && e.isMcp !== !0) return v(e, o, i, n, s);
  if (!VP(e).supported || !IR()) return { kind: "local", input: o };
  let { requested: r, input: a } = I3(o),
    f = a.task_id ?? a.shell_id;
  return r === void 0 ||
    (e.name === $a && typeof f === "string" && n.taskRegistry?.get(f)?.type === "mcp_task")
    ? { kind: "local", input: a }
    : M(e, r, a, n, s);
}
async function v(e, o, n, s, i) {
  if (!(await jHe()))
    return { kind: "error", code: "not_served", message: fdl({ name: n, toolName: e.name }) };
  let r = o[_r];
  if (typeof r === "string" && (r.trim() === "" || nkt(r)))
    return {
      kind: "error",
      code: "unknown_host",
      message: Axi({ toolName: e.name, machines: [n, ...T(s, e.name, n)] }),
    };
  let { requested: a, input: f } = I3(w(o)),
    l = a === void 0 ? H(s, e.name) : [];
  if (l.length > 1)
    return {
      kind: "error",
      code: "unknown_host",
      message: Axi({ toolName: e.name, machines: [n, ...T(s, e.name, n)] }),
    };
  let g = a ?? l[0] ?? n,
    d = await M(e, g, f, s, i);
  if (d.kind !== "error") return d;
  let h = s.toolState.get(n9).resolve(g),
    u = h.kind === "remote" ? h.host.name : WNe(g, n) ? n : g;
  switch (d.code) {
    case "unknown_host":
      return u === n ? { ...d, message: cdl({ name: n, toolName: e.name }) } : d;
    case "not_served":
      return {
        ...d,
        message:
          u === n
            ? pdl({ name: u, toolName: e.name })
            : udl({ name: u, toolName: e.name, servedBy: n }),
      };
    case "incompatible": {
      if (h.kind !== "remote" || h.host.protocol.kind !== "incompatible") return d;
      return {
        ...d,
        message:
          u === n
            ? zmr({ name: u, why: h.host.protocol, runsOnlyThere: e.name })
            : zmr({
                name: u,
                why: h.host.protocol,
                servedInsteadBy: { toolName: e.name, name: n },
              }),
      };
    }
    default:
      return d;
  }
}
function H(e, o) {
  return C(
    e.toolState
      .get(n9)
      .hosts()
      .flatMap((n) =>
        n.kind === "remote" &&
        n.status === "online" &&
        n.protocol.kind !== "incompatible" &&
        n.servedTools.has(o)
          ? [n.name]
          : [],
      ),
  );
}
function T(e, o, n) {
  let s = e.toolState
    .get(n9)
    .hosts()
    .flatMap((i) => (i.kind === "remote" && i.name !== n && i.servedTools.has(o) ? [i] : []));
  return [...new Map(s.map((i) => [i.name, i])).values()].map((i) =>
    i.status === "offline" ? `${i.name} (offline)` : i.name,
  );
}
async function M(e, o, n, s, i) {
  if (s.remoteCall !== void 0)
    return { kind: "error", code: "unknown_host", message: U_s({ requested: o, attached: [] }) };
  if (!(await jHe())) return { kind: "error", code: "gate_off", message: z6r() };
  let r = s.toolState.get(n9);
  await k(i, s.abortController.signal, r);
  let a = r.resolve(o);
  if (
    i.forget !== void 0 &&
    (a.kind === "unknown" ||
      (a.kind === "remote" &&
        a.host.source !== "session" &&
        (a.host.status === "offline" ||
          N(s.toolState, a.host.name) ||
          !a.host.servedTools.has(e.name) ||
          a.host.protocol.kind === "incompatible"))) &&
    !i.listingUnavailable(r) &&
    i.forget()
  )
    await k(i, s.abortController.signal, r), (a = r.resolve(o));
  let f,
    l = a.kind === "unknown" ? W6r(o) : void 0,
    g = o.trim().toLowerCase(),
    d = l === void 0 ? void 0 : bQ(g) ? g : l,
    h = d !== void 0 && bQ(d) ? i.reconnectWaitMs?.(d) : void 0,
    u = d !== void 0 && h !== void 0 ? { machine: d, waitMs: h } : void 0,
    m;
  if (
    a.kind === "unknown" &&
    i.awaitAnnounce !== void 0 &&
    (u !== void 0 || P(i.listingProvisional?.(), r, o))
  ) {
    if (
      (t(
        `[remote-tools] holding ${e.name} for "${BN(o)}" until its machine announces to this worker (bounded by the call's own deadline)`,
      ),
      u !== void 0)
    )
      i.status?.(vdl(u.machine, Math.round(u.waitMs / 1000)), u.waitMs + R);
    let c = Date.now();
    if (
      ((f = await i.awaitAnnounce(
        s.abortController.signal,
        async () => (
          i.forget?.(), await k(i, s.abortController.signal, r), r.resolve(o).kind === "remote"
        ),
        u,
      )),
      u !== void 0)
    ) {
      let p = Date.now() - c;
      m = p > S ? p : void 0;
    }
    if ((t(`[remote-tools] ${e.name} for "${BN(o)}": ${O(f)}`), f.kind !== "aborted"))
      await k(i, s.abortController.signal, r), (a = r.resolve(o));
  }
  switch (a.kind) {
    case "local":
    case "unknown": {
      let c = d === void 0 ? void 0 : s.toolState.get(bw).withdrawnFor(d),
        p = d !== void 0 && c !== void 0 ? { name: d, reason: c } : void 0;
      return i.listingUnavailable(r)
        ? { kind: "error", code: "host_offline", message: B_s() }
        : (E(
            i.listingProvisional?.(),
            r,
            u?.machine ?? o,
            f,
            u !== void 0 || (i.bridgeReached?.() ?? !0),
            u !== void 0,
            p,
            i.canAskForFolder?.() ?? !1,
          ) ??
            (p !== void 0
              ? { kind: "error", code: "host_offline", message: j_s(p.name, p.reason) }
              : {
                  kind: "error",
                  code: "unknown_host",
                  message: U_s({
                    requested: o,
                    attached: r
                      .hosts()
                      .flatMap((b) =>
                        b.kind !== "remote"
                          ? []
                          : [b.status === "offline" ? `${b.name} (offline)` : b.name],
                      ),
                  }),
                }));
    }
    case "remote": {
      let { host: c } = a;
      if (c.status === "offline" && c.source !== "session")
        return { kind: "error", code: "host_offline", message: OGn(c.name) };
      if (c.protocol.kind === "incompatible")
        return {
          kind: "error",
          code: "incompatible",
          message: zmr({ name: c.name, why: c.protocol }),
        };
      if (!c.servedTools.has(e.name))
        return {
          kind: "error",
          code: "not_served",
          message: mdl({
            name: c.name,
            toolName: e.name,
            served: [...c.servedTools],
            offersMcpTools: (c.passthroughTools?.size ?? 0) > 0,
          }),
        };
      return { kind: "remote", host: c, input: n, ...(m !== void 0 && { waitedMs: m }) };
    }
  }
}
function SPt(e) {
  return e.mcpInfo?.serverName === Wn;
}
function _(e, o, n) {
  let s = n.mcpInfo?.toolName;
  if (s === void 0) return;
  if (o === void 0) return e.passthroughHost(s);
  let i = (r) => r.name === o && r.passthroughTools?.has(s) === !0;
  return e.sourceHosts("session").find(i) ?? e.sourceHosts("bridge").find(i);
}
async function y(e, o, n, s) {
  if (n.remoteCall !== void 0) return { kind: "local", input: o };
  let i = n.toolState.get(jF),
    r = i.machineFor(e),
    a = (m) => ({ kind: "error", code: "not_served", message: Vmr({ name: m, toolName: e.name }) });
  if (!(await jHe())) return r === void 0 ? { kind: "local", input: o } : a(r);
  if (r !== void 0 && !i.presentable()) return a(r);
  if (r === void 0 && Of()) return { kind: "local", input: o };
  let f = n.toolState.get(n9);
  await k(s, n.abortController.signal, f);
  let l = _(f, r, e);
  if (
    (l === void 0 ||
      (l.source !== "session" && (l.status === "offline" || l.protocol.kind === "incompatible"))) &&
    Bmt(e.mcpInfo?.toolName ?? "") &&
    s.forget !== void 0 &&
    !s.listingUnavailable(f) &&
    s.forget()
  )
    await k(s, n.abortController.signal, f), (l = _(f, r, e));
  if (l === void 0) {
    if (r !== void 0)
      return { kind: "error", code: "not_served", message: SVt({ name: r, toolName: e.name }) };
    if (s.listingUnavailable(f)) return { kind: "error", code: "host_offline", message: B_s() };
    let m = A(f),
      c = e.mcpInfo?.toolName ?? e.name;
    if (!Bmt(c)) return { kind: "local", input: o };
    if (m === void 0)
      switch (s.machineOffer()) {
        case "offered":
          return { kind: "error", code: "incompatible", message: Exi() };
        case "unread":
          return { kind: "error", code: "host_offline", message: B_s() };
        case "none":
          return { kind: "local", input: o };
      }
    if (m.status === "offline") {
      if (m.source === "session") n.toolState.get(Eet).told(n.toolState.get(bw), n.agentId, m.name);
      return {
        kind: "error",
        code: "host_offline",
        message:
          m.source === "session"
            ? Kmr(
                m.name,
                m.asleep === !0
                  ? "it said it was going to sleep"
                  : "it did not answer a liveness check",
                "machine",
                wVt(m),
                {
                  cause: m.asleep === !0 ? "asleep" : m.busy === !0 ? "busy" : "silent",
                  lastHeardAt: m.lastHeardAt,
                },
              )
            : OGn(m.name),
      };
    }
    return {
      kind: "error",
      code: "not_served",
      message:
        m.rejectedPassthroughTools?.has(c) === !0
          ? ldl({ name: m.name, toolName: e.name })
          : SVt({ name: m.name, toolName: e.name }),
    };
  }
  if (l.source === "session" && !i.presentable()) return a(l.name);
  if (l.status === "offline" && l.source !== "session")
    return { kind: "error", code: "host_offline", message: OGn(l.name) };
  if (l.protocol.kind === "incompatible")
    return {
      kind: "error",
      code: "incompatible",
      message: zmr({ name: l.name, why: l.protocol, runsOnlyThere: e.name }),
    };
  if (l.description?.kind === "desktop_app") return { kind: "remote", host: l, input: hn(o, Hqo) };
  let g = o[_r];
  if (typeof g === "string" && (g.trim() === "" || nkt(g)))
    return {
      kind: "error",
      code: "unknown_host",
      message: ddl({ name: l.name, toolName: e.name }),
    };
  let { requested: d, input: h } = I3(w(o));
  if (d === void 0) return { kind: "remote", host: l, input: h };
  let u = f.resolve(d);
  return u.kind === "remote" && u.host.name === l.name
    ? { kind: "remote", host: l, input: h }
    : { kind: "error", code: "unknown_host", message: U_s({ requested: d, attached: [l.name] }) };
}
function N(e, o) {
  return e
    .get(bw)
    .entries()
    .some((n) => n.name === o && n.status === "offline");
}
function A(e) {
  return e
    .hosts()
    .find((o) => o.kind === "remote" && (o.source === "bridge" || o.source === "session"));
}
function w(e) {
  let o = hn(e, Lqo),
    n = e[_r];
  return typeof n === "string" ? { ...o, [_r]: n } : o;
}
function P(e, o, n) {
  return e === "not_reannounced" && !nkt(n) && !o.hosts().some((s) => s.kind === "remote");
}
function O(e) {
  switch (e.kind) {
    case "announced":
      return "the machine announced";
    case "routable":
      return "the machine became routable over the device bridge";
    case "gave_up":
      return `gave up after ${e.waitedMs} ms`;
    case "gave_up_earlier":
      return `not waiting again (gave up after ${e.waitedMs} ms earlier this worker life)`;
    case "aborted":
      return "the turn was aborted while waiting";
  }
}
function E(e, o, n, s, i, r, a, f) {
  if (nkt(n) || (!r && o.hosts().some((d) => d.kind === "remote"))) return;
  if (r && s?.kind === "announced")
    return {
      kind: "error",
      code: "host_offline",
      message: a === void 0 ? vxi(n) : j_s(a.name, a.reason),
    };
  let g = s?.kind === "gave_up" || s?.kind === "gave_up_earlier" ? "not_reannounced" : e;
  if (a !== void 0 && g !== "connecting")
    return { kind: "error", code: "host_offline", message: j_s(a.name, a.reason) };
  if (g === void 0) return;
  return {
    kind: "error",
    code: g === "set_aside" ? "incompatible" : "host_offline",
    message: D(g, n, s, i, f),
  };
}
function D(e, o, n, s, i) {
  switch (e) {
    case "connecting":
      return rdl(o);
    case "not_connected":
      return adl();
    case "serves_nothing":
      return vxi(o);
    case "set_aside":
      return Exi();
    case "not_reannounced":
      return n?.kind === "gave_up_earlier"
        ? idl(o, n.waitedMs, s, i)
        : sdl(o, n?.kind === "gave_up" ? n.waitedMs : 0, s, i);
  }
}
async function k(e, o, n) {
  await gn(e.refresh(n), o, () => new Ie()).catch((s) => {
    if (!(s instanceof Ie)) throw s;
  });
}
export { odl, SPt };
