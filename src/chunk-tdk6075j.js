// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { MDn, w_d } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { mNe } from "/$bunfs/root/chunk-vdhp21md.js";
import { sn, vke } from "/$bunfs/root/chunk-xqza341a.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var t = "tengu_glowing_nygaard";
function NI() {
  if (((le().readOthersWriting = !0), MDn() !== void 0 && X(t, { safe: !0 }))) w_d();
}
function qGe(e) {
  let r = sn(e);
  return r?.mode === "owner" && !r.isSharedLive && !vke(r);
}
function yzo(e, r, n) {
  return mNe(n, e, r) && le().readOthersWriting !== !0;
}
function _zo(e, r, n) {
  if (!qGe(e) && !yzo(e, r, n)) NI();
}
function zed(e) {
  return (
    k(e) &&
    Object.values(e).some(
      (r) => k(r) && (r.foreign === !0 || (Array.isArray(r.pulled) && r.pulled.length > 0)),
    )
  );
}
export { NI, qGe, yzo, _zo, zed };
