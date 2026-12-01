// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Vxo } from "/$bunfs/root/chunk-n1q8ktsb.js";
import { $a, LTn } from "/$bunfs/root/chunk-e2wt5w89.js";
import { ZHe } from "/$bunfs/root/chunk-qsh1g8sr.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var c = new RegExp(
  `${$a} with task_id "(k[0-9a-z]{8})"[;.] [Tt]he result (?:arrives|reaches you) as a task notification\\.[^"]*$`,
);
function f(s) {
  return c.exec(p(s))?.[1];
}
function p(s) {
  return (Array.isArray(s) ? s : [s])
    .map((n) => (k(n) && typeof n.text === "string" ? n.text : typeof n === "string" ? n : ""))
    .join(`
`);
}
function Gdl(s, n) {
  for (let a of s) {
    let r = a.type === "user" && a.sourceToolAssistantUUID !== void 0 ? a.message?.content : void 0;
    for (let t of Array.isArray(r) ? r : [])
      if (
        k(t) &&
        t.type === "tool_result" &&
        typeof t.tool_use_id === "string" &&
        f(t.content) === n
      ) {
        let i = jxi(s, t.tool_use_id);
        return i?.taskId === n
          ? { callName: i.name, resultText: p(t.content), isOver: i.isOver }
          : void 0;
      }
  }
  return;
}
function jxi(s, n) {
  let a = new Set([$a, ...LTn]),
    r,
    t,
    i = new Map(),
    u = new Set();
  for (let o of s) {
    u.add(Vxo(o));
    let d = o.type === "assistant" || o.type === "user" ? o.message?.content : void 0;
    for (let e of Array.isArray(d) ? d : []) {
      if (!k(e)) continue;
      if (e.type === "tool_use" && typeof e.name === "string") {
        if (e.id === n) {
          if (o.type === "assistant" && !ZHe(o)) r = e.name;
        } else if (o.type === "assistant" && o.madeBy !== "input" && a.has(e.name) && k(e.input))
          i.set(e.id, e.input.task_id ?? e.input.shell_id);
      } else if (
        e.type === "tool_result" &&
        e.is_error !== !0 &&
        o.type === "user" &&
        o.sourceToolAssistantUUID !== void 0
      )
        if (e.tool_use_id === n) t ??= f(e.content);
        else u.add(i.get(e.tool_use_id));
    }
  }
  return r === void 0 ? void 0 : { name: r, taskId: t, isOver: t !== void 0 && u.has(t) };
}
export { Gdl, jxi };
