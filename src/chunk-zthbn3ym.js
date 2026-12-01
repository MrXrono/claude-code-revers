// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { nHe } from "/$bunfs/root/chunk-hsn2pzgc.js";
import { gz, eI, Mf, z$ } from "/$bunfs/root/chunk-dkyakv15.js";
import { _L, Ura, Bra, jra, Wra } from "/$bunfs/root/chunk-c0f92sje.js";
import { nT } from "/$bunfs/root/chunk-h783r0rr.js";
import { Md } from "/$bunfs/root/chunk-9tghngef.js";
import { createHash as _ } from "crypto";
var x = 32;
function khe(e, r) {
  return _("sha256")
    .update(e)
    .update("\x00")
    .update(y(g(r)))
    .digest("hex");
}
function g(e, r = 0) {
  if (r > x) return e;
  if (Array.isArray(e)) return e.map((n) => g(n, r + 1));
  if (typeof e === "object" && e !== null)
    return Object.fromEntries(
      Object.entries(e)
        .sort(([n], [s]) => (n < s ? -1 : n > s ? 1 : 0))
        .map(([n, s]) => [n, g(s, r + 1)]),
    );
  return e;
}
function RXn(e, r, n = {}) {
  let s =
      n.tool_kind === "mcp_skill" || n.mcp_skill !== void 0
        ? {
            name: `${e}#mcp_skill`,
            wire: {
              input: r,
              mcp_server: n.mcp_server,
              mcp_skill: n.mcp_skill,
              description: n.description,
              permission_suggestions: n.permission_suggestions,
            },
          }
        : void 0,
    o = te(y(s?.wire ?? r));
  return khe(s?.name ?? e, o);
}
function b() {
  return `perm-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
function LUr(e) {
  let r = e.teamName || Mf(),
    n = e.workerId || gz(),
    s = e.workerName || eI(),
    o = e.workerColor || z$();
  if (!r) throw Error("Team name is required for permission requests");
  if (!n) throw Error("Worker ID is required for permission requests");
  if (!s) throw Error("Worker name is required for permission requests");
  return {
    id: b(),
    workerId: n,
    workerName: s,
    workerColor: o,
    teamName: r,
    toolName: e.toolName,
    toolUseId: e.toolUseId,
    description: e.askMetadata?.mcpSkill?.summary ?? e.description,
    input: e.input,
    permissionSuggestions: e.permissionSuggestions || [],
    ...{ mcpSkillFields: nHe(e.askMetadata) },
  };
}
function P(e) {
  if (!(e || Mf())) return !1;
  let n = gz();
  return !n || n === "team-lead";
}
function sSt() {
  let e = Mf(),
    r = gz();
  return !!e && !!r && !P();
}
async function S(e, r) {
  let n = e || Mf();
  if (!n) return null;
  if (!(await nT(n, r))) return (t(`[PermissionSync] Team file not found for team: ${n}`), null);
  return Md;
}
async function u(e, r, n, s, o) {
  if ((await _L(e, r, n, o)) === void 0)
    return (t(`[PermissionSync] FAILED to deliver ${s}`, { level: "error" }), !1);
  return (t(`[PermissionSync] Sent ${s}`), !0);
}
async function HUr(e, r) {
  let n = await S(e.teamName, r);
  if (!n) return (t("[PermissionSync] Cannot send permission request: leader name not found"), !1);
  try {
    let s = Ura({
      request_id: e.id,
      agent_id: e.workerName,
      tool_name: e.toolName,
      tool_use_id: e.toolUseId,
      description: e.description,
      input: e.input,
      permission_suggestions: e.permissionSuggestions,
      ...{ mcp_skill_fields: e.mcpSkillFields },
    });
    return await u(
      n,
      { from: e.workerName, text: y(s), timestamp: new Date().toISOString(), color: e.workerColor },
      e.teamName,
      `permission request ${y(e.id)} to leader ${y(n)} via mailbox`,
      r,
    );
  } catch (s) {
    return (t(`[PermissionSync] Failed to send permission request via mailbox: ${s}`), i(s), !1);
  }
}
async function fra(e, r, n, s, o, d) {
  let p = s || Mf();
  if (!p) return (t("[PermissionSync] Cannot send permission response: team name not found"), !1);
  try {
    let a = Bra({
      request_id: n,
      subtype: r.decision === "approved" ? "success" : "error",
      error: r.feedback,
      updated_input: r.updatedInput,
      permission_updates: r.permissionUpdates,
      tool_use_id: d,
      approved_request: r.approvedRequest,
    });
    return await u(
      e,
      { from: Md, text: y(a), timestamp: new Date().toISOString() },
      p,
      `permission response for ${y(n)} to worker ${y(e)} via mailbox`,
      o,
    );
  } catch (a) {
    return (t(`[PermissionSync] Failed to send permission response via mailbox: ${a}`), i(a), !1);
  }
}
function Aql() {
  return `sandbox-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
async function Cql(e, r, n, s) {
  let o = n || Mf();
  if (!o)
    return (
      t("[PermissionSync] Cannot send sandbox permission request: team name not found"),
      m("swarm_sandbox_permission_request", "no_team_name"),
      !1
    );
  let d = await S(o, s);
  if (!d)
    return (
      t("[PermissionSync] Cannot send sandbox permission request: leader name not found"),
      m("swarm_sandbox_permission_request", "no_leader"),
      !1
    );
  let p = gz(),
    a = eI(),
    k = z$();
  if (!p || !a)
    return (
      t("[PermissionSync] Cannot send sandbox permission request: worker ID or name not found"),
      m("swarm_sandbox_permission_request", "no_worker_identity"),
      !1
    );
  try {
    let l = jra({ requestId: r, workerId: p, workerName: a, workerColor: k, host: e }),
      w = await u(
        d,
        { from: a, text: y(l), timestamp: new Date().toISOString(), color: k },
        o,
        `sandbox permission request ${y(r)} for host ${y(e)} to leader ${y(d)} via mailbox`,
        s,
      );
    if (w) c("swarm_sandbox_permission_request");
    else m("swarm_sandbox_permission_request", "mailbox_write_failed");
    return w;
  } catch (l) {
    return (
      t(`[PermissionSync] Failed to send sandbox permission request via mailbox: ${l}`),
      i(l),
      m("swarm_sandbox_permission_request", "mailbox_write_failed"),
      !1
    );
  }
}
async function $Gs(e, r, n, s, o, d) {
  let p = o || Mf();
  if (!p)
    return (t("[PermissionSync] Cannot send sandbox permission response: team name not found"), !1);
  try {
    let a = Wra({ requestId: r, host: n, allow: s });
    return await u(
      e,
      { from: Md, text: y(a), timestamp: new Date().toISOString() },
      p,
      `sandbox permission response for ${y(r)} (host: ${y(n)}, allow: ${y(s)}) to worker ${y(e)} via mailbox`,
      d,
    );
  } catch (a) {
    return (
      t(`[PermissionSync] Failed to send sandbox permission response via mailbox: ${a}`), i(a), !1
    );
  }
}
export { khe, RXn, LUr, sSt, HUr, fra, Aql, Cql, $Gs };
