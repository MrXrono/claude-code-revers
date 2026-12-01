// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { W8, jNs, oYi, NDt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Ta, Tdt } from "/$bunfs/root/chunk-efszt7ay.js";
function ZBe() {
  return NDt() || W8(Ta, Tdt());
}
function UOi() {
  if (!ZBe()) return null;
  if (oYi() && !W8(Ta, Tdt())) return jNs;
  return "--chrome is blocked by your organization's MCP policy (an enterprise MCP config or a deniedMcpServers entry).";
}
function zvo(r) {
  let { mode: e, isBypassPermissionsModeAvailable: o } = Y(r);
  return e === "bypassPermissions" || (e === "plan" && o);
}
export { ZBe, UOi, zvo };
