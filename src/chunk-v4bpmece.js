// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { H, ka } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { t, y, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Uza } from "/$bunfs/root/chunk-fec5znh0.js";
import { WDa } from "/$bunfs/root/chunk-tpyp1wbj.js";
import { og } from "/$bunfs/root/chunk-4cbfq75c.js";
import { writeFileSync as x } from "fs";
import { readdir as U, readFile as R, writeFile as P } from "fs/promises";
import { join as w } from "path";
import { getHeapSpaceStatistics as C, getHeapStatistics as D } from "v8";
async function M(r) {
  let e = process.memoryUsage(),
    s = D(),
    o = process.resourceUsage(),
    u = process.uptime(),
    d;
  try {
    d = C();
  } catch {}
  let n = process._getActiveHandles().length,
    c = process._getActiveRequests().length,
    m;
  try {
    m = (await U("/proc/self/fd")).length;
  } catch {}
  let f;
  try {
    f = await R("/proc/self/smaps_rollup", "utf8");
  } catch {}
  let b, S, _;
  try {
    let { heapStats: p } = await import("bun:jsc"),
      h = p(!0);
    (b = h.objectTypeCounts), (S = h.protectedObjectTypeCounts), (_ = h.mimalloc || void 0);
  } catch {}
  let k = e.rss - e.heapUsed,
    v = u > 0 ? e.rss / u : 0,
    g = (v * 3600) / 1048576,
    a = [];
  if (s.number_of_detached_contexts > 0)
    a.push(`${s.number_of_detached_contexts} detached context(s) - possible iframe/context leak`);
  if (n > 100) a.push(`${n} active handles - possible timer/socket leak`);
  if (k > e.heapUsed)
    a.push("Native memory > heap - leak may be in native addons (node-pty, etc.)");
  if (g > 100) a.push(`High memory growth rate: ${g.toFixed(1)} MB/hour`);
  if (m && m > 500) a.push(`${m} open file descriptors - possible file/socket leak`);
  return {
    timestamp: new Date().toISOString(),
    sessionId: B(),
    trigger: r,
    dumpNumber: 0,
    uptimeSeconds: u,
    runtime: og() ? "bun" : "node",
    memoryUsage: {
      heapUsed: e.heapUsed,
      heapTotal: e.heapTotal,
      external: e.external,
      arrayBuffers: e.arrayBuffers,
      rss: e.rss,
    },
    memoryGrowthRate: { bytesPerSecond: v, mbPerHour: g },
    v8HeapStats: {
      heapSizeLimit: s.heap_size_limit,
      mallocedMemory: s.malloced_memory,
      peakMallocedMemory: s.peak_malloced_memory,
      detachedContexts: s.number_of_detached_contexts,
      nativeContexts: s.number_of_native_contexts,
    },
    v8HeapSpaces: d?.map((p) => ({
      name: p.space_name,
      size: p.space_size,
      used: p.space_used_size,
      available: p.space_available_size,
    })),
    resourceUsage: {
      maxRSS: o.maxRSS * (E() === "macos" ? 1 : 1024),
      userCPUTime: o.userCPUTime,
      systemCPUTime: o.systemCPUTime,
    },
    activeHandles: n,
    activeRequests: c,
    openFileDescriptors: m,
    analysis: {
      potentialLeaks: a,
      recommendation:
        a.length > 0
          ? `WARNING: ${a.length} potential leak indicator(s) found. See potentialLeaks array.`
          : "No obvious leak indicators. Check heap snapshot for retained objects.",
    },
    smapsRollup: f,
    objectTypeCounts: b,
    protectedObjectTypeCounts: S,
    mimalloc: _,
    platform: "linux",
    nodeVersion: process.version,
    ccVersion: {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.VERSION,
  };
}
async function iLi() {
  if (WDa())
    return { success: !1, error: "heap dumps are unavailable in a launcher-started session" };
  try {
    let r = B(),
      e = await M("manual"),
      s = (m) => (m / 1024 / 1024 / 1024).toFixed(3);
    t(`[HeapDump] Memory state:
  heapUsed: ${s(e.memoryUsage.heapUsed)} GB (in snapshot)
  external: ${s(e.memoryUsage.external)} GB (${e.runtime === "bun" ? "part of heapUsed, in snapshot" : "NOT in snapshot"})
  rss: ${s(e.memoryUsage.rss)} GB (total process)
  ${e.analysis.recommendation}`);
    let o = await Uza();
    await re().mkdir(o);
    let u = `${r}.heapsnapshot`,
      d = `${r}-diagnostics.json`,
      n = w(o, u),
      c = w(o, d);
    return (
      await P(c, y(e, null, 2), { mode: 384 }),
      t(`[HeapDump] Diagnostics written to ${c}`),
      await T(n),
      t(`[HeapDump] Heap dump written to ${n}`),
      l("tengu_heap_dump", { triggerManual: !0, triggerAuto15GB: !1, dumpNumber: 0, success: !0 }),
      { success: !0, heapPath: n, diagPath: c, diagnostics: e }
    );
  } catch (r) {
    let e = H(r);
    if (ka(e)) t(`[HeapDump] Failed to write dump: ${e.message}`, { level: "error" });
    else i(e);
    return (
      l("tengu_heap_dump", { triggerManual: !0, triggerAuto15GB: !1, dumpNumber: 0, success: !1 }),
      { success: !1, error: e.message }
    );
  }
}
async function T(r) {
  x(r, Bun.generateHeapSnapshot("v8", "arraybuffer"), { mode: 384 }), Bun.gc(!0);
}
export { iLi };
