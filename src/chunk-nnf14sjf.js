// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, H, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { o, T, M, I, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { _1 } from "/$bunfs/root/chunk-wc38jjpd.js";
import { Ei } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { n1, yW } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { rQr } from "/$bunfs/root/chunk-sbae8g7x.js";
import { dM } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { Mn } from "/$bunfs/root/chunk-1fvrae1a.js";
import { V$ } from "/$bunfs/root/chunk-146dcaqz.js";
import { dh } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Ew } from "/$bunfs/root/chunk-t20x3018.js";
import { Cn } from "/$bunfs/root/chunk-n8pccja5.js";
import { uN, F0 } from "/$bunfs/root/chunk-vtkgx540.js";
import { iGe } from "/$bunfs/root/chunk-xw9sc4q9.js";
import {
  $1,
  gwe,
  B4n,
  Yle,
  j4n,
  W4n,
  G4n,
  wje,
  mMl,
  WMs,
  aPr,
  Ewe,
  Ih,
  p5n,
  HMt,
  NMt,
  m5n,
  h5n,
  N8,
  f0s,
  dWe,
  sLt,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { D_t, L_t, x0e } from "/$bunfs/root/chunk-nmxv13n0.js";
import { R9, YSt, Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { Abe } from "/$bunfs/root/chunk-ya9crvy2.js";
import { hXn } from "/$bunfs/root/chunk-8g3aqg7n.js";
import { R0t, vUo, Qot, x0t, B0e, cql, OGs, Xoa, Joa, Qoa } from "/$bunfs/root/chunk-cgb727be.js";
import { vG } from "/$bunfs/root/chunk-2h5gz4dh.js";
import { Rwr, xwr, Ile, Jyl, bEs, rL } from "/$bunfs/root/chunk-wjwxgqt1.js";
import { Khl, iAo } from "/$bunfs/root/chunk-gqt1znmt.js";
import { RR, nk } from "/$bunfs/root/chunk-806ccjhe.js";
import { gc } from "/$bunfs/root/chunk-w7egdcfq.js";
import { $a } from "/$bunfs/root/chunk-e2wt5w89.js";
import { W3s } from "/$bunfs/root/chunk-xpr6x0vd.js";
import { is } from "/$bunfs/root/chunk-80k2nq3k.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { Yx } from "/$bunfs/root/chunk-hftd0jk1.js";
import { Hs } from "/$bunfs/root/chunk-c2tms4qc.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { isIP as we } from "net";
import { lookup as fe } from "dns/promises";
import { isIP as he } from "net";
import Q from "ws";
class Emt extends Error {
  constructor(e) {
    super(e);
    this.name = "MonitorWsPreconditionError";
  }
}
function avs(e) {
  switch (e.protocol) {
    case "wss:":
    case "https:":
      e.protocol = "wss:";
      break;
    case "ws:":
    case "http:":
      e.protocol = "ws:";
      break;
    default:
      throw new Emt(`unsupported socket base scheme ${e.protocol}`);
  }
  return e.toString();
}
async function ge(e, n) {
  let r = new URL(e),
    l = L_t(r.hostname);
  if (he(l)) {
    if (D_t(l)) throw new Emt(`${l} is in a private, link-local, or cloud-metadata range`);
    return { url: e, tls: n.tls };
  }
  let c;
  try {
    c = await fe(l, { all: !0 });
  } catch (k) {
    let P = b(k);
    if (n.proxy && s.CLAUDE_CODE_PROXY_RESOLVES_HOSTS && (P === "EAI_AGAIN" || P === "ENOTFOUND")) {
      if (_1(l) || l.replace(/\.$/, "").split(".").includes(""))
        throw new Emt(
          `${l} did not resolve here and is not left to the proxy: the name means loopback or cloud metadata, or has an empty label`,
        );
      return (
        t(`[callWs] ${l} did not resolve here (${H(k).message}); left to the proxy`),
        { url: e, tls: n.tls }
      );
    }
    throw new Emt(`could not resolve ${l}: ${H(k).message}`);
  }
  if (c[0] === void 0) throw new Emt(`could not resolve ${l}`);
  for (let { address: k } of c)
    if (D_t(k))
      throw new Emt(
        `${l} resolves to ${k}, which is in a private, link-local, or cloud-metadata range`,
      );
  if (n.proxy) return { url: e, tls: n.tls };
  if (r.protocol === "wss:") return { url: e, tls: n.tls };
  let h = c.find((k) => k.family === 4) ?? c[0],
    x = r.host;
  return (
    (r.hostname = h.family === 6 ? `[${h.address}]` : h.address),
    { url: r.toString(), headers: { Host: x }, tls: n.tls }
  );
}
var ye = 30000,
  wSr = "handshake_timeout";
function be(e, n) {
  let r = Number.isInteger(e) && e >= 100 && e <= 599 ? e : 0;
  return `${n ? "cf_mitigated" : "upgrade_rejected"}_${r}`;
}
function Tmt(e) {
  let n = /^(cf_mitigated|upgrade_rejected)_(\d{1,3})$/.exec(e ?? "");
  if (n === null) return null;
  return { status: Number(n[2]), cfMitigated: n[1] === "cf_mitigated" };
}
var Z = 1048576;
function Se(e) {
  if (Array.isArray(e)) return e.reduce((n, r) => n + r.length, 0);
  if (e instanceof ArrayBuffer) return e.byteLength;
  return e.length;
}
function k2n(e) {
  return {
    taskRegistry: e.taskRegistry,
    toolUseId: e.toolUseId,
    agentId: e.agentId,
    storageV5: e.storageV5,
    credentials: e.credentials,
    hookCaller: e.hookCaller,
    hookServesModel: e.hookServesModel,
  };
}
function ke(e) {
  return (n) => {
    if (e.readyState === Q.OPEN)
      try {
        e.send(n);
      } catch {}
  };
}
async function sAo(e, n) {
  let r = k2n(n),
    { description: l, timeout_ms: c, persistent: h } = e,
    { url: x, protocols: k } = e.ws;
  rQr(x);
  let { toolUseId: P, taskRegistry: y } = r,
    S = x0e(r),
    m = e.reuseTaskId ?? RR("monitor_ws");
  xwr(m, r, y);
  let L = Rwr({
      description: l,
      agentId: S,
      taskRef: { id: m },
      arm: e.quietLifecycle ? void 0 : "ws",
      killTask: () => {
        if (!bEs(m, g)) return !1;
        return (rL(m, y, { quiet: !0 }), !0);
      },
    }),
    B = yW(x),
    N = await ge(x, { proxy: B, tls: n1(x) }),
    z = Hs(e.headers ?? {}, (p, d) => d.toLowerCase() === "host"),
    g = new Q(N.url, k, { proxy: B, headers: { ...z, ...N.headers }, tls: N.tls }),
    j = Date.now(),
    D,
    R = () => bEs(m, g),
    W = Date.now();
  g.on("open", () => {
    let p = y.all()[m];
    if (p && p.status === "running" && R())
      try {
        e.onLifecycle?.("open", void 0, Date.now() - j);
      } catch {}
    let d = e.keepalive;
    if (d && p && p.status === "running" && R()) {
      for (let _ of d.openFrames)
        try {
          g.send(_);
        } catch {}
      W = Date.now();
      let C = { lastAt: W };
      (D = setInterval(
        (_, E, v, de, V, X) => {
          let q = Date.now();
          if (v !== void 0 && q - W > v) {
            try {
              _.terminate();
            } catch {}
            return;
          }
          let G = V;
          try {
            G = de?.() ?? V;
          } catch {}
          if (!(v !== void 0 && q - W > v - V * 2) && q - X.lastAt < G - V / 2) return;
          X.lastAt = q;
          for (let pe of typeof E === "function" ? E() : E)
            try {
              _.send(pe);
            } catch {}
        },
        d.intervalMs,
        g,
        typeof d.frame === "string" ? [d.frame] : d.frame,
        d.deadlineMs,
        d.sendEveryMs,
        d.intervalMs,
        C,
      )),
        D.unref?.();
    }
    if (e.onSender && p && p.status === "running" && R())
      try {
        e.onSender(ke(g));
      } catch {}
  }),
    g.on("ping", () => {
      W = Date.now();
    }),
    g.on("message", (p, d) => {
      W = Date.now();
      let C = y.all()[m];
      if (!C || C.status !== "running" || !R()) return;
      let _ = Se(p);
      if (_ > Z) {
        Ile(l, `[Dropped ${_}-byte frame (exceeds ${Z}); closing]`, m, {
          isHousekeeping: !0,
          agentId: S,
          turnAttribution: "none",
          rowSource: "harness",
        }),
          rL(m, y, { quiet: !0 });
        return;
      }
      if (d) {
        if (typeof e.transform === "function") return;
        L.onData(`[binary frame, ${_} bytes]
`);
        return;
      }
      let E = p.toString("utf8");
      if (typeof e.transform === "function") {
        let v;
        try {
          v = e.transform(E);
        } catch {
          v = null;
        }
        if (v === null) return;
        E = v;
      }
      L.onData(
        E +
          `
`,
      );
    });
  let F;
  g.on("unexpected-response", (p, d) => {
    let C = d?.statusCode ?? 0;
    if (C === 101) return;
    let _ = d?.headers ?? {},
      E = _["cf-mitigated"] !== void 0;
    (F = be(C, E)),
      t(
        `[callWs] upgrade rejected: status=${C} cf-mitigated=${String(_["cf-mitigated"])} cf-ray=${String(_["cf-ray"])}`,
      ),
      d?.resume?.();
    let v = y.all()[m];
    if (!e.quietLifecycle && v?.status === "running" && R())
      Ile(l, `[WebSocket upgrade rejected: HTTP ${C}]`, m, {
        isHousekeeping: !0,
        agentId: S,
        turnAttribution: "none",
        rowSource: "harness",
      });
    try {
      g.terminate();
    } catch {}
  }),
    g.on("error", (p) => {
      clearInterval(D);
      try {
        e.onSenderClosed?.();
      } catch {}
      let d = y.all()[m];
      if (!d || d.status !== "running" || !R()) return;
      if ((t(`[callWs] socket error: ${p.message}`), !e.quietLifecycle && F === void 0))
        Ile(l, `[WebSocket error: ${p.message}]`, m, {
          isHousekeeping: !0,
          agentId: S,
          turnAttribution: "none",
        });
    }),
    g.on("close", (p, d) => {
      clearInterval(D), L.flushAndClose();
      try {
        e.onSenderClosed?.();
      } catch {}
      let C = y.all()[m];
      if (!C || C.status !== "running" || !R()) return;
      try {
        e.onLifecycle?.("close", F ?? String(p), Date.now() - j);
      } catch {}
      if (!e.quietLifecycle) {
        let _ = d.length ? ` ${d.toString("utf8")}` : "";
        Ile(l, `[WebSocket closed: ${p}${_}]`, m, {
          isHousekeeping: !0,
          agentId: S,
          turnAttribution: "none",
          rowSource: d.length ? void 0 : "harness",
        });
      }
      rL(m, y, { quiet: !0, connectionLost: !0 });
    });
  let ue = h
      ? void 0
      : setTimeout(
          (p, d, C, _, E, v) => {
            if (p.isClosed()) return;
            if (!v.quiet) {
              if ((p.flush(), p.isClosed())) return;
              Ile(d, OGs(v.timeoutMs, p.eventCount(), v.bounded), C, {
                isHousekeeping: !0,
                agentId: _,
              });
            }
            rL(C, E, { quiet: !0 });
          },
          c,
          L,
          l,
          m,
          S,
          y,
          { timeoutMs: c, bounded: e.bounded === !0, quiet: e.quietLifecycle },
        ),
    me = {
      ...nk(m, "monitor_ws", l, P),
      type: "monitor_ws",
      status: "running",
      url: x,
      timeoutId: ue,
      agentId: S,
      ...(e.ambient && { ambient: !0 }),
      ...(e.autoReactArmed && { autoReactArmed: !0 }),
      ...(e.autoReactSlug && { autoReactSlug: e.autoReactSlug }),
      ...(e.frameLive && { frameLive: { ...e.frameLive, armedAt: Date.now() } }),
    };
  if ((y.register(me), Jyl(m, g), uN(S, `monitor:${m}`, y), e.ambient)) {
    let p = setTimeout(
      (d, C, _, E, v) => {
        if (d.readyState === 0 && bEs(C, d)) {
          try {
            E.onLifecycle?.("close", wSr, Date.now() - v);
          } catch {}
          rL(C, _, { quiet: !0, connectionLost: !0 });
        }
      },
      e.handshakeDeadlineMs ?? ye,
      g,
      m,
      y,
      e,
      j,
    );
    p.unref?.(), g.once("open", () => clearTimeout(p)), g.once("close", () => clearTimeout(p));
  }
  return { data: { taskId: m, timeoutMs: h ? 0 : c, persistent: h } };
}
var ee = "Shell command or script. Each stdout line is an event; exit ends the watch.",
  Ce = "command contains control characters that would be hidden in the approval dialog",
  te = () => o().refine(dM, Ce),
  Te = () =>
    u({
      url: o()
        .refine(dM, "url contains control characters that would be hidden in the approval dialog")
        .refine((e) => {
          try {
            let n = new URL(e);
            return (
              (n.protocol === "ws:" || n.protocol === "wss:") &&
              !n.username &&
              !n.password &&
              !/[\t\n\r]/.test(e) &&
              /^[\x00-\x7F]*$/.test(e)
            );
          } catch {
            return !1;
          }
        }, "url must be a valid ASCII ws:// or wss:// URL with no userinfo or whitespace"),
      protocols: I(o().regex(/^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/, "protocol must be an RFC 6455 token"))
        .refine((e) => new Set(e).size === e.length, "protocols must be unique")
        .optional(),
    }).describe(
      "WebSocket to open. Each text frame is an event; binary frames are reported as a placeholder line. Socket close ends the watch. Cannot be combined with command.",
    ),
  oe = "Short human-readable description of what you are monitoring (shown in notifications).";
function _e() {
  return {
    description: o().describe(oe),
    timeout_ms: T()
      .min(1000)
      .optional()
      .default(R0t)
      .describe(
        `Kill the monitor after this deadline. Default ${R0t}ms, max ${vUo}ms. Ignored when persistent is true.`,
      ),
    persistent: M()
      .optional()
      .default(!1)
      .describe(
        Ew()
          ? `Run with no timeout until ${$a}. In this session a monitor is likely stopped a few minutes after your reply, so persistent does not keep a watch running past your reply.`
          : "Run for the lifetime of the session (no timeout). Use for session-length watches like PR monitoring or log tails. Stop with TaskStop.",
      ),
  };
}
function ne() {
  let e = Qot();
  return {
    description: o().describe(oe),
    timeout_ms: T()
      .min(1000)
      .max(vUo, `timeout_ms must be \u2264 ${vUo}`)
      .optional()
      .default(R0t)
      .describe(
        `Kill the monitor after this deadline. Default ${R0t}ms. Deadlines above ${e}ms are capped to ${e}ms. You are notified at expiry and can re-arm.`,
      ),
  };
}
var ve = { message: `timeout_ms must be \u2264 ${vUo}`, path: ["timeout_ms"] };
function Ie(e) {
  return e.persistent || e.timeout_ms <= vUo;
}
function re(...e) {
  return U(e, Boolean) === 1;
}
function xe() {
  return gwe() ? B4n() : {};
}
var se = "allowed_domains applies only to a command monitor";
function ie(e) {
  return e.command !== void 0 || Yle(e) === void 0;
}
function Re(e) {
  let n = j4n(e);
  return n === void 0 ? (e.command ?? "") : { command: e.command ?? "", ...n };
}
var ae = "exactly one of command or ws";
function le() {
  return { command: te().optional().describe(ee), ...xe(), ws: Te().optional() };
}
var De = f(() =>
    Ne({ ..._e(), ...le() })
      .refine((e) => re(e.command, e.ws), ae)
      .refine(ie, se)
      .refine(Ie, ve),
  ),
  Oe = f(() =>
    u({ ...ne(), ...le() })
      .refine((e) => re(e.command, e.ws), ae)
      .refine(ie, se),
  );
function Ae() {
  return B0e() ? Oe() : De();
}
var Pe = f(() => {
  let e = ne(),
    n = Qot();
  return u({
    ...e,
    timeout_ms: e.timeout_ms.describe(
      `Kill the monitor after this deadline. Default ${R0t}ms. Deadlines above ${n}ms are capped to ${n}ms.${x0t() ? " It may also stop soon after your reply." : ""}`,
    ),
    command: te().describe(ee),
  });
});
function Le() {
  if (!K()) return;
  let e = vG(Pe());
  return $e(e) ? e : void 0;
}
function $e(e) {
  return e.type === "object";
}
var We = f(() =>
  u({
    taskId: o().describe("ID of the background monitor task."),
    timeoutMs: T().describe("Timeout deadline in milliseconds (0 when persistent)."),
    persistent: M().optional().describe("No timeout \u2014 runs until TaskStop or session end."),
    keptInSandboxByCheck: M()
      .optional()
      .describe(
        "True when the command ran in the sandbox only because its permission check relied on the sandbox; the settings would otherwise have exempted it.",
      ),
  }),
);
function Be(e) {
  let n = x0e(e);
  if (n !== void 0 && $1(n))
    throw Error(
      "This agent has been stopped and its stop is still completing; it cannot start monitors.",
    );
}
async function He(e, n, r) {
  using l = p5n(
    { ...r, toolState: n.toolState },
    e,
    is,
    () => Ih({ command: e.command }),
    () => Me.isSandboxingEnabled(),
  );
  let c = hXn(Y(n), is);
  if (c?.verdict.behavior === "deny") return c.verdict;
  let h = await aPr(
    { ...e, command: e.command },
    {
      ...n,
      permissionLayers: [...(n.permissionLayers ?? []), { kind: "sandbox_auto_allow_suspended" }],
    },
  );
  if (c === null || h.behavior === "deny") return h;
  if (h.behavior === "ask") {
    let { suggestions: x, ...k } = h;
    return { ...k, matchedAskRule: c.rule };
  }
  return c.verdict;
}
function Ue(e, n) {
  let r = hXn(Y(n), is);
  if (r === null) return e;
  return r.verdict.behavior === "deny" ? r.verdict : { ...e, matchedAskRule: r.rule };
}
async function ze(e) {
  if (e.command === void 0) return { result: !0 };
  let n = Ih({ command: e.command }),
    r = Ewe(n, e.command, !1, "bash");
  if (r !== null)
    return (
      a("sandbox_exec", "sandbox_policy_refusal", { tool: w("monitor") }),
      { result: !1, message: r, errorCode: 14 }
    );
  return W4n(e, n) ?? { result: !0 };
}
function je(e, n, r, l) {
  return Rwr({
    description: e,
    agentId: n,
    taskRef: r,
    arm: "bash",
    killTask: () => {
      if (!r.id) return !1;
      return (N8(r.id, l), !0);
    },
  });
}
function Fe({
  delivery: e,
  description: n,
  handle: r,
  agentId: l,
  taskRegistry: c,
  shellCommand: h,
  timeout_ms: x,
  persistent: k,
  bounded: P,
}) {
  let y = k
    ? void 0
    : setTimeout(
        (S, m, O, L, B, N, z) => {
          if (S.isClosed()) return;
          if ((S.flush(), S.isClosed())) return;
          let g = N.totalBytes > N.pipedStdoutBytes ? N.path : void 0;
          Ile(m, OGs(z.timeoutMs, S.eventCount(), z.bounded, g), O, {
            isHousekeeping: !0,
            agentId: L,
            exactPath: g,
          }),
            N8(O, B);
        },
        x,
        e,
        n,
        r.taskId,
        l,
        c,
        h.taskOutput,
        { timeoutMs: x, bounded: P },
      );
  h.result.then(async () => {
    if (y) clearTimeout(y);
    try {
      await e.reportExit(r);
    } catch (S) {
      i(S);
    } finally {
      F0(l, `monitor:${r.taskId}`, c);
    }
  });
}
async function Ve(e, n, r, l, { parentMessage: c, permissionPhase: h }) {
  let { description: x, timeout_ms: k, persistent: P } = n,
    { abortController: y, toolUseId: S, taskRegistry: m } = l,
    O = x0e(l),
    L = HMt(h, { command: e }),
    B = Ih({ command: e }, { disableUnsandboxedCommands: L }),
    N = Ewe(B, e, !1, "bash");
  if (N !== null)
    throw (a("sandbox_exec", "sandbox_policy_refusal", { tool: w("monitor") }), new R9(N));
  if (L && !B)
    throw (a("sandbox_exec", "sandbox_gone_since_check", { tool: w("monitor") }), new R9(NMt));
  let z = m5n(L, "monitor", () => Ih({ command: e })),
    g = {},
    j = je(x, O, g, m),
    D = await dWe(e, y.signal, "bash", {
      session: l.session,
      owningAgentId: O,
      preventCwdChanges: !0,
      shouldUseSandbox: B,
      sandboxAttributionId: S,
      sandboxNetworkLists: G4n(S, e),
      attributionMessageId: c?.message.id,
      onStdout: j.onData,
      agentWorktree: l.agentWorktree,
      isolationRoot: Abe(l),
      sessionEnvVars: l.sessionEnvVars,
      storageV5: l.storageV5,
    });
  if (D.status === "completed") {
    let W = await D.result;
    if (W.preSpawnError) {
      let F = new A(W.preSpawnError, "Monitor: pre-spawn error (cwd/argv redacted)");
      throw W.preSpawnErrorCode === "e2big" ? V$(F, { kind: "spawn_arg_limit" }) : F;
    }
  }
  if (D.status === "killed") {
    if ((await D.result, D.cleanup(), O !== void 0 && $1(O)))
      throw Error(
        "This agent has been stopped and its stop is still completing; it cannot start monitors.",
      );
    throw Error("This call was interrupted before the monitor started; nothing is running.");
  }
  let R = await sLt(
    { command: e, description: x, shellCommand: D, toolUseId: S, agentId: O, kind: "monitor" },
    { abortController: y, taskRegistry: m },
  );
  return (
    (g.id = R.taskId),
    xwr(R.taskId, l, m),
    uN(O, `monitor:${R.taskId}`, m),
    Fe({
      delivery: j,
      description: x,
      handle: R,
      agentId: O,
      taskRegistry: m,
      shellCommand: D,
      timeout_ms: k,
      persistent: P,
      bounded: r,
    }),
    {
      data: {
        taskId: R.taskId,
        timeoutMs: P ? 0 : k,
        persistent: P,
        ...(z && { keptInSandboxByCheck: z }),
      },
    }
  );
}
function v2n(e) {
  let n = dh("allow_web_fetch", "Arbitrary-URL egress", "is");
  if (n !== null) return { kind: "compliance", host: "", detail: n };
  let r = new URL(e),
    l = L_t(r.hostname);
  if (we(l) && D_t(l))
    return {
      kind: "ssrf",
      host: l,
      detail: "the address is in a private, link-local, or cloud-metadata range",
    };
  let c = r.port !== "" ? Number(r.port) : r.protocol === "wss:" ? 443 : 80,
    h = YSt(l, c);
  if (!h.allowed) return { kind: "sandbox-policy", host: l, detail: h.reason };
  return null;
}
function qe(e, n) {
  let r = v2n(e.url);
  if (r !== null)
    return {
      behavior: "deny",
      message: ce(r),
      decisionReason: {
        type: "other",
        reason:
          r.kind === "compliance"
            ? "organization policy disables model-chosen URL egress"
            : r.kind === "ssrf"
              ? "SSRF-blocked address range"
              : r.detail,
      },
    };
  let l =
    e.protocols !== void 0 && e.protocols.length > 0 ? ` (subprotocols: ${iAo(e.protocols)})` : "";
  return Ue(
    { behavior: "ask", message: `Monitor will open a WebSocket to ${e.url}${l}`, suggestions: [] },
    n,
  );
}
function ce(e) {
  return e.kind === "compliance"
    ? `Monitor cannot open a WebSocket. ${e.detail}`
    : `Monitor cannot open a WebSocket to ${e.host}: ${e.detail}.`;
}
async function Ke(e, n) {
  let r = v2n(e.ws.url);
  if (r !== null) throw new Emt(ce(r));
  return (iGe(), sAo(e, k2n(n)));
}
function J(e, n) {
  return {
    get session() {
      return e.session;
    },
    get hookCaller() {
      return e.hookCaller;
    },
    get hookServesModel() {
      return e.hookServesModel;
    },
    get hookOrigin() {
      return e.hookOrigin;
    },
    get storageV5() {
      return e.storageV5;
    },
    get credentials() {
      return e.credentials;
    },
    get agentId() {
      return e.agentId;
    },
    get agentWorktree() {
      return e.agentWorktree;
    },
    get taskRegistry() {
      return e.taskRegistry;
    },
    get sessionEnvVars() {
      return e.sessionEnvVars;
    },
    get shellPermission() {
      return {
        ...e.shellPermission,
        abortController: { signal: n.signal },
        toolUseId: n.toolUseId,
      };
    },
    get mcpState() {
      return e.mcpState;
    },
    get getMcp() {
      return e.mcpState;
    },
    get messages() {
      return e.messages;
    },
    get toolUseId() {
      return n.toolUseId;
    },
    get abortController() {
      return { signal: n.signal };
    },
  };
}
var Je = {
    name: is,
    registryToolId: "7f34ad1c-1fde-5aff-ae62-687a9ba1bf3e",
    enablesCodeExecution: !0,
    maxResultSizeChars: 1e4,
    whenToUse: `When you are about to check a log, process or job again and again to catch each new event, use it and not repeated ${Ee} calls or sleeps.`,
    shouldDefer: !0,
    userFacingName() {
      return "Monitor";
    },
    getToolUseSummary(e) {
      if (!e?.description) return null;
      return Ei(e.description, Yx);
    },
    getActivityDescription(e) {
      return e?.description ? `Monitoring: ${e.description}` : "Monitoring";
    },
    isEnabled() {
      return gc();
    },
    async preparePermissionMatcher(e) {
      let n = W3s(e);
      return n === void 0 ? () => !1 : f0s(n);
    },
    isConcurrencySafe() {
      return !0;
    },
    renderToolUseMessage(e) {
      if (!e.description) return null;
      return e.description;
    },
    mapToolResultToToolResultBlockParam(e, n) {
      let r = Mn(e.timeoutMs, { hideTrailingZeros: !0 }),
        l = x0t()
          ? `expires in ${r} unless the command exits first, and may stop soon after your reply`
          : e.persistent
            ? "persistent \u2014 runs until TaskStop or session end"
            : B0e()
              ? `expires in ${r} unless the source ends first; you get one notice at expiry \u2014 re-arm if you still need the watch`
              : `timeout ${e.timeoutMs}ms`,
        c =
          !K() && Ew()
            ? `${l}; in this session it is also likely stopped a few minutes after your reply`
            : l;
      return {
        tool_use_id: n,
        type: "tool_result",
        content: `Monitor started (task ${e.taskId}, ${c}). You will be notified on each event. Keep working \u2014 do not poll or sleep. ${x0t() ? "An event that arrives after your reply is not the user's reply." : "Events may arrive while you are waiting for the user \u2014 an event is not their reply."}${e.keptInSandboxByCheck === !0 ? ` ${h5n}` : ""}`,
      };
    },
  },
  Ye = Cn({
    ...Je,
    backgrounding: "never",
    searchHint:
      "watch, monitor, or keep an eye on a process/log/command or WebSocket \u2014 stream each stdout line as a live notification",
    async description(e, n) {
      return Joa(wje(n?.tools ?? [])) + (K() ? "" : Qoa) + Xoa();
    },
    async prompt(e) {
      return Joa(wje(e?.tools ?? [])) + (K() ? "" : Qoa) + Xoa();
    },
    get inputSchema() {
      return Ae();
    },
    get outputSchema() {
      return We();
    },
    get inputJSONSchema() {
      return Le();
    },
    toAutoClassifierInput(e) {
      return e.ws ? `websocket ${e.ws.url}${Khl(e.ws)}` : Re(e);
    },
    sandboxNetworkLists(e) {
      return Yle(e);
    },
    create(e) {
      return {
        permissionCheckFailureDecision(n, r) {
          let l = J(e, r);
          return WMs(is, l.shellPermission);
        },
        validateInput: ze,
        async checkPermissions(n, r) {
          let l = J(e, r);
          if (n.ws) {
            let c = mMl("Monitor websocket", l.shellPermission);
            if (c !== void 0) return c;
            return qe(n.ws, l.shellPermission);
          }
          return He(n, l.shellPermission, r);
        },
        async call(n, r) {
          let l = J(e, r);
          Be(l);
          let c = B0e(),
            h = cql(n, c);
          if (n.ws) return Ke({ ...n, ...h, bounded: c, ws: n.ws }, l);
          return Ve(n.command, { ...n, ...h }, c, l, r);
        },
      };
    },
  }),
  qGd = Ye;
export { Emt, avs, wSr, Tmt, k2n, sAo, v2n, qGd };
