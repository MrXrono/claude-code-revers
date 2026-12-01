// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { koe } from "/$bunfs/root/chunk-dp4gr656.js";
import { a5o, pUt } from "/$bunfs/root/chunk-3n1sb95q.js";
function oAe(t, o) {
  let s = t.firstPromptShown ?? t.firstPrompt,
    e = s?.startsWith(`<${koe}>`),
    r = s ? pUt(s) : "",
    i = r && !e,
    n =
      t.agentName ||
      t.customTitle ||
      t.aiTitle ||
      t.summary ||
      (i ? r : void 0) ||
      o ||
      (e ? "Autonomous session" : void 0) ||
      (t.sessionId ? t.sessionId.slice(0, 8) : "") ||
      "";
  return a5o(n).trim();
}
export { oAe };
