// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { NOs, YLd, XLd, JLd, YOs, sIo, iIo, gG, ade } from "/$bunfs/root/chunk-80fdvzwc.js";
import { hr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { je } from "/$bunfs/root/chunk-8em4d3fw.js";
import { RJ } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { Mi } from "/$bunfs/root/chunk-va6jkwmn.js";
function HDe(e, t, o) {
  if (t || o?.endsWith(`:${e}`)) return e ? `agent:builtin:${e}` : "agent:default";
  return e ? `agent:custom:${e}` : "agent:custom";
}
function $qt() {
  let t = hr()?.outputStyle ?? gG;
  if (t === gG) return "repl_main_thread";
  return Object.hasOwn(ade, t)
    ? `repl_main_thread:outputStyle:${t}`
    : "repl_main_thread:outputStyle:custom";
}
function u(e, t) {
  let s =
    e.subagentType === t.agent.agentType
      ? t.agent
      : t.agents.find((n) => n.agentType === e.subagentType);
  if (s !== void 0) return { agent: s };
  let r = t.agents.map((n) => n.agentType),
    g = r.length > 0 ? `available: ${r.join(", ")}` : "none is available";
  return {
    deny: `a hook's subagentType '${e.subagentType}' names no agent this call can dispatch (${g})`,
  };
}
var f = (e) => ({
  tool_use_id: e.tool_use_id,
  prompt: e.prompt,
  description: e.description,
  subagentType: e.agent.agentType,
  provider: NOs(e.agent),
  model: e.model,
  parentModel: e.parentModel,
  ...(e.parentAgentId !== void 0 && { parentAgentId: e.parentAgentId }),
  permissionMode: e.permissionMode,
  background: e.background,
  fork: e.fork,
  ...(e.isTeammate === !0 && { isTeammate: !0 }),
  ...(e.workflow !== void 0 && { workflow: e.workflow }),
  ...(e.resume !== void 0 && { resume: e.resume }),
  ...!1,
  name: e.name,
  cwd: e.cwd,
});
var m = (e) => ({
  started: ({ agentId: t, model: o, teammateId: s }) =>
    e.done({ model: o, agentId: t, ...(s !== void 0 && { teammateId: s }) }),
  [Symbol.dispose]: e[Symbol.dispose],
});
var twr = Object.freeze({
  started: () => {
    return;
  },
  [Symbol.dispose]: () => {
    return;
  },
});
async function TAo(e, t) {
  let { agent: o, agents: s, signal: r, origin: g } = e,
    n = f(e);
  if (!Mi("agent.spawn")) return { spawn: n, agent: o, starting: twr, isRewritten: !1 };
  let a = iIo(JLd),
    c = await sIo(a, t({ signal: r, origin: g, core: { "agent.spawn": YOs(a) } }).agent.spawn(n));
  if (!c.arrived) return YLd({ result: c.answered, input: n, signal: r });
  let i = c.arrived;
  XLd({ input: n, spawn: i });
  let p = u(i, { agent: o, agents: s });
  if (p.deny !== void 0) return (a.failed(new je(p.deny)), p);
  return { spawn: i, agent: p.agent, starting: m(a), isRewritten: !RJ({ input: n }, i) };
}
export { twr, TAo, HDe, $qt };
