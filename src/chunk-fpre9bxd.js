// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { yI, Yi } from "/$bunfs/root/chunk-16659z4r.js";
import { ta } from "/$bunfs/root/chunk-62pqsh4y.js";
function KMi(r) {
  let t = r.supersededHintSink;
  if (t === void 0) return;
  let e =
    r.browserHints !== void 0 && r.browserHints.preferredDeviceId === void 0
      ? (r.lastSentPreferredDeviceId ?? null)
      : null;
  if (e === r.supersededHintRecorded) return;
  (r.supersededHintRecorded = e), t.notifyInternalMetadataChanged({ chrome_hint_superseded: e });
}
function Apl(r, t) {
  if (r === null || !Yi() || !yI()) return;
  try {
    let e = ta();
    e.supersededHintSink = t;
    let n = r.internal?.chrome_hint_superseded;
    if (n == null && r.readFailed !== !0) return;
    let o = "mark_unreadable";
    if (typeof n === "string") {
      let d = _e().chromeExtension?.pairedDeviceId;
      if (d && e.browserHints === void 0) {
        (e.supersededHintRecorded = n),
          (e.lastSentPreferredDeviceId = n),
          (e.browserHints = {
            preferredDeviceId: void 0,
            localDeviceIds: [],
            hostPlatform: void 0,
          }),
          c("chrome_superseded_hint_restore");
        return;
      }
      o = d ? "hint_came_first" : "no_pairing";
    }
    t.notifyInternalMetadataChanged({ chrome_hint_superseded: null }),
      a("chrome_superseded_hint_restore", o);
  } catch (e) {
    i(H(e));
  }
}
export { KMi, Apl };
