// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wCd } from "/$bunfs/root/chunk-km97xqf9.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
var p = {
    "remote-control": ["allow_remote_control"],
    cloud: ["allow_remote_sessions"],
    unknown: ["allow_remote_control", "allow_remote_sessions"],
  },
  l = { featureLabel: "Remote Control and Cloud sessions", verb: "are" },
  a =
    "No organization policy allows sends to this kind of session, so it can't be shown as permitted.";
function Dht(n) {
  if (ve() !== "firstParty" || gt()) return { cause: "residency" };
  if (wCd()) return null;
  let e = import.meta.require("/$bunfs/root/chunk-8hz3pfx8.js"),
    r = p[n],
    o = [];
  for (let t of r) {
    let { featureLabel: u, verb: y } = e.policyKeyLabel(t),
      i = e.policyDeniedReason(t, u, y);
    if (i === null) return null;
    o.push(i);
  }
  let [s] = r;
  if (s === void 0) return { cause: "policy", reason: a };
  let { logOrgPolicyDenied: c } = import.meta.require("/$bunfs/root/chunk-v8syjkh8.js");
  return (
    c(s, "tool"),
    {
      cause: "policy",
      reason:
        (n === "unknown" && o.length > 1
          ? (e.policyDeniedReason(s, l.featureLabel, l.verb) ?? o[0])
          : o[0]) ?? a,
    }
  );
}
export { Dht };
