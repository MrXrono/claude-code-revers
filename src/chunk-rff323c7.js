// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ces } from "/$bunfs/root/chunk-3z8bwdme.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { readdirSync as T, readFileSync as p, readlinkSync as y } from "fs";
function C(e) {
  switch (e) {
    case "HeapHelper":
      return "gc";
    case "JITWorker":
      return "jit";
    case "JSCWarmUp":
      return "warm_up";
    case "mi-scavenger":
      return "allocator";
    case "HTTP Client":
      return "http";
    default:
      return e.startsWith("Bun Pool") ? "pool" : "other";
  }
}
var N = [
    "main_cpu_ms",
    "main_system_ms",
    "gc_cpu_ms",
    "gc_system_ms",
    "jit_cpu_ms",
    "jit_system_ms",
    "warm_up_cpu_ms",
    "warm_up_system_ms",
    "allocator_cpu_ms",
    "allocator_system_ms",
    "http_cpu_ms",
    "http_system_ms",
    "pool_cpu_ms",
    "pool_system_ms",
    "other_cpu_ms",
    "other_system_ms",
    "process_cpu_ms",
    "process_system_ms",
    "run_wait_ms",
    "guest_steal_ms",
  ],
  n = {
    main_cpu_ms: 0,
    main_system_ms: 1,
    gc_cpu_ms: 2,
    gc_system_ms: 3,
    jit_cpu_ms: 4,
    jit_system_ms: 5,
    warm_up_cpu_ms: 6,
    warm_up_system_ms: 7,
    allocator_cpu_ms: 8,
    allocator_system_ms: 9,
    http_cpu_ms: 10,
    http_system_ms: 11,
    pool_cpu_ms: 12,
    pool_system_ms: 13,
    other_cpu_ms: 14,
    other_system_ms: 15,
    process_cpu_ms: 16,
    process_system_ms: 17,
    run_wait_ms: 18,
    guest_steal_ms: 19,
    standstills: 20,
  },
  S = n.process_cpu_ms,
  m = 10,
  c = 1e6,
  b = 20,
  _ = 5000,
  E = _ + 1e4,
  h = {
    mainThreadId: () => y("/proc/self"),
    threadIds: () => T("/proc/self/task"),
    threadFile: (e, r) => p(`/proc/self/task/${e}/${r}`, "utf8"),
    machineStat: () => p("/proc/stat", "utf8"),
    cpuUsage: () => process.cpuUsage(),
    nowMs: () => performance.now(),
  };
