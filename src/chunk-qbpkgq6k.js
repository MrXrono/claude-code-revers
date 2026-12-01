// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { randomUUID as d } from "crypto";
var u = 256;
function HKr(e = d(), n) {
  if (n !== void 0) {
    let t = le().laneNoticeSlugs;
    t.set(e, n), r(t);
  }
  return e;
}
function NKr(e) {
  return le().laneNoticeSlugs.get(e);
}
function ZRn() {
  return X("tengu_woolly_honey", { safe: !0 });
}
function ytd(e, n, t, i) {
  let o = le(),
    s = Date.now();
  if (e !== void 0)
    o.commentReads.set(e, { slug: n, ownWordsOnly: t, ownAccount: i }), r(o.commentReads);
  if (
    (o.commentReadAtBySlug.delete(n),
    o.commentReadAtBySlug.set(n, s),
    r(o.commentReadAtBySlug) || !t)
  )
    o.lastOthersCommentReadAt = s;
}
function FKr(e) {
  return le().commentReads.get(e);
}
function $Kr(e, n) {
  for (let [t, i] of le().commentReadAtBySlug)
    if (t !== e && !(Number.isFinite(n) && i < n)) return !0;
  return !1;
}
function UKr() {
  return le().lastOthersCommentReadAt;
}
function r(e) {
  if (e.size <= u) return !1;
  let n = e.keys().next().value;
  if (n !== void 0) e.delete(n);
  return !0;
}
function ftd(e) {
  let n = { ...e, consumed: !1 };
  return (le().pipelineReplyOrigins.set(e.expectedToolUseId, n), n);
}
function ptd(e, n, t) {
  let i = t === void 0 ? void 0 : le().pipelineReplyOrigins.get(t);
  if (i === void 0 || i.consumed || i.slug !== e || i.threadId !== n) return !1;
  return ((i.consumed = !0), !0);
}
function mtd(e) {
  return e !== void 0 && le().pipelineReplyOrigins.has(e);
}
function DKr(e, n) {
  return (le().autoReact.chainToolUseIds.set(e, n), e);
}
function LKr(e) {
  let n = le();
  n.autoReact.chainToolUseIds.delete(e),
    n.askClassFirstWords.delete(e),
    n.publishCommentCards.delete(e);
}
function htd(e, n) {
  return e !== void 0 && le().autoReact.chainToolUseIds.get(e) === n;
}
function gtd(e) {
  let n = le().pipelineReplyOrigins;
  if (n.get(e.expectedToolUseId) === e) n.delete(e.expectedToolUseId);
}
export { ftd, ptd, mtd, DKr, LKr, htd, gtd, HKr, NKr, ZRn, ytd, FKr, $Kr, UKr };
