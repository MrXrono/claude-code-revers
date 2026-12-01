// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var vn = "SendMessage",
  MEt = "ccd_session_mgmt",
  dkd = "list_sessions",
  Adt = "send_message",
  o0n = 200,
  sri = ["type", "recipient", "recipient_kind", "content", "request_id", "approve"];
function D0a(e) {
  return "to" in e && ("message" in e || "notify_when_idle" in e);
}
function bdo(e) {
  if (!k(e) || !D0a(e) || !sri.some((n) => n in e)) return;
  let o = { ...e };
  for (let n of sri) delete o[n];
  return o;
}
export { vn, MEt, dkd, Adt, o0n, sri, D0a, bdo };
