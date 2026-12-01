// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ur } from "/$bunfs/root/chunk-8q86f8bc.js";
var r = new Set([
    "appeared",
    "responded",
    "abandoned",
    "followup_prompt_appeared",
    "followup_skipped",
    "followup_submitted",
    "followup_text_submitted",
    "followup_text_failed",
  ]),
  o = new Set(["bad", "fine", "good", "not_sure", "dismissed"]),
  u = new Set(["session", "post_compact", "memory", "long_context"]),
  i = new Set(["ide", "desktop"]),
  a = new Set(["every_rating", "bad_only", "none"]),
  S = new Set(["no_answer", "not_allowed", "gate_off", "refused", "saved_locally"]),
  s = new Set(
    Object.keys({
      auth_error: !0,
      auth_refused: !0,
      data_residency: !0,
      http_error: !0,
      missing_feedback_id: !0,
      network_error: !0,
      not_first_party: !0,
      org_refused: !0,
      payload_too_large_413: !0,
      payload_too_large_precheck: !0,
      payload_too_large_range_error: !0,
      policy_blocked: !0,
      scope_refused: !0,
      timeout: !0,
      zdr_org: !0,
      unknown: !0,
      unavailable: !0,
    }),
  ),
  d = new Set(["positive", "negative"]),
  f = new Set(["tool_use", "assistant_text"]);
function n(e, t) {
  return typeof e === "string" && t.has(e) ? ur(e) : void 0;
}
function ktl(e) {
  return n(e, r);
}
function vtl(e) {
  return n(e, o);
}
function Etl(e) {
  return n(e, u);
}
function Ttl(e) {
  return n(e, i);
}
function Atl(e) {
  return n(e, a);
}
function Ctl(e) {
  return n(e, S);
}
function Rtl(e) {
  return n(e, s);
}
function xtl(e) {
  return n(e, d);
}
function Ptl(e) {
  return n(e, f);
}
function vpe(e) {
  return typeof e === "string" ? e : void 0;
}
export { ktl, vtl, Etl, Ttl, Atl, Ctl, Rtl, xtl, Ptl, vpe };
