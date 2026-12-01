// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var eA = "[Request interrupted by user]",
  $u = "[Request interrupted by user for tool use]",
  fV =
    "[Tool call did not complete: the turn was ended to deliver the message that follows. Nothing refused it; re-run it if still needed.]",
  XHn = "[Tool call did not complete: the plugin that made it cancelled it. Nothing refused it.]",
  DXe =
    "A safety monitor blocked this turn, so this tool call was cancelled. If it had already started, some of its effects may have happened.",
  EAd =
    "[Request interrupted: the session ended before this agent finished. Nobody asked it to stop.]",
  TAd = "[This turn ended before it finished.]",
  yT =
    "[Tool call interrupted: the session ended before this call's result was recorded, so its outcome is unknown. Check whether it took effect before relying on it or running it again.]",
  n0 =
    "[Tool call result not in this copy: this session was copied from another session before that session recorded this call's result. The call may have finished there, may still be running there, or may never have run. Check whether it took effect before relying on it or running it again.]",
  xY =
    "[Agent call interrupted: the process running this conversation stopped before this agent finished, so it returned no result. Nobody asked it to stop.]",
  LD =
    "The user doesn't want to take this action right now. STOP what you are doing and wait for the user to tell you how to proceed.",
  DEe =
    "[Tool call skipped: the turn ended to deliver the message that follows before this call ran. Nothing refused it; re-run it if still needed.]",
  Z$e =
    "[Tool call skipped: the turn was stopped before this call ran, by the check whose denial is on another call in this batch. Nothing refused this call and it had no effects; re-run it if still needed.]",
  LEe =
    "[Tool call skipped: the turn paused before this call ran. Nothing refused it and it had no effects; re-run it if still needed.]",
  r_e =
    "[Tool call not completed: an approval request expired with no answer, so the action awaiting approval did not run. Nobody refused it, so this is not the user's decision; ask again if it is still needed.]",
  HEe =
    "[Tool call not completed: an approval request was still unanswered when the message that follows arrived and was closed, so the action awaiting approval did not run. Nobody refused it, so this is not the user's decision; ask again if it is still needed.]",
  jTt =
    "[Tool call not completed: an approval request was still unanswered when the message that follows arrived, so the action awaiting approval has not run. Nobody refused it. The request is still open; a newer approval request in this conversation would replace it.]",
  WTt =
    "[Tool call not completed: a safety check did not clear the action awaiting approval and left the decision to a person. The approval request was closed with no answer, so the action did not run.]",
  GTt =
    "[Tool call not completed: a safety check did not clear the action awaiting approval and left the decision to a person. The approval request was still unanswered when the message that follows arrived, so the action has not run. The request is still open; a newer approval request in this conversation would replace it.]";
function JHn(t) {
  return (
    t ===
      "[Tool call not completed: an approval request was still unanswered when the message that follows arrived, so the action awaiting approval has not run. Nobody refused it. The request is still open; a newer approval request in this conversation would replace it.]" ||
    t ===
      "[Tool call not completed: a safety check did not clear the action awaiting approval and left the decision to a person. The approval request was still unanswered when the message that follows arrived, so the action has not run. The request is still open; a newer approval request in this conversation would replace it.]"
  );
}
var Rae = [
  "[Request interrupted by user]",
  "[Request interrupted: the session ended before this agent finished. Nobody asked it to stop.]",
  "[This turn ended before it finished.]",
  "[Agent call interrupted: the process running this conversation stopped before this agent finished, so it returned no result. Nobody asked it to stop.]",
  "[Request interrupted by user for tool use]",
  "[Tool call did not complete: the turn was ended to deliver the message that follows. Nothing refused it; re-run it if still needed.]",
  "[Tool call interrupted: the session ended before this call's result was recorded, so its outcome is unknown. Check whether it took effect before relying on it or running it again.]",
  "[Tool call result not in this copy: this session was copied from another session before that session recorded this call's result. The call may have finished there, may still be running there, or may never have run. Check whether it took effect before relying on it or running it again.]",
  "The user doesn't want to take this action right now. STOP what you are doing and wait for the user to tell you how to proceed.",
  "[Tool call skipped: the turn was stopped before this call ran, by the check whose denial is on another call in this batch. Nothing refused this call and it had no effects; re-run it if still needed.]",
  "[Tool call skipped: the turn ended to deliver the message that follows before this call ran. Nothing refused it; re-run it if still needed.]",
];
function bg(t) {
  if (t.type !== "user") return !1;
  let o = t.message?.content;
  if (typeof o === "string") return Rae.some((e) => o.startsWith(e));
  if (!Array.isArray(o)) return !1;
  return (
    o.length > 0 &&
    o.every((e) => {
      let n =
        e?.type === "text"
          ? e.text
          : e?.type === "tool_result" && e.is_error === !0
            ? e.content
            : void 0;
      return typeof n === "string" && Rae.some((s) => n.startsWith(s));
    })
  );
}
export {
  eA,
  $u,
  fV,
  XHn,
  DXe,
  EAd,
  TAd,
  yT,
  n0,
  xY,
  LD,
  DEe,
  Z$e,
  LEe,
  r_e,
  HEe,
  jTt,
  WTt,
  GTt,
  JHn,
  Rae,
  bg,
};
