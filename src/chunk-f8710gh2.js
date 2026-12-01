// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import {
  h7,
  Q9e,
  bt,
  S,
  N$,
  Clt,
  Vgd,
  Xgd,
  Zm,
  z4,
  Uyd,
  cti,
  Qao,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ve, Sa } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Sd } from "/$bunfs/root/chunk-3az1ma9k.js";
import { rF, _Z } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { Ine } from "/$bunfs/root/chunk-fsz9bxdd.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { Kt } from "/$bunfs/root/chunk-h56r03bj.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { createHash as N } from "crypto";
import { ADDRCONFIG as z, promises as B } from "dns";
import { Resolver as H } from "dns/promises";
import { gzipSync as j } from "zlib";
function GJs({ maxBatchSize: e, getFlushIntervalMs: _, post: n }) {
  let r = [],
    o = null;
  async function u() {
    if (r.length === 0) return;
    let f = r;
    (r = []), await n(f);
  }
  function l() {
    if (o) clearTimeout(o), (o = null);
  }
  function g() {
    u().catch(() => {});
  }
  function T() {
    if (o) return;
    o = setTimeout(() => {
      (o = null), g();
    }, _()).unref();
  }
  return {
    enqueue(f) {
      if ((r.push(f), r.length >= e)) l(), g();
      else T();
    },
    flush: u,
    async shutdown() {
      l(), await u();
    },
    drainForTesting() {
      l();
      let f = r;
      return ((r = []), f);
    },
  };
}
var v = "https://http-intake.logs.us5.datadoghq.com/api/v2/logs",
  zJs = "pubea5604404508cdd34afb69e6f42a05bc",
  q = 15000,
  G = 100,
  K = 5000,
  E = 300000,
  x = [
    ["tengu_stream_loop_exited_after_watchdog", new Set(["model", "exit_delay_ms", "exit_path"])],
    ["tengu_streaming_error", new Set(["error_type"])],
    [
      "tengu_streaming_idle_timeout",
      new Set([
        "model",
        "timeout_ms",
        "tier",
        "bytes_received_before_stall",
        "time_to_first_byte_ms",
        "body_read_pending",
        "slept_ms",
      ]),
    ],
    ["tengu_streaming_watchdog_retry", new Set(["model", "retry_attempt", "after_thinking_only"])],
    [
      "tengu_thinking_signature_strip_retry",
      new Set(["model", "query_source", "stripped_signed_count", "stripped_unsigned_count"]),
    ],
    ["tengu_tool_input_json_parse_fail", new Set(["inputLen"])],
  ],
  L = [
    [
      "tengu_repl_script_end",
      new Set([
        "outcome",
        "lane",
        "durationMs",
        "innerCallCount",
        "innerExecutedCount",
        "innerErrorCount",
        "innerDeclinedCount",
        "permissionMode",
        "hookContinueFalse",
        "path",
      ]),
    ],
  ],
  V = new Set([
    "tengu_feature_ok",
    "tengu_feature_bad",
    "tengu_feature_sad",
    "tengu_teleport_menu",
    "tengu_teleport_permission_mode_refused",
    "tengu_tether_decision",
    "tengu_tether_live_outcome",
    "tengu_tether_echo_audit",
    "tengu_tether_unrecognised_400",
    "chrome_bridge_connection_succeeded",
    "chrome_bridge_connection_failed",
    "chrome_bridge_disconnected",
    "chrome_bridge_tool_call_completed",
    "chrome_bridge_tool_call_disconnected",
    "chrome_bridge_tool_call_error",
    "chrome_bridge_tool_call_lost",
    "chrome_bridge_tool_call_started",
    "chrome_bridge_tool_call_timeout",
    "tengu_api_error",
    "tengu_api_fallback_last_resort",
    "tengu_api_no_response_timeout",
    "tengu_api_success",
    "tengu_upload_ahead",
    "tengu_typing_spell",
    "tengu_typing_cache_warm",
    "tengu_container_cache_warm",
    "tengu_slow_prompt_hook",
    "tengu_artifact_disabled_session",
    "tengu_artifact_reject_breaker",
    "tengu_artifact_tool_recovered",
    "tengu_artifact_tool_withheld",
    "tengu_auto_mode_context_withheld",
    "tengu_auto_mode_decision",
    "tengu_auto_mode_local_classifier_call",
    "tengu_auto_mode_local_classifier_switched_off",
    "tengu_auto_mode_simulation_mark_wrong",
    "tengu_auto_mode_denial_limit_exceeded",
    "tengu_auto_mode_destructive_mcp_rule_allow",
    "tengu_auto_mode_fallback_to_ask",
    "tengu_auto_mode_malformed_tool_input",
    "tengu_auto_mode_reissue_exempt",
    "tengu_auto_mode_bash_prescreen_retry",
    "tengu_auto_mode_env_onboarding_accept",
    "tengu_auto_mode_env_onboarding_dismiss",
    "tengu_auto_mode_env_onboarding_later",
    "tengu_auto_mode_env_onboarding_shown",
    "tengu_auto_mode_outcome",
    "tengu_auto_mode_setup_wizard_answers",
    "tengu_auto_mode_setup_wizard_resolved",
    "tengu_auto_mode_setup_wizard_shown",
    "tengu_auto_mode_subsequent_approval",
    "tengu_bridge_token_absence_classified",
    "tengu_insights_auto_mode_recommendation",
    "tengu_brief_mode_enabled",
    "tengu_brief_mode_toggled",
    "tengu_brief_send",
    "tengu_cancel",
    "tengu_compact_after_prompt_too_long",
    "tengu_compact_failed",
    "tengu_copper_lantern",
    "tengu_deferred_tools_pool_change",
    "tengu_mcp_instructions_pool_change",
    "tengu_exit",
    "tengu_flicker",
    "tengu_headless_mcp_first_turn_join",
    "tengu_headless_mcp_launch_named_wait",
    "tengu_headless_mcp_prewait",
    "tengu_init",
    "tengu_mcp_degraded",
    "tengu_mcp_drive_file_reference_upload",
    "tengu_mcp_drive_file_reference_availability",
    "tengu_mcp_gmail_attachment_delivered",
    "tengu_mcp_gmail_attachment_not_saved",
    "tengu_mcp_gmail_attachment_used",
    "tengu_mcp_gmail_attachment_used_by_read",
    "tengu_mcp_gmail_attachment_used_by_shell",
    "tengu_mcp_gmail_attachment_used_by_send",
    "tengu_mcp_gmail_attachment_used_by_other",
    "tengu_mcp_gmail_get_message_not_read",
    "tengu_mcp_gmail_attachment_not_read",
    "tengu_mcp_gmail_file_reference_upload",
    "tengu_mcp_m365_file_reference_upload",
    "tengu_mcp_m365_read",
    "tengu_mcp_m365_read_retyped_likely",
    "tengu_mcp_m365_file_ask_availability",
    "tengu_mcp_m365_file_used",
    "tengu_mcp_m365_file_used_by_read",
    "tengu_mcp_m365_file_used_by_shell",
    "tengu_mcp_m365_file_used_by_send",
    "tengu_mcp_m365_file_used_by_other",
    "tengu_mcp_drive_download_kept_in_conversation",
    "tengu_mcp_drive_download_saved_as_text",
    "tengu_mcp_drive_download_cut_not_saved",
    "tengu_mcp_drive_download_save_failed",
    "tengu_mcp_drive_download_not_read_over_cap",
    "tengu_mcp_drive_download_not_read_malformed",
    "tengu_mcp_drive_download_retyped_likely",
    "tengu_mcp_drive_direct_download",
    "tengu_mcp_drive_direct_download_file",
    "tengu_mcp_first_tools_list",
    "tengu_mcp_list_changed",
    "tengu_mcp_listen_reopen",
    "tengu_mcp_message_stream_outcome",
    "tengu_mcp_listing_prior_rejected",
    "tengu_mcp_project_servers_approved",
    "tengu_mcp_sdk_generation",
    "tengu_mcp_server_connection_failed",
    "tengu_mcp_server_connection_succeeded",
    "tengu_mcp_tools_refreshed_mid_turn",
    "tengu_mcp_tripwire",
    "tengu_model_catalog_compare",
    "tengu_model_fallback_triggered",
    "tengu_live_model_switch",
    "tengu_refusal_fallback_triggered",
    "tengu_refusal_fallback_prompt_shown",
    "tengu_refusal_fallback_prompt_choice",
    "tengu_refusal_fallback_preference_prompt",
    "tengu_refusal_fallback_setting_changed",
    "tengu_refusal_fallback_suppressed",
    "tengu_refusal_fallback_dialog_suppressed",
    "tengu_refusal_fallback_supersedes",
    "tengu_refusal_fallback_route_declined",
    "tengu_refusal_fallback_notice_collapsed",
    "tengu_convolute_arcades_retry",
    "tengu_convolute_arcades_retry_outcome",
    "tengu_rotunda_pennant_applied",
    "tengu_rotunda_pennant_malformed",
    "tengu_rotunda_pennant_strip",
    "tengu_rotunda_pennant_credit_echoed",
    "tengu_rotunda_pennant_tools",
    "tengu_rotunda_pennant_chain_exhausted",
    "tengu_rotunda_pennant_esc",
    "tengu_refusal_retraction_evicted",
    "tengu_refusal_retraction_late_drop",
    "tengu_refusal_retraction_orphan_tool_result",
    "tengu_refusal_retraction_truncation_harvest",
    "tengu_refusal_retraction_unauthenticated_signal",
    "tengu_propose_skills",
    "tengu_propose_skills_kept_lines",
    "tengu_propose_skills_read_check",
    "tengu_oauth_error",
    "tengu_oauth_success",
    "tengu_oauth_token_refresh_failure",
    "tengu_oauth_token_refresh_success",
    "tengu_oauth_token_refresh_lock_acquiring",
    "tengu_oauth_token_refresh_lock_acquired",
    "tengu_oauth_token_refresh_starting",
    "tengu_oauth_token_refresh_lock_releasing",
    "tengu_oauth_token_refresh_lock_released",
    "tengu_oauth_token_refresh_lock_dead_holder_takeover",
    "tengu_policy_limits_cache_state_at_first_prompt",
    "tengu_policy_limits_fetch",
    "tengu_policy_limits_verdict_recovered",
    "tengu_projects_write_text_in_view",
    "tengu_ptl_surfaced_to_user",
    "tengu_query_error",
    "tengu_remote_tool_targets",
    "tengu_remote_tool_forward",
    "tengu_remote_tool_serve",
    "tengu_remote_tool_restart_adoption",
    "tengu_remote_tool_restart_adoption_dropped",
    "tengu_remote_tool_restart_adoption_unroutable",
    "tengu_remote_tool_verdict_hold",
    "tengu_remote_stream_regained",
    "tengu_sdk_oauth_refresh_unfulfilled",
    "tengu_rc_pill_clicked",
    "tengu_ranch_rc_shown",
    "tengu_ranch_rc_link_shown",
    "tengu_ccr_init_park_report",
    "tengu_orphaned_permission_applied",
    "tengu_orphaned_permission_closed_unrun",
    "tengu_orphaned_permission_unapplied_turn_end",
    "tengu_orphaned_permission_unapplied_turn_resumed",
    "tengu_turn_handoff_run",
    "tengu_turn_handoff_flag_wait",
    "tengu_turn_handoff_files_by_name",
    "tengu_turn_handoff_files_by_name_refresh",
    "tengu_turn_handoff_carried_writes",
    "tengu_turn_handoff_expired",
    "tengu_rewind_conversation_expired",
    "tengu_pending_action_republished",
    "tengu_resume_interrupted_turn",
    "tengu_resume_parked_permission",
    "tengu_resume_rescue_yield",
    "tengu_resume_stale_prompt_cancel",
    "tengu_resume_stale_turn_suppressed",
    "tengu_unattended_start",
    "tengu_request_user_dialog_implicit_cancel",
    "tengu_request_user_dialog_late_answer",
    "tengu_request_user_dialog_left_up",
    "tengu_request_user_dialog_requires_action",
    "tengu_request_user_dialog_response_ignored",
    "tengu_request_user_dialog_timeout",
    "tengu_chrome_setup_offered",
    "tengu_review_remote_teleport_failed",
    "tengu_supported_dialog_kinds_restored",
    "tengu_sdk_init_handshake",
    "tengu_sdk_mcp_false_unavailable",
    "tengu_sdk_result",
    "tengu_shutdown_pending_state",
    "tengu_sdk_schema_violation",
    "tengu_sdk_session_crash",
    "tengu_sdk_stall",
    "tengu_sdk_ttft",
    "tengu_session_file_read",
    "tengu_started",
    ...x.map(([e]) => e),
    ...L.map(([e]) => e),
    "tengu_tool_use_error",
    "tengu_tool_use_granted_in_prompt_permanent",
    "tengu_transcript_write_failed",
    "tengu_transcript_writer_recovered",
    "tengu_persistence_suppressed",
    "tengu_tool_use_granted_in_prompt_temporary",
    "tengu_tool_use_not_loaded",
    "tengu_tool_use_not_loaded_check_failed",
    "tengu_tool_use_rejected_in_prompt",
    "tengu_tool_use_success",
    "tengu_bash_tool_command_executed",
    "tengu_bash_tool_command_failed",
    "tengu_background_shell_settled",
    "tengu_uncaught_exception",
    "tengu_uncaught_exception_loop",
    "tengu_unhandled_rejection",
    "tengu_voice_recording_started",
    "tengu_voice_toggled",
    "tengu_vscode_sdk_stream_ended_no_result",
    "tengu_team_mem_sync_started",
    "tengu_timer",
    "tengu_bg_adopt",
    "tengu_bg_agent_action",
    "tengu_bg_agent_dispatch",
    "tengu_bg_agent_notification",
    "tengu_bg_agent_terminal",
    "tengu_bg_attach",
    "tengu_bg_attach_first_frame",
    "tengu_bg_attach_legacy_autorespawn",
    "tengu_bg_attach_outcome",
    "tengu_bg_classify",
    "tengu_bg_daemon_cold_start_ask",
    "tengu_bg_daemon_cold_start_ask_answer",
    "tengu_bg_daemon_install",
    "tengu_bg_daemon_service_poll_fallthrough",
    "tengu_bg_daemon_service_stale_exec",
    "tengu_bg_daemon_spawn_failed",
    "tengu_bg_daemon_wmi_fallback",
    "tengu_bg_daemon_zombie_false_positive",
    "tengu_bg_daemon_zombie_restart",
    "tengu_bg_dispatch",
    "tengu_bg_dispatch_fallback",
    "tengu_bg_dispatch_low_mem",
    "tengu_bg_dispatch_rescued",
    "tengu_bg_dispatch_sigkill_escalate",
    "tengu_bg_dispatch_stale_drop",
    "tengu_bg_exec_no_lastline",
    "tengu_bg_killjob_ctrl_fallback",
    "tengu_bg_orphan_reap",
    "tengu_bg_proto_mismatch",
    "tengu_bg_pty_unavailable",
    "tengu_bg_reply_outcome",
    "tengu_bg_respawn",
    "tengu_bg_respawn_downgrade_refused",
    "tengu_bg_respawn_exhausted",
    "tengu_bg_respawn_resume_conflict",
    "tengu_bg_prewarm_burst",
    "tengu_bg_respawn_stale",
    "tengu_bg_respawn_unconfirmed_bail",
    "tengu_bg_retired",
    "tengu_bg_roster_parse_failed",
    "tengu_bg_skew_nudge",
    "tengu_bg_spare_claim",
    "tengu_bg_spare_claim_fail",
    "tengu_bg_spare_spawn",
    "tengu_bg_worker_exit",
    "tengu_bg_worker_spawn",
    "tengu_daemon_config_reload",
    "tengu_daemon_exit",
    "tengu_daemon_idle_exit",
    "tengu_daemon_lease",
    "tengu_daemon_peer_uid_reject",
    "tengu_daemon_self_restart_on_upgrade",
    "tengu_daemon_start",
    "tengu_daemon_startup_crash",
    "tengu_daemon_upgrade_refused_stale_binary",
    "tengu_daemon_worker_crash",
    "tengu_daemon_worker_permanent_exit",
    "tengu_daemon_yield",
    "tengu_daemon_yield_takeover",
    "tengu_review_remote_ship_ask",
  ]),
  Y = new Map([
    ["tengu_auto_mode_context_withheld", new Set(["reason", "bytes"])],
    [
      "tengu_background_shell_settled",
      new Set([
        "outcome",
        "stop_cause",
        "stopped_by",
        "trigger",
        "subagent_owned",
        "unwanted",
        "elapsed_ms",
        "requested_timeout_ms",
        "deadline_ms",
        "duration_ms",
        "stall_duration_ms",
        "limit",
        "command_cpu_user_ms",
        "command_cpu_system_ms",
        "command_proc_cpu_ms",
        "command_cgroup_cpu_ms",
        "command_cgroup_shared",
        "reason",
        "left_process_running",
        "bash_command_kinds",
        "bash_programs",
        "bash_test_scope",
        "bash_test_outcome",
        "output_total_bytes",
        "triggered_note_rule",
        "triggered_note_shown",
        "repeat",
        "compared_statements",
        "changed_since_that_call",
        "earlier_test_outcome",
        "other_agent_repeat",
        "other_agent_direction",
        "other_agent_call_running_at_start",
        "other_agent_seconds_since_that_call",
        "other_agent_lines_changed_since_that_call",
        "other_agent_possible_writes_since_that_call",
        "other_agent_tests_and_lints_since_that_call",
        "other_agent_changed_since_that_call",
        "other_agent_earlier_call_outcome",
        "other_agent_ran_it_last",
        "other_agent_earlier_result_in_context",
      ]),
    ],
    ...x,
    ...L,
    [
      "tengu_remote_tool_forward",
      new Set([
        "outcome",
        "transport",
        "host_kind",
        "host_platform",
        "approval",
        "approved_by",
        "adoption",
        "refusal_code",
        "interface_agreed_version",
        "reconcile_trigger",
        "reconcile_result",
        "duration_ms",
        "time_to_terminal_ms",
        "asking_ms",
        "leg1_request_form",
        "leg1_call_envelope_why",
        "leg2_request_form",
        "leg2_call_envelope_why",
      ]),
    ],
    [
      "tengu_remote_tool_serve",
      new Set([
        "outcome",
        "op",
        "transport",
        "policy",
        "refusal_code",
        "failure_code",
        "disposition",
        "second_leg",
        "approval_decision",
        "session_interface",
        "interface_fit",
        "request_form",
        "shared_request_refusal",
        "part",
      ]),
    ],
    [
      "tengu_remote_tool_restart_adoption",
      new Set(["journaled", "adoptable", "adopted", "park_adopted"]),
    ],
    ["tengu_remote_tool_restart_adoption_dropped", new Set(["dropped"])],
    [
      "tengu_remote_tool_restart_adoption_unroutable",
      new Set(["where", "route_code", "parked_at_restart"]),
    ],
    [
      "tengu_remote_tool_verdict_hold",
      new Set([
        "mode",
        "scope",
        "decision",
        "outcome",
        "serverClassifierNoVerdict",
        "serverClassifierRole",
        "serverClassifierOffReason",
        "reason",
        "permissionMode",
        "isSubagent",
        "wait_ms",
      ]),
    ],
  ]);
