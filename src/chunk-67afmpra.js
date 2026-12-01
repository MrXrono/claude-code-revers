// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { cP } from "/$bunfs/root/chunk-16659z4r.js";
import { uXo } from "/$bunfs/root/chunk-b6qnje9k.js";
import { ckt } from "/$bunfs/root/chunk-rm6a714h.js";
import { qXt } from "/$bunfs/root/chunk-4g4070vf.js";
import { V$a } from "/$bunfs/root/chunk-q2btnq5p.js";
function F3e(e) {
  let o = {
    CLAUDECODE: "1",
    CLAUDE_CODE_SESSION_ID: e.sessionId,
    CLAUDE_CODE_CHILD_SESSION: "1",
    CLAUDE_CODE_SESSION_ATTENDED: cP() ? "1" : "0",
    CLAUDE_PID: String(process.pid),
    ...(!e.isDisplayOnly && ckt(e.sessionId)),
  };
  if (Ct().lastingConnectorDownloads() !== void 0)
    o.CLAUDE_CODE_STARTER_MAY_HOLD_CONNECTOR_FILE = "1";
  if (e.source === "agent") o.AI_AGENT = V$a("agent");
  if (e.effortLevel !== void 0) o.CLAUDE_EFFORT = e.effortLevel;
  if (uXo()) {
    let n = qXt();
    if (n !== void 0) o.TRACEPARENT = n;
  }
  return o;
}
function WRe(e) {
  return { sessionId: e.session_id, effortLevel: e.effort?.level, source: "harness" };
}
function rK() {
  return Boolean(s.CLAUDE_CODE_CHILD_SESSION || s.CLAUDECODE);
}
export { F3e, WRe, rK };
