// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var Tat = "2025-11-25",
  Nge = "2026-07-28",
  Xze = "reopen_refetch",
  Jen = "before_handler",
  Q3r = 4096,
  Z3r = 16384,
  Qen =
    "The tool call was interrupted before a result was received. It may or may not have completed on the server \u2014 verify before assuming it succeeded, and retry if needed.";
var Hcd = "mcp_answer_stream_ended",
  Ncd = "mcp_call_not_sent_again",
  sIn = "mcp_call_unanswered",
  eYr = "mcp_question_declined",
  Qke = 16777216,
  iIn = -32070,
  J4o = { answerNotRead: !0 };
function Fcd(e) {
  return e.error !== void 0 || e.result?.isError === !0;
}
function tYr(e, t) {
  return (
    (e instanceof Error && e.name === "HttpBodyOverflowError") ||
    t === "stdout overflow" ||
    t === "http body overflow"
  );
}
var nYr = {
    code: -32070,
    message:
      "The answer to a status request for this task was too large to read, so the task's result will not be delivered. The task may have finished its work: check what it did before calling the tool again, and when you call it again, ask for less data.",
  },
  zro = "inode/directory";
function Zen(e) {
  return e.replace(/[^\x20-\x7e]/g, "").slice(0, 32);
}
var F$t = "anthropic/dataFlowSessions",
  Pkt =
    "The outcome is unknown: the call may have finished, may still be running, or may never have started. Check what it did before you repeat it.";
export {
  Tat,
  Nge,
  Xze,
  Jen,
  Q3r,
  Z3r,
  Qen,
  Hcd,
  Ncd,
  sIn,
  eYr,
  Qke,
  iIn,
  J4o,
  Fcd,
  tYr,
  nYr,
  zro,
  Zen,
  F$t,
  Pkt,
};
