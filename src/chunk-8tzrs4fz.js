// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne, Dw, mr } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Ff } from "/$bunfs/root/chunk-2k2hej3w.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var b = /[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF]|[\uDC00-\uDFFF]/g;
function F(e) {
  return e.replace(b, (n) => (n.length === 2 ? n : ""));
}
var S = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}\u2800]|(?!\u0020)\p{Zs}/gu,
  R = 1024;
function xn(e) {
  if (typeof e !== "string") return "";
  return ne(htr(e.length > 4096 ? e.slice(0, 4096) : e), R);
}
function htr(e) {
  if (typeof e !== "string") return "";
  let n = e;
  for (let t = 0; t < 64; t++) {
    let r = F(n).replace(S, "");
    if (r === n) return r;
    n = r;
  }
  return "";
}
function yln(e) {
  if (typeof e !== "string") return "";
  return (e.length > 4096 ? e.slice(0, 4096) : e)
    .replace(b, (t) => (t.length === 2 ? t : " "))
    .replace(S, " ");
}
function nmo(e) {
  if (e.length > 16384) return null;
  let n = e;
  for (let t = 0; t < 64; t++) {
    let r = F(n).replace(S, "");
    if (r === n) return [...r].length <= 8192 ? r : null;
    n = r;
  }
  return null;
}
function DPd(e) {
  let n = e.slice(0, 3).map((r) => nmo(r) ?? "[elicitation URL too long to relay]"),
    t =
      e.length > 3
        ? ` \u2026and ${e.length - 3} more \u2014 re-run in the terminal to see all`
        : "";
  return `${n.join(", ")}${t}`;
}
var m = /^[\t\n\r ]*[[{]/;
function Loe(e, n, t = n) {
  if (!m.test(e)) return { members: 0, outsideStringsOnly: !0 };
  let r = 0,
    i = e.indexOf(":");
  while (i !== -1 && r <= t) r++, (i = e.indexOf(":", i + 1));
  if (r <= t) return { members: r, outsideStringsOnly: !1 };
  let u = 0;
  for (let s = 0; s < e.length; s++) {
    let o = e.charCodeAt(s);
    if (o === 58) {
      if (++u > n) return;
    } else if (o === 34) s = A(e, s);
  }
  return { members: u, outsideStringsOnly: !0 };
}
var w = 1024,
  P = 200000,
  W = 8,
  J = 4;
function bGt(e, n) {
  return k(e, n, 0);
}
function k(e, n, t) {
  if (!m.test(e)) return n < t ? void 0 : t;
  let r = t,
    i = 0,
    u = [],
    s = [],
    o = [];
  for (let c = 0; c < e.length && r <= n; c++) {
    let l = e.charCodeAt(c);
    if (l === 44 || l === 58) r += t;
    else if (l === 91 || l === 123) (r += t), i++;
    else if (l === 93 || l === 125) {
      if (u.at(-1) === i) u.pop(), (r += h(o, s.pop()));
      i--;
    } else if (l === 34) {
      let f = c;
      c = A(e, f);
      let N = e.charCodeAt(f + 1);
      if ((B(N) || N === 92) && c - f <= 61 && j(e, c)) {
        let g = 0,
          a = 0;
        for (let p = f + 1; p < c && a >= 0; p++) {
          let d = e.charCodeAt(p);
          if (d === 92 && e.startsWith("\\u003", p)) (p += 5), (d = e.charCodeAt(p));
          (a = !B(d) || a === 10 || (g === 0 && a > 0) ? -1 : a + 1), (g = g * 10 + (d - 48));
        }
        if (a > 0 && g < 4294967295) {
          if (u.at(-1) !== i) u.push(i), s.push(o.length);
          o.push(g);
        }
      }
    }
  }
  if (r > n) return;
  while (s.length > 0) r += h(o, s.pop());
  return r > n ? void 0 : r;
}
function h(e, n = 0) {
  let t = !0;
  for (let o = n + 1; o < e.length && t; o++) t = e[o - 1] <= e[o];
  if (!t && e.length - n <= 32) {
    for (let o = n + 1; o < e.length; o++) {
      let c = e[o],
        l = o;
      for (; l > n && e[l - 1] > c; l--) e[l] = e[l - 1];
      e[l] = c;
    }
    t = !0;
  }
  let r = e;
  if (!t) {
    r = new Uint32Array(e.length - n);
    for (let o = n; o < e.length; o++) r[o - n] = e[o];
    r.sort();
  }
  let i = t ? n : 0,
    u = 0,
    s = 0;
  for (let o = i; o < r.length; o++) {
    let c = r[o],
      l = o - i;
    if ((c >= w && c > 1.75 * u + 64) || (c >= P && c > 8 * l)) s = J;
    else u = c + 1;
  }
  return ((e.length = n), Math.ceil(u / W) + s);
}
function $_e(e, n) {
  if (!m.test(e)) return !0;
  let t = 0;
  for (let i of ["[", "{"]) {
    let u = e.indexOf(i);
    while (u !== -1 && t <= n) t++, (u = e.indexOf(i, u + 1));
  }
  if (t <= n) return !0;
  let r = 0;
  for (let i = 0; i < e.length; i++) {
    let u = e.charCodeAt(i);
    if (u === 91 || u === 123) {
      if (++r > n) return !1;
    } else if (u === 93 || u === 125) r--;
    else if (u === 34) i = A(e, i);
  }
  return !0;
}
function kis(e, n, t) {
  let r = e.length,
    i = 0;
  for (let u = 0; u < e.length && r <= t; u++) {
    let s = e.charCodeAt(u);
    if (s === 34) u = A(e, u);
    else if (s === 91 || s === 123) {
      let o = e.charCodeAt(u + 1);
      if (o === 93 || o === 125) u++;
      else r += 1 + n * ++i;
    } else if (s === 93 || s === 125) r += 1 + n * --i;
    else if (s === 44) r += 1 + n * i;
    else if (s === 58) r++;
  }
  return r <= t;
}
function T(e) {
  return /^(?:0|[1-9]\d{0,9})$/.test(e) && Number(e) < 4294967295;
}
function pKa(e, n = 1 / 0) {
  if (n < 0) return 0;
  let t = [];
  for (let r in e) {
    if (!T(r) || t.length > n) break;
    t.push(Number(r));
  }
  return t.length === 0 ? 0 : h(t);
}
var LPd = 64;
function A(e, n) {
  for (let t = e.indexOf('"', n + 1); t !== -1; t = e.indexOf('"', t + 1)) {
    let r = 0;
    while (e.charCodeAt(t - 1 - r) === 92) r++;
    if (r % 2 === 0) return t;
  }
  return e.length - 1;
}
function ufi(e) {
  return e === 32 || e === 9 || e === 10 || e === 13;
}
function j(e, n) {
  let t = n + 1;
  while (ufi(e.charCodeAt(t))) t++;
  return e.charCodeAt(t) === 58;
}
var z = 16,
  xe = 6 * z;
function B(e) {
  return e >= 48 && e <= 57;
}
var D = se({}, (e) => {
  e.limits = void 0;
});
function y() {
  return D.limits !== void 0;
}
function vis(e) {
  return (D.limits?.onPast(e), y());
}
function HPd(e, n) {
  return y() && e.length >= n / 512 && bGt(e, n) === void 0 && vis("mcp_message");
}
var U_e =
    "\u02F9-\u02FC\u230C-\u230F\u231C-\u231F\u239B-\u23CC\u23DC-\u23E1\u2E00-\u2E0D\u2E1C\u2E1D\u2500-\u257F",
  v = new Map([
    ["\u02C2", "<"],
    ["\u02C3", ">"],
    ["\u1433", ">"],
    ["\u1438", "<"],
    ["\u16B2", "<"],
    ["\u2039", "<"],
    ["\u203A", ">"],
    ["\u226E", "<"],
    ["\u226F", ">"],
    ["\u227A", "<"],
    ["\u227B", ">"],
    ["\u2280", "<"],
    ["\u2281", ">"],
    ["\u22D6", "<"],
    ["\u22D7", ">"],
    ["\u2329", "<"],
    ["\u232A", ">"],
    ["\u276C", "<"],
    ["\u276D", ">"],
    ["\u276E", "<"],
    ["\u276F", ">"],
    ["\u2770", "<"],
    ["\u2771", ">"],
    ["\u27E8", "<"],
    ["\u27E9", ">"],
    ["\u2991", "<"],
    ["\u2992", ">"],
    ["\u2993", "<"],
    ["\u2994", ">"],
    ["\u29FC", "<"],
    ["\u29FD", ">"],
    ["\u2A79", "<"],
    ["\u2A7A", ">"],
    ["\u2AA6", "<"],
    ["\u2AA7", ">"],
    ["\u3008", "<"],
    ["\u3009", ">"],
    ["\uFE3F", "<"],
    ["\uFE40", ">"],
    ["\uFE64", "<"],
    ["\uFE65", ">"],
    ["\uFF1C", "<"],
    ["\uFF1E", ">"],
    ["\uD81B\uDF3F", ">"],
    ["\uD834\uDE36", "<"],
    ["\uD834\uDE37", ">"],
  ]);
var t8 = new Map([
    ...v,
    ...Array.from("\u226A\u22D8\u2AA1\u2AF7\u27EA\uFE3D", (e) => [e, "<"]),
    ...Array.from("\u226B\u22D9\u2AA2\u2AF8\u27EB\uFE3E", (e) => [e, ">"]),
  ]),
  _ln = new Map([...t8, ["\u300A", "<"], ["\u300B", ">"]]),
  NPd = new Set(`\u2992\u2994\u2A7A\u2AA7${"\u226B\u22D9\u2AA2\u2AF8\u27EB\uFE3E"}`);
function Pfe(e) {
  let n = e;
  for (let [t, r] of _ln) if (r === e) n += t;
  return n;
}
var M = /[\x00-\x1f\x7f-\x9f\u2028\u2029]/g,
  w1 = 256,
  Eis = /[\x00-\x1f\x7f-\x9f\u2028\u2029<>]/;
function V(e) {
  return e.length <= w1 && !Eis.test(e);
}
function oee(e) {
  return e.length > 0 && V(e);
}
function Cut(e) {
  return e.length <= w1 && /^[A-Za-z0-9_:.-]+$/.test(e);
}
function PCt(e) {
  return e.length <= w1 && /^[\p{L}\p{M}\p{N}_:.-]+$/u.test(e);
}
function rqe(e) {
  return e.length <= w1 && /^(?:\/(?!\.\.?(?:\/|$))[A-Za-z0-9._+@-]+)+$/.test(e);
}
function DV(e) {
  return Jf(e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"));
}
function Jf(e) {
  return e.replace(M, (n) => `&#${n.charCodeAt(0)};`);
}
function _0(e) {
  return e.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
function vg(e) {
  return Jf(_0(String(e ?? "")));
}
function ffi(e) {
  return vg(e).replaceAll('"', "&quot;");
}
var K = 2000,
  Q = /[\p{Cf}\p{Co}\p{Cn}\p{Cs}\p{Default_Ignorable_Code_Point}\u2800]/gu,
  X = new RegExp(`[${U_e}]|(?![\\x00-\\x7f])[\\p{Sm}\\p{Sk}\\p{So}]`, "gu"),
  Y = new RegExp(`[${[...t8.keys()].join("")}]`, "gu"),
  Z = /(?![({\u201A\u201E\u2E42])\p{Ps}/gu,
  q = /(?![)}])\p{Pe}/gu;
function kGt(e) {
  if (typeof e !== "string" || e.length > K) return null;
  let n = _0(
    Ff(e.replace(Q, ""))
      .replace(M, " ")
      .replace(X, " ")
      .replace(/\s+/g, " ")
      .replace(Y, (t) => t8.get(t) ?? t)
      .replace(Z, "(")
      .replace(q, ")"),
  ).trim();
  return n === "" || n.length > K ? null : n;
}
var pfi = [
    [173, 173],
    [847, 847],
    [1564, 1564],
    [4447, 4448],
    [6068, 6069],
    [6155, 6159],
    [8203, 8207],
    [8234, 8238],
    [8288, 8303],
    [12644, 12644],
    [65024, 65039],
    [65279, 65279],
    [65440, 65440],
    [65520, 65531],
    [69759, 69759],
    [78896, 78911],
    [94180, 94180],
    [113824, 113827],
    [119155, 119162],
    [917504, 921599],
  ],
  ree = pfi
    .map(([e, n]) =>
      e === n ? `\\u{${e.toString(16)}}` : `\\u{${e.toString(16)}}-\\u{${n.toString(16)}}`,
    )
    .join("");
function ar(e) {
  return Bun.stripANSI(e);
}
function sqe(e) {
  return Dw(ar(Dw(String(e))));
}
function rd(e) {
  return e.replace(/[^\n\r\v\f\x85\u2028\u2029]+/g, (n) => ar(n));
}
var a$n = `${ree}\\u2800`,
  Eb = `\\p{Cc}\\p{Cf}\\p{Cs}\\p{Co}\\p{Cn}\\u2028\\u2029${a$n}`,
  iqe = String.raw`\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180f\u200b-\u200f\u202a-\u202e\u2060-\u206f\u2800\u3164\ufe00-\ufe0f\uffa0\ufff0-\ufffb\uDC00-\uDFFF\uDB40-\uDB43`,
  mfi = String.raw`\u0600-\u0605\u06dd\u070f\u0890\u0891\u08e2`,
  omo = `[${iqe}${mfi}\\ufeff]*`,
  Tis = new RegExp(`[${iqe}${mfi}\\ufeff]`);
function OCt(e, n = omo) {
  return e.replace(/([a-z)])(?=[a-z(\[])/gi, `$1${n}`).replace(/\[_-\]\?/g, `(?:[_-]${n})?`);
}
var I = new RegExp(`[${Eb}]+`, "gu"),
  L = "\\u200D\\uFE0E\\uFE0F",
  ee = new RegExp(`(?:(?![${L}])[${Eb}])+`, "gu"),
  te = new RegExp(`(?:(?![${L}\\n])[${Eb}])+`, "gu"),
  re = new RegExp(`(?<!\\S)[${L}]+`, "gu"),
  ie = /\p{Cs}/gu;
function xE(e, n, t) {
  let r = ar(e.replace(ie, "\u200B"));
  if (t !== void 0 && "keepSpelledJoiners" in t) {
    let s = new Set();
    if (r.length <= pe && G.test(r)) {
      x ??= new RegExp("\\p{RGI_Emoji}", "gv");
      for (let o of [x, H])
        for (let { index: c, 0: l } of r.matchAll(o))
          for (let f = c; f < c + l.length; f++) s.add(f);
    }
    return r.replace(I, (o, c) => {
      let l = "";
      for (let f = 0; f < o.length; f++) l += s.has(c + f) ? o.charAt(f) : l.endsWith(n) ? "" : n;
      return l;
    });
  }
  let i = t?.keepNewlines === !0 || t?.keepEmojiJoiners === !0,
    u = r.replace(t?.keepNewlines ? te : i ? ee : I, n);
  return i ? u.replace(re, "") : u;
}
var oe = new RegExp(`[${Eb}]`, "u"),
  ue = /(?! )\p{Zs}|[\uFFFC\u{1D159}\u{13441}\u{13442}\u{16910}\u{16FE4}]|^ | $/u,
  E = "[\\p{M}\\u1160-\\u11FF\\uD7B0-\\uD7FF]",
  ce = new RegExp(
    `(?<![\\p{L}\\p{N}\\p{M}])${E}|${E}{9}|\\p{Soft_Dotted}\\p{M}*\\u0307|[\\u0131\\u0237]\\p{M}|(?<=[\\p{sc=Latin}\\p{sc=Common}]${E}*)(?!\\p{sc=Inherited})${E}`,
    "u",
  ),
  H = fe(),
  le = new RegExp(`\\u20E3|\\u263A${E}`, "u"),
  G = /[\u200C\u200D\uFE0F\u{E007F}]/u,
  x;
function fe() {
  let e = String.raw`\u0620\u0626\u0628\u062A-\u062E\u0633-\u063F\u0641-\u0647\u0649\u064A\u066E\u066F\u0678-\u0687\u069A-\u06BF\u06C1\u06C2\u06CC\u06CE\u06D0\u06D1\u06FA-\u06FC\u06FF\u0750-\u0758\u075C-\u076A\u076D-\u0770\u0772\u0775-\u0777\u077A-\u077F\u0886\u0889-\u088D\u088F\u08A0-\u08A9\u08AF\u08B0\u08B3-\u08B8\u08BA-\u08C8`,
    n = String.raw`\u0620\u0622-\u063F\u0641-\u064A\u066E\u066F\u0671-\u0673\u0675-\u06D3\u06D5\u06EE\u06EF\u06FA-\u06FC\u06FF\u0750-\u077F\u0870-\u0882\u0886\u0889-\u088F\u08A0-\u08AC\u08AE-\u08C8`,
    t = [2304, 2432, 2688, 2816, 3072, 3200, 3328].map(ae),
    r = String.raw`[\u0D9A-\u0DC6]`;
  return new RegExp(
    [
      ...t,
      `\\u200D(?<=${r}\\u0DCA.)(?=${r})`,
      `\\u200C(?<=[${e}](?:(?=[\\p{sc=Arabic}\\p{sc=Inherited}])(?!\\p{Default_Ignorable_Code_Point})\\p{Mn}){0,8}.)(?=[${n}])`,
    ].join("|"),
    "gu",
  );
}
function ae(e) {
  let n = `[${_(e + 21)}-${_(e + 57)}]`,
    t = e === 3328 ? "" : `${_(e + 60)}?`;
  return `[\\u200C\\u200D](?<=${n}${t}${_(e + 77)}.)(?=${n})`;
}
function _(e) {
  return `\\u{${e.toString(16)}}`;
}
function O(e) {
  if (!G.test(e)) return e;
  return ((x ??= new RegExp("\\p{RGI_Emoji}", "gv")), e.replace(x, "\u263A").replace(H, ""));
}
var pe = 4096;
function Sln(e) {
  return ge(e) && !e.includes("  ") && !ce.test(O(e));
}
function ge(e) {
  return (
    oee(e) &&
    !oe.test(O(e)) &&
    !le.test(O(e)) &&
    !/\uFE0F[\u{1F3FB}-\u{1F3FF}]/u.test(e) &&
    !ue.test(e)
  );
}
var Ee = new RegExp(`[\\p{Cf}\\p{Co}\\p{Cn}\\u2028\\u2029\\u007F-\\u009F${a$n}]`, "gu");
function de(e) {
  let n = e.replace(/[\p{Cf}\p{Co}\p{Cn}]/gu, "");
  return (
    (n = n
      .replace(/[\u200B-\u200F]/g, "")
      .replace(/[\u202A-\u202E]/g, "")
      .replace(/[\u2066-\u2069]/g, "")
      .replace(/[\uFEFF]/g, "")
      .replace(/[\uE000-\uF8FF]/g, "")),
    n
  );
}
function o_(e) {
  let n = Dw(e);
  for (let t = 0; t < 10; t++) {
    let r = de(n);
    if (r === n) return n;
    n = r;
  }
  return n;
}
var Ae = /\p{Default_Ignorable_Code_Point}/gu;
function rf(e) {
  return mr(o_(e).replace(Ae, ""));
}
function vGt(e) {
  return !/[^\0-\x7f]/.test(e);
}
function wln(e) {
  if (vGt(e)) return e;
  let n = e,
    t = "",
    r = 0,
    i = 10;
  while (n !== t && r < i) (t = n), (n = Ff(n)), (n = o_(n)), r++;
  if (r >= i)
    throw Error(
      `Unicode sanitization reached maximum iterations (${i}) for input: ${e.slice(0, 100)}`,
    );
  return n;
}
function $H(e) {
  if (typeof e === "string") return wln(e);
  if (Array.isArray(e)) return e.map($H);
  if (e !== null && typeof e === "object") {
    let n = {};
    for (let [t, r] of Object.entries(e)) {
      let i = $H(t);
      if (i !== "__proto__" && (i === t || !T(i) || Number(i) < 64 || !vis("cleaned_key")))
        n[i] = $H(r);
    }
    return n;
  }
  return e;
}
function ng(e) {
  return bln(e.replace(/\\(?=u[0-9a-fA-F]{4})/g, "\\u005c"));
}
function bln(e) {
  return e.replace(/[^\x20-\x7e]/g, Kz);
}
function ho(e) {
  return e.replace(/[\p{Cc}\p{Cf}\u2028\u2029]+/gu, " ");
}
function GW(e) {
  return e.replace(Ee, (n) =>
    Array.from(
      { length: n.length },
      (t, r) => `\\u${n.charCodeAt(r).toString(16).padStart(4, "0")}`,
    ).join(""),
  );
}
function B_e(e) {
  return Dw(ar(e)).replace(I, " ");
}
function da(e, n) {
  let t = B_e(e);
  if (n?.drop) t = t.replace(n.drop, "");
  if (((t = t.replace(/\s+/g, " ").trim()), n?.maxCodeUnits !== void 0))
    t = ne(t, n.maxCodeUnits).trim();
  return t;
}
function l$n(e, { maxCodeUnits: n, maxLines: t }) {
  let r = e
      .replace(
        /\r\n?/g,
        `
`,
      )
      .split(`
`),
    i = r
      .slice(0, t)
      .map((u) => B_e(u.replace(/\t/g, " ")))
      .join(`
`);
  return { text: ne(i, n).replace(/\n+$/, ""), truncated: r.length > t || i.length > n };
}
function FPd(e) {
  return da(e) === e;
}
var C = 8192;
function Ais(e, n) {
  let t = e;
  if (e.length > C) {
    let u = e.length - C,
      s = e.slice(u).search(/[\r\n]/);
    if (s !== -1) t = e.slice(u + s + 1);
    else {
      let o =
        Math.max(
          e.lastIndexOf(`
`),
          e.lastIndexOf("\r"),
        ) + 1;
      t = ne(e.slice(o, o + C + 1), C);
    }
  }
  let r = t.split(/\r?\n/),
    i = [];
  for (let u = r.length - 1; u >= 0 && i.length < n; u--) {
    let s = r[u].split("\r");
    for (let o = s.length - 1; o >= 0; o--) {
      let c = da(s[o], { maxCodeUnits: 512 });
      if (c !== "") {
        i.push(c);
        break;
      }
    }
  }
  return i.reverse();
}
var Hoe = 255;
function PE(e) {
  return U(e, Hoe);
}
function kln(e) {
  return U(e, R);
}
function U(e, n) {
  let t = da(e, { drop: /[`<>]/g })
    .replace(/\]\(/g, "] (")
    .replace(/!\[/g, "! [")
    .replace(/\]\[/g, "] [")
    .replace(/\]:/g, "] :");
  return ne(t, n).trim();
}
var vln = 2048,
  Cis = /[`\[\]<>]/g;
function Ofe(e) {
  let n = da(e)
    .replace(/\]\(/g, "] (")
    .replace(/!\[/g, "! [")
    .replace(/\]\[/g, "] [")
    .replace(/\]:/g, "] :")
    .replace(/</g, "< ")
    .replace(/\s+/g, " ")
    .trim();
  return ne(n, vln).trim();
}
function L6(e) {
  return e.replace(/[\u007F-\u009F\u2028\u2029\p{Cf}]/gu, Kz);
}
function Kz(e) {
  return e
    .split("")
    .map((n) => "\\u" + n.charCodeAt(0).toString(16).padStart(4, "0"))
    .join("");
}
export {
  xn,
  htr,
  yln,
  nmo,
  DPd,
  Loe,
  bGt,
  $_e,
  kis,
  pKa,
  LPd,
  ufi,
  vis,
  HPd,
  U_e,
  t8,
  _ln,
  NPd,
  Pfe,
  w1,
  Eis,
  oee,
  Cut,
  PCt,
  rqe,
  DV,
  Jf,
  _0,
  vg,
  ffi,
  kGt,
  pfi,
  ree,
  ar,
  sqe,
  rd,
  a$n,
  Eb,
  iqe,
  mfi,
  omo,
  Tis,
  OCt,
  xE,
  Sln,
  o_,
  rf,
  vGt,
  wln,
  $H,
  ng,
  bln,
  ho,
  GW,
  B_e,
  da,
  l$n,
  FPd,
  Ais,
  Hoe,
  PE,
  kln,
  vln,
  Cis,
  Ofe,
  L6,
  Kz,
};
