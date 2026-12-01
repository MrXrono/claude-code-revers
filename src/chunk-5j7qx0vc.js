// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Co } from "/$bunfs/root/chunk-09sg9z2y.js";
import { nee, D6 } from "/$bunfs/root/chunk-43b9tehq.js";
var e = /[\p{Cc}\p{Cf}\p{Cs}\p{Mn}\p{Me}\p{Default_Ignorable_Code_Point}\u2028\u2029]/u;
function m0e(t, n) {
  if (typeof t !== "string") return "";
  let r = Co(t).replace(/\r$/, "");
  if (e.test(r)) return "";
  if (n !== void 0) return r.trim() === "" ? "" : D6(r, n).trim();
  return r.trim() === "" ? "" : nee(r).trim();
}
export { m0e };
