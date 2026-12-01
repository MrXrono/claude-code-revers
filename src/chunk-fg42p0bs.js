// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s8, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ja } from "/$bunfs/root/chunk-8qtefhks.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { o_r } from "/$bunfs/root/chunk-xp6hxqxk.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ru } from "/$bunfs/root/chunk-16659z4r.js";
import { Ho } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { K3, kIn, Lud } from "/$bunfs/root/chunk-n0pkg9j9.js";
import { mPt, fmr } from "/$bunfs/root/chunk-69kqf7s6.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { closeSync as C, constants as A, openSync as D, readSync as O } from "fs";
var F = 48,
  N = 10;
class g {
  fd;
  buffer = Buffer.alloc(32);
  constructor(e) {
    this.fd = e;
  }
  static open(e) {
    let o = e ?? "/proc/self/timerslack_ns",
      r;
    try {
      r = D(o, A.O_RDONLY | Ho);
    } catch (a) {
      let m = b(a);
      if (m !== "ENOENT" && m !== "ENOTDIR")
        t(
          `[event-loop-stall] could not open ${o} (${m ?? d(a)}); stalls will be reported without allowing for timer slack`,
        );
      return null;
    }
    let n = new g(r);
    if (n.readMs() !== null) return n;
    return (n.close(), null);
  }
  readMs() {
    try {
      let o = O(this.fd, this.buffer, 0, this.buffer.length, 0) - 1;
      if (o < 1 || this.buffer[o] !== N) return null;
      let r = 0;
      for (let n = 0; n < o; n++) {
        let a = this.buffer[n] - F;
        if (a < 0 || a > 9) return null;
        r = r * 10 + a;
      }
      return o > 15 ? Number(this.buffer.toString("latin1", 0, o)) / 1e6 : r / 1e6;
    } catch {
      return null;
    }
  }
  close() {
    try {
      C(this.fd);
    } catch {}
  }
}
var v = 200,
  y = 1000,
  w = 1e4,
  P = 30000,
  B = 1000,
  H = 30000,
  U = w,
  j = y,
  V = "tengu_rusty_orchard",
  _ = 500,
  Q = 1e4,
  I = 5000,
  R = 50,
  L = 300000;
