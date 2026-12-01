// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ho } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Dct } from "/$bunfs/root/chunk-km97xqf9.js";
function Zhi(t, n) {
  let e = ho(t),
    r = n.map(ho).sort(),
    s = Dct(
      e,
      r.map((d) => ({ name: d })),
      { maxEditDistance: 2 },
    );
  if (s)
    return `No MCP server named "${e}". Did you mean "${s}"? Run \`claude mcp list\` to see all.`;
  if (r.length === 0) return `No MCP server named "${e}". Run \`claude mcp add\` to add one.`;
  let o = 8,
    a = r.slice(0, o).join(", "),
    i = r.length > o ? ` (and ${r.length - o} more \u2014 run \`claude mcp list\` to see all)` : "";
  return `No MCP server named "${e}". Configured servers: ${a}${i}`;
}
function nrr(t, n, e) {
  if (e && n.length === 0)
    return `No MCP server named "${ho(t)}". ${".mcp.json servers are awaiting approval \u2014 run `claude` in this directory to review them."}`;
  return (
    Zhi(t, n) +
    (e
      ? ` (${".mcp.json servers are awaiting approval \u2014 run `claude` in this directory to review them."})`
      : "")
  );
}
export { Zhi, nrr };
