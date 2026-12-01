// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Qk } from "/$bunfs/root/chunk-71f4rng9.js";
function sS(n) {
  let s = n.trim();
  if (!s.startsWith("/")) return null;
  let { name: a, args: r } = Qk(s);
  if (!a) return null;
  let t = "(MCP)";
  if (r === t) return { commandName: `${a} ${t}`, args: "", isMcp: !0 };
  if (r.startsWith(t) && /\s/.test(r.charAt(t.length)))
    return { commandName: `${a} ${t}`, args: r.slice(t.length).trimStart(), isMcp: !0 };
  return { commandName: a, args: r, isMcp: !1 };
}
export { sS };
