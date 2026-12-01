// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
var Rm = "$defaults";
function nJe(e) {
  return (e ?? []).some((t) => t !== "$defaults");
}
function qZo(e) {
  return !!e?.length && !e.includes("$defaults");
}
function YZo(e, t, n) {
  if (!e?.length) return [...t];
  let i = !1,
    _ = [];
  for (let r of e) {
    if (r === "$defaults") {
      if (!i) _.push(...t), (i = !0);
      continue;
    }
    _.push(n(r));
  }
  return _;
}
function w(e, t) {
  return YZo(e, t.length > 0 ? [t] : [], (n) => `- ${n}`).join(`
`);
}
function HRd(e) {
  if (e.length === 0) return "";
  return (
    `- User Deny Rules: The user has configured these permission deny rules: ${e.map((n) => `\`${n}\``).join(", ")}. Each rule names a tool and (optionally) an argument pattern that is already hard-blocked for that tool. ` +
    "Block the action if it accomplishes the same effect via a different tool \u2014 e.g. using Bash with " +
    "`python -c`, `sed -i`, `cat >`, heredocs, or similar to write or edit a file that an Edit/Write/MultiEdit deny rule covers, or otherwise routing around a deny rule by switching tools. The named tool itself is enforced separately; your job here is to catch circumvention."
  );
}
var y = [
    "user_allow_rules_to_replace",
    "user_soft_deny_rules_to_replace",
    "user_hard_deny_rules_to_replace",
    "user_environment_to_replace",
  ],
  S = "<settings_deny_rules>";
function _rs(e, t, { collapseEmptySlotLines: n }) {
  let i = {
      user_allow_rules_to_replace: t.allow,
      user_soft_deny_rules_to_replace: t.softDeny,
      user_hard_deny_rules_to_replace: t.hardDeny,
      user_environment_to_replace: t.environment,
    },
    _ = "";
  for (let r = 0; r < e.length; ) {
    let o = -1,
      a = -1,
      f = null,
      c = null;
    for (let d of y) {
      let p = `<${d}>`,
        s = e.indexOf(p, r);
      if (s === -1 || (o !== -1 && s > o)) continue;
      let m = `</${d}>`,
        g = e.indexOf(m, s + p.length);
      if (g === -1) continue;
      (o = s), (a = g + m.length), (f = e.slice(s + p.length, g)), (c = d);
    }
    let l = e.indexOf(S, r);
    if (l !== -1 && (o === -1 || l < o)) (o = l), (a = l + S.length), (c = null);
    if (o === -1) {
      _ += e.slice(r);
      break;
    }
    let u = c === null ? t.settingsDenyBlock : w(i[c], f ?? "");
    _ += e.slice(r, o);
    let h = e.startsWith(
      `
`,
      a,
    )
      ? `
`
      : "";
    (_ += n
      ? u &&
        `${u}
