// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ac, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { $8n, a0r, pXi, hXi, Ede } from "/$bunfs/root/chunk-9t6vcwgw.js";
import { PSo, EBe } from "/$bunfs/root/chunk-73jjxqs0.js";
import { Yjt, GHn } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { ie, _At, Los } from "/$bunfs/root/chunk-km97xqf9.js";
import { jSo } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Nd } from "/$bunfs/root/chunk-97d0q4ja.js";
import { _8, Zpt, APt } from "/$bunfs/root/chunk-01c26d56.js";
import { L1l } from "/$bunfs/root/chunk-0fsj24xh.js";
import { dd, yns, Gli } from "/$bunfs/root/chunk-789n3rpq.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { basename as xe, extname as Se } from "path";
var P = "\x1B[0m",
  U = "\x1B[2m",
  X = "\x1B[22m";
function u(e, n, t) {
  return { r: e, g: n, b: t, a: 255 };
}
function C(e) {
  return { r: e, g: 0, b: 0, a: 0 };
}
var M = { r: 0, g: 0, b: 0, a: 1 },
  Te = M;
function ce(e) {
  if (e.includes("ansi")) return "ansi";
  return Pe.level >= 3 ? "truecolor" : "color256";
}
var j = [0, 95, 135, 175, 215, 255];
function we(e, n, t) {
  let i = (x) => (x < 48 ? 0 : x < 115 ? 1 : x < 155 ? 2 : x < 195 ? 3 : x < 235 ? 4 : 5),
    l = i(e),
    r = i(n),
    o = i(t),
    c = 16 + 36 * l + 6 * r + o,
    f = Math.round((e + n + t) / 3);
  if (f < 5) return 16;
  if (f > 244 && l === r && r === o) return c;
  let a = Math.max(0, Math.min(23, Math.round((f - 8) / 10))),
    d = 232 + a,
    h = 8 + a * 10,
    m = j[l],
    p = j[r],
    k = j[o],
    g = (e - m) ** 2 + (n - p) ** 2 + (t - k) ** 2;
  return (e - h) ** 2 + (n - h) ** 2 + (t - h) ** 2 < g ? d : c;
}
var J = new WeakMap();
function G(e, n, t) {
  let i = J.get(e);
  if (!i) (i = ["", "", "", ""]), J.set(e, i);
  let l = (n ? 0 : 1) + (t === "truecolor" ? 0 : 2),
    r = i[l];
  if (r) return r;
  let o = n ? 38 : 48;
  if (e.a === 0) {
    let c = e.r;
    if (c < 8) r = `\x1B[${(n ? 30 : 40) + c}m`;
    else if (c < 16) r = `\x1B[${(n ? 90 : 100) + (c - 8)}m`;
    else r = `\x1B[${o};5;${c}m`;
  } else if (e.a === 1) r = n ? "\x1B[39m" : "\x1B[49m";
  else if (t === "truecolor") r = `\x1B[${o};2;${e.r};${e.g};${e.b}m`;
  else r = `\x1B[${o};5;${we(e.r, e.g, e.b)}m`;
  return ((i[l] = r), r);
}
function O(e, n, t, i) {
  let l = [i ? P + U : P];
  for (let [r, o] of e) {
    if ((l.push(G(r.foreground, !0, n)), !t)) l.push(G(r.background, !1, n));
    l.push(o);
  }
  return (l.push(P), l.join(""));
}
function Le(e) {
  if (e.includes("ansi")) return "ansi";
  if (e.includes("dark")) return "Monokai Extended";
  return "GitHub";
}
var D = u(248, 248, 242),
  A = u(51, 51, 51),
  q = new Map([
    ["keyword", u(249, 38, 114)],
    ["_storage", u(102, 217, 239)],
    ["built_in", u(166, 226, 46)],
    ["type", u(166, 226, 46)],
    ["literal", u(190, 132, 255)],
    ["number", u(190, 132, 255)],
    ["string", u(230, 219, 116)],
    ["title", u(166, 226, 46)],
    ["title.function", u(166, 226, 46)],
    ["title.class", u(166, 226, 46)],
    ["title.class.inherited", u(166, 226, 46)],
    ["params", u(253, 151, 31)],
    ["comment", u(117, 113, 94)],
    ["meta", u(117, 113, 94)],
    ["attr", u(166, 226, 46)],
    ["attribute", u(166, 226, 46)],
    ["variable", D],
    ["variable.language", D],
    ["property", D],
    ["operator", u(249, 38, 114)],
    ["punctuation", D],
    ["symbol", u(190, 132, 255)],
    ["regexp", u(230, 219, 116)],
    ["subst", D],
  ]),
  Re = new Map([
    ...q,
    ["keyword", C(218)],
    ["operator", C(218)],
    ["literal", C(183)],
    ["number", C(183)],
    ["symbol", C(183)],
    ["params", C(215)],
    ["comment", C(250)],
    ["meta", C(250)],
  ]),
  Z = new Map([
    ["keyword", u(167, 29, 93)],
    ["_storage", u(167, 29, 93)],
    ["built_in", u(0, 134, 179)],
    ["type", u(0, 134, 179)],
    ["literal", u(0, 134, 179)],
    ["number", u(0, 134, 179)],
    ["string", u(24, 54, 145)],
    ["title", u(121, 93, 163)],
    ["title.function", u(121, 93, 163)],
    ["title.class", A],
    ["title.class.inherited", A],
    ["params", u(0, 134, 179)],
    ["comment", u(150, 152, 150)],
    ["meta", u(150, 152, 150)],
    ["attr", u(0, 134, 179)],
    ["attribute", u(0, 134, 179)],
    ["variable", u(0, 134, 179)],
    ["variable.language", u(0, 134, 179)],
    ["property", u(0, 134, 179)],
    ["operator", u(167, 29, 93)],
    ["punctuation", A],
    ["symbol", u(0, 134, 179)],
    ["regexp", u(24, 54, 145)],
    ["subst", A],
  ]),
  Ee = new Set([
    "const",
    "let",
    "var",
    "function",
    "class",
    "type",
    "interface",
    "enum",
    "namespace",
    "module",
    "def",
    "fn",
    "func",
    "struct",
    "trait",
    "impl",
  ]),
  Me = new Map([
    ["keyword", C(13)],
    ["_storage", C(14)],
    ["built_in", C(14)],
    ["type", C(14)],
    ["literal", C(12)],
    ["number", C(12)],
    ["string", C(10)],
    ["title", C(11)],
    ["title.function", C(11)],
    ["title.class", C(11)],
    ["comment", C(8)],
    ["meta", C(8)],
  ]);
