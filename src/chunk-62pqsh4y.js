// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { randomUUID as i } from "crypto";
var t = new Ue(() => new Map());
function ktd(e) {
  let n = `${e}_l${i().slice(0, 8)}`;
  return (t.of(F()).set(n, e), n);
}
function YKr(e, n) {
  return typeof e === "string" && e.startsWith(`${n}_l`);
}
function LG(e) {
  return t.peek(F())?.get(e) ?? e;
}
function XKr(e) {
  t.peek(F())?.delete(e);
}
class s {
  bridgeBinding = void 0;
  chromeTabGroupTitle = void 0;
  chatTabGroupTitleAsks = void 0;
  browserHints = void 0;
  lastSentPreferredDeviceId = void 0;
  supersededHintSink = void 0;
  supersededHintRecorded = null;
  resolvedHostByToolUseId = new Map();
  shouldAutoEnable = void 0;
  wiredThisSession = !1;
  systemPromptSection = "";
  attachedInstructions = "";
  installUpsellResolution = void 0;
  installUpsellBypassSuppressionCounted = !1;
  trackedTabIds = new Set();
  tabGroupCleanupRegistered = !1;
  unsubscribeSessionSwitch = void 0;
  unregisterExitCleanup = void 0;
  closesInFlight = new Map();
  lastExecutedTabUrlByScope = new Map();
  hostedTabsReader = void 0;
  resolvedUrlByToolUseId = new Map();
  browserRosterVersion = 0;
  browserRosterChanged = ze();
  noBrowserFound = void 0;
  relayConnectFailed = void 0;
  disconnectedAnswerCount = 0;
  disconnectedAnswerTexts = new Set();
  notConnectedSeenByPriorWorker = !1;
  notConnectedMirrored = !1;
  chromeSetupOfferArm = void 0;
  chromeSetupOfferArmMirrored = !1;
  chromeSetupOfferStateUnread = !1;
  lastTurnClientPlatform = void 0;
  reset() {
    (this.bridgeBinding = void 0),
      (this.chromeTabGroupTitle = void 0),
      (this.chatTabGroupTitleAsks = void 0),
      (this.browserHints = void 0),
      (this.lastSentPreferredDeviceId = void 0),
      (this.supersededHintSink = void 0),
      (this.supersededHintRecorded = null),
      (this.resolvedHostByToolUseId = new Map()),
      (this.shouldAutoEnable = void 0),
      (this.wiredThisSession = !1),
      (this.systemPromptSection = ""),
      (this.attachedInstructions = ""),
      (this.installUpsellResolution = void 0),
      (this.installUpsellBypassSuppressionCounted = !1),
      (this.trackedTabIds = new Set()),
      (this.tabGroupCleanupRegistered = !1),
      this.unsubscribeSessionSwitch?.(),
      (this.unsubscribeSessionSwitch = void 0),
      this.unregisterExitCleanup?.(),
      (this.unregisterExitCleanup = void 0),
      (this.closesInFlight = new Map()),
      (this.lastExecutedTabUrlByScope = new Map()),
      (this.hostedTabsReader = void 0),
      (this.resolvedUrlByToolUseId = new Map()),
      this.browserRosterVersion++,
      (this.noBrowserFound = void 0),
      (this.relayConnectFailed = void 0),
      (this.disconnectedAnswerCount = 0),
      (this.notConnectedSeenByPriorWorker = !1),
      (this.notConnectedMirrored = !1),
      (this.chromeSetupOfferArm = void 0),
      (this.chromeSetupOfferArmMirrored = !1),
      (this.chromeSetupOfferStateUnread = !1),
      (this.lastTurnClientPlatform = void 0),
      (this.disconnectedAnswerTexts = new Set());
  }
}
function iit(e) {
  return e === "ios" || e === "android";
}
var sto = new W(() => new s());
function ta() {
  return sto.of(F().host);
}
function vtd(e) {
  let n = ta().resolvedHostByToolUseId.get(LG(e));
  if (n !== void 0) n.keepHostPin = !0;
}
export { ktd, YKr, LG, XKr, iit, sto, ta, vtd };
