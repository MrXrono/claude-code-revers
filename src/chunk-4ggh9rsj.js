// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
function w1i() {
  return S("tengu_mcp_claudeai_eligibility_gate", !1);
}
function Hkl() {
  return S("tengu_delightful_hamster", !1) === !0;
}
function Jvr(e) {
  return e.type === "claudeai-proxy" && e.eligible === !1 && w1i();
}
export { w1i, Hkl, Jvr };
