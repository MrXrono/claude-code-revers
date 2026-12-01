// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Nm } from "/$bunfs/root/chunk-d7efc7v9.js";
import { createHash as o } from "crypto";
var qmn = "This tool call was cancelled.";
function O4e(r, t) {
  let e = o("sha256").update(`${t}:${r}`).digest("hex");
  return `${e.slice(0, 8)}-${e.slice(8, 12)}-4${e.slice(13, 16)}-8${e.slice(17, 20)}-${e.slice(20, 32)}`;
}
function bSr(r) {
  return r === Nm
    ? "User rejected tool use"
    : `Error: ${r.replace(/^<tool_use_error>|<\/tool_use_error>$/g, "")}`;
}
export { qmn, O4e, bSr };
