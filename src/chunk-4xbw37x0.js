// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { D6 } from "/$bunfs/root/chunk-43b9tehq.js";
import { y, ts } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Tmn, Pml } from "/$bunfs/root/chunk-1pqc2a3j.js";
var VDi = {
    killed: "Stopped because the workflow was stopped",
    failed: "Stopped because the workflow failed",
    completed: "Stopped because the workflow finished without waiting for it",
  },
  a = new Set(Object.values(VDi));
function T_r(r) {
  return r.endedWithRun !== void 0 || (r.error !== void 0 && a.has(r.error));
}
var i = 40960,
  l = 400;
function Emn(r, o) {
  let n = r.filter(Tmn);
  return o ? Pml(n) : n;
}
function xml(r) {
  if (Buffer.byteLength(y(r)) <= i) return { rows: r, omitted: 0 };
  let o = r.map((e) =>
      e.type !== "workflow_agent"
        ? e
        : {
            type: e.type,
            index: e.index,
            label: e.label,
            agentId: e.agentId,
            isolation: e.isolation,
            promptFramed: e.promptFramed,
            state: e.state,
            phaseIndex: e.phaseIndex,
            error: e.error,
            endedWithRun: e.endedWithRun,
            skipped: e.skipped,
            blocked: e.blocked,
            cached: e.cached,
            queuedAt: e.queuedAt,
            startedAt: e.startedAt,
            tokens: e.tokens,
            toolCalls: e.toolCalls,
            durationMs: e.durationMs,
          },
    ),
    n = o.filter((e) => e.type === "workflow_phase" || e.state === "error");
  if (Buffer.byteLength(y(n)) >= i)
    o = o.map((e) => {
      if (e.type !== "workflow_agent" || e.error === void 0 || e.error.length <= l) return e;
      let t = D6(e.error, l),
        d = ne(t, l);
      return { ...e, error: d.length < t.length ? `${d}\u2026` : d };
    });
  let s = new Set(),
    f = 2;
  for (let e of [
    ...o.filter((t) => t.type === "workflow_phase"),
    ...o.filter((t) => t.type === "workflow_agent" && t.state === "error"),
    ...o.filter((t) => t.type === "workflow_agent" && t.state !== "error"),
  ]) {
    let t = Buffer.byteLength(ts(e)) + 1;
    if (f + t <= i) (f += t), s.add(e);
  }
  return { rows: o.filter((e) => s.has(e)), omitted: o.length - s.size };
}
function ITo({ startedAt: r, queuedAt: o, tokens: n }) {
  return r !== void 0 || o === void 0 || (n ?? 0) > 0;
}
export { VDi, T_r, Emn, xml, ITo };
