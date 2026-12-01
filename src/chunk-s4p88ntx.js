// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { tn } from "/$bunfs/root/chunk-n8pccja5.js";
import { MEt } from "/$bunfs/root/chunk-tvkg5ts3.js";
function OVt(s, r) {
  let { tools: n, toolAliases: i } = s,
    t = n.filter(
      (e) =>
        e.mcpInfo?.serverName === MEt && e.mcpInfo.toolName === r && e.mcpInfo.serverType === "sdk",
    ),
    o = t.length === 1 ? t[0] : void 0;
  if (!o || tn(n, o.name, i) !== o) return;
  return o;
}
export { OVt };
