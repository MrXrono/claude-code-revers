// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { APa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Yt, Uu } from "/$bunfs/root/chunk-0pz3wppe.js";
import { En, z7o } from "/$bunfs/root/chunk-xs6bnakv.js";
import { f9e } from "/$bunfs/root/chunk-kbbmkpst.js";
function icr(e) {
  return e === "projectSettings" || f9e().gateLocal;
}
function wms(e) {
  if (e === "userSettings" || (e === "projectSettings" && z7o())) return "every_project";
  return icr(e) ? "shared_with_project" : void 0;
}
function Ajd() {
  let e = {};
  for (let t of Uu) {
    if (!Yt(t) || En(t) === void 0 || (t === "localSettings" && !APa())) continue;
    let i = wms(t);
    if (i !== void 0) e[t] = [i];
  }
  return Object.keys(e).length > 0 ? e : void 0;
}
export { icr, wms, Ajd };
