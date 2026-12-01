// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var t = se({ work: null, text: null, stopsAfterReply: !1, sentBashTextStops: null }, (e) => {
    (e.work = null), (e.text = null), (e.stopsAfterReply = !1), (e.sentBashTextStops = null);
  }),
  BCa =
    "In this session, once your reply ends and until the user writes again, you may not be told when a background command ends, and a few minutes later the command is likely stopped along with every other process left running here; run in the foreground, with a long enough `timeout`, any command that must finish and can finish within the foreground maximum, and otherwise tell the user it will likely be stopped a few minutes after your reply.";
function Efd(e) {
  t.work = e;
}
function HJs() {
  return t.work?.() ?? !1;
}
function Tfd(e) {
  (t.text = e), (t.stopsAfterReply = !1);
}
function Ew() {
  if (!t.stopsAfterReply && t.text?.() === !0) t.stopsAfterReply = !0;
  return t.stopsAfterReply;
}
function jCa(e) {
  if (e !== void 0) t.sentBashTextStops = (t.sentBashTextStops ?? !0) && e.includes(BCa);
}
function Afd() {
  return t.sentBashTextStops === !0;
}
export { BCa, Efd, HJs, Tfd, Ew, jCa, Afd };
