// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { yui, qrs } from "/$bunfs/root/chunk-9vsf23pf.js";
import { ne, Sl, SF, Dw, mr, GS } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Eb, ho } from "/$bunfs/root/chunk-8tzrs4fz.js";
function Iw(e) {
  return ho(uJe(Dw(e)))
    .replace(/ {2,}/g, " ")
    .trim();
}
var g = /\x1b\[[\x30-\x3f]*[\x20-\x2f]*[\x40-\x7e]|\x1b[\]PX^_][^\x1b\x07]*(?:\x07|\x1b\\)/g,
  p = 4;
function uJe(e) {
  let n = e;
  for (let t = 0; t < p; t++) {
    let r = n.replace(g, "");
    if (r === n) break;
    n = r;
  }
  return n;
}
function gUe(e) {
  return uJe(Dw(e)).replace(/(?![\t\n\u200c\u200d])[\p{Cc}\p{Cf}\u2028\u2029]/gu, "");
}
function Xt(e, n = 160) {
  return yTe(
    Iw(u(e, n))
      .normalize("NFC")
      .replace(/[`\uff40\u02cb\u1fef\u2035]/g, "'")
      .replace(qrs, ""),
    n,
  );
}
var a = new RegExp(`[^\\S ]|[${Eb}]`, "u");
function TFn(e, n) {
  return e.length <= n && !a.test(e) && Xt(e, n) === e.replaceAll("`", "'");
}
function GAt(e, n = 2000) {
  let t = Iw(u(e, n));
  return t.length > n ? `${ne(t, n)}\u2026` : t;
}
function yTe(e, n = 2000) {
  return e.length > n ? `${ne(e, n)}\u2026` : e;
}
function Roe(e, n = 160) {
  let t = Dw(e)
    .replace(/[\p{Cc}\p{Cf}]/gu, (r) => (/\s/.test(r) ? r : ""))
    .replace(/\s+/g, " ")
    .trim();
  return t.length > n ? `${ne(t, n)}\u2026` : t;
}
function Xl(e, n = 300) {
  return Xt(e ?? "", n);
}
function nt(e, n = 300) {
  return Xt(e ?? "", n)
    .replace(yui, "")
    .replace(/[\u02bb\u02bc]/g, "\u2019")
    .replace(/"/g, "\u201D")
    .replace(/'/g, "\u2019")
    .replace(qrs, "");
}
function od(e, n) {
  let t = mr(GS(Dw(e).replace(/\s+/g, " ")))
    .normalize("NFC")
    .replace(yui, "'")
    .replace(/["\u02BB\u02BC]/g, "'")
    .replace(qrs, "")
    .trim();
  if (!t) return "";
  return `\u201C${n ? SF(t, n.head, n.tail, () => "\u2026") : t}\u201D`;
}
function zh(e) {
  let n = od(e)
    .replace(/[`\uff40\u02cb\u1fef\u2035]/g, "'")
    .replace(qrs, "");
  return n === ""
    ? "(no printable name)"
    : n === `\u201C${e}\u201D`
      ? n
      : `${n} (not its exact spelling)`;
}
function exd(e, n) {
  let t = od(e) || "\u201C\u201D";
  return t.length <= n ? t : od(e, { head: n - 3, tail: 0 });
}
function Eza(e, { head: n, tail: t }) {
  if (e.length <= n + t) return e;
  let r = n > 0 ? ne(e, n) : "",
    i = t > 0 ? Sl(e, t) : "",
    o = (r.match(/\u201C/g)?.length ?? 0) > (r.match(/\u201D/g)?.length ?? 0),
    s = i.indexOf("\u201D"),
    c = i.indexOf("\u201C"),
    l = s !== -1 && (c === -1 || s < c);
  return `${r}${o === l ? "\u2026" : o ? "\u2026\u201D\u2026" : "\u2026\u201C\u2026"}${i}`;
}
function u(e, n) {
  let t = ne(e, n * 8);
  if (t.length === e.length) return t;
  let r = /\x1b(?:[\]PX^_][^\x1b\x07]*\x1b?|\[[\x30-\x3f]*[\x20-\x2f]*)$/.exec(t);
  if (r === null) return t;
  let i = e.slice(r.index);
  return (
    i[1] === "["
      ? /^\x1b\[[\x30-\x3f]*[\x20-\x2f]*[\x40-\x7e]/.test(i)
      : /^\x1b[\]PX^_][^\x1b\x07]*(?:\x07|\x1b\\)/.test(i)
  )
    ? t.slice(0, r.index)
    : t;
}
function mU(e, { isComposed: n } = {}) {
  let t = d(e);
  return n?.(e) ? GAt(t, 2000) : Xt(t, 500);
}
export { Iw, uJe, gUe, Xt, TFn, GAt, yTe, Roe, Xl, nt, od, zh, exd, Eza, mU };
