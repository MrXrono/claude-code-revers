// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye, Fy, We, AT } from "/$bunfs/root/chunk-j1694q4f.js";
import { rs, kf } from "/$bunfs/root/chunk-0pz3wppe.js";
import { ge, Cz } from "/$bunfs/root/chunk-xs6bnakv.js";
import { kce } from "/$bunfs/root/chunk-ra6dn8vq.js";
function hze() {
  if (We()) return !1;
  return (
    rs().some((e) => !kf.has(e) && ge(e)?.permissions?.denyInsteadOfPrompting === !0) ||
    Cz().some((e) => e.permissions?.denyInsteadOfPrompting === !0)
  );
}
function uqr(e) {
  let o = hze();
  if (o === (e.denyInsteadOfPrompting === !0)) return e;
  return {
    ...e,
    denyInsteadOfPrompting: o,
    shouldAvoidPermissionPrompts: o || e.avoidsPromptsByNature === !0,
  };
}
function vSa() {
  if (AT().length > 0 && ye()) return !1;
  if (ye() && !kce(Fy())) return !1;
  return !0;
}
function u4() {
  return !hze() && vSa();
}
export { hze, uqr, vSa, u4 };
