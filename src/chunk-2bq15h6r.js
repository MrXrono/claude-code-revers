// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zg, CPe, Dqo, um, Sva, men, Fqo, nie } from "/$bunfs/root/chunk-xzkd689e.js";
import { vQ } from "/$bunfs/root/chunk-razd1qav.js";
import { cFi } from "/$bunfs/root/chunk-rw8y43fb.js";
import { iKn } from "/$bunfs/root/chunk-fbnx9std.js";
import { jDe } from "/$bunfs/root/chunk-hwn3r7w0.js";
import { ql } from "/$bunfs/root/chunk-pdch4ewv.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
var f = 5000;
function r(e) {
  return cFi(men(e));
}
function Y_l({ coreFields: e }) {
  let n = {
    tool_host_interface: vQ,
    tool_use_id: e.tool_use_id,
    ...io(
      { conversation_id: e.conversation_id, compaction_id: e.compaction_id },
      (s) => s !== void 0 && CPe.test(s),
    ),
  };
  if (e.step === "decline") {
    let { step: s, ask_digest: m, permission_mode: c, feedback: p } = e;
    return {
      ...n,
      step: s,
      ask_digest: m,
      permission_mode: men(c),
      ...(p !== void 0 && { feedback: um(p) }),
    };
  }
  let {
      step: t,
      permission_context: i,
      approval: o,
      read_baseline: a,
      detached_agent: d,
      follows_mcp_tasks: l,
    } = e,
    { model: _ } = Sva(e.main_loop_model);
  return {
    ...n,
    step: t,
    permission_context: r(i.mode),
    ...(_ !== void 0 && { main_loop_model: _ }),
    ...(o !== void 0 && {
      approval: {
        ask_digest: o.ask_digest,
        approver: o.approver,
        permission_context: r(o.permission_context.mode),
      },
    }),
    ...(a !== void 0 && { read_baseline: a }),
    ...(d && { detached_agent: d }),
    ...(l && { follows_mcp_tasks: l }),
  };
}
function X_l(e) {
  return {
    name: iKn,
    input: { tool_use_ids: [e] },
    envelope: {
      tool_host_interface: vQ,
      tool_use_id: e,
      step: "run",
      permission_context: r("default"),
    },
  };
}
function J_l(e, n) {
  if (n.gate_mark !== jDe || e.tool_use_id !== n.tool_use_id) return { ok: !1, why: "malformed" };
  let t = { v: zg, call_id: e.tool_use_id, expires_in_ms: nie(n.deadline_ms - f) },
    i = {
      kind: "ccr_container",
      tool_host_interface: e.tool_host_interface,
      ...ql(e, ["conversation_id", "compaction_id"]),
    };
  if (n.name === iKn)
    return e.step === "run" && e.approval === void 0
      ? Fqo({ ...t, op: "outcome_of", caller: i })
      : { ok: !1, why: "malformed" };
  switch (e.step) {
    case "check":
      return { ok: !1, why: "malformed" };
    case "run": {
      let o = Fqo({
        ...t,
        caller: {
          ...i,
          permission_mode: e.permission_context.mode,
          model: e.main_loop_model,
          ...ql(e, [Dqo]),
        },
        ...ql(e, ["read_baseline"]),
        ...(e.approval !== void 0 && {
          approval: {
            ask_id: e.approval.ask_digest,
            decision: "allow",
            ...ql(e.approval, ["attested", "permission_updates"]),
          },
        }),
      });
      return o.ok && o.kind === "call" && e.follows_mcp_tasks
        ? { ...o, sessionFollowsMcpTasks: !0 }
        : o;
    }
    case "decline":
      return Fqo({
        ...t,
        caller: { ...i, ...ql(e, ["permission_mode"]) },
        approval: { ask_id: e.ask_digest, decision: "deny", ...ql(e, ["feedback"]) },
      });
  }
}
export { Y_l, X_l, J_l };
