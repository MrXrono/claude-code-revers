// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $e } from "/$bunfs/root/chunk-xjthbgqx.js";
import { nt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { We } from "/$bunfs/root/chunk-j1694q4f.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { kS } from "/$bunfs/root/chunk-16659z4r.js";
import { Na, Av, G9e } from "/$bunfs/root/chunk-51v8sggp.js";
import { xgt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var uOt = new Ue(() => ({
  descriptions: new Map(),
  agentsCutByRestart: new Set(),
  stopped: new Set(),
  replanWake: () => {},
}));
function $Hi(n, t, r) {
  let o = uOt.of(n);
  for (let e of t)
    if (!r.has(e.task_id) && e.ambient !== !0 && e.observer_owned !== !0)
      o.descriptions.set(e.task_id, nt(e.description) || "(no description)");
  return o;
}
var $pe = new Ue(() => ({ typedSinceStop: new Set(), closed: new Set() }));
var c = "tengu_gleaming_spindle",
  ryl =
    "The user pressed Stop, which ended every background agent, you among them. You have now been resumed, so a line above that tells you to stop and wait no longer holds. A tool call that was running then may have run in part or in full, so check before you repeat it. Background commands and agents that you started may have ended, and their reports may be lost.";
function UHi(n, t) {
  switch (t) {
    case "not_main":
      return `Agent ${n} ended when the user pressed Stop, and was not resumed. Only Claude's own message from the main conversation can resume it. Its work stays undone unless the sender does it or the main conversation resumes the agent.`;
    case "not_live":
      return `Agent ${n} was not resumed: this turn was stopped, or a newer message from the user is waiting. It can be resumed in the turn that answers that message.`;
    case "not_typed":
      return `Agent ${n} ended when the user pressed Stop, and was not resumed. It can be resumed only in answer to a message that the user types in the Claude app (web, desktop or mobile) after the Stop. This turn answers no such message, so its work stays stopped until the user asks for it there.`;
    case "check_failed":
      return `Agent ${n} ended when the user pressed Stop, and was not resumed: the check of whether this turn may resume it failed. Its work stays stopped until the user asks for it.`;
  }
}
var f = "tengu_tender_feather";
function m() {
  return !kS() && s.CLAUDE_CODE_REMOTE !== !0 && s.CLAUDE_CODE_ENVIRONMENT_KIND === void 0;
}
function Ivs() {
  return !We() && S(m() ? f : c, !1);
}
function Nqt() {
  return m() && Ivs();
}
function syl(n) {
  let t = n.filter((r) => r?.stoppedByUser);
  return t.length > 0 && t.every((r) => r?.sweptByStop === !0) && Ivs();
}
function iyl(n, t, r, o) {
  let { typedSinceStop: e } = $pe.of(n);
  if ([t, ...o].some(({ uuid: a, origin: p }) => a === void 0 && Na(p))) e.clear();
  else if (r && t.uuid !== void 0) e.add(t.uuid);
}
function BHi(n, t, r) {
  if (r === void 0 || t?.kind !== "coordinator" || t.plugin !== void 0) return "not_main";
  try {
    let o = r();
    if (o === void 0) return "not_live";
    if (Nqt()) return;
    let e = G9e(o),
      a = [];
    if (e?.type === "user") {
      if (e.promptRewritten !== !0) a = [e.uuid, ...(e.mergedSendUuids ?? [])];
    } else if (e?.type === "attachment" && e.attachment.type === "queued_command") {
      let { promptRewritten: d, source_uuid: u } = e.attachment;
      if (d !== !0 && u !== void 0) a = [u];
    } else if (Av(o)) {
      let d = o.findLast((u) => u.type === "user" && u.isCompactSummary === !0);
      a = d === void 0 ? [] : xgt(d);
    }
    let { typedSinceStop: p } = $pe.of(n);
    return a.length > 0 && a.every((d) => p.has(d)) ? void 0 : "not_typed";
  } catch (o) {
    if (!$e(o)) i(o);
    return "check_failed";
  }
}
export { uOt, $Hi, $pe, ryl, UHi, Ivs, Nqt, syl, iyl, BHi };
