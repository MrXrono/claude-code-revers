// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l, dl } from "/$bunfs/root/chunk-z5temhpa.js";
import { sO, nI } from "/$bunfs/root/chunk-we8hdwty.js";
import { a$e } from "/$bunfs/root/chunk-8y769kdp.js";
var n = "tengu_org_policy_denied";
function r(i, o) {
  let e = nI(i);
  if (e === null || e === "unregistered") return null;
  return {
    org_policy_key: p(i),
    org_policy_deny_kind: p(e),
    org_policy_taint_named: a$e(sO()).length > 0,
    surface: p(o),
  };
}
function AN(i, o) {
  let e = r(i, o);
  if (e) l(n, e);
}
async function Zq(i, o) {
  let e = r(i, o);
  if (e) await dl(n, e);
}
export { AN, Zq };
