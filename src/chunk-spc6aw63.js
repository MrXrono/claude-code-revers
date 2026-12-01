// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function aXn(e, n) {
  return { ...e, endedByModel: n };
}
function H0e(e) {
  return e?.endedByModel;
}
function V$r() {
  return !1;
}
function ooa() {
  return "";
}
function ase(e) {
  let n = ooa();
  return n === "" ? e : `${e} ${n}`;
}
export { aXn, H0e, V$r, ooa, ase };
