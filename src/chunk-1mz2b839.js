// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Yl } from "/$bunfs/root/chunk-hh04f5zh.js";
import { eg } from "/$bunfs/root/chunk-4kn6frdf.js";
import { t0 } from "/$bunfs/root/chunk-n0dakpd3.js";
import { pl } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var tQo = "Agent";
var a = se(pl(), (e) => e.set(null));
function y(e) {
  return eg(e) ? e : {};
}
function A(e) {
  return typeof e === "string" ? e : "";
}
function f(e) {
  let { agentId: n, agent_id: t, parentAgentId: o } = y(e);
  return A(n ?? t ?? o);
}
function x(e, n) {
  let t = {};
  for (let { agentType: o, prefixedType: s } of e) {
    if (s === void 0) continue;
    let l = n.some((r) => r.prefixedType === s && r.agentType !== s);
    for (let r of [o, s])
      if (r !== s || l) (t[`=${r}`] = s), (t[`~${t0(r)}`] = s);
      else t[`!${t0(r)}`] = s;
  }
  for (let { agentType: o, prefixedType: s } of e) {
    let l = t0(o),
      r = e.length === 1 || `~${l}` in t || `!${l}` in t;
    if (s === void 0 && r) t[`=${o}`] = "";
  }
  return t;
}
function MTt(e, n) {
  let t = a.get();
  if (t !== null || n.prefixedType !== void 0) {
    let o = { ...t?.shared[e], ...x([n], []) };
    a.set({ shared: { ...t?.shared, [e]: o }, loops: t?.loops ?? new Map() });
  }
}
function nQo(e, n) {
  let t = a.get()?.loops;
  if (t === void 0) return;
  let o = e.options.agentDefinitions?.activeAgents ?? [];
  if (o.length > 0) t.set(`list ${e.agentId ?? ""}`, x(o, o));
  if (n !== void 0) t.set(`run ${n.agentId}`, x([n.agent], o));
}
function IUd(e) {
  let n = a.get();
  return n === null
    ? void 0
    : { shared: n.shared, run: n.loops.get(`run ${f(e)}`), list: n.loops.get(`list ${f(e)}`) };
}
function MUd(e, n) {
  if (n === void 0) return a.set(null);
  let t = a.get()?.loops ?? new Map();
  t.set(`run ${f(e)}`, n.run), t.set(`list ${f(e)}`, n.list), a.set({ shared: n.shared, loops: t });
}
var D = /^(agent\.(spawn|report)|classic\.Subagent(Start|Stop))$/,
  N = /^classic\.(?!PreToolUse$)/,
  lBa = /\(\?<?!|\[\^/;
function Qts(e, n, t = !1) {
  let o = a.get();
  if (o === null) return;
  let { shared: s, loops: l } = o,
    { provider: r, tool: C, tool_name: R } = y(n),
    g = s[`plugin ${A(y(r).plugin)}`],
    d = l.get(`list ${f(n)}`),
    c = l.get(`run ${f(n)}`) ?? s.main,
    u = n === void 0 || Yl(A(C ?? R)) === tQo,
    S = n === void 0 || (!t && D.test(e));
  return [
    [e === "agent.offer", "agent", g],
    [e === "agent.spawn", "subagentType", t ? void 0 : g, d],
    [e === "agent.report", "subagentType", c, g],
    [e === "tool.offer", "subagentType", c],
    [N.test(e), "agent_type", c],
    [N.test(e), "background_tasks.agent_type", d],
    [N.test(e), "tool_calls.tool_input.subagent_type", d],
    [u, "subagent_type", d],
    [u, "input.subagent_type", d],
    [u, "tool_input.subagent_type", d],
    [u, "tool_response.agentType", d],
  ]
    .filter(([m]) => m)
    .map(([, m, ...M]) => ({
      path: m.split("."),
      namesOf(p, _ = "") {
        let h = t0(p),
          T = (n === void 0 ? Object.values(s) : M).flatMap(
            (i) => i?.[`=${p}`] ?? i?.[`~${h}`] ?? (S ? i?.[`!${h}`] : void 0) ?? [],
          ),
          O = (n === void 0 ? T : T.slice(0, 1))
            .filter((i) => i !== "")
            .map((i) => i.slice(0, i.lastIndexOf(":"))),
          w = p.includes(":"),
          b = O.map((i) => (w ? p.replace(/^.*:/s, "") : `${i}:${p}`));
        if (n === void 0 || !lBa.test(_)) return [p, ...b];
        let L = _.replace(/\(\?[-ims]*:|\\/g, "").toLowerCase(),
          E = T[0]?.replace(/^.*:/, "").toLowerCase() ?? "";
        return O.some((i) => {
          let k = i.toLowerCase(),
            I = E.includes(k) ? L.replaceAll(E, "") : L;
          return I.includes(":") || I.includes(k);
        }) && !w
          ? b
          : [p];
      },
    }));
}
export { tQo, MTt, nQo, IUd, MUd, lBa, Qts };
