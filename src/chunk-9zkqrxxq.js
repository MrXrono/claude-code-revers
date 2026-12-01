// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ji } from "/$bunfs/root/chunk-02075ryk.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
function tto(n) {
  return pe() && ji(n) === "turn-abort";
}
function cqd(n) {
  return (
    pe() &&
    n !== null &&
    typeof n === "object" &&
    "asyncDispatched" in n &&
    n.asyncDispatched === !0
  );
}
export { tto, cqd };
