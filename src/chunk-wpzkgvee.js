// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Hv, wkd, g$e } from "/$bunfs/root/chunk-we8hdwty.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { r8r } from "/$bunfs/root/chunk-1scpg21h.js";
function uQ(i) {
  return s.CLAUDE_CODE_DISABLE_BUNDLED_SKILLS || (i ?? xt()).disableBundledSkills === !0;
}
var BYs = "allow_bundled_skills";
function jFt() {
  return !Hv(BYs);
}
function t() {
  return wkd() ?? r8r;
}
function xce(i) {
  return jFt() && !t().includes(i);
}
function Cke(i, e) {
  return uQ(e) || xce(i);
}
function Erd() {
  return g$e(BYs, "Bundled skills", "are");
}
function r4r() {
  let i = jFt();
  return `${uQ()}:${i}:${i ? t().join(",") : ""}`;
}
function s4r(i, e) {
  return i.type === "prompt" && i.source === "builtin" && Cke(i.name, e);
}
export { uQ, BYs, jFt, xce, Cke, Erd, r4r, s4r };
