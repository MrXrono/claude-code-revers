// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pLa } from "/$bunfs/root/chunk-bt8jxsqy.js";
import { q9o } from "/$bunfs/root/chunk-bxvsesdw.js";
import { CLn } from "/$bunfs/root/chunk-fenqvzqd.js";
import "/$bunfs/root/chunk-rp9hb2e8.js";
import { Cu } from "/$bunfs/root/chunk-cvfbzk1b.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import { Et } from "/$bunfs/root/chunk-wk2fs3n6.js";
var k = Et(pLa(), 1),
  r = Et(q9o(), 1),
  h = Et(CLn(), 1);
function _(l, i, d) {
  let s = { includeInternal: !1 },
    t = Cu(l, ["mcp"]),
    n =
      t === void 0
        ? void 0
        : h.parseBootstrapConfig({ mcp: t }, void 0, void 0, s, { channel: "hybrid" }),
    o = n && r.materializeRaw(r.unflattenAll(n.config), s).mcp?.managedServers,
    u = [
      r.isPluginMcpToolPolicyUnreadable({ orgPluginSettings: i }) && "Organization plugin settings",
      r.isPluginMcpToolPolicyUnreadable({ managedMcpServers: o }) && "Managed MCP servers",
    ].filter((e) => e !== !1),
    f = Cu(t, ["managedServers"]),
    S = Cu(l, ["plugins", "settings"]),
    m = (
      u.length > 0
        ? []
        : [
            ...P(
              f,
              "name",
              o?.map((e) => [e.name, 1 / 0]),
            ),
            ...P(
              S,
              "serverName",
              i?.map((e) => [e.serverName, e.tools.length]),
            ),
          ]
    ).map((e) => ({ name: e, transport: "policy-only", toolPolicy: { "*": "blocked" } })),
    M =
      u.length > 0 || !Array.isArray(f)
        ? []
        : f.flatMap((e) =>
            h.parseBootstrapConfig({ mcp: { managedServers: [e] } }, void 0, void 0, s, {
              channel: "hybrid",
            }).config.managedMcpServers?.length === 1
              ? []
              : (r.ManagedMcpServers.safeParse([
                  {
                    name: "unread entry",
                    transport: "http",
                    url: Cu(e, ["url"]),
                    toolPolicy: { "*": "blocked" },
                  },
                ]).data ?? []),
          ),
    { deny: g, ask: p } = k.pluginMcpToolPermissionRules(
      { thirdParty: !0 },
      { managedMcpServers: m.length > 0 ? [...m, ...(o ?? [])] : o, orgPluginSettings: i },
      [{ plugin: void 0 }],
    ),
    y = [...M, ...(o ?? [])].flatMap((e) =>
      "url" in e
        ? [{ name: e.name, transport: e.transport, url: e.url, toolPolicy: e.toolPolicy }]
        : [],
    );
  if (u.length > 0)
    return (
      a("hybrid_plugin_tool_locks", "unreadable"),
      {
        deny: g,
        ask: p,
        byUrl: y,
        couldNotRead: `this version of Claude Code couldn't read the ${u.join(" and the ")} from the admin console, so all tools of plugins' MCP servers are blocked, including plugins you added yourself. ${b}`,
      }
    );
  let v = [
    d && "Organization plugin settings",
    n?.keyedParseErrors.some(
      (e) => e.key === "managedMcpServers" && !r.intakeReportKeepsValue(e),
    ) && "Managed MCP servers",
  ].filter((e) => typeof e === "string");
  if (v.length > 0) {
    a("hybrid_plugin_tool_locks", "partly_read");
    let e = m.length + M.length > 0 && g.length + p.length > 0;
    return {
      deny: g,
      ask: p,
      byUrl: y,
      couldNotRead: `this version of Claude Code couldn't read every entry of the ${v.join(" and the ")} from the admin console, so some locks on the tools of plugins' MCP servers may not apply.${e ? " Where it could still read the name or a valid URL of such an entry, all tools of plugins' MCP servers with that name or URL are blocked." : ""} ${b}`,
    };
  }
  if (g.length + p.length > 0) c("hybrid_plugin_tool_locks");
  return { deny: g, ask: p, byUrl: y, couldNotRead: null };
}
function P(l, i, d) {
  if (!Array.isArray(l) || d === void 0) return [];
  let s = new Map();
  for (let [t, n] of d) {
    let o = s.get(t);
    if (o) o.push(n);
    else s.set(t, [n]);
  }
  return l.flatMap((t) => {
    let n = Cu(t, [i]);
    if (typeof n !== "string") return [];
    let o = s.get(n)?.shift(),
      u = Cu(t, ["tools"]);
    return o === void 0 || (Array.isArray(u) && u.length > o) ? [n] : [];
  });
}
function A(l, i) {
  let d = l.flatMap((n) => r.ManagedMcpServers.safeParse([n]).data ?? []),
    { deny: s, ask: t } = k.pluginMcpToolPermissionRules(
      { thirdParty: !0 },
      { managedMcpServers: d },
      i.filter((n) => r.matchMcpServerIdentity(n, d)?.by === "url"),
    );
  return { deny: s, ask: t };
}
var b = "An administrator can correct those settings, or a newer Claude Code may read them";
export { A as pluginLockRulesByUrl, _ as readHybridPluginLocks };
