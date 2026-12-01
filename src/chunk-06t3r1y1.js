// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
var oAl = "anthropic/connectorFiles/put",
  cGi = "anthropic/connectorFiles/part",
  rAl = "anthropic/connectorFiles/get",
  jRs = "anthropic/connectorFiles/read";
function uGi(o) {
  return Oe(o) && (o.method === cGi || o.method === jRs);
}
export { oAl, cGi, rAl, jRs, uGi };
