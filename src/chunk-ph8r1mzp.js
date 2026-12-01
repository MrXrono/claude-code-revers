// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye, om, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { In, S, uh, tW } from "/$bunfs/root/chunk-jcvt2azr.js";
import { _I } from "/$bunfs/root/chunk-16659z4r.js";
import { l4, sE } from "/$bunfs/root/chunk-emxvxqz4.js";
import { uQ } from "/$bunfs/root/chunk-wpzkgvee.js";
var t = "tengu_ancient_backus";
var a = "tengu_curious_ullman";
function hLi() {
  return S(a, !0) !== !1;
}
var u = "tengu_dapper_treehouse";
function gLi() {
  let { value: e, source: n } = In(u, !1);
  return e === !0 && n !== "disabled" && uh(n);
}
function Zml() {
  return S("tengu_keen_garden", !0) !== !1;
}
function yLi() {
  return S(t, !1) === !0;
}
function YZe() {
  return o() && r() === void 0;
}
function o() {
  let { value: e, source: n } = In(t, !1);
  return e === !0 || (n === "disabled" && (tW() || i()));
}
function r() {
  if (s.CLAUDE_CODE_DISABLE_SHIP) return "CLAUDE_CODE_DISABLE_SHIP";
  return i() && s.CLAUDE_CODE_DISABLE_DESKTOP_SHIP ? "CLAUDE_CODE_DISABLE_DESKTOP_SHIP" : void 0;
}
function i() {
  return s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST && s.CLAUDE_CODE_ENTRYPOINT === "claude-desktop-3p";
}
function K_r() {
  return !ye() || _I();
}
var _Li = new Set(["ship", l4, sE, "ship:steward"]);
function ehl(e) {
  if (
    !_Li.has(e) ||
    s.CLAUDE_CODE_REMOTE ||
    s.CLAUDE_CODE_ENTRYPOINT === "local-agent" ||
    We() ||
    uQ() ||
    om() ||
    !o()
  )
    return;
  let n = r();
  if (n !== void 0)
    return `Nothing started. Claude Code's built-in /${e} is turned off while ${n} is set.`;
  return K_r()
    ? void 0
    : `Nothing started. Claude Code's built-in /${e} doesn't start in this kind of session. Run claude in a terminal, and type it there.`;
}
export { hLi, gLi, Zml, yLi, YZe, K_r, _Li, ehl };
