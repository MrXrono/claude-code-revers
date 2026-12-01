// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
function AXt(e) {
  if (typeof e !== "string") return;
  let n = qe(e, ";").trim();
  return n.length <= 100 && /^[\w.+-]+\/[\w.+-]+$/.test(n) ? n : void 0;
}
export { AXt };
