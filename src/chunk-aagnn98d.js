// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pkt } from "/$bunfs/root/chunk-npy2k0zt.js";
import { Rl } from "/$bunfs/root/chunk-c966y96e.js";
var dce = 5,
  LQl = 1e4,
  HQl = 8,
  Kpa = 30000,
  NQl = 300000,
  uRn = 69,
  FQl = 20;
var $Ql = "tengu_nimble_doorstop",
  UQl = 1000,
  k4s = "claudecode/callMark";
function Jzr(e, t) {
  return `MCP server "${e}" never answered tool "${t}". ${Pkt}`;
}
function BQl(e, t, r) {
  return `MCP server "${e}" tool "${t}" sent no response or progress for ${r}s, so Claude Code stopped waiting for it. This server runs in the app that hosts this session. ${Pkt}`;
}
var jQl =
    "The server asked the user a question, and no answer came before the time limit. Do not call this tool again in this turn. Tell the user that the server's question got no answer, and wait for their reply.",
  Vpa = "mcp_question_unanswered";
function WQl(e) {
  return `${e === "" ? "This call failed. That" : `The server replied: "${e}". That reply`} came after a question that the server asked about this call was declined, and the decline still stands. Another call for this action repeats the request that the question was about.`;
}
var o = 1000,
  s = 30000;
function KZn(e, t = Math.random, r) {
  return Math.round(Rl({ attempt: e, baseMs: o, capMs: s, jitter: r, random: t }));
}
function Qzr(e, t) {
  return Rl({
    attempt: e,
    baseMs: 15000,
    capMs: 900000,
    jitter: { kind: "proportional", ratio: 1 },
    random: t,
  });
}
var Zzr = "claude/cutEarlierResults";
export { dce, LQl, HQl, Kpa, NQl, uRn, FQl, $Ql, UQl, k4s, Jzr, BQl, jQl, Vpa, WQl, KZn, Qzr, Zzr };
