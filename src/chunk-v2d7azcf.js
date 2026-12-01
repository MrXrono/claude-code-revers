// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { rdt, pJr } from "/$bunfs/root/chunk-z2nt9qcx.js";
import { Dtn, dUt, Nso } from "/$bunfs/root/chunk-4ev3dmtb.js";
import { K6o, Kge } from "/$bunfs/root/chunk-pwjrdk19.js";
function bAr(e) {
  return e.reason === "request_rejected" && e.status === 403 && rdt(e.source);
}
function q1e(e, { freshSession: r } = { freshSession: !1 }) {
  switch (e.reason) {
    case "untrusted_device":
      return Kge(e.refusal, { justEnrolled: e.justEnrolled === !0 });
    case "session_stale_relogin":
      return K6o;
    case "session_security_tier_below_org_policy":
      return Nso;
    case "invalid_session_id":
      return "session id contains unsupported characters \u2014 check the --session-id value";
    case "request_rejected":
      if (bAr(e)) return `${pJr(e.source)} \u2014 run /remote-control to retry`;
      if (!r) {
        if (e.sessionNotBridge) return dUt;
        if (e.status === 400 || e.status === 404 || e.status === 409)
          return `Remote Control server rejected the request (HTTP ${e.status}). Run /remote-control to retry, or start a new session if it fails again.`;
      }
      return `Remote Control server rejected the request (HTTP ${e.status}) \u2014 run /remote-control to retry`;
    case "malformed_response":
      return Dtn;
  }
}
export { bAr, q1e };