function I(e) {
  let r = /^cpu +(?:\d+ +){7}(\d+)/.exec(e)?.[1];
  return r === void 0 ? NaN : Number(r) * m;
}
function l() {
  return Array(n.standstills + 1).fill(0);
}
var M = { runNs: 0, waitNs: 0, systemTicks: 0 };
class f {
  source;
  seen = new Map();
  groups = l();
  mainThreadId = void 0;
  lastReadAtMs;
  constructor(e = h) {
    this.source = e;
    this.lastReadAtMs = e.nowMs();
  }
  read() {
    let e = this.source.cpuUsage(),
      r = this.source.nowMs();
    if (r - this.lastReadAtMs > E) this.groups[n.standstills] = this.groups[n.standstills] + 1;
    (this.lastReadAtMs = r), (this.mainThreadId ??= this.source.mainThreadId());
    let s = !1;
    for (let u of this.source.threadIds()) {
      let i = this.readThread(u);
      if (i === void 0) continue;
      s ||= u === this.mainThreadId;
      let o = this.seen.get(u);
      this.seen.set(u, i.counters);
      let d = o !== void 0 && o.runNs <= i.counters.runNs ? o : M;
      (this.groups[n[`${i.group}_cpu_ms`]] =
        this.groups[n[`${i.group}_cpu_ms`]] + (i.counters.runNs - d.runNs) / c),
        (this.groups[n[`${i.group}_system_ms`]] =
          this.groups[n[`${i.group}_system_ms`]] +
          Math.max(0, i.counters.systemTicks - d.systemTicks) * m),
        (this.groups[n.run_wait_ms] =
          this.groups[n.run_wait_ms] + Math.max(0, i.counters.waitNs - d.waitNs) / c);
    }
    if (!s)
      throw Error(
        "could not read the main thread's CPU time from /proc, so this reading by thread is lost",
      );
    let t = [...this.groups];
    return (
      (t[n.process_cpu_ms] = (e.user + e.system) / 1000),
      (t[n.process_system_ms] = e.system / 1000),
      (t[n.guest_steal_ms] = this.readGuestStealMs()),
      t
    );
  }
  readThread(e) {
    try {
      let r = Ces(this.source.threadFile(e, "stat")),
        [s, t] = this.source.threadFile(e, "schedstat").split(" ", 2).map(Number);
      if (r === void 0 || s === void 0 || t === void 0 || Number.isNaN(s + t)) return;
      return {
        group: e === this.mainThreadId ? "main" : C(r.name),
        counters: { runNs: s, waitNs: t, systemTicks: r.systemTicks },
      };
    } catch {
      return;
    }
  }
  readGuestStealMs() {
    try {
      return I(this.source.machineStat());
    } catch {
      return NaN;
    }
  }
}
function sHn(e, r) {
  return r.map((s, t) => s - (e[t] ?? NaN));
}
function Aes(e, r) {
  return e === void 0 ? r : e.map((s, t) => s + (r[t] ?? NaN));
}
function usn(e, r) {
  if (e[n.standstills] !== 0 || (e[n.main_cpu_ms] ?? NaN) > r + b) return;
  let s = { one_in: a.oneIn };
  for (let t of N) {
    let u = Math.round(e[n[t]] ?? NaN);
    if (t === "guest_steal_ms" && Number.isNaN(u)) continue;
    if (!Number.isSafeInteger(u) || u < 0) return;
    if (u > 0 || n[t] >= S) s[t] = u;
  }
  return s;
}
var a = se(
  {
    isDecided: !1,
    isSpare: !1,
    isFailureLogged: !1,
    meter: void 0,
    atStart: void 0,
    atClaim: void 0,
    oneIn: void 0,
    keepUp: void 0,
  },
  (e) => {
    clearInterval(e.keepUp),
      (e.isDecided = !1),
      (e.isSpare = !1),
      (e.isFailureLogged = !1),
      (e.meter = void 0),
      (e.atStart = void 0),
      (e.atClaim = void 0),
      (e.oneIn = void 0),
      (e.keepUp = void 0);
  },
);
function j$a(e = Math.random(), r = h) {
  if (a.isDecided) return;
  if (process.argv[2] === "--preload") {
    a.isSpare = !0;
    return;
  }
  a.isDecided = !0;
  try {
    if (
      process.env.CLAUDE_CODE_REMOTE !== "true" ||
      process.env.CLAUDE_CODE_ENVIRONMENT_KIND ||
      process.env.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE === "self_hosted"
    )
      return;
    let s = Number(process.env.CLAUDE_CODE_THREAD_CPU_ONE_IN);
    if (!Number.isSafeInteger(s) || s < 1 || e * s >= 1) return;
    let { isNestedStartInCloudSession: t } = import.meta.require("/$bunfs/root/chunk-7dg2sk94.js");
    if (t()) return;
    let u = new f(r);
    if (a.isSpare) a.atClaim = u.read();
    else {
      let i = l();
      (i[n.guest_steal_ms] = u.readGuestStealMs()), (a.atStart = i);
    }
    (a.meter = u), (a.oneIn = s), (a.keepUp = setInterval(Mco, _)), a.keepUp.unref();
  } catch (s) {
    if (a.isSpare) g(s);
  }
}
function W$a() {
  return a.atStart;
}
function G$a() {
  return a.atClaim;
}
function Mco() {
  try {
    return a.meter?.read();
  } catch (e) {
    g(e);
    return;
  }
}
function g(e) {
  if (a.isFailureLogged) return;
  a.isFailureLogged = !0;
  try {
    let { logError: r } = import.meta.require("/$bunfs/root/chunk-q2tkxkwc.js");
    r(e);
  } catch {}
}
export { sHn, Aes, usn, j$a, W$a, G$a, Mco };
