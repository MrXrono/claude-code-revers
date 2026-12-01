// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { Wfd, Ktn, nz, cio, lRa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { ve, Un, aI, Ls } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { Tje } from "/$bunfs/root/chunk-80fdvzwc.js";
import { eCn, NWr, yK } from "/$bunfs/root/chunk-zfrrc5rt.js";
import { ama, gZl } from "/$bunfs/root/chunk-9p3r48qb.js";
function yur() {
  let e = eCn();
  if (e === "essential_traffic" && ama()) {
    let a = eCn({ skipEssentialTrafficGate: !0 });
    return r(a);
  }
  return r(e);
}
function $hs(e) {
  return e.source === "fallback" && e.credential !== void 0 && n(e.credential);
}
function l(e) {
  return e !== null && n(Tje(e));
}
function n(e) {
  switch (e) {
    case "oauth":
      return !1;
    case "api_key":
    case "profile":
    case "federation":
      return !0;
  }
}
function r(e) {
  switch (e) {
    case "env_off":
    case "bare":
    case "essential_traffic":
    case "unix_socket":
    case "policy":
      return e;
    case "not_first_party":
      return i();
    case "not_claude_ai_auth":
    case "api_key_helper":
      return Pn("allow_model_catalog") ? null : "policy";
    case "no_org":
    case "no_account":
      return "served_applies";
    case null:
      if (l(yK())) return nz()?.source === "served" ? "served_applies" : null;
      return "served_applies";
  }
}
function i() {
  if (wfn()) return null;
  let e = ve();
  if (e === "gateway") return "cloud_gateway";
  let a = aI(e),
    o = !a && Un(),
    t = a ? "platform_flag_off" : o && !ama() ? "gateway_flag_off" : null;
  if (t !== null && NWr("published") === "off") return t;
  if ((a || o) && !lRa()) return "release_off";
  if (Ktn(e) && !f(e)) return "release_off";
  return null;
}
function f(e) {
  return Wfd().includes(e) || Le(s.CLAUDE_CODE_MODEL_CATALOG);
}
function wfn() {
  return cio() && gZl();
}
function tTi(e) {
  return (
    e === "cloud_gateway" ||
    e === "release_off" ||
    e === "gateway_flag_off" ||
    e === "platform_flag_off"
  );
}
function sbo() {
  return yur() === null;
}
function _ur() {
  return Ls() && !K() && NWr("published") !== "off";
}
function Sur() {
  return (Un() || aI()) && !wfn() ? NWr("published") : "primary";
}
function ibo() {
  if (!sbo()) return "off";
  return Sur();
}
export { yur, $hs, wfn, tTi, sbo, _ur, Sur, ibo };