function ae(e, n) {
  let t = e.includes("dark"),
    i = e.includes("ansi"),
    l = e.includes("daltonized"),
    r = n === "truecolor";
  if (i)
    return {
      addLine: M,
      addWord: M,
      addDecoration: C(10),
      deleteLine: M,
      deleteWord: M,
      deleteDecoration: C(9),
      foreground: t ? C(7) : C(0),
      background: M,
      scopes: Me,
    };
  if (t) {
    let d = D,
      h = u(61, 1, 0),
      m = u(92, 2, 0),
      p = u(220, 90, 90),
      k = r ? void 0 : Re;
    if (l)
      return {
        addLine: r ? u(0, 27, 41) : C(17),
        addWord: r ? u(0, 48, 71) : C(24),
        addDecoration: u(81, 160, 200),
        deleteLine: h,
        deleteWord: m,
        deleteDecoration: p,
        foreground: d,
        background: M,
        scopes: q,
        addScopes: k,
      };
    return {
      addLine: r ? u(2, 40, 0) : C(22),
      addWord: r ? u(4, 71, 0) : C(28),
      addDecoration: u(80, 200, 80),
      deleteLine: h,
      deleteWord: m,
      deleteDecoration: p,
      foreground: d,
      background: M,
      scopes: q,
      addScopes: k,
    };
  }
  let o = A,
    c = u(255, 220, 220),
    f = u(255, 199, 199),
    a = u(207, 34, 46);
  if (l)
    return {
      addLine: u(219, 237, 255),
      addWord: u(179, 217, 255),
      addDecoration: u(36, 87, 138),
      deleteLine: c,
      deleteWord: f,
      deleteDecoration: a,
      foreground: o,
      background: M,
      scopes: Z,
    };
  return {
    addLine: u(220, 255, 220),
    addWord: u(178, 255, 178),
    addDecoration: u(36, 138, 61),
    deleteLine: c,
    deleteWord: f,
    deleteDecoration: a,
    foreground: o,
    background: M,
    scopes: Z,
  };
}
var Be = new Map([
  ["black", 0],
  ["red", 1],
  ["green", 2],
  ["yellow", 3],
  ["blue", 4],
  ["magenta", 5],
  ["cyan", 6],
  ["white", 7],
  ["blackBright", 8],
  ["redBright", 9],
  ["greenBright", 10],
  ["yellowBright", 11],
  ["blueBright", 12],
  ["magentaBright", 13],
  ["cyanBright", 14],
  ["whiteBright", 15],
]);
function H(e) {
  if (e === void 0) return null;
  let n = /^rgb\(\s?(\d{1,3}),\s?(\d{1,3}),\s?(\d{1,3})\s?\)$/.exec(e);
  if (n) return u(Number(n[1]), Number(n[2]), Number(n[3]));
  let t = /^#([0-9a-fA-F]{6})$/.exec(e);
  if (t) {
    let r = parseInt(L(t, 1), 16);
    return u(r >> 16, (r >> 8) & 255, r & 255);
  }
  let i = /^#([0-9a-fA-F]{3})$/.exec(e);
  if (i) {
    let r = L(i, 1);
    return u(
      parseInt(r.charAt(0).repeat(2), 16),
      parseInt(r.charAt(1).repeat(2), 16),
      parseInt(r.charAt(2).repeat(2), 16),
    );
  }
  let l = /^ansi256\(\s?(\d{1,3})\s?\)$/.exec(e);
  if (l) return C(Number(l[1]));
  if (e.startsWith("ansi:")) {
    let r = Be.get(e.slice(5));
    return r === void 0 ? null : C(r);
  }
  return null;
}
function _e(e, n, t) {
  let i = H((t ? n.diffAddedDimmed : void 0) ?? n.diffAdded),
    l = H((t ? n.diffRemovedDimmed : void 0) ?? n.diffRemoved),
    r = H(n.diffAddedWord),
    o = H(n.diffRemovedWord);
  return {
    ...e,
    addLine: i ?? e.addLine,
    deleteLine: l ?? e.deleteLine,
    addWord: r ?? e.addWord,
    deleteWord: o ?? e.deleteWord,
  };
}
function W(e) {
  return { foreground: e.foreground, background: e.background };
}
function F(e, n) {
  switch (e) {
    case "+":
      return n.addLine;
    case "-":
      return n.deleteLine;
    case " ":
    case "\\":
      return n.background;
  }
}
function De(e, n) {
  switch (e) {
    case "+":
      return n.addWord;
    case "-":
      return n.deleteWord;
    case " ":
    case "\\":
      return n.background;
  }
}
function ue(e, n) {
  switch (e) {
    case "+":
      return n.addDecoration;
    case "-":
      return n.deleteDecoration;
    case " ":
    case "\\":
      return n.foreground;
  }
}
var ee = new Map([
  ["Dockerfile", "dockerfile"],
  ["Makefile", "makefile"],
  ["Rakefile", "ruby"],
  ["Gemfile", "ruby"],
  ["CMakeLists", "cmake"],
]);
function de(e, n) {
  let t = xe(e),
    i = Se(e).slice(1),
    l = qe(t, "."),
    r = ee.get(t) ?? ee.get(l);
  if (r) {
    let o = EBe(r);
    if (o) return o;
  }
  if (i) {
    let o = EBe(i);
    if (o) return o;
  }
  if (n) {
    let o = n.startsWith("\uFEFF") ? n.slice(1) : n;
    if (o.startsWith("#!")) {
      if (o.includes("bash") || o.includes("/sh")) return EBe("bash");
      if (o.includes("python")) return EBe("python");
      if (o.includes("node")) return EBe("javascript");
      if (o.includes("ruby")) return EBe("ruby");
      if (o.includes("perl")) return EBe("perl");
    }
    if (o.startsWith("<?php")) return EBe("php");
    if (o.startsWith("<?xml")) return EBe("xml");
  }
  return null;
}
function We(e, n) {
  if (!e) return n.foreground;
  return n.scopes.get(e) ?? n.scopes.get(qe(e, ".")) ?? n.foreground;
}
function fe(e, n, t, i) {
  let l = e.scope ?? n;
  for (let r of e.children)
    if (typeof r === "string")
      t.push(l === "keyword" && Ee.has(r.trim()) ? "_storage" : l), i.push(r);
    else fe(r, l, t, i);
}
function ge(e, n, t) {
  let i =
    n +
    `
`;
  if (!e.lang) return [[W(t), i]];
  if (i.length > $8n) e.limited ??= hXi(PSo(), e.lang);
  let l = pXi(i, e.limited ?? e.lang);
  if (((e.squares += l), l > 0 && e.squares > a0r)) return [[W(t), i]];
  let r = `${Ede.pluginGrammarGeneration}\x00${e.lang}\x00${i}`,
    o = K.get(r);
  if (o === void 0) {
    if (((o = Ae(e, e.lang, i)), o === void 0)) return [[W(t), i]];
    if (i.length <= $8n) K.set(r, o);
  }
  let c = o.text ?? i,
    f = [],
    a = 0;
  for (let d = 0; d < o.ends.length; d++) {
    let h = L(o.ends, d);
    f.push([{ foreground: We(o.scopes[d], t), background: t.background }, c.slice(a, h)]), (a = h);
  }
  return f;
}
var ne = 4096,
  K = new Nd({ max: ne, maxSize: ne * 32, sizeCalculation: (e) => e.ends.length + 1 });
