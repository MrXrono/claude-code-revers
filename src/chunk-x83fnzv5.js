// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
function sl(n) {
  return L(n, n.length - 1);
}
function WS(n) {
  let t = L(n, 0);
  return (n.shift(), t);
}
function H6(n) {
  let t = sl(n);
  return (n.pop(), t);
}
export { sl, WS, H6 };
