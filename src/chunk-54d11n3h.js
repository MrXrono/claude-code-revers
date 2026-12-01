// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function oco(t) {
  if (t === void 0) return !1;
  if (/^[A-Za-z]:[\\/](?![\\/])/.test(t)) return !0;
  return t.startsWith("/") && !t.startsWith("//");
}
function qye(t) {
  return oco(t) ? t : "C:\\Windows";
}
export { oco, qye };
