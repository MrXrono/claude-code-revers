// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { SXr } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Xm } from "/$bunfs/root/chunk-xej8keg9.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { randomBytes as i } from "crypto";
function ns(e) {
  return e === "completed" || e === "failed" || e === "killed";
}
var GJi = new Set(["local_agent", "remote_agent", "in_process_teammate", "local_workflow"]);
function X8(e) {
  return Object.values(e).some(Nkn);
}
function LLt(e) {
  return Object.values(e).some(
    (t) =>
      Nkn(t) &&
      t.status !== "paused" &&
      !(t.type === "in_process_teammate" && t.identity?.resumableAgentId === void 0) &&
      !(
        t.type === "remote_agent" &&
        (t.ultraplanPhase === "needs_input" ||
          t.ultraplanPhase === "plan_ready" ||
          (t.isUltraplan && t.restoredOnResume))
      ),
  );
}
function Nkn(e) {
  return (
    GJi.has(e.type) &&
    !ns(e.status) &&
    !(e.type === "in_process_teammate" && e.isIdle) &&
    !(e.type === "remote_agent" && e.isLongRunning)
  );
}
function zJi(e) {
  return Object.values(e).some(BBs);
}
function BBs(e) {
  return e.type === "local_bash" && !ns(e.status);
}
var l = {
    local_bash: "b",
    local_agent: "a",
    remote_agent: "r",
    in_process_teammate: "t",
    local_workflow: "w",
    monitor_mcp: "m",
    monitor_ws: "s",
    mcp_task: "k",
    dream: "d",
    auto_mode_scan: "e",
    post_turn_memory: "p",
  },
  n = "0123456789abcdefghijklmnopqrstuvwxyz";
function Z1(e, t) {
  let s = l[e];
  return (
    s !== void 0 &&
    t.length === 9 &&
    t.startsWith(s) &&
    t
      .slice(s.length)
      .split("")
      .every((a) => n.includes(a))
  );
}
function KJi(e) {
  return e.length <= 1024 && /^(?:\/(?!\.{1,2}(?:\/|$))[A-Za-z0-9_.-]+)+$/.test(e);
}
function Fkn(e, t) {
  return KJi(t) && t.endsWith(`/${e}.output`);
}
function RR(e) {
  let t = l[e] ?? "x",
    s = i(8),
    a = t;
  for (let r = 0; r < 8; r++) a += n[L(s, r) % n.length];
  return a;
}
function nk(e, t, s, a, r = e) {
  let o = SXr();
  return {
    id: e,
    type: t,
    status: "pending",
    description: s,
    toolUseId: a,
    startTime: Date.now(),
    ...(!K() && { outputFile: Xm(r) }),
    outputOffset: 0,
    notified: !1,
    ...(o !== void 0 && { startedUnderUseCase: o }),
  };
}
export { ns, GJi, X8, LLt, Nkn, zJi, BBs, Z1, KJi, Fkn, RR, nk };