function Oko() {
  try {
    let e = process.resourceUsage(),
      o = (e.userCPUTime + e.systemCPUTime) / 1000;
    if (!Number.isFinite(o))
      return (
        t(
          `[event-loop-stall] process.resourceUsage() gave a CPU time that is not a finite number (${o}), so this sample is skipped`,
          { level: "error" },
        ),
        null
      );
    return { cpuTimeMs: o, majorPageFaults: e.majorPageFault };
  } catch (e) {
    return (
      t(
        `[event-loop-stall] process.resourceUsage() failed: ${e instanceof Error ? e.message : String(e)}`,
        { level: "error" },
      ),
      null
    );
  }
}
function Y() {
  try {
    let e = process.memoryUsage();
    return {
      rss_mb: Math.round(e.rss / 1024 / 1024),
      heap_used_mb: Math.round(e.heapUsed / 1024 / 1024),
      ext_mb: Math.round(e.external / 1024 / 1024),
    };
  } catch (e) {
    return (
      t(
        `[event-loop-stall] process.memoryUsage() failed: ${e instanceof Error ? e.message : String(e)}`,
        { level: "error" },
      ),
      null
    );
  }
}
function q({
  prevWallMs: e,
  prevMonotonicMs: o,
  nowWallMs: r,
  nowMonotonicMs: n,
  intervalMs: a,
  timerSlackMs: m,
  cpuMs: h,
}) {
  let u = r - e,
    f = n - o,
    c = u - a,
    p = Math.round(f - a),
    T = c - p,
    M = Math.min(m ?? 0, Q, Math.max(p - h, 0)),
    k = p - M > _,
    E = c - M > _ || k;
  return {
    wallElapsedMs: u,
    wallDriftMs: c,
    monotonicStallMs: p,
    clockJumpMs: T,
    timerSlackMs: m,
    isStall: E,
    isLateWithinTimerSlack: !E && (c > _ || p > _),
    isMonotonicStall: k,
    likelySleep: c > I,
  };
}
function J({
  write: e,
  isMonotonicStall: o,
  prevMonotonicMs: r,
  nowMonotonicMs: n,
  intervalMs: a,
}) {
  if (!o || e === void 0 || e.endedMs < r) return { blocked_write: !1 };
  let m = r + a;
  return {
    blocked_write: e.startedMs <= m + R && e.endedMs >= n - R,
    last_write_ms: Math.round(e.endedMs - e.startedMs),
    last_write_bytes: e.bytes,
  };
}
function MWd(e, o) {
  let r = G.of(e),
    n = !s.CLAUDE_CODE_REMOTE && S(V, !0),
    a = n && Ru(),
    m = s.CLAUDE_CODE_REMOTE ? (s.CLAUDE_CODE_REMOTE_STALL_CHECK_INTERVAL_MS ?? y) : a ? j : v,
    h = s.CLAUDE_CODE_REMOTE
      ? { intervalMs: w, afterQuietMs: P }
      : n
        ? { intervalMs: a ? U : B, afterQuietMs: H, endedByInput: !0 }
        : void 0;
  if (o === void 0) r.start(m, h);
  else r.start(m, h, o);
}
class x {
  timer = null;
  intervalMs = v;
  activeIntervalMs = v;
  rest = void 0;
  quietMs = 0;
  stopListeningForWork = () => {};
  stopListeningForInput = () => {};
  inputSeen = !1;
  rssSampleTicks = L / v;
  lastTickMs = 0;
  lastTickMonotonicMs = 0;
  totalStalls = 0;
  totalStallDurationMs = 0;
  totalMonotonicStallMs = 0;
  tickCount = 0;
  lastResourceSample = null;
  timerSlack = null;
  lastTimerSlackMs = null;
  largestTimerSlackMs = 0;
  totalLateWithinTimerSlack = 0;
  sigcontSeen = !1;
  listensForSigcont = !1;
  onSigcont = () => {
    this.sigcontSeen = !0;
  };
  afterTick = (e, o, r, n, a) => {
    let m = this.listensForSigcont ? this.sigcontSeen : void 0;
    if (((this.sigcontSeen = !1), !e.isStall || o === null)) return;
    if (
      (t(
        `[event-loop-stall] blocked for ${e.monotonicStallMs}ms monotonic (wall drift ${e.wallDriftMs}ms, clock jump ${e.clockJumpMs}ms, expected ${a}ms). Total stalls: ${this.totalStalls}, cumulative: ${this.totalMonotonicStallMs}ms monotonic / ${this.totalStallDurationMs}ms wall${e.likelySleep ? " [likely sleep/wake]" : ""} blocked_write=${o.blocked_write}` +
          (o.last_write_ms !== void 0
            ? ` last_write=${o.last_write_ms}ms/${o.last_write_bytes}B`
            : "") +
          ` sigcont=${m ?? "n/a"} timer_slack=${e.timerSlackMs === void 0 ? "n/a" : `${e.timerSlackMs}ms`}` +
          (r ? ` cpu=${r.cpu_delta_ms}ms majflt=${r.major_fault_delta}` : "") +
          (n ? ` rss=${n.rss_mb}MB heap=${n.heap_used_mb}MB ext=${n.ext_mb}MB` : ""),
        { level: "warn" },
      ),
      e.clockJumpMs > I && !o.blocked_write && !fmr())
    )
      return;
    l("tengu_event_loop_stall", {
      stall_duration_ms: e.wallDriftMs,
      expected_interval_ms: a,
      actual_interval_ms: e.wallElapsedMs,
      monotonic_stall_ms: e.monotonicStallMs,
      clock_jump_ms: e.clockJumpMs,
      total_stalls: this.totalStalls,
      total_late_within_timer_slack: K() ? void 0 : this.totalLateWithinTimerSlack,
      cumulative_stall_ms: this.totalStallDurationMs,
      cumulative_monotonic_stall_ms: this.totalMonotonicStallMs,
      likely_sleep: e.likelySleep,
      timer_slack_ms: e.timerSlackMs === void 0 || K() ? void 0 : Math.round(e.timerSlackMs),
      ...r,
      ...n,
      ...o,
      sigcont: m,
      nonblocking_stdout: o_r(),
    });
  };
  start(e, o, r = { attributeSigcont: !0 }) {
    if (this.timer !== null) return;
    if (
      ((this.activeIntervalMs = e),
      (this.rest = o),
      (this.timerSlack = g.open()),
      this.openWindow(),
      r.attributeSigcont)
    )
      (this.listensForSigcont = !0), process.on("SIGCONT", this.onSigcont);
    if (
      (t(
        `[event-loop-stall] detector started (interval=${e}ms${o ? `, at rest ${o.intervalMs}ms` : ""}, threshold=${_}ms)`,
      ),
      o !== void 0)
    ) {
      let n = () => {
        if (this.intervalMs === this.activeIntervalMs) this.quietMs = 0;
        else
          try {
            this.tick();
          } catch (a) {
            i(a), this.openWindow(), this.arm(this.activeIntervalMs);
          }
      };
      (this.stopListeningForInput = s8(() => {
        if (((this.inputSeen = !0), o.endedByInput)) n();
      })),
        (this.stopListeningForWork = kIn(n));
    }
    this.arm(e);
  }
  stop() {
    if ((this.stopListeningForWork(), this.stopListeningForInput(), this.listensForSigcont))
      process.off("SIGCONT", this.onSigcont),
        (this.listensForSigcont = !1),
        (this.sigcontSeen = !1);
    if (this.timer !== null) clearInterval(this.timer), (this.timer = null);
    this.timerSlack?.close(), (this.timerSlack = null);
  }
  [Symbol.dispose]() {
    this.stop();
  }
  openWindow() {
    (this.lastTickMs = Date.now()),
      (this.lastTickMonotonicMs = performance.now()),
      (this.lastResourceSample = Oko()),
      (this.lastTimerSlackMs = this.timerSlack?.readMs() ?? null);
  }
  arm(e) {
    if (((this.quietMs = 0), this.timer !== null)) {
      if (this.intervalMs === e) return;
      clearInterval(this.timer);
    }
    (this.intervalMs = e),
      (this.rssSampleTicks = Math.round(L / e)),
      (this.timer = setInterval(this.tick, e)),
      this.timer.unref();
  }
  tick = () => {
    let e = this.intervalMs,
      o = Date.now(),
      r = performance.now(),
      n = this.timerSlack?.readMs() ?? null,
      a = Math.max(n ?? 0, this.lastTimerSlackMs ?? 0);
    this.largestTimerSlackMs = Math.max(this.largestTimerSlackMs, a);
    let h = e === this.rest?.intervalMs && !this.inputSeen ? this.largestTimerSlackMs : a,
      u = Oko(),
      f = Math.min(e, Math.round(r - this.lastTickMonotonicMs)),
      c = q({
        prevWallMs: this.lastTickMs,
        prevMonotonicMs: this.lastTickMonotonicMs,
        nowWallMs: o,
        nowMonotonicMs: r,
        intervalMs: f,
        timerSlackMs: n === null && this.lastTimerSlackMs === null ? void 0 : h,
        cpuMs:
          u && this.lastResourceSample
            ? u.cpuTimeMs - this.lastResourceSample.cpuTimeMs
            : Number.POSITIVE_INFINITY,
      });
    this.tickCount++;
    let p = Ja().get(process.stdout)?.takeSlowestFrameWrite();
    if (c.isStall) {
      if (
        (this.totalStalls++,
        (this.totalStallDurationMs += Math.max(c.wallDriftMs, 0)),
        c.isMonotonicStall)
      )
        this.totalMonotonicStallMs += c.monotonicStallMs;
      let M = Y(),
        k =
          u && this.lastResourceSample
            ? {
                cpu_delta_ms: Math.round(u.cpuTimeMs - this.lastResourceSample.cpuTimeMs),
                major_fault_delta: u.majorPageFaults - this.lastResourceSample.majorPageFaults,
              }
            : null,
        E = J({
          write: p,
          isMonotonicStall: c.isMonotonicStall,
          prevMonotonicMs: this.lastTickMonotonicMs,
          nowMonotonicMs: r,
          intervalMs: f,
        });
      setImmediate(this.afterTick, c, E, k, M, e);
    }
    if (!c.isStall && this.listensForSigcont) setImmediate(this.afterTick, c, null, null, null, e);
    if (c.isLateWithinTimerSlack) this.totalLateWithinTimerSlack++;
    if (c.likelySleep) Ja().get(process.stdout)?.reassertTerminalModes();
    (this.lastTickMs = o),
      (this.lastTickMonotonicMs = r),
      (this.lastResourceSample = u),
      (this.lastTimerSlackMs = n),
      this.choosePeriod(),
      (this.inputSeen = !1);
    let T =
      Math.max(c.wallDriftMs, c.monotonicStallMs) -
      Math.min(c.timerSlackMs ?? 0, Math.max(c.monotonicStallMs, 0));
    if (T > mPt)
      try {
        Lud(T);
      } catch (M) {
        i(M);
      }
  };
  choosePeriod() {
    if (this.rest === void 0) return;
    if (K3() || (this.rest.endedByInput && this.inputSeen)) {
      this.arm(this.activeIntervalMs);
      return;
    }
    if (((this.quietMs += this.intervalMs), this.quietMs >= this.rest.afterQuietMs))
      this.arm(this.rest.intervalMs);
  }
}
var G = new W(() => new x());
export { Oko, MWd };
