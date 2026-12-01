// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { lQr, GLn, Sbd } from "/$bunfs/root/chunk-pxm1nak9.js";
import { wa } from "/$bunfs/root/chunk-km97xqf9.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var i = se({ noted: new WeakMap() }, (t) => {
  t.noted = new WeakMap();
});
function e6t(t) {
  let e = [];
  for (let r of t) {
    if (!wa(r)) continue;
    let { config: n } = r,
      o = n && typeof n === "object" && "url" in n && typeof n.url === "string" ? n.url : null;
    if (o !== null && Sbd(o)) s(n);
    if (o !== null && GLn(o)) e.push(r);
  }
  return e.length === 1 && e[0] !== void 0 ? e[0] : null;
}
function s(t) {
  let e = lQr();
  if (i.noted.get(t) === e) return;
  i.noted.set(t, e), l("tengu_mcp_meta_name_hash_unfit", { lifted: e });
}
export { e6t };
