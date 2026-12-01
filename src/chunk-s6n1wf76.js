// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wS } from "/$bunfs/root/chunk-dbp7h2th.js";
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E2a, Xss } from "/$bunfs/root/chunk-16659z4r.js";
import { dtt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { EPe } from "/$bunfs/root/chunk-n8pccja5.js";
var YCo = "CLAUDE_CODE_RELAUNCH_PROACTIVITY_BASELINE",
  XCo = "CLAUDE_CODE_RELAUNCH_PROACTIVITY_LEVEL",
  PKn = "CLAUDE_CODE_RELAUNCH_PROACTIVITY_DECIDED",
  JCo = "CLAUDE_CODE_RELAUNCH_PROACTIVITY_EVER_ON";
function twl(e) {
  return e.toolPermissionContext.proactivityBaseline === void 0 ? void 0 : e;
}
function ikr({ toolPermissionContext: e }) {
  let t = e.proactivityBaseline;
  return t === void 0 ? {} : { [YCo]: t.mode };
}
function akr({ proactivityLevel: e, toolPermissionContext: t }) {
  let n = { [XCo]: e };
  if (t.startupModeDecidedByProactivityLevel !== void 0) n[PKn] = "1";
  if (EPe()) n[JCo] = "1";
  return n;
}
function nwl({ toolPermissionContext: e }) {
  return e.startupModeDecidedByProactivityLevel === void 0 ? { [PKn]: "0" } : {};
}
function owl(e) {
  return (
    Xss(e) !== "fresh" ||
    E2a(e).some((t) => t === "--permission-mode" || t.startsWith("--permission-mode="))
  );
}
function rwl(e) {
  let t = s.CLAUDE_CODE_RELAUNCH_PROACTIVITY_BASELINE;
  s.unset("CLAUDE_CODE_RELAUNCH_PROACTIVITY_BASELINE");
  let n = wS(t);
  if (n === "bypassPermissions" && !e) return;
  return n;
}
function swl() {
  let e = s.CLAUDE_CODE_RELAUNCH_PROACTIVITY_LEVEL;
  if ((s.unset("CLAUDE_CODE_RELAUNCH_PROACTIVITY_LEVEL"), dtt(e))) return e;
  s.unset("CLAUDE_CODE_RELAUNCH_PROACTIVITY_DECIDED"),
    s.unset("CLAUDE_CODE_RELAUNCH_PROACTIVITY_EVER_ON");
  return;
}
function iwl() {
  let e = s.CLAUDE_CODE_RELAUNCH_PROACTIVITY_EVER_ON;
  return (s.unset("CLAUDE_CODE_RELAUNCH_PROACTIVITY_EVER_ON"), Le(e));
}
function awl() {
  return (
    dtt(s.CLAUDE_CODE_RELAUNCH_PROACTIVITY_LEVEL) && Le(s.CLAUDE_CODE_RELAUNCH_PROACTIVITY_EVER_ON)
  );
}
function lkr() {
  let e = s.CLAUDE_CODE_RELAUNCH_PROACTIVITY_DECIDED;
  if ((s.unset("CLAUDE_CODE_RELAUNCH_PROACTIVITY_DECIDED"), Le(e))) return !0;
  if (ui(e)) return !1;
  return;
}
export { YCo, XCo, PKn, JCo, twl, ikr, akr, nwl, owl, rwl, swl, iwl, awl, lkr };
