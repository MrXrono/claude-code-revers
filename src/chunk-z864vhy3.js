// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { DVa } from "/$bunfs/root/chunk-j1694q4f.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { jt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Ml } from "/$bunfs/root/chunk-02075ryk.js";
import { Na } from "/$bunfs/root/chunk-51v8sggp.js";
import { mg } from "/$bunfs/root/chunk-71f4rng9.js";
import { _de } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Fl, $3 } from "/$bunfs/root/chunk-g094wmcq.js";
function Bil() {
  return DVa() && S("tengu_zippy_spindle", !1);
}
class _Ci {
  messageQueue;
  drain;
  enabled;
  isSentNow;
  emit;
  judged = new WeakSet();
  turnRunning = !1;
  turn;
  held;
  preemptedBy;
  constructor({ messageQueue: e, drain: t, enabled: n, isSentNow: r, emit: u }) {
    (this.messageQueue = e),
      (this.drain = t),
      (this.enabled = n),
      (this.isSentNow = r),
      (this.emit = u);
  }
  install() {
    return (
      this.takeArrivingFollowup(),
      this.messageQueue.subscribe(() => xT(() => this.onQueueChanged()))
    );
  }
  noteTurnStart({ command: e, members: t }) {
    let n = this.preemptedBy,
      r = n !== void 0 && t.some((u) => u.uuid === n);
    if (
      n !== void 0 &&
      (r || !this.messageQueue.getCommandQueueSnapshot().some((u) => u.uuid === n))
    )
      this.preemptedBy = void 0;
    if (
      ((this.turnRunning = !0),
      (this.turn =
        e.mode === "prompt" &&
        !e.isMeta &&
        e.shouldQuery !== !1 &&
        !s(e) &&
        !t.some((u) => u.priority === "now" || u.bridgeOrigin === !0) &&
        !r
          ? {
              messageUuids: t.map((u) => u.uuid).filter((u) => u !== void 0),
              compacting: !1,
              open: !1,
            }
          : void 0),
      this.turn === void 0)
    )
      this.held = void 0;
  }
  noteFrame(e) {
    let t = this.turn;
    if (t === void 0) return;
    if (e.type === "system" && e.subtype === "status") {
      if (e.status !== "requesting") t.compacting = e.status === "compacting";
    } else if (
      e.type === "result" ||
      ((e.type === "assistant" ||
        (e.type === "user" && !("isReplay" in e)) ||
        (e.type === "stream_event" &&
          (e.event.type === "content_block_start" || e.event.type === "content_block_delta"))) &&
        e.parent_tool_use_id === null)
    )
      (this.turn = void 0), (this.held = void 0);
    else if (e.type === "system" && e.subtype === "init") {
      t.open = !0;
      let n = this.held;
      if (((this.held = void 0), n === void 0)) return;
      let r = this.messageQueue.getCommandQueueSnapshot();
      if (o(r) === n && QWn(n) && !r.some((u) => u.priority === "now" && Fl(u)))
        xT(() => this.preempt(n));
    }
  }
  noteTurnEnd() {
    (this.turnRunning = !1), (this.turn = void 0), (this.held = void 0);
  }
  onQueueChanged() {
    let e = this.takeArrivingFollowup();
    if (e === void 0 || e.uuid === void 0 || !this.enabled() || !QWn(e) || this.isSentNow(e))
      return;
    if (this.turn?.open) this.preempt(e);
    else if (this.turn !== void 0 || !this.turnRunning) this.held = e;
  }
  preempt(e) {
    let t = e.uuid,
      n = this.turn,
      r = this.drain.abortController;
    if (
      t === void 0 ||
      n === void 0 ||
      !n.open ||
      n.compacting ||
      r === void 0 ||
      r.signal.aborted ||
      this.drain.endSessionRequested ||
      jt()
    )
      return;
    this.emit({
      type: "system",
      subtype: "turn_preempted",
      reason: "rapid_followup",
      preempted_by_uuid: t,
      preempted_message_uuids: n.messageUuids,
    }),
      (this.preemptedBy = t),
      c("print_rapid_followup_preempt"),
      r.abort(Ml("interrupt"));
  }
  takeArrivingFollowup() {
    let e = this.messageQueue.getCommandQueueSnapshot(),
      t = o(e),
      n = t !== void 0 && !this.judged.has(t);
    for (let r of e) this.judged.add(r);
    return n ? t : void 0;
  }
}
function QWn(e, t) {
  return (
    _de(e) &&
    Na(e.origin) &&
    e.verifiedSlackHumanTurn !== !0 &&
    e.bridgeOrigin !== !0 &&
    e.priority === "next" &&
    !e.wait &&
    (!s(e) || t?.(e) === !0)
  );
}
function xT(e) {
  try {
    e();
  } catch (t) {
    i(t);
  }
}
function o(e) {
  return e.find(
    (t) =>
      Fl(t) &&
      !$3(t) &&
      (t.mode === "prompt" || t.mode === "orphaned-permission" || t.priority !== "later"),
  );
}
function s(e) {
  return mg(e.value);
}
export { Bil, _Ci, QWn, xT };
