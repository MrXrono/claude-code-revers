// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne, Co, It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { vGt } from "/$bunfs/root/chunk-8tzrs4fz.js";
import {
  T7e,
  fXr,
  U2e,
  Eye,
  n_d,
  qne,
  A7e,
  son,
  n8o,
  Ot,
  Ei,
} from "/$bunfs/root/chunk-t4e3ct0t.js";
import { pVe, nAd, Ya, Xue } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { n1t, BOe, eJr } from "/$bunfs/root/chunk-yjbr952y.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
function Rso(e, n) {
  if (n === e.text) return e;
  return Array.isArray(e.citations) && e.citations.some(hn)
    ? { ...e, text: n, citations: e.citations.filter((t) => !hn(t)) }
    : { ...e, text: n };
}
function hn(e) {
  return typeof e === "object" && e !== null && "span_start" in e;
}
var F6o = "tengu_salt_marsh",
  xn = ["cc-memory", "cc_memory", "ccmemory", "CC-MEMORY", "CC_MEMORY", "CCMEMORY"],
  kn = `(?:${xn.join("|")})`,
  ur = `(?:${xn.flatMap((e) => Array.from(e, (n, t) => e.slice(0, t + 1))).join("|")})`,
  Tn = "[^>]{0,1024}",
  Q = new RegExp(`</?${kn}(?=[\\s/>])${Tn}>`, "g"),
  cr = new RegExp(`</?(?:${kn}(?![^\\s/>])${Tn}|${ur})$`),
  bn = /\bfilenames="([^"]*)"/i;
function ow(e) {
  return e.replace(Q, "");
}
function $6o(e) {
  return ow(e).replace(cr, "");
}
function Yud(e) {
  let n = [...e.matchAll(Q)],
    t = n.filter((s) => !s[0].startsWith("</")),
    r = t.reduce((s, a) => s + a[0].length, 0),
    i = t.map((s) => s[0].match(bn)),
    { taggedContentChars: o } = n.reduce(
      (s, a) => {
        if (!a[0].startsWith("</"))
          return s.openAt === null
            ? { taggedContentChars: s.taggedContentChars, openAt: a.index + a[0].length }
            : s;
        if (s.openAt === null) return s;
        return { taggedContentChars: s.taggedContentChars + (a.index - s.openAt), openAt: null };
      },
      { taggedContentChars: 0, openAt: null },
    );
  return {
    text: e.replace(Q, ""),
    openTagCount: t.length,
    closeTagCount: n.length - t.length,
    taggedContentChars: o,
    memoryFileCount: i.reduce(
      (s, a) => s + (a === null ? 0 : U((a[1] ?? "").split(","), (l) => l.trim() !== "")),
      0,
    ),
    missingFilenamesAttr: i.some((s) => s === null),
    openTagCharsBucket: r === 0 ? 0 : 2 ** Math.ceil(Math.log2(r)),
  };
}
var Be = 300;
function mn(e) {
  let n = e.length > Be,
    t = $6o(ne(e, Be)).trim();
  return { sentence: n ? `${t}\u2026` : t, cut: n };
}
var dr = 32;
function Xud(e, n) {
  let t = [...e.matchAll(Q)]
      .filter((i) => !i[0].startsWith("</"))
      .flatMap((i) => En(i[0]))
      .slice(0, dr)
      .map(n),
    r = U(t, (i) => i.resolved);
  return {
    resolved: r,
    unknown: t.length - r,
    read: U(t, (i) => i.read),
    written: U(t, (i) => i.written),
    injectedBody: U(t, (i) => i.injection === "body"),
    surfaced: U(t, (i) => i.injection === "surfaced"),
    listed: U(t, (i) => i.injection === "listed"),
  };
}
function En(e) {
  let n = e.match(bn);
  if (n === null) return [];
  return (n[1] ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter((t) => t !== "");
}
function Jud(e) {
  let n = [],
    t = null,
    r = [];
  for (let i of e.matchAll(Q)) {
    if (!i[0].startsWith("</")) {
      if (t === null) (t = i.index + i[0].length), (r = En(i[0]));
      continue;
    }
    if (t === null) continue;
    let { sentence: o, cut: s } = mn(e.slice(t, i.index));
    if (o !== "" && o !== "\u2026") n.push({ sentence: o, filenames: r, incomplete: s });
    t = null;
  }
  if (t !== null) {
    let { sentence: i } = mn(e.slice(t, t + Be + 1));
    if (i !== "" && i !== "\u2026") n.push({ sentence: i, filenames: r, incomplete: !0 });
  }
  return n;
}
function iUt(e) {
  let n = e.map((t) => {
    if (t.type === "text") return Rso(t, ow(t.text));
    if (t.type === "thinking") {
      let r = ow(t.thinking);
      return r === t.thinking ? t : { ...t, thinking: r };
    }
    return t;
  });
  return n.every((t, r) => t === e[r]) ? e : n;
}
var fr = /<(commit_analysis|context|function_analysis|pr_analysis)>/g;
function uJs(e) {
  if (!e.includes("<")) return e;
  let n = "",
    t = 0,
    r = new Set();
  for (let { 1: i, index: o } of e.matchAll(fr)) {
    let s = `</${i}>`;
    if (o < t || r.has(s)) continue;
    let a = e.indexOf(s, o);
    if (a === -1) {
      r.add(s);
      continue;
    }
    if (
      ((n += e.slice(t, o)),
      (t = a + s.length),
      e[t] ===
        `
`)
    )
      t++;
  }
  return ow(n + e.slice(t));
}
var pr = /\s/,
  gr = /\p{S}|\p{P}/u;
function g(e, n) {
  return n >>> 0 < e.length ? e.charCodeAt(n) : -1;
}
function S(e, n) {
  return n < e.length ? e.codePointAt(n) : -1;
}
var hr =
  "22222222200000222222222222222222011111111111111122222222221111111222222222222222222222222221111112222222222222222222222222211112";
function ce(e) {
  return e < 128 ? hr.charCodeAt(e) - 48 : mr(e);
}
function de(e) {
  return e !== -1 && ce(e) === 1;
}
function F(e) {
  return e !== -1 && ce(e) === 0;
}
function H(e) {
  return e === 10 || e === 13 || e === 8232 || e === 8233;
}
function mr(e) {
  let n = String.fromCodePoint(e);
  if (pr.test(n)) return 0;
  return gr.test(n) ? 1 : 2;
}
var xr = /[\t ]*/y,
  kr = /\s*/y,
  Tr = / {0,3}/y,
  br = /[\u2028\u2029\n\r]/g;
function k(e, n, t) {
  let r = n;
  for (; g(e, r) === t; r++);
  return r;
}
function G(e, n) {
  return Math.max(n, d(xr, e, n));
}
function C(e, n) {
  return Math.max(n, d(kr, e, n));
}
function _(e, n) {
  return Math.max(n, d(Tr, e, n));
}
function d(e, n, t) {
  return ((e.lastIndex = t), e.test(n) ? e.lastIndex : -1);
}
function E(e, n, t) {
  let r = t;
  for (let i; (i = d(e, n, r)) > r; ) r = i;
  return r;
}
function m(e, n, t) {
  let r = d(e, n, t);
  return r === -1 ? n.length : r - 1;
}
function x(e, n) {
  let t = e.indexOf(
    `
`,
    n,
  );
  return t < 0 ? e.length : t;
}
function P(e, n) {
  return m(br, e, n);
}
function O(e, n) {
  return n >= e.length || e.charCodeAt(n) === 10;
}
function fe(e, n) {
  let t = e.length;
  for (; g(e, t - 1) === n; t--);
  return e.slice(0, t);
}
function K(e) {
  let n = "",
    t = 0;
  for (let r = e.indexOf("\\"); r >= 0; r = e.indexOf("\\", r + 2))
    if (de(S(e, r + 1))) (n += e.slice(t, r)), (t = r + 1);
  return n + e.slice(t);
}
var he = ["script", "pre", "style", "textarea"],
  Pe =
    " address article aside base basefont blockquote body caption center col colgroup dd details dialog dir div dl dt fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hr html iframe legend li link main menu menuitem meta nav noframes ol optgroup option p param search section summary table tbody td tfoot th thead title tr track ul ",
  An = `<(?:!--|${he.join("|")}|/?(?:${Pe.trim().replaceAll(" ", "|")})(?:[
 >]|/>))`,
  Ln = new RegExp(
    String.raw` {0,3}<(?:!--|(?:${he.join("|")})[\s>]|/?(?:${Pe.trim().replaceAll(" ", "|")})(?:[\n >]|/>))`,
    "iy",
  ),
  Er = /\s+[:A-Z_][-.:\w]*(?:\s*=\s*(?:[^\s"'<=>`]+|'[^']*'|"[^"]*"))?/iy,
  yr = / +[:A-Z_][-.:\w]*(?: *= *(?:[^\s"'<=>`]+|'[^\n']*'|"[^\n"]*"))?/iy,
  Ar = /\s*\/?>/y,
  Lr = / *\/?>/y,
  Rr = new RegExp(`^(?:${he.join("|")})`),
  wr = /\s*>/y,
  Sr = /[A-Z][-\w]*/iy,
  _r = /[\n >]|\/>/y,
  Mr = /\n[\t\n ]*\n/g;
function Rn(e) {
  let n = _(e, 0);
  if (g(e, n) !== 60) return -1;
  let t = n + 1,
    r = g(e, t);
  if (r === 63) return v(e, pe(e, "?>", t + 1));
  if (r === 33) {
    if (e.startsWith("--", t + 1)) return v(e, x(e, pe(e, "-->", t + 1)));
    if (ge(e, t + 1) > t + 1) return v(e, pe(e, ">", t));
    return e.slice(t + 1, t + 8).toUpperCase() === "[CDATA[" ? v(e, pe(e, "]]>", t + 8)) : -1;
  }
  let i = r === 47,
    o = i ? t + 1 : t,
    s = ge(e, o),
    a = e.slice(o, s).toLowerCase(),
    l = g(e, s);
  if (Rr.test(a)) return !i && he.includes(a) && (l === 62 || F(l)) ? Ir(e, a, s) : -1;
  if (Pe.includes(` ${a} `) && d(_r, e, s) !== -1) return yn(e, s + 1);
  if (a === "") return -1;
  let u = i ? d(wr, e, s) : d(Lr, e, E(yr, e, s));
  return u !== -1 && O(e, G(e, u)) ? yn(e, u) : -1;
}
function wn(e, n) {
  return d(Ar, e, E(Er, e, n));
}
function ge(e, n) {
  return Math.max(n, d(Sr, e, n));
}
function pe(e, n, t) {
  let r = e.indexOf(n, t);
  return r === -1 ? e.length : r + n.length;
}
function v(e, n) {
  return k(e, n, 10);
}
function yn(e, n) {
  let t = d(Mr, e, n);
  return t === -1 ? e.length : t;
}
function Ir(e, n, t) {
  let r = `</${n}>`;
  for (let i = e.indexOf("</", t); i !== -1; i = e.indexOf("</", i + 2))
    if (e.slice(i, i + r.length).toLowerCase() === r) return v(e, x(e, i));
  return e.length;
}
var Sn = String.raw`(?:-[\t ]*-[\t ]*-[-\t ]*|_[\t ]*_[\t ]*_[_\t ]*|\*[\t ]*\*[\t ]*\*[*\t ]*)(?![^\n])`,
  _n = String.raw`#{1,6}(?!\S)`,
  me = new RegExp(`^ {0,3}${Sn}
*`),
  Mn = new RegExp(`^ {0,3}${_n}.*(?![^
])
*`),
  In = /^[^\n]+/,
  xe = /^(?:[\t\n ]*$|[\t ]*\n(?:[\t\n ]*\n)?)/,
  V = /\n[\t ]*$/,
  ke = /^ {0,3}>/,
  Cn = /^ {0,3}(?:\d{1,9}[).]|[-+*])(?:[\t ][^\n]+)?(?![^\n])\n?/,
  De = new RegExp(
    ` {0,3}(?:>|[-+*] |1[).] |${_n}|\`{3,}[^
\`]*
|~~~[^
]*
|${Sn})| *
|${An}`,
    "y",
  ),
  Cr = / {0,3}(?:`{3,}(?![^\n`]*`)|~{3,})/y,
  Or = /\n {0,3}(?=[`~])/g,
  Nr = /[`~]* *(?![^\n])/y,
  On = / {0,3}>/y,
  Br = /[\t ]*(?![^\n])| {0,3}(?:\d{1,9}[).]|[-+*])(?:[\t ][^\n]|\n)/y,
  Pr = / {0,3}(?:\d{1,9}[).]|[-+*]|`{3,}[^\n`]*|~~~[^\n]*)$/y,
  Nn = / {0,3}\t| {4}/y,
  Dr = / {0,3}(?:-+|=+) *(?![^\n])\n*/y,
  Fr = /[^\S\n]*\n/y,
  $r = / *[^\n ].*\n/y,
  Wr = / {0,3}(?:\| *)?(?=:?-)/y,
  Ur = /:?-+:? *\| */y,
  Hr = /[- ]*[:|]/y,
  Gr = /(?::?-+:? *)?(?![^\n])/y,
  Kr = /(?![-+*] |\d{1,9}[).] | {0,3}(?:[\t#>]|```|~~~|<[^\n>]+>\n)| {4}).*\n/y,
  jr = /[\t\n ]*$|[\t\n ]*\n|/y;
function Te(e) {
  let n = -1;
  for (let t = 0; ; t = n) {
    let r = d(Nn, e, t);
    if (r === -1 || O(e, r)) return n;
    let i = x(e, r);
    n = i < e.length ? d(jr, e, i + 1) : i;
  }
}
function U6o(e) {
  return d(Cr, e, 0);
}
function KYr(e, n) {
  let t = e.slice(0, n).trimStart(),
    r = n;
  while ((r = d(Or, e, r)) !== -1)
    if (e.startsWith(t, r) && d(Nr, e, r + t.length) !== -1)
      return (
        e.lastIndexOf(
          `
`,
          r,
        ) + 1
      );
  return -1;
}
function be(e) {
  let n = U6o(e);
  if (n === -1) return -1;
  let t = KYr(e, n);
  return t === -1 ? e.length : x(e, t);
}
function Fe(e) {
  let n = $e(e);
  return n < 0 ? -1 : Pn(e, n);
}
function $e(e) {
  let n = 0;
  for (let t; (t = d(Kr, e, n)) !== -1; ) {
    if (((n = t), n > 1 && Pn(e, n) !== -1)) return n;
    if (d(Fr, e, n) !== -1) break;
  }
  return ~n;
}
function Ee(e, n) {
  return zr(e, 0, n) || -1;
}
function We(e, n, t) {
  let r = -1;
  for (let i = n + 1; i < e.length; i = r + 1) {
    if (d(De, e, i) !== -1 || d(Br, e, i) !== -1 || d(Ln, e, i) !== -1 || (t && d(Pr, e, i) !== -1))
      break;
    r = x(e, i);
  }
  return r;
}
function Bn(e) {
  let n = VYr(e);
  return n === -1 ? -1 : k(e, Ue(e, n), 10);
}
function VYr(e) {
  let n = x(e, 0),
    t = Dn(e, 0, n);
  return t === -1 || d(Hr, e, n + 1) === -1 ? -1 : t;
}
function Ue(e, n) {
  let t = n + 1;
  while (t < e.length) {
    let r = P(e, t),
      i = d(Nn, e, t);
    if (!O(e, r) || (i !== -1 && i < r) || d(De, e, t) !== -1) return t;
    t = r + 1;
  }
  return e.length;
}
function Pn(e, n) {
  return d(Dr, e, n);
}
function zr(e, n, t) {
  let r = x(e, n);
  if (r === n) return r;
  while (r + 1 < e.length) {
    let i = x(e, r + 1);
    if (d(De, e, r + 1) !== -1 || (t && Dn(e, r + 1, i) !== -1)) break;
    r = i;
  }
  return r;
}
function Dn(e, n, t) {
  let r = d(Wr, e, t + 1);
  if (r === -1) return -1;
  let i = E(Ur, e, r),
    o = d(Gr, e, i);
  return o !== -1 && d($r, e, n) !== -1 ? o : -1;
}
var Fn = "#|```|~~~|(?:- *- *-[- ]*|_ *_ *_[_ ]*|[*] *[*] *[*][* ]*)$",
  Xr = new RegExp(Fn, "y"),
  qr = new RegExp(String.raw`${Fn}|<!--|<[A-Z].*>|(?:\d{1,9}[).]|[-+*])(?![^\t ])`, "iy"),
  Yr = / {0,3}(?:\d{1,9}[).]|[-+*])(?![^\t\n ])/y,
  Zr = /[\t ]*(?![^\n])\n?/y,
  Qr = /^[\t ]*$/,
  vr = /\t*/y,
  Vr = / */y,
  He = /[^ ]|$/,
  Jr = /^(?: {0,3}\t| {4})[\t ]*[^\t ]/;
function Ge(e, n) {
  return d(Yr, e, n);
}
function Ke(e, n, t) {
  let r = Ge(e, n);
  return r === -1 || e.charAt(r - 1) !== t || me.test(e.slice(n)) ? -1 : r;
}
function ye(e, n) {
  return Ke(n, e.end, e.kind) === -1;
}
function $n(e, n, t) {
  let r = x(e, t),
    i = d(vr, e, t),
    o = e.slice(i, r);
  if (i > t) o = "".padEnd(3 * (i - t)) + o;
  let s = !o.trim(),
    a = t - n,
    l = "";
  if (s) a++;
  else {
    let f = d(Vr, e, t) - t,
      p = f > 4 ? 1 : f;
    (l = o.slice(p)), (a += p);
  }
  let u = s ? d(Zr, e, Math.min(r + 1, e.length)) : -1,
    c = {
      indent: a,
      previous: o,
      sawBlank: s,
      endsInBlank: !0,
      stop: r,
      end: u,
      kind: e.charAt(t - 1),
      content: l,
    };
  if (u === -1) {
    let f = je(c, e, r);
    c.content = f ? l + f : l;
  }
  return c;
}
function je(e, n, t) {
  let { indent: r } = e,
    { previous: i, sawBlank: o } = e,
    s = "",
    a = t,
    l = "none",
    u = Math.min(3, r - 1);
  for (let c = a + 1; c < n.length; c = a + 1) {
    let f = x(n, c),
      p = n.slice(c, f),
      b = p.search(He);
    if (b <= u && d(qr, p, b) !== -1) break;
    let A = p.replaceAll("\t", "    "),
      R = !p.trim(),
      w = A.slice(r);
    if (R || A.search(He) >= r)
      s += `
${w}`;
    else if (o || !ei(i, u)) break;
    else
      s += `
${p}`;
    (o ||= R), (l = p), (i = w), (a = f);
  }
  return (
    (e.previous = i),
    (e.sawBlank = o),
    (e.endsInBlank = Qr.test(l)),
    (e.stop = a),
    (e.end = Math.min(a + 1, n.length)),
    s
  );
}
function ei(e, n) {
  let t = e.search(He);
  return !Jr.test(e) && (t > n || d(Xr, e, t) === -1);
}
var ni = / {0,3}(?:\d{1,9}[).]|[-+*])(?![^\t\n ])/y,
  ti = / {0,3}>[\t ]?/y;