function uki() {
  K.clear();
}
function Ae(e, n, t) {
  let i;
  try {
    i = PSo().highlight(t, { language: n, ignoreIllegals: !0 });
  } catch {
    e.lang = null;
    return;
  }
  let l = [],
    r = [];
  fe(i.tree, void 0, l, r);
  let o = yns(r),
    c = [],
    f = [],
    a = 0;
  for (let h = 0; h < o.length; h++) {
    let { length: m } = L(o, h);
    if (m > 0) (a += m), c.push(l[h]), f.push(a);
  }
  let d = o.join("");
  return { scopes: c.slice(), ends: f.slice(), text: d === t ? void 0 : d };
}
var te = 0.4,
  Ie = 32;
function re(e) {
  let n = [],
    t = 0;
  while (t < e.length) {
    let i = e.charAt(t);
    if (/[\p{L}\p{N}_]/u.test(i)) {
      let l = t + 1;
      while (l < e.length && /[\p{L}\p{N}_]/u.test(e.charAt(l))) l++;
      n.push(e.slice(t, l)), (t = l);
    } else if (/\s/.test(i)) {
      let l = t + 1;
      while (l < e.length && /\s/.test(e.charAt(l))) l++;
      n.push(e.slice(t, l)), (t = l);
    } else {
      let r = e.codePointAt(t) > 65535 ? 2 : 1;
      n.push(e.slice(t, t + r)), (t += r);
    }
  }
  return n;
}
function Oe(e) {
  let n = [],
    t = 0;
  while (t < e.length)
    if (e[t] === "-") {
      let i = t,
        l = t;
      while (l < e.length && e[l] === "-") l++;
      let r = e[l] === "\\" ? l + 1 : l,
        o = r;
      while (o < e.length && e[o] === "+") o++;
      let c = l - i,
        f = o - r;
      if (c > 0 && f > 0) {
        let a = Math.min(c, f);
        for (let d = 0; d < a; d++) n.push([i + d, r + d]);
        t = o;
      } else t = l;
    } else t++;
  return n;
}
function ve(e, n) {
  let t = re(e),
    i = re(n),
    l = e.length + n.length,
    r = 0,
    o = t.length,
    c = i.length;
  while (r < o && t[r] === i[r]) r++;
  while (o > r && c > r && t[o - 1] === i[c - 1]) o--, c--;
  if (o + c - 2 * r >= Ie) {
    let k = 0,
      g = new Map();
    for (let y of t.slice(r, o)) g.set(y, (g.get(y) ?? 0) + 1), (k += y.length);
    for (let y of i.slice(r, c)) {
      let x = g.get(y);
      if (x) g.set(y, x - 1);
      k += x ? -y.length : y.length;
    }
    if (k / l > te) return [[], []];
  }
  let f = L1l(t, i),
    a = 0,
    d = [],
    h = [],
    m = 0,
    p = 0;
  for (let k of f) {
    let g = k.value.reduce((y, x) => y + x.length, 0);
    if (k.removed) (a += g), d.push({ start: m, end: m + g }), (m += g);
    else if (k.added) (a += g), h.push({ start: p, end: p + g }), (p += g);
    else (m += g), (p += g);
  }
  if (l > 0 && a / l > te) return [[], []];
  return [d, h];
}
function pe(e) {
  e.lines = e.lines.map((n) => {
    let t = [];
    for (let i of n) {
      if (
        !i[1].includes(`
`)
      ) {
        if (i[1].length > 0) t.push(i);
        continue;
      }
      for (let l of i[1].split(`
`))
        if (l.length > 0) t.push([i[0], l]);
    }
    return t;
  });
}
function Ne(e) {
  if (e.length !== 1) return !1;
  let n = e.codePointAt(0);
  for (let [t, i] of Yjt) if (n >= t && n <= i) return !0;
  return !1;
}
var Y = /^[\x20-\x7e]*$/;
function oe(e) {
  if (e === "\t") return 8;
  if (Ne(e)) return 1;
  return ie(e);
}
function I(e) {
  if (Y.test(e)) return e.length;
  if (!jSo.test(e)) return ie(e);
  let n = e.split(GHn),
    t = n.length - 1;
  for (let i of n) t += ie(i);
  return t;
}
function z(e) {
  let n = "";
  for (let t of e) n += t[1];
  return n;
}
var He = 256;
function he(e, n) {
  if (Y.test(n)) return n.length;
  let t = e.slice(-He);
  return I(t + n) - I(t);
}
function $e(e, n, t) {
  let i = [],
    l = "",
    r = "";
  for (let o of e) {
    let c = G(o[0].foreground, !0, n),
      f = t ? "" : G(o[0].background, !1, n),
      a = i.at(-1);
    if (a && c === l && f === r) i[i.length - 1] = [a[0], a[1] + o[1]];
    else i.push(o), (l = c), (r = f);
  }
  return i;
}
function Ge(e) {
  if (!e.some(([, l]) => l.includes("\t"))) return e;
  let n = "",
    t = 0,
    i = [];
  for (let [l, r] of e) {
    let o = r.split("\t"),
      c = "";
    for (let f = 0; f < o.length; f++) {
      let a = L(o, f),
        d = f === 0 ? a : Ac(" ", 8 - (t % 8)) + a;
      (t += he(n, d)), (c += d), (n += d);
    }
    i.push([l, c]);
  }
  return i;
}
function me(e, n, t, i, l) {
  let r = [];
  for (let c of e.lines) {
    let f = r.length,
      a = [],
      d = "",
      h = 0;
    for (let [m, p] of Ge($e(c, i, l))) {
      let k = h + he(d, p);
      if (k <= n) {
        if (p.length > 0) a.push([m, p]), (d += p), (h = k);
        continue;
      }
      if (n >= 1 && Y.test(p)) {
        let b = 0,
          S = n - h;
        while (p.length - b > S) {
          if (S > 0) a.push([m, p.slice(b, b + S)]), (b += S);
          if (a.length > 0) r.push(a), (a = []), (d = "");
          (h = 0), (S = n);
        }
        if (b < p.length) a.push([m, p.slice(b)]), (d += p.slice(b)), (h += p.length - b);
        continue;
      }
      let g = 0,
        y = 0,
        x = _At.test(p) ? void 0 : dd().segment(p)[Symbol.iterator]();
      for (let b = 0, S = 0; b < p.length; b = S) {
        let w = x?.next().value?.segment;
        S = b + (w?.length ?? 1);
        let T = w === void 0 ? Los(p.charCodeAt(b)) : oe(w);
        if (h + y + T > n) {
          if (b > g) a.push([m, p.slice(g, b)]);
          if (a.length > 0) r.push(a), (a = []), (d = ""), (h = 0);
          if (((g = b), (y = 0), T > n)) {
            r.push([[m, p.slice(b, S)]]), (g = S);
            continue;
          }
        }
        y += T;
      }
      if (g < p.length) a.push([m, p.slice(g)]), (d += p.slice(g)), (h = I(d));
    }
    if (a.length > 0 || r.length === f) r.push(a);
  }
  e.lines = r;
  let o = [];
  if (
    ((e.lines = e.lines.map((c) => {
      let f = z(c),
        a = I(f);
      if (a <= n) return (o.push(a), c);
      let d = Math.max(0, n - 1),
        h = [[0, 0, 0]],
        m = 0,
        p = 0;
      e: for (let w = 0; w < c.length; w++) {
        let T = L(c, w)[1];
        for (let { segment: E, index: R } of dd().segment(T)) {
          if (((m += oe(E)), m > d)) break e;
          let B = R + E.length;
          h.push([w, B, p + B]);
        }
        p += T.length;
      }
      let k = 0,
        g = h.length - 1;
      while (k < g) {
        let w = (k + g + 1) >> 1;
        if (I(f.slice(0, L(h, w)[2])) <= d) k = w;
        else g = w - 1;
      }
      let [y, x] = L(h, k),
        b = c.slice(0, y);
      if (x > 0) b.push([L(c, y)[0], L(c, y)[1].slice(0, x)]);
      let S = b.at(-1)?.[0] ?? L(c, 0)[0];
      return (b.push([S, "\u2026"]), o.push(I(z(b))), b);
    })),
    e.marker === "+" || e.marker === "-")
  ) {
    let c = F(e.marker, t),
      f = { foreground: t.foreground, background: c };
    for (let a = 0; a < e.lines.length; a++) {
      let d = L(o, a);
      if (d < n) L(e.lines, a).push([f, Ac(" ", n - d)]);
    }
  }
}
function be(e, n, t, i) {
  let l = {
      foreground: e.marker ? ue(e.marker, n) : n.foreground,
      background: e.marker ? F(e.marker, n) : n.background,
    },
    r = e.marker === null || e.marker === " ";
  for (let o = 0; o < e.lines.length; o++) {
    let c =
        o === 0 && e.lineNumber !== null
          ? ` ${String(e.lineNumber).padStart(t)} `
          : " ".repeat(t + 2),
      f = r && !i ? `${U}${c}${X}` : c;
    L(e.lines, o).unshift([l, f]);
  }
}
function Ue(e, n) {
  if (!e.marker) return;
  let t = { foreground: ue(e.marker, n), background: F(e.marker, n) },
    i = e.marker === "\\" ? `${U}${e.marker}${X}` : e.marker;
  for (let l of e.lines) l.unshift([t, i]);
}
function Fe(e) {
  for (let n of e.lines)
    if (n.length > 0) {
      n[0] = [L(n, 0)[0], U + L(n, 0)[1]];
      let t = n.length - 1;
      n[t] = [L(n, t)[0], L(n, t)[1] + X];
    }
}
function je(e, n) {
  if (n.length === 0) return n;
  let t = [0],
    i = n.every((c) => Gli(e, c.start) && Gli(e, c.end));
  if (!i) for (let c of dd().segment(e)) t.push(c.index + c.segment.length);
  let l = (c) => {
      let f = 0,
        a = t.length - 1;
      while (f < a) {
        let d = (f + a + 1) >> 1;
        if (t[d] <= c) f = d;
        else a = d - 1;
      }
      return L(t, f);
    },
    r = (c) => {
      let f = 0,
        a = t.length - 1;
      while (f < a) {
        let d = (f + a) >> 1;
        if (t[d] >= c) a = d;
        else f = d + 1;
      }
      return L(t, f);
    },
    o = [];
  for (let c of n) {
    let f = Math.min(c.start, e.length),
      a = Math.min(c.end, e.length),
      d = i ? f : l(f),
      h = Math.max(d, i ? a : r(a)),
      m = o.at(-1);
    if (m && d <= m.end) m.end = Math.max(m.end, h);
    else o.push({ start: d, end: h });
  }
  return o;
}
function Ke(e, n, t) {
  if (!e.marker) return;
  let i = F(e.marker, n),
    l = De(e.marker, n),
    r = t.length === 0 ? t : je(e.lines.map(z).join(""), t),
    o = 0,
    c = 0;
  for (let f = 0; f < e.lines.length; f++) {
    let a = [];
    for (let [d, h] of L(e.lines, f)) {
      let m = c,
        p = c + h.length;
      while (o < r.length && L(r, o).end <= m) o++;
      if (o >= r.length) {
        a.push([{ foreground: d.foreground, background: i }, h]), (c = p);
        continue;
      }
      let k = h,
        g = m;
      while (k.length > 0 && o < r.length) {
        let y = L(r, o),
          x = g >= y.start && g < y.end,
          b;
        if (x) b = Math.min(y.end, p);
        else if (y.start > g && y.start < p) b = y.start;
        else b = p;
        let S = b - g,
          w = k.slice(0, S);
        if (
          (a.push([{ foreground: d.foreground, background: x ? l : i }, w]),
          (k = k.slice(S)),
          (g = b),
          g >= y.end)
        )
          o++;
      }
      if (k.length > 0) a.push([{ foreground: d.foreground, background: i }, k]);
      c = p;
    }
    e.lines[f] = a;
  }
}
var ze = { foreground: Te, background: M };
function ke(e) {
  return e.map((n) =>
    n.map((t) =>
      t[0].background === M && (t[0].foreground === D || t[0].foreground === A) ? [ze, t[1]] : t,
    ),
  );
}
function Xe(e) {
  let n = Math.max(0, e.oldStart + e.oldLines - 1),
    t = Math.max(0, e.newStart + e.newLines - 1);
  return Math.max(n, t);
}
function Ye(e) {
  return e === "+" || e === "-" || e === "\\" ? e : " ";
}
var se = 2,
  le = 1;
