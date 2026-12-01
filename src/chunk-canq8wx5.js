// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Y_e } from "/$bunfs/root/chunk-cvwep0y9.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { hw } from "/$bunfs/root/chunk-7j8074g4.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { createHash as f } from "crypto";
var h = 2048;
class t {
  #e = new Map();
  #n = new Set();
  record(e, n) {
    if (n.msg_id === void 0) return;
    let r = this.#e.get(e);
    if (r === void 0) (r = new Map()), this.#e.set(e, r);
    if ((r.set(n.msg_id, i(n)), !this.#n.has(e))) v(r);
  }
  wrote(e, n) {
    return n.msg_id !== void 0 && this.#e.get(e)?.get(n.msg_id) === i(n);
  }
  retire(e, n) {
    let r = new Set(n);
    this.#r(e, (s) => !r.has(s));
  }
  retain(e, n) {
    this.#n.add(e), this.#r(e, (r) => n.has(r));
  }
  forget(e) {
    this.#e.delete(e);
  }
  #r(e, n) {
    let r = this.#e.get(e);
    if (r === void 0) return;
    for (let s of r.keys()) if (!n(s)) r.delete(s);
    if (r.size === 0) this.#e.delete(e);
  }
}
function v(e) {
  if (e.size <= h) return;
  let [n] = e.keys();
  if (n !== void 0) e.delete(n);
}
function i(e) {
  return f("sha256")
    .update(
      y([e.from, e.timestamp, e.text, e.summary ?? null, e.color ?? null, e.from_plugin ?? null]),
    )
    .digest("hex");
}
class d {
  getCurrentMode = null;
  modeAtUnwire = void 0;
  onPeerHeld = null;
  onPeerHoldReleased = null;
  onPeerHoldDropped = null;
  markedMessages = null;
  #e = null;
  servedMessages = new Map();
  servedReportsAt = [];
  reportServedOutcome = null;
  reportCancelledUnread(e) {
    let n = this.servedMessages.get(e.uuid?.toLowerCase() ?? "");
    if (
      n !== void 0 &&
      !n.mayHaveBeenRead &&
      n.markedId === void 0 &&
      !e.overSocket &&
      !e.drainOnly &&
      e.resumeReason === void 0
    )
      this.reportServedOutcome?.(e.uuid, "dropped");
  }
  get sendPeerReceipt() {
    let e = this.#e,
      n = this.reportServedOutcome;
    if (n === null) return e;
    return async (r, s, o) => {
      await Promise.all([r.overSocket ? void 0 : n(r.uuid, s, o?.dropReason), e?.(r, s, o)]);
    };
  }
  set sendPeerReceipt(e) {
    this.#e = e;
  }
  recordCorrespondent = null;
  publishAvailability = null;
  unsubscribeAvailabilityRefresh = null;
  shutdownSettleHandle = null;
  shuttingDown = !1;
  held = [];
  announced = new WeakMap();
  senders = new WeakMap();
  alwaysDeliver = void 0;
  servedDelivery = new Map();
  accountAlwaysDelivers = !1;
  waitedForRoom = new WeakSet();
  retryRelease = void 0;
  endAlwaysDeliver() {
    this.alwaysDeliver?.stopWatching(), (this.alwaysDeliver = void 0);
  }
  reset() {
    (this.held.length = 0),
      this.endAlwaysDeliver(),
      this.servedDelivery.clear(),
      (this.accountAlwaysDelivers = !1),
      clearTimeout(this.retryRelease),
      (this.retryRelease = void 0),
      (this.getCurrentMode = null),
      (this.modeAtUnwire = void 0),
      (this.onPeerHeld = null),
      (this.onPeerHoldReleased = null),
      (this.onPeerHoldDropped = null),
      this.shutdownSettleHandle?.(),
      (this.shutdownSettleHandle = null),
      (this.shuttingDown = !1),
      (this.sendPeerReceipt = null),
      this.servedMessages.clear(),
      (this.servedReportsAt = []),
      (this.reportServedOutcome = null),
      (this.markedMessages = null),
      (this.recordCorrespondent = null),
      (this.publishAvailability = null),
      this.unsubscribeAvailabilityRefresh?.(),
      (this.unsubscribeAvailabilityRefresh = null);
  }
}
class a {
  outstandingSends = [];
  awaitingTerminal = [];
  remoteLooks = new Map();
  watchedDrops = new Set();
  wokeForHold = new Set();
  tokenAskedAbout;
  reset() {
    (this.outstandingSends.length = 0),
      (this.awaitingTerminal.length = 0),
      this.remoteLooks.forEach(clearTimeout),
      this.remoteLooks.clear(),
      this.watchedDrops.clear(),
      this.wokeForHold.clear(),
      (this.tokenAskedAbout = void 0);
  }
}
class l {
  pacer = null;
  reset() {
    this.pacer = null;
  }
}
class u {
  ownUdsHopToken = void 0;
  ownBridgePeerAddressResolver = void 0;
  messageDropped = ze();
  anyMessageDropped = ze();
  reset() {
    (this.ownUdsHopToken = void 0),
      (this.ownBridgePeerAddressResolver = void 0),
      this.messageDropped.clear(),
      this.anyMessageDropped.clear();
  }
}
class p {
  pending = new Map();
  pendingSandbox = new Map();
  pendingPlanApproval = null;
  shownPlans = new Map();
  clear() {
    this.pending.clear(), this.pendingSandbox.clear(), (this.pendingPlanApproval = null);
  }
}
class m {
  reportedDroppedEntries = new Set();
  pendingPrunes = new Map();
  ledger = new t();
  leadEntryKeys = new Map();
  spentLeadEntries = new Set();
}
class g {
  updated = ze();
  locks = hw();
  lockWaitedOutAt = new Map();
  leaderTeamName = void 0;
  sessionListId = void 0;
  reset() {
    if (this.leaderTeamName === void 0 && this.sessionListId === void 0) return;
    (this.leaderTeamName = void 0), (this.sessionListId = void 0);
    try {
      this.updated.emit();
    } catch {}
  }
}
class c {
  inbound = new d();
  receipts = new a();
  outbound = new l();
  ingress = new u();
  teamPermissions = new p();
  mailbox = new m();
  taskList = new g();
}
var w = new W(() => new c());
function So() {
  return w.of(F().host);
}
var S = 1,
  P = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function oRn(e) {
  return typeof e === "string" && P.test(e);
}
function Nxe() {
  return { msgV: S, msg_id: Y_e() };
}
export { oRn, Nxe, So };
