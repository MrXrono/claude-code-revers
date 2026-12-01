// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
function t() {
  return process.argv.includes("--agent-teams");
}
function Fi() {
  if (!s.CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS && !t()) return !1;
  if (!S("tengu_amber_flint", !0)) return !1;
  return !0;
}
async function n7i() {
  if (!Fi()) return;
  let { captureTeammateModeSnapshot: e } = await import("/$bunfs/root/chunk-varaftxz.js");
  e();
}
export { Fi, n7i };
