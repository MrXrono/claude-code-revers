// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ys } from "/$bunfs/root/chunk-43b9tehq.js";
import { w, ur } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Vx } from "/$bunfs/root/chunk-g3ctvadg.js";
var e = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function wsi(n) {
  return Vx(n) || (typeof n === "string" && e.test(n));
}
function Ce(n) {
  if (n == null) return;
  return /^[A-Za-z0-9_-]{1,128}$/.test(n) && (wsi(n) || Ys(n) === n) ? ur(n) : w("nonconforming");
}
function lco(n) {
  return ur(n.map((t) => Ce(t)).join(","));
}
export { wsi, Ce, lco };