function Wn(e, n) {
  let { src: t, before: r, end: i, item: o, cut: s } = e,
    a = -1;
  if (!o) a = We(t, i, n);
  else if (
    r &&
    !o.endsInBlank &&
    !s.includes(`
`)
  )
    a = ze(t, i, o);
  if (a === -1) return;
  return ((e.end = e.taken = a), t.slice(i + 1, a));
}
function J(e) {
  let { src: n, item: t } = e;
  if (t) {
    let i = !Un(n, e.end + 1, t);
    t.previous = "";
    let o = je(t, i ? n : n.slice(0, e.end + 1), e.end),
      s = ye(t, n) ? o.trimEnd() : o;
    return ((e.end = t.stop), (e.cut = o.slice(s.length)), s);
  }
  let r = "";
  for (let i = e.end + 1; d(On, n, i) !== -1; i = e.end + 1)
    (e.end = x(n, i)),
      (r += `
${Xe(n.slice(i, e.end))}`);
  return r;
}
function ze(e, n, t) {
  let r = n;
  while (Un(e, r + 1, t) && d(ni, e, r + 1) === -1) r = x(e, r + 1);
  return We(e.slice(0, r), n, !0);
}
function Un(e, n, { indent: t }) {
  let r = G(e, n);
  return !O(e, r) && e.slice(n, r).replaceAll("\t", "    ").length < t;
}
function Xe(e) {
  let n = "";
  for (let t = 0; t < e.length; ) {
    let r = Math.max(t, d(ti, e, t));
    t = P(e, r) + 1;
    let i = e.slice(r, t);
    n = n ? n + i : i;
  }
  return n;
}
var ri = /[*_]/g,
  ii = /__[^*_]*[*][^*_]*__|[*]{2}[^*_]*_[^*_]*[*]{2}/y,
  oi = /^[\p{L}\p{N}]/u,
  si = 256,
  ai = 4,
  Hn = /^[*_]\S/;
function Gn(e, n, t, r) {
  let i = S(t, 0);
  if (i === -1) return !0;
  if (j(S(e, n), r) === 2) return e.charCodeAt(0) === 42 || !oi.test(t);
  return i !== 42 && i !== 95 && j(i, !0) !== 2;
}
function Kn(e, n, t, r, i, o, s) {
  let a = s.closers?.get(o)?.[t];
  if (a && e.length - n < a.last && e.charCodeAt(n + 1) !== t) return;
  let l = t === 42 ? "*" : "_",
    u = r,
    c = 0;
  if (e.length - n < s.nextMark) {
    let T = m(ri, e, n);
    (s.nextMark = e.length - T), (s.pastLoneMark = e.length - ui(e, T));
  }
  let f = e.length - s.nextMark,
    p = s.pastLoneMark < s.nextMark && e.charCodeAt(f) !== t ? e.length - s.pastLoneMark : n,
    b = p - 1,
    A = 1,
    R = s.readInVain > ai * (e.length - n),
    w = s.reaches?.get(o)?.[Yn(t, r)],
    lr = R || w !== void 0,
    h = e.indexOf(l, Math.max(p, f));
  for (let T = h; h !== -1; h = e.indexOf(l, T)) {
    if (((T = k(e, h + 1, t)), h === n)) continue;
    if (a && h > n + 1 && e.length - h < a.last) {
      s.readInVain += h - n;
      return;
    }
    if (lr && h > n + 1) {
      if (R && e.length - h > si) w ??= li(e, h, r, i, o, s);
      if (w && u > (w[e.length - h] ?? 1 / 0)) return;
    }
    let pn = jn(e, h, n),
      gn = S(e, T),
      Z = j(pn, i),
      ue = j(gn, i),
      Ne = Z === ue ? zn(Z, t) : Xn(Z, ue) && o?.(pn, T - h, gn) === !0;
    if (Z < ue && !Ne) {
      if ((u += T - h) > (a?.marks ?? 1 / 0)) {
        s.readInVain += h - n;
        return;
      }
    } else if (Z > ue || Ne) {
      if (((b = h), (A += T - h), Ne && qn(r, T - h))) c += T - h;
      else if ((u -= T - h) <= 0) {
        if (h - n > e.length - h) s.reaches = void 0;
        return { start: h - n, size: T - h + Math.min(0, u + c) };
      }
    }
  }
  (s.readInVain += e.length - n),
    (s.closers ??= new Map()),
    s.closers.set(o, { ...s.closers.get(o), [t]: { last: e.length - b, marks: A } });
  return;
}
function jn(e, n, t) {
  let r = e.charCodeAt(n - 1);
  if (r >= 56320 && r <= 57343 && n - 2 >= t) {
    let i = S(e, n - 2);
    return i > 65535 ? i : r;
  }
  return r;
}
function zn(e, n) {
  return e === 1 || (n === 42 && e === 2);
}
function Xn(e, n) {
  return e !== 0 && n !== 0;
}
function qn(e, n) {
  return e % 3 !== 0 && (e + n) % 3 === 0;
}
function li(e, n, t, r, i, o) {
  let s = e.charCodeAt(n),
    a = new Int32Array(e.length - n + 1),
    l = 0;
  for (let c = e.length; c > n; c--) {
    if (e.charCodeAt(c - 1) !== s) continue;
    let f = c - 1;
    while (e.charCodeAt(f - 1) === s) f--;
    let p = jn(e, f, 0),
      b = S(e, c),
      A = j(p, r),
      R = j(b, r),
      w = A === R ? zn(A, s) : Xn(A, R) && i?.(p, c - f, b) === !0;
    if (A < R && !w) l = Math.max(0, l - (c - f));
    else if (w ? !qn(t, c - f) : A > R) l += c - f;
    (a[e.length - f] = l), (c = f + 1);
  }
  o.reaches ??= new Map();
  let u = o.reaches.get(i) ?? [];
  return ((u[Yn(s, t)] = a), o.reaches.set(i, u), (o.readInVain = 0), a);
}
function Yn(e, n) {
  return (e === 42 ? 0 : 3) + (n % 3);
}
function j(e, n) {
  if (e === -1) return 0;
  return e === 126 && !n ? 2 : ce(e);
}
function ui(e, n) {
  return Math.max(n, d(ii, e, n) - 2);
}
var te = { block: Zn(!0), inline: { emphasisOpener: Hn }, other: { blockquoteStart: ke } },
  qe = { ...te, block: Zn(!1) };
