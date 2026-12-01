// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ts } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
var Boe = 15728640,
  o = 16384;
function Ols(n, t) {
  let e = 0;
  while (e < n.length) {
    let i = ne(n.slice(e), o);
    if (((t -= Buffer.byteLength(ts(i)) - 2), t < 0)) break;
    e += i.length;
  }
  return n.slice(0, e);
}
export { Boe, Ols };
