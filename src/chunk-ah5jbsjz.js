// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { s, Nr } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ns } from "/$bunfs/root/chunk-09sg9z2y.js";
import { MW } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { ys, S } from "/$bunfs/root/chunk-jcvt2azr.js";
function o9n() {
  return r() !== null;
}
function r() {
  if (s.CLAUDE_CODE_DISABLE_AGENT_VIEW) return "is disabled by CLAUDE_CODE_DISABLE_AGENT_VIEW";
  if (MW()?.settings.disableAgentView === !0)
    return "is disabled by the 'disableAgentView' setting";
  return null;
}
function NP() {
  return !o9n();
}
var i = "tengu_fleetview_simple";
function QXi() {
  return s.CLAUDE_CODE_FLEETVIEW_SIMPLE || S(i, !1);
}
async function r9n(e = {}) {
  if (MW() === null) {
    let { getSettingsWithErrors: t } = await import("/$bunfs/root/chunk-b59t7w4s.js");
    t();
  }
  if (e.kickGrowthBook !== !1) ys().catch(() => {});
}
function zYt() {
  return Nr.CLAUDE_CODE_FLEET_PAST_SESSIONS === !0 || S("tengu_fleet_past_sessions", !1);
}
function vLt() {
  return NP();
}
function uRe() {
  return !1;
}
function ELt() {
  return S("tengu_amber_anchor", !1);
}
function ZXi() {
  return S("tengu_copper_lantern", !1);
}
function mBs() {
  let e = process.env.CLAUDE_CODE_DAEMON_COLD_START;
  if (e === "transient" || e === "ask") return e;
  let t = MW()?.settings.daemonColdStart;
  if (t !== void 0) return t;
  return "transient";
}
function YE() {
  return ELt() ? "daemon" : "background service";
}
function G5e() {
  return Ns(YE());
}
function dkn(e) {
  return vLt() ? ` \u2014 run 'claude daemon ${e}'` : "";
}
function fNo() {
  let e = `${YE()} did not respond \u2014 it may be stalled`;
  if (!vLt()) return e;
  return ELt() ? `${e}${dkn("restart")}` : `${e}${dkn("stop --any")} (ends background sessions)`;
}
function KYt(e, t) {
  let o = t ?? r() ?? "is not available in this environment";
  process.stderr.write(`'${e}' ${o}.
`),
    process.exit(1);
}
var A0r = "CLAUDE_CODE_AGENT_VIEW_RELAUNCH";
function hBs() {
  return !1;
}
function eJi() {
  return !!s.CLAUDE_AGENTS_SELECT;
}
function tJi() {
  let e = Le(process.env[A0r]);
  return (delete process.env[A0r], e);
}
export {
  o9n,
  NP,
  QXi,
  r9n,
  zYt,
  vLt,
  uRe,
  ELt,
  ZXi,
  mBs,
  YE,
  G5e,
  dkn,
  fNo,
  KYt,
  A0r,
  hBs,
  eJi,
  tJi,
};
