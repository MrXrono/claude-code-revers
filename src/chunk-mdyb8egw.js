// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Xa } from "/$bunfs/root/chunk-09sg9z2y.js";
import { tI, Yie, XB, pEt, Kf, Fon, iLn } from "/$bunfs/root/chunk-146dcaqz.js";
import { nIa } from "/$bunfs/root/chunk-t4e3ct0t.js";
function K9(n, e) {
  let t = /^(\d{1,15})-/.exec(n)?.[1],
    r = /^(\d{1,15})-/.exec(e)?.[1];
  return t === void 0 || r === void 0 ? null : Number(t) - Number(r);
}
var m8e = /^\d{1,15}-[0-9a-f]{1,32}$/;
var A = 100;
function Kto(n) {
  return tI(d(n));
}
function d(n) {
  let e = n.normalize("NFC");
  return Array.from(e, (r) => (XB(r.codePointAt(0) ?? 0) ? " " : r))
    .join("")
    .replace(Yie, " ")
    .replace(F, " ")
    .replace(
      /[\u0300-\u036F\u0483-\u0489\u1AB0-\u1AFF\u1DC0-\u1DFF\u20D0-\u20F0\uA66F-\uA67D\uFE20-\uFE2F]/g,
      " ",
    );
}
function CFt(n, e) {
  let t = Array.from(d(n), (o) => {
    let i = o.codePointAt(0) ?? 0;
    return i <= 31 || (i >= 127 && i <= 159) ? " " : o;
  })
    .join("")
    .replace(/\s+/g, " ")
    .trim();
  if (t === "") return null;
  let r = Xa(t, e);
  return Kf((r === t ? t : `${r.trimEnd()}\u2026`).replace(Fon, iLn));
}
var F =
  /[\u20DD-\u20E4\u23FA\u25C9\u25CB\u25CE\u25CF\u25EF\u26AA\u26AB\u26AC\u29BE\u29BF\u2B24\u2B55\u2B58\u{1F534}\u{1F535}\u{1F785}-\u{1F78B}\u{1F7E0}-\u{1F7E4}]/gu;
function nYs(n) {
  return tI(p(n.normalize("NFC"), !1));
}
function Rod(n) {
  return p(n, !0);
}
function p(n, e) {
  let t = Array.from(n),
    r = [];
  for (let o = 0; o < t.length; o++) {
    let i = t[o],
      u = i.codePointAt(0) ?? 0,
      c = r.at(-1),
      s = c?.codePointAt(0),
      a = c === void 0 ? e : !/\s/u.test(c);
    if (u === 127988) {
      let l = nIa(t, o);
      if (l !== -1) {
        r.push(...t.slice(o, l + 1)), (o = l);
        continue;
      }
    }
    if (E(u)) {
      if (a && (s === void 0 || !g(s))) r.push(i);
      continue;
    }
    if (f(u)) {
      if (a && (s === void 0 || !f(s))) r.push(i);
      continue;
    }
    r.push(XB(u) || pEt.test(i) ? " " : i);
  }
  return r.join("");
}
function E(n) {
  return (
    (n >= 6155 && n <= 6157) ||
    n === 6159 ||
    (n >= 65024 && n <= 65039) ||
    (n >= 917760 && n <= 917999)
  );
}
function f(n) {
  return n === 8204 || n === 8205;
}
function g(n) {
  return f(n) || E(n);
}
function xod(n) {
  let e = Array.from(n.normalize("NFC"), (t) => (XB(t.codePointAt(0) ?? 0) ? " " : t)).join("");
  return tI(e.replace(Yie, " "));
}
function OS(n) {
  let e = Kto(n);
  if (e === null) return null;
  let t = Xa(e, A);
  return Kf((t === e ? e : `${t}\u2026`).replace(Fon, iLn));
}
export { K9, m8e, Kto, CFt, nYs, Rod, xod, OS };
