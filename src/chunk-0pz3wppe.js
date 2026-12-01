// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { oS, UGt, WJe } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ns } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ir } from "/$bunfs/root/chunk-ejmpcpyb.js";
var MZ = "claude.ai sync";
var Es = ["userSettings", "projectSettings", "localSettings", "flagSettings", "policySettings"];
function i0(e) {
  switch (e) {
    case "userSettings":
      return "user";
    case "projectSettings":
      return "project";
    case "localSettings":
      return "project, gitignored";
    case "flagSettings":
      return "cli flag";
    case "policySettings":
      return "managed";
  }
}
function LQo(e) {
  switch (e) {
    case "userSettings":
      return "User";
    case "projectSettings":
      return "Project";
    case "localSettings":
      return "Local";
    case "flagSettings":
      return "Flag";
    case "policySettings":
      return "Managed";
    case "plugin":
      return "Plugin";
    case "built-in":
      return "Built-in";
    case "mcp":
      return "MCP";
    case "memoryStore":
      return "Memory store";
    case "syncedSkills":
      return MZ;
  }
}
function pw(e) {
  switch (e) {
    case "userSettings":
      return "user settings";
    case "projectSettings":
      return "shared project settings";
    case "localSettings":
      return "project local settings";
    case "flagSettings":
      return "command line arguments";
    case "policySettings":
      return "enterprise managed settings";
    case "cliArg":
      return "CLI argument";
    case "command":
      return "command configuration";
    case "session":
      return "current session";
    case "toolsNarrowing":
      return "CLI tool narrowing";
    case "mcpServerPolicy":
      return "MCP server policy";
    case "hostCredential":
      return "built-in credential guard";
    case "mcpMount":
      return "Remote Control server mount";
  }
}
function win(e) {
  return Ns(pw(e));
}
function HQo(e) {
  if (e === "") return [];
  let n = e.split(",").map((r) => r.trim()),
    t = [];
  for (let r of n) {
    let o = s.find(([i]) => i === r);
    if (!o) {
      let i = s.map(([c]) => c).join(", ");
      throw Error(`Invalid setting source: ${r}. Valid options are: ${i}`);
    }
    t.push(o[1]);
  }
  return t;
}
function Ddi(e) {
  let n = s.filter(([, t]) => e.includes(t)).map(([t]) => t);
  return n.length === s.length ? void 0 : n.join(",");
}
function BXe() {
  if (oS()) return;
  return Ddi(WJe());
}
function pfo() {
  let e = BXe();
  return e === void 0 ? [] : [`--setting-sources=${e}`];
}
function rs() {
  let e = UGt(),
    n = ir();
  if (n.enabledSources?.allowed === e) return n.enabledSources.result;
  let t = new Set(e);
  t.add("flagSettings"), t.add("policySettings");
  let r = Es.filter((o) => t.has(o));
  return ((n.enabledSources = { allowed: e, result: r }), r);
}
function Yt(e) {
  return rs().includes(e);
}
var Uu = ["userSettings", "projectSettings", "localSettings"],
  ST = ["projectSettings", "localSettings"],
  kf = new Set(ST),
  S = { userSettings: "user", projectSettings: "project", localSettings: "local" },
  s = Uu.map((e) => [S[e], e]);
var FIe = ["localSettings", "projectSettings", "userSettings"],
  NQo = "--settings (inline JSON)",
  m5d = ["auto", "bypassPermissions"],
  wVe = "organizationFreeFormSettings";
export { MZ, Es, i0, LQo, pw, win, HQo, Ddi, BXe, pfo, rs, Yt, Uu, ST, kf, FIe, NQo, m5d, wVe };
