// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { W8o, Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { p6 } from "/$bunfs/root/chunk-ykvwkyyn.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var yd = se(
  () => Z().panes,
  (t) => t().setState(() => W8o),
);
function gHr(t) {
  let r;
  try {
    r = y(t);
  } catch (o) {
    return `value is not JSON data: ${d(o)}`;
  }
  let e = r;
  if (typeof e !== "string")
    return `value is not JSON data: ${t === void 0 ? "undefined" : `a ${typeof t}`}`;
  return e.length > p6 ? `the value is ${e.length} characters, over the ${p6} limit` : void 0;
}
export { yd, gHr };
