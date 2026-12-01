// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { da, Hoe } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { yil } from "/$bunfs/root/chunk-a5j1cese.js";
import { ns } from "/$bunfs/root/chunk-806ccjhe.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
function w_i(n, t) {
  if (t.type !== "system") return !1;
  switch (t.subtype) {
    case "background_tasks_changed":
      if (Array.isArray(t.tasks)) {
        n.clear();
        for (let e of t.tasks)
          if (typeof e?.task_id === "string") n.set(e.task_id, i(e.task_id, e, e.subagent_type));
      }
      return !0;
    case "task_started":
      if (typeof t.task_id === "string" && t.is_backgrounded !== !1)
        n.set(t.task_id, i(t.task_id, t, n.get(t.task_id)?.subagentType));
      return !0;
    case "task_notification":
      if (typeof t.task_id === "string") n.delete(t.task_id);
      return !0;
    case "task_progress":
    case "task_updated":
      return !0;
    default:
      return !1;
  }
}
var o = new Set(["local_bash", "local_agent"]);
function wBn(n, t) {
  if (t.type === "result" || (t.type === "system" && t.subtype === "init")) {
    n.clear();
    return;
  }
  if (t.type !== "system") return;
  switch (t.subtype) {
    case "task_started":
      if (typeof t.task_id !== "string") return;
      if (t.is_backgrounded === !1 && t.skip_transcript !== !0 && o.has(t.task_type))
        n.add(t.task_id);
      else n.delete(t.task_id);
      return;
    case "task_updated":
      if (t.patch?.is_backgrounded === !0 || (t.patch?.status !== void 0 && ns(t.patch.status)))
        n.delete(t.task_id);
      return;
    case "task_notification":
      n.delete(t.task_id);
      return;
    case "background_tasks_changed":
      if (Array.isArray(t.tasks)) for (let e of t.tasks) n.delete(e?.task_id);
      return;
    default:
      return;
  }
}
var J7a = 2000;
function Eir(n) {
  return Array.isArray(n.capabilities) && n.capabilities.includes(yil);
}
function Tir(n) {
  if (n.type !== "assistant" || n.parent_tool_use_id) return [];
  let t = n.message?.content;
  return Array.isArray(t)
    ? t.flatMap((e) =>
        e?.type === "tool_use" &&
        e.name === Ee &&
        typeof e.id === "string" &&
        e.input?.run_in_background !== !0
          ? [e.id]
          : [],
      )
    : [];
}
function Q7a(n) {
  let t = n.type === "user" ? n.message?.content : void 0;
  return Array.isArray(t)
    ? t.flatMap((e) =>
        e?.type === "tool_result" && typeof e.tool_use_id === "string" ? [e.tool_use_id] : [],
      )
    : [];
}
var s = 256;
function u(n, t) {
  if (t.type !== "system") return;
  switch (t.subtype) {
    case "background_tasks_changed":
      if (Array.isArray(t.tasks)) {
        for (let e of t.tasks) if (e?.awaited !== !0) a(n, e?.task_id, e?.ambient);
      }
      return;
    case "task_started":
      if (t.is_backgrounded !== !1 && t.awaited !== !0) a(n, t.task_id, t.ambient);
      return;
    case "task_updated":
      if (t.patch?.is_backgrounded === !0) a(n, t.task_id);
      return;
    default:
      return;
  }
}
function a(n, t, e) {
  if (typeof t !== "string" || e === !0 || n.has(t)) return;
  if (n.size >= s) {
    let r = n.values().next().value;
    if (r !== void 0) n.delete(r);
  }
  n.add(t);
}
function d(n, t) {
  return (
    t.type === "system" &&
    t.subtype === "task_notification" &&
    typeof t.task_id === "string" &&
    n.delete(t.task_id)
  );
}
function Air(n, t) {
  return (
    u(n.awaitingFinish, t),
    wBn(n.foreground, t),
    { backgroundTaskEnded: d(n.awaitingFinish, t), isTaskLifecycleFrame: w_i(n.running, t) }
  );
}
function oyo(n) {
  return typeof n === "string" ? da(n, { maxCodeUnits: Hoe }) : void 0;
}
function i(n, t, e) {
  return {
    id: n,
    taskType: oyo(t.task_type),
    subagentType: oyo(e),
    description: oyo(t.description) ?? "",
    ambient: t.ambient === !0,
  };
}
function Z7a(n, t) {
  return (
    n.length === t.length &&
    n.every(
      (e, r) =>
        e.id === t[r]?.id &&
        e.taskType === t[r]?.taskType &&
        e.subagentType === t[r]?.subagentType &&
        e.description === t[r]?.description &&
        e.ambient === t[r]?.ambient,
    )
  );
}
export { w_i, wBn, J7a, Eir, Tir, Q7a, Air, oyo, Z7a };
