// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
var fr = "REPL",
  _ie = "Eval",
  wIn = "Code";
function hs(o) {
  return o === fr || o === _ie;
}
function pk(o) {
  if (o === fr) return !0;
  return pe() && o === _ie;
}
function qPe(o) {
  return pe() && hs(o) ? wIn : o;
}
export { fr, _ie, wIn, hs, pk, qPe };
