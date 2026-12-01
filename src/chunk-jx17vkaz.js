// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var wBr = "https://claude.com/claude-code",
  bBr = "https://claude.ai";
function Hsa(s, e) {
  return s?.includes("_local_") === !0 || e?.includes("localhost") === !0;
}
function f9(s, e) {
  return "https://claude.ai";
}
function _p(s, e, t) {
  let { toCompatSessionId: r } = import.meta.require("/$bunfs/root/chunk-67n0ng3y.js"),
    n = r(s),
    o = `${f9(n, e)}/code/${n}`;
  return t ? `${o}?${new URLSearchParams(t)}` : o;
}
export { wBr, bBr, Hsa, f9, _p };