function Z(e, _) {
  let n = Y.get(e);
  if (n === void 0) return _;
  return io(_, (r, o) => o === "sample_rate" || n.has(o));
}
var X = [
  "arch",
  "attach_cold",
  "daemon_booted",
  "first_frame_kind",
  "surface",
  "via",
  "classifierModel",
  "classifierStage",
  "clientType",
  "decision",
  "entrypoint",
  "errorKind",
  "errorType",
  "failureKind",
  "fastPath",
  "sessionKind",
  "dispatchEntrypoint",
  "http_status_range",
  "http_status",
  "model",
  "op",
  "outcome",
  "platform",
  "projectsRole",
  "remoteControlLane",
  "projectsSession",
  "provider",
  "reason",
  "replMode",
  "server_reason",
  "server_type",
  "source",
  "subscriptionType",
  "toolName",
  "uncoveredTailReason",
  "userBucket",
  "userType",
  "version",
  "versionBase",
];
function O(e) {
  return e.replace(/[A-Z]/g, (_) => `_${_.toLowerCase()}`);
}
var J = [
    "mcpServerName",
    "mcpServerBaseUrl",
    "mcpServerId",
    "toolUseContentLengths",
    "toolSchemaCharLengths",
    "toolSchemasHash",
    "errorMessageHash",
    "mcpServerKeyHash",
    "mcpToolName",
    "attributionMcpServer",
    "attributionMcpTool",
    "attributionSkill",
    "attributionMcpServerHash",
    "attributionMcpToolHash",
    "attributionSkillHash",
    "attributionAgentHash",
    "attributionPluginHash",
    "mcpServerNameHash",
    "mcpToolNameHash",
    "toolNameHash",
    "errorDetailsHash",
    "rh",
    "baseUrl",
    "skill_name_hash",
    "plugin_id_hash",
    "plugin_name_redacted",
    "marketplace_name_redacted",
    "plugin_name_previous",
    "plugin_id_hash_previous",
    "server_plugin_id",
    "plugin_version_sha",
    "skill_name_hashes",
    "key_hashes",
    "parent_skill_name_hash",
    "item_name_hash",
    "pluginHookCountsByHash",
    "attachmentTypesSeen",
    "bash_places",
  ],
  Q = new Set(J.map(O)),
  ee = new Set(["is_repl_mode", "repl_mode_decision"]);
