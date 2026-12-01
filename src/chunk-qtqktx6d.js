// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { f1 } from "/$bunfs/root/chunk-dp4gr656.js";
import { $ye } from "/$bunfs/root/chunk-we8hdwty.js";
import { Na } from "/$bunfs/root/chunk-51v8sggp.js";
var r = new WeakSet();
function Gaa() {
  let e = Object.freeze({});
  return (r.add(e), e);
}
function lS(e) {
  return typeof e === "object" && e !== null && r.has(e);
}
function bL(e) {
  return e.getMessages?.() ?? e.messages;
}
function zJ(e) {
  return e.dispatchedOverBridge === !0 || e.submissionVerifiedSlackHumanTurn === !0;
}
function Hrt(e) {
  return (
    Na(e.submissionOrigin) && !zJ(e) && (e.promptSource === "typed" || e.promptSource === "queued")
  );
}
function k9(e) {
  return e.isMidTurn === !0 && e.promptSource === void 0
    ? Na(e.submissionOrigin) && !zJ(e)
    : Hrt(e) && lS(e.submittedFromComposer);
}
function axe(e) {
  return e.submittedOnLocalStdin === !0 && !zJ(e);
}
function yGe(e) {
  return axe(e) && Na(e.submissionOrigin);
}
function jSt(e) {
  return axe(e) || (Na(e.submissionOrigin) && e.submissionVerifiedSlackHumanTurn !== !0);
}
function tAn(e) {
  return e.submittedBySessionChannelPerson === !0 && !zJ(e);
}
function Dhe(e) {
  return (e.getIsResponseStreaming?.() ?? e.isMidTurn) === !0;
}
function zaa(e) {
  return e?.type === "local-jsx" && e.runsBesideTurns?.() === !0;
}
function A3l() {
  return { allowedTools: [], getAllowedTools: void 0 };
}
function C3l() {
  return { allowedTools: [], getAllowedTools: () => Promise.resolve([]) };
}
function ds(e) {
  return e.userFacingName?.() ?? e.name;
}
function X7t(e) {
  if (e.type === "prompt" && e.userFacingName !== void 0)
    e.shedAliases = [...(e.shedAliases ?? []), e.userFacingName()];
  e.userFacingName = void 0;
}
function Ia(e) {
  if (!Kaa(e)) return !1;
  return e.isEnabled?.() ?? !0;
}
function Kaa(e) {
  let o;
  try {
    o = e.policyGate;
  } catch {
    return !1;
  }
  if (o == null) return !0;
  return $ye(o.policy);
}
function yjr(e, o) {
  let n = e.trimStart();
  if (!n.startsWith("/")) return !1;
  let t = n.slice(1).match(/^[a-zA-Z0-9:_-]+/)?.[0],
    s = n.slice(1).split(/\s/, 1)[0];
  if (t !== void 0 && o(t)) return !0;
  return s !== void 0 && s !== t && s.length > 0 && o(s);
}
function b1o(e, o, n) {
  return e.getContext?.(o, n) ?? e.context ?? "inline";
}
function uHe(e, o, n) {
  if (e?.answersHelp && f1.includes(o.trim())) return !1;
  let t = e?.immediate;
  return typeof t === "function" ? t(o, n) : t === !0;
}
export {
  Gaa,
  lS,
  bL,
  zJ,
  Hrt,
  k9,
  axe,
  yGe,
  jSt,
  tAn,
  Dhe,
  zaa,
  A3l,
  C3l,
  ds,
  X7t,
  Ia,
  Kaa,
  yjr,
  b1o,
  uHe,
};
