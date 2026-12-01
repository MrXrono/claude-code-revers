// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { AB } from "/$bunfs/root/chunk-n8pccja5.js";
function uks(e) {
  return AB() ? e : void 0;
}
function l1e(e) {
  return uks(e.proactivityLevel);
}
function k_r(e, t) {
  let i = uks(t);
  return { permissionMode: e ?? (i === void 0 ? void 0 : "default"), proactivityLevel: i };
}
export { uks, l1e, k_r };
