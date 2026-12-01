// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { lW } from "/$bunfs/root/chunk-c06abttg.js";
import { zd } from "/$bunfs/root/chunk-4c2bzs43.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var d = new W(() => ({ degraded: !1 }));
function t() {
  return d.of(F().host);
}
function Iet(n, r) {
  if (n !== zd) return;
  let e = t();
  if (r === void 0) {
    e.degraded = !1;
    return;
  }
  let o = lW(r);
  if (o === "downstream_unreachable") e.degraded = !0;
  else if (o === "downstream_error") e.degraded = !1;
}
function Wkl() {
  return t().degraded;
}
export { Iet, Wkl };
