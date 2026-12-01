// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s, Nr } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { B$a } from "/$bunfs/root/chunk-64d7572k.js";
import { eEd } from "/$bunfs/root/chunk-j85bstts.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { XXo, JXo } from "/$bunfs/root/chunk-04fj4bxn.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { sHn, usn, W$a, G$a, Mco } from "/$bunfs/root/chunk-rff323c7.js";
import { JEd, QEd } from "/$bunfs/root/chunk-3z8bwdme.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var R = [
    "runner_prep_total_ms",
    "runner_prep_git_proxy_config_ms",
    "runner_prep_reset_remote_ms",
    "runner_prep_outcome_branch_ms",
    "runner_prep_repo_settings_ms",
    "runner_prep_config_seed_ms",
    "runner_prep_remote_refetch_ms",
  ],
  f = 604800,
  y = {
    git_have_age_s: f,
    git_pack_count: 1e4,
    standby_idle_s: f,
    healthz_claim_visible_ms: 600000,
  },
  w = 3600000,
  P = 600000,
  v = new Set(R);
function T(e) {
  return Object.hasOwn(y, e);
}
function C(e) {
  return v.has(e);
}
function A(e) {
  return !1;
}
function M(e) {
  return !1;
}
function d(e, r) {
  if (typeof e !== "number" || !Number.isFinite(e)) return;
  let t = Math.round(e);
  return t < 0 ? void 0 : Math.min(t, r);
}
function S(e, r) {
  let t = Object.hasOwn(e, r) ? Reflect.get(e, r) : void 0;
  return typeof t === "object" && t !== null ? t : void 0;
}
function E(e) {
  if (typeof e !== "object" || e === null) return;
  let r = {};
  for (let [n, o] of Object.entries(S(e, "fields") ?? {}))
    if (T(n)) {
      let u = d(o, y[n]);
      if (u !== void 0) r[n] = u;
    }
  let t = {};
  for (let [n, o] of Object.entries(S(e, "phases") ?? {}))
    if (C(n) || M(n)) {
      let u = d(o, w);
      if (u !== void 0) t[n] = u;
    } else if (A(n)) {
      let u = d(o, P);
      if (u !== void 0) t[n] = u;
    }
  if (Object.keys(r).length === 0 && Object.keys(t).length === 0) return;
  return { fields: r, phases: t };
}
var x = 8192;
function k(e) {
  if (!e || e.length > x) return;
  try {
    return E(te(e));
  } catch {
    return;
  }
}
function A6r() {
  return s.CLAUDE_CODE_FEATURE_FLAGS_KICK_FROM_INIT || s.CLAUDE_CODE_GROWTHBOOK_KICK_FROM_INIT;
}
function C6r() {
  return (
    s.CLAUDE_CODE_FEATURE_FLAGS_KICK_ON_WARM_CACHE || s.CLAUDE_CODE_GROWTHBOOK_KICK_ON_WARM_CACHE
  );
}
import { readFileSync as g } from "fs";
var O = ["to_spare_loaded", "to_claim", "to_input_ready", "to_first_message", "to_first_turn"],
  H = 10,
  I = {
    atMs: 0,
    cpuMs: 0,
    procStat: { minorFaults: 0, majorFaults: 0, childrenMinorFaults: 0, childrenCpuTicks: 0 },
    storageReadBytes: 0,
  };
