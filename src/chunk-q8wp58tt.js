// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Em } from "/$bunfs/root/chunk-cvwep0y9.js";
import { randomUUID as s } from "crypto";
var Xhl = (e, t) => ({
  type: "system",
  subtype: "informational",
  content: `Started in the background: ${t}`,
  isMeta: !1,
  timestamp: new Date().toISOString(),
  uuid: s(),
  level: "info",
  launchedAgentId: e,
});
function Jhl(e) {
  let n = e.type === "system" && e.subtype === "informational" ? e.launchedAgentId : void 0;
  return n !== void 0 && Em(n) !== null ? n : void 0;
}
export { Xhl, Jhl };
