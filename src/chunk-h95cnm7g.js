// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var jh = 4096,
  lVe = 1e5,
  oQo = 28000,
  DTt = "nesting deeper than 100000 levels is not supported",
  Gjt = "nesting deeper than 28000 levels is not supported",
  ens = "the stack ran out while copying a value across the VM boundary",
  Bsn = ["Maximum call stack size exceeded.", "Maximum call stack size exceeded"],
  FHn = 1000;
function tns(e) {
  return e >= 0 ? Math.min(e, 2147483647) : 1;
}
export { jh, lVe, oQo, DTt, Gjt, ens, Bsn, FHn, tns };
