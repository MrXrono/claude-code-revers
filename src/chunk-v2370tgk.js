// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { _o, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { MW } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { Kl } from "/$bunfs/root/chunk-br9k2f97.js";
import { og } from "/$bunfs/root/chunk-4cbfq75c.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var wEa = ["unrestricted", "small", "medium", "large"],
  a = "medium",
  u = "small";
function _4o(e) {
  return wEa.find((o) => o === e);
}
var n = { small: 5, medium: 10, large: 50 };
function c(e) {
  let o = e === "small" || e === "medium" || e === "large" ? n[e] : void 0;
  return o === void 0 ? e : `${e} (aim for <${o} agents)`;
}
function Rdd(e, o) {
  return o && e !== "unrestricted" ? `${e} (default)` : c(e);
}
function xdd(e) {
  return e === "small" || e === "medium" || e === "large" ? n[e] : void 0;
}
function f(e) {
  if (!(e in n)) return e;
  return `${e} \u2014 keep workflows under ${n[e]} agents`;
}
function d() {
  return "This is a guideline, not a hard limit \u2014 follow it unless the user's prompt calls for a different scale.";
}
function Pdd(e, o) {
  let t = o
      ? "This session has the default workflow size guideline:"
      : "A workflow size guideline is configured for this session:",
    r = o ? ' The user can raise or remove it with "Dynamic workflow size" in /config.' : "";
  return `${t} ${f(e)}. ${d()}${r}`;
}
function Odd(e) {
  if (e === "unrestricted")
    return "Workflow size is now unrestricted \u2014 no size guideline applies.";
  return `The workflow size guideline for this session changed: ${f(e)}. ${d()}`;
}
function X5r() {
  return T7s() || MW()?.settings.disableWorkflows === !0;
}
function T7s() {
  return s.CLAUDE_CODE_DISABLE_WORKFLOWS;
}
class w {
  cached = void 0;
  resolve() {
    if (this.cached !== void 0) return this.cached;
    return ((this.cached = m()), this.cached);
  }
}
var p = new W(() => new w());
function Xy() {
  return bEa() === void 0;
}
function bEa() {
  if (!og()) return "unsupported_runtime";
  let e = X5r(),
    o =
      e && !s.CLAUDE_CODE_DISABLE_WORKFLOWS && Kl("disableWorkflows", !1).source === "userSettings";
  if (e && !o) return "managed_settings";
  if (!J5r()) return "org_policy";
  let { available: t, defaultOn: r } = i();
  if (!t) return "unavailable";
  if (!(MW()?.settings.enableWorkflows ?? r)) {
    let l = Kl("enableWorkflows", r).source;
    return l === "userSettings" || l === "default" ? "user_setting" : "managed_settings";
  }
  return o ? "user_setting" : void 0;
}
function kEa() {
  return i().defaultOn;
}
function FPe() {
  return _o() === "pro" ? u : a;
}
function Idd() {
  return J5r() && !s.CLAUDE_CODE_DISABLE_WORKFLOWS && i().available;
}
function S4o() {
  return MW()?.settings.workflowKeywordTriggerEnabled ?? !0;
}
function J5r() {
  return Pn("allow_workflows");
}
function Mdd() {
  if (!og() || X5r() || !J5r()) return !0;
  if (MW()?.settings.enableWorkflows === !1) return !0;
  return s.CLAUDE_CODE_WORKFLOWS === !1 || !S("tengu_workflows_enabled", !0);
}
function i() {
  return p.of(F().host).resolve();
}
function m() {
  if (!og()) return { available: !1, defaultOn: !1 };
  if (s.CLAUDE_CODE_WORKFLOWS === !0) {
    let o = S("tengu_workflows_enabled", !0);
    return { available: o, defaultOn: o };
  }
  if (s.CLAUDE_CODE_WORKFLOWS === !1) return { available: !1, defaultOn: !1 };
  if (!S("tengu_workflows_enabled", !0)) return { available: !1, defaultOn: !1 };
  return { available: !0, defaultOn: _o() !== "pro" };
}
function vEa() {
  return S("tengu_jade_compass", !0);
}
export { wEa, _4o, Rdd, xdd, Pdd, Odd, X5r, T7s, Xy, bEa, kEa, FPe, Idd, S4o, J5r, Mdd, vEa };
