// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d5s } from "/$bunfs/root/chunk-chra29tn.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var P8 = new Ue(() => ({}));
function a6e(e, o) {
  let r = e?.servers.get(o.name);
  return r !== void 0 &&
    o.config.type === "http" &&
    o.config.url === r.url &&
    e?.heldSinceBoot(o.name) === !0
    ? r.server
    : void 0;
}
var lCe = "claudecode/nobodyAsked",
  s = new WeakSet();
function ITl(e) {
  s.add(e);
}
function MTl(e) {
  return s.has(e);
}
function DWi(e) {
  return { source: "mcpServerPolicy", ruleBehavior: "ask", ruleValue: { toolName: e } };
}
function LRs(e, o) {
  return { behavior: "ask", message: d5s(e.name), decisionReason: { type: "rule", rule: DWi(o) } };
}
export { lCe, ITl, MTl, DWi, LRs, P8, a6e };
