// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Lg } from "/$bunfs/root/chunk-16659z4r.js";
var MG = 1500,
  TGo = 3000;
function VHe() {
  return s.CLAUDE_CODE_REMOTE && ye();
}
function NZn() {
  return VHe() && Lg();
}
function WJl({ eventLoggingEnabled: e, growthBookEnabled: n, cacheEmpty: o, relaunches: i }) {
  let t = e && o ? MG : 0,
    r = n && i ? (s.CLAUDE_CODE_FLAG_FETCH_WAIT_MS ?? TGo) : 0,
    a = Math.max(t, r);
  return a > 0 ? a : void 0;
}
function GJl({
  site: e,
  nonInteractive: n,
  budgetMs: o,
  settingsEnvPending: i,
  cacheEmpty: t,
  warmCacheKick: r,
}) {
  if (!n || o === void 0) return "not_eligible";
  if (!t && !r) return "not_asked_warm";
  if (i) return t ? "settings_pending_empty" : "settings_pending_warm";
  if (e === "init") return t ? "started_in_init_empty" : "started_in_init_warm";
  return t ? "started_after_init_empty" : "started_after_init_warm";
}
function zJl(e) {
  switch (e) {
    case "started_in_init_empty":
    case "started_in_init_warm":
    case "started_after_init_empty":
    case "started_after_init_warm":
      return !0;
    case "not_asked_warm":
    case "settings_pending_empty":
    case "settings_pending_warm":
    case "launch_excluded":
    case "not_eligible":
      return !1;
  }
}
function KJl({
  nonInteractive: e,
  budgetMs: n,
  settingsEnvPending: o,
  cacheEmpty: i,
  relaunches: t,
  autoModeKillSwitchOnDisk: r,
  warmWakeEarlyFetch: a,
}) {
  if (n === void 0) return;
  if (e && !o && (i || (t && (r || !a)))) return "gb-before-mode";
  return t ? "gb-before-context" : "gb-before-tools";
}
async function lce({ initialize: e, budgetMs: n }) {
  let o = performance.now(),
    i = await ue(
      e().then(
        () => !0,
        () => !0,
      ),
      n,
    );
  return { waitMs: performance.now() - o, timedOut: i === void 0 };
}
export { MG, TGo, VHe, NZn, WJl, GJl, zJl, KJl, lce };
