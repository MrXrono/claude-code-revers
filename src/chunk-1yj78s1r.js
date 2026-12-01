// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var t = new WeakMap();
function Lxo(e, n) {
  return (t.set(e, n), e);
}
function tEl(e, n) {
  let r = t.get(n);
  return r === void 0 ? e : Lxo(e, r);
}
function nEl(e) {
  return t.get(e);
}
export { Lxo, tEl, nEl };
