// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { fn, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
V();
var n = "script:",
  s1n = fn(null);
function t_o(t) {
  return `${n}${t}`;
}
function BSi(t) {
  return t.startsWith(n);
}
function i1n(t) {
  return Oe(t) && typeof t.code === "string" && t.code.trim() !== "" ? t.code : void 0;
}
export { s1n, t_o, BSi, i1n };
