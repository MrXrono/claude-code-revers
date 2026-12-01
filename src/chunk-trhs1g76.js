// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { xao } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ge, Mg } from "/$bunfs/root/chunk-xs6bnakv.js";
var r = ["https://claude.fedstart.com/claude-downloads"];
function e() {
  return ge("policySettings")?.downloadsMirrorUrl ?? Mg()?.downloadsMirrorUrl;
}
function XAr() {
  return r.includes(e() ?? "");
}
function BAl() {
  let o = e();
  if (o !== void 0 && !r.includes(o))
    throw Error(
      "Your organization's downloadsMirrorUrl setting must be https://claude.fedstart.com/claude-downloads. Ask your admin to correct it.",
    );
  return o;
}
function $ht(o) {
  return xao(o && XAr());
}
export { XAr, BAl, $ht };
