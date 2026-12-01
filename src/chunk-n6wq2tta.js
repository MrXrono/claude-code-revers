// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Nn, Hrs } from "/$bunfs/root/chunk-2qvzymv8.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
function gu(e) {
  return e.name?.startsWith("mcp__") || e.isMcp === !0;
}
function yM(e) {
  return it(e.mcpInfo, "holdsShippedName") === !0;
}
function Lrs(e, n = e) {
  let r = new Set(n.filter(yM).map((t) => t.name));
  return r.size === 0 ? e : e.filter((t) => t.mcpInfo !== void 0 || !r.has(t.name));
}
function jRd(e) {
  return e.mcpInfo?.serverName ?? (e.name?.startsWith("mcp__") ? e.name.split("__")[1] : void 0);
}
var Wm = "mcp__";
function man(e) {
  return e.startsWith(Wm) && Hrs(e.slice(Wm.length));
}
function To(e) {
  if (!e.startsWith(Wm)) return null;
  let n = e.indexOf("__", Wm.length);
  if (n === -1) {
    let r = e.slice(Wm.length);
    return r ? { serverName: r, toolName: void 0 } : null;
  }
  if (n === Wm.length) return null;
  return { serverName: e.slice(Wm.length, n), toolName: e.slice(n + 2) };
}
function Mo(e) {
  return `${Wm}${Nn(e)}__`;
}
function han(e) {
  return `${Mo(e)}${i}`;
}
var i = "marker_only_not_a_tool_call";
function dp(e, n, r) {
  if (e.mcpInfo?.serverName !== void 0) return e.mcpInfo.serverName === n;
  return e.name.startsWith(r ?? Mo(n));
}
function sC(e) {
  return To(`${Mo(e)}x`)?.serverName ?? Nn(e);
}
function go(e, n) {
  return `${Mo(e)}${Nn(n)}`;
}
function ba(e) {
  return e.mcpInfo ? go(e.mcpInfo.serverName, e.mcpInfo.toolName) : e.name;
}
function KY(e) {
  return yM(e) ? ba(e) : e.name;
}
function zWt(e, n) {
  let r = `mcp__${Nn(n)}__`;
  return e.replace(r, "");
}
function ger(e) {
  let n = e.replace(/\(MCP\)\s*$/, "");
  n = n.trim();
  let r = n.indexOf(" - ");
  if (r !== -1) return n.substring(r + 3).trim();
  return n;
}
function cTe(e) {
  if (!e.startsWith("plugin:")) return;
  let n = e.split(":");
  if (n.length < 3 || n[1] === void 0) return;
  return { pluginName: n[1], serverName: n.slice(2).join(":") };
}
function Nae(e) {
  if (e.mcpInfo) {
    let { serverName: r } = e.mcpInfo;
    return [`${Wm}${Nn(r)}`, `${Wm}${sC(r)}`];
  }
  let n = [];
  if (!e.name.startsWith(Wm)) return n;
  for (let r = e.name.indexOf("__", Wm.length); r !== -1; r = e.name.indexOf("__", r + 1))
    n.push(e.name.slice(0, r));
  return n;
}
function yer(e) {
  let n = To(e);
  if (n === null || n.toolName === void 0) return n === null ? [] : [n];
  return Nae({ name: e }).map((r) => ({
    serverName: r.slice(Wm.length),
    toolName: e.slice(r.length + 2),
  }));
}
function nMe(e) {
  return To(`${Mo(e)}tool`)?.serverName;
}
export { gu, yM, Lrs, jRd, Wm, man, To, Mo, han, dp, sC, go, ba, KY, zWt, ger, cTe, Nae, yer, nMe };
