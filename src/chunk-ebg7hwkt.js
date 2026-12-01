// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Qo, Lw } from "/$bunfs/root/chunk-8e8ebty4.js";
import { zW } from "/$bunfs/root/chunk-09sg9z2y.js";
import { posix as a } from "path";
var RYr = String.raw`\s\u2800\uFFF9-\uFFFB\p{Cc}\p{M}\p{Default_Ignorable_Code_Point}`,
  c = new RegExp(`^[${RYr}]+`, "u");
function hAa(n) {
  return n.replace(c, "");
}
function vXs(n, r = S6o(n)) {
  return Qo(n) || yIn(n) || zW.test(r[0]) || r.map(hAa).some((e) => Qo(e) || yIn(e));
}
var u = /^\.\.\//;
function yIn(n) {
  return Lw(n) || Lw(a.normalize(n).replace(u, "/")) || (l(n) && Lw("/" + n));
}
function l(n) {
  let r = a.normalize(n);
  return r === ".." || r.startsWith("../");
}
function gAa(n) {
  let r = n.slice(7);
  return vXs(r) || vXs(r.slice(1));
}
var i = /(?:%[0-9A-Fa-f]{2}){1,512}/g,
  f = /^%[0-9A-Fa-f]{2}/;
function S6o(n) {
  if (!n.includes("%")) return [n, n];
  let r = new TextDecoder("utf-8", { fatal: !1, ignoreBOM: !0 });
  return [
    n.replace(i, (e, t) => {
      let o = t + e.length;
      return r.decode(s(e), { stream: f.test(n.slice(o, o + 3)) });
    }),
    n.replace(i, (e) => Array.from(s(e), (t) => String.fromCharCode(t)).join("")),
  ];
}
function s(n) {
  return Uint8Array.from(n.slice(1).split("%"), (r) => parseInt(r, 16));
}
export { RYr, hAa, vXs, yIn, gAa, S6o };
