// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ve, Sa, oV, _l, vc } from "/$bunfs/root/chunk-b6qnje9k.js";
import { ja, QP } from "/$bunfs/root/chunk-jcvt2azr.js";
import { iae } from "/$bunfs/root/chunk-tgngjq0q.js";
import { Rue } from "/$bunfs/root/chunk-z0yrs0gt.js";
function Z9(r = ve()) {
  if (r !== "firstParty" || !Sa()) return !1;
  if (oV()) return !0;
  return n();
}
function d$t(r = ve()) {
  if (r !== "firstParty" || !_l()) return !1;
  return n();
}
function VC(r = ve()) {
  if (r !== "firstParty" || !_l()) return !1;
  if (s.ANTHROPIC_BASE_URL !== void 0 || !ja() || !QP()) return !0;
  let t = Rue(),
    e = t === void 0 ? (iae() ?? null) : t;
  return e === null || vc(e);
}
function n() {
  if (s.ANTHROPIC_BASE_URL !== void 0 || !QP()) return !0;
  let r = Rue();
  return r === null || (r !== void 0 && vc(r));
}
function o() {
  try {
    return ve() === "firstParty" && s.ANTHROPIC_UNIX_SOCKET === void 0 && _l() && !QP();
  } catch (r) {
    i(H(r));
    return;
  }
}
function Yse() {
  return o() ?? !1;
}
function d6r() {
  return o() ?? !0;
}
function hqo(r) {
  return vc(r.baseURL) && !(r.fetchOptions && "unix" in r.fetchOptions);
}
function r9s() {
  if (s.ANTHROPIC_BASE_URL !== void 0) return s.ANTHROPIC_BASE_URL;
  try {
    if (QP()) {
      let r = Rue();
      if (typeof r === "string") return r;
    }
  } catch {}
  return "https://api.anthropic.com";
}
export { Z9, d$t, VC, Yse, d6r, hqo, r9s };
