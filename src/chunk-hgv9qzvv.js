// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { pM, PW } from "/$bunfs/root/chunk-km97xqf9.js";
import { KAe } from "/$bunfs/root/chunk-wjwxgqt1.js";
import { Gde } from "/$bunfs/root/chunk-px5mn7p7.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
function bmn(e) {
  let n = e[0];
  if (!n) return null;
  let t = e.length;
  if (e.every((r) => r.type === n.type))
    switch (n.type) {
      case "local_bash": {
        let r = U(e, Gde),
          o = t - r,
          a = [];
        if (o > 0) a.push(o === 1 ? "1 shell" : `${o} shells`);
        if (r > 0) a.push(r === 1 ? "1 monitor" : `${r} monitors`);
        return a.join(", ");
      }
      case "in_process_teammate": {
        let r = new Set(e.map((o) => (o.type === "in_process_teammate" ? o.identity.teamName : "")))
          .size;
        return r === 1 ? "1 team" : `${r} teams`;
      }
      case "local_agent":
        return t === 1 ? "1 background agent" : `${t} background agents`;
      case "remote_agent": {
        if (t === 1 && n.isUltraplan)
          switch (n.ultraplanPhase) {
            case "plan_ready":
              return `${PW} ultraplan ready`;
            case "needs_input":
              return `${pM} ultraplan needs your input`;
            default:
              return `${pM} ultraplan`;
          }
        if (e.every((r) => r.type === "remote_agent" && r.remoteTaskType === "remote-workflow"))
          return t === 1 ? `${pM} 1 cloud dynamic workflow` : `${pM} ${t} cloud dynamic workflows`;
        return t === 1 ? `${pM} 1 cloud session` : `${pM} ${t} cloud sessions`;
      }
      case "local_workflow":
        return s(t);
      case "monitor_mcp":
      case "monitor_ws": {
        if (e.every(KAe))
          return t === 1 ? "1 Artifact comment monitor" : `${t} Artifact comment monitors`;
        return t === 1 ? "1 monitor" : `${t} monitors`;
      }
      case "mcp_task":
        return t === 1 ? "1 MCP task" : `${t} MCP tasks`;
      case "dream":
        return "dreaming";
      case "auto_mode_scan":
        return "auto-mode scan";
      case "post_turn_memory":
        return "saving memories";
      default:
    }
  return l(t);
}
function JPt(e, n, t = 0) {
  if (n.length + t === 0) return bmn(e);
  let r = e.length + n.length + t;
  if (r === t) return `${r} scheduled ${P(r, "task")}`;
  return t === 0 &&
    n.every((o) => o.taskType === "local_workflow") &&
    e.every((o) => o.type === "local_workflow")
    ? s(r)
    : l(r);
}
function s(e) {
  return e === 1 ? "1 background dynamic workflow" : `${e} background dynamic workflows`;
}
function l(e) {
  return `${e} background ${e === 1 ? "task" : "tasks"}`;
}
function pTo(e) {
  if (e.length !== 1 || e[0] === void 0) return !1;
  let n = e[0];
  return n.type === "remote_agent" && n.isUltraplan === !0 && n.ultraplanPhase !== void 0;
}
export { bmn, JPt, pTo };
