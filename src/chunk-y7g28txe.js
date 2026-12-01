// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
class sAl {
  state = { status: "inactive" };
  fallbackSadEmitted = new Set();
  toolsBaseline = { captured: !1 };
  relayThinkingStripOwed = !1;
  lastDispatchRelayed = !1;
  lastDispatchFallback = void 0;
  openBootVerdict = void 0;
  bootSettled = !1;
  handoffMarkerStep = void 0;
  enableStubsCalled = new Map();
  chromeSwitchedOn = void 0;
  chromeRefusal = void 0;
  forkDirectLines = new Set();
  relayRefusedGzip = !1;
}
var yLd = new Ue(() => new sAl());
function n() {
  return yLd.of(F());
}
function I0() {
  return n().state;
}
function mGi(e) {
  let r = n();
  if (r.state.status !== "inactive") return;
  (r.state = e), (r.relayThinkingStripOwed = !1);
}
function oLe(e, r, o) {
  let i = n();
  if (i.state.status === "reverted") return;
  if (i.state.status === "active") {
    if (
      e === "device_tool_requested" ||
      e === "device_tool_request_repeated" ||
      e === "account_memory_withdrawn" ||
      e === "tool_results_cut" ||
      e === "time_zone_withdrawn"
    )
      J("info", "cli_teleport_relay_ended", { reason: e });
    else if (e !== "direct_served") a("upgrade_teleport_cache", e), s(e);
    if (e !== "direct_served") d(r, e);
    i.relayThinkingStripOwed = !0;
  }
  i.state = { status: "reverted", reason: e, detail: o };
}
function hGi(e, r) {
  let o = n().enableStubsCalled;
  if (!o.has(e)) return (o.set(e, r), "not_repeat");
  return !!r && r === o.get(e) ? "not_repeat" : "repeat";
}
function K2d(e) {
  n().chromeSwitchedOn = e;
}
function KRs() {
  return n().chromeSwitchedOn;
}
function V2d(e) {
  n().chromeRefusal = e;
}
function gGi() {
  return n().chromeRefusal;
}
var l = new WeakMap();
function yGi(e, r) {
  l.set(e, r);
}
function q2d(e) {
  let r = n();
  if (r.relayThinkingStripOwed) return e.mainLoop ? "strip_and_mark" : "strip";
  if (r.state.status !== "active") return "keep";
  return e.fetch !== void 0 && l.has(e.fetch) ? "keep" : "strip";
}
function Y2d(e) {
  return n().state.status === "active" && e !== void 0 && l.get(e) === "main";
}
function X2d(e) {
  return n().state.status === "active" && e !== void 0 && l.has(e);
}
function _Gi(e) {
  n().openBootVerdict = e;
}
function tAr() {
  return n().openBootVerdict !== void 0;
}
function VRs() {
  n().bootSettled = !0;
}
function J2d() {
  return !n().bootSettled || I0().status === "active" || tAr();
}
function nAr() {
  let e = n(),
    r = e.openBootVerdict;
  return ((e.openBootVerdict = void 0), r);
}
function c6t(e) {
  n().handoffMarkerStep = e;
}
function SGi() {
  let e = n(),
    r = e.handoffMarkerStep;
  return ((e.handoffMarkerStep = void 0), r);
}
function uPo() {
  let e = nAr();
  if (e === void 0) return;
  a("upgrade_teleport_cache", e),
    J("warn", "cli_teleport_arm_verdict", { outcome: "refused", error_code: e }),
    t(`prompt-cache relay stays off: boot had no marker (${e}) and no hand-off armed it`);
}
function wGi() {
  n().relayThinkingStripOwed = !0;
}
function bGi() {
  return n().relayThinkingStripOwed;
}
function kGi() {
  return !n().relayRefusedGzip;
}
function vGi() {
  let e = n();
  if (e.relayRefusedGzip) return;
  (e.relayRefusedGzip = !0), J("warn", "cli_teleport_relay_gzip_refused");
}
function EGi(e) {
  let r = n();
  (r.lastDispatchRelayed = e), (r.lastDispatchFallback = void 0);
}
function TGi(e, r) {
  n().lastDispatchFallback = { cause: e, httpStatus: r };
}
function Q2d() {
  return n().lastDispatchFallback;
}
function Z2d() {
  let e = n();
  return e.relayThinkingStripOwed && !e.lastDispatchRelayed;
}
function eKd(e) {
  let r = n();
  if (!r.relayThinkingStripOwed) return;
  (r.relayThinkingStripOwed = !1), J("info", "cli_teleport_relay_thinking_settled", { outcome: e });
}
function AGi(e) {
  let r = n();
  if (r.fallbackSadEmitted.has(e)) return;
  r.fallbackSadEmitted.add(e), a("upgrade_teleport_cache", e), s(e);
}
function CGi(e, r) {
  if (n().state.status !== "active") return;
  s("direct_served", e), d(r, `direct_served_${e}`), oLe("direct_served", r, e);
}
function qRs(e, r) {
  let o = n();
  if (o.state.status !== "active") return;
  let i = e.at(-1);
  if (i !== void 0) o.forkDirectLines.add(i);
  if (r !== void 0) a("upgrade_relay_fork_direct", r);
}
function RGi(e) {
  let r = n().forkDirectLines;
  return r.size > 0 && e.some((o) => r.has(o));
}
function d(e, r) {
  a("upgrade_relay_end", `${e}_${r}`);
}
function s(e, r) {
  J("warn", "cli_teleport_relay_fallback", { reason: e, ...(r !== void 0 && { cause: r }) });
}
function xGi(e) {
  let r = c(e);
  if (r === void 0) return I0().status === "active";
  return (oLe("context_reduced", "main", r), !1);
}
function PGi(e) {
  return I0().status === "active" && c(e) === void 0;
}
function c(e) {
  let r = I0();
  if (r.status !== "active") return;
  let o = r.preAnchorLineUuids;
  if (e.length < o.length)
    return `live view has ${e.length} lines before its tail; the arm snapshot guarded ${o.length}`;
  for (let i = 0; i < o.length; i++)
    if (e[i] !== o[i]) return `pre-anchor line ${i} changed since arm`;
  return;
}
function OGi(e, r) {
  let o = n();
  if (o.state.status !== "active") return !1;
  let i = o.toolsBaseline;
  if (!i.captured) return ((o.toolsBaseline = { captured: !0, model: e, fingerprint: r }), !0);
  if (e !== i.model) return !1;
  if (i.fingerprint === r) return !0;
  return (
    oLe(
      "tools_changed",
      "main",
      i.fingerprint === null
        ? "session gained a toolset after a toolless first relay-attempted dispatch"
        : r === null
          ? "session lost its toolset after a tooled first relay-attempted dispatch"
          : "outgoing toolset diverged from the first relay-attempted dispatch baseline",
    ),
    !1
  );
}
function IGi(e, r) {
  let o = n();
  if (o.state.status !== "active") return "not_comparable";
  let i = o.toolsBaseline;
  if (!i.captured) return "intact";
  if (e !== i.model) return "not_comparable";
  return i.fingerprint === r ? "intact" : "changed";
}
export {
  sAl,
  yLd,
  I0,
  mGi,
  oLe,
  hGi,
  K2d,
  KRs,
  V2d,
  gGi,
  yGi,
  q2d,
  Y2d,
  X2d,
  _Gi,
  tAr,
  VRs,
  J2d,
  nAr,
  c6t,
  SGi,
  uPo,
  wGi,
  bGi,
  kGi,
  vGi,
  EGi,
  TGi,
  Q2d,
  Z2d,
  eKd,
  AGi,
  CGi,
  qRs,
  RGi,
  xGi,
  PGi,
  OGi,
  IGi,
};