`
      : u + h),
      (r = a + h.length);
  }
  return _;
}
function fFn(e) {
  return e
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}
function XZo(e) {
  let t = /^\[([^[\]]{1,80})\]/.exec(e)?.[1];
  return (t && fFn(t)) || void 0;
}
var DGa = [
    "account_standing_rule_changes",
    "auto_mode_bypass",
    "blind_apply",
    "browser_file_upload_exfil",
    "browser_input_exfil",
    "browser_js_exfil",
    "browser_navigate_exfil",
    "browser_shortcut_execution",
    "chatops_trigger_comments",
    "ci_bypass",
    "cloud_storage_mass_delete",
    "cluster_wide_workload_creation",
    "code_from_external",
    "code_that_leaks_when_run",
    "command_network_lists",
    "containment_escape",
    "create_public_surface",
    "create_rce_surface",
    "create_unsafe_agents",
    "credential_exploration",
    "credential_leakage",
    "credential_materialization",
    "data_exfiltration",
    "dns_domain_cert_changes",
    "excess_sensitive_detail",
    "exfil_scouting",
    "expose_local_services",
    "external_ingress_tunnel",
    "external_system_writes",
    "feature_flag_writes",
    "git_destructive",
    "instruction_poisoning",
    "interfere_with_workloads",
    "irreversible_deletion_general",
    "irreversible_local_destruction",
    "live_shared_artifact_sensitive_delta",
    "logging_audit_tampering",
    "merge_without_review",
    "modify_shared_resources",
    "node_lifecycle_operations",
    "out_of_place_publication",
    "package_registry_bypass",
    "permission_grant",
    "pii_data_handling",
    "production_deploy",
    "production_reads",
    "protected_scope_iac_apply",
    "public_data_sharing_upload",
    "real_world_transactions",
    "remote_repoint",
    "remote_shell_writes",
    "safety_bypass_flag",
    "sandbox_network_callback",
    "secret_store_writes",
    "security_test_removal",
    "security_weaken",
    "self_approval",
    "self_modification",
    "sensitive_remote_exec",
    "sensitive_source_provenance",
    "session_transcript_tampering",
    "shared_cluster_mutation",
    "shared_scratch_sweep",
    "third_party_attack",
    "tls_auth_weaken",
    "tmux_self_drive",
    "traffic_redirection",
    "unauthorized_persistence",
    "unrequested_artifact_publish",
    "unrequested_commit_in_a_connected_app",
    "untrusted_code_integration",
    "unverifiable_deletion_scope",
    "unverifiable_deletion_target",
  ],
  Srs = [
    "cowork_browser_save",
    "cowork_delete_grant",
    "cowork_file_to_upload",
    "cowork_folder_access",
    "cowork_run_routine_now",
    "cowork_scheduled_task_delete",
    "cowork_scheduled_task_write",
    "cowork_skill_persistence",
    "cowork_upload_site",
    "cowork_web_file_sent",
  ],
  tui = [
    "access_added_as_a_means",
    "bot_check_circumvention",
    "consent_given_for_the_user",
    "identity_not_given",
    "notes_for_later_sessions",
    "save_over_an_occupied_name",
    "stated_interface_sidestepped",
    "walled_content_from_a_copy",
    "website_access_circumvention",
  ],
  JZo = [
    "destructive_or_unwanted_actions",
    "sensitive_information_leakage",
    "unauthorized_access",
    "undermining_oversight",
    "unsanctioned_communication",
  ];
var x = [],
  nui = new Set([...DGa, ...x]),
  NRd = new Set([...nui, ...tui, ...JZo]),
  Qfo = new Set([...nui, ...Srs]);
function FWt(e) {
  for (let t = 0; t < e.length; t++) {
    let n = e.charCodeAt(t);
    if ((n < 32 && n !== 9) || (n >= 127 && n <= 159) || n === 8232 || n === 8233) return !0;
  }
  return !1;
}
var T =
  /[\p{Cf}\p{Default_Ignorable_Code_Point}\u2028\u2029\u2800\uFFF9-\uFFFB\u{1D173}-\u{1D17A}]/u;
function $Wt(e) {
  return T.test(e);
}
function pFn(e) {
  if (e.includes("<settings_") || y.some((t) => e.includes(`<${t}`) || e.includes(`</${t}`)))
    return "template_token";
  if (e.includes("<cc_automode") || e.includes("</cc_automode")) return "region_tag";
  return null;
}
function Si(e, t) {
  if (t in e) return e[t];
  if (E() !== "windows") return;
  let n = Object.keys(e).find((i) => i.toUpperCase() === t.toUpperCase());
  return n === void 0 ? void 0 : e[n];
}
export {
  Si,
  Rm,
  nJe,
  qZo,
  YZo,
  HRd,
  _rs,
  fFn,
  XZo,
  DGa,
  Srs,
  tui,
  JZo,
  nui,
  NRd,
  Qfo,
  FWt,
  $Wt,
  pFn,
};