function D() {
  try {
    if (K()) return;
    let e = process.cpuUsage(),
      r = performance.now(),
      t,
      n;
    try {
      t = JEd(g("/proc/self/stat", "utf8"));
    } catch {}
    try {
      n = QEd(g("/proc/self/io", "utf8"));
    } catch {}
    return {
      atMs: r,
      cpuMs: (e.user + e.system) / 1000,
      procStat: t,
      storageReadBytes: n,
      threads: Mco(),
    };
  } catch {
    J("error", "startup_process_sample_failed");
    return;
  }
}
function _(e, r) {
  return Math.max(0, Math.round(r - e));
}
class c {
  sample;
  threadsAtStart;
  threadsAtClaim;
  ends = {};
  constructor(e = D, r = W$a, t = G$a) {
    this.sample = e;
    this.threadsAtStart = r;
    this.threadsAtClaim = t;
  }
  end(e) {
    this.ends[e] ??= this.sample();
  }
  stretches() {
    let e = [],
      r = { ...I, threads: this.threadsAtStart() };
    for (let t of O) {
      let n = this.ends[t];
      if (n === void 0 || n.atMs < r.atMs) continue;
      let o = t === "to_claim" ? { ...n, threads: n.threads ?? this.threadsAtClaim() } : n;
      e.push({ name: t, from: r, to: o }), (r = o);
    }
    return ["to_input_ready", "to_first_turn"].every((t) => e.some((n) => n.name === t)) ? e : [];
  }
  toWire() {
    let e = {};
    for (let { name: r, from: t, to: n } of this.stretches())
      e[r] = {
        cpu_ms: _(t.cpuMs, n.cpuMs),
        wall_ms: Math.max(0, Math.ceil(n.atMs - t.atMs)),
        ...(t.procStat &&
          n.procStat && {
            minor_faults: _(t.procStat.minorFaults, n.procStat.minorFaults),
            major_faults: _(t.procStat.majorFaults, n.procStat.majorFaults),
            children_cpu_ms: _(t.procStat.childrenCpuTicks, n.procStat.childrenCpuTicks) * H,
            children_minor_faults: _(
              t.procStat.childrenMinorFaults,
              n.procStat.childrenMinorFaults,
            ),
          }),
        ...(t.storageReadBytes !== void 0 &&
          n.storageReadBytes !== void 0 && {
            storage_read_kib: _(t.storageReadBytes / 1024, n.storageReadBytes / 1024),
          }),
      };
    return Object.keys(e).length > 0 ? e : void 0;
  }
  threadsToWire() {
    let e = {};
    for (let { name: r, from: t, to: n } of this.stretches()) {
      let o =
        t.threads &&
        n.threads &&
        usn(sHn(t.threads, n.threads), t.atMs === 0 ? 1 / 0 : n.atMs - t.atMs);
      if (o !== void 0) e[r] = o;
    }
    return Object.keys(e).length > 0 ? e : void 0;
  }
}
var B = { input_ready_ms: "to_input_ready", first_message_read_ms: "to_first_message" },
  N = [
    "spawn_to_exec_ms",
    "node_boot_ms",
    "pre_action_ms",
    "settings_load_ms",
    "setup_ms",
    "growthbook_init_ms",
    "tools_commands_load_ms",
    "hooks_init_ms",
    "mcp_connect_ms",
    "print_import_ms",
    "headless_prologue_ms",
    "grove_check_ms",
    "await_initialize_ms",
    "init_emit_ms",
  ],
  U = new Set(["project_settings", "official_plugin", "mounted_plugin", "other_plugin"]);
