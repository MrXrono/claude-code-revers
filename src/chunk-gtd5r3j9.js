// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function w8e(n, e, i) {
  if (typeof i !== "function") return;
  Object.defineProperty(n, e, { get: i, enumerable: !0, configurable: !0 });
}
function t4r(n, e, i) {
  if (typeof i !== "function") return;
  Object.defineProperty(n, e, { get: i, enumerable: !0, configurable: !0 });
}
function n4r(n, e) {
  if (e === void 0 || n.isHidden) return;
  Object.defineProperty(n, "isHidden", { get: e, enumerable: !0, configurable: !0 });
}
function o4r(n, e) {
  if (typeof e !== "function") return;
  Object.defineProperty(n, "policyGate", { get: e, enumerable: !0, configurable: !0 });
}
export { w8e, t4r, n4r, o4r };
