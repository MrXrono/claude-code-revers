// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ZHe } from "/$bunfs/root/chunk-qsh1g8sr.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
function jkn(e) {
  return e === "now" || e === "next" || e === "later" ? e : void 0;
}
function Jyt(e) {
  return e.type === "image" && e.content.length > 0;
}
function Qyt(e) {
  return e.mode === "poll-event" || e.mode === "task-notification" || e.skipAttachments === !0;
}
function fHr(e) {
  return e === "artifact-auto-react" || e === "artifact-room";
}
function Zyt(e) {
  return (
    e.type === "assistant" &&
    !ZHe(e) &&
    !/^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(e.uuid)
  );
}
function R9n(e) {
  return e.findLast((r) => r.type === "user" || r.type === "assistant");
}
function Lq(e) {
  let r = (t) =>
      t.type === "user" &&
      Array.isArray(t.message.content) &&
      t.message.content.length > 0 &&
      t.message.content.every((o) => o.type === "tool_result"),
    s = e.filter((t) => t.type === "user" || t.type === "assistant"),
    n = s.length - 1,
    i = new Set();
  while (n >= 0 && r(s[n])) {
    let t = L(s, n);
    if (t.type === "user" && Array.isArray(t.message.content)) {
      for (let o of t.message.content) if (o.type === "tool_result") i.add(o.tool_use_id);
    }
    n--;
  }
  for (; n >= 0 && L(s, n).type === "assistant"; n--) {
    let t = L(s, n);
    if (
      t.type === "assistant" &&
      Array.isArray(t.message.content) &&
      t.message.content.some((o) => o.type === "tool_use" && !i.has(o.id))
    )
      return !0;
  }
  return !1;
}
function NNo(e) {
  return (
    e.findLast(
      (r) =>
        r.type === "assistant" &&
        Array.isArray(r.message.content) &&
        r.message.content.some((s) => s.type === "tool_use"),
    ) ?? e.at(-1)
  );
}
export { jkn, Jyt, Qyt, fHr, Zyt, R9n, Lq, NNo };