function te(e, _) {
  for (let n of Object.keys(e)) {
    let r = _(n);
    if (Q.has(r) || ee.has(r)) delete e[n];
    else if (r === "bash_command_kinds") {
      let o = e[n];
      if (typeof o === "string")
        e[n] = o
          .split(",")
          .filter((u) => u !== "searches_whole_disk")
          .join(",");
    }
  }
}
function _e(e, _) {
  if (e.startsWith("mcp__")) return "mcp";
  if (_ && !Uyd(e)) return "mcp";
  return e;
}
var ne = [
  "tengu_mcp_list_changed",
  "tengu_mcp_degraded",
  "tengu_mcp_server_connection_succeeded",
  "tengu_mcp_server_connection_failed",
  "tengu_mcp_first_tools_list",
  "tengu_mcp_listen_reopen",
  "tengu_mcp_message_stream_outcome",
];
function re(e) {
  return ne.includes(e);
}
var oe = 10,
  ae = 60000,
  se = 200;
function ie(e, _, n, r) {
  let o = `${_}\x00${n ?? "(no-server)"}`,
    u = e.get(o);
  if (!u) {
    if (e.size >= se) {
      let g = e.keys().next().value;
      if (g !== void 0) e.delete(g);
    }
    (u = { windowStartMs: 0, forwardedInWindow: 0, droppedSinceForward: 0 }), e.set(o, u);
  }
  if (r - u.windowStartMs >= ae) (u.windowStartMs = r), (u.forwardedInWindow = 0);
  if (u.forwardedInWindow >= oe)
    return (u.droppedSinceForward++, { admitted: !1, droppedSinceLastForward: 0 });
  u.forwardedInWindow++;
  let l = u.droppedSinceForward;
  return ((u.droppedSinceForward = 0), { admitted: !0, droppedSinceLastForward: l });
}
async function ue(e, _) {
  if (_.isPausedByEgressRefusal()) return !1;
  let n = _.gzip !== "refused" && (s.CLAUDE_CODE_GZIP_DATADOG_LOGS ?? Tn());
  try {
    await ec.post(v, n ? j(y(e)) : e, {
      headers: {
        "Content-Type": "application/json",
        "DD-API-KEY": zJs,
        ...(n && { "Content-Encoding": "gzip" }),
      },
      timeout: K,
    });
  } catch (r) {
    t(`Failed to flush logs to Datadog: ${r}`, { level: "error" });
    let o = Sd(r) ? r.response : void 0,
      u = rF(r);
    if (
      (o && Ine(o.status, o.headers)) ||
      (o?.status === 403 && o.headers["x-proxy-error"] !== void 0) ||
      (u?.connectStatus === 403 &&
        (u.headers["x-deny-reason"] ?? "host_not_allowed") === "host_not_allowed") ||
      (Tn() && b(r) === "ENOTFOUND" && (await M()))
    )
      return (
        t(
          `Logs are paused for ${E / 60000} minutes and dropped unsent until then: a proxy refused the post to the logs host, or the host's name was not found on a second lookup`,
          { level: "warn" },
        ),
        (_.egressRefusalUnconfirmed = !1),
        (_.egressRefusedAt = Date.now()),
        !1
      );
    let l = o?.status;
    if (!n || l === 429) return !1;
    let g = l === void 0 ? "no_response" : `http_${l}`;
    return (
      t(
        `Datadog did not take a gzipped log batch (${g}); resending it uncompressed, and sending later batches from this process uncompressed`,
        { level: "error" },
      ),
      (_.gzip = "refused"),
      (_.unreportedGzipFailure ??= g),
      _.postCurrent(e)
    );
  }
  if (_.unreportedGzipFailure !== void 0) {
    let r = _.unreportedGzipFailure;
    (_.unreportedGzipFailure = void 0), a("datadog_logs_gzip", r);
  }
  if (n && _.gzip === "untried") (_.gzip = "accepted"), c("datadog_logs_gzip");
  return !0;
}
var de = 30,
  le = 2048;