function ee(e, n) {
  return n === -1 ? null : [e.slice(0, n)];
}
function Zn(e) {
  return {
    newline: xe,
    list: Cn,
    paragraph: { exec: (n) => ee(n, Ee(n, e)) },
    lheading: { exec: (n) => ee(n, Fe(n)), test: (n) => Fe(n) !== -1 },
    code: { exec: (n) => ee(n, Te(n)) },
    fences: { exec: (n) => ee(n, be(n)) },
    table: { exec: (n) => ee(n, e ? Bn(n) : -1) },
  };
}
var Ae = /[^]*>/y;
class z {
  #n;
  #e;
  ownMask;
  afterMarks = 1 / 0;
  nextMark = 1 / 0;
  pastLoneMark = 1 / 0;
  endSpace;
  lastAtSign;
  addressRunEnd = 1 / 0;
  isAddress = !1;
  noAddressUntil = 1 / 0;
  linkTextEnds;
  firstLabel;
  secondLabel;
  noStrikeUntil = [1 / 0, 1 / 0];
  closers;
  reaches;
  readInVain = 0;
  isAbsent(e, n, t) {
    return e.length - t <= (this.#n?.get(n) ?? -1);
  }
  noteAbsent(e, n, t) {
    return ((this.#n ??= new Map()), this.#n.set(n, e.length - t), -1);
  }
  isAhead(e, n, t) {
    this.#e ??= new Map();
    let r = this.#e.get(n);
    if (r === void 0) {
      let i = d(n, e, 0);
      (r = i === -1 ? 1 / 0 : e.length - i + 1), this.#e.set(n, r);
    }
    return e.length - t >= r;
  }
  past(e, n, t) {
    if (this.isAbsent(e, n, t)) return -1;
    let r = d(n, e, t);
    return r === -1 ? this.noteAbsent(e, n, t) : r;
  }
}
var ci = /[^!-\uffff]|\s/g,
  di = /[^]*\)/y,
  Qn = /[()\\]/g,
  vn = /[[\\\]`]/g,
  fi = /[^[\\\]]+|\\./y,
  pi = /\([!-'*-;=-[\]-~]+\)/y,
  gi = /[^\n<>\\]+|\\./y,
  Vn = 32;
function Ye(e, n, t) {
  let r = !1,
    i = -1,
    o = 0,
    s;
  e: for (let a = m(vn, e, n); a < e.length; a = m(vn, e, a + 1)) {
    if (!r && ++o > Vn) {
      let l = t.linkTextEnds?.get(e.length - a);
      if (l !== void 0) {
        i = l === 0 ? -1 : e.length - l;
        break;
      }
      if (o % Vn === 0) (s ??= []), s.push(e.length - a);
    }
    switch (e.charCodeAt(a)) {
      case 92:
        if (++a === e.length || H(e.charCodeAt(a))) break e;
        break;
      case 96:
        if (!r) {
          if (((a = e.indexOf("`", a + 1)), a === -1)) break e;
        }
        break;
      case 91:
        if (r) break e;
        r = !0;
        break;
      case 93:
        if (!r) {
          i = a;
          break e;
        }
        r = !1;
    }
  }
  if (s) {
    t.linkTextEnds ??= new Map();
    for (let a of s) t.linkTextEnds.set(a, i === -1 ? 0 : e.length - i);
  }
  return i;
}
function Le(e, n, t = { start: -1, stop: -1 }) {
  if (e.length - n > t.start || e.length - n < t.stop)
    (t.start = e.length - n), (t.stop = e.length - E(fi, e, n));
  let r = e.length - t.stop;
  return g(e, r) === 93 && C(e, n) < r ? r : -1;
}
function Ze(e, n, t, r) {
  let i = e.indexOf(t, n + 1),
    o = -1;
  while (i !== -1) {
    if (((o = i), i === n + 1 || e.charCodeAt(i - 1) !== 92)) break;
    i = e.indexOf(t, i + 1);
  }
  while (o > n && r(e, o + 1) === -1) o = e.lastIndexOf(t, o - 1);
  return o > n ? o : -1;
}
function et(e, n, t) {
  let r = d(pi, e, n);
  if (r !== -1) {
    let c = e.slice(n + 1, r - 1);
    return { end: r, destination: c, title: "" };
  }
  if (!t.isAhead(e, di, n)) return;
  let i = C(e, n + 1),
    o = g(e, i) === 60;
  if (o && !t.isAhead(e, Ae, i)) return;
  let s = m(ci, e, i),
    a;
  for (let c = o ? 0 : 1; !a && c < 3; c++) {
    let f = i,
      p = s;
    if (c === 0) (p = E(gi, e, i + 1)), (p = p > i + 1 && g(e, p) === 62 ? p + 1 : -1);
    else if (c === 2) {
      if (((p = e.lastIndexOf(")", s - 1)), p < i)) f = p = n + 1;
    }
    a = hi(e, f, p);
  }
  if (!a) return;
  let { destination: l } = a;
  if (!o) {
    let c = mi(l);
    return c === -1
      ? a
      : { end: e.slice(0, n + c + 2).trimEnd().length, destination: l.slice(0, c), title: "" };
  }
  let u = l.length - 1;
  while (g(l, u - 1) === 92) u--;
  if (!l.endsWith(">") || (l.length - 1 - u) % 2 === 1) return;
  return ((a.destination = l.slice(1, -1)), a);
}
function Re(e, n, t) {
  let r = Ye(e, n + 1, t);
  if (r !== -1) {
    let a = r + 1;
    if (g(e, a) === 91) {
      t.secondLabel ??= { start: -1, stop: -1 };
      let l = Le(e, a + 1, t.secondLabel);
      if (l !== -1) {
        let u = e.slice(n + 1, r),
          c = e.slice(a + 1, l) || u;
        return { end: l + 1, text: u, label: c, isShort: !1 };
      }
    }
  }
  t.firstLabel ??= { start: -1, stop: -1 };
  let i = Le(e, n + 1, t.firstLabel);
  if (i === -1) return;
  let o = e.slice(n + 1, i);
  return { end: e.startsWith("[]", i + 1) ? i + 3 : i + 1, text: o, label: o, isShort: !0 };
}
function Jn(e, n) {
  let t = C(e, n);
  return g(e, t) === 41 ? t + 1 : -1;
}
function hi(e, n, t) {
  if (t === -1) return;
  let r = C(e, t),
    i = e.charAt(r);
  if (i === ")") return { end: r + 1, destination: e.slice(n, t), title: "" };
  if (r === t || i === "" || !`"'(`.includes(i)) return;
  let s = Ze(e, r, i === "(" ? ")" : i, Jn);
  return s === -1
    ? void 0
    : { end: Jn(e, s + 1), destination: e.slice(n, t), title: e.slice(r + 1, s) };
}
function mi(e) {
  let n = 0,
    t = m(Qn, e, 0);
  while (t < e.length) {
    let r = e.charCodeAt(t);
    if (r === 41 && n === 0) return t;
    let i = r === 92;
    (n += i ? 0 : r === 40 ? 1 : -1), (t = m(Qn, e, t + (i ? 2 : 1)));
  }
  return -1;
}
var re = /\[[^[\]]*]\(|<[^<>]*>|`[^`]*`/g;
function tt(e, n) {
  return Ti(ki(n ? xi(e, n) : e));
}
function rt(e, n, t, r) {
  for (let i = t + 2; i > t; i--) {
    let o = i + r.length;
    if (nt(g(n, i - 1)) && nt(g(n, o)) && e.startsWith(r, i)) return n.slice(i, o);
  }
  return;
}
function nt(e) {
  return e === 42 || e === 95;
}
function it(e) {
  return `${"[".padEnd(e - 1, "a")}]`;
}
function xi(e, n) {
  let t = "",
    r = 0,
    i = new z(),
    o = e.indexOf("[");
  while (o !== -1) {
    let s = Re(e, o, i),
      a = s?.end ?? -1;
    if (s?.isShort && g(e, a) === 40)
      a = e.charCodeAt(a - 2) === 91 && a - o === s.label.length + 4 ? a - 2 : -1;
    if (a === -1) {
      o = e.indexOf("[", o + 1);
      continue;
    }
    if (Object.hasOwn(n, e.slice(e.lastIndexOf("[", a - 1) + 1, a - 1))) {
      let l = o > r && e.charCodeAt(o - 1) === 33 ? o - 1 : o;
      (t += e.slice(r, l) + it(a - l)), (r = a);
    }
    o = e.indexOf("[", a);
  }
  return r === 0 ? e : t + e.slice(r);
}
function ki(e) {
  let n = "",
    t = 0;
  re.lastIndex = 0;
  for (let r; (r = re.exec(e)); ) {
    let i = r.index,
      o = e.charCodeAt(i) === 91 ? bi(e, re.lastIndex) : re.lastIndex;
    if (o !== -1) (n += e.slice(t, i) + it(o - i)), (t = o);
    re.lastIndex = Math.max(o, i + 1);
  }
  return n + e.slice(t);
}
function Ti(e) {
  let n = "",
    t = 0,
    r = e.indexOf("\\");
  while (r !== -1) {
    let i = S(e, r + 1);
    if (de(i)) {
      let o = i > 65535;
      (n += e.slice(t, r) + (o ? "+++" : "++")), (t = r + (o ? 3 : 2));
    }
    r = e.indexOf("\\", Math.max(t, r + 1));
  }
  return n + e.slice(t);
}
function bi(e, n) {
  let t = 1;
  for (let r = n; r < e.length; r++) {
    let i = e.charCodeAt(r);
    if (i === 92) {
      if (++r === e.length || H(e.charCodeAt(r))) return -1;
    } else if (i === 40) {
      if (++t > 2) return -1;
    } else if (i === 41 && --t === 0) return r + 1;
  }
  return -1;
}
var yi = /\s/g,
  Ai = /[()]/g;
function st(e) {
  let n = _(e, 0);
  if (g(e, n) !== 91) return;
  let t = Le(e, n + 1);
  if (t <= n + 1 || g(e, t + 1) !== 58) return;
  let r = e.slice(n + 1, t),
    i = at(e, t + 2);
  if (g(e, i) !== 60) {
    let s = m(yi, e, i);
    return s === i ? void 0 : ot(e, r, e.slice(i, s), s);
  }
  let o = P(e, i);
  for (let s = e.indexOf(">", i); s !== -1 && s < o; s = e.indexOf(">", s + 1)) {
    let a = ot(e, r, e.slice(i + 1, s), s + 1);
    if (a) return a;
  }
  return;
}
function at(e, n) {
  let t = k(e, n, 32);
  return g(e, t) === 10 ? G(e, t + 1) : t;
}
function Qe(e, n) {
  let t = k(e, n, 32);
  return O(e, t) ? k(e, t, 10) : -1;
}
function ot(e, n, t, r) {
  let i = at(e, r),
    o = -1;
  if (i > r) {
    let l = g(e, i);
    if (l === 34) o = Ze(e, i, '"', Qe);
    else if (l === 39)
      (o = e.indexOf("'", i + 1)),
        (o =
          o > i &&
          e.slice(i, o).includes(`

