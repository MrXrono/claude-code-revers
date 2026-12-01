// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { MHn } from "/$bunfs/root/chunk-551rmmxf.js";
function Szn(e) {
  if (Array.isArray(e)) {
    let n = e.map(Szn);
    return n.length > 0 && n.every((r) => r !== void 0) ? n.flatMap((r) => r ?? []) : void 0;
  }
  return MHn(e, "door");
}
export { Szn };
