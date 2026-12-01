// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Qj } from "/$bunfs/root/chunk-jcvt2azr.js";
import { mAn, xjr, fla } from "/$bunfs/root/chunk-m1qxtex9.js";
import { Pn, tl } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { hst } from "/$bunfs/root/chunk-nb5tkh7r.js";
import { tPo } from "/$bunfs/root/chunk-4wzwmxc2.js";
import { P7l, Ute } from "/$bunfs/root/chunk-5x3sy33y.js";
import { d6t } from "/$bunfs/root/chunk-d0qtx79t.js";
import { pg } from "/$bunfs/root/chunk-f933qxrf.js";
function n(e) {
  return Ute() && Ygn(e) !== void 0;
}
function GEl(e, r) {
  try {
    if (!n(e)) return !1;
    let o = tl("allow_connector_file_downloads");
    return o === null || (d6t(o) === "policy_unread" && !r);
  } catch {
    return !1;
  }
}
function sTr(e) {
  return pg(e.config) !== void 0 && hst(e.capabilities) && Ute();
}
function vRs(e) {
  return n(e.config) || (Ute() && tPo(e) !== void 0);
}
function Ygn(e) {
  let r = P7l(e);
  if (r !== void 0) return r;
  let o = xjr(e);
  return o === void 0 || !mAn() || !Qj() || !Pn("allow_connector_file_downloads")
    ? void 0
    : { via: "direct", mcpUrl: o.href, redirectedTo: fla().get(o.href) };
}
export { GEl, sTr, vRs, Ygn };
