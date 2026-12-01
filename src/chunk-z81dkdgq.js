// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Bst } from "/$bunfs/root/chunk-8k17a733.js";
function x8(e, n) {
  return e.config.scope === n.scope &&
    e.config.pluginSource === n.pluginSource &&
    e.config.readFrom === n.readFrom
    ? e
    : { ...e, config: n };
}
function RRs(e, n) {
  let o = Bst(e.config),
    r = n?.find((t) => t.name === e.name && Bst(t.config) === o);
  return r === void 0 ? e : x8(e, r.config);
}
export { x8, RRs };
