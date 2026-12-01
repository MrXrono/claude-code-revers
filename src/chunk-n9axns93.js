// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { VY } from "/$bunfs/root/chunk-w4a9fxt3.js";
var N4r = "mixed";
function jPn(n, r) {
  let i = ct(r)?.toLowerCase();
  return i === void 0 || i === n ? n : n === void 0 ? i : N4r;
}
function bsd(n) {
  return n === "none";
}
function Ike(n, r) {
  return n === void 0 ? (r ? "none" : "unknown") : n === N4r ? N4r : { organizationUuid: n };
}
function WPn(n) {
  return Ike(t$t(n), /"type":"(?:user|assistant)"/.test(n));
}
function t$t(n) {
  let r;
  for (let i of n.split(`
`))
    if (i.includes('"type":"hybrid-organization"'))
      r = jPn(r, VY(i, "hybrid-organization", "organizationUuid"));
  return r;
}
export { N4r, jPn, bsd, Ike, WPn, t$t };
