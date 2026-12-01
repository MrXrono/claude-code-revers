// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Kz } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { uu } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { mJs, $9e, qa } from "/$bunfs/root/chunk-x38cttzz.js";
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Oni } from "/$bunfs/root/chunk-146dcaqz.js";
import { wns } from "/$bunfs/root/chunk-bsm28qf6.js";
import { F1, Wet } from "/$bunfs/root/chunk-8b9xgh1a.js";
import { AAn, CAn, LYl } from "/$bunfs/root/chunk-1t400mez.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { dd } from "/$bunfs/root/chunk-789n3rpq.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { basename as B } from "path";
var O = 8,
  $Tr = 120,
  I = 40,
  DTl = I + O,
  LTl = $Tr + O,
  v = (1 + mJs) * 2,
  HRs = 400,
  g = "  ",
  E = '" +',
  jet = "* ",
  UTr = `${jet}Name may use look-alike characters.`,
  W = "sent as ",
  F = `${g}outside this session's folders`;
function BWi(t) {
  return t === F || t === `${F}.`;
}
var X =
    /[\u1735\u2041\u2044\u2215\u22F0\u22F1\u233F-\u2342\u2571\u27CB\u29F6-\u29F8\u2AFB\u2AFD\u2E17\u2E4A\u2E5D\u2F03\u3033-\u3035\u31CF\u31D2\u31D3\uA718\uFF9E\uFF9F\uFFFD\u{16FE4}\u{1D23A}\u{1F67C}\u{1F67D}\u{1FBA0}-\u{1FBA3}]/u,
  Y = /[\u3099\u309A]/,
  Z = /\p{Script=Latin}/u,
  x = /\p{M}/u,
  K = [
    /\p{Script=Arabic}/u,
    /\p{Script=Armenian}/u,
    /\p{Script=Bengali}/u,
    /\p{Script=Cyrillic}/u,
    /\p{Script=Devanagari}/u,
    /\p{Script=Ethiopic}/u,
    /\p{Script=Georgian}/u,
    /\p{Script=Greek}/u,
    /\p{Script=Gujarati}/u,
    /\p{Script=Gurmukhi}/u,
    /\p{Script=Hangul}/u,
    /\p{Script=Han}/u,
    /\p{Script=Hebrew}/u,
    /\p{Script=Hiragana}/u,
    /\p{Script=Katakana}/u,
    /\p{Script=Kannada}/u,
    /\p{Script=Khmer}/u,
    /\p{Script=Lao}/u,
    /\p{Script=Latin}/u,
    /\p{Script=Malayalam}/u,
    /\p{Script=Myanmar}/u,
    /\p{Script=Oriya}/u,
    /\p{Script=Sinhala}/u,
    /\p{Script=Tamil}/u,
    /\p{Script=Telugu}/u,
    /\p{Script=Thaana}/u,
    /\p{Script=Thai}/u,
    /\p{Script=Tibetan}/u,
  ],
  J = new RegExp(
    `(?![\\p{Script=Common}\\p{Script=Inherited}${K.map((t) => t.source).join("")}])\\p{L}`,
    "u",
  ),
  q = "\xAA\xBA",
  _ = /^(?:(?=\p{L})\p{Script=Latin}\p{M}*)+$/u,
  Q = /(?=\p{L})\p{Script=Latin}/u,
  C = /\p{Nd}/u,
  V = /[\p{L}\p{M}\p{Nd}]/u,
  y = /(?![\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}])\p{L}/u,
  h = /^\p{L}/u,
  w = /\p{Lm}/u,
  nt = /\p{Script=Common}/u,
  b = /[\p{Script=Latin}\p{Script=Common}]/u,
  T = /[\uff21-\uff3a\uff41-\uff5a]/,
  P = /[\uff10-\uff19]/,
  j = [
    /\p{Script=Cyrillic}/u,
    /\p{Script=Greek}/u,
    /\p{Script=Armenian}/u,
    /\p{Script=Cherokee}/u,
    /\p{Script=Coptic}/u,
    /\p{Script=Lisu}/u,
  ],
  et =
    /(?!\p{Script=Inherited})[\p{scx=Arabic}\p{scx=Hebrew}\p{scx=Syriac}\p{scx=Thaana}\p{scx=Nko}\p{scx=Samaritan}\p{scx=Mandaic}\p{scx=Adlam}\p{scx=Hanifi_Rohingya}\p{scx=Yezidi}\u{10800}-\u{10FFF}\u{1E800}-\u{1EFFF}]/u,
  z = "\u0131",
  rt =
    /^(?:[\p{L}\p{N}][\p{L}\p{M}]*|[\p{P}\p{S}]|\p{Extended_Pictographic}\p{Emoji_Modifier}?|\p{Regional_Indicator}{2})$/u;
