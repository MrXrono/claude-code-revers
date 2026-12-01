// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
class e {
  inFlightSnapshot = { tasks: 0, queued: 0, kinds: [], items: [] };
  inFlightSnapshotChanged = ze();
  pendingStructuredResult = void 0;
  jobRecordSeenIn = void 0;
  lastGoodJobRecord = void 0;
  relocatedCwd = void 0;
  ownStateWriteDepth = 0;
  warnedUnknownDisabledSurface = !1;
  publishInFlightSnapshot(n) {
    this.inFlightSnapshot = n;
    try {
      this.inFlightSnapshotChanged.emit();
    } catch {}
  }
  reset() {
    (this.pendingStructuredResult = void 0),
      (this.jobRecordSeenIn = void 0),
      (this.lastGoodJobRecord = void 0),
      (this.relocatedCwd = void 0),
      (this.warnedUnknownDisabledSurface = !1),
      this.publishInFlightSnapshot({ tasks: 0, queued: 0, kinds: [], items: [] });
  }
}
var t = new W(() => new e());
function Oq() {
  return t.of(F().host);
}
export { Oq };
