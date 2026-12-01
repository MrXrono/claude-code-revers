// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wa } from "/$bunfs/root/chunk-km97xqf9.js";
import { nCe } from "/$bunfs/root/chunk-g7jvbd92.js";
import { xA } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Yr } from "/$bunfs/root/chunk-8k17a733.js";
import { Mo, dp } from "/$bunfs/root/chunk-n6wq2tta.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function dZa(e, t) {
  let n = e.clients.findIndex((o) => o.name === t);
  if (n === -1) return e;
  let i = e.clients[n];
  if (!i || (!wa(i) && i.type !== "needs-auth")) return e;
  let s = [...e.clients];
  return (
    (s[n] = i.type === "needs-auth" ? { ...i } : { name: t, type: "needs-auth", config: i.config }),
    { ...e, clients: s }
  );
}
function WMe(e, t, n, i) {
  let s = e.mcp.clients.some((l) => l.name === t);
  if (!s && i?.appendIfAbsent === !1) return e;
  let o = Mo(t);
  return {
    ...e,
    mcp: {
      ...e.mcp,
      clients: s
        ? e.mcp.clients.map((l) => (l.name === t ? n.client : l))
        : [...e.mcp.clients, n.client],
      tools: C([...e.mcp.tools.filter((l) => !dp(l, t, o)), ...n.tools]),
      commands: [...e.mcp.commands.filter((l) => !xA(l, t)), ...n.commands],
      resources: n.resources ? { ...e.mcp.resources, [t]: n.resources } : e.mcp.resources,
      resourceTemplates: n.resourceTemplates
        ? { ...e.mcp.resourceTemplates, [t]: n.resourceTemplates }
        : e.mcp.resourceTemplates,
    },
  };
}
function cZa(e, t, n) {
  if (!e.clients.some((s) => s.name === t && s.type === "connected")) return e;
  let i = Mo(t);
  return { ...e, tools: [...e.tools.filter((s) => !dp(s, t, i)), ...n] };
}
function cun(e, t, n) {
  if (!e.mcp.clients.some((s) => s.name === t && s.type === "connected")) return e;
  let i = Mo(t);
  return { ...e, mcp: { ...e.mcp, tools: [...e.mcp.tools.filter((s) => !dp(s, t, i)), ...n] } };
}
function uZa(e, t, n) {
  let i = new Set(e.clients),
    s = new Map(t.clients.map((c) => [c.name, c])),
    o = n;
  for (let c of n.clients) {
    if (!i.has(c)) continue;
    let m = s.get(c.name),
      a = Mo(c.name),
      p = (r) => dp(r, c.name, a);
    if (m === void 0) {
      o = { ...o, clients: o.clients.filter((r) => r !== c), tools: o.tools.filter((r) => !p(r)) };
      continue;
    }
    if (m !== c) o = { ...o, clients: o.clients.map((r) => (r === c ? m : r)) };
    let d = t.tools.filter(p),
      S = o.tools.filter(p);
    if (d.length === S.length && d.every((r, T) => r === S[T])) continue;
    o = { ...o, tools: [...o.tools.filter((r) => !p(r)), ...d] };
  }
  let l = new Set(e.clients.map((c) => c.name)),
    u = new Set(n.clients.map((c) => c.name)),
    f = t.clients.filter((c) => !l.has(c.name) && !u.has(c.name));
  if (f.length > 0) {
    let c = f.map((m) => [m.name, Mo(m.name)]);
    o = {
      ...o,
      clients: [...o.clients, ...f],
      tools: [...o.tools, ...t.tools.filter((m) => c.some(([a, p]) => dp(m, a, p)))],
    };
  }
  return o;
}
function K2t(e, t, n) {
  if (e === void 0) return t;
  return Yr(e.name, e.config) !== Yr(e.name, n)
    ? void 0
    : nCe({ name: e.name, config: e.config }, t);
}
export { dZa, WMe, cZa, cun, uZa, K2t };
