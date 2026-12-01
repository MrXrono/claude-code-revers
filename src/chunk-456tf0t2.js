// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Mf } from "/$bunfs/root/chunk-dkyakv15.js";
import { uc } from "/$bunfs/root/chunk-y7w6vvz5.js";
function Qwl(n) {
  if (Mf()) return;
  return n.remoteSessionName ?? n.standaloneAgentContext?.name;
}
function tht(n, t) {
  let e = n.standaloneAgentContext;
  if (!uc(t).some((o) => e?.[o] !== t[o])) return n;
  return { ...n, standaloneAgentContext: { ...e, name: e?.name ?? "", ...t } };
}
export { Qwl, tht };