class Q {
  hunk;
  filePath;
  firstLine;
  prefixContent;
  unwrapped;
  constructor(e, n, t, i) {
    (this.hunk = e), (this.filePath = t), (this.firstLine = n), (this.prefixContent = i ?? null);
  }
  render(e, n, t, i, l = !1) {
    let { rows: r, mode: o } = this.buildRows(e, n, t, i, l);
    return r.map((c) => O(c, o, !1, t));
  }
  renderSplit(e, n, t, i, l = !1) {
    let { rows: r, mode: o } = this.buildRows(e, n, t, i, l);
    return {
      gutters: r.map((c) => O(c.slice(0, se), o, !1, t)),
      contents: r.map((c) => O(c.slice(se), o, !1, t)),
    };
  }
  buildRows(e, n, t, i, l) {
    let r = ce(e),
      o = ae(e, r),
      c = i ? _e(o, i, t) : o,
      f = de(this.filePath, this.firstLine),
      a = { lang: f, stack: null, squares: 0 };
    this.prefixContent;
    let d = String(Xe(this.hunk)).length,
      h = this.hunk.oldStart,
      m = this.hunk.newStart,
      p = Math.max(1, n - d - 2 - 1),
      k = (T) => this.hunk.rowsBroken === !0 && T.startsWith(_8),
      g = this.hunk.lines.map((T) => {
        let E = Ye(T.slice(0, 1)),
          { code: R, truncatedChars: B } = Zpt(T, 1),
          _;
        switch (E) {
          case "+":
            _ = k(R) ? m - 1 : m++;
            break;
          case "-":
            _ = h++;
            break;
          case " ":
            (_ = m), h++, m++;
            break;
          case "\\":
            _ = null;
            break;
        }
        return { lineNumber: _, marker: E, code: R, truncatedChars: B };
      }),
      y = `${e}|${r}|${t}|${Ede.pluginGrammarGeneration}|${Object.entries(i ?? {})}`,
      x = this.unwrapped?.key === y ? this.unwrapped.lines : [],
      b = g.map(() => []);
    if (!t && x.length === 0) {
      let T = g.map((E) => E.marker);
      for (let [E, R] of Oe(T)) {
        let [B, _] = ve(L(g, E).code, L(g, R).code);
        (b[E] = B), (b[R] = _);
      }
    }
    let S = { ...c, scopes: c.addScopes ?? c.scopes },
      w = [];
    for (let T = 0; T < g.length; T++) {
      let { lineNumber: E, marker: R, code: B, truncatedChars: _ } = L(g, T);
      if (T === x.length) {
        let Ce =
            R === "-" || R === "\\" || (R === "+" && k(B))
              ? [[W(c), B]]
              : ge(a, B, R === "+" ? S : c),
          N = { marker: R, lineNumber: E, lines: [Ce] };
        if ((pe(N), Ke(N, c, L(b, T)), _ > 0)) L(N.lines, 0).push([W(c), APt(_)]);
        x.push(N);
      }
      let v = { ...L(x, T) };
      if ((me(v, p, c, r, !1), R === "\\" || (r === "ansi" && R === "-"))) Fe(v);
      Ue(v, c), be(v, c, d, t), w.push(...v.lines);
    }
    return (
      (this.unwrapped = a.lang === f ? { key: y, lines: x } : void 0),
      { rows: l ? w : ke(w), mode: r }
    );
  }
}
class V {
  code;
  filePath;
  rowsBroken;
  constructor(e, n, t = !1) {
    (this.code = e), (this.filePath = n), (this.rowsBroken = t);
  }
  render(e, n, t, i = !1) {
    let { rows: l, mode: r } = this.buildRows(e, n, t, i);
    return l.map((o) => O(o, r, !0, t));
  }
  renderSplit(e, n, t, i = !1) {
    let { rows: l, mode: r } = this.buildRows(e, n, t, i);
    return {
      gutters: l.map((o) => O(o.slice(0, le), r, !0, t)),
      contents: l.map((o) => O(o.slice(le), r, !0, t)),
    };
  }
  buildRows(e, n, t, i) {
    let l = ce(e),
      r = ae(e, l),
      o = this.code.split(`
`);
    if (o.at(-1) === "") o.pop();
    let c = o[0] ?? null,
      a = { lang: de(this.filePath, c), stack: null, squares: 0 },
      d = String(o.length).length,
      h = Math.max(1, n - d - 2),
      m = [],
      p = 0;
    for (let k = 0; k < o.length; k++) {
      let { code: g, truncatedChars: y } = Zpt(L(o, k)),
        x = this.rowsBroken && k > 0 && g.startsWith(_8);
      p += x ? 0 : 1;
      let b = x ? [[W(r), g]] : ge(a, g, r);
      if (y > 0) b.push([W(r), APt(y)]);
      let S = { marker: null, lineNumber: p, lines: [b] };
      pe(S), me(S, h, r, l, !0), be(S, r, d, t), m.push(...S.lines);
    }
    return { rows: i ? m : ke(m), mode: l };
  }
}
function ye(e) {
  return { theme: Le(e), source: null };
}
function RSo() {
  if (ui(s.CLAUDE_CODE_SYNTAX_HIGHLIGHT)) return "env";
  return null;
}
function kZa() {
  return RSo() === null ? Q : null;
}
function Sdr() {
  return RSo() === null ? V : null;
}
function fki(e) {
  return RSo() === null ? ye(e) : null;
}
export { uki, RSo, kZa, Sdr, fki };
