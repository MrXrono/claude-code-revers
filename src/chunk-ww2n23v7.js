// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
var FYe = 1024,
  xse = /^[\x21-\x7e]+$/;
var e = 128,
  r = "...",
  ONt = "io.modelcontextprotocol/tasks";
function zGe(t) {
  let o = t.replace(/[\p{Cc}\p{Cf}\p{Cs}\p{Zl}\p{Zp}\p{Variation_Selector}]+/gu, "");
  return o.length <= e ? o : ne(o, e - r.length) + r;
}
function JQl(t) {
  return t.length === e && t.endsWith(r);
}
function $Ye(t) {
  return ne(zGe(t), 8);
}
export { FYe, xse, ONt, zGe, JQl, $Ye };
