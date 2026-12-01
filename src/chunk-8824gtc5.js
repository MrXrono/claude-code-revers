// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var t = {
  notice: null,
  shownLoggedForDraftId: null,
  promptedCount: 0,
  sessionDraftCount: 0,
  seededFromDisk: !1,
  seedStarted: !1,
  toolCallCount: 0,
};
class n {
  autoDenyPresence = ze();
  mainLoopBusy = Br({ busy: !1 });
  blockingToolProgress = Br({ active: !1 });
  modFieldHold = Br({ site: null, yieldedTo: [] });
  isModFieldMidEdit = !1;
  hasAskToHold = null;
  dialogHostUnmounted = Br({ unmounted: !1 });
  onScreenBlockingDialog = Br({ surfaceMounted: !1, kind: null });
  headerGauge = Br({ mounts: 0 });
  pendingSurveyFeedbackSource = null;
  terminalFocus = "unknown";
  terminalFocusGainedAt = Number.NEGATIVE_INFINITY;
  terminalFocusChanged = ze();
  terminalUnwatched = Br(!1);
  feedbackNotice = Br(t);
  promptDigitCaptures = Br({ count: 0 });
  promptDigitTakers = new Set();
  clawdEntranceTaken = !1;
  startupUpdateSummary = void 0;
  orgMemoryWritesRowSeen = !1;
  orgMemoryReadRowSeen = !1;
  remoteHomeSettingsRowSeen = !1;
  configRowsSeen = new Set();
  configRowNotices = new Map();
}
var ga = se(new n(), (e) => {
  e.configRowsSeen.clear(),
    e.configRowNotices.clear(),
    e.mainLoopBusy.setState((o) => (o.busy ? { busy: !1 } : o)),
    e.headerGauge.setState((o) => (o.mounts === 0 ? o : { mounts: 0 })),
    e.terminalUnwatched.setState(() => !1),
    (e.isModFieldMidEdit = !1),
    (e.hasAskToHold = null),
    e.modFieldHold.setState((o) => (o.site === null ? o : { site: null, yieldedTo: [] }));
});
export { ga };
