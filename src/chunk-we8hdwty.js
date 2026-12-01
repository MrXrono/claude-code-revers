// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var i = null;
function ckd(e) {
  let r = i;
  return ((i = e), r);
}
function u7o() {
  return i;
}
var o = null;
function ukd(e) {
  let r = o;
  return ((o = e), r);
}
function fkd() {
  return o?.() === !0;
}
var a = null;
function pkd(e) {
  let r = a;
  return ((a = e), r);
}
var l = null;
function mkd(e) {
  let r = l;
  return ((l = e), r);
}
var s = new Set(["hipaa"]);
class d {
  latched = new Set();
  latchedTaints = [];
  taints = [];
  current = [];
  changed = ze();
  verdict = void 0;
  sawCloudSessionsSignIn = !1;
  isReadingCloudSessionsSignIn = !1;
  sawStaffOnlyTaint = !1;
  sawRefusalOnNamedProfile = !1;
  replaceTaints(e) {
    this.current = C(e).sort();
    for (let r of e) if (s.has(r)) this.latched.add(r);
    if (this.latched.size !== this.latchedTaints.length)
      this.latchedTaints = Array.from(this.latched).sort();
    return this.refreshEffectiveTaints();
  }
  latchTaints(e) {
    let r = !1;
    for (let t of e) if (s.has(t) && !this.latched.has(t)) this.latched.add(t), (r = !0);
    if (!r) return !1;
    return ((this.latchedTaints = Array.from(this.latched).sort()), this.refreshEffectiveTaints());
  }
  refreshEffectiveTaints() {
    let e = C([...this.latchedTaints, ...this.current]).sort();
    if (e.length === this.taints.length && e.every((r, t) => r === this.taints[t])) return !1;
    return ((this.taints = e), this.changed.emit(this.taints), !0);
  }
  emitForLatch() {
    queueMicrotask(() => {
      try {
        this.changed.emit(this.taints);
      } catch {}
    });
  }
  registerVerdict(e) {
    this.verdict = e;
  }
  resetForTesting() {
    this.latched.clear(),
      (this.latchedTaints = []),
      (this.taints = []),
      (this.current = []),
      (this.sawCloudSessionsSignIn = !1),
      (this.sawStaffOnlyTaint = !1),
      (this.sawRefusalOnNamedProfile = !1);
  }
}
var c = new W(() => new d());
function n() {
  return c.of(F().host);
}
function iri(e) {
  return n().replaceTaints(e);
}
function hkd(e) {
  return n().latchTaints(e);
}
function gkd(e) {
  return s.has(e);
}
function Uo(e) {
  return n().taints.includes(e);
}
function arn() {
  return null;
}
function uZ() {
  return !1;
}
function r0n() {
  return !1;
}
function sO() {
  return n().taints;
}
function t6() {
  return n().current;
}
function BQr() {
  return n().latchedTaints;
}
function OD(e) {
  return n().changed.subscribe(e);
}
function ykd() {
  n().resetForTesting();
}
function _kd(e) {
  n().registerVerdict(e);
}
function Hv(e) {
  return n().verdict?.isPolicyAllowed(e) ?? !1;
}
function lrn(e) {
  try {
    return n().verdict?.isPolicyEnforced(e) ?? !1;
  } catch {
    return;
  }
}
function Skd() {
  return n().verdict?.computerUseApps();
}
function wkd() {
  let e = n().verdict;
  return e ? e.rememberedCoreSkills() : [];
}
function $ye(e) {
  try {
    return n().verdict?.commandPolicyGateAllows(e) ?? !1;
  } catch {
    return !1;
  }
}
function nI(e) {
  let r = n().verdict;
  if (!r) return "unregistered";
  return r.policyDenyKind(e);
}
function bkd(e) {
  return n().verdict?.policyDeniedInAnswer(e) === !0;
}
function g$e(e, r, t) {
  return n().verdict?.policyDeniedReason(e, r, t) ?? null;
}
function fZ() {
  return n().verdict?.complianceTaintsSettled() ?? !1;
}
function e1() {
  let e = n().verdict;
  if (e === void 0) return !1;
  try {
    return !e.policyLimitsCacheLoaded();
  } catch {
    return !0;
  }
}
function kkd() {
  let e = n().verdict;
  if (e === void 0) return "loaded";
  try {
    return e.autoDefaultVerdictState();
  } catch {
    return "pending";
  }
}
function Py() {
  let e = n().verdict;
  if (e === void 0) return !1;
  try {
    return e.policyVerdictAbsent();
  } catch {
    return !0;
  }
}
function vkd() {
  try {
    return n().verdict?.awaitsOwnVerdictSinceColdStart() ?? !0;
  } catch {
    return !0;
  }
}
function _Ke() {
  let e = n().verdict;
  if (e === void 0) return !1;
  try {
    return e.sessionVerdictUnattributed();
  } catch {
    return !0;
  }
}
function SKe() {
  try {
    return n().verdict?.sessionVerdictOwnFetched() ?? !1;
  } catch {
    return !1;
  }
}
function Ekd() {
  try {
    return n().verdict?.sessionVerdictFetchedForLivePrincipal() ?? !1;
  } catch {
    return !1;
  }
}
function s0n({ whenUnreadable: e = !0 } = {}) {
  let r = n().verdict;
  if (r === void 0) return !1;
  try {
    return r.verdictAbsentUnderHipaaRecord(e);
  } catch {
    return e;
  }
}
var kdo = "unreadable";
function L0a() {
  try {
    return n().verdict?.rowPrincipalStamp() ?? null;
  } catch {
    return kdo;
  }
}
function H0a(e) {
  let r = n().verdict;
  if (r === void 0) return !1;
  try {
    return r.rowOfAnotherPrincipal(e);
  } catch {
    return !0;
  }
}
function N0a() {
  let e = { stamp: kdo, hasAnswered: !1 };
  try {
    return n().verdict?.liveLogin() ?? e;
  } catch {
    return e;
  }
}
function Tkd() {
  let e = n().verdict;
  if (e === void 0) return !1;
  try {
    return e.principalSeenUnderHipaa();
  } catch {
    return !0;
  }
}
function jQr() {
  let e = n().verdict;
  if (e === void 0) return !1;
  try {
    return e.setAsideLoginSeenUnderHipaa();
  } catch {
    return !0;
  }
}
export {
  ckd,
  u7o,
  ukd,
  fkd,
  pkd,
  mkd,
  iri,
  hkd,
  gkd,
  Uo,
  arn,
  uZ,
  r0n,
  sO,
  t6,
  BQr,
  OD,
  ykd,
  _kd,
  Hv,
  lrn,
  Skd,
  wkd,
  $ye,
  nI,
  bkd,
  g$e,
  fZ,
  e1,
  kkd,
  Py,
  vkd,
  _Ke,
  SKe,
  Ekd,
  s0n,
  kdo,
  L0a,
  H0a,
  N0a,
  Tkd,
  jQr,
};
