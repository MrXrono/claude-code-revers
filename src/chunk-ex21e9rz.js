// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ur } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
function po(r) {
  return ur(Qe(r).slice(0, 12));
}
function Akd(r) {
  return ur(Qe(r).slice(0, 12));
}
var t = /^[0-9a-f]{12}$/;
function vdo(r) {
  return t.test(r) ? ur(r) : void 0;
}
export { po, Akd, vdo };
