// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { c6n, zIs, pgt } from "/$bunfs/root/chunk-80fdvzwc.js";
function xSs(o, e, t, n) {
  return zIs(o, e, (d) => c6n(t, e.bytesPerToken, n, d));
}
function CPt(o, e, t, n) {
  return pgt(xSs(o, e, t, n), o, e);
}
export { xSs, CPt };
