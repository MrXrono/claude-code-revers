// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Qq } from "/$bunfs/root/chunk-0s40zhwk.js";
import { Mr } from "/$bunfs/root/chunk-km97xqf9.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var r = "claude/structuredContentJsonBase64",
  Ojr = "toolbox.text_blocks_left_out";
function mla(t) {
  return { ["claude/structuredContentJsonBase64"]: Buffer.from(t, "utf8").toString("base64") };
}
var o = /^[A-Za-z0-9+/]*={0,2}$/;
function kGe(t) {
  return Qq() && k(t) && typeof Mr(t, r) === "string" && Object.keys(t).length === 1;
}
function sXt(t) {
  if (!kGe(t)) return;
  let n = t[r];
  if (n.length % 4 !== 0 || !o.test(n)) return;
  let e = Buffer.from(n, "base64").toString("utf8");
  return e.trim() ? e : void 0;
}
export { Ojr, mla, kGe, sXt };
