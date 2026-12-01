// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { lp } from "/$bunfs/root/chunk-km97xqf9.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Pn, tl } from "/$bunfs/root/chunk-9pjxn5gm.js";
var l = f(() => I(u({ marketplace: o(), plugin: o() })));
function lRs() {
  let e = S("tengu_harbor_ledger", []),
    n = l().safeParse(e);
  return n.success ? n.data : [];
}
function Uee() {
  return Pn("allow_channels") && S("tengu_harbor", !1);
}
function tIt() {
  if (!S("tengu_harbor", !1)) return !0;
  let e = tl("allow_channels");
  return e !== null && e !== "cache_miss" && e !== "route_missing";
}
function Mxo(e) {
  if (!e) return !1;
  let { name: n, marketplace: r } = lp(e);
  if (!r) return !1;
  return lRs().some((t) => t.plugin === n && t.marketplace === r);
}
export { lRs, Uee, tIt, Mxo };
