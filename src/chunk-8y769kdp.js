// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function Iwd(n) {
  switch (n) {
    case "hipaa":
      return "HIPAA";
    case "zdr":
      return "ZDR (Zero Data Retention)";
    default:
      return (t(`Unknown compliance_taint '${n}' from policyLimits`, { level: "warn" }), r);
  }
}
var r = "Organization policy",
  SLn = "Per your organization's policy, some features are limited",
  $Jr = "HIPAA configured",
  o = new Set(["hipaa", "zdr"]);
function N9o(n) {
  return o.has(n) || !1;
}
function F9o(n) {
  let e = C(n),
    i = e.filter(N9o);
  if (i.length === e.length) return i;
  return (
    t(`Unknown compliance_taint values from policyLimits (${e.length - i.length})`, {
      level: "warn",
    }),
    [...i, r]
  );
}
var a = new Set(["hipaa"]);
function a$e(n) {
  return C(n).filter((e) => a.has(e));
}
export { Iwd, SLn, $Jr, N9o, F9o, a$e };