function HTl(t) {
  let r = Math.min($Tr, t - O);
  return r < I ? void 0 : r;
}
function BTr(t, r) {
  let { rows: u, isMarked: c } = N(t, r);
  return u.length + (c ? 1 : 0) <= F1;
}
function jWi(t) {
  return N(t, $Tr).isMarked;
}
function D(t) {
  return A("", t, "", I)
    .map((r) => r.trimStart())
    .join(" ");
}
function NTl(t, r, u, c, o) {
  let { rows: i, isMarked: s } = N(
      [...t.filter((S) => S.outside === !0), ...t.filter((S) => S.outside !== !0)],
      u,
    ),
    [n] = t,
    a = t.length === 1 && n !== void 0 && !s ? M(R(n.sentAs ?? B(CAn(n.path)))) : "",
    l =
      t.length !== 1
        ? `copies of ${t.length} files`
        : a === "" || Wet(a) > u
          ? "a copy of 1 file"
          : `a copy of ${D(a)}`,
    e = U(t, (S) => S.outside === !0),
    p = e === 0 ? "" : ` (${t.length === 1 ? "" : `${e} `}outside this session's folders)`,
    d = D(WWi(r)),
    f = [
      ...(o === void 0 ? [] : [`connector ${o}`]),
      ...(c === void 0 ? [] : [`Claude account ${AAn(c)}`]),
    ];
  return [
    `${[
      `Allowing this sends ${l}${p} through Anthropic`,
      `to ${d}, a third-party app. Its terms and privacy policy apply.${f.length === 0 ? "" : ` (${f.join(", ")})`}`,
      ...i,
    ].join(`
`)}.`,
    ...(s ? [UTr] : []),
  ].join(`
`);
}
var st = "Asked once per app on this computer; then the tool's setting decides.",
  it = 6;
