// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, lr, ny, We, r_ } from "/$bunfs/root/chunk-j1694q4f.js";
import { GUe } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { W_n, gG } from "/$bunfs/root/chunk-80fdvzwc.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ar, o_ } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { hPe, KP, RL, $A } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { dvt, ht, bt, ja, Evt, S, aw, Lu, qw, Zm } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ii } from "/$bunfs/root/chunk-wzbbvanm.js";
import { GRd } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { hu, ZXe } from "/$bunfs/root/chunk-km97xqf9.js";
import { pR } from "/$bunfs/root/chunk-2an4mg8z.js";
import { hr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Uo, Py } from "/$bunfs/root/chunk-we8hdwty.js";
import { MQn } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { aid } from "/$bunfs/root/chunk-6n9e6neq.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { wt, fm } from "/$bunfs/root/chunk-e94tej22.js";
import { cs, kad, O6r } from "/$bunfs/root/chunk-qfz87zr9.js";
import { zw } from "/$bunfs/root/chunk-bnbk8hg2.js";
import { ufa } from "/$bunfs/root/chunk-h4ftnyhr.js";
import { o4e } from "/$bunfs/root/chunk-39vbs1zh.js";
import { Ole } from "/$bunfs/root/chunk-8ajmkrb9.js";
import { Ade } from "/$bunfs/root/chunk-q9xwz36y.js";
import { RS } from "/$bunfs/root/chunk-zm88j3pk.js";
import { VC } from "/$bunfs/root/chunk-t3j4zcrq.js";
import { gg } from "/$bunfs/root/chunk-8t269xcn.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { rm } from "/$bunfs/root/chunk-g9vxew3r.js";
import { randomUUID as A } from "crypto";
var m = 6,
  p = 32,
  g = f(() => u({ text: o().optional() }));
function I(e) {
  let n = g().safeParse(e);
  if (!n.success || n.data.text === void 0) return null;
  let d = c(n.data.text);
  return d.length > 0 ? d : null;
}
function uCi(e, n, d) {
  let l = aid("footer_indicator_", bt(n), n);
  for (let a of [e, l])
    if (a !== void 0) {
      let r = c(a);
      if (r.length > 0) return r;
    }
  return I(d);
}
function mys() {
  let e = uCi(s.CLAUDE_CODE_FOOTER_INDICATOR, ht(), qw()?.footer_indicator);
  return e === null ? void 0 : { text: e };
}
function c(e) {
  let n = o_(ar(e))
    .replace(/[\x00-\x1f\x7f-\x9f]/g, "")
    .trim();
  return Ot(ne(n, p), m);
}
function hys() {
  try {
    return Me.isSandboxingEnabled();
  } catch (e) {
    return (
      t(`sandbox_enabled is reported as unknown: the read threw (${GUe(e)})`, { level: "error" }),
      "unknown"
    );
  }
}
function Jbo(e) {
  return e === wt ? fm : e;
}
var fCi = "interrupt_receipt_v1",
  pCi = "msg_lifecycle_v1",
  y = "request_marker_lists_v1",
  gil = "lifecycle_wakeup_source_v1",
  T = "interrupt_cancel_queued_v1",
  b = "interrupt_requeue_taken_v1",
  mCi = "interrupt_send_now_v1",
  yil = "background_tasks_moves_bash_v1",
  _il = "task_list_restore_v1",
  Sil = "task_list_restored_v1";
var wil = "mcp_read_resource_v1",
  bil = "read_file_as_written_v1",
  cpr = "read_file_live_reply_v1",
  kil = "agent_messages_v1",
  vil = "mcp_tool_ui_meta_v1",
  Eil = "reply_gate_policy_v1",
  Til = "reply_gate_policy_disabled_v1",
  Ail = "reply_gate_policy_refused_v1",
  h = "mcp_call_result_not_for_model_v1";
