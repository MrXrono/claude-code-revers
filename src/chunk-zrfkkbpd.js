// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zye } from "/$bunfs/root/chunk-xs6bnakv.js";
import { KT, xnn } from "/$bunfs/root/chunk-jcvt2azr.js";
import { r1e } from "/$bunfs/root/chunk-ex1asq8y.js";
import { Otn } from "/$bunfs/root/chunk-mkxnexwf.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
var i = "tengu_peppy_quail";
function lur(e) {
  return e?.valid === !1 && e.reason === "org_pin_mismatch" && X(Otn, { safe: !0 });
}
function r() {
  return zye() && !xnn() && X(Otn, { safe: !0 }) && X(i, { safe: !0 });
}
async function pWn(e) {
  if (!r()) return !1;
  return (r1e(), lur(await KT(e)));
}
function jEi(e) {
  if (!r()) return;
  return { ...Promise.withResolvers(), refusesAheadOfWorktree: () => pWn(e) };
}
export { lur, pWn, jEi };
