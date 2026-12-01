// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Af } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ou } from "/$bunfs/root/chunk-8qtefhks.js";
function zSl(t) {
  Ou().xtversionName = t;
}
function p4t() {
  return Ou().xtversionName;
}
function cG() {
  if (Af()?.isVscodeTerm) return !0;
  if (s.TERM_PROGRAM === "vscode") return !0;
  return Ou().xtversionName?.startsWith("xterm.js") ?? !1;
}
function wTs() {
  let t = Ou().xtversionName?.toLowerCase();
  return t !== void 0 && (t.startsWith("iterm2") || t.startsWith("tmux "));
}
function Hhn() {
  if (Af()?.isGhosttyXtv) return !0;
  return Ou().xtversionName?.toLowerCase().startsWith("ghostty") ?? !1;
}
export { zSl, p4t, cG, wTs, Hhn };
