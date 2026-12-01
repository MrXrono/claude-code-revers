// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ew } from "/$bunfs/root/chunk-t20x3018.js";
import { ez } from "/$bunfs/root/chunk-n0pkg9j9.js";
import { eze } from "/$bunfs/root/chunk-447wgs5b.js";
import { Ei } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { pn } from "/$bunfs/root/chunk-bsm28qf6.js";
import { Js } from "/$bunfs/root/chunk-jcvt2azr.js";
import { uJt } from "/$bunfs/root/chunk-jxhzwy5w.js";
import { Yx } from "/$bunfs/root/chunk-hftd0jk1.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { createHash as k } from "crypto";
function $qs(e) {
  let n = k("sha256");
  return (eze([n], e), n.digest("base64url"));
}
function eJl(e) {
  return (
    e.decision_reason_type === "classifier" ||
    e.decision_reason_code === "classifier_transcript_too_long" ||
    (e.auto_modes_check_raised ?? !1) !== !1
  );
}
function wK(e) {
  for (let n of [e?.request_id, e?.suppressed_request_id, e?.cut_request_id])
    if (typeof n === "string" && n.length > 0) return n;
  return;
}
var fzr = 32,
  b = 4096,
  A = 32768,
  m = new WeakMap(),
  v = 983040;
function Uqs(e) {
  let n = y(e),
    r = Buffer.byteLength(n, "utf8");
  for (let t = 0; t < n.length; t++) {
    let o = n.charCodeAt(t);
    if (o === 60 || o === 62 || o === 38) r += 5;
    else if (o === 8232 || o === 8233) r += 3;
  }
  return r;
}
var g = new WeakMap(),
  f = new WeakMap();
function w(e) {
  let n = f.get(e);
  if (n === void 0) (n = $qs(e.input ?? {})), f.set(e, n);
  return n;
}
function p(e, n) {
  let { display_tool_name: r, raw_command: t } = e,
    o = n ? e.input : void 0;
  return {
    tool_name: e.tool_name,
    ...(r === void 0 ? {} : { display_tool_name: r.length <= 4 * Yx ? r : h(r) }),
    action_description: h(e.action_description),
    ...(t === void 0 ? {} : { raw_command: o === void 0 ? h(t) : t }),
    tool_use_id: e.tool_use_id,
    ...(o === void 0 ? {} : { input: o }),
    request_id: e.request_id,
    ...(e.suppressed_request_id === void 0
      ? {}
      : { suppressed_request_id: e.suppressed_request_id }),
    ...(e.cut_request_id === void 0 ? {} : { cut_request_id: e.cut_request_id }),
    ...(e.blanked_for_size === void 0 ? {} : { blanked_for_size: e.blanked_for_size }),
    ...(e.input_sha256 === void 0 ? {} : { input_sha256: e.input_sha256 }),
    ...(o !== void 0 &&
      e.consent_description !== void 0 && {
        consent_description: e.consent_description,
        ...(e.default_to_no && { default_to_no: !0 }),
      }),
    ...(e.decision_reason_type === void 0 ? {} : { decision_reason_type: e.decision_reason_type }),
    ...(e.decision_reason_code === void 0 ? {} : { decision_reason_code: e.decision_reason_code }),
    ...(e.auto_modes_check_raised === !0 && { auto_modes_check_raised: !0 }),
    ...(e.agent_id === void 0 ? {} : { agent_id: e.agent_id }),
    ...(e.chrome_site === void 0 ? {} : { chrome_site: e.chrome_site }),
    ...(e.asked_in_directory === void 0 ? {} : { asked_in_directory: uJt(e.asked_in_directory) }),
    ...(e.asked_of_plugin === void 0 ? {} : { asked_of_plugin: e.asked_of_plugin }),
    ...(e.partner_connector === !0 && { partner_connector: !0 }),
    ...(e.asked_mcp_skill !== void 0 ? { asked_mcp_skill: e.asked_mcp_skill } : void 0),
    ...(e.rule_offered && { rule_offered: !0 }),
  };
}
function JWo(e, n) {
  let r = A;
  return [
    e,
    ...n.slice(0, fzr - 1).map((t) => {
      if (t.input === void 0) return p(t, !1);
      let o = m.get(t);
      if (o === void 0) (o = Buffer.byteLength(y(t.input), "utf8")), m.set(t, o);
      let a =
          o +
          Buffer.byteLength(t.raw_command ?? "", "utf8") +
          Buffer.byteLength(t.consent_description ?? "", "utf8"),
        d = o <= b && a <= r;
      if (d) r -= a;
      return p(t, d);
    }),
  ];
}
function h(e) {
  let n = Ei(e, Yx);
  return n.length <= 4 * Yx ? n : `${ne(n, 4 * Yx - 1)}\u2026`;
}
var S = "connector_file_fetch_started";
function tJl(e, n) {
  let r = e?.internal,
    t = Oe(r) ? r[S] : void 0;
  if (s.CLAUDE_CODE_STARTER_MAY_HOLD_CONNECTOR_FILE || (t !== void 0 && t !== null && t !== !1))
    return "held";
  return n && e?.readFailed === !0 ? "unread" : void 0;
}
function GCn(e) {
  switch (e?.cross_session_inbound) {
    case "unavailable":
      return { acceptsPeerMessages: !1 };
    case "available":
      return { acceptsPeerMessages: !0 };
    default:
      return;
  }
}
var R = "critical_path_wait_registered",
  pzr = 60000;
