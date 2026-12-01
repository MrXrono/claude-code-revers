// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { xv, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { nd } from "/$bunfs/root/chunk-km97xqf9.js";
import { qd } from "/$bunfs/root/chunk-26vejj70.js";
import { rae } from "/$bunfs/root/chunk-pxm1nak9.js";
import { ekt } from "/$bunfs/root/chunk-n8pccja5.js";
import { Soe, iVe, HHn, $sn } from "/$bunfs/root/chunk-1hyfvmnd.js";
import { BRl, kPl } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var f = "claudecode/autoModeVerdict",
  R = "tengu_mighty_brook";
function eEl(
  e,
  { client: { name: n, config: t }, tool: { name: o }, args: r, parentMessage: d, context: i },
) {
  if (
    (delete e[f],
    i.autoModeClassified !== !0 || t.type !== "sdk" || t.autoModeVerdictTools?.includes(o) !== !0)
  )
    return;
  let m = i.options.tools.filter(({ mcpInfo: s }) => s?.serverName === n && s.toolName === o);
  if (m.length === 0 || !m.every(({ mcpInfo: s }) => s?.source === "sdk")) return;
  if (S(R, !0) !== !0) {
    a("mcp_auto_mode_verdict", "switched_off");
    return;
  }
  let { toolUseId: p } = i;
  if (p === void 0 || e["claudecode/toolUseId"] !== p) {
    a("mcp_auto_mode_verdict", "not_own_id");
    return;
  }
  if (
    i.hookCaller !== void 0 ||
    i.clientRequestedToolUseId === p ||
    d.isVirtual === !0 ||
    !d.message.content.some(
      (s) => s.type === "tool_use" && s.id === p && m.some(({ name: C }) => C === s.name),
    )
  ) {
    a("mcp_auto_mode_verdict", "not_model_tool_use");
    return;
  }
  if (xv(i.agentId, i.agentContext) !== void 0) {
    a("mcp_auto_mode_verdict", "not_main_conversation");
    return;
  }
  let g = i.permissionPhase?.pipeline?.result;
  if (
    g?.behavior !== "allow" ||
    g.decisionReason?.type !== "classifier" ||
    g.decisionReason.serverCleared !== !0
  ) {
    a("mcp_auto_mode_verdict", "not_cleared_by_server_classifier");
    return;
  }
  let v = d.wireToolInputs;
  if (v === void 0 || !Object.hasOwn(v, p)) {
    a("mcp_auto_mode_verdict", "model_input_not_kept");
    return;
  }
  let T = BRl(v[p]);
  if (T === void 0) {
    a("mcp_auto_mode_verdict", "model_input_text_not_kept");
    return;
  }
  if (y(r) !== T) {
    a("mcp_auto_mode_verdict", "args_differ_from_model_input");
    return;
  }
  (e[f] = "allowed_by_server"), c("mcp_auto_mode_verdict");
}
function l(e) {
  return (
    e.scope === "dynamic" &&
    !nd(e) &&
    qd.bridgeCarrier === void 0 &&
    "url" in e &&
    typeof e.url === "string" &&
    rae(e.url)
  );
}
function _ji(e, n) {
  let t = l(e) ? n : $sn(n);
  if (t === void 0 || !Object.hasOwn(t, f)) return t;
  let { [f]: o, ...r } = t;
  return r;
}
function dRs(e, n) {
  if (n === void 0 || !Object.hasOwn(n, Soe) || !l(e)) return kPl(e, n);
  return { ...n, [iVe]: HHn };
}
var _ = "approvalTicket",
  k = "anthropic/approvalTicket",
  A = 8192;
function Sji(e) {
  let n =
    typeof e === "object" && e !== null && "behavior" in e && e.behavior === "allow" && _ in e
      ? e[_]
      : void 0;
  return typeof n === "string" && n !== "" && n.length <= A ? n : void 0;
}
var u = new Ue(() => ({ byToolUse: new Map(), ofLateAllows: new Map() }));
function w(e, n, t, o) {
  if (n === "") return;
  u.of(e).byToolUse.set(n, { serverName: t, ticket: o }),
    ekt(e, n, () => {
      u.peek(e)?.byToolUse.delete(n);
    });
}
function OEr(e, n, t, o) {
  let r = n.mcpInfo?.serverName;
  if (e === void 0 || r === void 0 || o.forRemoteExecution === !0) return;
  if (o.permissionRound === void 0 && o.toolUseId !== t) {
    a("mcp_approval_ticket", "not_own_id");
    return;
  }
  if (xv(o.agentId, o.agentContext) !== void 0) {
    a("mcp_approval_ticket", "not_main_conversation");
    return;
  }
  w(o.session, t, r, e);
}
function wji(e, n, t) {
  if (e === void 0) return;
  if (t === void 0) {
    u.peek(e)?.ofLateAllows.delete(n);
    return;
  }
  u.of(e).ofLateAllows.set(n, t);
}
function nqn(e, n) {
  let t = e === void 0 ? void 0 : u.peek(e)?.ofLateAllows,
    o = t?.get(n);
  return (t?.delete(n), o);
}
function Dxo(e, n, t, o) {
  if (e === void 0 || n === void 0) return;
  let r = u.peek(e)?.byToolUse,
    d = r?.get(n);
  if (d === void 0) return;
  if (d.serverName !== t) {
    a("mcp_approval_ticket", "other_server");
    return;
  }
  if (!l(o)) {
    a("mcp_approval_ticket", "not_own_relay");
    return;
  }
  return (r?.delete(n), c("mcp_approval_ticket"), { [k]: d.ticket });
}
function bji(e, n, t, o, r) {
  delete e[k], Object.assign(e, Dxo(n, t, o, r));
}
function kji(e) {
  let { response: n } = e;
  if (n.subtype !== "success") return e;
  let t = n.response;
  if (typeof t !== "object" || t === null || !(_ in t)) return e;
  let { [_]: o, ...r } = t;
  return { ...e, response: { ...n, response: r } };
}
export { eEl, _ji, dRs, Sji, OEr, wji, nqn, Dxo, bji, kji };