class b {
  phases = {};
  phaseStarts = {};
  warmSpareClaimed = !1;
  hydratePrefetchSettledAt = void 0;
  resumeHydratePrefetch = void 0;
  resumeHydrateOnDiskBytes = void 0;
  resumeHydrateCcrBytes = void 0;
  resumeHydrateCcrEvents = void 0;
  resumeHydrateDeltaEvents = void 0;
  resumeHydrateDeltaFetchAttempted = void 0;
  resumeHydrateAnchorWalkback = void 0;
  resumeTranscriptScan = void 0;
  resumeTranscriptReadAhead = void 0;
  pluginFullLoads = 0;
  userContextBuilds = 0;
  sdkMcpDialRuns = 0;
  sdkMcpServersDialed = 0;
  flagFetchKick = void 0;
  flagFetchKickJudgedAtMs = void 0;
  warmWakeEarlyFetch = void 0;
  kickOnWarmCache = void 0;
  hooksInitSource = void 0;
  hooksInitOrigins = void 0;
  hooksInitWithoutSilent = { own: 0, any: 0 };
  resumeHooksWaitShadow = void 0;
  pluginsSyncRound = void 0;
  policyAnswer = void 0;
  processStretches = new c();
  maySendProcessStretches = void 0;
  flagFetchWaitedMs = 0;
  hooksInitWaitGivenUp = !1;
  consumed = !1;
  reported = !1;
  apiRequestSentFromSpawnMs = void 0;
  apiRequestSentFromSpawnConsumed = !1;
  recordPhase(e, r, t) {
    if (e === "first_message_read_ms") B$a();
    if (this.consumed) return;
    if (e === "skills_load_ms" && this.phases[e] !== void 0) return;
    if (e === "hooks_init_ms" && this.hooksInitWaitGivenUp) return;
    if (((this.phases[e] = Math.round(r)), t !== void 0)) this.phaseStarts[e] = Math.round(t);
    let n = B[e];
    if (n !== void 0) this.endProcessStretch(n);
  }
  endProcessStretch(e) {
    if (s.CLAUDE_CODE_REMOTE && !this.consumed) this.processStretches.end(e);
  }
  markSpareLoaded() {
    this.endProcessStretch("to_spare_loaded");
  }
  markTurnBegan(e) {
    this.endProcessStretch("to_first_turn"), (this.maySendProcessStretches = e);
  }
  recordHooksInitWait(e, r) {
    this.recordPhase("hooks_init_ms", e, r), (this.hooksInitWaitGivenUp = !0);
  }
  getRecordedPhase(e) {
    return this.phases[e];
  }
  recordSpawnToExec() {
    let e = Number.parseInt(process.env.CCR_SPAWN_TIMESTAMP_MS ?? "", 10);
    if (!Number.isFinite(e)) return;
    this.recordPhase(
      "spawn_to_exec_ms",
      Date.now() - process.uptime() * 1000 - e,
      e - performance.timeOrigin,
    );
  }
  markWarmSpareClaimed() {
    (this.warmSpareClaimed = !0), this.endProcessStretch("to_claim");
  }
  markFlagFetchKick(e) {
    (this.flagFetchKick = e), (this.flagFetchKickJudgedAtMs = Math.round(performance.now()));
  }
  getFlagFetchKick() {
    return this.flagFetchKick;
  }
  markWarmCacheKickAsks(e) {
    (this.warmWakeEarlyFetch = e), (this.kickOnWarmCache = C6r());
  }
  markHooksInitSource(e) {
    this.hooksInitSource = e;
  }
  noteHooksInitOrigin(e, r, t, n) {
    if (this.consumed || (!s.CLAUDE_CODE_REMOTE && !s.CLAUDE_CODE_EMIT_STARTUP_TIMING)) return;
    let o = e(),
      u = o === "user_settings" || o === "local_settings",
      { own: m, any: h } = this.hooksInitWithoutSilent;
    (this.hooksInitWithoutSilent = {
      own: n && u ? m : Math.max(m, r),
      any: n && (u || U.has(o)) ? h : Math.max(h, r),
    }),
      (this.hooksInitOrigins = {
        ms: { ...this.hooksInitOrigins?.ms, [o]: Math.max(this.hooksInitOrigins?.ms[o] ?? 0, r) },
        maySend: t,
      });
  }
  markResumeHooksWaitShadow(e) {
    this.resumeHooksWaitShadow = e;
  }
  markPluginsSyncRound(e, r) {
    this.pluginsSyncRound = { round: e, maySend: r };
  }
  markPolicyAnswerReader(e, r) {
    this.policyAnswer = { read: e, maySend: r };
  }
  readPolicyAnswer() {
    if (!this.policyAnswer?.maySend()) return;
    try {
      return this.policyAnswer.read();
    } catch (e) {
      return (
        i(
          Error(
            "Could not read the organization's policy state, so policy_answer says report_failed",
            { cause: e },
          ),
        ),
        { answer: "report_failed" }
      );
    }
  }
  noteFlagFetchWait(e) {
    this.flagFetchWaitedMs += e;
  }
  getFlagFetchWaitedMs() {
    return this.flagFetchWaitedMs;
  }
  noteSdkMcpDial(e) {
    if (e <= 0) return;
    this.sdkMcpDialRuns++, (this.sdkMcpServersDialed += e);
  }
  notePluginFullLoad() {
    if (this.consumed) return;
    this.pluginFullLoads++;
  }
  noteUserContextBuild() {
    if (this.consumed) return;
    this.userContextBuilds++;
  }
  wasWarmSpareClaimed() {
    return this.warmSpareClaimed;
  }
  markHydratePrefetchSettled() {
    this.hydratePrefetchSettledAt = performance.now();
  }
  markResumeHydratePrefetch(e, r) {
    this.resumeHydratePrefetch =
      e === null
        ? "miss"
        : this.hydratePrefetchSettledAt !== void 0 && this.hydratePrefetchSettledAt < r
          ? "hit"
          : "pending";
  }
  markResumeHydrateDelta(e, r, t, n, o, u) {
    (this.resumeHydrateOnDiskBytes = e),
      (this.resumeHydrateCcrBytes = r),
      (this.resumeHydrateCcrEvents = t),
      (this.resumeHydrateDeltaEvents = n),
      (this.resumeHydrateDeltaFetchAttempted = o),
      (this.resumeHydrateAnchorWalkback = u);
  }
  markResumeTranscriptScan(e) {
    if (this.resumeTranscriptScan !== void 0) return;
    (this.resumeTranscriptScan = e),
      this.recordPhase(
        "resume_transcript_scan_ms",
        e.scanMs + (this.resumeTranscriptReadAhead?.durationMs ?? 0),
        this.resumeTranscriptReadAhead?.startMs ?? e.scanStartMs,
      );
  }
  markResumeTranscriptReadAhead(e, r) {
    let t = this.resumeTranscriptReadAhead;
    this.resumeTranscriptReadAhead = {
      durationMs: e + (t?.durationMs ?? 0),
      startMs: t?.startMs ?? r,
    };
  }
  recordFirstMessageReadFromSpawn() {
    let e = Number.parseInt(process.env.CCR_SPAWN_TIMESTAMP_MS ?? "", 10);
    if (!Number.isFinite(e)) return;
    this.recordPhase(
      "first_message_read_from_spawn_ms",
      Date.now() - e,
      e - performance.timeOrigin,
    );
  }
  recordInputReadyFromSpawn() {
    let e = Number.parseInt(process.env.CCR_SPAWN_TIMESTAMP_MS ?? "", 10);
    if (!Number.isFinite(e)) return;
    this.recordPhase("input_ready_from_spawn_ms", Date.now() - e, e - performance.timeOrigin);
  }
  consume() {
    if (!s.CLAUDE_CODE_REMOTE && !s.CLAUDE_CODE_EMIT_STARTUP_TIMING) return;
    if (this.consumed || Object.keys(this.phases).length === 0) return;
    this.consumed = !0;
    let e = k(Nr.CCR_RUNNER_STARTUP_TIMING),
      r = !K(),
      t = this.maySendProcessStretches?.() ?? !1,
      n = this.readPolicyAnswer();
    return {
      ...e?.fields,
      entrypoint: s.CLAUDE_CODE_ENTRYPOINT ?? "unknown",
      warm_spare_claimed: this.warmSpareClaimed,
      resume_hydrate_prefetch: this.resumeHydratePrefetch,
      resume_hydrate_on_disk_bytes: this.resumeHydrateOnDiskBytes,
      resume_hydrate_ccr_bytes: this.resumeHydrateCcrBytes,
      resume_hydrate_ccr_events: this.resumeHydrateCcrEvents,
      resume_hydrate_delta_events: this.resumeHydrateDeltaEvents,
      resume_hydrate_delta_fetch_attempted: this.resumeHydrateDeltaFetchAttempted,
      resume_hydrate_anchor_walkback: this.resumeHydrateAnchorWalkback,
      resume_transcript_bytes: this.resumeTranscriptScan?.bytes,
      resume_transcript_kept_bytes: this.resumeTranscriptScan?.keptBytes,
      resume_transcript_earlier_metadata_bytes: this.resumeTranscriptScan?.earlierMetadataBytes,
      resume_transcript_boundary: this.resumeTranscriptScan?.boundary,
      resume_transcript_plain_kept_bytes: this.resumeTranscriptScan?.plainKeptBytes,
      resume_transcript_boundary_other_key_order: this.resumeTranscriptScan?.boundaryOtherKeyOrder,
      resume_transcript_keeping_boundaries: this.resumeTranscriptScan?.keepingBoundaries,
      resume_transcript_reach_bytes: this.resumeTranscriptScan?.reachBytes,
      resume_transcript_backfilled_all: this.resumeTranscriptScan?.backfilledAll,
      resume_transcript_rows: this.resumeTranscriptScan?.rows,
      resume_transcript_rows_other_key_order: this.resumeTranscriptScan?.rowsOtherKeyOrder,
      resume_transcript_rows_unindexed: this.resumeTranscriptScan?.rowsUnindexed,
      resume_transcript_listed_rows: this.resumeTranscriptScan?.listedRows,
      resume_transcript_listed_rows_bytes: this.resumeTranscriptScan?.listedRowsBytes,
      resume_transcript_listed_rows_other_key_order:
        this.resumeTranscriptScan?.listedRowsOtherKeyOrder,
      resume_transcript_listed_span_bytes: this.resumeTranscriptScan?.listedSpanBytes,
      resume_transcript_straggler_ancestors: this.resumeTranscriptScan?.stragglerAncestors,
      resume_transcript_parents_not_found: this.resumeTranscriptScan?.parentsNotFound,
      resume_transcript_list_unused: this.resumeTranscriptScan?.listUnused,
      resume_transcript_tool_copy_chars: this.resumeTranscriptScan?.toolCopyChars,
      resume_transcript_scanned_bytes: this.resumeTranscriptScan?.scannedBytes,
      resume_transcript_head: this.resumeTranscriptScan?.head,
      resume_transcript_next_head: this.resumeTranscriptScan?.nextHead,
      resume_transcript_head_rows: this.resumeTranscriptScan?.headRows,
      resume_transcript_head_pieces: this.resumeTranscriptScan?.headPieces,
      delta_reset: Nr.CCR_DELTA_RESET,
      plugin_full_loads: this.pluginFullLoads,
      user_context_builds: this.userContextBuilds,
      sdk_mcp_dial_runs: this.sdkMcpDialRuns,
      sdk_mcp_servers_dialed: this.sdkMcpServersDialed,
      flag_fetch_kick: this.flagFetchKick,
      flag_fetch_kick_judged_at_ms: r ? this.flagFetchKickJudgedAtMs : void 0,
      warm_wake_early_fetch: this.warmWakeEarlyFetch,
      kick_on_warm_cache: this.kickOnWarmCache,
      hooks_init_source: this.hooksInitSource,
      ...(this.hooksInitOrigins?.maySend() && {
        hooks_init_origin_ms: this.hooksInitOrigins.ms,
        hooks_init_without_silent_ms: this.hooksInitWithoutSilent,
      }),
      resume_hooks_wait_shadow: this.resumeHooksWaitShadow,
      plugins_sync_round: this.pluginsSyncRound?.maySend() ? this.pluginsSyncRound.round : void 0,
      policy_answer: n?.answer,
      policy_answer_reason: n?.reason,
      process_stretches: t ? this.processStretches.toWire() : void 0,
      process_stretch_threads: t ? this.processStretches.threadsToWire() : void 0,
      ...(t && r && { process_start_tuning: XXo(), process_start_purge_delay_ms: JXo() }),
      cli_trial_keys: Tn()
        ? (s.CLAUDE_CODE_CHROME_LATE_MCP_SERVER === !0 ? 2 : 0) +
          (s.CLAUDE_CODE_SKIP_MCP_DEBUG_LOG_FILES === !0 ? 4 : 0)
        : void 0,
      phases: { ...e?.phases, ...(r ? this.phases : this.durations()) },
      ...(r && { time_origin_ms: performance.timeOrigin, phase_start_ms: { ...this.phaseStarts } }),
    };
  }
  telemetryFields() {
    if (K()) return;
    if (this.reported || Object.keys(this.phases).length === 0) return;
    this.reported = !0;
    let e = {},
      r = 0;
    for (let n of N) {
      let o = this.phases[n];
      if (o !== void 0) (e[n] = o), (r += o);
    }
    let t = 0;
    for (let n of Object.values(this.phases)) t += n ?? 0;
    return {
      ...e,
      other_ms: t - r,
      phase_count: Object.keys(this.phases).length,
      warm_spare_claimed: this.warmSpareClaimed,
      plugin_full_loads: this.pluginFullLoads,
      user_context_builds: this.userContextBuilds,
      sdk_mcp_dial_runs: this.sdkMcpDialRuns,
      sdk_mcp_servers_dialed: this.sdkMcpServersDialed,
      flag_fetch_kick: me(this.flagFetchKick),
      hooks_init_source: me(this.hooksInitSource),
      resume_hydrate_prefetch: me(this.resumeHydratePrefetch),
    };
  }
  durations() {
    return io(this.phases, (e, r) => r !== "spawn_to_exec_ms" && this.phaseStarts[r] !== 0);
  }
  recordApiRequestSentFromSpawn() {
    if (this.apiRequestSentFromSpawnMs !== void 0) return;
    let e = Number.parseInt(process.env.CCR_SPAWN_TIMESTAMP_MS ?? "", 10);
    if (!Number.isFinite(e)) return;
    this.apiRequestSentFromSpawnMs = Date.now() - e;
  }
  consumeApiRequestSentFromSpawn() {
    if (this.apiRequestSentFromSpawnConsumed || this.apiRequestSentFromSpawnMs === void 0) return;
    return (
      (this.apiRequestSentFromSpawnConsumed = !0),
      {
        ms: this.apiRequestSentFromSpawnMs,
        warmSpareClaimed: this.warmSpareClaimed,
        flagFetchKick: this.flagFetchKick,
        timeOriginMs: K() ? void 0 : performance.timeOrigin,
      }
    );
  }
}
var Wka = new W(() => new b());
function a() {
  return Wka.of(F().host);
}
function cs(e, r, t) {
  a().recordPhase(e, r, t);
}
function R6r(e, r) {
  if (!s.CLAUDE_CODE_REMOTE) a().recordPhase(e, performance.now() - r, r);
}
function x6r(e, r) {
  a().recordHooksInitWait(e, r);
}
function Tge(e) {
  return a().getRecordedPhase(e);
}
function Zid() {
  a().recordSpawnToExec();
}
function P6r() {
  a().markWarmSpareClaimed();
}
function ead() {
  a().markSpareLoaded();
}
function tad(e) {
  a().markTurnBegan(e);
}
function nad() {
  a().notePluginFullLoad();
}
function oad() {
  a().noteUserContextBuild();
}
function rad() {
  return a().wasWarmSpareClaimed();
}
function sad(e) {
  a().markFlagFetchKick(e);
}
function iad() {
  return a().getFlagFetchKick();
}
function aad(e) {
  a().markWarmCacheKickAsks(e);
}
function lad(e) {
  a().markHooksInitSource(e);
}
function dad(e, r, t, n) {
  try {
    a().noteHooksInitOrigin(e, r, t, n);
  } catch (o) {
    i(Error("SessionStart hook origin not recorded", { cause: o }));
  }
}
function cad(e) {
  a().markResumeHooksWaitShadow(e);
}
function uad(e, r) {
  a().markPolicyAnswerReader(e, r);
}
function fad() {
  try {
    let e = a().readPolicyAnswer();
    return {
      ...(e && { policy_answer: e.answer }),
      ...(e?.reason && { policy_answer_reason: e.reason }),
    };
  } catch (e) {
    return (
      i(
        Error(
          "Could not work out whether policy_answer may go on a refused message's result, so that result goes without it",
          { cause: e },
        ),
      ),
      {}
    );
  }
}
function pad(e) {
  a().noteFlagFetchWait(e);
}
function mad() {
  return a().getFlagFetchWaitedMs();
}
function had(e) {
  a().noteSdkMcpDial(e);
}
function gad() {
  a().markHydratePrefetchSettled();
}
function yad(e, r) {
  a().markResumeHydratePrefetch(e, r);
}
function _ad(e) {
  a().markResumeTranscriptScan(e);
}
function _9s(e, r) {
  a().markResumeTranscriptReadAhead(e, r);
}
function Sad(e, r, t, n, o, u) {
  a().markResumeHydrateDelta(e, r, t, n, o, u);
}
function wad() {
  a().recordFirstMessageReadFromSpawn();
}
function bad() {
  a().recordInputReadyFromSpawn();
}
function kad() {
  return a().consume();
}
function O6r(e) {
  if (!eEd()) return;
  let r = a().telemetryFields();
  if (r === void 0) return;
  l("tengu_startup_timing", { ...r, site: p(e) });
}
function vad() {
  a().recordApiRequestSentFromSpawn();
}
function Ead() {
  return a().consumeApiRequestSentFromSpawn();
}
export {
  A6r,
  C6r,
  Wka,
  cs,
  R6r,
  x6r,
  Tge,
  Zid,
  P6r,
  ead,
  tad,
  nad,
  oad,
  rad,
  sad,
  iad,
  aad,
  lad,
  dad,
  cad,
  uad,
  fad,
  pad,
  mad,
  had,
  gad,
  yad,
  _ad,
  _9s,
  Sad,
  wad,
  bad,
  kad,
  O6r,
  vad,
  Ead,
};
