// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function DZl(e) {
  e.madeBy = "model";
}
function vRn(e) {
  return (
    e.madeBy === "model" || e.madeBy === void 0 || (e.madeBy === "other" && e.handedOff === !0)
  );
}
function LZl(e) {
  return {
    ...(e.modWroteCall === !0 && { modWroteCall: !0 }),
    ...(e.handedOff === !0 && { handedOff: !0 }),
    ...(e.madeBy !== void 0 && { madeBy: e.madeBy }),
  };
}
function ZHe(e) {
  return e.handedOff === !0 || e.madeBy === "input";
}
function HZl(e) {
  return e.type === "assistant"
    ? ZHe(e)
    : e.type === "system" && e.subtype === "local_command" && e.madeBy === "input";
}
function NZl(e, s) {
  return e.madeBy !== "input" && (e.handedOff === !0) === (s.handedOff === !0);
}
function fma(e) {
  return e.type === "assistant" && e.madeBy === void 0 && !("version" in e) && !("sessionId" in e)
    ? { madeBy: "other" }
    : void 0;
}
export { DZl, vRn, LZl, ZHe, HZl, NZl, fma };