function upr(e) {
  return !e.redactsWhatItPersists && !e.isRemoteTransport;
}
var C = "mcp_call_check_permissions_v1";
function hCi(e) {
  return upr(e) && S("tengu_quiet_turnstile", !0);
}
var P = "mcp_call_soft_error_result_v1";
function fpr(e) {
  return [...(upr(e) ? [h, P] : []), ...(hCi(e) ? [C] : [])];
}
function ppr(e) {
  return e.isRemoteTransport || e.redactsWhatItPersists ? [] : [GRd];
}
var v = "reload_plugins_refuse_if_busy_v1";
function mpr(e) {
  return e.isRemoteTransport || e.redactsWhatItPersists ? [] : [v];
}
function Cil(e) {
  return !e.isRemoteTransport && !e.redactsWhatItPersists && s.CLAUDE_CODE_REMOTE !== !0;
}
var L = "get_usage_detached_v1";
function hpr(e) {
  return e.isRemoteTransport || e.redactsWhatItPersists ? [] : [L];
}
var gpr = "start_shell_task_v1";
function Qbo(e) {
  return pR() && e.some((n) => mt(n, Ee)) && E() === "linux" && !gg() && S("tengu_mossy_lathe", !0);
}
var Ril = "mcp_status_no_config_v1",
  gCi = "ui_surface_v1",
  xil = "ui_pane_widget_v1",
  Pil = "prompts_screened_v1",
  yCi = "ui_hooked_v1",
  Oil = "panel_mode_leaves_asks_v1",
  Zbo = "ask_user_question_unanswered_v1";
function Iil() {
  return [];
}
var Mil = "withdrawn_files_note_v2",
  Dil = "withdrawn_tools_v1",
  Lil = "slash_words_join_v1",
  Hil = "silent_resend_files_v1",
  Nil = [fCi, T, mCi, b, pCi, y, Zbo];
