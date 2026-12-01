// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { G$, mz } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { J4, z$ } from "/$bunfs/root/chunk-dkyakv15.js";
function RRt(e, r) {
  if (r) return {};
  return {
    borderColor: o(e),
    borderStyle: "round",
    borderLeft: !1,
    borderRight: !1,
    borderBottom: !0,
  };
}
function o(e) {
  if (e === "bash") return "bashBorder";
  if (J4()) return "promptBorder";
  let r = z$();
  return mz(r) ? G$[r] : "promptBorder";
}
export { RRt };
