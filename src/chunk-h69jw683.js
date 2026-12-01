// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { tle } from "/$bunfs/root/chunk-j1694q4f.js";
import { S, sue } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { ac, Pue } from "/$bunfs/root/chunk-c0s22hs4.js";
import { A3e, roa } from "/$bunfs/root/chunk-493faw4g.js";
var t = 300000;
function q$r() {
  return s.CLAUDE_CODE_BRIEF || sue("tengu_kairos_brief", !1, t);
}
function RVd(e) {
  if (!e.includes(ac) && !e.includes(Pue)) return !1;
  if (A3e()) return !1;
  return q$r();
}
function MC() {
  return (tle() && q$r()) || roa();
}
var r = `In brief mode, plain assistant text is hidden from the user \u2014 only ${ac} reaches them. Call it now with your substantive reply for this turn. Do not mention this reminder; the message should read as if you wrote it unprompted, addressing only what the user actually asked. If you genuinely have nothing useful to tell the user, you may end the turn without calling it.`;
function xVd() {
  let e = S("tengu_kairos_brief_stop_hook_text", "");
  return typeof e === "string" && e.length > 0 ? e : r;
}
export { q$r, RVd, MC, xVd };
