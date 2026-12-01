// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Z$ } from "/$bunfs/root/chunk-xs6bnakv.js";
function uRo() {
  return Z$("autoContinueAtUsageLimit")[0];
}
function Skr(e) {
  return uRo() ?? e === "absent";
}
export { uRo, Skr };
