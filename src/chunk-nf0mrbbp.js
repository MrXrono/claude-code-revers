// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nCe } from "/$bunfs/root/chunk-g7jvbd92.js";
import { rwe } from "/$bunfs/root/chunk-dwrfx8te.js";
import { x8 } from "/$bunfs/root/chunk-z81dkdgq.js";
function R8(n, e) {
  let o = { name: e.client.name, config: n };
  return {
    ...e,
    client: x8(e.client, n),
    ...(e.tools !== void 0 && { tools: nCe(o, e.tools) }),
    ...(e.commands !== void 0 && { commands: rwe(o, e.commands) }),
  };
}
function pq(n, e) {
  return n === e || (n?.type === "connected" && e?.type === "connected" && n.client === e.client);
}
export { R8, pq };
