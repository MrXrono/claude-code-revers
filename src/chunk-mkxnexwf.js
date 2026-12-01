// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { u1a } from "/$bunfs/root/chunk-92yg74mg.js";
import { rIe, bZ, iF } from "/$bunfs/root/chunk-xs6bnakv.js";
var Otn = "tengu_reflective_sundae",
  Itn = [""];
function s8r(e) {
  return (typeof e === "string" ? [e] : (e ?? [])).flatMap((n) => [n, n.trim().toLowerCase()]);
}
function pve() {
  if (!rIe()) throw Error("the MDM settings have not been read yet");
  if (iF()) throw Error("an admin-owned settings document could not be read");
  if (u1a() !== void 0) throw Error("the managed-settings path was overridden");
  let e = bZ()[0]?.forceLoginOrgUUID;
  if (e === void 0) return;
  return typeof e === "string" ? [e] : e;
}
export { Otn, Itn, s8r, pve };
