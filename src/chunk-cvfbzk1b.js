// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
function fxd(e) {
  let t = e?.trim().toLowerCase();
  if (t === void 0 || t === "") return;
  switch (t) {
    case "on":
    case "1":
    case "true":
    case "yes":
    case "enabled":
      return "on";
    case "read-only":
    case "read_only":
    case "readonly":
      return "read_only";
    default:
      return "off";
  }
}
var Fa = ["low", "medium", "high", "xhigh", "max"];
function fJe(e, t) {
  return Fa.indexOf(e) > Fa.indexOf(t);
}
var xoe =
  "May use excessive tokens resulting in long response times or overthinking. Use sparingly for the hardest tasks.";
var jb = /^(?:Read|Edit)\((?:\.\/)?!/;
function tss(e) {
  return jb.test(`Edit(${e}`);
}
function Aan(e) {
  return e === void 0 || e === !1 ? e : !0;
}
var HW = f(() => [
    { path: ["allowManagedPermissionRulesOnly"], restrictive: !0 },
    { path: ["allowManagedHooksOnly"], restrictive: !0 },
    { path: ["allowManagedMcpServersOnly"], restrictive: !0 },
    { path: ["enforceAvailableModels"], restrictive: !0 },
    { path: ["disableAllHooks"], restrictive: !0 },
    { path: ["disableClaudeAiConnectors"], restrictive: !0 },
    { path: ["disableCommandPluginSources"], restrictive: !0 },
    { path: ["disableSideloadFlags"], restrictive: !0 },
    { path: ["disableSkillShellExecution"], restrictive: !0 },
    { path: ["disableWindowsBashCommandSplit"], restrictive: !0 },
    { path: ["disableRemoteControl"], restrictive: !0 },
    { path: ["disableAgentView"], restrictive: !0 },
    { path: ["disableWorkflows"], restrictive: !0 },
    { path: ["disableArtifact"], restrictive: !0 },
    { path: ["disableBundledSkills"], restrictive: !0 },
    { path: ["disableDirectMcpSkills"], restrictive: !0 },
    { path: ["fastModePerSessionOptIn"], restrictive: !0 },
    { path: ["isolatePeerMachines"], restrictive: !0 },
    { path: ["strictPluginOnlyCustomization"], restrictive: !0 },
    { path: ["disableAutoMode"], restrictive: "disable" },
    { path: ["disableDeepLinkRegistration"], restrictive: "disable" },
    { path: ["permissions", "disableBypassPermissionsMode"], restrictive: "disable" },
    { path: ["permissions", "disableAutoMode"], restrictive: "disable" },
    { path: ["permissions", "blockReadsOutsideWorkingDirectories"], restrictive: !0 },
    { path: ["permissions", "blockWritesOutsideWorkingDirectories"], restrictive: !0 },
    { path: ["permissions", "denyInsteadOfPrompting"], restrictive: !0 },
    { path: ["autoMode", "classifyAllShell"], restrictive: !0 },
    { path: ["worktree", "bgIsolation"], restrictive: "worktree" },
    { path: ["enableArtifact"], restrictive: !1 },
    { path: ["enableWorkflows"], restrictive: !1 },
    { path: ["syncClaudeAiSkills"], restrictive: !1 },
    { path: ["syncClaudeAiPlugins"], restrictive: !1 },
    { path: ["useAutoModeDuringPlan"], restrictive: !1 },
    { path: ["skipDangerousModePermissionPrompt"], restrictive: !1 },
    { path: ["skipAutoPermissionPrompt"], restrictive: !1 },
    { path: ["enableAllProjectMcpServers"], restrictive: !1 },
    { path: ["channelsEnabled"], restrictive: !1 },
    { path: ["skipWebFetchPreflight"], restrictive: !1 },
    { path: ["skipWorkflowUsageWarning"], restrictive: !1 },
    { path: ["autoUploadSessions"], restrictive: !1 },
    { path: ["fileCheckpointingEnabled"], restrictive: !1 },
    { path: ["remoteControlAtStartup"], restrictive: !1 },
    { path: ["remoteMessageReceipts"], restrictive: ["off", "on"] },
    { path: ["remoteTools", "allowUnattendedServing"], restrictive: !1 },
    { path: ["autoContinueAtUsageLimit"], restrictive: !1 },
    { path: ["responseComparisonEnabled"], restrictive: !1 },
    { path: ["disablePluginDirectory"], restrictive: !0, normalize: Aan },
    { path: ["attribution", "sessionUrl"], restrictive: !1 },
    { path: ["crossSessionInbound"], restrictive: ["refuse", "hold"] },
    { path: ["remoteControl", "shareHostProfile"], restrictive: ["off", "basic"] },
    { path: ["modelProposedGoals"], restrictive: ["disabled", "alwaysAsk"] },
    { path: ["maxEffortLevel"], restrictive: Fa },
    { path: ["feedbackDrafts"], restrictive: "off" },
    { path: ["availableModelsMatch"], restrictive: "exact" },
    { path: ["askUserQuestionTimeout"], restrictive: "never" },
    { path: ["dialogExpiry"], restrictive: "never" },
    { path: ["sandbox", "enabled"], restrictive: !0 },
    { path: ["sandbox", "failIfUnavailable"], restrictive: !0 },
    { path: ["sandbox", "autoAllowBashIfSandboxed"], restrictive: !1 },
    { path: ["sandbox", "allowUnsandboxedCommands"], restrictive: !1 },
    { path: ["sandbox", "enableWeakerNestedSandbox"], restrictive: !1 },
    { path: ["sandbox", "enableWeakerNetworkIsolation"], restrictive: !1 },
    { path: ["sandbox", "allowAppleEvents"], restrictive: !1 },
    { path: ["sandbox", "allowNestedUserNamespaces"], restrictive: !1 },
    { path: ["sandbox", "network", "allowManagedDomainsOnly"], restrictive: !0 },
    { path: ["sandbox", "network", "strictAllowlist"], restrictive: !0 },
    { path: ["sandbox", "network", "allowAllUnixSockets"], restrictive: !1 },
    { path: ["sandbox", "network", "allowLocalBinding"], restrictive: !1 },
    { path: ["sandbox", "windows", "backend"], restrictive: "sandboxuser" },
    { path: ["sandbox", "filesystem", "allowManagedReadPathsOnly"], restrictive: !0 },
    { path: ["sandbox", "filesystem", "disabled"], restrictive: !1 },
    { path: ["sandbox", "credentials", "allowPlaintextInject"], restrictive: !1 },
    { path: ["sandbox", "credentials", "sigv4", "streaming"], restrictive: "deny" },
    { path: ["sandbox", "credentials", "sigv4", "presigned"], restrictive: "deny" },
    { path: ["sandbox", "credentials", "sigv4", "sigv4a"], restrictive: "deny" },
    { path: ["isolation", "required"], restrictive: !0 },
    { path: ["isolation", "persistHome"], restrictive: !1 },
  ]),
  pxd = f(
    () =>
      new Set([
        "askUserQuestionTimeout",
        "autoContinueAtUsageLimit",
        ...[],
        "autoMode.classifyAllShell",
        "autoUploadSessions",
        "channelsEnabled",
        "crossSessionInbound",
        "dialogExpiry",
        "disableBundledSkills",
        "disableDeepLinkRegistration",
        "enableAllProjectMcpServers",
        ...[],
        "fastModePerSessionOptIn",
        "feedbackDrafts",
        "fileCheckpointingEnabled",
        "isolatePeerMachines",
        "maxEffortLevel",
        "modelProposedGoals",
        "remoteControlAtStartup",
        "remoteMessageReceipts",
        "responseComparisonEnabled",
        "skipAutoPermissionPrompt",
        "skipDangerousModePermissionPrompt",
        "skipWorkflowUsageWarning",
        "useAutoModeDuringPlan",
        "worktree.bgIsolation",
      ]),
  );
function k_e(e) {
  return Array.isArray(e) ? e : [e];
}
function Cu(e, t) {
  let r = e;
  for (let i of t) {
    if (!De(r)) return;
    r = r[i];
  }
  return r;
}
function bS(e, t, r) {
  let i = [e],
    n = e;
  for (let o of t.slice(0, -1)) {
    let l = { ...n[o] };
    (n[o] = l), (n = l), i.push(n);
  }
  let a = t.at(-1);
  if (r !== void 0) {
    n[a] = r;
    return;
  }
  delete n[a];
  for (let o = i.length - 1; o > 0; o--) {
    if (Object.keys(L(i, o)).length > 0) break;
    delete i[o - 1][t[o - 1]];
  }
}
function Ier(e, t) {
  let r = k_e(e.restrictive);
  return e.path[0] === "maxEffortLevel" ? r.some((i) => i === t) : t === r[0];
}
function hfe(e, t) {
  let r = Cu(t, e.path);
  return e.normalize === void 0 ? r : e.normalize(r);
}
export { fxd, Fa, fJe, xoe, jb, tss, Aan, HW, pxd, k_e, Cu, bS, Ier, hfe };
