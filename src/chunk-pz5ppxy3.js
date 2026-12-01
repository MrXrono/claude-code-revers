// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { PS } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { nA } from "/$bunfs/root/chunk-km97xqf9.js";
import { p4n, VRl, tOs } from "/$bunfs/root/chunk-80fdvzwc.js";
var obr = ["on", "connects when Claude needs it"],
  fFi = "Turn off computer use in all projects",
  fCo = "Turned off computer use in all projects. Run /mcp enable computer-use to turn it back on.",
  Umt =
    "Computer use is still on because the change couldn\u2019t be saved. Run /mcp disable computer-use to try again.",
  n =
    "Computer use is still on because it\u2019s turned on for all projects. Run /mcp disable computer-use to turn it off in all of them.";
function U4e(e) {
  if (e.name !== nA || e.type !== "disabled" || e.heldBy !== void 0) return !1;
  return PS().isOfferStanding?.() === !0 && VRl();
}
function sKn(e, t, o) {
  if (!o && t.some(U4e)) return e === null ? n : `${e} ${n}`;
  return e;
}
async function o4t(e) {
  await PS().firstUseResolution;
  let t = p4n(),
    o = { writesOnlyUnderLock: !0 };
  if (await tOs("off", e, o)) return (c("mcp_server_toggle"), !0);
  return (m("computer_use_first_use", "mcp_switch_not_saved"), await tOs(t, e, o), !1);
}
export { obr, fFi, fCo, Umt, U4e, sKn, o4t };
