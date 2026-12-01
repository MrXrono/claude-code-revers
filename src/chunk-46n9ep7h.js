// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Uo, nI } from "/$bunfs/root/chunk-we8hdwty.js";
import { Ru } from "/$bunfs/root/chunk-16659z4r.js";
import { Un } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Sht } from "/$bunfs/root/chunk-hqxek4ar.js";
import { zBr } from "/$bunfs/root/chunk-da0kb0w1.js";
import { sHt } from "/$bunfs/root/chunk-xn77e1xf.js";
class r {
  reader = void 0;
  register(e) {
    this.reader = e;
  }
  read() {
    return this.reader?.() ?? !1;
  }
}
var o = new r();
function r1i(e) {
  o.register(e);
}
function j4t() {
  let e = nI("allow_plugin_skill_search");
  if (e === "org_denied" || e === "latched" || e === "unregistered" || (e !== null && Uo("hipaa")))
    return !1;
  if (sHt()) return !1;
  if (Sht()) return !0;
  return Ru() && Un() && o.read();
}
function o2d(e) {
  if (!zBr.includes(e)) return !0;
  return j4t();
}
export { r1i, j4t, o2d };
