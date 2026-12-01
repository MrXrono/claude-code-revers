// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Xq } from "/$bunfs/root/chunk-vxqrhcwk.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
function fBo(e) {
  return e.normalize("NFC").toLowerCase().normalize("NFC");
}
var s = /[\u017f\u212a\ufb00-\ufb06]/;
var u = /^\/mnt\/[a-z](?:\/|$)/i,
  i = /^\/mnt(?:\/[a-z])?\/?$/i;
function nsa(e) {
  return E() === "wsl" && i.test(e);
}
function rBr(e) {
  switch (E()) {
    case "macos":
    case "windows":
      return !0;
    case "wsl":
      return e !== void 0 && u.test(e);
    default:
      return !1;
  }
}
function l4l(e) {
  return s.test(e);
}
var n = /\p{Default_Ignorable_Code_Point}/gu,
  l = new RegExp(`(${n.source}+)`, "u"),
  a = /^[\x00-\x7f]*$/;
function cj(e) {
  return e
    .replace(n, "")
    .normalize("NFKD")
    .toLowerCase()
    .toUpperCase()
    .toLowerCase()
    .replace(/i\u0307/g, "i")
    .replace(/\u03c2/g, "\u03C3")
    .normalize("NFC");
}
function d4l(e) {
  let t = e.split(l);
  return t.length === 1 ? null : t.map((r, o) => (o % 2 === 1 ? r : cj(r))).join("");
}
function YXn(e) {
  return a.test(e) ? e : e.replace(n, "").normalize("NFKC");
}
function c4l(e) {
  return e.replace(n, "");
}
function u4l(e) {
  return e.split("/").some((t) => t.length > Xq);
}
export { fBo, nsa, rBr, l4l, cj, d4l, YXn, c4l, u4l };
