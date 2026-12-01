// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { jh } from "/$bunfs/root/chunk-h95cnm7g.js";
var xg = Symbol("untrustedArray.unreadable"),
  m4 = "<unreadable list>";
function aE(e) {
  let n;
  try {
    if (!Array.isArray(e)) return;
    n = e.length;
  } catch {
    return xg;
  }
  if (typeof n !== "number" || !Number.isSafeInteger(n) || n < 0 || n > jh) return xg;
  let u = [];
  for (let r = 0; r < n; r++) {
    let t;
    try {
      t = e[r];
    } catch {
      t = void 0;
    }
    u.push(t);
  }
  return u;
}
function cPe(e) {
  let n = aE(e);
  return n === xg ? void 0 : n;
}
export { xg, m4, aE, cPe };
