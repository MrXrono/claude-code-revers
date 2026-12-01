// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { ht, bt, S, qw } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
function n(t) {
  let e = t?.pewter_owl_model;
  if (typeof e === "string" && e !== "") return e;
  return S("tengu_pewter_owl_model", "");
}
function o(t) {
  if (s.CLAUDE_CODE_PEWTER_OWL !== void 0) return s.CLAUDE_CODE_PEWTER_OWL;
  if (ye()) return !1;
  let e = qw(void 0, "pewter_owl_model", t),
    r = n(e);
  if (r !== "" && !bt(ht()).includes(r)) return !1;
  return S(`tengu_${t}`, !1) || e?.[t] === !0;
}
function A3e() {
  if (s.CLAUDE_CODE_PEWTER_OWL_TOOL !== void 0) return s.CLAUDE_CODE_PEWTER_OWL_TOOL;
  return o("pewter_owl_tool");
}
function roa() {
  return o("pewter_owl_brief");
}
export { A3e, roa };
