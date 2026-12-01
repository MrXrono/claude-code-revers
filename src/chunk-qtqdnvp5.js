// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ur } from "/$bunfs/root/chunk-8q86f8bc.js";
var n = new Set([
  "starting",
  "running",
  "resuming",
  "adopted",
  "crashed",
  "working",
  "blocked",
  "done",
  "stopped",
  "failed",
  "busy",
  "shell",
  "idle",
  "waiting",
]);
function Cpe(e) {
  if (e === void 0) return;
  return ur(n.has(e) ? e : "other");
}
var t = new Set(["cold", "spare", "adopted"]);
function tGn(e) {
  return typeof e === "string" && t.has(e) ? e : void 0;
}
export { Cpe, tGn };
