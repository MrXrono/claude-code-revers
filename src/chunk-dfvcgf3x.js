// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { POt, qAe, Wpe, vTs, ETs } from "/$bunfs/root/chunk-gy3w66hq.js";
var pet = { accepted: "Allowed", declined: "Not allowed", unset: "Not asked yet" },
  t = "Turned off by your organization's settings (remoteTools.allowUnattendedServing)",
  o =
    "Turned off in your user settings (remoteTools.allowUnattendedServing: false in ~/.claude/settings.json) \u2014 remove it there to re-enable";
function MCo() {
  return vTs() === "user" ? o : t;
}
function jbr(e) {
  return qAe() !== "unset" || ETs() || e;
}
function Wbr() {
  return qAe() === "accepted" || ETs();
}
async function Gbr(e) {
  if (e === "accepted" && Wpe()) return "forbidden";
  let n = e === "accepted" ? "accepted" : qAe() === "accepted" ? "revoked" : "declined";
  if (!(await POt(e))) return "not_saved";
  return (l("tengu_served_unattended_consent", { action: p(n), surface: w("cli") }), "saved");
}
export { pet, MCo, jbr, Wbr, Gbr };