function FTl(t, r) {
  let u = t.split(`
`),
    c = [...u.slice(0, 2), st].join(`
`);
  return u.length > F1 + 1 ||
    It(
      uu(c, r, { trim: !0, hard: !0 }),
      `
`,
    ) +
      1 >
      it
    ? void 0
    : [c, ...u.slice(2)].join(`
`);
}
function $Tl(t) {
  return t
    .split(`
`)
    .some(BWi);
}
function WWi(t) {
  return AAn(t).replace(/['`]{2,}/g, Kz);
}
function UTl(t) {
  return typeof t === "string" &&
    t.length <= 100 &&
    /^(?!.*['`]{2})[\w.!#$%&'*+/=?^`{|}~-]+@[A-Za-z0-9.-]+$/.test(t)
    ? t
    : void 0;
}
function BTl(t) {
  return G(t)?.written;
}
function jTl(t) {
  return G(t)?.liesAt;
}
function G(t) {
  let r = t
      .split(`
`)
      .slice(2),
    u = r.at(-1) === UTr,
    c = u ? r.slice(0, -1) : r,
    o = [],
    i = [],
    s = !1;
  for (let n = 0; n < c.length; n++) {
    let a = L(c, n);
    if (!a.startsWith(jet)) continue;
    s = !0;
    let l = a.startsWith(`${jet}the file at "`),
      e = a.startsWith(`${jet}${W}"`);
    if (!l && !e && !a.startsWith(`${jet}"`)) return;
    while (a.endsWith(E)) {
      if ((n++, c[n]?.startsWith(`${g}"`) !== !0)) return;
      a = `${a.slice(0, -E.length)}${L(c, n).slice(g.length + 1)}`;
    }
    let p = tt(a.slice(a.indexOf('"'), a.lastIndexOf('"') + 1), !1);
    if (typeof p !== "string") return;
    (l || e ? i : o).push(p);
  }
  return u === s ? { written: o, liesAt: i } : void 0;
}
function N(t, r) {
  let u = t.map((s) => ({
      written: CAn(s.path),
      lies: LYl(s.path, cn(s.realPath)) ? s.realPath : void 0,
      size: wn(s.size),
      outside: s.outside === !0,
      sentAs: s.sentAs,
    })),
    c = u.flatMap(({ written: s, lies: n }) => (n === void 0 ? [s] : [s, n])),
    o = new Map($9e(c, R).map((s, n) => [c[n], M(s)])),
    i = new Set([...c, ...u.flatMap(({ sentAs: s }) => (s === void 0 ? [] : [s]))].filter(ot));
  return {
    rows: u.flatMap(({ written: s, lies: n, size: a, outside: l, sentAs: e }) => [
      ...A(i.has(s) ? jet : "", o.get(s), ` (${a})`, r),
      ...(n === void 0 ? [] : A(`${i.has(n) ? jet : g}the file at `, o.get(n), "", r)),
      ...(e === void 0 ? [] : A(`${i.has(e) ? jet : g}${W}`, M(R(e)), "", r)),
      ...(l ? [F] : []),
    ]),
    isMarked: i.size > 0,
  };
}
function M(t) {
  return t.replace(/[<>&`]|'{2,}/g, Kz);
}
function R(t) {
  let { letters: r, isCodedForLooks: u } = H(t),
    c = `"${r
      .map((o, i) => {
        let s = o.normalize("NFKC"),
          n = `${o}${s}`;
        return !et.test(o) &&
          !u[i] &&
          rt.test(o) &&
          Wet(o) <= v &&
          ie(o) > 0 &&
          !Y.test(s) &&
          !n.includes("/") &&
          !X.test(n) &&
          Oni(n) === n &&
          Array.from(dd().segment(`"${o}"`)).length === 3
          ? o
          : o === '"' || o === "\\"
            ? `\\${o}`
            : Oni(o, " ").replace(/[^ -~]/gu, Kz);
      })
      .join("")}"`;
  return qa(c).text === c ? c : AAn(t);
}
function H(t) {
  let r = Array.from(dd().segment(t), ({ segment: i }) => i),
    u = r.map((i) => {
      let s = String.fromCodePoint(i.codePointAt(0) ?? 0);
      if (Z.test(s)) return 0;
      let n = j.findIndex((a) => a.test(s));
      return n === -1 ? void 0 : n + 1;
    }),
    c = r.map(
      (i, s) =>
        u[s] === 0 &&
        i !== z &&
        Object.hasOwn(wns.table, String.fromCodePoint(i.codePointAt(0) ?? 0)),
    ),
    o = 0;
  while (o < r.length) {
    let i = o;
    while (i < r.length && h.test(r[i])) i++;
    if (new Set(u.slice(o, i).filter((n) => n !== void 0)).size > 1) {
      for (let n = o; n < i; n++) if (u[n] !== void 0 && u[n] !== 0) c[n] = !0;
    }
    o = Math.max(i, o + 1);
  }
  return { letters: r, scripts: u, isCodedForLooks: c };
}
function ot(t) {
  let { letters: r, scripts: u, isCodedForLooks: c } = H(t);
  if (
    c.includes(!0) ||
    J.test(t) ||
    r.some((o, i) => u[i] !== void 0 && h.test(o) && x.test(o.normalize("NFC")))
  )
    return !0;
  return t.split(/[\\/]/).some((o) => {
    let i = Array.from(o, (e) => {
      let p = C.test(e),
        d = e.codePointAt(0) ?? 0,
        f = 0;
      while (p && C.test(String.fromCodePoint(d - f - 1))) f++;
      return { character: e, reading: ut(e), digit: p ? f % 10 : void 0 };
    });
    if (
      !i.some(({ reading: e }) => y.test(e)) &&
      i.some(({ character: e, reading: p }) => p !== e && _.test(p))
    )
      return !0;
    if (
      j.some((e) => {
        let p = i.filter(({ character: d }) => e.test(d) && h.test(d) && !w.test(d));
        return p.length > 0 && p.every(({ reading: d }) => _.test(d));
      })
    )
      return !0;
    let s = [],
      n = [s];
    for (let e of i)
      if (V.test(e.character) && !y.test(e.reading)) s.push(e);
      else (s = []), n.push(s);
    let a = new Set();
    for (let e of n) {
      let p = e.filter(({ character: f, reading: m }) => Q.test(m) && b.test(f)),
        d = e.filter(({ digit: f }) => f !== void 0);
      if (p.length > 0) {
        let f = p.every(({ character: m }) => T.test(m));
        if (d.some(({ character: m }) => m > "\x7F" && !(f && P.test(m)))) return !0;
      } else if (d.every(({ character: f, digit: m }) => m === 0 && !nt.test(f)))
        for (let { character: f } of d) a.add(f);
    }
    if (
      Array.from(a).some((e) => {
        let p = K.find((d) => d.test(e));
        return (
          p === void 0 ||
          !i.some(
            ({ character: d, digit: f }) =>
              p.test(d) && ((h.test(d) && !w.test(d)) || (f ?? 0) > 0),
          )
        );
      })
    )
      return !0;
    let l;
    for (let e of i) {
      if (x.test(e.character)) continue;
      let p = _.test(e.reading) && b.test(e.character);
      if (
        p &&
        l !== void 0 &&
        (e.reading !== e.character || l.reading !== l.character) &&
        !(T.test(e.character) && T.test(l.character))
      )
        return !0;
      l = p ? e : void 0;
    }
    return i.some(
      ({ character: e, reading: p, digit: d }) => d !== void 0 && p !== e && !P.test(e),
    );
  });
}
function ut(t) {
  if (t <= "\x7F" || q.includes(t)) return t;
  return k(t) ?? Array.from(t.normalize("NFKC"), (r) => k(r) ?? r).join("");
}
function k(t) {
  let [r = "", ...u] = t.normalize("NFD");
  return r !== z && Object.hasOwn(wns.table, r) ? `${wns.table[r]}${u.join("")}` : void 0;
}
function A(t, r, u, c) {
  let o = r.lastIndexOf('"'),
    i = r.slice(1, o),
    s = i
      .split(/(\\u[0-9a-f]{4}|\\.)/)
      .flatMap((f, m) => (m % 2 === 1 ? [f] : Array.from(dd().segment(f), ({ segment: S }) => S))),
    n = [],
    a = `${t}"`,
    l = "",
    e = Wet(i) + 1;
  for (let f of s) {
    let m = Wet(a) + Wet(l);
    if (l !== "" && m + e > c - 1 && m + Wet(f) + Wet(E) > c - 1)
      n.push(`${a}${l}${E}`), (a = `${g}"`), (l = "");
    (l += f), (e -= Wet(f));
  }
  let p = `${a}${l}"`,
    d = `${r.slice(o + 1)}${u}`;
  return d !== "" && Wet(p) + Wet(d) > c - 1
    ? [...n, p, `${g}${d.trimStart()}`]
    : [...n, `${p}${d}`];
}
export { $Tr, DTl, LTl, HRs, jet, UTr, BWi, HTl, BTr, jWi, NTl, FTl, $Tl, WWi, UTl, BTl, jTl };
