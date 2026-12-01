// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
function cet(e) {
  let { wakes: t } = le().wakes,
    n = t.get(e);
  if (!n)
    (n = {
      coalesceTimer: null,
      rescanWanted: !1,
      lastScanScheduledAt: 0,
      rescanArgs: null,
      newestKickAt: 0,
      kickSettled: !0,
      kickCount: 0,
      pendingConfirm: null,
      pendingSeed: null,
      lastWakeArgs: null,
      inFlightScan: null,
      idleRescanCancel: null,
      idleRescanUnmuted: !1,
      idlePassOwed: null,
      cancelGeneration: 0,
      readRetryTimer: null,
      readRetryAttempts: 0,
    }),
      t.set(e, n);
  return n;
}
function _1e(e) {
  for (let [t, n] of le().wakes.wakes) {
    if (e !== void 0 && t !== e) continue;
    if (n.coalesceTimer) clearTimeout(n.coalesceTimer), (n.coalesceTimer = null);
    if (
      ((n.rescanWanted = !1),
      (n.pendingConfirm = null),
      (n.pendingSeed = null),
      (n.newestKickAt = 0),
      (n.kickSettled = !0),
      (n.lastScanScheduledAt = 0),
      (n.rescanArgs = null),
      n.idleRescanCancel?.(),
      (n.idleRescanCancel = null),
      (n.idleRescanUnmuted = !1),
      (n.idlePassOwed = null),
      n.readRetryTimer)
    )
      clearTimeout(n.readRetryTimer), (n.readRetryTimer = null);
    (n.readRetryAttempts = 0), n.cancelGeneration++;
  }
}
function q2n() {
  le().wakes.scanGeneration++;
}
function KAo(e) {
  let { slugEpochs: t } = le().wakes;
  t.set(e, (t.get(e) ?? 0) + 1);
}
function l(e) {
  return le().wakes.slugEpochs.get(e) ?? 0;
}
function cre(e) {
  return le().wakes.scanGeneration + l(e);
}
function BSe(e) {
  return le().wakes.stopGenerations.get(e) ?? 0;
}
function i(e) {
  let { stopGenerations: t } = le().wakes;
  t.set(e, (t.get(e) ?? 0) + 1);
}
function Dwr(e, t) {
  let { latchChangedAt: n } = le().wakes;
  if (t === void 0) n.set(e, Date.now());
  else if (Number.isFinite(t)) n.set(e, Math.min(t, Date.now()));
  else n.delete(e);
}
var a = Dwr;
function ONi(e) {
  return le().wakes.latchChangedAt.get(e);
}
function VAo(e) {
  let { wakes: t } = le();
  a(e),
    t.stoppedSlugs.add(e),
    t.sweptSlugs.delete(e),
    t.orphanedSweptSlugs.delete(e),
    i(e),
    t.pendingResumeDisclosure.delete(e);
}
function Lwr(e) {
  let { wakes: t } = le();
  if (t.stoppedSlugs.has(e)) a(e);
  t.stoppedSlugs.delete(e), t.sweptSlugs.delete(e), t.orphanedSweptSlugs.delete(e);
}
function OT(e) {
  return le().wakes.stoppedSlugs.has(e);
}
function IT(e) {
  let t = le();
  return t.wakes.stoppedSlugs.has(e) || t.durable.stopLatches.isStopped(e);
}
function yhn(e) {
  let { wakes: t } = le();
  if (!t.stoppedSlugs.has(e)) a(e), t.stoppedSlugs.add(e), t.sweptSlugs.add(e), i(e);
  else {
    let n = t.yieldedSlugs.get(e);
    if (n !== void 0) (n.wasPaused = !0), i(e);
  }
  (t.humanTurnAtScanGeneration = null),
    t.liftedAtScanGeneration.delete(e),
    t.orphanedSweptSlugs.delete(e),
    t.pendingResumeDisclosure.delete(e);
}
function bC(e) {
  return le().wakes.sweptSlugs.has(e);
}
function c_l() {
  return le().wakes.sweptSlugs;
}
function u_l() {
  let { wakes: e } = le();
  for (let t of e.sweptSlugs) e.orphanedSweptSlugs.add(t);
}
function INi(e, t) {
  let { wakes: n } = le(),
    o = n.yieldedSlugs.get(e);
  if (o !== void 0) {
    o.msgIds.add(t);
    return;
  }
  let r = n.sweptSlugs.has(e) && !n.orphanedSweptSlugs.has(e),
    s = {
      msgIds: new Set([t]),
      wasPaused: r,
      stopGeneration: -1,
      scanGeneration: n.scanGeneration,
      announced: !1,
      stoppedElsewhere: !1,
      latchClockBefore: n.latchChangedAt.get(e),
    };
  n.yieldedSlugs.set(e, s);
  let d = n.humanTurnAtScanGeneration;
  yhn(e),
    (n.humanTurnAtScanGeneration = d),
    a(e, s.latchClockBefore ?? Number.NaN),
    (s.stopGeneration = BSe(e));
}
function f_l(e) {
  let t = le().wakes.yieldedSlugs.get(e);
  if (t !== void 0) t.announced = !0;
}
function p_l(e) {
  return le().wakes.yieldedSlugs.get(e)?.announced === !0;
}
function m_l(e, t) {
  let { wakes: n } = le(),
    o = n.yieldedSlugs.get(e);
  if (o === void 0 || !o.msgIds.delete(t) || o.msgIds.size > 0) return !1;
  if (
    (n.yieldedSlugs.delete(e),
    !o.wasPaused && BSe(e) === o.stopGeneration && n.scanGeneration === o.scanGeneration)
  )
    Lwr(e), a(e, o.latchClockBefore ?? Number.NaN);
  else a(e);
  return !0;
}
function h_l(e) {
  le().wakes.yieldedSlugs.delete(e);
}
function g_l(e, t) {
  let n = le().wakes.yieldedSlugs.get(e);
  if (n === void 0 || !n.msgIds.has(t)) return !1;
  return ((n.stoppedElsewhere = !0), VAo(e), !0);
}
function y_l(e) {
  return le().wakes.yieldedSlugs.get(e)?.stoppedElsewhere === !0;
}
function Oee(e) {
  return le().wakes.yieldedSlugs.has(e);
}
function MNi(e) {
  let { wakes: t } = le(),
    n = t.yieldedSlugs.get(e);
  return (
    n !== void 0 &&
    !n.wasPaused &&
    BSe(e) === n.stopGeneration &&
    t.scanGeneration === n.scanGeneration
  );
}
function Hmt(e) {
  let { wakes: t } = le();
  return t.orphanedSweptSlugs.has(e) || t.yieldedSlugs.has(e);
}
function DNi(e) {
  let { autoReact: t, live: n, builtInArtifactHiddenForMcp: o } = le(),
    r = n.supervisors.get(e);
  return (
    t.userDisarmed ||
    IT(e) ||
    t.wakeEnabledMemo === !1 ||
    (o
      ? (r !== void 0 && !r.stopped && r.autoReactWiring === void 0) ||
        t.artifacts.get(e)?.ruleWithheldNoted === !0
      : (t.artifacts.get(e)?.lastProbeDeniedBy ?? null) !== null) ||
    (r !== void 0 && !r.stopped && r.armedVia === "mcp_write")
  );
}
function u(e, t, n) {
  if ((t(n), !e.summonArmOkReported)) (e.summonArmOkReported = !0), c("artifact_summon_arm_emit");
}
function p(e, t, n) {
  let o = e.activitySenders.get(t);
  if (o === void 0) return;
  let r = e.summonDeclared.get(t);
  if (n && r !== !0) e.summonDeclared.set(t, !0), u(e, o, "arm:0");
  else if (!n && r === !0) e.summonDeclared.set(t, !1), u(e, o, "arm");
}
function y5(e, t) {
  p(e, t, DNi(t));
}
function _hn(e) {
  for (let t of e.activitySenders.keys()) y5(e, t);
}
function __l(e, t) {
  e.summonDeclared.delete(t), y5(e, t);
}
function S_l(e, t) {
  e.summonDeclared.delete(t);
}
export {
  cet,
  _1e,
  q2n,
  KAo,
  cre,
  BSe,
  Dwr,
  ONi,
  VAo,
  Lwr,
  OT,
  IT,
  yhn,
  bC,
  c_l,
  u_l,
  INi,
  f_l,
  p_l,
  m_l,
  h_l,
  g_l,
  y_l,
  Oee,
  MNi,
  Hmt,
  DNi,
  y5,
  _hn,
  __l,
  S_l,
};
