// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Yy } from "/$bunfs/root/chunk-b61y9gkf.js";
function bcn(m, e) {
  if (Yy())
    return m.filter(
      (r) => r.type === "prompt" && r.loadedFrom === "mcp" && r.mcpInfo?.serverName === e,
    );
  return [];
}
export { bcn };
