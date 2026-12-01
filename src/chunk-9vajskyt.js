// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, ur } from "/$bunfs/root/chunk-8q86f8bc.js";
var n = /^[A-Za-z0-9][A-Za-z0-9 ._+()-]{0,63}$/;
function Qhr(t) {
  if (n.test(t)) return ur(t);
  return w("nonconforming");
}
export { Qhr };
