// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
function Bg(e) {
  return typeof e === "object" && e !== null && "type" in e && e.type === "in_process_teammate";
}
function E5l(e) {
  let t = "";
  for (let n of Object.values(e)) if (Bg(n)) t += `${n.id}:${n.status};`;
  return t;
}
function qia(e) {
  return e.status === "running" && !e.isIdle && e.currentWorkAbortController !== void 0;
}
function u2s(e) {
  if (!qia(e)) return !1;
  return (e.currentWorkAbortController?.abort(), !0);
}
function f2s(e) {
  return e.awaitingPlanApproval || e.pendingUserMessages.length > 0;
}
var H1r = 50;
function H7t(e, t) {
  if (e === void 0 || e.length === 0) return [t];
  if (e.length >= H1r) {
    let n = e.slice(-(H1r - 1));
    return (n.push(t), n);
  }
  return [...e, t];
}
function T5l(e, t) {
  let n =
    e === void 0 || e.every((r) => r.uuid !== t.uuid) ? e : e.filter((r) => r.uuid !== t.uuid);
  return H7t(n, t);
}
var p = {
    tryConsume() {
      return !0;
    },
    msUntilNextCall() {
      return 0;
    },
    refillsPerHour() {
      return 0;
    },
    async acquireDirectSearchSlot() {
      return () => {};
    },
  },
  gse = {
    register() {},
    update() {},
    updateTranscript() {},
    getTranscript() {
      return;
    },
    remove() {},
    evictTerminal() {},
    applyOffsetsAndEvict() {},
    get() {
      return;
    },
    all() {
      return {};
    },
    getWebSearchBudget() {
      return p;
    },
    resetWebSearchBudget() {},
    takeConcurrencySlot() {
      return () => {};
    },
    getConcurrentSubagents() {
      return 0;
    },
  };
function lHe(e, t) {
  return e !== void 0 && Object.hasOwn(e, t) ? e[t] : void 0;
}
var Yia = {
  local_agent: "subagent",
  local_workflow: "workflow",
  local_bash: "shell",
  monitor_mcp: "monitor",
  monitor_ws: "monitor",
  mcp_task: "MCP task",
  in_process_teammate: "teammate",
  dream: "dream",
  auto_mode_scan: "auto-mode scan",
  post_turn_memory: "memory save",
  remote_agent: "cloud session",
};
function Xia(e) {
  if (pe() && lHt(e)) return "code";
  return Yia[e] ?? e;
}
function MTn(e) {
  return Gde(e) ? "monitor" : Xia(e.type);
}
function Gde(e) {
  return e.type === "local_bash" && e.kind === "monitor";
}
function Phe(e) {
  return e.type === "monitor_ws" && e.ambient === !0;
}
function dHe(e) {
  switch (e.type) {
    case "local_agent":
      return e.parentAgentId;
    case "local_workflow":
      return e.spawnerAgentId;
    case "local_bash":
    case "monitor_mcp":
    case "monitor_ws":
    case "remote_agent":
    case "in_process_teammate":
    case "mcp_task":
    case "dream":
    case "auto_mode_scan":
    case "post_turn_memory":
      return "agentId" in e ? e.agentId : void 0;
    default:
      return;
  }
}
function lHt(e) {
  return pe() && e === "local_script";
}
function N7t(e) {
  return lHt(e.type) && e.shownToHost !== !0;
}
function xrt(e) {
  return lHt(e.type);
}
function hf(e) {
  return e.type === "local_agent" && "isObserver" in e && e.isObserver === !0;
}
function F7t(e, t, n, r) {
  if (r !== void 0 && "agentId" in e && typeof e.agentId === "string" && r(e.agentId)) return !1;
  let s = new Set(),
    a = "parentAgentId" in e && typeof e.parentAgentId === "string" ? e.parentAgentId : void 0;
  while (a && !s.has(a)) {
    if (a === t) return !0;
    if (r?.(a)) return !1;
    s.add(a);
    let o = n[a];
    a =
      o !== void 0 &&
      o.type === "local_agent" &&
      !("forkWorker" in o && o.forkWorker === !0) &&
      "parentAgentId" in o &&
      typeof o.parentAgentId === "string"
        ? o.parentAgentId
        : void 0;
  }
  return !1;
}
function PJn(e, t) {
  let n = dHe(e);
  if (n === void 0) return;
  let r = lHe(t, n);
  return r?.type === "local_agent" && !hf(r) ? r.id : void 0;
}
function S9(e) {
  if (e.type === "local_agent") return !hf(e);
  return e.type === "local_workflow";
}
function p_(e) {
  if (e.status !== "running" && e.status !== "pending") return !1;
  return !Jia(e);
}
function Jia(e) {
  return "isBackgrounded" in e && e.isBackgrounded === !1;
}
function OJn(e) {
  return e.type === "local_agent" && e.awaitedByCaller === !0;
}
function fGe(e) {
  return e.type === "mcp_task" && e.parked === !0;
}
function s1o(e) {
  return e.type === "mcp_task" && (e.holdCapped === !0 || e.polledBy !== void 0);
}
function N1r(e) {
  return fGe(e) || s1o(e);
}
function ZRe(e) {
  return Gde(e) || e.type === "monitor_mcp" || (e.type === "monitor_ws" && e.ambient !== !0);
}
function p2s(e) {
  return (
    e.type === "local_bash" &&
    e.isBackgrounded === !0 &&
    e.kind !== "monitor" &&
    e.agentId === void 0
  );
}
function u(e) {
  return Phe(e) && e.frameLive?.explicit !== !0;
}
function exe(e) {
  return u(e);
}
function hj(e) {
  return e.skipTranscript === !0 || Phe(e);
}
function LSt(e) {
  return e.type === "local_agent" ? e.agentType : void 0;
}
function xte(e) {
  return e.type === "in_process_teammate" && e.isIdle && !f2s(e);
}
function DTn(e) {
  switch (e.type) {
    case "local_agent":
      return e.abortController?.signal.aborted === !0;
    case "in_process_teammate":
      return e.currentWorkAbortController?.signal.aborted === !0;
    case "local_bash":
      return e.shellCommand?.status === "killed";
    default:
      return !1;
  }
}
function m2s(e) {
  return e?.type === "local_workflow";
}
var dHt = new Set([
  "local_agent",
  "in_process_teammate",
  "local_workflow",
  "dream",
  "post_turn_memory",
]);
export {
  Bg,
  E5l,
  qia,
  u2s,
  f2s,
  H1r,
  H7t,
  T5l,
  gse,
  lHe,
  Yia,
  Xia,
  MTn,
  Gde,
  Phe,
  dHe,
  lHt,
  N7t,
  xrt,
  hf,
  F7t,
  PJn,
  S9,
  p_,
  Jia,
  OJn,
  fGe,
  s1o,
  N1r,
  ZRe,
  p2s,
  exe,
  hj,
  LSt,
  xte,
  DTn,
  m2s,
  dHt,
};
