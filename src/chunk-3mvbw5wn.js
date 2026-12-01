// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
function N1l(t, r, o = {}) {
  e().host.telemetryHandles.installMeter(t, r, o);
}
function sZi() {
  return e().host.telemetryHandles.sessionCounter();
}
function iZi() {
  return e().host.telemetryHandles.locCounter();
}
function B8t() {
  return e().host.telemetryHandles.prCounter();
}
function aZi() {
  return e().host.telemetryHandles.commitCounter();
}
function F1l() {
  return e().host.telemetryHandles.costCounter();
}
function kNr() {
  return e().host.telemetryHandles.tokenCounter();
}
function Z1s() {
  return e().host.telemetryHandles.codeEditToolDecisionCounter();
}
function $1l() {
  return e().host.telemetryHandles.activeTimeCounter();
}
function vNr() {
  return e().host.telemetryHandles.meterProvider();
}
function lZi(t) {
  e().host.telemetryHandles.replaceMeterProvider(t);
}
function e() {
  return F();
}
export { N1l, sZi, iZi, B8t, aZi, F1l, kNr, Z1s, $1l, vNr, lZi };
