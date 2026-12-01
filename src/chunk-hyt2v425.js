// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function Qf(e, t) {
  return { code: "InvalidArgument", argument: e, ...(t !== void 0 && { reason: t }) };
}
function gtr(e = "unknown", t) {
  return {
    code: "Unavailable",
    failureClass: e,
    ...(t?.key !== void 0 && { key: t.key }),
    ...(t?.retryAfterMs !== void 0 && { retryAfterMs: t.retryAfterMs }),
    ...(t?.telemetryCode !== void 0 && { telemetryCode: t.telemetryCode }),
  };
}
var aqe = "OtherNames";
var ICt = "LeafMoved",
  d$n = "HardeningUnavailable",
  mKa = "RemoteLink",
  $Pd = "AsideStranded";
var hfi = "Unsupported";
function c$n(e) {
  return Rut(e) && e.code === "Failed" && e.telemetryCode === hfi;
}
var n = "ByteViewUnsupported";
function rmo(e) {
  return e.code === "Failed" && "telemetryCode" in e && e.telemetryCode === n;
}
var r = "StoreFenced";
function hKa(e) {
  return e.code === "Failed" && "telemetryCode" in e && e.telemetryCode === r;
}
var UPd = "SourceNotRegular",
  BPd = "SourceTooLarge",
  jPd = "SourceShared",
  WPd = "SourceOutside";
var o = new Set([
  "InvalidArgument",
  "NotFound",
  "AlreadyExists",
  "PreconditionFailed",
  "LeaseHeld",
  "Unavailable",
  "Failed",
  "ScopeNotFound",
]);
function Rut(e) {
  return (
    typeof e === "object" &&
    e !== null &&
    "code" in e &&
    typeof e.code === "string" &&
    o.has(e.code)
  );
}
var gKa = "AbsentParent";
function Eln(e) {
  return e.code === "Failed" && "telemetryCode" in e && e.telemetryCode === gKa;
}
function O_(e) {
  if (Eln(e)) return "ENOENT";
  return "telemetryCode" in e ? e.telemetryCode : void 0;
}
var GPd = "TooLarge";
function bn(e) {
  return (
    e.code +
    ("failureClass" in e ? ` ${e.failureClass}` : "") +
    ("telemetryCode" in e && e.telemetryCode ? ` ${e.telemetryCode}` : "") +
    ("cause" in e && e.cause ? `: ${i(e.cause)}` : "")
  );
}
function i(e) {
  return e instanceof Error ? e.message : String(e);
}
export {
  Qf,
  gtr,
  aqe,
  ICt,
  d$n,
  mKa,
  $Pd,
  hfi,
  c$n,
  rmo,
  hKa,
  UPd,
  BPd,
  jPd,
  WPd,
  Rut,
  gKa,
  Eln,
  O_,
  GPd,
  bn,
};
