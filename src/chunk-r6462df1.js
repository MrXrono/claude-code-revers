// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function xx(e, o) {
  return (
    e.mcpInfo?.effectiveMaxPermission === "ask" || (o?.behavior === "ask" && o.orgLimit !== void 0)
  );
}
export { xx };
