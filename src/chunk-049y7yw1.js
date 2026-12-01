// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _Va } from "/$bunfs/root/chunk-j1694q4f.js";
import { ga } from "/$bunfs/root/chunk-8824gtc5.js";
function iCi(e) {
  if (e) ga.terminalFocusGainedAt = Date.now();
  if (!e && ga.terminalFocus === "blurred") return;
  (ga.terminalFocus = e ? "focused" : "blurred"), _Va(e), ga.terminalFocusChanged.emit();
}
function LAe() {
  return ga.terminalFocus !== "blurred";
}
function GBe() {
  return ga.terminalFocus;
}
function Qfr() {
  return ga.terminalFocusGainedAt;
}
function Ipt(e) {
  return ga.terminalFocusChanged.subscribe(e);
}
export { iCi, LAe, GBe, Qfr, Ipt };
