// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, nr, B, ye, K, Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { t, y, uln, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Bp } from "/$bunfs/root/chunk-16659z4r.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { Gt } from "/$bunfs/root/chunk-wk2fs3n6.js";
import H from "os";
function gsi() {
  for (let e of [process.env.CCR_SPAWN_TIMESTAMP_MS, process.env.CLAUDE_CODE_SPAWN_TIMESTAMP_MS]) {
    if (e === void 0 || e.trim() === "") continue;
    let o = Number.parseInt(e, 10);
    if (Number.isFinite(o)) return o;
  }
  return;
}
import { dirname as ae, join as z } from "path";
var Z = [
    "init_after_graceful_shutdown",
    "init_network_configured",
    "preAction_after_init",
    "preAction_after_migrations",
    "preAction_after_remote_settings",
    "action_handler_start",
    "action_before_mcp_policy_wait",
    "action_before_permission_context",
    "action_after_input_prompt",
    "action_before_setup",
    "action_after_policy_limits_cold_await",
    "action_after_setup",
    "action_commands_loaded",
    "action_mcp_configs_loaded",
    "action_before_listed_mods",
    "action_after_plugins_init",
    "before_validateForceLoginOrg",
    "before_connectMcp",
    "after_connectMcp_claudeai",
    "before_print_import",
    "after_print_import",
    "runHeadless_entry",
    "after_grove_check",
    "before_sandbox_init",
    "after_sandbox_init",
    "before_loadInitialMessages",
    "resume_load_entry",
    "resume_conversation_loaded",
    "resume_hooks_wait_ended",
    "resume_state_restored",
    "resume_worktree_restored",
    "resume_transcript_adopted",
    "loadInitialMessages_returned",
    "after_loadInitialMessages",
    "after_modelStrings",
    "before_runHeadlessStreaming",
    "stdin_listen_started",
    "initialize_handling_started",
    "initialize_after_workspace_trust",
    "initialize_before_reply",
  ],
  Q = new Set(Z);
function D(e) {
  return Q.has(e);
}
var NZr = "startup_mark";
var Qvd = 64;
var m = se({ writeLine: void 0, ended: !1, written: new Set() }, (e) => {
  (e.writeLine = void 0), (e.ended = !1), e.written.clear();
});
function Zvd(e) {
  if (m.ended || m.writeLine !== void 0) return;
  m.writeLine = e;
}
function mae(e) {
  if (m.writeLine === void 0) return;
  if (!D(e) || m.written.has(e)) return;
  m.written.add(e);
  try {
    m.writeLine(`{"type":"keep_alive","${NZr}":"${e}"}
`);
  } catch (o) {
    rco(),
      t(
        `The start-up mark report ended, because its writer threw: ${o instanceof Error && typeof o.message === "string" ? o.message : typeof o}`,
        { level: "error" },
      );
  }
}
function rco() {
  (m.writeLine = void 0), (m.ended = !0);
}
var I = null;
function xKe() {
  if (!I) I = Gt("perf_hooks").performance;
  return I;
}
function oTt(e) {
  return e.toFixed(3);
}
function ysi(e, o, r, i, _, d, c = "") {
  let n = i ? ` | RSS: ${wn(i.rss)}, Heap: ${wn(i.heapUsed)}` : "";
  return `[+${oTt(e).padStart(_)}ms] (+${oTt(o).padStart(d)}ms) ${r}${c}${n}`;
}
var A = s.CLAUDE_CODE_PROFILE_STARTUP,
  ee = 0.05,
  x = Math.random() < ee;
function eEd() {
  return x;
}
var te = A || x,
  b = "headless_";
