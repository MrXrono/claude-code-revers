// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Zp } from "/$bunfs/root/chunk-jw4k3cmf.js";
function $F(n) {
  let e = Zp(n.client);
  return e != null && "transport" in e && e.transport === void 0;
}
export { $F };
