// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { jE } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { oe, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { L0e, dj } from "/$bunfs/root/chunk-axthnxg7.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var L = {
  default: {
    keyCase: "title",
    modCase: "lower",
    caretCtrl: !1,
    modSep: "+",
    arrowSep: "/",
    chordSep: " ",
    shiftAsCase: !1,
    charCase: "preserve",
    platform: "other",
  },
  compact: {
    keyCase: "lower",
    modCase: "lower",
    caretCtrl: !0,
    modSep: "+",
    arrowSep: "",
    chordSep: " ",
    shiftAsCase: !0,
    charCase: "preserve",
    platform: "other",
  },
  symbol: {
    keyCase: "glyph",
    modCase: "glyph",
    caretCtrl: !1,
    modSep: "",
    arrowSep: "",
    chordSep: " ",
    shiftAsCase: !0,
    charCase: "upper",
    platform: "other",
  },
};
function D(t) {
  let { style: o, ...s } = t;
  return { ...L[o ?? "default"], ...N(s) };
}
function N(t) {
  let o = {};
  for (let s in t) if (t[s] !== void 0) o[s] = t[s];
  return o;
}
function Jps(t, o = {}) {
  let s = D(o),
    n = (i) => z(i, s),
    a = (i) => i.map(n).join(s.chordSep);
  if (t.length === 0) return "";
  if (t.length === 1 && t[0] !== void 0) return a(t[0]);
  let l = t.every((i) => i.length === 1) ? t.map((i) => i[0]) : void 0;
  if (!l) return t.map(a).join("/");
  let p = I(l, s),
    c =
      l.every((i) => H.has(i.key)) && (!!p || l.every((i) => g(i, s).length === 0))
        ? s.arrowSep
        : "/";
  if (p) {
    let i = l.map((f) => n({ ...f, ...Y }));
    return X(p, s) + i.join(c);
  }
  return l.map(n).join(c);
}
var _ = {
    enter: ["Enter", "enter", "\u23CE"],
    escape: ["Esc", "esc", "\u238B"],
    tab: ["Tab", "tab", "\u21E5"],
    " ": ["Space", "space", "\u2423"],
    backspace: ["Backspace", "backspace", "\u232B"],
    delete: ["Delete", "delete", "\u2326"],
    up: ["\u2191", "\u2191", "\u2191"],
    down: ["\u2193", "\u2193", "\u2193"],
    left: ["\u2190", "\u2190", "\u2190"],
    right: ["\u2192", "\u2192", "\u2192"],
    pageup: ["PageUp", "pgup", "\u21DE"],
    pagedown: ["PageDown", "pgdn", "\u21DF"],
    home: ["Home", "home", "\u2196"],
    end: ["End", "end", "\u2198"],
  },
  B = { title: 0, lower: 1, glyph: 2 },
  U = {
    ctrl: { lower: "ctrl", title: "Ctrl", glyph: "\u2303" },
    shift: { lower: "shift", title: "Shift", glyph: "\u21E7" },
    alt: {
      lower: (t) => (t === "macos" ? "opt" : "alt"),
      title: (t) => (t === "macos" ? "Opt" : "Alt"),
      glyph: "\u2325",
    },
    super: {
      lower: (t) => (t === "macos" ? "cmd" : "super"),
      title: (t) => (t === "macos" ? "Cmd" : "Super"),
      glyph: "\u2318",
    },
  },
  H = new Set(["up", "down", "left", "right"]),
  Y = { ctrl: !1, alt: !1, shift: !1, meta: !1, super: !1 };
function C(t) {
  let o = [];
  if (t.ctrl) o.push("ctrl");
  if (t.shift) o.push("shift");
  if (t.alt || t.meta) o.push("alt");
  if (t.super) o.push("super");
  return o;
}
function y(t, o) {
  let s = U[t][o.modCase];
  return typeof s === "function" ? s(o.platform) : s;
}
function q(t, o) {
  let s = _[t];
  if (s) return s[B[o.keyCase]];
  return o.charCase === "upper" ? t.toUpperCase() : t;
}
function P(t) {
  return (
    t.shift &&
    !t.ctrl &&
    !t.alt &&
    !t.meta &&
    !t.super &&
    t.key.length === 1 &&
    t.key >= "a" &&
    t.key <= "z"
  );
}
function z(t, o) {
  if (o.shiftAsCase && P(t)) return t.key.toUpperCase();
  let s = C(t),
    n = q(t.key, o);
  if (o.caretCtrl && s.length === 1 && s[0] === "ctrl") return `^${n}`;
  if (o.modCase === "glyph") return s.map((a) => y(a, o)).join("") + n;
  return [...s.map((a) => y(a, o)), n].join(o.modSep);
}
function I(t, o) {
  let [s, ...n] = t;
  if (!g(s, o).length) return;
  return n.every((l) => W(s, l, o)) ? s : void 0;
}
function g(t, o) {
  if (o.shiftAsCase && P(t)) return [];
  return C(t);
}
function W(t, o, s) {
  let n = g(t, s),
    a = g(o, s);
  return n.length === a.length && n.every((l, p) => l === a[p]);
}
function X(t, o) {
  let s = C(t);
  if (o.caretCtrl && s.length === 1 && s[0] === "ctrl") return "^";
  if (o.modCase === "glyph") return s.map((n) => y(n, o)).join("");
  return s.map((n) => y(n, o)).join(o.modSep) + o.modSep;
}
function Ae(t) {
  let f = v(15),
    { chord: o, action: s, format: n, parens: a, bold: l, terse: p } = t,
    E = a === void 0 ? !1 : a,
    c = l === void 0 ? !1 : l,
    i = p === void 0 ? !1 : p,
    x;
  if (f[0] === R) (x = b()), (f[0] = x);
  else x = f[0];
  let Z = x,
    T;
  if (f[1] !== o || f[2] !== n) (T = w(o, n, Z)), (f[1] = o), (f[2] = n), (f[3] = T);
  else T = f[3];
  let u = T;
  if (!u) {
    return null;
  }
  let F;
  if (f[4] !== c || f[5] !== u)
    (F = c ? e(jE, { bold: !0, children: u }) : u), (f[4] = c), (f[5] = u), (f[6] = F);
  else F = f[6];
  let d = F,
    m = i ? " " : " to ";
  if (E) {
    let h;
    if (f[7] !== s || f[8] !== m || f[9] !== d)
      (h = r(jE, { children: ["(", d, m, s, ")"] })),
        (f[7] = s),
        (f[8] = m),
        (f[9] = d),
        (f[10] = h);
    else h = f[10];
    return h;
  }
  let h;
  if (f[11] !== s || f[12] !== m || f[13] !== d)
    (h = r(jE, { children: [d, m, s] })), (f[11] = s), (f[12] = m), (f[13] = d), (f[14] = h);
  else h = f[14];
  return h;
}
function rh({ chord: t, action: o, format: s, parens: n = !1, terse: a = !1 }) {
  let l = w(t, s, b());
  if (!l) return "";
  let p = `${l}${a ? " " : " to "}${o}`;
  return n ? `(${p})` : p;
}
function b() {
  return dj() === "macos" ? "macos" : "other";
}
function w(t, o, s) {
  let n = (typeof t === "string" ? [t] : t).filter((a) => a !== "");
  return Jps(n.map(L0e), { ...o, platform: o?.platform ?? s });
}
export { Jps, Ae, rh };