class N {
  current = -1;
  turn0Marks = [];
  advance() {
    this.current++;
  }
}
var ne = new W(() => new N());
function v() {
  return ne.of(F().host);
}
function U() {
  return v().turn0Marks;
}
function oe() {
  let e = xKe(),
    o = e.getEntriesByType("mark");
  for (let r of o) if (r.name.startsWith(b)) e.clearMarks(r.name);
}
function _si() {
  if (!L()) return;
  let e = v();
  if ((e.advance(), oe(), xKe().mark(`${b}turn_start`), A))
    t(`[headlessProfiler] Started turn ${e.current}`);
}
function wk(e) {
  if ((mae(e), !L())) return;
  let o = xKe();
  if ((o.mark(`${b}${e}`), A)) t(`[headlessProfiler] Checkpoint: ${e} at ${o.now().toFixed(1)}ms`);
}
function Ssi() {
  if (!L()) return;
  let r = xKe()
    .getEntriesByType("mark")
    .filter((a) => a.name.startsWith(b));
  if (r.length === 0) return;
  let i = new Map();
  for (let a of r) {
    let p = a.name.slice(b.length);
    i.set(p, a.startTime);
  }
  let _ = i.get("turn_start");
  if (_ === void 0) return;
  let d = v(),
    c = d.current;
  if (A && c === 0)
    d.turn0Marks = r.map(({ name: a, startTime: p }) => ({ name: a, startTime: p }));
  let n = { turn_number: c };
  if (c === 0)
    for (let [a, [p, f]] of Object.entries({
      load_initial_messages_ms: ["before_loadInitialMessages", "after_loadInitialMessages"],
      system_prompt_ms: ["before_getSystemPrompt", "after_getSystemPrompt"],
      streaming_setup_ms: ["before_runHeadlessStreaming", "stdin_listen_started"],
      stdin_wait_ms: ["stdin_listen_started", "run_entry"],
      mcp_prewait_ms: ["before_mcp_prewait", "after_mcp_prewait"],
      grove_check_ms: ["before_grove_check", "after_grove_check"],
    })) {
      let u = i.get(p),
        S = i.get(f);
      if (u !== void 0 && S !== void 0 && S > u) n[a] = Math.round(S - u);
    }
  let M = i.get("system_message_yielded");
  if (M !== void 0 && c === 0) n.time_to_system_message_ms = Math.round(M);
  let g = i.get("query_started");
  if (g !== void 0) n.time_to_query_start_ms = Math.round(g - _);
  let T = i.get("first_chunk");
  if (T !== void 0) n.time_to_first_response_ms = Math.round(T - _);
  let E = i.get("api_request_sent");
  if (g !== void 0 && E !== void 0) n.query_overhead_ms = Math.round(E - g);
  let h = ie(r);
  if (h.length > 0) {
    n.query_round_count = h.length;
    let a = h.flatMap((f) => (f.overheadMs === void 0 ? [] : [f.overheadMs]));
    if (a.length > 0)
      (n.query_overhead_first_ms = a[0]),
        (n.query_overhead_max_ms = a.reduce((f, u) => Math.max(f, u))),
        (n.query_overhead_total_ms = a.reduce((f, u) => f + u, 0));
    let p = h[0]?.firstChunkAt;
    if (p !== void 0) n.time_to_first_response_first_round_ms = Math.round(p - _);
  }
  if (((n.checkpoint_count = r.length), s.CLAUDE_CODE_ENTRYPOINT))
    n.entrypoint = me(Bp()) ?? w("other");
  if (x) l("tengu_headless_latency", n);
  if (A) t(`[headlessProfiler] Turn ${c} metrics: ${y(n)}`);
}
function ie(e) {
  let o = [];
  for (let r of e) {
    let i = r.name.startsWith(b) ? r.name.slice(b.length) : r.name,
      _ = o.at(-1);
    if (i === "query_started") o.push({ startedAt: r.startTime });
    else if (_ !== void 0 && i === "api_request_sent") _.dispatchedAt ??= r.startTime;
    else if (_ !== void 0 && i === "first_chunk") _.firstChunkAt ??= r.startTime;
  }
  return o.map((r) => ({
    ...(r.dispatchedAt !== void 0 && { overheadMs: Math.round(r.dispatchedAt - r.startedAt) }),
    ...(r.firstChunkAt !== void 0 && { firstChunkAt: r.firstChunkAt }),
  }));
}
function L() {
  return te && ye() && !K();
}
var R = s.CLAUDE_CODE_PROFILE_STARTUP,
  _e = 0.005,
  J = Math.random() < _e,
  k = R || J;
