// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { hr } from "/$bunfs/root/chunk-xs6bnakv.js";
function Mq(e) {
  return e.source === "built-in" || e.prefixedType?.endsWith(`:${e.agentType}`) === !0;
}
function Ade(e) {
  return e.prefixedType !== e.agentType;
}
function X5e(e) {
  return Ade(e) && !Mq(e);
}
function aHr() {
  return Object.keys(hr()).sort();
}
export { aHr, Mq, Ade, X5e };
