// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Et } from "/$bunfs/root/chunk-wk2fs3n6.js";
function voi(n, e, i) {
  return (
    typeof n === "object" &&
    n !== null &&
    "$schemaVersion" in n &&
    n.$schemaVersion === i &&
    "deploymentOrganizationUuid" in n &&
    n.deploymentOrganizationUuid === e
  );
}
async function wLa(n, e) {
  let { CLAUDE_CODE_SERVED_SCHEMA_VERSION: i } = await import(
    "/$bunfs/root/chunk-hjxd8q4y.js"
  ).then((m) => Et(m.default, 1));
  if (!voi(n, e, i)) return;
  return (
    "claudeCode" in n &&
    typeof n.claudeCode === "object" &&
    n.claudeCode !== null &&
    "signInEnabled" in n.claudeCode &&
    n.claudeCode.signInEnabled === !0
  );
}
export { voi, wLa };