class V {
  memorySnapshots = [];
  startupContext = {};
  bootstrapEntry = "cli";
  onceMarked = new Set();
  reported = !1;
  lateReported = !1;
  firstEmitPhases = new Set();
}
var ce = new W(() => new V());
function P() {
  return nr(ce);
}
var de = {
    import_time: ["cli_entry", "main_tsx_imports_loaded"],
    main_imports: ["cli_before_main_import", "main_tsx_entry"],
    cli_own_imports: ["cli_entry", "cli_before_prefetch_launches"],
    cli_prefetch_launch: ["cli_before_prefetch_launches", "cli_before_main_import"],
    mdm_keychain_await: ["preAction_start", "preAction_after_mdm"],
    init_time: ["init_function_start", "init_function_end"],
    init_safe_env: ["init_configs_enabled", "init_safe_env_vars_applied"],
    init_network: ["init_after_remote_settings_check", "init_network_configured"],
    init_tail: ["init_network_configured", "init_function_end"],
    init_preconnect: ["init_before_preconnect", "init_after_preconnect"],
    init_git_bash_probe: ["init_before_shell_detect", "init_git_bash_probed"],
    init_powershell_probe: ["init_git_bash_probed", "init_after_shell_detect"],
    settings_time: ["eagerLoadSettings_start", "eagerLoadSettings_end"],
    tools_loaded: ["init_function_end", "action_tools_loaded"],
    preaction_tail: ["init_function_end", "action_handler_start"],
    action_prologue: ["action_handler_start", "action_after_input_prompt"],
    action_setup_span: ["action_after_input_prompt", "action_after_setup"],
    setup_uds_messaging: ["setup_uds_start", "setup_uds_end"],
    setup_uds_import: ["setup_uds_start", "setup_uds_imported"],
    setup_uds_dir: ["setup_uds_imported", "uds_inbox_dir_ready"],
    setup_uds_listen: ["uds_inbox_dir_ready", "uds_inbox_listening"],
    setup_uds_publish: ["uds_inbox_listening", "uds_inbox_key_published"],
    mcp_configs: ["action_tools_loaded", "action_mcp_configs_loaded"],
    commands_load: ["action_tools_loaded", "action_commands_loaded"],
    model_catalog: ["action_commands_loaded", "action_model_catalog_decided"],
    model_resolve: ["action_model_catalog_decided", "action_model_resolved"],
    client_data_and_screens: ["action_model_resolved", "action_after_setup_screens"],
    mcp_configs_read: ["action_after_setup_screens", "action_mcp_configs_read"],
    mcp_policy_wait: ["action_mcp_configs_read", "action_mcp_policy_waited"],
    plugins_init: ["action_mcp_configs_loaded", "action_after_plugins_init"],
    headless_setup: ["action_after_plugins_init", "before_validateForceLoginOrg"],
    force_login_org: ["before_validateForceLoginOrg", "before_connectMcp"],
    mcp_connect: ["before_connectMcp", "after_connectMcp_claudeai"],
    mcp_connect_user: ["before_mcp_connect_user", "after_mcp_connect_user"],
    mcp_connect_connector: ["before_mcp_connect_connector", "after_mcp_connect_connector"],
    growthbook_init: ["before_growthbook_init", "after_growthbook_init"],
    prewait: ["after_connectMcp_claudeai", "after_print_import"],
    sandbox_init: ["before_sandbox_init", "after_sandbox_init"],
    load_initial_messages: ["before_loadInitialMessages", "after_loadInitialMessages"],
    process_user_input: ["before_processUserInput", "after_processUserInput"],
    mods_register: ["mods_register_start", "mods_register_end"],
    mods_hooks_load: ["mods_hooks_load_start", "mods_hooks_load_end"],
    mods_session_start: ["mods_session_start_start", "mods_session_start_end"],
    total_time: ["cli_entry", "main_after_run"],
  },
  pe = new Set([
    "total_time",
    "main_imports",
    "mdm_keychain_await",
    "init_safe_env",
    "init_network",
    "init_tail",
    "init_preconnect",
    "init_git_bash_probe",
    "init_powershell_probe",
    "mcp_connect_user",
    "mcp_connect_connector",
    "growthbook_init",
    "preaction_tail",
    "action_prologue",
    "action_setup_span",
    "setup_uds_messaging",
    "setup_uds_import",
    "setup_uds_dir",
    "setup_uds_listen",
    "setup_uds_publish",
    "cli_own_imports",
    "cli_prefetch_launch",
    "commands_load",
    "model_catalog",
    "model_resolve",
    "client_data_and_screens",
    "mcp_configs_read",
    "mcp_policy_wait",
    "mods_register",
    "mods_hooks_load",
    "mods_session_start",
  ]);
if (k) Cs("profiler_initialized");
var q = k ? Date.now() : void 0,
  O = k ? Math.round(process.uptime() * 1000) : void 0;
