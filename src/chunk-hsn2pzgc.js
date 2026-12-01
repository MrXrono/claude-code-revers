// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, x, j, I, u, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { r1r } from "/$bunfs/root/chunk-6q7sbdmz.js";
import { pPn } from "/$bunfs/root/chunk-xzdcfcp4.js";
import { Ya } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { Eye } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Wj, O$ } from "/$bunfs/root/chunk-x38cttzz.js";
import { tYe, w1o, y3l, Lrt, q7t } from "/$bunfs/root/chunk-6vt8gh73.js";
var a = f(() => j(["allow", "deny", "ask"])),
  c = f(() => u({ toolName: o(), ruleContent: o().optional() }));
var l = f(() => j(["userSettings", "projectSettings", "localSettings", "session", "cliArg"])),
  Ate = f(() =>
    jo("type", [
      u({ type: x("addRules"), rules: I(c()), behavior: a(), destination: l() }),
      u({ type: x("replaceRules"), rules: I(c()), behavior: a(), destination: l() }),
      u({ type: x("removeRules"), rules: I(c()), behavior: a(), destination: l() }),
      u({ type: x("setMode"), mode: r1r(), destination: l() }),
      u({ type: x("addDirectories"), directories: I(o()), destination: l() }),
      u({ type: x("removeDirectories"), directories: I(o()), destination: l() }),
    ]),
  );
function nHe(e) {
  if (e?.mcpSkill === void 0) return;
  let { command: r, mcpSkill: i } = e;
  return {
    tool_kind: "mcp_skill",
    mcp_server: { name: i.server.name, source: i.server.source },
    mcp_skill: {
      name: r.name,
      version: i.version,
      uri: i.uri,
      ...(r.hasUserSpecifiedDescription === !0 && { server_description: r.description }),
    },
  };
}
function SJn(e) {
  let r = O$(e);
  if (r === null) return null;
  return Ya(Eye(pPn(e, Wj)));
}
function t1r(e) {
  return `Use skill "${e}"?`;
}
function qBo(e) {
  return e.serverId !== void 0;
}
function gia(e) {
  return e ? "connector" : "MCP server";
}
function Bzs(e, r) {
  {
    let i = SJn(e),
      s = gia(r);
    return i === null ? `${r ? "a" : "an"} ${s} whose name cannot be shown` : `the ${s} "${i}"`;
  }
  return "";
}
function n1r(e) {
  return e ? `${Lrt} ` : "";
}
var yia = "Its provider can change it at any time.",
  _ia = "The provider can change these skills at any time. A skill can direct Claude to run code.";
function d(e) {
  return `${yia} Version ${w1o(e.version)}, from ${Bzs(e.serverName, e.isConnector)}.`;
}
function Sia(e, r) {
  return `${n1r(r.isChanged)}Load skill "${e}". It can direct Claude to run code. ${d(r)}`;
}
function o1r({ server: e, version: r, summary: i }) {
  {
    let s = i.startsWith(`${Lrt} `);
    return `${n1r(s)}This skill can direct Claude to run code. ${d({ serverName: e.name, version: r, isChanged: s, isConnector: qBo(e) })}`;
  }
  return "";
}
var wia = "A limit set on the server that serves this skill requires approval",
  bia =
    "Claude Code could not read whether your organization limits this connector, so this skill needs approval";
function kia(e, r) {
  {
    let i = /\((\d+ files?)\)/.exec(e)?.[1];
    return (
      i !== void 0 &&
      e ===
        `${n1r(r.isChanged)}An approval is for this version only (${w1o(r.version)}). This skill (${i}) comes from ${Bzs(r.serverName, !1)}.${r.isChanged ? ` ${y3l}` : ""}`
    );
  }
  return !1;
}
function F6l(e, r) {
  return (
    e === "" ||
    e === wia ||
    e === "Your organization requires approval for this skill" ||
    e === bia ||
    kia(e, r)
  );
}
var _ = f(() =>
  u({
    mcp_server: u({ name: o() })
      .optional()
      .catch(void 0),
    permission_suggestions: I(Ate())
      .optional()
      .catch(void 0),
    mcp_skill: u({ name: o(), version: o(), server_description: o().optional() }),
  }),
);
function jzs(e, { savesOffer: r = !1 } = {}) {
  if (e.tool_kind !== "mcp_skill" && e.mcp_skill === void 0) return;
  let i = typeof e.description === "string" && e.description.startsWith(`${Lrt} `),
    s = _().safeParse(e);
  if (!s.success) return { isChanged: i };
  let { mcp_server: S, mcp_skill: t, permission_suggestions: k } = s.data,
    p = tYe(t.name, t.version);
  return {
    isChanged: i,
    name: t.name,
    serverName: S?.name,
    version: t.version,
    ...(t.server_description !== void 0 && { description: Ya(t.server_description) }),
    ...(r && q7t({ suggestions: k }) === p && { versionRule: p }),
  };
}
export { Ate, nHe, SJn, t1r, qBo, gia, Bzs, n1r, yia, _ia, Sia, o1r, wia, bia, kia, F6l, jzs };
