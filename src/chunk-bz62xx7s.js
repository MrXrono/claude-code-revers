// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { jpo } from "/$bunfs/root/chunk-16659z4r.js";
import { iR } from "/$bunfs/root/chunk-b6qnje9k.js";
function H3(o, n) {
  let e = iR(o, "fable_5_mitigations", n);
  if (e !== void 0) return e;
  if (o === "claude-mythos-5") return !0;
  return !1;
}
function ykt(o) {
  return !jpo() && iR(o, "fable_5_1_prompt_bundle") === !0;
}
function C$t(o) {
  return o.startsWith("claude-fable-");
}
function Ddd(o) {
  return o.startsWith("claude-mythos-");
}
function Q5r(o) {
  return !1;
}
export { H3, ykt, C$t, Ddd, Q5r };