function a6(e) {
  if (!k) return;
  Object.assign(P().startupContext, e);
}
function mFa() {
  return Boolean(k);
}
function hFa() {
  return P().bootstrapEntry;
}
function Cs(e, { once: o = !1 } = {}) {
  if ((mae(e), !k)) return !1;
  let { onceMarked: r, memorySnapshots: i } = P();
  if (o) {
    if (r.has(e)) return !1;
    r.add(e);
  }
  if ((xKe().mark(e), R)) i.push(process.memoryUsage());
  return !0;
}
function G({ memorySnapshots: e }) {
  if (!R) return "Startup profiling not enabled";
  let r = xKe().getEntriesByType("mark");
  if (r.length === 0) return "No profiling checkpoints recorded";
  let i = [];
  i.push("=".repeat(80)), i.push("STARTUP PROFILING REPORT"), i.push("=".repeat(80)), i.push("");
  let _ = 0;
  for (let [c, n] of r.entries())
    i.push(ysi(n.startTime, n.startTime - _, n.name, e[c], 8, 7)), (_ = n.startTime);
  let d = r.at(-1);
  return (
    i.push(""),
    i.push(`Total startup time: ${oTt(d?.startTime ?? 0)}ms`),
    i.push("=".repeat(80)),
    i.join(`
`)
  );
}
function sco() {
  let e = P();
  if (e.reported) {
    if (!e.lateReported) (e.lateReported = !0), j({ late: !0 }), Y(e);
    return;
  }
  (e.reported = !0), j({ late: !1 }), Y(e);
}
function Y(e) {
  if (!R) return;
  let o = fe(),
    r = ae(o);
  re().mkdirSync(r), uln(o, G(e), { encoding: "utf8", flush: !0 });
  let d = xKe().getEntriesByType("mark");
  uln(
    ue(),
    JSON.stringify(
      {
        metadata: X(e, { late: !1 }) ?? {},
        marks: d.map((c) => ({ name: c.name, startTime: c.startTime })),
        memory: e.memorySnapshots,
        nodeBootMs: O,
        headlessTurn0Marks: U(),
      },
      null,
      2,
    ),
    { encoding: "utf8", flush: !0 },
  ),
    t("Startup profiling report:"),
    t(G(e));
}
function fe() {
  return z(ot(), "startup-perf", `${B()}.txt`);
}
function ue() {
  return z(ot(), "startup-perf", `${B()}.json`);
}
function X({ firstEmitPhases: e, startupContext: o }, { late: r }) {
  let _ = xKe().getEntriesByType("mark");
  if (_.length === 0) return null;
  let d = new Map();
  for (let a of _) d.set(a.name, a.startTime);
  let c = d.get("main_after_run"),
    n = {},
    M = 0,
    g = 0;
  for (let [a, [p, f]] of Object.entries(de)) {
    if (r && e.has(a)) continue;
    let u = d.get(p),
      S = d.get(f);
    if (u !== void 0 && S !== void 0) {
      let C = Math.round(S - u);
      if (((n[`${a}_ms`] = C), M++, !r)) e.add(a);
      if (!pe.has(a) && (c === void 0 || S <= c)) g += C;
    }
  }
  if (r) {
    if (M === 0) return null;
    n.late = !0;
  } else n.late = !1;
  let T = n.total_time_ms;
  if (typeof T === "number") n.gap_unaccounted_ms = Math.max(0, T - g);
  (n.free_mem_mb = Math.round(H.freemem() / 1048576)),
    (n.load_avg_1m = Math.round((H.loadavg()[0] ?? 0) * 100) / 100),
    (n.checkpoint_count = _.length);
  let E = s.CLAUDE_CODE_REMOTE_SESSION_ID;
  if (E) n.ccr_session_id = Ce(E);
  if (O !== void 0) n.node_boot_ms = O;
  let h = gsi();
  if (h !== void 0 && q !== void 0) n.spawn_to_first_checkpoint_ms = Math.round(q - h);
  return (Object.assign(n, o), n);
}
function j({ late: e } = { late: !1 }) {
  if (!J || Ed()) return;
  let o = X(P(), { late: e });
  if (o === null) return;
  l("tengu_startup_perf", o);
}
export { gsi, NZr, Qvd, Zvd, mae, rco, xKe, oTt, ysi, eEd, _si, wk, Ssi, a6, mFa, hFa, Cs, sco };
