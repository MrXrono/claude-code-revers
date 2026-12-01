// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var n = new Ue(() => ({ current: void 0 }));
function NKn(e) {
  return n.peek(e)?.current;
}
function GSe(e, o) {
  n.of(e).current = o;
}
export { NKn, GSe };
