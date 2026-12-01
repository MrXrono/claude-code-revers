// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { hh } from "/$bunfs/root/chunk-nygg6d2r.js";
var e = 60000,
  t = 3600000;
function ska(r) {
  let n = hh(r["retry-after"]);
  return n ? Math.min(n, t) : void 0;
}
function Osd(r) {
  return ska(r) ?? e;
}
export { ska, Osd };
