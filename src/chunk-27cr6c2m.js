// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { jY, wV } from "/$bunfs/root/chunk-km97xqf9.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var l = new W(() => ({ locks: null }));
function e() {
  return l.of(F().host);
}
function _9e() {
  return e().locks;
}
function nTa(o) {
  e().locks = o;
}
function lcd() {
  let o = e();
  if (o.locks?.disableAllHooks === !0)
    o.locks = {
      ...o.locks,
      disableAllHooks: !1,
      allowManagedHooksOnly: !0,
      managedPluginIds: new Set(),
    };
}
var n = new Set(["applied", "none", "local"]);
function oTa(o, t) {
  if ((o === "ineligible" ? wV() === "unsupported_subscription" : n.has(o)) && jY() === t)
    e().locks = null;
}
export { _9e, nTa, lcd, oTa };
