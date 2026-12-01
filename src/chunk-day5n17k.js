// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rC } from "/$bunfs/root/chunk-km97xqf9.js";
import { o_ } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Vb } from "/$bunfs/root/chunk-2k2hej3w.js";
import { tin } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { My } from "/$bunfs/root/chunk-k6z046gp.js";
var _S = "MEMORY.md",
  g6 = 200,
  xEe = 25000,
  Oli = 4 * xEe,
  PXe = 200,
  CIe = 4096;
function FTt(t) {
  let r = t.trim();
  return {
    trimmed: r,
    lineCount:
      It(
        r,
        `
`,
      ) + 1,
    byteCount: r.length,
  };
}
function cI(t) {
  return Vb(t).toLowerCase();
}
function Yue(t) {
  let r = t?.lastIndexOf("/") ?? -1;
  if (t === void 0 || r <= 0) return "";
  let o = t.slice(0, r + 1);
  return o.split("/").some((e) => e.startsWith(".")) ? "" : o;
}
var Kjt =
    "This directory already exists \u2014 write to it directly with the Write tool (do not run mkdir or check for its existence).",
  Ili =
    "Both directories already exist \u2014 write to them directly with the Write tool (do not run mkdir or check for their existence).";
function vW(t) {
  let r = "";
  for (let o of tin(
    o_(
      t.replace(
        /\r\n?|[\u2028\u2029]/g,
        `
`,
      ),
    ),
  )) {
    let e = rC(o, 0),
      n = e !== 9 && e !== 10 && (e < 32 || (e >= 127 && e <= 159));
    r += n ? "\uFFFD" : o;
  }
  return r;
}
function q7(t) {
  return My(u(t));
}
function cns(t) {
  return Duo(t) || /[\p{Cc}\u2028\u2029]/u.test(t);
}
function Jsn(t) {
  return q7(t.replace(/[\t\n\r\u2028\u2029]/g, ""));
}
var yBa = new Set([8204, 8205, 65038, 65039]),
  i = /^[\p{Cf}\p{Co}\p{Cn}\p{Cs}\p{DI}]$/u;
function Duo(t) {
  let r = t.codePointAt(0);
  if (yBa.has(r) || r === 9 || r === 10 || r === 13) return !1;
  return i.test(t) || r < 32 || (r >= 127 && r <= 159);
}
var s =
  /(?![\u200c\u200d\ufe0e\ufe0f])[\0-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f\p{Cf}\p{Co}\p{Cn}\p{Cs}\p{DI}]/gu;
function u(t) {
  let r = t
    .replace(
      /\r\n?|[\u2028\u2029]/g,
      `
`,
    )
    .replace(s, "");
  return Buffer.from(r).toString();
}
export { _S, g6, xEe, Oli, PXe, CIe, FTt, cI, Yue, Kjt, Ili, vW, q7, cns, Jsn, yBa, Duo };
