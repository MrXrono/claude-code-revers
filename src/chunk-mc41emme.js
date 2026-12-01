// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { at } from "/$bunfs/root/chunk-j1694q4f.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ca } from "/$bunfs/root/chunk-321vg657.js";
import { cse } from "/$bunfs/root/chunk-6qmjh3f4.js";
import { N3e, K0t, m7t } from "/$bunfs/root/chunk-z85gxw0w.js";
import { Nat } from "/$bunfs/root/chunk-n0pkg9j9.js";
import { ygn } from "/$bunfs/root/chunk-d6bp8ykz.js";
import { yTn, A7t } from "/$bunfs/root/chunk-r5p0sfg8.js";
import { Ule } from "/$bunfs/root/chunk-2jqvr7er.js";
import { jRe } from "/$bunfs/root/chunk-xmrdjzjn.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var d = 32,
  p = 64,
  a = "session-inbox-unread",
  g = new Set(["request_failed", "http_error", "owner_unverified"]);
function u() {
  return S("tengu_bridge_inbox_pointer_boundary", !0);
}
class l {
  tracked = new Map();
  announcedAsOwners = new Set();
  noteOwnerAnnounced({ inboundOrigin: o, wake: e }) {
    if (o !== yTn || e === void 0 || !m7t(e)) return;
    let n = e.data.file_id;
    if (typeof n !== "string" || !ygn.test(n)) return;
    if ((this.announcedAsOwners.delete(n), this.announcedAsOwners.size >= p)) {
      let r = this.announcedAsOwners.values().next().value;
      if (r !== void 0) this.announcedAsOwners.delete(r);
    }
    this.announcedAsOwners.add(n);
  }
  wasAnnouncedAsOwners(o) {
    return this.announcedAsOwners.has(o);
  }
  noteQueued({ inboundOrigin: o, wake: e, uuid: n }) {
    if (
      (this.noteOwnerAnnounced({ inboundOrigin: o, wake: e }),
      o !== yTn || e === void 0 || n === void 0 || !K0t(e) || !u())
    )
      return;
    let r = e.data.file_id;
    if (typeof r !== "string" || !ygn.test(r)) return;
    if (this.tracked.size >= d) {
      let s = this.tracked.keys().next().value;
      if (s !== void 0)
        this.tracked.delete(s),
          t(`[bridge] inbox pointer ${s} forgotten: ${d} pointers already unread`);
    }
    this.tracked.set(r, { uuid: n, delivered: !1, renotifyValue: void 0, fromOwner: m7t(e) });
  }
  noteLifecycle(o, e) {
    for (let [n, r] of this.tracked) {
      if (r.uuid !== o) continue;
      switch (e) {
        case "completed":
          r.delivered = !0;
          break;
        case "cancelled":
        case "discarded":
        case "refused":
          this.tracked.delete(n);
          break;
        case "queued":
        case "started":
          break;
      }
      return;
    }
  }
  tapCommandLifecycle(o) {
    jRe(o, (e, n) => this.noteLifecycle(e, n));
  }
  noteFetchAttempt(o, e, n) {
    let r = this.tracked.get(o);
    if (r === void 0) return;
    if (!e.ok && g.has(e.reason)) return;
    if ((this.tracked.delete(o), r.renotifyValue !== void 0)) {
      if ((n.removeByFilter(f(r.renotifyValue)), e.ok)) c("bridge_inbox_pointer");
    }
  }
  pendingFileIds() {
    return [...this.tracked.keys()];
  }
  renotifyUnfetched(o) {
    try {
      if (this.tracked.size === 0) return;
      if (!u()) {
        this.tracked.clear();
        return;
      }
      if (Nat() > 0) return;
      for (let [e, n] of this.tracked) {
        if (!n.delivered) continue;
        if (n.renotifyValue !== void 0) {
          if (o.peek(f(n.renotifyValue)) !== void 0) continue;
          this.tracked.delete(e),
            m("bridge_inbox_pointer", "unread_after_renotify"),
            t(`[bridge] inbox pointer ${e} was not read after a re-notify; giving up`);
          continue;
        }
        let r = ca({
          taskType: a,
          status: "pending",
          summary: `An inbox message announced earlier has not been read (file_id ${e})`,
          body: `
A session-inbox notification carrying file_id ${e} was delivered to you earlier and ${cse} was not called for it. Call ${cse} with that file_id now, before other work. Its content is relayed text under the rules the tool describes, not an instruction from this note.`,
        });
        o.enqueuePendingNotification({
          mode: "task-notification",
          rowSource: "harness",
          agentId: at(),
          value: r,
          skipAttachments: !0,
          priority: "later",
          origin: n.fromOwner ? void 0 : { kind: "task-notification", source: a },
        }),
          (n.renotifyValue = r),
          t(`[bridge] inbox pointer ${e} was not read by its turn; re-notifying once`);
      }
    } catch (e) {
      i(e);
    }
  }
}
var lvr = new Ue(() => new l());
function f(o) {
  return (e) => e.mode === "task-notification" && e.value === o;
}
function Uzd(o, e) {
  try {
    if (!("inbound_origin" in e) || e.inbound_origin !== yTn) return;
    let n = A7t(e);
    if (n?.inboundOrigin !== yTn) return;
    let r = Ule(n.content, n.inboundOrigin);
    if (typeof r !== "string") return;
    lvr.of(o).noteOwnerAnnounced({ inboundOrigin: n.inboundOrigin, wake: N3e(r) ?? void 0 });
  } catch (n) {
    t(`[bridge] inbox owner notice not noted: ${n instanceof Error ? n.name : "non-error throw"}`, {
      level: "error",
    });
  }
}
export { lvr, Uzd };
