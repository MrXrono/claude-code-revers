// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Wo, It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { U2e, EDn, qne } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { fVe, Xue } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { ch, QYr, P4 } from "/$bunfs/root/chunk-x38cttzz.js";
import { LZe, _8 } from "/$bunfs/root/chunk-01c26d56.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
var B = "tengu_temporal_nautilus",
  N = "tengu_ticklish_cascade",
  h = new RegExp(`^(${Wo(_8)})?(\\t+)`, "gm"),
  C =
    "[\\t\\p{Zs}\\u2800\\uFFFC\\u{1D159}\\u{13441}\\u{13442}\\u{16910}\\p{Co}\\p{M}\\u1160-\\u11FF\\uD7B0-\\uD7FF]",
  F = new RegExp(`^((?:${Wo(_8)})? )(${C}+)`, "gmu"),
  I = /[^ ]/gu,
  p = /[\v\f\r\x1c-\x1e\u0085\u2028\u2029](?=[^\n])/g,
  O = 20,
  S = 65536,
  b = /[\p{Zs}\u2800]/gu;
function l() {
  return { furtherBreaks: O, inlineMarkChars: S, marksRanOut: !1 };
}
function Ple() {
  return X(B, { safe: !0 });
}
function A(n) {
  let r = n.charCodeAt(0);
  return (r >= 128 || r === 91) &&
    n.includes("[") &&
    QYr(ch(n).replace(U2e, "")).replace(b, " ").startsWith(_8)
    ? n.replace("[", "\uFFFD")
    : n;
}
function m(n, r) {
  let t = A(n);
  if (t.search(p) === -1) return [t];
  let e = "",
    o = 0,
    s = 0,
    i = LZe;
  for (let { index: a } of t.matchAll(p)) {
    let g = t.slice(o, a + 1),
      c = _(g),
      u = s === 0 || r.furtherBreaks > 0;
    if (s > 0 && (a >= fVe || (!u && r.inlineMarkChars <= 0))) {
      r.marksRanOut = !0;
      break;
    }
    if (c > i && i < LZe) (e = w(e)), (i = LZe);
    if (u && s > 0) r.furtherBreaks--;
    if (!u) r.inlineMarkChars -= _8.length;
    let R = u || c + _8.length > i;
    (e += `${g}${
      R
        ? `
`
        : ""
    }${_8}`),
      (i = R ? LZe : i - c - _8.length),
      s++,
      (o = a + 1);
  }
  let f = t.slice(o);
  if (_(f) > i && i < LZe) e = w(e);
  return `${e}${f}`.split(`
`);
}
function _(n) {
  return n.length > LZe ? n.length : qne(n).length + 7 * It(n, "\t");
}
function w(n) {
  return `${n.slice(0, -_8.length)}
${_8}`;
}
function E(n, r) {
  return n
    .split(`
`)
    .flatMap((t) => m(t, r))
    .join(`
`);
}
function $Ae(n, r = Ple()) {
  return r ? E(n, l()) : n;
}
function MZe(n, r = Ple(), t = ch) {
  if (!r) return P4(n, t(n));
  let e = l(),
    o = E(n, e);
  return e.marksRanOut || P4(n, t(n)) || (o !== n && P4(o, t(o)));
}
function k() {
  return X(N, { safe: !0 });
}
function d(n, r) {
  let t = qne(n);
  if (!k()) return t;
  return (
    t.slice(0, r) +
    t
      .slice(r)
      .replace(h, (e, o, s) => (o ?? "") + "  ".repeat(s.length))
      .replace(F, (e, o, s) => o + s.replace(I, EDn))
  );
}
function TSs(n) {
  return d(n, 0);
}
function Zhr(n, r) {
  return k() && TSs($Ae(n.replace(h, " "))).length > r;
}
function DZe(n) {
  return Xue(TSs(n));
}
function egr(n) {
  return Xue(d(n, 1));
}
function FVt(n) {
  if (!Ple()) return n;
  let r = l(),
    t = n.lines.flatMap((e) =>
      e.startsWith("+") ? m(e.slice(1), r).map((o) => `+${o}`) : [`${e.charAt(0)}${A(e.slice(1))}`],
    );
  return { ...n, lines: t, rowsBroken: !0 };
}
export { Ple, $Ae, MZe, TSs, Zhr, DZe, egr, FVt };
