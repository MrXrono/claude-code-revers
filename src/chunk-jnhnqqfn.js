// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F6 } from "/$bunfs/root/chunk-09sg9z2y.js";
import { yE } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { TSe } from "/$bunfs/root/chunk-kk7pmgqa.js";
import { cPt, WE } from "/$bunfs/root/chunk-85ahdjc2.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
var p = "bot_protected_tengu_merry_rainbow";
function rVt() {
  return X(p, { safe: !0 });
}
function PCi(t, r) {
  let e = cPt(t, r);
  return r === "prompt" && WE(e) === "bash" && rVt() ? ` ${e}` : e;
}
function dko(t) {
  return !TSe(yE(t).text, null) || !rVt();
}
function zil(t) {
  return dko(t) ? t : ` ${t}`;
}
function dPt(t) {
  let r = o(t);
  return /^\s/.test(r) && r.trimStart().startsWith("/") && rVt();
}
function o(t) {
  return yE(t.replace(F6, "")).text;
}
function n(t) {
  return o(t).trim().toLowerCase();
}
function Kil(t, r) {
  let e = n(r);
  return t?.find((i) => n(i.label) === e);
}
export { rVt, PCi, dko, zil, dPt, Kil };
