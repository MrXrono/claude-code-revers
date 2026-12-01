// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Tde } from "/$bunfs/root/chunk-b5wnjpke.js";
import { Ou } from "/$bunfs/root/chunk-8qtefhks.js";
import { cG } from "/$bunfs/root/chunk-bxk7kpbd.js";
function XFi() {
  return s.terminal === "Apple_Terminal";
}
function u4t() {
  return s.terminal === "Apple_Terminal";
}
function met() {
  return cG();
}
function $Sl(e) {
  return e === "iTerm.app" || e === "Apple_Terminal";
}
function USl() {
  return s.terminal === "WezTerm";
}
function f4t() {
  return s.terminal === "tmux";
}
function yTs() {
  return n();
}
function _Ts() {
  return r();
}
function BSl() {
  return r();
}
function r() {
  return n() && (s.CLAUDE_BG_BACKEND === "daemon" || Ou().versionReply === void 0);
}
function n() {
  let e = Tde();
  return !!s.STY || e === "screen" || (e === null && !!s.TERM?.startsWith("screen"));
}
function jSl() {
  return E() === "windows" || !!s.WT_SESSION;
}
export { XFi, u4t, met, $Sl, USl, f4t, yTs, _Ts, BSl, jSl };