class QWo {
  stateChanged = ze();
  pendingActionWritten = ze();
  promptCutForSize = ze();
  userDecisionPendingChanged = ze();
  userDecisionsPending = 0;
  onStateChanged;
  getPendingActionDetails;
  leadsWithOldestCard = !1;
  nextWorkerKeepsSubagentCard;
  slimsRefusedLead = !1;
  slimLeadIdMember = "suppressed_request_id";
  oversizedLeadIs = () => "whole";
  maxPendingActionWriteBytes = v;
  refusedLeads = new WeakSet();
  publishedLast;
  writtenSlim = new WeakSet();
  emittedCutForSize = new WeakSet();
  emittedCutForSizeCount = 0;
  storedAnswerStands = new WeakSet();
  writtenLead;
  pendingActionLeadRequestId;
  heldRequiresAction;
  onWaitingOnUserChanged;
  onTurnStarting;
  onTurnBeganBeforeInit;
  onMetadataChanged;
  onInternalMetadataChanged;
  keepsSessionRules;
  pluginRulesToKeep;
  onPermissionModeChanged;
  onProactivityLevelChanged;
  onActiveGoalChanged;
  onAutocompactInputsChanged;
  onConversationReset;
  currentState = "idle";
  hasPendingAction = !1;
  hasTaskSummary = !1;
  hasTerminalGoalSnapshot = !1;
  currentTurn = {};
  isTurnKeptOpen = !1;
  turnChanged = ze();
  mainLoopRefcount = 0;
  nestedBlockedChains = Object.create(null);
  nestedBlockedChainCount = 0;
  droppedChainAgentIds = Object.create(null);
  nestedChainUnparks = Object.create(null);
  criticalPathWaitKeys = Object.create(null);
  lastWaitingOnUser = !1;
  chainExcessLogged = !1;
  beginUserDecision() {
    if (((this.userDecisionsPending += 1), this.userDecisionsPending === 1))
      wNt(this.userDecisionPendingChanged, !0);
  }
  get userDecisionPending() {
    return this.userDecisionsPending > 0;
  }
  endUserDecision() {
    if (this.userDecisionsPending === 0) return;
    if (((this.userDecisionsPending -= 1), this.userDecisionsPending === 0))
      wNt(this.userDecisionPendingChanged, !1);
  }
  getState() {
    return this.currentState;
  }
  get waitingOnUser() {
    return (
      this.currentState === "requires_action" &&
      this.mainLoopRefcount - this.nestedBlockedChainCount <= 0
    );
  }
  setMainLoopRefcount(e) {
    if (((this.mainLoopRefcount = e), e === 0)) this.sweepOrphanedCriticalPathWaits();
    if (e > 0 && this.resumableOrphanedAgents.length > 0) this.restartNoticeShown = !0;
    this.emitIfWaitingChanged();
  }
  sweepOrphanedCriticalPathWaits() {
    let e = Object.keys(this.criticalPathWaitKeys);
    if (e.length === 0) return;
    for (let n of e)
      if ((delete this.criticalPathWaitKeys[n], this.nestedBlockedChains[n] !== void 0)) {
        if ((delete this.nestedBlockedChains[n], this.nestedBlockedChainCount > 0))
          this.nestedBlockedChainCount--;
      }
    J("warn", "critical_path_wait_outlived_brackets", {
      swept: e.length,
      nested_blocked_chain_count: this.nestedBlockedChainCount,
      session_state: this.currentState,
    });
  }
  emitIfWaitingChanged() {
    this.checkChainInvariant();
    let e = this.waitingOnUser;
    if (e !== this.lastWaitingOnUser)
      (this.lastWaitingOnUser = e), this.onWaitingOnUserChanged?.(e);
  }
  checkChainInvariant() {
    if (this.nestedBlockedChainCount - this.mainLoopRefcount > 0) {
      if (!this.chainExcessLogged)
        (this.chainExcessLogged = !0),
          J("warn", "nested_chain_count_exceeds_refcount", {
            nested_blocked_chain_count: this.nestedBlockedChainCount,
            main_loop_refcount: this.mainLoopRefcount,
            session_state: this.currentState,
          });
    } else this.chainExcessLogged = !1;
  }
  reteeWaitingOnUser() {
    this.onWaitingOnUserChanged?.(this.waitingOnUser);
  }
  notifyNestedPromptBlocking(e) {
    this.registerBlockedChain(e, !0);
  }
  notifyCriticalPathWaitBlocking(e) {
    if (this.registerBlockedChain(e, !1))
      (this.criticalPathWaitKeys[e] = !0),
        J("info", R, {
          nested_blocked_chain_count: this.nestedBlockedChainCount,
          main_loop_refcount: this.mainLoopRefcount,
          session_state: this.currentState,
        });
  }
  notifyCriticalPathWaitUnblocking(e) {
    if ((this.notifyNestedPromptUnblocking(e), this.nestedBlockedChains[e] === void 0))
      delete this.criticalPathWaitKeys[e];
  }
  registerBlockedChain(e, n) {
    if (s.CLAUDE_CODE_DISABLE_NESTED_CHAIN_IDLE) return !1;
    if (this.droppedChainAgentIds[e]) return !1;
    let r = this.nestedBlockedChains[e] ?? 0;
    this.nestedBlockedChains[e] = r + 1;
    let t = r === 0;
    if (t) {
      if (
        (this.nestedBlockedChainCount++, n && this.nestedBlockedChainCount <= this.mainLoopRefcount)
      )
        this.nestedChainUnparks[e] = ez();
    }
    return (this.emitIfWaitingChanged(), t);
  }
  notifyNestedPromptUnblocking(e) {
    let n = (this.nestedBlockedChains[e] ?? 0) - 1;
    if (n > 0) this.nestedBlockedChains[e] = n;
    else if (this.nestedBlockedChains[e] !== void 0) this.removeChain(e);
    this.emitIfWaitingChanged();
  }
  removeChain(e) {
    delete this.nestedBlockedChains[e],
      this.nestedBlockedChainCount--,
      this.nestedChainUnparks[e]?.(),
      delete this.nestedChainUnparks[e];
  }
  dropNestedBlockedChain(e) {
    if (((this.droppedChainAgentIds[e] = !0), this.nestedBlockedChains[e] !== void 0))
      this.removeChain(e), this.emitIfWaitingChanged();
  }
  notifyTurnStarting(e, n) {
    this.onTurnStarting?.(e, n);
  }
  notifyTurnBeganBeforeInit() {
    this.onTurnBeganBeforeInit?.();
  }
  get turn() {
    return this.currentTurn;
  }
  openTurn() {
    if (!this.currentTurn.open)
      (this.currentTurn = { open: { started_at: Date.now() } }), wNt(this.turnChanged);
  }
  closeTurn() {
    if (this.currentTurn.open && !this.isTurnKeptOpen)
      (this.currentTurn = {}), wNt(this.turnChanged);
  }
  keepTurnOpen() {
    (this.isTurnKeptOpen = !0), this.openTurn();
  }
  letTurnClose() {
    this.isTurnKeptOpen = !1;
  }
  notifyStateChanged(e, n, r) {
    if (
      ((this.currentState = e),
      (this.lastWaitingOnUser = this.waitingOnUser),
      this.onStateChanged?.(e, n),
      wNt(this.stateChanged, e, n),
      e === "idle")
    )
      this.closeTurn();
    if (e === "requires_action" && n) this.republishPendingAction(n);
    else if (this.hasPendingAction)
      (this.hasPendingAction = !1),
        (this.pendingActionLeadRequestId = void 0),
        (this.writtenLead = void 0),
        (this.publishedLast = void 0),
        this.onMetadataChanged?.({ pending_action: null, pending_actions: null }),
        wNt(this.pendingActionWritten, null);
    if (e === "running" && !r?.keepsTurnScopedMetadata) this.wipeTurnScopedMetadata();
    if (e === "idle" && this.hasTaskSummary)
      (this.hasTaskSummary = !1), this.notifyMetadataChanged({ task_summary: null });
    if (s.CLAUDE_CODE_EMIT_SESSION_STATE_EVENTS)
      Js({ type: "system", subtype: "session_state_changed", state: e });
    else if (s.CLAUDE_CODE_SDK_READS_SESSION_STATE)
      Js({ type: "system", subtype: "session_state_changed", state: e, sdk_host_only: !0 });
  }
  republishPendingAction(e) {
    (this.hasPendingAction = !0), (this.publishedLast = e);
    let { lead: n, patch: r } = this.pendingActionPatch(e);
    this.onMetadataChanged?.(r), wNt(this.pendingActionWritten, n ?? null);
  }
  leadRecordRefused(e) {
    let n = this.writtenLead;
    if (n === void 0 || e.tool_use_id !== n.tool_use_id || wK(e) !== wK(n)) return !1;
    if (
      (this.storedAnswerStands.delete(n),
      !this.isSlimOnceRefused(n) ||
        this.refusedLeads.has(n) ||
        (n.request_id !== "" && e.request_id === ""))
    )
      return !1;
    return (this.refusedLeads.add(n), this.republishPendingAction(this.publishedLast ?? n), !0);
  }
  isSlimOnceRefused(e) {
    let n = this.slimsRefusedLead;
    return (typeof n === "function" ? n(e) : n) && !e.tool_name.startsWith("dialog:");
  }
  givesWay(e) {
    return (
      this.slimLeadIdMember === "cut_request_id" && e.request_id !== "" && !this.refusedLeads.has(e)
    );
  }
  forgetWrittenLead() {
    this.writtenLead = void 0;
  }
  noteStoredAnswerStands(e) {
    this.storedAnswerStands.add(e);
  }
  doesStoredAnswerStand(e) {
    return this.storedAnswerStands.has(e);
  }
  get promptsCutForSize() {
    return this.emittedCutForSizeCount;
  }
  isWrittenSlim(e) {
    return this.writtenSlim.has(e);
  }
  hostHoldsMessage = !1;
  hostHoldsMessageChanged = ze();
  setHostHoldsMessage(e) {
    (this.hostHoldsMessage = e), this.hostHoldsMessageChanged.emit();
  }
  pendingTurnEndSummary;
  hostHoldsBridgeTurnEnd = !1;
  followingSummary;
  keptSummary;
  holdTurnEndSummary(e, n) {
    let r = {
        promise: e,
        deadlineAt: n,
        settled: !1,
        superseded: !1,
        endedAt: void 0,
        ended: Promise.withResolvers(),
      },
      t = () => {
        r.settled = !0;
      };
    return (e.then(t, t), (this.pendingTurnEndSummary = r), (this.keptSummary = void 0), r);
  }
  turnEndSummaryOutstanding(e = performance.now()) {
    let n = this.pendingTurnEndSummary;
    return n !== void 0 && !n.settled && n.endedAt === void 0 && e < n.deadlineAt;
  }
  endTurnEndSummaryHold() {
    let e = this.pendingTurnEndSummary;
    if (e !== void 0 && this.turnEndSummaryOutstanding()) {
      if (!e.superseded) this.keptSummary = { held: e, summary: void 0 };
      (e.superseded = !0), (e.endedAt = performance.now()), e.ended.resolve();
    }
  }
  supersedeTurnEndSummary() {
    this.keptSummary = void 0;
    let e = this.pendingTurnEndSummary;
    if (e !== void 0 && !e.settled) e.superseded = !0;
  }
  keepDroppedSummary(e, n) {
    if (this.keptSummary?.held === e) this.keptSummary.summary = n;
  }
  takeKeptSummary() {
    let e = this.keptSummary;
    return ((this.keptSummary = void 0), e?.summary);
  }
  discardKeptSummary() {
    this.keptSummary = void 0;
  }
  waitForTurnEndSummary() {
    let e = this.pendingTurnEndSummary;
    if (e === void 0 || !this.turnEndSummaryOutstanding()) return;
    let n = new AbortController();
    return Promise.race([
      e.promise.catch(() => {}),
      e.ended.promise,
      G(Math.max(0, Math.ceil(e.deadlineAt - performance.now()) + 1), n.signal),
    ]).finally(() => n.abort());
  }
  wipeTurnScopedMetadata() {
    if (
      (this.supersedeTurnEndSummary(),
      this.onMetadataChanged?.({ post_turn_summary: null, recap: null }),
      this.hasTerminalGoalSnapshot)
    )
      (this.hasTerminalGoalSnapshot = !1), this.onMetadataChanged?.({ goal: null });
  }
  adoptRestoredGoalSnapshot() {
    this.hasTerminalGoalSnapshot = !0;
  }
  adoptRestoredPendingAction() {
    this.hasPendingAction = !0;
  }
  pendingActionPatch(e) {
    let n = this.getPendingActionDetails?.(wK(e) ?? e.request_id) ?? [],
      r = new Map();
    for (let t of n.includes(e) ? n : [...n, e]) {
      let o = this.refusedLeads.has(t) ? "slim" : this.ifItLedWhole(t, []);
      if (o !== "fits") r.set(t, o);
    }
    for (;;) {
      let { lead: t, gaveWay: o } = this.leadAmong(e, n, r);
      if (t === void 0)
        return (
          this.noteWritten(t, r),
          { lead: t, patch: { pending_action: null, pending_actions: null } }
        );
      let a = o ?? t,
        d = r.has(a) && (this.givesWay(a) || !this.isSlimOnceRefused(a)),
        l = [...(o === void 0 ? [] : [o]), ...n.filter((u) => u !== t && u !== o).reverse()].map(
          (u) => (u === o || (d && r.has(u) && u.request_id) ? this.slimCopy(u) : u),
        ),
        c = JWo(
          r.has(t) ? this.slimCopy(t) : t,
          this.refusedLeads.has(t) && this.oversizedLeadIs(t) === "whole"
            ? l.map((u) => ({ ...u, input: void 0 }))
            : l,
        ),
        _ = r.has(t) ? "fits" : this.ifItLedWhole(t, c.slice(1));
      if (_ === "fits")
        return (
          this.noteWritten(t, r, d ? r.keys() : [t]),
          { lead: t, patch: { pending_action: c[0], pending_actions: c } }
        );
      r.set(t, _);
    }
  }
  noteWritten(e, n, r = n.keys()) {
    (this.pendingActionLeadRequestId = wK(e)), (this.writtenLead = e);
    for (let t of r) {
      let o = n.get(t);
      if (o === void 0) continue;
      if ((this.storedAnswerStands.delete(t), e !== void 0)) this.writtenSlim.add(t);
      if (!this.refusedLeads.has(t) && !this.emittedCutForSize.has(t))
        this.emittedCutForSize.add(t),
          this.emittedCutForSizeCount++,
          wNt(this.promptCutForSize, t, o);
    }
  }
  oldestCardAmong(e, n, r) {
    if (!this.leadsWithOldestCard || !r.includes(n)) return;
    let t = e.filter((o) => !o.tool_name.startsWith("dialog:"));
    return (
      t.find((o) => o.agent_id === void 0) ??
      (n.tool_name.startsWith("dialog:")
        ? void 0
        : (t.find((o) => this.nextWorkerKeepsSubagentCard?.(o) ?? !0) ?? t[0]))
    );
  }
  usualLeadAmong(e, n, r) {
    return this.oldestCardAmong(e, n, r) ?? e.at(-1);
  }
  leadAmong(e, n, r) {
    let t = this.oldestCardAmong(n, e, n) ?? e,
      o = r.get(t) === "left out";
    if (!o && !(r.has(t) && this.givesWay(t))) return { lead: t };
    let a =
      this.usualLeadAmong(
        n.filter((d) => !r.has(d)),
        e,
        n,
      ) ??
      this.usualLeadAmong(
        n.filter((d) => r.get(d) === "slim" && d.request_id === ""),
        e,
        n,
      ) ??
      (o
        ? this.usualLeadAmong(
            n.filter((d) => r.get(d) !== "left out"),
            e,
            n,
          )
        : t);
    return a === t ? { lead: a } : { lead: a, gaveWay: t };
  }
  ifItLedWhole(e, n) {
    let r = this.oversizedLeadIs(e);
    if (r === "whole") return "fits";
    let t = g.get(e);
    if (t === void 0) (t = Uqs(e)), g.set(e, t);
    return 2 * t + Uqs(n) <= this.maxPendingActionWriteBytes ? "fits" : r;
  }
  slimCopy(e) {
    let { display_tool_name: n, raw_command: r, action_description: t, ...o } = e,
      a = {
        ...o,
        ...(typeof n === "string" && { display_tool_name: n }),
        ...(typeof r === "string" && { raw_command: r }),
        action_description: typeof t === "string" ? t : "",
      },
      d = a.display_tool_name === void 0 ? void 0 : h(a.display_tool_name),
      l = h(a.action_description);
    return {
      ...p(a, !1),
      ...(d !== void 0 && { display_tool_name: d }),
      action_description: l,
      raw_command: void 0,
      input: void 0,
      ...(a.request_id && {
        request_id: "",
        [this.slimLeadIdMember]: a.request_id,
        blanked_for_size: !0,
        input_sha256: w(e),
      }),
      ...(a.request_id &&
        this.slimLeadIdMember === "cut_request_id" &&
        this.oversizedLeadIs(e) !== "whole" &&
        e.raw_command === void 0 &&
        d === e.display_tool_name &&
        l === e.action_description && { shown_texts_whole: !0 }),
    };
  }
  notifyMetadataChanged(e) {
    if ("post_turn_summary" in e) this.supersedeTurnEndSummary();
    if ((this.onMetadataChanged?.(e), "is_ultracode_active" in e && this.onMetadataChanged))
      (this.ultracodeActiveSent = e.is_ultracode_active === !0), (this.ultracodeActiveWritten = !0);
    if ("goal" in e) this.hasTerminalGoalSnapshot = e.goal?.met === !0;
    if ("task_summary" in e) {
      if (e.task_summary != null) this.hasTaskSummary = !0;
      Js({ type: "system", subtype: "task_summary", detail: e.task_summary ?? null });
    }
    if ("artifacts" in e)
      Js({
        type: "system",
        subtype: "session_metadata",
        metadata: { artifacts: e.artifacts?.map(({ type_id: n, ...r }) => r) ?? null },
      });
  }
  ultracodeActiveSent = !1;
  ultracodeActiveWritten = !1;
  ultracodeActivePatch(e) {
    return e === this.ultracodeActiveSent ? {} : { is_ultracode_active: e || null };
  }
  notifyUltracodeActive(e) {
    let n = this.ultracodeActivePatch(e);
    if ("is_ultracode_active" in n) this.notifyMetadataChanged(n);
  }
  settleUltracodeActive(e, n) {
    if (!this.ultracodeActiveWritten)
      this.ultracodeActiveSent =
        n?.readFailed === !0 ? void 0 : n?.external?.is_ultracode_active === !0;
    this.notifyUltracodeActive(e);
  }
  workerPermissionModeRecordEnabled = !1;
  get isWorkerPermissionModeRecordEnabled() {
    return this.workerPermissionModeRecordEnabled;
  }
  enableWorkerPermissionModeRecord() {
    this.workerPermissionModeRecordEnabled = !0;
  }
  notifyPermissionModeChanged(e) {
    this.onPermissionModeChanged?.(e);
  }
  notifyProactivityLevelChanged() {
    this.onProactivityLevelChanged?.();
  }
  resumableOrphanedAgents = [];
  picturesToHide;
  restartNoticeShown = !1;
  markResumableOrphanedAgentsToldAtTurnEnd() {
    if (this.restartNoticeShown && this.resumableOrphanedAgents.some((e) => e.told !== !0)) {
      let e = this.resumableOrphanedAgents.map((n) => ({ ...n, told: !0 }));
      (this.resumableOrphanedAgents = e),
        this.notifyInternalMetadataChanged({ resumable_orphaned_agents: e });
    }
  }
  writeAfterLossesAreTold = {};
  untoldFinishedTasks = [];
  recordUndeliveredFinishedTasks(e) {
    let n = this.writeAfterLossesAreTold;
    if ("finished_background_tasks_pending_notification" in n)
      n.finished_background_tasks_pending_notification = e;
    this.notifyInternalMetadataChanged({
      finished_background_tasks_pending_notification: [...this.untoldFinishedTasks, ...e],
    });
  }
  noteLossesToldAtTurnEnd() {
    let e = this.writeAfterLossesAreTold;
    if (
      ((this.writeAfterLossesAreTold = {}),
      (this.untoldFinishedTasks = []),
      Object.keys(e).length > 0)
    )
      this.notifyInternalMetadataChanged(e);
  }
  notifyInternalMetadataChanged(e) {
    this.onInternalMetadataChanged?.(e);
  }
  notifyActiveGoalChanged(e) {
    this.onActiveGoalChanged?.(e);
  }
  notifyAutocompactInputsChanged() {
    this.onAutocompactInputsChanged?.();
  }
  notifyConversationReset() {
    this.onConversationReset?.();
  }
}
var C = new Set(["local_bash", "monitor_mcp", "monitor_ws"]),
  T =
    "In this session every process left running is likely stopped a few minutes after each reply, so a command you re-create now will likely be stopped after your next reply too: run in the foreground, with a long enough `timeout`, any that must finish and can finish within the foreground maximum, and otherwise tell the user it will likely be stopped a few minutes after your reply.";
