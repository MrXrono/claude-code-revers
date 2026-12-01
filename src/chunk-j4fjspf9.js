// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { F, ye, gX, fC, We, bF, vO } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { VFn, vM, ls, Ph, _I, vS } from "/$bunfs/root/chunk-16659z4r.js";
import { $ye } from "/$bunfs/root/chunk-we8hdwty.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var o = new Ue(() => ({ stands: !1 }));
function n() {
  return o.peek(F())?.stands === !0;
}
function Cx() {
  if (s.CLAUDE_CODE_DISABLE_MCP_TASKS) return !1;
  return S("tengu_glowing_lark", ls() === VFn && !s.CLAUDE_CODE_REMOTE && !We());
}
function Yzr() {
  return Cx() && S("tengu_mcp_task_worker_wake", !1);
}
function OGo() {
  return Cx() && !vO() && S("tengu_fuzzy_teapot", !1);
}
var Gpa = 120000;
function IQl() {
  {
    let t = S("tengu_nested_acorn", 0);
    return typeof t === "number" && Number.isFinite(t) && t > 0 ? Math.min(t, Gpa) : 0;
  }
  return 0;
}
function cRn() {
  let t = s.CLAUDE_CODE_ENVIRONMENT_KIND;
  return s.CLAUDE_CODE_REMOTE === !0 && (t === void 0 || t === "anthropic_cloud") && !We() && !Ph();
}
function IGo() {
  return Cx() && (We() ? S("tengu_fluffy_wren", !1) && n() : S("tengu_zippy_piglet", !1) && cRn());
}
function MQl() {
  return Cx() && S("tengu_distant_bell", !1) && n();
}
function DQl() {
  return Cx() && S("tengu_elegant_whale", !1) && n();
}
function WZn() {
  return IGo() && S("tengu_mossy_ferry", !1);
}
function GZn() {
  return WZn() && !We() && $ye("allow_mcp_task_worker_wake");
}
function zZn() {
  return (
    WZn() && !vO() && !vM() && bF()?.endsWith("_trigger") !== !0 && S("tengu_quirky_goblet", !1)
  );
}
function MGo() {
  return s.CLAUDE_CODE_DISABLE_MCP_TASK_BACKGROUND;
}
function zpa() {
  return (
    _I() &&
    ls() !== "claude-desktop-3p" &&
    !s.CLAUDE_CODE_REMOTE &&
    !vS() &&
    !fC() &&
    S("tengu_clever_hippo", !1)
  );
}
function Xzr(t = !1) {
  return (
    Cx() &&
    !MGo() &&
    s.CLAUDE_CODE_MCP_AUTO_BACKGROUND_MS !== 0 &&
    (!ye() || s.CLAUDE_AUTO_BACKGROUND_TASKS === !0 || t) &&
    !gX()
  );
}
export { Cx, Yzr, OGo, Gpa, IQl, cRn, IGo, MQl, DQl, WZn, GZn, zZn, MGo, zpa, Xzr };
