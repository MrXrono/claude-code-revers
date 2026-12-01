// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { l4, sE } from "/$bunfs/root/chunk-emxvxqz4.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var uLi = new Ue(() => new Set());
function Nml(e, n) {
  if (e.loadedFrom !== "bundled" || n.agentId !== void 0 || ![sE, l4].includes(e.name)) return;
  let s = uLi.of(n.session),
    t = { typed: e.name === sE ? "/steward" : "/ship" };
  return (s.add(t), { [Symbol.dispose]: () => void s.delete(t) });
}
export { uLi, Nml };
