// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
function Ykt(e) {
  if (!De(e)) return e;
  if ((t(e), "response" in e && De(e.response))) t(e.response);
  return e;
}
function t(e) {
  if ("requestId" in e && !("request_id" in e)) {
    let n = zCa(e);
    if ((delete e.requestId, n !== void 0)) e.request_id = n;
  }
}
function zCa(e) {
  if ("request_id" in e) return e.request_id;
  let n = "requestId" in e ? e.requestId : void 0;
  return typeof n === "string" && n.toLowerCase().startsWith("late-bind-") ? void 0 : n;
}
var Ofd = 128;
export { Ykt, zCa, Ofd };
