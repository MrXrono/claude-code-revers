// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
var n = 2592000000,
  o =
    "No result will follow. The MCP server may already have done some of the work, or may still finish it.";
function pTr(t) {
  if (t === void 0 || !(t >= 0 && t <= n)) return o;
  let e = Math.round(t / 1000);
  return `That was ${e < 120 ? `${e} ${P(e, "second")}` : `${Math.round(e / 60)} minutes`} after the task started. ${o}`;
}
export { pTr };
