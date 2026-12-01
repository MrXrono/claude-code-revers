// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, ce, x, j, I, Te, u, Ne, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { ol } from "/$bunfs/root/chunk-amve48s7.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ci } from "/$bunfs/root/chunk-j1694q4f.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { dM } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Xat } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ORn, U_ } from "/$bunfs/root/chunk-xej8keg9.js";
import { Are, HMt, NMt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { bUn } from "/$bunfs/root/chunk-4xkga8sc.js";
import { r_i } from "/$bunfs/root/chunk-keckssv2.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { rU, gTt, Oz, sU } from "/$bunfs/root/chunk-3z8bwdme.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { readdir as Mt, readFile as mt } from "fs/promises";
var yls = "RunMonitorCommand",
  yt = "refuse_under_other_rules",
  ct = "monitor_input",
  Rt =
    "this environment read no permission settings when it started, so it can't tell which rules apply and runs no monitor. Retrying won't help.",
  Et =
    "this environment was started with a permission rule that can't be fully applied to a monitor, so it runs none, whatever the command. Retrying won't help.",
  xt = 600000,
  Tt = 4,
  kt = 1e5,
  vt = 64,
  Ot = 1024,
  lt = 33554432,
  At = 250,
  It = 500,
  Nt = 1500,
  Pt = 5,
  Lt = f(() =>
    Ne({
      command: o().min(1).max(kt).refine(dM, "command contains control characters"),
      timeout_ms: T().int().min(1000),
      deny_rules: I(o().max(Ot)).max(vt).default([]),
      [ct]: Te(o(), ce()).optional(),
      [yt]: x(!0),
    }),
  ),
  se = f(() =>
    Ne({
      monitor_event: pt([
        Ne({ started: x(!0) }),
        Ne({ lines: o(), suppressed: T().int().positive().optional() }),
      ]),
    }),
  ),
  ae = f(() =>
    u({
      ended: j(["exited", "deadline", "too_much_output", "call_ended"]),
      exitCode: T(),
      finalLines: o().optional(),
      suppressed: T().int().positive().optional(),
      outputPath: o().optional(),
    }),
  );
function zt({ tryConsume: _, killAfterMs: h, quietGapMs: t, now: e, send: n, onFlood: a }) {
  let r = 0,
    c = [],
    R = (S) =>
      [S, ...c.filter((d) => !S.includes(d))].join(`
`),
    C,
    g = 0,
    M = !1;
  return {
    take: (S) => {
      if (M) return;
      if (_()) {
        if ((n({ lines: R(S), ...(r > 0 && { suppressed: r }) }), (r = 0), (c = []), e() - g > t))
          C = void 0;
        return;
      }
      if (
        ((r += 1),
        (c = ol(
          [...c, S].join(`
`),
        )),
        (g = e()),
        (C ??= g),
        g - C > h)
      )
        (M = !0), a();
    },
    unreported: () => r,
    withDroppedMarkers: R,
  };
}
var Ut = new W(() => ({ running: 0 }));
async function Dt(_) {
  let h = await Mt("/proc").catch(() => []),
    t = new Map(),
    e = 0;
  return (
    await Promise.all(
      h
        .filter((n) => /^\d+$/.test(n))
        .map(async (n) => {
          let a = await mt(`/proc/${n}/stat`, "utf8").catch(() => ""),
            r = rU(a);
          if (gTt(a) === _ && r !== void 0) t.set(Number(n), r), (e += sU(Oz(a)) ? 0 : 1);
        }),
    ),
    { pinned: t, alive: e }
  );
}
async function Ht(_) {
  let h = _.pid;
  if (h <= 1) return;
  let t = async (n) => {
      if (E() !== "linux" && E() !== "wsl")
        try {
          return process.kill(-h, n);
        } catch {
          return !1;
        }
      let { pinned: a, alive: r } = await Dt(h),
        c = a.get(h);
      if (c !== void 0 && c !== _.startToken) return !1;
      if (n !== 0) await Xat(a, n);
      return r > 0;
    },
    e = await t("SIGTERM");
  for (let n = Date.now() + Nt; e && Date.now() < n; ) await G(50), (e = await t(0));
  for (let n = 0; e && n < Pt; n++) e = await t("SIGKILL");
}
async function ihi(_, h, t) {
  let { command: e, timeout_ms: n, deny_rules: a, [ct]: r } = Lt().parse(_),
    c = bUn(t.meta);
  if (r !== void 0 && !c)
    throw Error(
      "RunMonitorCommand was not run: its monitor_input goes with a ToolHost permission request that this server decides, and it brought none, or this server decides none. Retrying won't help.",
    );
  if (c && (r === void 0 || a.length > 0))
    throw Error(
      "RunMonitorCommand was not run: a ToolHost permission request goes with the monitor_input it judged, and with no rules of its own. Retrying won't help.",
    );
  let R = t.reportProgress;
  if (R === void 0)
    throw Error(
      "RunMonitorCommand was not run: the call sent no progress token, so the command's output would have nowhere to go. Call again with _meta.progressToken set.",
    );
  let C = t.launchPermissionContext;
  if (C === void 0)
    throw new A(
      `RunMonitorCommand was not run: ${Rt}`,
      "RunMonitorCommand: read no launch settings",
    );
  let g = Are().filter((m) => r_i([m]).length === 0);
  if (
    r === void 0 &&
    [C.alwaysDenyRules, C.alwaysAskRules]
      .flatMap((m) => Object.values(m).flatMap((p) => p ?? []))
      .some((m) => !a.includes(m) && !g.includes(m))
  )
    throw new A(
      `RunMonitorCommand was not run: ${Et}`,
      "RunMonitorCommand: holds a rule that the call did not bring",
    );
  let M = ci(t.session).cwd,
    D = !1,
    S = t.session.subscribe(() => {
      D ||= ci(t.session).cwd !== M;
    }),
    d,
    H,
    J;
  try {
    if (r === void 0) d = await t.checkAsServedTool(Ee, { command: e }, a);
    else {
      let { checkMonitorRun: m } = await import("/$bunfs/root/chunk-48n40ekr.js"),
        p = await m({
          name: yls,
          meta: t.meta,
          input: r,
          command: e,
          toolUseContext: t.toolUseContext(),
          launchPermissionContext: C,
        });
      if (((d = p), "claim" in p)) H = p;
    }
    J = "toolUseContext" in d ? ci(d.toolUseContext.session).cwd : M;
  } finally {
    S();
  }
  if ("rejection" in d && r !== void 0)
    throw new A(d.rejection, "RunMonitorCommand: refused by the ToolHost check");
  if ("rejection" in d)
    throw new A(d.rejection, "RunMonitorCommand: refused by the served Bash check");
  let { session: Z, abortController: F } = d.toolUseContext;
  if (D || ci(t.session).cwd !== M)
    throw Error(
      "RunMonitorCommand was not run: another call changed the working directory while this one was being checked. Send it again to have it checked where it would now start.",
    );
  let B = Ut.of(Z.host);
  if (B.running >= Tt)
    throw Error(
      "RunMonitorCommand was not run: this environment already runs as many monitors as it allows at once. Stop one first.",
    );
  let Q = H?.claim();
  if (Q === "barred")
    throw Error(
      "RunMonitorCommand was not run: this session was already told that this call had not started, so it can no longer run. Send a new call.",
    );
  if (Q === "started_before")
    throw Error(
      "RunMonitorCommand was not run again: this very call was already started here once. Check what it did before you send a new call.",
    );
  let l = new AbortController();
  (B.running += 1),
    l.signal.addEventListener(
      "abort",
      () => {
        B.running -= 1;
      },
      { once: !0 },
    );
  let tt = () => F.signal.aborted || t.callerGone?.aborted === !0,
    v = () => l.abort();
  F.signal.addEventListener("abort", v, { once: !0 }),
    t.callerGone?.addEventListener("abort", v, { once: !0 });
  let K = (m) => ({
      summary: "stopped with its call",
      output: { ended: "call_ended", exitCode: m },
    }),
    q,
    X;
  try {
    if (tt()) return K(-1);
    let [{ exec: m }, p, { logFeatureSad: et }, O, b] = await Promise.all([
        import("/$bunfs/root/chunk-efws96zk.js"),
        import("/$bunfs/root/chunk-r6t0tya9.js"),
        import("/$bunfs/root/chunk-hc4xe4bz.js"),
        import("/$bunfs/root/chunk-bx9kjswr.js"),
        import("/$bunfs/root/chunk-yf44kr4p.js"),
      ]),
      k = "exited",
      N,
      P = (i) => {
        if (!l.signal.aborted) (k = i), (N = i === "deadline" ? Y.drain() : void 0), l.abort();
      },
      nt = (i) => {
        R(y({ monitor_event: i })).catch(() => {});
      },
      ot = !1,
      rt = () => {
        if (!ot) (ot = !0), nt({ started: !0 });
      },
      ft = (i) => {
        rt(), nt(i);
      },
      ht = b.createTokenBucket(b.BUCKET_CAPACITY, b.TOKEN_REFILL_MS),
      L = zt({
        tryConsume: () => ht.tryConsume(),
        killAfterMs: O.SUSTAINED_SUPPRESSION_KILL_MS,
        quietGapMs: b.TOKEN_REFILL_MS * 3,
        now: Date.now,
        send: ft,
        onFlood: () => P("too_much_output"),
      }),
      Y = O.createStreamLineBatcher((i) => {
        if (!l.signal.aborted) L.take(i);
      }),
      it = Math.min(n, xt),
      st = 0,
      { storageV5: wt, sessionEnvVars: _t, toolUseId: Ct, permissionPhase: bt } = d.toolUseContext,
      at = HMt(bt, { command: e }),
      V = p.shouldUseSandbox({ command: e }, { disableUnsandboxedCommands: at }),
      dt = p.sandboxPolicyRefusal(V, e, !1, "bash");
    if (dt !== null)
      throw (
        et("sandbox_exec", "sandbox_policy_refusal", { tool: w("monitor") }),
        new A(dt, "RunMonitorCommand: refused by the sandbox policy")
      );
    if (at && !V)
      throw (
        et("sandbox_exec", "sandbox_gone_since_check", { tool: w("monitor") }),
        new A(NMt, "RunMonitorCommand: the sandbox that the check counted on is gone")
      );
    let s = await m(e, l.signal, "bash", {
        session: Z,
        cwd: J,
        storageV5: wt,
        sessionEnvVars: _t,
        sandboxAttributionId: Ct,
        preventCwdChanges: !0,
        shouldUseSandbox: V,
        timeout: it + 60000,
        onStdout: (i) => {
          if (l.signal.aborted) return;
          if (((st += i.length), st > lt)) {
            P("too_much_output");
            return;
          }
          Y.onData(i);
        },
      }),
      ut =
        s.pid === void 0
          ? void 0
          : { pid: s.pid, startToken: rU(await mt(`/proc/${s.pid}/stat`, "utf8").catch(() => "")) },
      z;
    try {
      let i = s.status === "completed" ? (await s.result).preSpawnError : void 0;
      if (i !== void 0) throw new A(i, "RunMonitorCommand: the shell could not be started");
      if (s.status === "killed") return K(-1);
      rt(),
        s.taskOutput.spillToDisk(),
        (z = "killed"),
        (q = setTimeout(P, it, "deadline")),
        (X = setInterval(
          (St, gt) => {
            if (St.totalBytes > lt) gt("too_much_output");
          },
          At,
          s.taskOutput,
          P,
        ));
      let U = await s.result;
      if ((clearTimeout(q), clearInterval(X), !l.signal.aborted))
        await Promise.race([s.outputEnded, G(It, l.signal)]);
      if (tt()) return K(U.code);
      if (!l.signal.aborted) (N = Y.drain()), l.abort();
      if (k === "exited") z = { exitCode: U.code };
      return {
        summary:
          k === "exited"
            ? `exit ${U.code}`
            : k === "deadline"
              ? "stopped at its time limit"
              : "stopped for printing too much",
        output: {
          ended: k,
          exitCode: U.code,
          ...(N !== void 0 && { finalLines: L.withDroppedMarkers(N) }),
          ...(L.unreported() > 0 && { suppressed: L.unreported() }),
          outputPath: s.taskOutput.path,
        },
      };
    } finally {
      if (ut !== void 0) await Ht(ut);
      if ((await s.taskOutput.flush(), s.cleanup(), z !== void 0)) {
        let { taskId: i } = s.taskOutput;
        ORn(i, z), await U_(i);
      }
    }
  } finally {
    clearTimeout(q),
      clearInterval(X),
      l.abort(),
      H?.release(),
      F.signal.removeEventListener("abort", v),
      t.callerGone?.removeEventListener("abort", v);
  }
}
export { yls, ihi };
