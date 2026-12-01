// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { g0 } from "/$bunfs/root/chunk-mf6byc4a.js";
function n() {
  return {
    "": "c3f71dda-0569-4c4c-8f90-b299477e9f37",
    "-staging-oauth": void 0,
    "-local-oauth": void 0,
    "-custom-oauth": void 0,
  }[g0()];
}
function Jon(e) {
  if (e.oauthEnvironment === void 0) return e.clientId === n();
  return e.oauthEnvironment === g0();
}
export { Jon };
