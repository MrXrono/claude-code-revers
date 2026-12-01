// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { uN } from "/$bunfs/root/chunk-vtkgx540.js";
import { ml } from "/$bunfs/root/chunk-16659z4r.js";
import { Mud } from "/$bunfs/root/chunk-n0pkg9j9.js";
import { Gkt } from "/$bunfs/root/chunk-8t269xcn.js";
function thn(e, o) {
  return e === void 0 ? o : Gkt();
}
function QSr(e, o) {
  return {
    autoBackgroundMs:
      !o && (s.CLAUDE_AUTO_BACKGROUND_TASKS || e?.armsMoveTimer?.() === !0) ? 120000 : void 0,
    waitsOnRuleMove: e !== void 0 && !o,
  };
}
function nhn(e, o, r) {
  return r
    ? e.then(() => "done")
    : Promise.race([e.then(() => "done"), o.then(() => "backgrounded")]);
}
function ohn({
  outcome: e,
  registration: o,
  agentContext: r,
  wait: g,
  ownerAgentId: k,
  taskRegistry: t,
  sessionScratch: l,
  agentTask: a,
}) {
  let { taskId: n } = o,
    d = e === "done" && a.hasAgentChildKeepalive(n, t);
  if (d) a.backgroundAgentTask(n, t);
  let i = t.get(n)?.status,
    p =
      e === "backgrounded" &&
      !d &&
      i !== void 0 &&
      i !== "running" &&
      !a.hasAgentChildKeepalive(n, t),
    u = e === "backgrounded" && !p;
  if (!u && !d) return !1;
  if (((g.moved = !0), (r.backgroundMove ??= {}), (r.backgroundMove.moved = !0), u)) {
    if ((a.startWorkerCheckinForBackgroundedAgent(n, t, l), ml()))
      (r.isBackgroundAgent = !0), c("task_local_agent_moved_counts_as_background");
  }
  if ((o.detachParentAbortRelay(), Mud(n), !ye())) uN(k, `agent:${n}`, t);
  return !0;
}
export { thn, QSr, nhn, ohn };
