// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Sln } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Is } from "/$bunfs/root/chunk-14th3g85.js";
import { Dv } from "/$bunfs/root/chunk-yjbr952y.js";
function sMa(e) {
  return e.hookCaller;
}
function wg(e) {
  return (e.agentId === void 0 || e.agentId === e.agentCall?.agentId) &&
    e.forRemoteExecution !== !0 &&
    e.forPromptShellCommand === void 0
    ? e.hookCaller
    : void 0;
}
function DS(e) {
  return e.hookCaller !== void 0 || e.pluginSteered === !0;
}
function zXr(e) {
  let n = sMa(e);
  if (n !== void 0) return Sln(n) ? n : "";
  return DS(e) ? "" : void 0;
}
function Qlt(e) {
  return e?.type === "remote-agent" || e?.type === "plugin";
}
function $8o(e, n) {
  return [...e.filter((r) => r.value === n), ...e.filter((r) => r.value !== n)];
}
function gni(e) {
  if (!Array.isArray(e)) return null;
  try {
    return e.filter(
      (n) => typeof n === "object" && n !== null && "type" in n && n.type === "addDirectories",
    );
  } catch {
    return null;
  }
}
var JFe = Is({
  kind: "permission_prompt",
  payload: f(() =>
    Dv(
      (e) =>
        typeof e === "object" &&
        e !== null &&
        "requestId" in e &&
        "toolName" in e &&
        "permissionResult" in e,
    ),
  ),
  result: f(() => Dv((e) => typeof e === "object" && e !== null && "behavior" in e)),
  default: { behavior: "cancelled" },
});
export { sMa, wg, DS, zXr, Qlt, $8o, gni, JFe };
