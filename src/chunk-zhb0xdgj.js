// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { k2a } from "/$bunfs/root/chunk-16659z4r.js";
import { bTe } from "/$bunfs/root/chunk-fec5znh0.js";
var t = /^chat:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
function Wji() {
  let e = k2a();
  if (!e) return "unset";
  if (!t.test(e)) return "malformed";
  return bTe() ? "ignored" : "used";
}
function o() {
  return Wji() === "used" ? k2a() : void 0;
}
function Gji() {
  let e = o();
  return e === void 0 ? { key: B(), fromHost: !1 } : { key: e, fromHost: !0 };
}
function Uet() {
  return Gji().key;
}
export { Wji, Gji, Uet };
