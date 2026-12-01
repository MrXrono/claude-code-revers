// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ew } from "/$bunfs/root/chunk-t20x3018.js";
import { If } from "/$bunfs/root/chunk-4he3ta8c.js";
import { J4 } from "/$bunfs/root/chunk-dkyakv15.js";
function gg() {
  return If().backgroundTasksDisabled || gFe();
}
function gFe() {
  return s.CLAUDE_CODE_DISABLE_BACKGROUND_TASKS || Zn();
}
function j9e() {
  let e = If();
  return (e.backgroundShellsKeptElsewhere && e.backgroundWaitAfterReplyMinutes === 0) || Ew();
}
function fUt() {
  return Ew() && !$Q() && !J4();
}
function qge() {
  let e = If();
  return (e.backgroundTasksDisabled && !e.backgroundShellsKeptElsewhere) || gFe();
}
function LJs(e) {
  return If().mcpServerMovedForMessages === e && !gFe();
}
function $Q() {
  let e = If();
  return (
    (e.backgroundTasksDisabled && e.backgroundLaunchRule === void 0) ||
    e.backgroundAgentLaunchDisabled ||
    s.CLAUDE_CODE_DISABLE_BACKGROUND_TASKS ||
    Zn()
  );
}
function Yge() {
  return gg() || If().backgroundAgentLaunchDisabled;
}
function Gkt() {
  let e = If();
  if (!e.foregroundAgentMovesAdmitted) return Yge();
  return e.backgroundAgentLaunchDisabled || s.CLAUDE_CODE_DISABLE_BACKGROUND_TASKS || Zn();
}
function vfd() {
  let e = If();
  return e.backgroundLaunchRule !== void 0 && !e.backgroundLaunchByDefault && !$Q();
}
function o5o() {
  return If().backgroundLaunchByDefault && !$Q();
}
export { gg, gFe, j9e, fUt, qge, LJs, $Q, Yge, Gkt, vfd, o5o };
