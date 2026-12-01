// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ypi } from "/$bunfs/root/chunk-j1694q4f.js";
import { Eo, Kie } from "/$bunfs/root/chunk-f5webssj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { ntr, rPd } from "/$bunfs/root/chunk-16659z4r.js";
function w9e() {
  return s.CLAUDE_CODE_REMOTE_TOOLS_FORWARD === !0 || ntr();
}
function Of() {
  return ntr() || ypi() !== !1;
}
function rTa() {
  return rPd() || ypi() === "run";
}
function Ken() {
  return Kie()?.desktopAppTakenAway === !0;
}
function sTa(e = !0) {
  if (e !== Ken()) Eo().desktopAppTakenAway = e || void 0;
}
function pcd() {
  return Kie()?.desktopAppInReach === !0;
}
function M3r() {
  Eo().desktopAppInReach = !0;
}
function zze() {
  return w9e() && !Of();
}
function $j() {
  return w9e() && !Of() && !YOn();
}
function YOn() {
  return Kie()?.takesMachinesMcpToolsAlone === !0;
}
function F3() {
  return $j();
}
export { w9e, Of, rTa, Ken, sTa, pcd, M3r, zze, $j, YOn, F3 };
