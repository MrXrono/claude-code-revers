// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { uk } from "/$bunfs/root/chunk-6jg5rae5.js";
import { Xql } from "/$bunfs/root/chunk-c0f92sje.js";
import { lka } from "/$bunfs/root/chunk-adw1e4aw.js";
function DAo(a, t) {
  return Xql(
    a,
    (e) => e.replace(/\.jsonl$/, t),
    (e) => {
      if (e.namespace !== "transcript" || e.agentId === void 0) return;
      let n = ["subagents", ...(e.agentRelPath ?? []), `agent-${e.agentId}${t}`],
        r = ut.sidecar(e.projectKey, e.sessionId, n);
      return n.length <= lka && uk(r) === void 0 ? r : void 0;
    },
  );
}
export { DAo };
