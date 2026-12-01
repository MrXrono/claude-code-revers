// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { createHash as i } from "crypto";
var ufn = "CLAUDE_BG_CARRIED_PROMPTS_SHA256",
  Kcr = 1,
  e = se(new Map(), (r) => r.clear());
function yEi(r) {
  return i("sha256").update(r).digest("hex");
}
function Ztl(r, t) {
  e.set(r, yEi(t));
}
function Vcr(r, t) {
  let n = e.get(r);
  return n === void 0 ? t : { ...t, [ufn]: n };
}
function qcr(r) {
  e.delete(r);
}
export { ufn, Kcr, yEi, Ztl, Vcr, qcr };
