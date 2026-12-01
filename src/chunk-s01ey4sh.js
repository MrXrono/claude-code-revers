// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ds, BUe } from "/$bunfs/root/chunk-6w9kfknr.js";
function RDi(n, e) {
  return e && !n.restricted ? { ...n, restricted: !0 } : n;
}
function T4e(n) {
  return (
    Ds() ||
    BUe() ||
    [
      n.permissionMode,
      n.inheritPermissionMode,
      n.model,
      n.fallbackModel,
      n.clientDataUrl,
      n.allowOtherModels,
      n.effort,
      n.agent,
      n.agents,
      n.settings,
      n.projectConfigRoot,
      n.appendSystemPrompt,
      n.appendSystemPromptFile,
      n.systemPrompt,
      n.systemPromptFile,
      n.systemPromptSnapshot,
      n.replyOnResume,
      n.permissionPromptTool,
      n.settingSources,
      n.managedSettings,
    ].some((e) => e !== void 0) ||
    Boolean(n.disableSlashCommands) ||
    Boolean(n.includeUnsupportedModels) ||
    n.sessionPersistence === !1 ||
    Boolean(n.dangerouslySkipPermissions) ||
    Boolean(n.allowDangerouslySkipPermissions) ||
    Boolean(n.allowBypass) ||
    Boolean(n.restricted) ||
    Boolean(n.ide) ||
    Boolean(n.strictMcpConfig) ||
    (n.allowedTools ?? []).length > 0 ||
    (n.disallowedTools ?? []).length > 0 ||
    (n.tools ?? []).length > 0 ||
    (n.mcpConfig ?? []).length > 0 ||
    (n.addDir ?? []).length > 0 ||
    (n.pluginDir ?? []).length > 0 ||
    (n.pluginDirNoMcp ?? []).length > 0
  );
}
function xDi(n, e) {
  return (
    (e.runsOnAnotherMachine || e.resumeInCloud !== null) &&
    n.model !== void 0 &&
    !T4e({ ...n, model: void 0 })
  );
}
function PDi(n) {
  return (
    [
      n.systemPrompt,
      n.systemPromptFile,
      n.appendSystemPromptFile,
      n.permissionPromptTool,
      n.settingSources,
      n.managedSettings,
      n.projectConfigRoot,
    ].some((e) => e !== void 0) || (n.tools ?? []).some((e) => e !== "default")
  );
}
var wTo = "a custom system prompt, a tool allowlist, or restricted settings";
export { RDi, T4e, xDi, PDi, wTo };
