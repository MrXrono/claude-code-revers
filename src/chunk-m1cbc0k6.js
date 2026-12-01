// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, at, Pm } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { kGt } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Wve } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { EZ, ijt } from "/$bunfs/root/chunk-xs6bnakv.js";
import {
  S2e,
  QRa,
  Qc,
  ht,
  iye,
  bt,
  BR,
  Yj,
  on,
  ya,
  tao,
  Rt,
  mm,
  kn,
  S,
  Da,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import {
  jnt,
  H5e,
  JFl,
  QFl,
  ZFl,
  e$l,
  ALr,
  x7i,
  t$l,
  CLr,
  n$l,
  o$l,
  r$l,
  $i,
  PLr,
  b8n,
  I7i,
  y$l,
  _$l,
  AHo,
  M7i,
  Xre,
  S$l,
} from "/$bunfs/root/chunk-nabj303b.js";
import { vi } from "/$bunfs/root/chunk-zrbddt86.js";
import {
  y6n,
  TC,
  hgt,
  aMs,
  gMt,
  C6n,
  hIl,
  _xr,
  P5t,
  k$s,
  Be,
  Mt,
  wde,
  xC,
  hx,
  XS,
  aLr,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { M0e, CG } from "/$bunfs/root/chunk-nvvbxqtp.js";
import { uRo, Skr } from "/$bunfs/root/chunk-zc3x21rr.js";
import { dS } from "/$bunfs/root/chunk-prprcq6x.js";
import { aie } from "/$bunfs/root/chunk-g094wmcq.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { randomUUID as oe } from "crypto";
var _e = "tengu_lantern_wick_release",
  J = "tengu_lantern_wick_braid",
  ge = "tengu_lantern_wick_braid_text",
  Re = "tengu_lantern_wick_braid_release",
  Ae = "tengu_lantern_wick_text_by_model",
  he = "tengu_lantern_wick_release_by_model";
function Z(e, t, n) {
  return G(e, n) ?? S(t, "");
}
function G(e, t) {
  let n = S(e, {});
  if (!De(n)) return;
  return [t, bt(t), "default"].map((o) => n[o]).find((o) => typeof o === "string");
}
function ee(e) {
  if (ALr()) {
    let n = kGt(e);
    if (n === null) {
      if (typeof e === "string" && e.trim() !== "")
        a("usage_limit_served_text_rejected", "release_text");
      return "";
    }
    if (typeof e === "string" && n !== e.trim())
      a("usage_limit_served_text_altered", "release_text");
    return `[${n}]`;
  }
  let t = typeof e === "string" ? e.trim() : "";
  return t ? `[${t}]` : "";
}
function k(e) {
  for (let t = e.length - 1; t >= 0; t--) {
    let n = e[t];
    if (n?.type === "user" && n.usageLimitNote !== void 0) return n.usageLimitNote;
  }
  return;
}
function* gwl(
  e,
  {
    resumeActive: t,
    isMainLoop: n,
    querySource: o,
    depth: s,
    continuesInterruptedWork: u,
    model: _,
    toolUseContext: y,
    now: f,
    uuid: I,
  },
) {
  let { agentContext: E } = y,
    pe =
      !n &&
      o.startsWith("agent:") &&
      E.agentType !== "teammate" &&
      !(E.agentType === "subagent" && E.workflowRunId);
  if (t || !(n || pe)) return e;
  let A = [];
  try {
    let R = n && s === 0 && k$s(e),
      O = R && M7i();
    if (n && s === 0 && !O) I7i();
    let V = !1,
      L = !1;
    if (n && (s > 0 || O)) {
      if (((L = y$l()), O && !L)) {
        let d = k(e);
        if (d !== "wrap_up" && d !== "near_limit") I7i();
      }
    }
    if (n ? L : M7i() && S(J, !1) === !0 && k(e) !== "wrap_up") {
      let d = (n ? null : x7i(S(ge, ""))) ?? x7i(Z(Ae, e$l, _)),
        U = d !== null ? "custom" : ZFl(S(QFl, "off"));
      if (U !== "off") {
        if (
          (A.push(
            Be({
              content: d ?? (U === "next-steps" ? t$l : JFl),
              isMeta: !0,
              turnCompanion: !0,
              usageLimitNote: "wrap_up",
              now: f,
              uuidFn: I,
            }),
          ),
          c(n ? "usage_limit_grace_wrapup" : "usage_limit_grace_wrapup_subagent", {
            next_steps: U === "next-steps",
            custom: U === "custom",
          }),
          (V = !0),
          n)
        )
          _$l();
      }
    }
    let X = !n || R ? Xre() : null,
      Y = X !== null && X.extraUsageStatus === void 0,
      D;
    if (n) {
      let d = s === 0 ? k(e) : void 0;
      D = !Y && !u && (d === "wrap_up" || d === "near_limit");
    } else D = !Y && k(e) === "wrap_up" && S(J, !1) === !0;
    if (D) {
      let d = (n ? "" : ee(S(Re, ""))) || ee(Z(he, _e, _));
      if (d)
        A.push(
          Be({
            content: d,
            isMeta: !0,
            turnCompanion: !0,
            usageLimitNote: "release",
            now: f,
            uuidFn: I,
          }),
        ),
          c(n ? "usage_limit_grace_release" : "usage_limit_grace_release_subagent");
    }
    if (n && s > 0 && S$l() && S(CLr, !1)) {
      if ((A.push(Mt(o$l, r$l)), !V))
        A.push(
          Be({
            content: n$l,
            isMeta: !0,
            turnCompanion: !0,
            usageLimitNote: "near_limit",
            now: f,
            uuidFn: I,
          }),
        );
      c("usage_limit_near_wrapup");
    }
  } catch (R) {
    i(R);
  }
  let N = [];
  for (let R of A) if ((yield R, R.type === "user")) N.push(R);
  return N.length === 0 ? e : [...e, ...N];
}
var be = "later",
  H =
    "Your claude.ai usage limit has reset. Continue the task you were working on when the limit was reached; do not repeat work that is already complete.",
  ve = "tengu_lantern_wick_resume_by_model",
  ae =
    "Your claude.ai usage is available again before the usage-limit reset. Continue the task you were working on when the limit was reached; do not repeat work that is already complete.";
function eAs(e) {
  return e === H || e === ae || (zhn() && e.trim() === z().trim());
}
var se = 3,
  te = [60000, 300000],
  Ce = 30000,
  ye = 90000,
  Ue = 1800000,
  ke = 21600000,
  Se = 60000;
function Te() {
  return {
    state: { phase: "idle" },
    consecutiveRearms: 0,
    continuationsSinceHumanPrompt: 0,
    humanPrompts: 0,
    armedAtMs: 0,
    armedFor: void 0,
    lastArmedResetsAtSeconds: 0,
    lastObservedMs: null,
    takeoverUuids: new Set(),
    queuedBeforeArmUuids: new Set(),
    handoffInProgress: !1,
    dispatchingTakeoverUuids: new Set(),
    pendingContinuationUuid: null,
    activeTurnClaim: null,
    episodeArmOrigin: "dialog",
    sleptThroughReset: !1,
    confirmingMainModel: !1,
    recheckRequestedWhileConfirming: !1,
    armedResetKeys: new Set(),
    autoArmDedupeResetKeys: new Set(),
    changed: ze(),
    events: ze(),
    autoContinueKeyPresence: "unscanned",
    storageV5: void 0,
    unsubscribeSettingsChanges: null,
    unknowableRescanDelayMs: 2000,
    unknowableRescanTimer: void 0,
    revocationRescan: "idle",
    revocationRescanGeneration: 0,
    limitsSubscriptionStarted: !1,
    unsubscribeQuotaRejected: null,
    unsubscribeSessionSwitch: null,
  };
}
var we = new W(Te);
function r() {
  let e = F().host,
    t = we.of(e),
    n = hgt.of(e);
  if (!n.provided)
    n.provide(() => g(t)),
      (n.humanPrompts = () => t.humanPrompts),
      (n.announceHeld = () => t.events.emit("workflow-held"));
  return t;
}
function B(e, t, n = 0) {
  if (typeof e !== "number" && typeof e !== "string") return t;
  let o = Number(e);
  if (!Number.isFinite(o) || o < 0) return t;
  return Math.min(Math.max(Math.round(o), n), ke);
}
var Me = 60000;
function pkr() {
  return K(r());
}
function K(e) {
  return Skr(e.autoContinueKeyPresence);
}
function ywl(e) {
  let t = r();
  if (e === "auto_restore_cancel") return;
  if (!g(t)) return;
  x(t, "conversation_reset");
}
var Qe = 2;
async function T(e, t = Qe) {
  try {
    e.autoContinueKeyPresence = await ijt("autoContinueAtUsageLimit", e.storageV5);
  } catch (n) {
    (e.autoContinueKeyPresence = "unknowable"), i(n);
  }
  if (e.autoContinueKeyPresence !== "unknowable")
    (e.revocationRescan = "idle"), e.revocationRescanGeneration++;
  if ((clearTimeout(e.unknowableRescanTimer), e.autoContinueKeyPresence === "unknowable" && t > 0))
    (e.unknowableRescanTimer = setTimeout(
      (n, o) => {
        T(n, o);
      },
      e.unknowableRescanDelayMs,
      e,
      t - 1,
    )),
      e.unknowableRescanTimer.unref?.();
}
function _wl() {
  let e = EZ("autoContinueAtUsageLimit")[0]?.source;
  return e === void 0 || e === "userSettings";
}
function Ghn(e) {
  return (
    Rt() &&
    kn()?.billingType !== "usage_based" &&
    TC(e) &&
    e.dailyCapPaused !== !0 &&
    !H5e(e) &&
    hIl()
  );
}
function ket() {
  return r().state;
}
function Swl() {
  let e = r();
  return e.state.phase === "armed" && e.episodeArmOrigin === "auto";
}
function ue(e) {
  let t = $i();
  if (t.status === "rejected" && t.resetsAt !== void 0) e.armedResetKeys.add(t.resetsAt);
}
function mkr(e) {
  return r().armedResetKeys.has(e);
}
function Mee() {
  return r().state.phase === "armed";
}
function g(e) {
  return (
    e.state.phase === "armed" ||
    e.state.phase === "stale" ||
    e.activeTurnClaim !== null ||
    e.dispatchingTakeoverUuids.size > 0 ||
    xC().some((t) => w(e, t)) ||
    aLr((t) => w(e, t))
  );
}
function xe(e) {
  return aie(e) && wde(e);
}
function w(e, t) {
  return t.uuid !== void 0 && (t.uuid === e.pendingContinuationUuid || e.takeoverUuids.has(t.uuid));
}
function zhn() {
  return g(r());
}
function dRo(e) {
  return Q(r(), e);
}
function Q(e, t) {
  return t === "armed" || t === "stale" || j(e);
}
function DKn() {
  return j(r());
}
function j(e) {
  let t = e.pendingContinuationUuid;
  return t !== null && xC().some((n) => n.uuid === t);
}
function w4t(e) {
  return e !== void 0 && e === r().pendingContinuationUuid;
}
function LKn(e) {
  return r().events.subscribe(e);
}
function cRo(e) {
  return r().changed.subscribe(e);
}
function v(e, t) {
  (e.state = t), e.changed.emit();
}
function Pe() {
  let e = aMs(),
    t = B(e.jitterMinMs, Ce),
    n = Math.max(t, B(e.jitterMaxMs, ye));
  return Math.round(t + Math.random() * (n - t));
}
function Ie(e, t, n) {
  let o = e * 1000 + Pe();
  if (t === null) return o;
  let s = te[t] ?? te.at(-1) ?? 0;
  return Math.max(o, n + s);
}
function D$i(e, t = Date.now(), n = "dialog", o) {
  return ie(r(), e, t, n, o);
}
function ie(e, t, n, o, s) {
  if (!Ghn(t)) return !1;
  if ((fe(e, s), (e.consecutiveRearms = 0), o === "dialog")) e.continuationsSinceHumanPrompt = 0;
  e.takeoverUuids.clear(), e.dispatchingTakeoverUuids.clear(), e.queuedBeforeArmUuids.clear();
  for (let u of xC())
    if (xe(u) || (u.mode === "bash" && wde(u)))
      (u.uuid ??= oe()), e.queuedBeforeArmUuids.add(u.uuid);
  return (
    (e.armedAtMs = n),
    (e.armedFor = dS()),
    c("quota_auto_resume"),
    l("tengu_quota_auto_resume_offer_armed", { origin: p(o) }),
    re(e, t.resetsAt ?? 0, null, n, o),
    e.events.emit("armed"),
    !0
  );
}
function L$i(e, t = Date.now(), n) {
  let o = r();
  if (!Ghn(e)) return !1;
  if (o.handoffInProgress) return !1;
  if (!K(o) || !_xr()) return !1;
  if (Da()) return !1;
  let s = e.resetsAt ?? 0;
  if (s * 1000 - t > y6n) return !1;
  if (He(e.rateLimitType, ht())) return !1;
  if (g(o) || o.autoArmDedupeResetKeys.has(s)) return !1;
  if (o.continuationsSinceHumanPrompt >= se) return (le(o, s, "continuation_cap"), !1);
  if (!ie(o, e, t, "auto", n)) return !1;
  return (o.events.emit("auto-armed"), !0);
}
function wwl(e, t, n = Date.now(), o) {
  try {
    let s = e && t === "completed" ? AHo(n) : null;
    if (s === null) return !1;
    let u = r();
    if (g(u))
      return (
        me(u, s, "main_thread"), u.state.phase === "armed" && u.state.resetsAtSeconds === s.resetsAt
      );
    return L$i(s, n, o);
  } catch (s) {
    return (i(s), !1);
  }
}
function re(e, t, n, o, s = "dialog") {
  P(e),
    (e.episodeArmOrigin = s),
    (e.lastArmedResetsAtSeconds = t),
    e.autoArmDedupeResetKeys.add(t),
    e.armedResetKeys.add(t),
    ue(e),
    (e.activeTurnClaim = null),
    (e.sleptThroughReset = !1),
    (e.lastObservedMs = o);
  let u = Ie(t, n, o);
  l("tengu_quota_auto_resume_armed", {
    resets_in_sec: Math.max(0, Math.round(t - o / 1000)),
    rearm: n === null ? 0 : n + 1,
  }),
    v(e, {
      phase: "armed",
      resetsAtSeconds: t,
      fireAtMs: u,
      consecutiveRearms: e.consecutiveRearms,
    });
}
function b4t() {
  Ee(r());
}
function E1e(e) {
  return (...t) => {
    let n = e(...t);
    if (n !== !1) b4t();
    return n;
  };
}
async function Ee(e) {
  if (e.state.phase !== "armed") return;
  if (e.confirmingMainModel) {
    e.recheckRequestedWhileConfirming = !0;
    return;
  }
  e.confirmingMainModel = !0;
  try {
    for (;;) {
      if (((e.recheckRequestedWhileConfirming = !1), iye(Qc()) !== null)) return;
      let t = ht(),
        n = e.state,
        o = await b8n(t, void 0, e.storageV5);
      if (e.state.phase !== "armed" || C(e, !0)) return;
      if (e.recheckRequestedWhileConfirming || ht() !== t || e.state !== n) continue;
      if (o === null || !Fe(o)) return;
      Ne(e);
      return;
    }
  } catch (t) {
    i(t);
  } finally {
    e.confirmingMainModel = !1;
  }
}
function Ne(e) {
  ce(e, ae),
    l("tengu_quota_auto_resume_fired", {
      rearm: e.consecutiveRearms,
      waited_ms: Math.max(0, Math.round(Date.now() - e.armedAtMs)),
      early: 1,
    }),
    (e.lastObservedMs = null),
    v(e, { phase: "idle" }),
    e.events.emit("fired-now");
}
function Oe(e) {
  switch (e) {
    case "escape":
    case "ctrl_c":
    case "kill_agents_chord":
      return !0;
    case "dialog":
    case "low_priority":
    case "juniper_tide":
    case "cedar_ember":
    case "model_switch":
    case "account_switch":
    case "conversation_reset":
    case "background_handoff":
    case "relaunch":
    case "desktop_handoff":
    case "cloud_handoff":
    case "process_exit":
      return !1;
  }
}
function Le(e) {
  switch (e) {
    case "low_priority":
    case "juniper_tide":
    case "cedar_ember":
    case "model_switch":
    case "account_switch":
    case "conversation_reset":
    case "background_handoff":
    case "relaunch":
    case "desktop_handoff":
    case "cloud_handoff":
    case "process_exit":
      return !0;
    case "escape":
    case "ctrl_c":
    case "kill_agents_chord":
    case "dialog":
      return !1;
  }
}
function k5(e) {
  x(r(), e);
}
function x(e, t) {
  if (g(e)) ue(e);
  if (Le(t)) e.autoArmDedupeResetKeys.clear();
  let n = Q(e, e.state.phase);
  if (b(e) && e.state.phase === "idle") l("tengu_quota_auto_resume_cancelled", { reason: p(t) });
  if ((M(e, t), n && Oe(t))) e.events.emit("cancelled");
}
var hkr = {
  background_handoff:
    "Automatic continue cancelled \xB7 this session moved to the background, so the task will not resume on its own when the usage limit resets",
  relaunch:
    "Automatic continue cancelled \xB7 Claude Code relaunched during the wait, so the task will not resume on its own when the usage limit resets (send a prompt then to continue)",
  desktop_handoff:
    "Automatic continue cancelled \xB7 this session moved to Claude Desktop, so the task will not resume on its own when the usage limit resets (continue it there)",
  cloud_handoff:
    "Automatic continue cancelled \xB7 sending this session to the cloud, so the task will not resume here on its own when the usage limit resets (continue it in the cloud session)",
  process_exit:
    "Automatic continue cancelled \xB7 Claude Code exited during the wait, so the task will not resume on its own when the usage limit resets (send a prompt after the reset to continue)",
};
function gkr(e) {
  let t = r();
  if (((t.handoffInProgress = !0), !g(t))) return !1;
  let n = Q(t, t.state.phase);
  return (x(t, e), n);
}
function HOt() {
  r().handoffInProgress = !1;
}
function ykr(e, { dispatching: t = !1, isTyped: n = !1 } = {}) {
  let o = r();
  if (((o.continuationsSinceHumanPrompt = 0), n && (!ya() || mm() || tao()))) o.humanPrompts++;
  if (!g(o)) return;
  if ((de(o), o.takeoverUuids.add(e), t)) o.dispatchingTakeoverUuids.add(e);
  o.changed.emit();
}
function P(e, { keepIfDrained: t = !1 } = {}) {
  if (e.pendingContinuationUuid === null) return !1;
  let n = e.pendingContinuationUuid,
    o = XS((s) => s.uuid === n).length > 0;
  if (o || !t) (e.pendingContinuationUuid = null), e.changed.emit();
  return o;
}
function We(e) {
  switch (e) {
    case "escape":
    case "ctrl_c":
    case "kill_agents_chord":
    case "dialog":
    case "low_priority":
    case "juniper_tide":
    case "cedar_ember":
    case "model_switch":
    case "account_switch":
    case "setting_off":
    case "manual_submit":
    case "conversation_reset":
    case "killswitch":
    case "rearm_cap":
    case "continuation_cap":
    case "horizon_exceeded":
    case "continuation_dropped":
    case "background_handoff":
    case "relaunch":
    case "desktop_handoff":
    case "cloud_handoff":
    case "process_exit":
      return !0;
    case "fired":
    case "stale":
      return !1;
  }
}
function M(e, t) {
  if (e.state.phase === "idle") return;
  if (We(t)) l("tengu_quota_auto_resume_cancelled", { reason: p(t) });
  v(e, { phase: "idle" });
}
function H$i(e, t) {
  let n = r();
  if (n.state.phase !== "armed" || C(n, (n.lastObservedMs ?? e) < n.state.fireAtMs + Se))
    return "idle";
  let o = n.lastObservedMs ?? n.state.fireAtMs;
  n.lastObservedMs = e;
  let s = e - o,
    u = B(aMs().graceMs, Ue, Me);
  if (s > u && e >= n.state.fireAtMs) n.sleptThroughReset = !0;
  if (t || e < n.state.fireAtMs || P5t(n.armedFor) === "missing") return "pending";
  if (n.sleptThroughReset)
    return (
      (n.sleptThroughReset = !1),
      a("quota_auto_resume", "stale"),
      l("tengu_quota_auto_resume_stale", { late_by_ms: Math.round(e - n.state.fireAtMs) }),
      v(n, { phase: "stale" }),
      n.events.emit("stale"),
      "stale"
    );
  return (
    ce(n),
    l("tengu_quota_auto_resume_fired", {
      rearm: n.state.consecutiveRearms,
      waited_ms: Math.max(0, Math.round(e - n.armedAtMs)),
    }),
    M(n, "fired"),
    "fired"
  );
}
function z() {
  let e = G(ve, ht());
  if (ALr()) {
    let t = kGt(e);
    if (t === null || /[/@]/.test(t) || CG.includes(t) || M0e(t) !== t) {
      if (e !== void 0 && e.trim() !== "") a("usage_limit_served_text_rejected", "resume_prompt");
      return H;
    }
    if (e !== void 0 && t !== e.trim()) a("usage_limit_served_text_altered", "resume_prompt");
    return t;
  }
  return e !== void 0 && e.trim() !== "" ? e : H;
}
function ce(e, t = z()) {
  P(e), e.continuationsSinceHumanPrompt++;
  let n = oe();
  (e.pendingContinuationUuid = n),
    (e.activeTurnClaim = null),
    e.changed.emit(),
    hx({
      agentId: at(),
      mode: "prompt",
      priority: be,
      value: t,
      uuid: n,
      origin: { kind: "auto-continuation" },
      isMeta: !0,
      skipSlashCommands: !0,
      workload: Wve,
    });
}
function N$i() {
  return F$i() ? z() : null;
}
function F$i() {
  let e = r();
  return e.state.phase === "stale" && !C(e);
}
function bwl(e) {
  let t = r(),
    n = t.pendingContinuationUuid;
  if (n === null || !e.some((o) => o.uuid === n)) return e;
  if (!C(t)) return e;
  return e.filter((o) => o.uuid !== n);
}
function Ge(e) {
  if (e.episodeArmOrigin !== "auto" || K(e)) return ((e.revocationRescan = "idle"), !1);
  if (uRo() === void 0 && e.autoContinueKeyPresence === "unknowable") {
    if (e.revocationRescan === "idle") {
      e.revocationRescan = "pending";
      let t = ++e.revocationRescanGeneration;
      return (
        T(e).finally(() => {
          if (e.revocationRescan === "pending" && t === e.revocationRescanGeneration)
            e.revocationRescan = "done";
        }),
        !1
      );
    }
    if (e.revocationRescan === "pending") return !1;
  }
  return ((e.revocationRescan = "idle"), !0);
}
function C(e, t = !1) {
  if (!gMt()) return (h(e, "killswitch"), !0);
  if (Ge(e)) return (h(e, "setting_off"), !0);
  let n = P5t(e.armedFor);
  if (n === "other" || (n === "missing" && !t))
    return (e.autoArmDedupeResetKeys.clear(), h(e, "login_changed"), !0);
  return !1;
}
function de(e) {
  if ((P(e, { keepIfDrained: !0 }), e.state.phase === "stale"))
    l("tengu_quota_auto_resume_stale_resumed", {}), (e.lastObservedMs = null), M(e, "stale");
  else if (e.state.phase === "armed") (e.lastObservedMs = null), M(e, "manual_submit");
}
function h(e, t) {
  l("tengu_quota_auto_resume_cancelled", { reason: p(t) }),
    b(e),
    v(e, { phase: "idle" }),
    e.events.emit(
      t === "horizon_exceeded"
        ? "horizon-exceeded"
        : t === "rearm_cap" || t === "continuation_cap"
          ? "cap-exhausted"
          : t === "login_changed"
            ? "login-changed"
            : "disabled",
    );
}
function le(e, t, n) {
  m("quota_auto_resume", n), e.autoArmDedupeResetKeys.add(t), h(e, n);
}
function qe(e, t) {
  return e.episodeArmOrigin === "auto" && t * 1000 - Date.now() > y6n;
}
function kwl(e) {
  let t = r();
  for (let f of e.turnUuids) t.dispatchingTakeoverUuids.delete(f);
  if (e.isHumanTakeover) t.continuationsSinceHumanPrompt = 0;
  let n = t.pendingContinuationUuid !== null && e.turnUuids.includes(t.pendingContinuationUuid),
    o = e.turnUuids.some((f) => t.takeoverUuids.has(f)),
    s = Q(t, t.state.phase) || n,
    u =
      e.isHumanTakeover &&
      !o &&
      e.humanCommandUuids.length > 0 &&
      e.humanCommandUuids.every((f) => f !== void 0 && t.queuedBeforeArmUuids.has(f)),
    _ = null;
  if (u && !n) return null;
  if (u) _ = "continuation";
  else if (e.isHumanTakeover && (o || s)) (_ = "takeover"), de(t);
  else if (n) _ = "continuation";
  if (_ === null) return null;
  if (t.activeTurnClaim !== null)
    i(Error("quota auto-resume: a turn claimed the episode while another claim was outstanding"));
  let y = { kind: _, queried: e.willQuery };
  return ((t.activeTurnClaim = y), t.changed.emit(), y);
}
function vwl(e, t) {
  let n = r();
  for (let u of t) n.dispatchingTakeoverUuids.delete(u);
  if (e !== null) {
    if (e !== n.activeTurnClaim) return;
    if (((n.activeTurnClaim = null), n.changed.emit(), n.state.phase !== "idle")) return;
    if (xC().some((u) => w(n, u))) return;
    if ((b(n), e.kind === "continuation" && !e.queried)) ne(n);
    return;
  }
  let o = n.pendingContinuationUuid !== null && t.includes(n.pendingContinuationUuid);
  if (
    (o || t.some((u) => n.takeoverUuids.has(u))) &&
    n.state.phase === "idle" &&
    n.activeTurnClaim === null &&
    !xC().some((u) => w(n, u))
  ) {
    if ((b(n), o)) ne(n);
  }
}
function ne(e) {
  m("quota_auto_resume", "continuation_dropped"),
    l("tengu_quota_auto_resume_cancelled", { reason: p("continuation_dropped") }),
    e.events.emit("continuation-dropped");
}
function b(e) {
  (e.consecutiveRearms = 0),
    (e.lastArmedResetsAtSeconds = 0),
    (e.episodeArmOrigin = "dialog"),
    (e.revocationRescan = "idle"),
    e.revocationRescanGeneration++,
    e.takeoverUuids.clear(),
    e.dispatchingTakeoverUuids.clear(),
    e.queuedBeforeArmUuids.clear(),
    (e.lastObservedMs = null),
    (e.activeTurnClaim = null);
  let t = P(e);
  return (e.changed.emit(), t);
}
function Fe(e) {
  return e.status !== "rejected" || e.isUsingOverage === !0 || e.overageInUse === !0;
}
function me(e, t, n) {
  if (!TC(t) || t.dailyCapPaused === !0 || !C6n()) return;
  let o = t.resetsAt ?? 0;
  if (g(e) && HKn(t.rateLimitType, ht())) e.autoArmDedupeResetKeys.add(o);
  if (e.state.phase === "armed") {
    if (o * 1000 > e.state.fireAtMs && HKn(t.rateLimitType, ht())) q(e, o, null);
    return;
  }
  if (j(e)) return;
  if (e.state.phase === "stale") return;
  let s = e.activeTurnClaim;
  if (s === null) return;
  if (n !== "main_thread") return;
  if (s.kind === "takeover") {
    if (
      ((e.consecutiveRearms = 0),
      q(e, HKn(t.rateLimitType, ht()) ? o : e.lastArmedResetsAtSeconds, null) &&
        e.episodeArmOrigin === "auto")
    )
      e.events.emit("taken-over");
    return;
  }
  if (H5e(t) && e.episodeArmOrigin === "dialog") {
    l("tengu_quota_auto_resume_cancelled", { reason: p("no_limit_named") }), b(e);
    return;
  }
  if (e.continuationsSinceHumanPrompt >= se) {
    le(e, o, "rearm_cap");
    return;
  }
  let u = e.consecutiveRearms;
  e.consecutiveRearms++, q(e, o, u);
}
function q(e, t, n) {
  if (C(e, !0)) return !1;
  if (qe(e, t)) return (h(e, "horizon_exceeded"), !1);
  return (re(e, t, n, Date.now(), e.episodeArmOrigin), e.events.emit("rearmed"), !0);
}
function He(e, t) {
  if (e !== "seven_day_opus" && e !== "seven_day_sonnet") return !1;
  if (HKn(e, t)) return !1;
  let n = iye(Qc());
  if (e === "seven_day_opus" && n === "opus") return !1;
  if (e === "seven_day_sonnet" && n === "sonnet") return !1;
  return !0;
}
function HKn(e, t) {
  switch (e) {
    case "five_hour":
    case "seven_day":
    case "overage":
      return !0;
    case "seven_day_opus":
      return S2e(bt(t));
    case "seven_day_sonnet":
      return QRa(bt(t));
    case "seven_day_overage_included": {
      if (Yj(t)) return !0;
      let n = BR(on(t));
      if (n === null) return !1;
      let o = n.toLowerCase();
      return jnt().some((s) => s.toLowerCase() === o);
    }
    case void 0:
      return !1;
  }
  return !1;
}
function _kr(e, t) {
  return HKn(e.rateLimitType, t) || bt(e.model, { identity: !0 }) === bt(t, { identity: !0 });
}
function $$i(e) {
  fe(r(), e);
}
function fe(e, t) {
  if (e.limitsSubscriptionStarted) return;
  (e.limitsSubscriptionStarted = !0),
    (e.storageV5 = t),
    (e.unsubscribeQuotaRejected = PLr((n, o) => me(e, n, o))),
    T(e),
    (e.unsubscribeSettingsChanges = vi.subscribe(() => {
      T(e);
    })),
    (e.unsubscribeSessionSwitch = Pm((n, o) => {
      if (Qmt(o)) x(e, "conversation_reset"), (e.handoffInProgress = !1);
    }));
}
function Qmt(e) {
  switch (e) {
    case "clear":
    case "resume":
    case "remote_attach":
      return !0;
    case "fork":
    case "cd":
    case "spare_claim":
    case "hydrate":
    case "startup_custom_id":
      return !1;
  }
}
export {
  gwl,
  eAs,
  pkr,
  ywl,
  _wl,
  Ghn,
  ket,
  Swl,
  mkr,
  Mee,
  zhn,
  dRo,
  DKn,
  w4t,
  LKn,
  cRo,
  D$i,
  L$i,
  wwl,
  b4t,
  E1e,
  k5,
  hkr,
  gkr,
  HOt,
  ykr,
  H$i,
  N$i,
  F$i,
  bwl,
  kwl,
  vwl,
  HKn,
  _kr,
  $$i,
  Qmt,
};
