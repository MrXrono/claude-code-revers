// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { LS } from "/$bunfs/root/chunk-38tv0nzg.js";
import { Ees } from "/$bunfs/root/chunk-04fj4bxn.js";
import { U$o, B$o, I$r, M$r, KWe, k9t, J7n, Mna, E9t, y0t } from "/$bunfs/root/chunk-w8e0a1b2.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Vka } from "/$bunfs/root/chunk-kj41nzdr.js";
import { fbs } from "/$bunfs/root/chunk-w5hpc5yg.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { CSe } from "/$bunfs/root/chunk-3hm3qbwb.js";
import { trr } from "/$bunfs/root/chunk-3017naym.js";
import { JBe, Shr } from "/$bunfs/root/chunk-k886b9y1.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { Gt } from "/$bunfs/root/chunk-wk2fs3n6.js";
var P = { first: "listen", later: "full", restDelayMs: 1500, minGrowthMib: 8, betweenGrowthMib: 8 },
  E = 250,
  x = [
    "runtime_module_missing",
    "setting_unreadable",
    "collection_threw",
    "collection_slow",
    "memory_unreadable",
  ];
function G(e, o, n) {
  let r = o ? P : void 0;
  if (!e) return r;
  let u = e.split(",").map((a) => a.trim());
  if (u.includes("first=never")) return;
  let l = { ...P };
  for (let [a, m] of u.entries()) {
    let [d, c = "", b] = m.split("="),
      f = b === void 0 ? d : void 0,
      p = /^\d{1,6}$/.test(c);
    if (f === "first" && (c === "listen" || c === "rest" || c === "skip")) l.first = c;
    else if (f === "later" && (c === "young" || c === "full")) l.later = c;
    else if (f === "rest_delay_ms" && p) l.restDelayMs = Number(c);
    else if (f === "min_growth_mib" && p) l.minGrowthMib = Number(c);
    else if (f === "between_growth_mib" && (p || c === "off"))
      l.betweenGrowthMib = p ? Number(c) : void 0;
    else
      return (
        t(
          `mcp serve: cannot read part ${a + 1} of the ${u.length} in CLAUDE_CODE_MCP_SERVE_GARBAGE_COLLECTIONS, so ${o ? "the tool server makes its own garbage collections by the default settings" : "the tool server makes no garbage collections of its own"}, as if it were unset: each part between commas must be first=listen|rest|skip|never, later=young|full, rest_delay_ms=N, min_growth_mib=N or between_growth_mib=N|off, with N of one to six digits`,
          { level: "warn" },
        ),
        n(),
        r
      );
  }
  return l;
}
class O {
  first;
  anonMib;
  collect;
  clock;
  onDegraded;
  restRule;
  rules;
  openPosts = 0;
  firstIsDone;
  collections = 0;
  youngCollections = 0;
  collectionMs = 0;
  longestCollectionMs = 0;
  kindsEnded = new Set();
  constructor({ settings: e, anonMib: o, collect: n, clock: r, onDegraded: u }) {
    (this.first = e.first),
      (this.firstIsDone = e.first === "skip"),
      (this.anonMib = o),
      (this.collect = n),
      (this.clock = r),
      (this.onDegraded = u),
      (this.restRule = {
        kind: e.later,
        delayMs: e.restDelayMs,
        minGrowthMib: e.minGrowthMib,
        floorMib: void 0,
        cancelLook: void 0,
      }),
      (this.rules =
        e.betweenGrowthMib === void 0
          ? [this.restRule]
          : [
              this.restRule,
              {
                kind: "young",
                delayMs: 0,
                minGrowthMib: e.betweenGrowthMib,
                floorMib: void 0,
                cancelLook: void 0,
              },
            ]);
  }
  aboutToListen() {
    if (this.first === "listen") this.collectNow("full");
  }
  postOpened() {
    this.openPosts++;
    for (let e of this.rules) e.cancelLook?.(), (e.cancelLook = void 0);
    this.lowerFloors(this.anonMib());
  }
  postClosed() {
    if ((this.openPosts--, this.openPosts > 0)) return;
    for (let e of this.rules)
      e.cancelLook = this.clock.setTimeout(
        () => {
          (e.cancelLook = void 0), this.look(e);
        },
        e.delayMs,
        { unref: !0 },
      );
  }
  reported() {
    return {
      collections: this.collections,
      youngCollections: this.youngCollections,
      collectionMs: Math.floor(this.collectionMs),
      longestCollectionMs: Math.floor(this.longestCollectionMs),
    };
  }
  look(e) {
    if (!this.firstIsDone) {
      if (e === this.restRule) this.collectNow("full");
      return;
    }
    if (this.kindsEnded.has(e.kind)) return;
    let o = this.anonMib();
    if (o === void 0) {
      t(
        "mcp serve: no garbage collection after the last request: anonymous memory cannot be read here",
      ),
        this.onDegraded("memory_unreadable");
      return;
    }
    let n = e.floorMib ?? o;
    if (o - n >= e.minGrowthMib) {
      this.collectNow(e.kind);
      return;
    }
    this.lowerFloors(o),
      t(
        `mcp serve: no ${e.kind} garbage collection ${e.delayMs} ms after the last request: anonymous memory is ${o} MiB, and a collection needs ${Math.min(n, o) + e.minGrowthMib} MiB (${e.minGrowthMib} MiB above the lowest reading since the first request or the server's last ${e.kind === "full" ? "full " : ""}collection)`,
      );
  }
  lowerFloors(e) {
    if (e !== void 0) for (let o of this.rules) o.floorMib = Math.min(o.floorMib ?? e, e);
  }
  collectNow(e) {
    if (((this.firstIsDone = !0), this.collections++, e === "young")) this.youngCollections++;
    let o = this.clock.monotonicNow();
    try {
      this.collect(e);
    } catch (r) {
      i(r), this.onDegraded("collection_threw");
      return;
    }
    let n = this.clock.monotonicNow() - o;
    if (
      ((this.collectionMs += n),
      (this.longestCollectionMs = Math.max(this.longestCollectionMs, n)),
      n > E)
    )
      this.kindsEnded.add("full").add(e),
        this.onDegraded("collection_slow"),
        t(
          `mcp serve: a ${e} garbage collection blocked the tool server for ${n.toFixed(1)} ms, over the limit of ${E} ms, so the tool server makes no more ${e === "full" ? "full collections" : "collections"} of its own in this process; the runtime's own collections go on`,
          { level: "warn" },
        );
    for (let r of this.rules) if (e === "full" || r.kind === "young") r.floorMib = void 0;
    t(`mcp serve: a ${e} garbage collection took ${n.toFixed(1)} ms`);
  }
}
var TUn = new W(() => ({ troubles: 0 }));
function ZYa(e) {
  let o = G(LS.CLAUDE_CODE_MCP_SERVE_GARBAGE_COLLECTIONS, Ees() === !0, () =>
    C(e, "setting_unreadable"),
  );
  if (o === void 0) return;
  let n;
  try {
    n = Gt("bun:jsc");
  } catch (r) {
    i(r), C(e, "runtime_module_missing");
    return;
  }
  TUn.of(e).started = new O({
    settings: o,
    anonMib: () => k9t()?.anonMib,
    collect: (r) => (r === "full" ? n.fullGC() : n.edenGC()),
    clock: e.clock,
    onDegraded: (r) => C(e, r),
  });
}
function C(e, o) {
  TUn.of(e).troubles |= 1 << x.indexOf(o);
}
import { readFileSync as X } from "fs";
import { statfs as K } from "fs/promises";
import { posix as A } from "path";
var k = `${y0t}toolContainerCpu`,
  T = "anthropic/toolContainerCpu",
  F = 1,
  B = `${y0t}toolContainerOtherPrograms`,
  j = 86400000,
  H = 31 * j;
