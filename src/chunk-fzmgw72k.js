// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ree } from "/$bunfs/root/chunk-8tzrs4fz.js";
var E$a = new RegExp(`[\\p{Cc}\\p{Cf}\\p{Zl}\\p{Zp}${ree}\\u2800]|(?!\\u0020)\\p{Zs}`, "u");
var t = new RegExp(`${E$a.source}|\\p{Cs}`, "u"),
  i = new RegExp(t.source, "gu");
function XR(n) {
  return t.test(n);
}
function rct(n, e) {
  return n.split(/\r?\n/).some(XR)
    ? `${e} is not shown here because it holds hidden or control characters`
    : n;
}
function rM(n) {
  return XR(n) ? "a path not shown here because it holds hidden or control characters" : n;
}
export { E$a, XR, rct, rM };
