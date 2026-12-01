// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lxe } from "/$bunfs/root/chunk-7s1xw8vh.js";
import { bm, zD, pMe, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { nh } from "/$bunfs/root/chunk-16659z4r.js";
import { qg, ro } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { zso, T8r, Qkt, GIn } from "/$bunfs/root/chunk-51v8sggp.js";
import { GG, eat } from "/$bunfs/root/chunk-w7t30t52.js";
import { vbe, VJn, Q7t } from "/$bunfs/root/chunk-06q0e9fn.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
var L2s = lxe.revision;
var Yaa = lxe.settledSince;
var M3l = lxe.invalidatePromptAttachments;
var jNd = lxe.pendingOf;
var WNd = lxe.resolve;
var D3l = lxe.settle;
function p(e, r, o, n) {
  return (
    ro(o, n) &&
    (e.isDestructive?.(r) ?? !1) &&
    (s.CLAUDE_CODE_USER_DELEGATED_SESSION_DIRECT_API ||
      S("tengu_cowork_auto_mode_include_allowed_write_mcp", We()))
  );
}
function L3l() {
  return S("tengu_cowork_auto_mode_include_allowed_write_mcp", !1);
}
function c(e, r, o, n) {
  return e.mcpInfo !== void 0 && s.CLAUDE_CODE_REMOTE && p(e, r, o, n.servedCall === !0);
}
function sAn(e, r) {
  return GG(r).some((o) => o.source === "mcpServerPolicy" && eat(e, o));
}
function H3l(e, r, o, n, t) {
  let { source: i } = e;
  return (i === "cliArg" || i === "command" || i === "session" || i === "mcpMount") &&
    Jaa(r, o, n, t)
    ? i
    : void 0;
}
function Jaa(e, r, o, n) {
  return c(e, r, o, n) && sAn(e, n);
}
function u(e, r, o, n, t, i) {
  return (
    (e.source === "cliArg" || e.source === "session" || e.source === "mcpMount") &&
    c(r, o, n, t) &&
    (Boolean(s.CLAUDE_CODE_USER_DELEGATED_SESSION_DIRECT_API) || (nh() && i() === "arbiter")) &&
    sAn(r, t)
  );
}
function _Ht(e, r, o, n, t, i, l) {
  if (e === null) return;
  if (e.source === "mcpServerPolicy" && p(r, o, n, !1)) return "serverPolicy";
  if (r.mcpInfo === void 0) return;
  let m = l?.permissionContext ?? Y(t);
  if (l !== void 0) (l.permissionContext = m), (l.classifiesMcpCalls ??= Io(VJn));
  if (vbe(r, m, l?.classifiesMcpCalls)) return "remoteSession";
  if (Q7t(r, m) && i() === "arbiter") return "workspaceShell";
  return u(e, r, o, n, m, i) ? "shadowedServerPolicy" : void 0;
}
function H2s(e, r) {
  let o = e.findLast((t, i) => i < r && f(t)),
    n =
      o?.type === "assistant"
        ? e.findIndex((t) => t.type === "assistant" && t.message.id === o.message.id)
        : -1;
  return e.slice(n + 1, r).filter((t) => t.type !== "assistant");
}
function f(e) {
  return e.type === "assistant" && !bm(e) && !zD(e) && !qg(e) && e.message.content.some(pMe);
}
function Xaa(e, r) {
  return H2s(e, r).flatMap((o) => {
    if (o.type === "user" && o.isCompactSummary === !0) return o[T8r] ?? [];
    return Qkt(o) &&
      (o.type !== "user" ||
        ((o.turnOrigin !== void 0 || o.promptSource !== void 0 || o.handedOff === !0) &&
          o.queueTranscriptOnly !== !0 &&
          o.carriesOnTurnOf === void 0 &&
          !GIn(o.origin)))
      ? [o]
      : [];
  });
}
function v1o(e, [r]) {
  if (r === void 0) return [];
  let o = e.lastIndexOf(r);
  return o >= 0
    ? Xaa(e, o)
    : e.flatMap((n) => {
        let t = n.type === "user" ? n[zso]?.turnStart : void 0;
        return t?.sessionUsersOpeners?.[0] === r ? (t.unansweredPrompts ?? []) : [];
      });
}
export { L2s, Yaa, M3l, jNd, WNd, D3l, H2s, Xaa, v1o, L3l, sAn, H3l, Jaa, _Ht };