var Me = H / 1000;
function w(e) {
  return Oe(e) && e[k] === F;
}
function L(e) {
  return w(e) && Oe(e) && e[B] === !0;
}
var Y = 1000,
  Z = 5000,
  h = new W(() => ({}));
function Jhi(e, o) {
  if (o !== "tool-container" || !Tn() || s.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE === "self_hosted")
    return;
  let n;
  try {
    n = X("/proc/self/cgroup", "utf8");
  } catch {
    return;
  }
  let r = I$r(n);
  if (r === void 0) return;
  let u = g(0),
    l = M$r(r);
  if (u !== void 0) {
    let a = l === void 0 ? void 0 : A.join(l, "cpuacct.usage"),
      m = a === void 0 ? void 0 : KWe(a),
      d = {
        machineMsAtZero: u.cpuMs - u.daemonCpuMs,
        callsBeingServed: 0,
        atCallsStart: void 0,
        inCallMs: 0,
        inCallCpuMs: 0,
        shell: a === void 0 || m === void 0 ? void 0 : { usageFile: a, msAtZero: m },
        lastLoopTickMs: performance.now(),
        loopStallMs: 0,
        isDiskReadPending: !1,
      };
    (h.of(e).meter = d), E9t.enableCounting(), fbs.enableCounting(), setInterval(V, Y, d).unref();
  }
  U$o(l);
}
function V(e) {
  let o = performance.now();
  if (o - e.lastLoopTickMs >= Z) e.loopStallMs += o - e.lastLoopTickMs;
  e.lastLoopTickMs = o;
}
function h1d(e) {
  let { meter: o } = h.of(e);
  if (o === void 0) return;
  if (o.callsBeingServed++ === 0) o.atCallsStart = g(o.machineMsAtZero);
  return {
    [Symbol.dispose]() {
      if (--o.callsBeingServed === 0) {
        let n = N(o, g(o.machineMsAtZero));
        (o.inCallMs = n.ms), (o.inCallCpuMs = n.cpuMs), (o.atCallsStart = void 0);
      }
    },
  };
}
var D = 100;
async function g1d(e, o) {
  return h.of(e).meter === void 0 || !L(o)
    ? void 0
    : ue(
        fbs.look().catch(() => {
          return;
        }),
        D,
      );
}
async function q() {
  let e = await K(re().cwd(), { bigint: !0 });
  return Shr.has(JBe.get(Number(e.type)) ?? "other") ? Mna(e)?.availMB : void 0;
}
async function y1d(e, o) {
  let { meter: n } = h.of(e);
  if (n === void 0 || n.isDiskReadPending || !w(o)) return;
  return (
    (n.isDiskReadPending = !0),
    ue(
      q()
        .catch(() => {
          return;
        })
        .finally(() => {
          n.isDiskReadPending = !1;
        }),
      D,
    )
  );
}
function _1d(e, o, n, r, u) {
  let { meter: l } = h.of(o);
  if (l === void 0 || !w(n)) return e;
  let a = l.shell === void 0 ? void 0 : KWe(l.shell.usageFile),
    m = g(l.machineMsAtZero);
  if (m === void 0) return e;
  let d = k9t(),
    c = J7n()?.process_start_tuning,
    b = Vka(),
    f = Ees(),
    { started: p, troubles: v } = TUn.of(o),
    _ = p?.reported(),
    S = N(l, m),
    y = Math.floor(m.cpuMs),
    M = l.shell === void 0 || a === void 0 ? void 0 : Math.floor(a - l.shell.msAtZero),
    R = E9t.followedSessions(),
    U = {
      start_time_unix_ms: Math.floor(performance.timeOrigin),
      up_ms: Math.floor(m.upMs),
      cpu_ms: y,
      daemon_cpu_ms: Math.floor(m.daemonCpuMs),
      in_call_ms: Math.floor(S.ms),
      in_call_cpu_ms: Math.floor(S.cpuMs),
      ...(M !== void 0 && M >= 1 && M <= y && { shell_cpu_ms: M }),
      left_running_programs: E9t.countRunning(R),
      ...fbs.count(r, R),
      started_mcp_servers: trr.of(o).size,
      loop_stall_ms: Math.floor(l.loopStallMs),
      ...(d !== void 0 && {
        daemon_rss_mib: d.rssMib,
        ...(d.anonMib !== void 0 && { daemon_anon_mib: d.anonMib }),
        ...(d.peakRssMib !== void 0 && { daemon_peak_rss_mib: d.peakRssMib }),
      }),
      ...(c !== void 0 && {
        ...(b !== void 0 && { jit_policy: b }),
        ...(f !== void 0 && { collection_timer_off: f ? 1 : 0 }),
        ...(_ !== void 0 && {
          own_collections: _.collections,
          own_young_collections: _.youngCollections,
          own_collection_ms: _.collectionMs,
          own_longest_collection_ms: _.longestCollectionMs,
        }),
        ...((_ !== void 0 || v !== 0) && { own_collection_trouble_bits: v }),
        start_tuning: c,
      }),
      ...(u !== void 0 && { disk_free_mib: u }),
      ...CSe.of(o),
    },
    I = e.isError === !0 ? T : k;
  return { ...e, _meta: { ...e._meta, [I]: U } };
}
function N({ atCallsStart: e, inCallMs: o, inCallCpuMs: n }, r) {
  return e === void 0 || r === void 0
    ? { ms: o, cpuMs: n }
    : { ms: o + r.upMs - e.upMs, cpuMs: n + Math.max(0, r.cpuMs - e.cpuMs) };
}
function g(e) {
  let o = KWe(A.join(B$o, "cpuacct.usage"));
  if (o === void 0) return;
  try {
    let { user: n, system: r } = process.cpuUsage();
    return { cpuMs: Math.max(0, o - e), daemonCpuMs: (n + r) / 1000, upMs: performance.now() };
  } catch {
    return;
  }
}
export { TUn, ZYa, Jhi, h1d, g1d, y1d, _1d };
