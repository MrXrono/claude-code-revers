// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { U_e, Pfe } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Ff } from "/$bunfs/root/chunk-2k2hej3w.js";
import { dJl } from "/$bunfs/root/chunk-hhwe9pcj.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
var d =
    /^(?:product|surface|routine|purpose|task|channel|ui)[:_]|^config:(?:claude-(?!code)|review-|oncall-|restricted-)|^workflow-|-child$|-intent$|cowork(?!-warm-start$)|hearth|chat|conversation|(?:hub|creator|discord)-lineage|lineage-(?:slack|teams)/,
  f = /^(?:ui:(?:pinned|thinking-titles)|client-conversation:[0-9a-f-]{36})$/,
  m = new Set(["9058f79c893a", "83c4585d8c13", "d1068beeb96a", "8f7c98908b68"]);
function hzr(t) {
  let e = t.trim().toLowerCase();
  return (
    !e.startsWith(dJl) &&
    !f.test(e) &&
    (d.test(e) || m.has(po(e.replace(/^(?:config:)?([a-z]*).*$/s, "$1"))))
  );
}
var A =
    /(?<![\p{L}\p{N}])(?=[\p{L}\p{N}]*\p{N})(?=[\p{L}\p{N}]*\p{Lu})(?=[\p{L}\p{N}]*\p{Ll})[\p{L}\p{N}]{20,}|[0-9a-fA-F]{8}-[0-9a-fA-F-]{27}[\p{L}\p{N}]*/gu,
  h = /(?:session|cse)(?:vrtx|bdrk)?(?:staging|local)?01[\p{L}\p{N}]{22}|local[0-9a-f]{32}/iu,
  O = /(?=01([^0OIl]{22}))/gu,
  I = /(?:s_*e_*s_*s_*i_*o_*n|c_*s_*e)_/gi,
  N = /(?=(?:session|cse)(?:vrtx|bdrk)?(?:staging|local)?01(.{22}))/giu,
  p = `(?![({\uFF08\uFF5B${Pfe("<")}\\p{Quotation_Mark}])\\p{Ps}`,
  u = `(?![)}\uFF09\uFF5D${Pfe(">")}\\p{Quotation_Mark}])\\p{Pe}`,
  L = new RegExp(p, "gu"),
  P = new RegExp(u, "gu"),
  S = new RegExp(`${p}(?:(?!${u}).)*`, "gsu"),
  _ = new RegExp(`(?![\u2500-\u250B\u254C-\u2551\u2574-\u257F])[${U_e}]`, "gu"),
  a = /[^\P{Ps}({\uFF08]/u,
  b = /[^\P{Pe})}\uFF09]/u,
  g =
    /(?:session|cse)_(?:vrtx_|bdrk_)?(?:staging_|local_)?01[1-9a-z]{22}|local_[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}/i;
function c(t) {
  return Ff(t).replace(/(?!\s)[\p{Default_Ignorable_Code_Point}\p{M}\p{C}]/gu, "");
}
function r(t, e) {
  let o = c(t).replace(/[^\p{L}\p{N}]/gu, "");
  return h.test(o) || [...o.matchAll(O)].some(([, s = ""]) => U([...s], i) >= e);
}
function T(t) {
  let e = c(t)
      .replace(/\p{Pc}/gu, "_")
      .replace(/[^\p{L}\p{N}_]/gu, ""),
    o = e.replaceAll("_", ""),
    s = e
      .replace(I, "$& ")
      .replaceAll("_", "")
      .replace(/ (?:vrtx|bdrk|staging|local)+/gi, " ");
  return (
    g.test(t) ||
    /local[0-9a-f]{32}/i.test(o) ||
    [...s.matchAll(/(?= (?:01 *)+((?:[^0OIl ] *){22}))/gu)].some(
      ([, n = ""]) => U([...n], i) >= 2,
    ) ||
    [...o.matchAll(N)].some(([, n = ""]) => !/[0OIl]/.test(n) && U([...n], i) >= 5)
  );
}
function i(t) {
  return /\p{Lu}/u.test(t);
}
var E = "(title not shown: it holds an id)";
function $Ge(t) {
  let e = c(t),
    o = e.replace(A, "\u2026");
  if (T(o)) return E;
  let s = (o === e ? t : o).replace(L, "(").replace(P, ")").replace(_, "|");
  return Dfa(s)
    ? s
        .replace(/\p{Quotation_Mark}/gu, "'")
        .replace(/\p{Ps}/gu, "(")
        .replace(/\p{Pe}/gu, ")")
    : s;
}
function gzr(t) {
  return t.replace(
    /[\p{Quotation_Mark}\u2033\u2034\u2036\u2037\u02BA\u02EE\u02DD\u3003\u05F4\u275D\u275E]/gu,
    "'",
  );
}
function oJl(t) {
  return t === E || t.includes("\u2026");
}
function Mfa(t) {
  let e = t.search(a);
  return e !== -1 && g.test(c(t.slice(e)));
}
function Dfa(t) {
  return [t, t.replace(_, "\u300C")].some(k);
}
function k(t) {
  let e = t.search(a);
  if (e === -1) return !1;
  let o = t.slice(e),
    s = o.split(b);
  return (
    r(o, 1 / 0) ||
    o.split(/\s+/).some((n) => r(n, 5)) ||
    o.match(S)?.some((n) => r(n, 2)) ||
    s.some((n, R) => {
      let l = n.search(a);
      return (l !== -1 || R < s.length - 1) && r(n.slice(Math.max(l, 0)), 2);
    })
  );
}
export { hzr, $Ge, gzr, oJl, Mfa, Dfa };
