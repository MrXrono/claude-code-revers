// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { ues } from "/$bunfs/root/chunk-abt44fpx.js";
import { iC } from "/$bunfs/root/chunk-h56r03bj.js";
function o() {
  return "";
}
function r() {
  return ues() && s.CLAUDE_CODE_ENTRYPOINT !== "local-agent";
}
function i1o(e) {
  return iC(e) && r() ? o() : null;
}
function h2s(e) {
  let t = o();
  return t !== "" && e.some((n) => n.includes(t));
}
function g2s(e) {
  return !1;
}
function F1r() {
  return;
}
export { i1o, h2s, g2s, F1r };
