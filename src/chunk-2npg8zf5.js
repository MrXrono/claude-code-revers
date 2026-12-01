// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var r = null,
  t = null,
  o = new Set();
function Qcd(e, n) {
  (r = e), (t = n);
}
function rAa(e) {
  return r?.(e) ?? null;
}
function Zze(e) {
  return t?.(e) ?? null;
}
function kYr(e) {
  o.add(e);
}
function h6o(e) {
  let n;
  for (let i of o)
    try {
      i(e);
    } catch (u) {
      n ??= { error: u };
    }
  if (n) throw n.error;
}
export { Qcd, rAa, Zze, kYr, h6o };
