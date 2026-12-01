// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
var r = new Set([Ee, kt]);
function ZQe(e) {
  return r.has(e);
}
function _tl(e, n) {
  return ZQe(e) ? e : n;
}
function EKt(e) {
  return e === kt
    ? "Select-Object -First, Select-Object -Last or Select-String"
    : "head, tail or grep";
}
function L1(e) {
  return e.isMcp !== !0 && ZQe(e.name);
}
export { ZQe, _tl, EKt, L1 };