function gys(e) {
  let n = ZXe(e.manifest.version);
  return { name: e.name, path: e.path, source: e.source, ...(n && { version: n }) };
}
function ESe() {
  try {
    return Py() || Uo("hipaa");
  } catch (e) {
    return (i(e), !0);
  }
}
function eko() {
  let e = hr(),
    n;
  if (aw()) {
    if (((n = { auto: Lu() }), hPe())) n.team = KP();
  }
  let d;
  d = import.meta.require("/$bunfs/root/chunk-5sdeq5tz.js").getUdsMessagingSocketPath();
  let l = B();
  return {
    cwd: ii() ?? "",
    sessionId: l,
    apiKeySource: Evt(),
    betas: ny(),
    outputStyle: e?.outputStyle ?? gG,
    analyticsDisabled: Zm(),
    productFeedbackDisabled: !Pn("allow_product_feedback"),
    sandboxEnabled: hys(),
    servedByAnthropic:
      We() || dvt() !== void 0 || ja() || MQn.get()?.isHooked() === !0 || RS()
        ? void 0
        : !s.ANTHROPIC_UNIX_SOCKET && VC() && !Ole(),
    memoryPaths: n,
    scratchpadPath: RL() ? ($A(l) ?? void 0) : void 0,
    originalCwd: ESe() ? void 0 : (lr() ?? void 0),
    messagingSocketPath: d,
    workerEpoch: zw() || W_n() ? s.CLAUDE_CODE_WORKER_EPOCH : void 0,
    powerShellPath: E() === "windows" ? ufa() : void 0,
    footerIndicator: mys(),
  };
}
function ypr() {
  let e = eko(),
    n = r_();
  return {
    cwd: n?.directory?.path ?? n?.expected ?? "",
    sessionId: e.sessionId,
    apiKeySource: e.apiKeySource,
    betas: void 0,
    outputStyle: e.outputStyle,
    analyticsDisabled: e.analyticsDisabled,
    productFeedbackDisabled: e.productFeedbackDisabled,
    sandboxEnabled: void 0,
    servedByAnthropic: e.servedByAnthropic,
    memoryPaths: void 0,
    scratchpadPath: void 0,
    originalCwd: void 0,
    messagingSocketPath: void 0,
    workerEpoch: e.workerEpoch,
    powerShellPath: void 0,
    footerIndicator: We() ? void 0 : e.footerIndicator,
  };
}
function Jfn(e) {
  let n = new Set(e.mcpClients.map((r) => r.name)),
    d = e.mcpServerErrors.filter((r) => !n.has(r.name)),
    l = e.commands
      .filter((r) => r.userInvocable !== !1 && r.terminalOriented === !0)
      .map((r) => r.name),
    a = {
      type: "system",
      subtype: "init",
      cwd: e.cwd,
      session_id: e.sessionId,
      tools: e.tools.map((r) => Jbo(r.name)),
      mcp_servers: e.mcpClients.map((r) => ({
        name: r.name,
        status: o4e(r.type),
        ...(r.source !== void 0 && { source: r.source }),
      })),
      model: e.model,
      permissionMode: hu(e.permissionMode),
      slash_commands: e.commands.filter((r) => r.userInvocable !== !1).map((r) => r.name),
      ...(l.length > 0 && { terminal_slash_commands: l }),
      apiKeySource: e.apiKeySource,
      betas: e.betas,
      claude_code_version: {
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
      output_style: e.outputStyle,
      agents: e.agents.filter(Ade).map((r) => r.agentType),
      skills: rm(e.skills, (r) => r.name)
        .filter((r) => r.userInvocable !== !1 && !r.rowFromHost)
        .map((r) => r.name),
      plugins: e.plugins.map(gys),
      ...(e.pluginErrors.length > 0 && { plugin_errors: e.pluginErrors.map((r) => ({ ...r })) }),
      ...(e.pluginWarnings.length > 0 && {
        plugin_warnings: e.pluginWarnings.map((r) => ({ ...r })),
      }),
      ...(e.capabilities && { capabilities: [...e.capabilities] }),
      ...(d.length > 0 && { mcp_server_errors: d.map((r) => ({ ...r })) }),
      analytics_disabled: e.analyticsDisabled,
      product_feedback_disabled: e.productFeedbackDisabled,
      ...(e.servedByAnthropic !== void 0 && { served_by_anthropic: e.servedByAnthropic }),
      uuid: A(),
    };
  if (e.sandboxEnabled !== void 0) a.sandbox_enabled = e.sandboxEnabled;
  if (e.memoryPaths) a.memory_paths = { ...e.memoryPaths };
  if (e.scratchpadPath !== void 0) a.scratchpad_path = e.scratchpadPath;
  if (e.originalCwd !== void 0) a.original_cwd = e.originalCwd;
  if (e.additionalDirectories !== void 0) a.additional_directories = [...e.additionalDirectories];
  if (e.syncedSkillsPath !== void 0) a.synced_skills_path = e.syncedSkillsPath;
  if (e.workerEpoch !== void 0 && e.workerEpoch >= 1) a.worker_epoch = e.workerEpoch;
  if (e.messagingSocketPath !== void 0) a.messaging_socket_path = e.messagingSocketPath;
  if (
    ((a.fast_mode_state = e.fastModeState),
    (a.fast_mode_disabled_reason = e.fastModeDisabledReason),
    e.footerIndicator)
  )
    a.footer_indicator = { ...e.footerIndicator };
  if (e.effort !== void 0) a.effort = e.effort;
  if (e.perTurnEffortActive !== void 0) a.per_turn_effort_active = e.perTurnEffortActive;
  if (e.ultrathinkAvailable !== void 0) a.ultrathink_available = e.ultrathinkAvailable;
  if (e.ultrathinkTypedRaises !== void 0) a.ultrathink_typed_raises = e.ultrathinkTypedRaises;
  if (e.viewMode !== void 0) a.view_mode = e.viewMode;
  if (e.powerShellPath !== void 0) a.powershell_path = e.powerShellPath;
  if (e.droppedAdministratorRoute?.length)
    a.host_dropped_env = [{ source: "policySettings", names: [...e.droppedAdministratorRoute] }];
  if (e.mcpServersDeniedByName?.length)
    a.mcp_servers_denied_by_name = [...e.mcpServersDeniedByName];
  if (e.mcpServersLeftOutByLock?.length)
    a.mcp_servers_left_out_by_lock = [...e.mcpServersLeftOutByLock];
  return a;
}
function _pr(e, n) {
  cs("init_emit_ms", performance.now() - n, n), O6r("first_init");
  let d = kad();
  if (d) e.startup_timing = d;
}
export {
  uCi,
  mys,
  hys,
  Jbo,
  fCi,
  pCi,
  gil,
  mCi,
  yil,
  _il,
  Sil,
  wil,
  bil,
  cpr,
  kil,
  vil,
  Eil,
  Til,
  Ail,
  upr,
  hCi,
  fpr,
  ppr,
  mpr,
  Cil,
  hpr,
  gpr,
  Qbo,
  Ril,
  gCi,
  xil,
  Pil,
  yCi,
  Oil,
  Zbo,
  Iil,
  Mil,
  Dil,
  Lil,
  Hil,
  Nil,
  gys,
  ESe,
  eko,
  ypr,
  Jfn,
  _pr,
};