`)
            ? -1
            : o);
    else if (l === 40) (o = m(Ai, e, i + 1)), (o = g(e, o) === 41 ? o : -1);
  }
  let s = o === -1 ? -1 : Qe(e, o + 1);
  if (s !== -1) {
    let l = e.slice(i + 1, o);
    return { length: s, label: n, destination: t, title: l };
  }
  let a = Qe(e, r);
  return a === -1 ? void 0 : { length: a, label: n, destination: t, title: void 0 };
}
var Li = /(?:www\.|(?:ftp|https?):\/\/)(?=[-\dA-Z])/iy,
  Ri = /[^-+.\w]/g,
  wi = /@[-\w]+\./y,
  Si = /[^-.\w]|[-._](?=\.)/g,
  _i = /[-.\w]*[^\W_](?![-_])/y,
  Mi = /[^]*\S/y,
  Ii = /[^]*@/y,
  ut = /[^-!#-'*+./=?\w`{-~]/g,
  ve = /`+/y,
  Ci = /`+|[^]/y,
  Oi = /[`~]+|[^]/y,
  Ni = /[A-Z]+\s/iy,
  Bi = /[A-Z][-:\w]*\s*>/iy,
  Pi = /&[\dA-Z]+;/iy,
  Di = /[\s<]/g,
  Fi = /\?>/g,
  $i = /-->/g,
  Wi = /]]>/g,
  Ui = />/g,
  Hi = /(?:\\|  +)\n/y,
  Gi = /[!*<[\\_`]|  \n/g,
  Ki = /[!*<@[\\_`~]|  \n|w(?=ww\.)|h(?=ttps?:\/\/)|f(?=tp:\/\/)/g;
function ct(e, n, t) {
  let r = e.slice(0, n);
  if (t.isAbsent(e, r, n)) return -1;
  let i = e.indexOf("`", n);
  while (i !== -1) {
    let o = d(ve, e, i);
    if (o - i === n) return o;
    i = e.indexOf("`", o);
  }
  return t.noteAbsent(e, r, n);
}
function dt(e, n) {
  switch (g(e, 1)) {
    case 63:
      return n.past(e, Fi, 2);
    case 33: {
      if (e.startsWith("--", 2)) return n.past(e, $i, 2);
      if (e.startsWith("[CDATA[", 2)) return n.past(e, Wi, 9);
      let t = d(Ni, e, 2);
      return t === -1 ? -1 : n.past(e, Ui, t);
    }
    case 47:
      return d(Bi, e, 2);
    default: {
      let t = ge(e, 1);
      return t === 1 || !n.isAhead(e, Ae, t) ? -1 : wn(e, t);
    }
  }
}
function ft(e, n) {
  let t = d(Hi, e, 0);
  return t !== -1 && pt(e, t, n) ? t : -1;
}
function pt(e, n, t) {
  return ((t.endSpace ??= e.length - Math.max(0, d(Mi, e, 0))), e.length - n > t.endSpace);
}
function gt(e, n, t) {
  if (e.length > t.noStrikeUntil[n - 1] || F(g(e, n))) return -1;
  let r = !1,
    i = n;
  for (; i < e.length; i++) {
    let o = e.charCodeAt(i);
    if (o === 126) {
      let s = k(e, i, 126);
      if (r && s - i === n) return i;
      (i = s - 1), (r = !1);
    } else if (o !== 92) r = !F(o);
    else if (++i === e.length || H(e.charCodeAt(i))) break;
    else r = !0;
  }
  return ((t.noStrikeUntil[n - 1] = e.length - i), -1);
}
function ht(e) {
  let n = d(Li, e, 0);
  if (n === -1) return -1;
  let t = m(Di, e, n),
    r = e.slice(0, t),
    i = n;
  for (let o = r.indexOf("("); o !== -1; o = r.indexOf("(", i)) {
    let s = r.indexOf(")", o);
    if (s === -1) {
      t = o;
      break;
    }
    i = s + 1;
  }
  while (t > i && `?!.,:;*_'"~)`.includes(e.charAt(t - 1))) {
    t--;
    let o = e[t] === ";" ? e.lastIndexOf("&", t) : -1;
    if (o >= i && d(Pi, e, o) > t) t = o;
  }
  return t;
}
function mt(e, n) {
  if (e.length > n.noAddressUntil || !Tt(e, 1, n)) return -1;
  let t = m(Ri, e, 0),
    r = t > 0 ? d(wi, e, t) : -1,
    i = r === -1 ? -1 : d(_i, e.slice(0, m(Si, e, r - 1) + 1), r);
  if (i === -1) n.noAddressUntil = e.length - t;
  return i;
}
function xt(e, n, t) {
  let r = d(n ? Oi : Ci, e, 0);
  if (n && e.length - r > t.addressRunEnd && t.isAddress) return r;
  let i = n ? Ki : Gi;
  for (let o = m(i, e, r); o < e.length; o = m(i, e, o + 1))
    switch (e.charCodeAt(o)) {
      case 10: {
        if (!pt(e, o, t)) return e.length;
        let s = o;
        while (s > r && e.charCodeAt(s - 1) === 32) s--;
        return s === r && e.charCodeAt(0) === 32 ? o - 2 : s;
      }
      case 64:
        if (o > r && kt(e, o - 1)) return lt(e, r, o - 1, t);
        break;
      case 60:
      case 91:
      case 92:
        return o;
      default:
        return n ? lt(e, r, o, t) : o;
    }
  return e.length;
}
function kt(e, n) {
  return m(ut, e.charAt(n), 0) > 0;
}
function Tt(e, n, t) {
  if (t.lastAtSign === void 0) {
    let r = d(Ii, e, 0);
    t.lastAtSign = r === -1 ? -1 : e.length - r + 1;
  }
  return t.lastAtSign !== -1 && e.length - n >= t.lastAtSign;
}
function lt(e, n, t, r) {
  if (!Tt(e, t, r)) return t;
  if (e.length - t <= r.addressRunEnd) {
    let o = m(ut, e, t);
    (r.addressRunEnd = e.length - o), (r.isAddress = g(e, o) === 64);
  }
  if (!r.isAddress) return t;
  let i = t;
  while (i > n && kt(e, i - 1)) i--;
  return i;
}
var ji = /[^\\|]+|\\[^]?/y;
function xso(e) {
  let n = [];
  for (let t = 0, r = 0; r < e.length; t = r + 1) {
    r = E(ji, e, t);
    let i = e.slice(t, r).trim().replaceAll("\\|", "|");
    if (i || r < e.length) n.push(i);
  }
  if (n[0] === "") n.shift();
  return n;
}
function bt(e) {
  return xso(e).map((n) => {
    if (n.endsWith(":")) return n.startsWith(":") ? "center" : "right";
    return n.startsWith(":") ? "left" : null;
  });
}
var zi = /<[A-Z][-+.\dA-Z]{1,31}:[!-;=?-\uffff]*>/iy,
  Xi = /<[-!#-'*+./=?\w`{-~]+@/y,
  Lt = String.raw`(?!-|[-\dA-Z]{64})[-\dA-Z]*[\dA-Z]`,
  qi = new RegExp(`${Lt}[.]`, "iy"),
  Yi = new RegExp(`${Lt}>`, "iy"),
  Zi = /^\\(?![\dA-Z])[!-~]/i,
  Qi = /(?:^| )#+$/,
  vi = /^ +[^ ][^]* $/,
  Rt = /\s+/,
  Vi = /\[[ x]\] +/iy,
  Ji = /a |\/a>/iy,
  eo = /\/?(?:code|kbd|pre|script)[>\s]/iy,
  no = /^ *<(pre|script|style)\b/;
class uve {
  text(e) {
    let n = we(In, e);
    return n > 0 ? to(e.slice(0, n), this) : void 0;
  }
  space(e) {
    let n = we(xe, e);
    return n > 0 ? ro(e.slice(0, n)) : void 0;
  }
  heading(e) {
    let n = we(Mn, e);
    return n > 0 ? oo(e.slice(0, n), this) : void 0;
  }
  hr(e) {
    let n = we(me, e);
    return n > 0 ? so(e.slice(0, n)) : void 0;
  }
  paragraph(e) {
    let n = Ee(e, this.isGfm);
    return n > 0 ? io(e.slice(0, n), this) : void 0;
  }
  code(e) {
    let n = Te(e);
    return n > 0 ? ao(e.slice(0, n)) : void 0;
  }
  fences(e) {
    let n = be(e);
    return n > 0 ? lo(e.slice(0, n)) : void 0;
  }
  html(e) {
    let n = Rn(e);
    return n > 0 ? uo(e.slice(0, n)) : void 0;
  }
  table(e) {
    let n = this.isGfm ? VYr(e) : -1;
    return n > 0 ? co(e, n, this) : void 0;
  }
  blockquote(e) {
    let n = po(e);
    if (n) {
      let { top: t } = this.lexer.state;
      (this.lexer.state.top = !0),
        this.lexer.blockTokens(n.token.text, n.token.tokens, n),
        (this.lexer.state.top = t),
        go(n);
    }
    return n?.token;
  }
  lheading(e) {
    let { lexer: n } = this,
      t = e === n.blockRest;
    if (t && e.length > n.noSetextUntil) return;
    let r = t ? $e(e) : 0;
    if (r < 0) {
      n.noSetextUntil = e.length - ~r;
      return;
    }
    let i = this.rules.block.lheading.exec(e)?.[0];
    return i ? bo(i, this) : void 0;
  }
  def(e) {
    let n = st(e);
    return (
      n && {
        type: "def",
        tag: Et(n.label),
        raw: e.slice(0, n.length),
        href: K(n.destination),
        title: n.title && K(n.title),
      }
    );
  }
  list(e) {
    if (!this.rules.block.list.test(e)) return;
    let n = ho(e);
    for (let t; (t = mo(n, this.isGfm)); )
      (this.lexer.state.top = !1),
        this.lexer.blockTokens(t.token.text, t.token.tokens, t),
        xo(n, t);
    return ko(n);
  }
  inlineText(e) {
    if (!e) return;
    let { lexer: n } = this,
      t = e.slice(0, xt(e, this.isGfm, n.notes()));
    return { type: "text", raw: t, text: t, escaped: n.state.inRawBlock };
  }
  escape(e) {
    return Zi.test(e) ? { type: "escape", raw: e.slice(0, 2), text: e.charAt(1) } : void 0;
  }
  br(e) {
    let n = ft(e, this.lexer.notes());
    return n === -1 ? void 0 : { type: "br", raw: e.slice(0, n) };
  }
  codespan(e) {
    let n = d(ve, e, 0),
      t = n === -1 ? -1 : ct(e, n, this.lexer.notes());
    if (t === -1) return;
    let r = e.slice(n, t - n).replaceAll(
      `
`,
      " ",
    );
    if (vi.test(r)) r = r.slice(1, -1);
    return { type: "codespan", raw: e.slice(0, t), text: r };
  }
  emStrong(e, n, t = "", r) {
    let o = fo(this, e, { mask: n, character: t }, r);
    if (o) this.lexer.inlineTokens(o.text, o.tokens);
    return o;
  }
  del(e) {
    if (g(e, 0) !== 126 || !this.isGfm) return;
    let n = k(e, 1, 126),
      t = n > 2 ? -1 : gt(e, n, this.lexer.notes());
    if (t === -1) return;
    let r = e.slice(n, t);
    return { type: "del", raw: e.slice(0, t + n), text: r, tokens: this.lexer.inlineTokens(r) };
  }
  tag(e) {
    if (g(e, 0) !== 60) return;
    let n = dt(e, this.lexer.notes());
    if (n === -1) return;
    let t = e.slice(0, n),
      { state: r } = this.lexer,
      i = e.charCodeAt(1) !== 47;
    if (d(Ji, e, 1) !== -1) (r.inLink = i), (this.lexer.hasReadStatefulTag = !0);
    else if (d(eo, e, 1) !== -1) (r.inRawBlock = i), (this.lexer.hasReadStatefulTag = !0);
    let { inLink: o, inRawBlock: s } = r;
    return { type: "html", raw: t, inLink: o, inRawBlock: s, block: !1, text: t };
  }
  link(e) {
    let n = g(e, 0) === 33 ? 1 : 0;
    if (g(e, n) !== 91) return;
    let t = this.lexer.notes(),
      r = Ye(e, n + 1, t);
    if (r === -1 || g(e, r + 1) !== 40) return;
    let i = et(e, r + 1, t);
    return i && At(this.lexer, e.slice(0, i.end), e.slice(n + 1, r), K(i.destination), K(i.title));
  }
  reflink(e, n) {
    let t = g(e, 0) === 33 ? 1 : 0;
    if (g(e, t) !== 91) return;
    let r = Re(e, t, this.lexer.notes());
    if (!r) return;
    let i = this.lexer.hasDefinitions ? Et(r.label) : "";
    if (!Object.hasOwn(n, i)) {
      let l = e.charAt(0);
      return { type: "text", raw: l, text: l };
    }
    let { href: o, title: s } = n[i],
      a = e.slice(0, r.end);
    return At(this.lexer, a, r.text, o, s);
  }
  autolink(e) {
    let n = e.slice(0, Math.max(0, d(zi, e, 0)));
    if (n && !Rt.test(n)) return Se(n, n.slice(1, -1), "");
    let t = d(Xi, e, 0),
      r = t === -1 ? -1 : E(qi, e, t),
      i = r > t ? d(Yi, e, r) : -1;
    return i === -1 ? void 0 : Se(e.slice(0, i), e.slice(1, i - 1), "mailto:");
  }
  url(e) {
    if (!this.isGfm) return;
    let n = ht(e);
    if (n !== -1) {
      let i = e.slice(0, n);
      return Se(i, i, i.startsWith("www.") ? "http://" : "");
    }
    let t = mt(e, this.lexer.notes());
    if (t === -1) return;
    let r = e.slice(0, t);
    return Se(r, r, "mailto:");
  }
}
function we(e, n) {
  let t = e.exec(n);
  return t === null ? -1 : t[0].length;
}
function to(e, n) {
  return { type: "text", raw: e, text: e, tokens: n.lexer.inline(e) };
}
function ro(e) {
  return { type: "space", raw: e };
}
function io(e, n) {
  return { type: "paragraph", raw: e, text: e, tokens: n.lexer.inline(e) };
}
function oo(e, n) {
  let t = e.indexOf("#"),
    r = k(e, t, 35),
    i = e.slice(r).trim().replace(Qi, "").trim();
  return wt(e, r - t, i, n);
}
function so(e) {
  return { type: "hr", raw: fe(e, 10) };
}
function ao(e) {
  let n = "";
  for (let t = 0; t < e.length; ) {
    let r = P(e, t) + 1,
      i = _(e, t),
      o = i - t === 3 ? g(e, i) === 32 : i === t && g(e, i) === 9;
    (n += e.slice(o ? i + 1 : i, r)), (t = r);
  }
  return { type: "code", raw: e, codeBlockStyle: "indented", text: fe(n, 10) };
}
function lo(e) {
  let n = U6o(e),
    t = x(e, n),
    r = KYr(e, n),
    i =
      r === -1
        ? e.slice(
            t + 1,
            e.endsWith(`
`)
              ? -1
              : e.length,
          )
        : e.slice(t + 1, r - 1),
    o = _(e, 0);
  return {
    type: "code",
    raw: e,
    lang: K(e.slice(n, t).trim()),
    text:
      o > 0 && e.charCodeAt(o) === 96
        ? i
            .split(`
`)
            .map((s) => (C(s, 0) >= o ? s.slice(o) : s))
            .join(`
`)
        : i,
  };
}
function uo(e) {
  let n = no.exec(e)?.[1],
    t = n !== void 0 && e.charCodeAt(_(e, 0) + 1 + n.length) !== 45;
  return { type: "html", block: !0, raw: e, pre: t, text: e };
}
function co(e, n, t) {
  let r = x(e, 0),
    i = e.slice(r + 1, n),
    o = bt(i),
    s = xso(e.slice(0, r));
  if (s.length !== o.length) return;
  let a = yt(t.lexer, s, o, !0),
    l = [],
    u = Ue(e, n),
    c = e.slice(0, k(e, u, 10)),
    f = e.slice(n + 1, u);
  if (f.trim()) {
    let p = f.replace(V, "").split(`
`);
    for (let b of p) l.push(yt(t.lexer, xso(b), o, !1));
  }
  return { type: "table", raw: c, header: a, align: o, rows: l };
}
function fo(e, n, { mask: t, character: r }, i) {
  let o = g(n, 0);
  if (o !== 42 && o !== 95) return;
  let s = e.lexer.notes();
  if (n.length <= s.afterMarks) s.afterMarks = n.length - k(n, 1, o);
  let a = n.length - s.afterMarks;
  if (a === n.length || F(n.charCodeAt(a))) return;
  let { isGfm: l } = e;
  if (!Gn(n, a, r, !l)) return;
  let u = Kn(t, Math.max(0, t.length - n.length + a), o, a, !l || o === 95, i, s);
  if (!u) return;
  let c = n.slice(0, a + u.start + u.size),
    f = 2 - (Math.min(a, u.size) & 1),
    p = c.slice(f, -f);
  return { type: f === 1 ? "em" : "strong", raw: c, text: p, tokens: [] };
}
function po(e) {
  if (!ke.test(e)) return;
  let n = x(e, 0),
    t = Xe(e.slice(0, n)),
    r = {
      token: { type: "blockquote", raw: "", tokens: [], text: t },
      src: e,
      before: "",
      end: n,
      taken: 0,
      item: void 0,
      cut: "",
    },
    i = J(r);
  return ((r.token.text = i ? t + i : t), r);
}
function go({ token: e, before: n, src: t, end: r }) {
  e.raw = n ? n + t.slice(0, r) : t.slice(0, r);
}
function ho(e) {
  let n = e.charAt(Ge(e, 0) - 1),
    t = n === "." || n === ")";
  return {
    list: {
      type: "list",
      raw: "",
      ...(t ? { ordered: t, start: parseInt(e, 10) } : { ordered: t, start: "" }),
      loose: !1,
      items: [],
    },
    before: "",
    src: e,
    end: 0,
    taken: 0,
    kind: n,
    endsInBlank: !1,
  };
}
function mo(e, n) {
  let { list: t, src: r, end: i } = e,
    o = Ke(r, i, e.kind);
  if (o === -1) return;
  let s = $n(r, i, o);
  t.loose ||= e.endsInBlank;
  let a = s.content,
    l = n ? d(Vi, a, 0) : -1,
    u = l !== -1,
    c = u ? a.charCodeAt(1) !== 32 : void 0;
  if (u) a = a.slice(l);
  let f = ye(s, r) ? a.trimEnd() : a,
    p = { type: "list_item", raw: "", task: u, checked: c, loose: !1, text: f, tokens: [] };
  t.items.push(p);
  let b = a.slice(f.length);
  return { token: p, src: r, before: "", end: s.stop, taken: 0, item: s, cut: b };
}
function xo(e, { token: n, src: t, before: r, taken: i, item: o }) {
  if (r) (n.raw = r.slice(e.end) + t.slice(0, o.end)), (e.before += r), (e.src = t), (e.taken = i);
  else n.raw = t.slice(e.end, o.end);
  (e.end = o.end), (e.endsInBlank = o.endsInBlank);
}
function ko({ list: e, before: n, src: t, end: r, taken: i }) {
  let o = e.items.at(-1);
  if (!o) return;
  o.raw = o.raw.trimEnd();
  let s = t.slice(0, Math.max(i, t.slice(0, r).trimEnd().length));
  return ((e.raw = n ? n + s : s), To(e));
}
function To(e) {
  let { items: n } = e;
  for (let t = 0; !e.loose && t < n.length; t++) {
    let { tokens: r } = L(n, t);
    for (let i = 0; !e.loose && i < r.length; i++) {
      let { type: o, raw: s } = L(r, i);
      e.loose =
        o === "space" &&
        s.indexOf(`
`) !==
          s.lastIndexOf(`
`);
    }
  }
  for (let t = 0; e.loose && t < n.length; t++) L(n, t).loose = !0;
  return e;
}
function bo(e, n) {
  let t = fe(e, 10),
    r =
      t.lastIndexOf(`
`) + 1,
    i = t.includes("=", r) ? 1 : 2;
  return wt(e, i, t.slice(0, r - 1), n);
}
function wt(e, n, t, { lexer: r }) {
  return { type: "heading", raw: e, depth: n, text: t, tokens: r.inline(t) };
}
function Et(e) {
  return e.split(Rt).join(" ").toLowerCase();
}
function yt(e, n, t, r) {
  let i = [];
  for (let o = 0; o < t.length; o++) {
    let s = n[o] ?? "",
      a = L(t, o);
    i.push({ text: s, tokens: e.inline(s), header: r, align: a });
  }
  return i;
}
function At(e, n, t, r, i) {
  let o = i || null,
    s = t.replaceAll("\\[", "[").replaceAll("\\]", "]");
  if (n.charCodeAt(0) === 33) return { type: "image", raw: n, href: r, title: o, text: s };
  e.state.inLink = !0;
  let a = e.inlineTokens(s);
  return ((e.state.inLink = !1), { type: "link", raw: n, href: r, title: o, text: s, tokens: a });
}
function Se(e, n, t) {
  return {
    type: "link",
    raw: e,
    text: n,
    href: t + n,
    tokens: [{ type: "text", raw: n, text: n }],
  };
}
var St = Dt(["table", "lheading", "paragraph", "text"], {
    "\n": ["space"],
    " \t": ["space", "code"],
    "`~": ["fences"],
    "#": ["heading"],
    _: ["hr"],
    "-*": ["hr", "list"],
    "+0123456789": ["list"],
    ">": ["blockquote"],
    "<": ["html"],
    "[": ["def"],
  }),
  _t = Dt(["inlineText"], {
    "\\": ["escape", "br"],
    " ": ["br"],
    "\n": [],
    "<": ["tag", "autolink"],
    "![": ["link", "reflink"],
    "*": ["emStrong"],
    _: ["emStrong", "url"],
    "`": ["codespan"],
    "~": ["del"],
    "": ["url"],
  }),
  Mt = /^[\t\n ]+/,
  Eo = /^\n+/,
  yo = /\n[\t ]+/g,
  Ao = ["paragraph", "text", "def"],
  Lo = [],
  Pt = 2048;
class fve {
  options;
  static rules = { ...te, block: { normal: qe.block, gfm: te.block } };
  tokens;
  tokenizer;
  state = { inLink: !1, inRawBlock: !1, top: !0 };
  hasReadStatefulTag = !1;
  blockRest = "";
  noSetextUntil = 1 / 0;
  wideRows;
  hasDefinitions = !1;
  opening;
  #n = [];
  #e;
  #t = new z();
  #r;
  constructor(e) {
    this.options = e;
    let n = Boolean(e.gfm);
    (this.tokens = Object.assign([], { links: Object.create(null) })),
      (this.#e = this.tokenizer = e.tokenizer ||= new uve()),
      (this.tokenizer.lexer = this),
      (this.tokenizer.isGfm = n),
      (this.tokenizer.rules = n ? te : qe);
  }
  lex(e, n = "") {
    this.blockTokens(
      e
        .replaceAll(
          `\r
`,
          `
`,
        )
        .replaceAll(
          "\r",
          `
`,
        ),
      this.tokens,
    );
    for (let { text: t, into: r } of this.#n)
      if (t.length > Pt || t.includes(n)) this.inlineTokens(t, r);
    return ((this.#n = []), this.tokens);
  }
  blockTokens(e, n = [], t) {
    let r = this.#o(e, n, t);
    this.#r = r;
    let i;
    for (;;) {
      if (!this.#a(r, i)) break;
      i = this.#e[r.method](r.rest);
    }
    return (
      (this.#r = r.outer),
      (this.noSetextUntil = r.outerNoSetextUntil),
      (this.wideRows = r.outerWideRows),
      (this.state.top = !0),
      r.tokens
    );
  }
  inline(e, n = []) {
    let t = { text: e, into: n };
    return (this.#n.push(t), t.into);
  }
  inlineTokens(e, n = []) {
    let t = this.#o(e, n, void 0),
      r;
    for (;;) {
      if (!this.#l(t, r)) break;
      r = this.tokenizer.emStrong(t.rest, t.mask, t.before);
    }
    return ((this.#t = t.outerNotes), t.tokens);
  }
  notes() {
    return this.#t;
  }
  #o(e, n, t) {
    let r = {
      text: e,
      rest: e,
      tokens: n,
      last: n.at(-1),
      tried: 0,
      method: "text",
      isParagraphOpen: !1,
      container: t,
      outer: this.#r,
      passed: "",
      owed: "",
      before: "",
      mask: void 0,
      opening: this.opening,
      outerNotes: this.#t,
      outerNoSetextUntil: this.noSetextUntil,
      outerWideRows: this.wideRows,
    };
    return ((this.#t = new z()), (this.noSetextUntil = 1 / 0), (this.wideRows = void 0), r);
  }
  #a(e, n) {
    let { rest: t, tried: r, method: i, last: o } = e,
      s = n;
    if (!s && e.passed)
      (t = e.passed + t), (e.passed = ""), (this.noSetextUntil = 1 / 0), (this.wideRows = void 0);
    for (;;) {
      if (s) {
        let u = o?.type;
        if (i === "space" && o && s.raw.length === 1)
          o.raw += `
`;
        else if (
          i === "code" || i === "def"
            ? u === "paragraph" || u === "text"
            : i === u && (i === "text" || (i === "paragraph" && e.isParagraphOpen))
        ) {
          let c = "text" in s ? s.text : s.raw;
          this.#i(o, s.raw, c);
        } else if (i !== "def") e.tokens.push((o = s));
        else this.#s(s);
        if (e.passed) {
          let { length: c } = e.passed;
          (t = s.raw.length < c ? (e.passed + t).slice(s.raw.length) : t.slice(s.raw.length - c)),
            (e.passed = ""),
            (this.noSetextUntil = 1 / 0),
            (this.wideRows = void 0);
        } else t = t.slice(s.raw.length);
        (e.isParagraphOpen &&= i !== "paragraph"), (r = 0);
      }
      if (!t && e.container && wo(e, i, s, o)) (t = this.#u(e)), (o = e.tokens.at(-1));
      if (!t) return !1;
      this.blockRest = t;
      let a = g(t, _(t, 0)),
        l = St[a + 1] ?? St[1];
      s = void 0;
      while (!s) {
        if (((i = l[r++] ?? Bt()), i === "blockquote" || i === "list"))
          return ((e.rest = t), (e.tried = r), (e.method = i), (e.last = o), !0);
        if (i !== "paragraph" || this.state.top) s = this.#e[i](t);
      }
    }
  }
  #l(e, n) {
    let { extensions: t = Lo } = this.options,
      { links: r } = this.tokens,
      { tokens: i } = e,
      { rest: o, tried: s, before: a, last: l } = e,
      u = n,
      c;
    for (;;) {
      if (u) {
        let p = c === "inlineText";
        if (l?.type === "text" && u.type === "text" && (p || c === "reflink"))
          (l.text += u.text), (l.raw += u.raw);
        else i.push((l = u));
        if (!p || !u.raw.endsWith("_")) a = p ? u.raw.slice(-1) : "";
        (o = o.slice(u.raw.length)), (s = 0);
      }
      if (!o) return ((this.opening = void 0), !1);
      u = c = void 0;
      for (let p = 0; !u && s === 0 && p < t.length; p++)
        u = L(t, p).tokenizer.call({ lexer: this }, o, i);
      let f = _t[o.charCodeAt(0) + 1] ?? _t[1];
      while (!u) {
        if (((c = f[s++] ?? Bt()), c === "emStrong"))
          return (
            (e.mask ??= Ro(e, this.hasDefinitions ? r : void 0)),
            (this.opening = e),
            (e.rest = o),
            (e.tried = s),
            (e.before = a),
            (e.last = l),
            !0
          );
        if (c !== "url" || !this.state.inLink) u = this.#e[c](o, r);
      }
    }
  }
  #u(e) {
    let n = [e];
    for (let t = 0; ; ) {
      let r,
        i = t;
      for (;;) {
        let { container: a, outer: l } = L(n, i);
        r = Wn(a, Boolean(l?.container));
        let { src: u, end: c, item: f, cut: p } = a;
        if (
          r !== void 0 ||
          !l?.container ||
          c < u.length ||
          f?.endsInBlank ||
          p.includes(`
`) ||
          u !== l.rest
        )
          break;
        n[++i] = l;
      }
      let o = "",
        s = "";
      if (r !== void 0) {
        let a = L(n, (t = i)).container;
        (o = `${a.cut}
${r}`),
          (s = J(a)),
          (a.token.text += o + s);
      }
      for (; s || r === void 0; t--) {
        let a = n[t];
        if (a.owed) (o = a.owed + o), (a.owed = "");
        if (t === 0) {
          let l = o && this.#c(e, o, s);
          if (l || r === void 0 || !Ct(e.tokens.at(-1)) || V.test(s)) return l;
          o = "";
          break;
        }
        if (o) {
          let l = L(n, t - 1).container;
          if (l.item && s) {
            let u = ze(s, 0, l.item);
            if (u !== -1) (o += s.slice(0, u)), (s = s.slice(u));
          }
          if (
            ((a.passed += a.rest),
            (l.before += a.rest),
            (l.src = a.rest = s ? o + s : o),
            (l.end = l.taken = o.length),
            l.cut)
          )
            o = l.cut + o;
          (s = J(l)), (l.token.text += s ? o + s : o);
        }
      }
      L(n, t).owed += o;
    }
  }
  #c(e, n, t) {
    let r = e.tokens.at(-1)?.type ?? "",
      i = e.tokens.at(-1);
    if (((this.noSetextUntil = 1 / 0), (this.wideRows = void 0), i && Ct(i)))
      this.#i(i, n, Nt(n, r), "");
    else {
      let l = n.replace(Mt, "");
      for (let p; e.text && (p = this.#e.def(l)); )
        this.#s(p), (l = l.slice(p.raw.length).replace(Mt, ""));
      if (!l) return t.replace(Eo, "");
      let u = this.state.top ? "paragraph" : "text",
        c = Nt(l, u),
        f = { type: u, raw: l, text: c, tokens: this.inline(c) };
      e.tokens.push((i = f));
    }
    if (((e.isParagraphOpen = !0), !t)) return "";
    let o = `x${t}`,
      s = this.#e.lheading(o),
      a = s || (i.type === "paragraph" && this.#e.paragraph(o));
    if (!a) return t;
    if ((this.#i(i, a.raw.slice(1), a.text.slice(1), ""), s))
      (i.type = "heading"), (i.depth = s.depth);
    return o.slice(a.raw.length);
  }
  #s({ tag: e, href: n, title: t }) {
    if (!Object.hasOwn(this.tokens.links, e))
      (this.tokens.links[e] = { href: n, title: t }), (this.hasDefinitions = !0);
  }
  #i(
    e,
    n,
    t,
    r = `
`,
  ) {
    (e.raw += r + n), (e.text += r + t);
    let i = this.#n.findLastIndex(({ into: o }) => o === e.tokens);
    if (i !== -1) (this.#n.length = i + 1), (L(this.#n, i).text = e.text);
  }
}
function Ro({ text: e, opening: n }, t) {
  return (
    (n?.mask !== void 0 && e.length > Pt && !(t && e.includes("["))
      ? rt(n.text, n.mask, n.text.length - n.rest.length, e)
      : void 0) ?? tt(e, t)
  );
}
function wo({ container: e }, n, t, r) {
  if (!t) return e?.token.type === "list_item" && e.token.task;
  return (n === "code" ? r !== t : Ao.includes(n)) && !V.test(t.raw);
}
function Ct(e) {
  return e?.type === "paragraph" || e?.type === "text";
}
function Nt(e, n) {
  return n === "text"
    ? e.replace(
        yo,
        `
`,
      )
    : e;
}
function Bt() {
  throw Error("Markdown lexing stopped short");
}
function Dt(e, { "": n = [], ...t }) {
  let r = Array(128 + 1).fill([...n, ...e]);
  for (let [i, o] of Object.entries(t)) {
    let s = [...o, ...e];
    for (let a of i) r[a.charCodeAt(0) + 1] = s;
  }
  return ((r[0] = r[10 + 1]), r);
}
var Ft = /["&'<>]/g,
  So = /&(?:\w+|#(?:x[\dA-F]{1,6}|\d{1,7}));/iy,
  _o = { '"': "&quot;", "&": "&amp;", "'": "&#39;", "<": "&lt;", ">": "&gt;" };
function Ve(e) {
  return $t(e, !1);
}
function oe(e) {
  return $t(e, !0);
}
function N(e, n, t = "") {
  return `<${e}${t}>${n}</${e}>`;
}
function se(e, n) {
  return n ? ` ${e}="${oe(n)}"` : "";
}
function _e(e) {
  try {
    return e.split("%").map(encodeURI).join("%");
  } catch {
    return;
  }
}
function $t(e, n) {
  let t = "",
    r = 0;
  for (let i = m(Ft, e, 0); i < e.length; i = m(Ft, e, i + 1))
    if (!n || d(So, e, i) === -1) (t += e.slice(r, i) + _o[e.charAt(i)]), (r = i + 1);
  return t + e.slice(r);
}
class Je {
  renderer;
  constructor(e) {
    this.renderer = e;
  }
  parseInline(e) {
    let n = "";
    for (let t of e) n += this.#e(t);
    return n;
  }
  parse(e, n = !0) {
    let t = "",
      r;
    for (let i of e) {
      if (i.type === "text") {
        let o = this.#e(i);
        r =
          r === void 0
            ? o
            : `${r}
${o}`;
        continue;
      }
      if (r !== void 0) (t += this.#n(r, n)), (r = void 0);
      t += this.#e(i);
    }
    return r === void 0 ? t : t + this.#n(r, n);
  }
  #n(e, n) {
    if (!n) return e;
    let t = { raw: e, text: e };
    return this.renderer.paragraph({
      type: "paragraph",
      ...t,
      tokens: [{ type: "text", ...t, escaped: !0 }],
    });
  }
  #e(e) {
    let { renderer: n } = this,
      t = e.type === "escape" ? "text" : e.type;
    return Reflect.get(n, t).call(n, e);
  }
}
var Mo = /\s|$/;
class Me {
  parser = new Je(this);
  text(e) {
    if (e.type === "text") {
      if (e.tokens) return this.parser.parseInline(e.tokens);
      if (e.escaped) return e.text;
    }
    return oe(e.text);
  }
  html(e) {
    return e.text;
  }
  br(e) {
    return "<br>";
  }
  codespan(e) {
    return N("code", Ve(e.text));
  }
  em(e) {
    return W(this, "em", e);
  }
  strong(e) {
    return W(this, "strong", e);
  }
  del(e) {
    return W(this, "del", e);
  }
  image(e) {
    let n = e.text.replaceAll('"', "&quot;"),
      t = _e(e.href);
    return t === void 0 ? oe(e.text) : `<img src="${t}" alt="${n}"${se("title", e.title)}>`;
  }
  link(e) {
    let n = _e(e.href);
    return n === void 0
      ? this.parser.parseInline(e.tokens)
      : W(this, "a", e, ` href="${n}"${se("title", e.title)}`);
  }
  space(e) {
    return "";
  }
  hr(e) {
    return `<hr>
`;
  }
  paragraph(e) {
    return `${W(this, "p", e)}
`;
  }
  heading(e) {
    return `${W(this, `h${e.depth}`, e)}
`;
  }
  code(e) {
    let n = e.lang ?? "",
      t = C(n, 0) === 0 && n.slice(0, n.search(Mo)),
      r = Ve(e.text),
      i = r.endsWith(`
`)
        ? r
        : `${r}
`,
      o = se("class", t ? `language-${t}` : "");
    return `${N("pre", N("code", i, o))}
`;
  }
  blockquote(e) {
    return X("blockquote", this.parser.parse(e.tokens));
  }
  list(e) {
    let n = e.items.map((t) => this.listitem(t)).join("");
    if (!e.ordered) return X("ul", n);
    return X("ol", n, e.start === 1 ? "" : ` start="${e.start}"`);
  }
  listitem(e) {
    let n = Boolean(e.loose),
      t = e.task ? `${this.checkbox({ checked: Boolean(e.checked) })} ` : "";
    if (!t || !n)
      return `${N("li", t + this.parser.parse(e.tokens, n))}
`;
    let r = e.tokens[0];
    if (r?.type === "paragraph") {
      let i = r.tokens?.[0];
      if (((r.text = t + r.text), i?.type === "text")) (i.text = t + oe(i.text)), (i.escaped = !0);
    } else e.tokens.unshift({ type: "text", raw: t, text: t, escaped: !0 });
    return `${N("li", this.parser.parse(e.tokens, !0))}
`;
  }
  checkbox(e) {
    return `<input${e.checked ? ' checked=""' : ""} disabled="" type="checkbox">`;
  }
  table(e) {
    let n = "",
      t = "";
    for (let r = -1; r < e.rows.length; r++) {
      let o = (r < 0 ? e.header : L(e.rows, r)).map((s) => this.tablecell(s)).join("");
      if (r < 0) n = X("thead", this.tablerow({ text: o }));
      else t += this.tablerow({ text: o });
    }
    return X("table", n + (t && N("tbody", t)));
  }
  tablerow(e) {
    return X("tr", e.text);
  }
  tablecell(e) {
    let n = e.header ? "th" : "td";
    return `${W(this, n, e, se("align", e.align))}
`;
  }
}
function W({ parser: e }, n, t, r) {
  return N(n, e.parseInline(t.tokens), r);
}
function X(e, n, t) {
  return `${N(
    e,
    `
${n}`,
    t,
  )}
`;
}
class r2e {
  defaults = { gfm: !0 };
  constructor(...e) {
    this.use(...e);
  }
  use(...e) {
    for (let { gfm: n, tokenizer: t, renderer: r, extensions: i } of e) {
      let { defaults: o } = this;
      this.defaults = {
        gfm: n ?? o.gfm,
        tokenizer: t ? Wt(o.tokenizer ?? new uve(), t) : o.tokenizer,
        renderer: r ? Wt(o.renderer ?? new Me(), r) : o.renderer,
        extensions: i ? i.toReversed().concat(o.extensions ?? []) : o.extensions,
      };
    }
    return this;
  }
  lexer(e) {
    return new fve(this.defaults).lex(e);
  }
  parse(e) {
    let { renderer: n = new Me() } = this.defaults;
    return n.parser.parse(this.lexer(e));
  }
}
function Wt(e, n) {
  let t = e;
  for (let [r, i] of Object.entries({ ...n })) {
    let o = Reflect.get(t, r);
    Reflect.set(e, r, (...s) => {
      let a = i.apply(e, s);
      return a !== !1 ? a : Reflect.apply(o, e, s);
    });
  }
  return e;
}
var FQ = new r2e();
var M = 1000,
  Ut = 16000,
  Gt = 100,
  Io = 4000,
  en = 100,
  Kt = M * Gt,
  q = fve.rules.block.gfm,
  jt = /\r\n?/g,
  Oo = `x
`,
  No = /^\n*/,
  Bo = /\n*$/,
  TCa = new RegExp(`^(?:[^\\n]+\\n){1,${en}}? {0,3}(?:=+|-+) *(?:\\n|$)`);
function Po() {
  let e = 0;
  return {
    isHeld: () => e > 0,
    during: (n) => {
      e += 1;
      try {
        return n();
      } finally {
        e -= 1;
      }
    },
  };
}
var ACa = Po();
function Qud(e, n) {
  let t = new fve(e.defaults);
  return (n.includes("<") && t.lex(n), t.state.inLink || t.state.inRawBlock);
}
function B6o(e) {
  let n = e.replace(
    jt,
    `
`,
  );
  return rn(B([], n, M)).length === n.length && !ae(n.slice(q.fences.exec(n)?.[0].length));
}
function H9e(e, n) {
  let t = !B6o(n);
  return { tokens: t ? ACa.during(() => Do(e, n)) : e.lexer(n), isWindowed: t };
}
function qYr(e) {
  let n = "tokens" in e;
  return sn(e)
    ? e.items
    : Ce(e)
      ? [...e.header, ...e.rows.flat()].flatMap((t) => t.tokens)
      : n
        ? (e.tokens ?? [])
        : [];
}
function Do(e, n) {
  let t = [],
    r = B(
      [],
      n.replace(
        jt,
        `
`,
      ),
      M,
    );
  while (r.rest !== "") {
    r = { declining: r.declining, ...Fo(e, r) };
    for (let i of r.taken) {
      let o = t.at(-1);
      o?.type === "space" && i.type === "space" ? (o.raw += i.raw) : t.push(i);
    }
  }
  return t;
}
function Fo(e, n) {
  let t = rn(n),
    { header: r = "", fromRow: i = n.rest } = n.declining ?? {},
    o = t.length + i.length <= n.rest.length && t.startsWith(r);
  return $o(e, t) ? Ie(n.rest) : o ? nn(e, n.rest) : Uo(e, n, t);
}
function $o(e, n) {
  let r = ae(n) ? new fve(e.defaults).blockTokens(n) : [],
    i = !1;
  while (!i && r.length > 0) (i = r.some((o) => Wo(o).some(ae))), (r = r.flatMap(qYr));
  return i;
}
function Wo(e) {
  let n =
    (on(e) || e.type === "heading" || e.type === "text") &&
    "text" in e &&
    typeof e.text === "string";
  return Ce(e) ? [e.raw] : n ? [e.text] : [];
}
function Uo(e, n, t) {
  let r = e.lexer(t),
    o = t.length === n.rest.length ? r.length : Zo(r, t),
    s = Yt(r, o, t);
  return s > 0 ? B(r.slice(0, o), n.rest.slice(s), M) : Ho(e, n, r);
}
function Ho(e, n, t) {
  let [r] = t,
    i = t.length === 1,
    o = i && on(r) && !Xt(n.rest),
    s = i && Ce(r),
    a = pJs(r?.raw ?? ""),
    l = n.declining?.fromRow ?? n.rest,
    u = s && a.length + l.length <= n.rest.length && !tn(e, a + l.slice(0, D(l, 0, 1)));
  return o ? zt(e, n.rest) : u ? nn(e, n.rest) : s ? zo(e, r, n.rest) : Go(n, t);
}
function Go(e, n) {
  let [t] = n,
    r = n.findLastIndex(Qt) <= 0,
    i = r && n.some(vt),
    o = e.lines < Ut && !(i && on(t)),
    s = r && sn(t),
    a = r && (t?.type === "code" || (i && t?.type !== "html"));
  return o ? B([], e.rest, Ut) : s ? Ko(e, t) : a ? B(n, vo(e), e.lines) : Ie(e.rest);
}
function Ko(e, n) {
  let t = n.items.slice(0, -1),
    r = Y(t);
  return r !== "" && e.rest.startsWith(r)
    ? B([ns(n, r, t)], e.rest.slice(r.length), e.lines)
    : Ie(e.rest);
}
function zt(e, n) {
  let t = jo(n),
    r = D(t.text, 0, Io) === t.text.length && !ae(t.text);
  return B(
    [{ ...t, tokens: r ? new fve(e.defaults).inlineTokens(t.text) : [Zt(t.text)] }],
    n.slice(t.raw.length),
    M,
  );
}
var nn = (e, n) => (Xt(n) ? Ie(n) : zt(e, n));
function Xt(e) {
  return TCa.test(e) && q.lheading.test(e);
}
function jo(e) {
  let n = Vo(),
    t = Ht(e, "");
  while (t.nextLines !== "")
    (n.text +=
      n.raw === ""
        ? t.nextLines
        : `
${t.nextLines}`),
      (n.raw += t.nextLines + t.lineBreak),
      (t = Ht(t.isOpen ? e.slice(n.raw.length) : "", Oo));
  return n;
}
function Ht(e, n) {
  let t = D(e, 0, M),
    r =
      e[t - 1] ===
      `
`
        ? t - 1
        : t,
    i = (q.paragraph.exec(n + e.slice(0, D(e, t, 1)))?.[0] ?? n).slice(n.length),
    o = i.slice(0, r),
    s = i.length > r,
    a =
      s ||
      q.newline.exec(e.slice(o.length))?.[0] ===
        `
`;
  return {
    nextLines: o,
    lineBreak: a
      ? `
`
      : "",
    isOpen: s,
  };
}
function zo(e, n, t) {
  let r = pJs(n.raw),
    i = qo(r, t),
    o = qt(t.slice(r.length, i), M),
    s = [],
    a = !1;
  while (!a && s.length < o.length) {
    let u = tn(e, r + (o[s.length] ?? ""));
    (a = u === void 0), u && s.push(u);
  }
  let l = t.slice(0, i) + (No.exec(t.slice(i))?.[0] ?? "");
  return a
    ? Xo(e, r, o.slice(0, s.length + 1), t)
    : B(
        [
          es(
            n,
            l,
            s.flatMap((u) => u.rows),
          ),
        ],
        t.slice(l.length),
        M,
      );
}
function Xo(e, n, t, r) {
  let i = nn(e, r),
    o = n.length + t.join("").length,
    s = r.length - i.rest.length < o,
    a = s ? qt(t.at(-1) ?? "", 1) : [],
    l = Math.floor(Kt / n.length),
    u = a.slice(0, l).findIndex((p) => !tn(e, n + p)),
    c = u >= 0 ? u : l < a.length ? l : 0,
    f = r.slice(o - a.slice(c).join("").length);
  return { ...i, declining: s ? { header: n, fromRow: f } : void 0 };
}
function qo(e, n) {
  let t = e.length,
    r = t < n.length;
  while (r) {
    let i = n.slice(t, D(n, t, M)),
      o = Yo(e, i);
    (t += o), (r = o === i.length && t < n.length);
  }
  return t;
}
function Yo(e, n) {
  let t = (q.table.exec(e + n)?.[0] ?? e).slice(e.length),
    r = t.replace(Bo, "");
  return r !== "" && t.length > r.length ? r.length + 1 : r.length;
}
function tn(e, n) {
  let [t] = ae(n) ? [] : e.lexer(n);
  return Ce(t) && t.raw.length === n.length ? t : void 0;
}
function qt(e, n) {
  let t = [];
  for (let r = 0; r < e.length; r = D(e, r, n)) t.push(e.slice(r, D(e, r, n)));
  return t;
}
function Zo(e, n) {
  let t = Qo(e),
    r = e.findLastIndex((s, a) => a < t && vt(s)) + 1,
    i = t,
    o = 0;
  for (let s = e.length - 1; s >= r && o <= en; s--)
    (o += It(
      e[s]?.raw ?? "",
      `
`,
    )),
      (i = o <= en ? Math.min(i, s) : i);
  return [r, i].find((s) => Yt(e, s, n) > 0) ?? 0;
}
function Qo(e) {
  let n = e.findLastIndex((r) => r.raw.trim() !== "");
  return sn(e[n]) ? n : Math.max(e.findLastIndex(Qt), 0);
}
var fJs = (e, n) => Y(e) === n;
function Zud(e, n, t) {
  let r = Y(e.slice(0, n)),
    i = Y(e.slice(n)),
    o = t.endsWith(i);
  return t.startsWith(r) ? r.length : o ? t.length - i.length : 0;
}
function Yt(e, n, t) {
  let r = Y(e.slice(0, n)),
    i = Y(e.slice(n)),
    o = r.length + i.length === t.length || t.startsWith(r),
    s = t.endsWith(i);
  return o ? r.length : s ? t.length - i.length : 0;
}
function D(e, n, t) {
  let r = n;
  for (let i = 0; i < t && r < e.length && r - n < t * Gt; i++) {
    let o = e.indexOf(
      `
`,
      r,
    );
    r = o === -1 ? e.length : o + 1;
  }
  return r;
}
function ae(e) {
  let n = 0,
    t = !1;
  while (!t && n < e.length) {
    let r = e.indexOf(
        `
`,
        n,
      ),
      i = r === -1 ? e.length : r;
    (t = i - n > Kt), (n = i + 1);
  }
  return t;
}
function rn({ rest: e, lines: n }) {
  return e.slice(0, D(e, q.fences.exec(e)?.[0].length ?? 0, n));
}
function vo(e) {
  return e.rest.slice(rn(e).length);
}
function pJs(e) {
  return e.slice(
    0,
    e.indexOf(
      `
`,
      e.indexOf(`
`) + 1,
    ) + 1,
  );
}
function B(e, n, t) {
  return { taken: e, rest: n, lines: t };
}
function Ie(e) {
  return B([Jo(e)], "", M);
}
function Vo() {
  return { type: "paragraph", raw: "", text: "", tokens: [] };
}
function Jo(e) {
  return { type: "paragraph", raw: e, text: e, tokens: [Zt(e)] };
}
function Zt(e) {
  return { type: "text", raw: e, text: e, escaped: !1 };
}
function es(e, n, t) {
  return { ...e, raw: n, rows: t };
}
function ns(e, n, t) {
  return { ...e, raw: n, items: t };
}
function Qt(e) {
  return e.type !== "space";
}
function vt(e) {
  return (
    e.type === "space" ||
    e.raw.endsWith(`

`)
  );
}
function on(e) {
  return e?.type === "paragraph";
}
function sn(e) {
  return e?.type === "list";
}
function Ce(e) {
  return e?.type === "table";
}
function Y(e) {
  return e.map((n) => n.raw).join("");
}
var ts = /\p{Default_Ignorable_Code_Point}/u,
  rs = /\p{Cf}/u,
  un = /[\u061C\u180B-\u180F\u200C-\u200F\u2800\uFE00-\uFE0F\u{1107F}\u{16FE4}]/u,
  er = /[\u{1107F}\u{16FE4}]/u,
  cn = /[\u200C\u200D]/g,
  is = {
    tokenizer: {
      def() {
        return;
      },
    },
  };
function Oe(e, n) {
  if (n < 128 && e.length === 1) return !1;
  return (
    ts.test(e) ||
    e === "\u2028" ||
    e === "\u2029" ||
    e === "\u2800" ||
    (n >= 55296 && n <= 57343) ||
    n === 1109742 ||
    rs.test(e) ||
    (n > 159 && T7e(n))
  );
}
function N9e(e) {
  for (let n of e) if (Oe(n, n.codePointAt(0) ?? 0)) return !0;
  return !1;
}
function nr(e, n) {
  if (typeof e === "string" && vGt(e)) return e;
  let t = "";
  for (let r of e) t += n(r, r.codePointAt(0) ?? 0) ? "\uFFFD" : r;
  return t;
}
function os(e, n) {
  let t = Array.from(e),
    r = "";
  for (let i = 0; i < t.length; i++) {
    let o = t[i] ?? "";
    r += n(
      o,
      o.codePointAt(0) ?? 0,
      t[i - 1]?.codePointAt(0) ?? Number.NaN,
      t[i + 1]?.codePointAt(0) ?? Number.NaN,
    )
      ? "\uFFFD"
      : o;
  }
  return r;
}
function ch(e) {
  return Xue(qne(e));
}
function YYr(e) {
  return Xue(qne(e, !0));
}
function QPe(e) {
  return Xue(n_d(e));
}
function XYr(e, n = !1) {
  return Xue(Eye(e, n));
}
function Ctn(e) {
  return ir(tr(e));
}
function tr(e) {
  return Ya(nr(e, Oe));
}
var GN = 2000,
  ss = 253;
function JYr(e) {
  return ss + (e.endsWith(".") && !e.endsWith("..") ? 1 : 0);
}
var VI = 200000;
function as(e, n = GN) {
  return ne(e, n) === e;
}
function Rtn(e) {
  return e.length <= GN && ch(Pso(e)).length <= GN;
}
function $R(e) {
  return (
    e.includes(`
`) || ie(e) > 80
  );
}
function Pso(e) {
  let n = ne(e, GN),
    t = n.replace(/\t/g, " ");
  return n === e ? t : `${t}\u2026`;
}
function Oso(e) {
  return ie(e.replace(/[\uFE0E\uFE0F\u180B-\u180F\u2800]/gu, "").trim()) > 0;
}
function QYr(e) {
  if (e.search(/[^\x20-\x7e]/) === -1) return e;
  return Array.from(e)
    .filter((n) => rr(n))
    .join("");
}
function rr(e) {
  let n = e.charCodeAt(0);
  if (n >= 32 && n <= 126) return !0;
  return ie(e.replace(/[\uFE0E\uFE0F\u180B-\u180F]/gu, "")) > 0;
}
var mJs = 8,
  ls = /\p{M}/u,
  us = new RegExp(
    `[^\\n\\x20-\\x7e\\u2500-\\u257f\\u3041-\\u3096\\u30a1-\\u30fa\\u4e00-\\u9fff\\uac00-\\ud7a3]{${mJs + 1},}`,
    "g",
  );
function CCa(e) {
  return ls.test(e) || !rr(e);
}
function pS(e) {
  if (typeof e !== "string") return Vt(e);
  return e.search(/[^\n\x20-\x7e]/) === -1 ? e : e.replace(us, Vt);
}
function Vt(e) {
  let n = "",
    t = 0,
    r = !1;
  for (let i of e) {
    if (
      i ===
      `
`
    ) {
      if (r) (n += "\uFFFD"), (r = !1);
      (n += i), (t = 0);
      continue;
    }
    if (!CCa(i)) {
      if (r) (n += "\uFFFD"), (r = !1);
      (n += i), (t = 0);
      continue;
    }
    if (t < mJs) {
      (n += i), t++;
      continue;
    }
    r = !0;
  }
  return r ? `${n}\uFFFD` : n;
}
function ir(e) {
  return Ya(pS(e));
}
function cs(e) {
  let n = Array.from(e),
    t = 0,
    r = n.length;
  while (t < r && !Oso(n[t] ?? "")) t++;
  while (r > t && !Oso(n[r - 1] ?? "")) r--;
  return n.slice(t, r).join("");
}
function an(e, n) {
  let t = e.charCodeAt(n === "end" ? e.length - 1 : 0);
  if (t > 32 && t <= 126) return String.fromCharCode(t);
  let r = Array.from(cs(e));
  return n === "end" ? r.at(-1) : r[0];
}
function or(e) {
  return an(e, "end") === "\u2026";
}
function efd(e) {
  let n = Array.from(e),
    t = n.length;
  for (;;) {
    let r = t;
    while (r > 0 && !Oso(n[r - 1] ?? "")) r--;
    if (r > 0 && n[r - 1] === "\u2026") {
      t = r - 1;
      continue;
    }
    break;
  }
  return n.slice(0, t).join("");
}
function Sie(e) {
  let n = [],
    t = !1;
  for (let r of Array.from(e)) {
    if (
      r !==
        `
` &&
      !Oso(r)
    ) {
      t = !0;
      continue;
    }
    if (r === "\uFFFD" && t) {
      t = !1;
      continue;
    }
    (t = !1), n.push(r);
  }
  return Oso(n.join(""));
}
function ds(e) {
  return /^[A-Za-z_$][\w$]*$/.test(e);
}
function aUt(e) {
  return Ctn(e);
}
function Iso(e) {
  return ir(
    Ya(
      os(e, (n, t, r, i) => {
        if (t === 65038 || t === 65039) return !(r > 127 || i === 8419);
        if (t === 8204 || t === 8205) return !(r > 127 && i > 127);
        if (t >= 6155 && t <= 6159) return !(r > 127);
        return Oe(n, t);
      }),
    ),
  );
}
function XO(e) {
  if (e === void 0) return !1;
  let n = Ctn(e)
    .replace(/\uFFFD/g, "")
    .replace(U2e, "")
    .replace(/\s+/g, " ")
    .trim();
  return n !== "" && ie(n) > 0;
}
var xtn = 48,
  Wj = 256;
function F9e(e) {
  let n = aUt(ne(e, Wj)),
    t = n.replace(/\s+/g, " ").trim();
  return Ot(ZYr(t, n, e.length > Wj), xtn);
}
function ZYr(e, n, t = !1) {
  let r = an(e, "start") === '"' || an(e, "end") === '"' || or(e);
  return e === n && !r && !t ? e : y(n);
}
function sr(e) {
  let n = aUt(ne(e, Wj)),
    t = n.replace(/\s+/g, " ").trim();
  return ZYr(t, n, e.length > Wj);
}
function mFe(e) {
  return ne(e, Wj) === e;
}
function $9e(e, n) {
  let t = new Map(),
    r = e.map((s) => {
      let a = n(s),
        l = a.replace(cn, "").normalize("NFC"),
        u = t.get(l) ?? new Set();
      return (u.add(s), t.set(l, u), { raw: s, shown: a, colliding: u });
    }),
    i = (s) =>
      y(ne(s, GN)).replace(
        /[\u007f-\uffff]/g,
        (a) => `\\u${a.charCodeAt(0).toString(16).padStart(4, "0")}`,
      ) + (s.length > GN ? "\u2026" : ""),
    o = new Map();
  return r.map(({ raw: s, shown: a, colliding: l }) => {
    if (l.size === 1) return a;
    let u = i(s),
      c = o.get(u) ?? new Map();
    o.set(u, c);
    let f = c.get(s) ?? c.size + 1;
    return (c.set(s, f), f > 1 ? `${u} (#${f})` : u);
  });
}
function j6o(e) {
  let n = new Map();
  for (let o of e) n.set(o, ds(o) ? o : y(Ctn(o)));
  let t = new Map();
  for (let o of n.values()) t.set(o, (t.get(o) ?? 0) + 1);
  let r = fs(e),
    i = new Map();
  for (let o of e) {
    let s = n.get(o) ?? "",
      a = (t.get(s) ?? 0) > 1 || r.has(o.normalize("NFC"));
    i.set(
      o,
      a
        ? y(o).replace(
            /[\u007f-\uffff]/g,
            (l) => `\\u${l.charCodeAt(0).toString(16).padStart(4, "0")}`,
          )
        : s,
    );
  }
  return i;
}
function fs(e) {
  let n = new Map(),
    t = new Set();
  for (let r of e) {
    let i = r.normalize("NFC"),
      o = n.get(i);
    if (o !== void 0 && o !== r) t.add(i);
    else n.set(i, r);
  }
  return t;
}
function yD(e) {
  return typeof e === "string" && PIn(e) ? "" : String(ZPe(e));
}
function ZPe(e) {
  let n = typeof e === "string" && !PIn(e) ? e : n1t;
  return BOe(F9e(n));
}
function PIn(e) {
  return e === "" || ie(ne(e, Wj)) === 0;
}
function ps(e) {
  return e
    .replace(/_+/g, " ")
    .trim()
    .replace(/\b\w/g, (n) => n.toUpperCase());
}
function e8r(e) {
  let n = ne((e.scope === "claudeai" ? e.displayName : void 0) ?? "", Wj),
    t = ne(e.title ?? "", Wj),
    r = Iso(ne(e.serverName, Wj)),
    i = XO(n) ? Iso(n) : Sie(r) ? r : "(unnamed server)",
    o = ne(e.toolName, Wj),
    s = aUt(ps(o)),
    a = aUt(o),
    l = XO(t) ? Iso(t) : Sie(s) ? s : Sie(a) ? a : "(unnamed tool)";
  return BOe(Ot(`${i} \u2014 ${l}`.replace(/\s+/g, " ").trim(), xtn));
}
function t8r(e) {
  return BOe(Fkt(e, "(unnamed tool)"));
}
function Fkt(e, n) {
  let t = F9e(e);
  return Sie(t) ? t : n;
}
function qa(e, n) {
  if (typeof e !== "string") return { text: BOe(""), needsGutter: !1 };
  let t = Pso(e),
    r = n?.keepsJoiners === !0,
    i = r ? YYr : ch,
    o = n?.mayBeShown === !0 ? XYr(t, r) : i(t),
    s = o.length > GN ? Jt(o, r) : void 0,
    a = Xue(pS(s === void 0 ? o : `${s.length > GN + 14 ? Jt(o, !1) : s}\u2026`));
  return { text: BOe(a), needsGutter: $R(a) };
}
function O$(e) {
  if (typeof e !== "string") return null;
  if (!mFe(e) || e.trim() === "" || ie(e) === 0) return null;
  if (pS(e) !== e) return null;
  return { display: BOe(sr(e)) };
}
var le = "(value cannot be shown in full \u2014 approval withheld; one-time options only)",
  gs = 1e4,
  hs = 64;
function ln(e, n, t = 0) {
  if (typeof e === "string") {
    if (e.length + 2 > n.unitsRemaining) throw Error("payload exceeds the serialization budget");
    let o = y(e);
    if (((n.unitsRemaining -= o.length), n.unitsRemaining < 0))
      throw Error("payload exceeds the serialization budget");
    return o;
  }
  if (typeof e === "number") {
    let o = Number.isFinite(e) ? String(e) : "null";
    if (((n.unitsRemaining -= o.length), n.unitsRemaining < 0))
      throw Error("payload exceeds the serialization budget");
    return o;
  }
  if (typeof e === "boolean" || e === null) {
    if (((n.unitsRemaining -= String(e).length), n.unitsRemaining < 0))
      throw Error("payload exceeds the serialization budget");
    return String(e);
  }
  if (typeof e === "bigint") throw Error("bigint payload cannot be serialized");
  if (typeof e !== "object") return;
  if (t >= hs) throw Error("payload exceeds the serialization depth wall");
  if (Array.isArray(e)) {
    let o = e.length;
    if (typeof o !== "number" || !Number.isSafeInteger(o) || o < 0)
      throw Error("payload length is not an honest array length");
    if (((n.elementsRemaining -= o), n.elementsRemaining < 0))
      throw Error("payload exceeds the element serialization wall");
    if (((n.unitsRemaining -= 2 + (o > 0 ? o - 1 : 0)), n.unitsRemaining < 0))
      throw Error("payload exceeds the serialization budget");
    let s = [];
    for (let a = 0; a < o; a++) {
      let l = ln(e[a], n, t + 1);
      if (l === void 0) {
        if (((n.unitsRemaining -= 4), n.unitsRemaining < 0))
          throw Error("payload exceeds the serialization budget");
        s.push("null");
      } else s.push(l);
    }
    return `[${s.join(",")}]`;
  }
  let r = Object.entries(e);
  if (((n.elementsRemaining -= r.length), n.elementsRemaining < 0))
    throw Error("payload exceeds the element serialization wall");
  if (((n.unitsRemaining -= 2), n.unitsRemaining < 0))
    throw Error("payload exceeds the serialization budget");
  let i = [];
  for (let [o, s] of r) {
    let a = ln(s, n, t + 1);
    if (a === void 0) continue;
    if (o.length + 2 > n.unitsRemaining) throw Error("payload exceeds the serialization budget");
    let l = y(o);
    if (((n.unitsRemaining -= l.length + 1 + (i.length > 0 ? 1 : 0)), n.unitsRemaining < 0))
      throw Error("payload exceeds the serialization budget");
    i.push(`${l}:${a}`);
  }
  return `{${i.join(",")}}`;
}
function hJs(e, n = GN, t = gs) {
  try {
    return ln(e, { unitsRemaining: n, elementsRemaining: t });
  } catch {
    return;
  }
}
function vw(e, n) {
  let t = typeof e === "string" ? e : hJs(e, n?.maxUnits);
  if (t === void 0) return { kind: "withheld", marker: BOe(le) };
  if (!as(t, n?.maxUnits)) return { kind: "withheld", marker: BOe(le) };
  let r = n?.softWrap ? nAd(t) : t,
    i = (n?.scrub === "key" ? tr(r) : n?.mayBeShown === !0 ? XYr(r) : ch(r)).replace(/\t/g, " "),
    o = n?.maxUnits ?? GN;
  if (n?.scrub !== "key" && i.length > o && qne(r).length > Math.max(o, r.length))
    return { kind: "withheld", marker: BOe(le) };
  let s = dn(n?.mayBeShown === !0 ? n8o(r) : r, i, n?.scrub === "key" ? er : un);
  if (
    s.some((a) =>
      pVe.test(
        n?.softWrap
          ? a.replaceAll(
              `
`,
              "",
            )
          : a,
      ),
    )
  )
    return { kind: "withheld", marker: BOe(le) };
  if (s.some(fn)) return { kind: "withheld", marker: BOe(le) };
  return { kind: "full", text: BOe(i), needsGutter: $R(i) };
}
function P4(e, n = ch(e)) {
  return dn(e, n).some((t) => pVe.test(t) || fn(t));
}
function tfd(e, n = ch(e)) {
  let t = dn(e, n);
  if (t.some(fn)) return "clamp";
  return t.some((r) => pVe.test(r)) ? "marker" : void 0;
}
function dn(e, n, t = un) {
  return son(n) || n.search(cn) !== -1 || er.test(e) ? [n, lUt(e, t)] : [n];
}
function fn(e) {
  return pS(e) !== e;
}
function OIn(e) {
  let n = aUt(ne(e, Wj)),
    t = n.replace(/\s+/g, " ").trim();
  return ZYr(
    t,
    n,
    t.includes(",") ||
      t.includes(";") ||
      QYr(t).includes(" and ") ||
      QYr(t).startsWith("and ") ||
      QYr(t).endsWith(" and") ||
      e.length > Wj ||
      pS(ne(e, Wj)) !== ne(e, Wj),
  );
}
function p7(e, n = sr) {
  return $9e(e, n).map((t) => BOe(t));
}
function Ld(e) {
  return e.replace(/[\n\r\u2028\u2029]/g, "\uFFFD");
}
function nfd(e, n) {
  let t = e.map((u) => vw(u, n)),
    r = new Map();
  e.forEach((u, c) => {
    let f = L(t, c);
    if (f.kind === "full" && !r.has(u)) r.set(u, Ld(f.text).replace(/\s+/g, " ").trim());
  });
  let i = e.filter((u, c) => L(t, c).kind === "full"),
    o = p7(i, (u) => r.get(u) ?? ""),
    s = [],
    a = 0,
    l = 0;
  for (let u of t)
    if (u.kind === "full") s.push({ text: String(o[a++]), withheld: !1 });
    else (l += 1), s.push({ text: `${u.marker} (#${l})`, withheld: !0 });
  return s;
}
function Ptn(e, n = !0) {
  if (typeof e !== "string") return eJr("");
  if (!n) return eJr(ch(e));
  let t = YYr(e);
  try {
    if (t.search(cn) === -1 || (uJs(t) === t && !ar(H9e(new r2e(is), t).tokens))) return eJr(t);
  } catch {}
  return eJr(ch(e));
}
function n8r(e) {
  return !fXr(
    e
      .flatMap(({ question: n, options: t }) => [
        n,
        ...t.flatMap((r) => [r.label, r.description, r.preview]),
      ])
      .filter((n) => typeof n === "string"),
  );
}
function o8r(e, n, t = !0) {
  if (e === void 0) return;
  if (e.length > n) return { kind: "withheld" };
  if (!XO(e)) return;
  let r = Ptn(e, t);
  return qne(e, r === YYr(e)).length > n || P4(e, r)
    ? { kind: "withheld" }
    : { kind: "full", markdown: r, raw: e };
}
function lUt(e, n = un) {
  return Ya(nr(e, (t, r) => Oe(t, r) && !n.test(t)));
}
function wie(e) {
  if (typeof e !== "string") return null;
  let n = Iso(ne(e, Wj)).replace(/\t/g, " ");
  if (!Sie(Co(n))) return null;
  if (or(Co(n))) return null;
  return BOe(Ei(n, 24, !0));
}
function ofd(e, ...n) {
  let t = e[0] ?? "";
  for (let r = 0; r < n.length; r++) (t += n[r] ?? ""), (t += e[r + 1] ?? "");
  return BOe(t);
}
function ar(e) {
  return e.some((n) =>
    ["code", "codespan", "html"].includes(n.type) ? Eye(n.raw) !== n.raw : ar(qYr(n)),
  );
}
function Jt(e, n) {
  return Eye(A7e(Eye(e, n), GN), n);
}
export {
  Rso,
  F6o,
  ow,
  $6o,
  Yud,
  Xud,
  Jud,
  iUt,
  uJs,
  U6o,
  KYr,
  VYr,
  xso,
  uve,
  fve,
  r2e,
  FQ,
  TCa,
  ACa,
  Qud,
  B6o,
  H9e,
  qYr,
  fJs,
  Zud,
  pJs,
  N9e,
  ch,
  YYr,
  QPe,
  XYr,
  Ctn,
  GN,
  JYr,
  VI,
  Rtn,
  $R,
  Pso,
  Oso,
  QYr,
  mJs,
  CCa,
  pS,
  efd,
  Sie,
  aUt,
  Iso,
  XO,
  xtn,
  Wj,
  F9e,
  ZYr,
  mFe,
  $9e,
  j6o,
  yD,
  ZPe,
  PIn,
  e8r,
  t8r,
  Fkt,
  qa,
  O$,
  hJs,
  vw,
  P4,
  tfd,
  OIn,
  p7,
  Ld,
  nfd,
  Ptn,
  n8r,
  o8r,
  lUt,
  wie,
  ofd,
};
