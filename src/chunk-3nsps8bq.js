// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S7e } from "/$bunfs/root/chunk-5e0we5q3.js";
import { Ez } from "/$bunfs/root/chunk-mc37xbez.js";
function u(o, r) {
  let e = Ez(o);
  if (typeof e !== "object" || e === null || Array.isArray(e) || Object.keys(e).length === 0)
    return !0;
  let n = o.growthBookOverrides;
  return (
    S7e in e ||
    (typeof n === "object" && n !== null && S7e in n) ||
    (r !== void 0 && r.includes(S7e))
  );
}
export { u as orgConfigGateFlagOnHand };