function Pfa(e, n, r) {
  let t = [];
  if (e.length > 0) {
    let o = e.map((a) => `- ${pn(a.description || "(no description)")} (task ${pn(a.task_id)})`);
    t.push(`The following background tasks were running and are now stopped:
${o.join(`
`)}
${r ? `${r} Re-create anything else` : "Re-create them"} if still needed.${Ew() && e.some((a) => C.has(a.task_type ?? "")) ? ` ${T}` : ""}`);
  }
  if (n.length > 0) {
    let o = n.map((l) => (K() ? void 0 : l.output_file)),
      a = n.map((l, c) => {
        let _ = o[c],
          u = _ ? `output: ${pn(_)}` : "no output file";
        return `- ${pn(l.description || "(no description)")} (task ${pn(l.task_id)}), status ${pn(l.status)}, ${u}`;
      }),
      d = o.some(Boolean)
        ? "Read the output file to get the result (it is gone if the restart replaced the container); they cannot be stopped or messaged."
        : "No output file was recorded for them, and they cannot be stopped or messaged; re-create them if still needed.";
    t.push(`These background tasks finished before the restart, but their results were not delivered to you:
${a.join(`
`)}
${d}`);
  }
  return `<system-reminder>
The container was restarted. ${t.join(`
`)}
</system-reminder>`;
}
function wNt(e, ...n) {
  try {
    e.emit(...n);
  } catch (r) {
    i(r);
  }
}
export { $qs, eJl, wK, fzr, Uqs, JWo, tJl, GCn, pzr, QWo, Pfa, wNt };