class C {
  datadogInitialized = null;
  egressRefusedAt = -1 / 0;
  egressRefusalUnconfirmed = !1;
  lookAheadStarted = !1;
  gzip = "untried";
  unreportedGzipFailure;
  builtUnredacted = new WeakSet();
  sender = GJs({
    maxBatchSize: G,
    getFlushIntervalMs: I,
    post: async (e) => {
      try {
        await this.postCurrent(e);
      } catch (_) {
        t(`Datadog log flush threw: ${_}`, { level: "error" });
      }
    },
  });
  isPausedByEgressRefusal() {
    let e = Date.now() - this.egressRefusedAt;
    if (e < 0) return ((this.egressRefusedAt = -1 / 0), !1);
    return e < (this.egressRefusalUnconfirmed ? A() : E);
  }
  async askResolverAheadOfLogs() {
    if (
      (this.lookAheadStarted && this.egressRefusedAt === -1 / 0) ||
      this.isPausedByEgressRefusal()
    )
      return;
    let e = this.egressRefusedAt !== -1 / 0,
      _ = e && this.egressRefusalUnconfirmed;
    (this.lookAheadStarted = !0), (this.egressRefusedAt = -1 / 0);
    try {
      if (!Tn() || !P()) return;
      let [n, r] = await Promise.all([
        B.lookup(new URL(v).hostname, { hints: z }).then(() => "found", b),
        M(),
      ]);
      if (!P() || this.isPausedByEgressRefusal()) return;
      if (n !== "ENOTFOUND" || !r) {
        if (_) a("logs_host_lookup", n === "found" ? "name_found" : "no_clear_answer");
        return;
      }
      (this.egressRefusalUnconfirmed = !e), (this.egressRefusedAt = Date.now());
      let o = e ? `${E / 60000} minutes` : `${A() / 1000} seconds`;
      t(`Logs are paused for ${o} and dropped until then: DNS gives no address for the logs host`, {
        level: "warn",
      });
    } catch (n) {
      i(n);
    }
  }
  postCurrent(e) {
    if (z4()) return Promise.resolve(!1);
    let _ = Clt() ? e.filter((n) => !this.builtUnredacted.has(n)) : e;
    return _.length > 0 ? ue(_, this) : Promise.resolve(!1);
  }
  initializeDatadog = Io(async () => {
    if (Zm() || Xgd()) return ((this.datadogInitialized = !1), !1);
    try {
      return ((this.datadogInitialized = !0), !0);
    } catch (e) {
      return (i(e), (this.datadogInitialized = !1), !1);
    }
  });
  getUserBucket = Io(() => {
    let e = N$(),
      _ = N("sha256").update(e).digest("hex");
    return parseInt(_.slice(0, 8), 16) % de;
  });
  peerRateWindows = new Map();
  #e = new Map();
  get snakeCaseKeyCount() {
    return this.#e.size;
  }
  toSnakeCase = (e) => {
    let _ = this.#e.get(e);
    if (_ === void 0) {
      if (((_ = O(e)), this.#e.size < le)) this.#e.set(e, _);
    }
    return _;
  };
}
var D = new W(() => new C());
function XCa() {
  let e = D.of(F().host);
  e.initializeDatadog.cache?.clear?.(), (e.datadogInitialized = null);
}
async function c5o() {
  await D.of(F().host).sender.shutdown();
}
function ge(e) {
  return e.replace(/^(\d+\.\d+\.\d+-(?:dev|engine|aot)\.\d{8})\.t\d+\.sha[a-f0-9]+$/, "$1");
}
function ce(e, { isTrustedAnt: _, onAnthropicHost: n }) {
  if (typeof e !== "string") return null;
  if (_) return e;
  if (e === h7 && n) return e;
  if (!e.toLowerCase().includes("claude")) return null;
  let r = bt(Kt(e), { identity: !0 });
  return r in Q9e ? r : "other";
}
function pe(e, _) {
  let n = _.feature_name;
  if (e !== "tengu_feature_ok" || n === void 0) return _;
  let r = S("tengu_agile_glade", null),
    o = Oe(r) ? r[n] : void 0;
  if (typeof o !== "number") return _;
  let u = _.sample_rate,
    l = typeof u === "number" && u > 0 && u < 1 ? u : 1,
    g = Qao(o / l);
  if (g === null) return _;
  if (g === 0) return null;
  return { ..._, sample_rate: o };
}
async function Jso(e, _) {
  if (ve() !== "firstParty") return;
  let n = D.of(F().host),
    r = n.datadogInitialized;
  if (r === null) r = await n.initializeDatadog();
  if (!r || !V.has(e)) return;
  if (n.isPausedByEgressRefusal()) return;
  let o = pe(e, _);
  if (o === null) return;
  let u;
  if (re(e)) {
    let l = o.mcpServerKeyHash ?? o.mcpServerBaseUrl,
      g = ie(n.peerRateWindows, e, l === void 0 ? void 0 : String(l), Date.now());
    if (!g.admitted) return;
    if (g.droppedSinceLastForward > 0) u = g.droppedSinceLastForward;
  }
  n.askResolverAheadOfLogs();
  try {
    let l = await cti({ model: o.model, betas: o.betas }),
      {
        envContext: g,
        head_sha: T,
        is_clean_tree_at_start: f,
        changed_file_count_at_start: me,
        untracked_file_count_at_start: fe,
        ...U
      } = l,
      d = {
        ...U,
        ...g,
        ...Z(e, o),
        userBucket: n.getUserBucket(),
        ...(u !== void 0 && { droppedSinceLastForward: u }),
      };
    if ((te(d, n.toSnakeCase), typeof d.toolName === "string"))
      d.toolName = _e(d.toolName, d.isMcp === !0);
    if (d.model !== void 0) {
      let p = Sa(),
        m = ce(d.model, { isTrustedAnt: !1, onAnthropicHost: p });
      if (m === null) return;
      d.model = m;
    }
    if (typeof d.version === "string") d.version = ge(d.version);
    if (d.status !== void 0 && d.status !== null) {
      let p = String(d.status);
      d.http_status = p;
      let m = p.charAt(0);
      if (m >= "1" && m <= "5") d.http_status_range = `${m}xx`;
      delete d.status;
    }
    let R = Clt(),
      w = R ? Vgd(d) : d,
      k = {
        ddsource: "nodejs",
        ddtags: [
          `event:${e}`,
          ...X.filter((p) => w[p] !== void 0 && w[p] !== null).map(
            (p) => `${n.toSnakeCase(p)}:${w[p]}`,
          ),
        ].join(","),
        message: e,
        service: "claude-code",
        hostname: "claude-code",
        env: "external",
      };
    for (let [p, m] of Object.entries(w)) if (m !== void 0 && m !== null) k[n.toSnakeCase(p)] = m;
    if (!R) n.builtUnredacted.add(k);
    n.sender.enqueue(k);
  } catch (l) {
    i(l);
  }
}
function A() {
  return I() + 5000;
}
function I() {
  return s.CLAUDE_CODE_DATADOG_FLUSH_INTERVAL_MS || q;
}
async function M() {
  try {
    return (await new H({ timeout: 1000, tries: 1 }).resolve4(new URL(v).hostname), !1);
  } catch (e) {
    return b(e) === "ENOTFOUND";
  }
}
function P() {
  return _Z(v) === void 0;
}
export { GJs, zJs, XCa, c5o, Jso };
