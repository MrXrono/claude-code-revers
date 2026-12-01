// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
function G0i(o) {
  if (!De(o)) return;
  let n = o.protocols;
  if (!Array.isArray(n)) return;
  let t = n.filter((r) => typeof r === "string");
  return t.length > 0 ? t : void 0;
}
function Khl(o) {
  let n = G0i(o);
  if (n === void 0) return "";
  return ` (subprotocols: ${n.map((t) => `"${t}"`).join(", ")})`;
}
var lvs = 4,
  e = 48;
function iAo(o) {
  let n = o.slice(0, lvs).map((r) => (r.length > e ? `${ne(r, e)}\u2026` : r)),
    t = o.length - n.length;
  return `${n.map((r) => `"${r}"`).join(", ")}${t > 0 ? ` (+${t} more)` : ""}`;
}
export { G0i, Khl, lvs, iAo };
