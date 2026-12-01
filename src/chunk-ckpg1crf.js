// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { qka } from "/$bunfs/root/chunk-kj41nzdr.js";
import { sl } from "/$bunfs/root/chunk-x83fnzv5.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { AsyncLocalStorage as Ne } from "async_hooks";
var ln = "tengu_foamy_heron",
  un = "tengu_deep_locket",
  dn = "bot_protected_tengu_gilded_abacus",
  fn = "bot_protected_tengu_compressed_axolotl",
  Ln = "bot_protected_tengu_synthetic_scone",
  bn = "bot_protected_tengu_ticklish_clock",
  pn = "bot_protected_tengu_replicated_mitten",
  q4r = /\$\$[({[]/,
  hn = "tengu_moonlit_crayon",
  xn = new Set(
    "cat tee echo mkdir cd ls pwd touch cp mv chmod head tail wc grep jq diff true date sleep node python python3".split(
      " ",
    ),
  ),
  mn = {
    head_shell: "sh bash zsh dash ksh",
    head_wrapper: "timeout env nice nohup sudo xargs find time command exec",
    head_script_tool: "sed awk perl printf",
    head_git: "git",
    head_package_tool: "npm npx pnpm yarn bun pip pip3 make",
    head_fetch: "curl wget",
    head_keyword: "if for while until case",
  };
function _n(e, r) {
  if (e === void 0) return /^\w+\+?=/.test(r) ? "head_assignment" : "head_not_bare";
  for (let [n, t] of Object.entries(mn)) if (t.split(" ").includes(e)) return n;
  return "head_other";
}
var gn = /[\w.-]+(?=[ \t\n;|&<>]|$)/y,
  ut = /&&(?![&|!])|\|\|?(?![|&])|;(?![;&])/y,
  yn =
    /(?:[ \t\w%+,./:=@~^-]|\$(?:\w+(?!\w)|\{[A-Za-z_]\w*\})(?![[:])|"(?:[\n\t !#%-[\]-_a-~]|\$(?:\w+(?!\w)|\{[A-Za-z_]\w*\})(?![[:]))*"|>>?(?![>&|(])|<(?![<>&(\d-])|>&\d+(?=[ \t\n;|]|$))+/y,
  dt = /<<(-?)[ \t]*(['"])(\w+)\2(?=[ \t\n;|&<>]|$)/y;
function Jba(e) {
  if (/[\0-\x08\x0b-\x1f\x7f]/.test(e)) return "control_byte";
  let r = [],
    n = !0,
    t = 0;
  while (t < e.length) {
    let s = e.charAt(t);
    if (
      s ===
      `
`
    ) {
      t++;
      for (let { name: i, stripsTabs: a } of r.splice(0))
        for (;;) {
          if (t >= e.length) return "open_heredoc";
          let l = e.indexOf(
              `
`,
              t,
            ),
            f = l === -1 ? e.length : l,
            d = e.slice(t, f);
          if (((t = Math.min(f + 1, e.length)), (a ? d.replace(/^\t+/, "") : d) === i)) break;
        }
      n = !0;
    } else if (n && (s === " " || s === "\t")) t++;
    else if (n && s === "#") {
      let i =
        e.lastIndexOf(
          `
`,
          t - 1,
        ) + 1;
      if (/[^ \t]/.test(e.slice(i, t))) return "comment";
      let a = e.indexOf(
        `
`,
        t,
      );
      t = a === -1 ? e.length : a;
    } else if (!n && s === "'") {
      let i = e.indexOf("'", t + 1);
      if (i === -1) return "open_quote";
      t = i + 1;
    } else {
      let i = n ? gn : s === "<" && e[t + 1] === "<" ? dt : "&|;".includes(s) ? ut : yn;
      i.lastIndex = t;
      let a = i.exec(e);
      if (n && !xn.has(a?.[0] ?? "")) return _n(a?.[0], e.slice(t, t + 80));
      if (a === null) return "construct";
      if (i === dt) r.push({ name: a[3], stripsTabs: a[1] === "-" });
      (n = i === ut), (t += a[0].length);
    }
  }
  return r.length === 0 ? void 0 : "open_heredoc";
}
function ne(e) {
  return Ir(e, !0);
}
function Lt() {
  return ne(ln);
}
function Y4r() {
  return ne(Ln);
}
function qe() {
  return ne(fn);
}
function bt() {
  return ne(pn);
}
var Tn = /\$(?:\{\s*(?:['"]|[\^=~]|\\\n?)*|(?:[\^=~]|\\\n?)*)~/;
function pt(e) {
  return Tn.test(e) && qe();
}
function ht() {
  return ne(bn);
}
var foo = /\((?:\\+\n)*\(|\$(?:\\+\n)*\[/,
  xt = new Ne(),
  mt = new Ne();
function Rsd(e) {
  return mt.run(!0, e);
}
function B8s() {
  return mt.getStore() === !0;
}
var _t = new Ne();
async function j8s(e) {
  let r = { mayDiffer: !1 };
  return { result: await _t.run(r, e), mayDiffer: r.mayDiffer };
}
function W8s() {
  let e = _t.getStore();
  if (e) e.mayDiffer = !0;
}
function X4r(e) {
  return xt.run(!0, e);
}
function Qba() {
  return xt.getStore() === !0;
}
function J4r() {
  return !Qba() && ne(dn);
}
var gt = new Ne();
function Zba(e) {
  return gt.run(!0, e);
}
function eka() {
  return gt.getStore() === !0;
}
function tka() {
  return !eka() && ne(un);
}
function nka() {
  return Ir(hn, !1);
}
function B8e(e) {
  return q4r.test(e) && tka() && !(nka() && Jba(e) === void 0);
}
function ft(e, r) {
  return B8e(e) ? Zba(r) : r();
}
function $Zt(e, r) {
  return foo.test(e) ? X4r(() => ft(e, r)) : ft(e, r);
}
var ie = 1,
  oe = 2,
  ae = 4,
  ce = 8,
  le = 16,
  he = 32,
  xe = 512,
  me = 64,
  j = 1024,
  ue = 65536;
function G8s(e, r, n) {
  let t = r + n;
  return [t, t.replaceAll("\\\n", "")].every((s) => {
    let i = s.split(`
`);
    return (
      i.findIndex((l) => {
        let f = e === "<<-" ? l.replace(/^\t+/, "") : l;
        return f === n || f.startsWith(n + ")");
      }) ===
      i.length - 1
    );
  });
}
function Ze(e, r, n, t, s) {
  let i = s || n === ")" || n === "]",
    a = 0,
    l = 0,
    f = 0,
    d = r;
  while (d < e.length) {
    let L = e.charAt(d);
    if ((d++, L === n && f === 0 && !(i && (a > 0 || l > 0)))) return d - 1;
    if (L === "\\") {
      let b = e[d];
      if (
        (d++,
        b ===
          `
` ||
          b === "$" ||
          b === "\\" ||
          b === "`" ||
          b === n ||
          (b === "}" && f > 0) ||
          (n === "]" && b !== void 0 && "[](){}".includes(b)))
      )
        continue;
      L = b ?? "";
    }
    switch (L) {
      case "$": {
        let b = e[d];
        if (b === "(" || b === "[") {
          let h = t.get(d - 1);
          if (h === void 0) return -1;
          d = h;
        } else if (b === "{") d++, f++;
        else if (b === "$") d++;
        break;
      }
      case "}":
        if (f > 0) f--;
        break;
      case "`":
        return -1;
      case "(":
        if (!i || f === 0) a++;
        break;
      case ")":
        if (!i || f === 0) {
          if (i && a === 0) return -1;
          a--;
        }
        break;
      case "[":
        if (!i || f === 0) l++;
        break;
      case "]":
        if (!i || f === 0) {
          if (i && l === 0) return -1;
          l--;
        }
        break;
      case '"': {
        if (n !== '"' && f === 0) break;
        if (f === 0) return -1;
        let b = Ze(e, d, '"', t, s);
        if (b < 0) return b;
        d = b + 1;
        break;
      }
    }
  }
  return -1;
}
var Q4r = {
    words_after_test: "Text after a closing ] in this command can't be checked before it runs",
    words_after_redirect: "Words after a redirect in this command can't be checked before it runs",
    reserved_word_after_prefix:
      "A shell keyword or opening brace in this command can't be checked before it runs",
    equals_in_test:
      "Text right after an = inside [[ ]] in this command can't be checked before it runs",
    hash_in_test:
      "Text after a # inside [ ] or [[ ]] in this command can't be checked before it runs",
    hash_in_for_list:
      "Text after a # in a for or select list in this command can't be checked before it runs",
    digits_before_redirect:
      "Your shell may read the digits just before a redirect in this command differently from Claude Code, so it can't be checked before it runs. To pass the digits as an argument, put a space after them.",
    dollar_quote_string:
      "A $'\u2026' string in this command may hide code that can't be checked before it runs",
    brace_text_read_again:
      "Text in or next to a brace pattern in this command can't be checked before it runs",
    pattern_flag:
      "A $ followed by ~ in this command may make zsh read a value as a pattern, which may run code that can't be checked before it runs",
    quoted_code_in_subscript:
      "Quoted text in square brackets in this command may run as code that can't be checked before it runs",
    bracket_word:
      "A bracket word or a ( ) list in this command can't be checked before it runs: your shell may read it as going on past where Claude Code ended it",
  },
  En = 50,
  Sn = 50000,
  Rn = 67108864,
  Le = new Set(["?", "$", "@", "*", "#", "-", "!", "_"]),
  Ce = new Set(["#", "^", "=", "~", "+"]);
function $t(e, r) {
  let n = e.L.src,
    t = r;
  while (t < e.L.len && Ce.has(n[t])) t++;
  let s = !1;
  while (t < e.L.len) {
    let i = n[t];
    if (F(i)) t++;
    else if (i >= "\x80") (s = !0), t++;
    else break;
  }
  return s ? t : -1;
}
var kn = new Set(["export", "declare", "typeset", "readonly", "local"]),
  Z4r = new Set([
    "if",
    "then",
    "elif",
    "else",
    "fi",
    "while",
    "until",
    "for",
    "in",
    "do",
    "done",
    "case",
    "esac",
    "function",
    "select",
  ]);
function wn(e) {
  return {
    src: e,
    len: e.length,
    i: 0,
    b: 0,
    heredocs: [],
    byteTable: null,
    zshCondParenDiff: !1,
    dollarEnds: new Map(),
    dollarStarts: [],
  };
}
function o(e) {
  let r = e.src.charCodeAt(e.i);
  if ((e.i++, r < 128)) e.b++;
  else if (r < 2048) e.b += 2;
  else if (r >= 55296 && r <= 56319) (e.b += 4), e.i++;
  else e.b += 3;
}
function c(e, r = 0) {
  return e.i + r < e.len ? e.src[e.i + r] : "";
}
function be(e, r) {
  if (e.byteTable) return e.byteTable[r];
  let n = new Uint32Array(e.len + 1),
    t = 0,
    s = 0;
  while (s < e.len) {
    n[s] = t;
    let a = e.src.charCodeAt(s);
    if (a < 128) t++, s++;
    else if (a < 2048) (t += 2), s++;
    else if (a >= 55296 && a <= 56319) (n[s + 1] = t + 2), (t += 4), (s += 2);
    else (t += 3), s++;
  }
  n[e.len] = t;
  let i = n[r];
  return ((e.byteTable = n), i);
}
function Mt(e) {
  return (
    (e >= "a" && e <= "z") ||
    (e >= "A" && e <= "Z") ||
    (e >= "0" && e <= "9") ||
    e === "_" ||
    e === "/" ||
    e === "." ||
    e === "-" ||
    e === "+" ||
    e === ":" ||
    e === "@" ||
    e === "%" ||
    e === "," ||
    e === "~" ||
    e === "^" ||
    e === "?" ||
    e === "*" ||
    e === "!" ||
    e === "=" ||
    e === "[" ||
    e === "]" ||
    e >= "\x80"
  );
}
function In(e) {
  return Mt(e) || e === "\\";
}
function Ct(e) {
  return (
    e === "" ||
    e === " " ||
    e === "\t" ||
    e ===
      `
` ||
    e === "\r" ||
    e === ";" ||
    e === "&" ||
    e === "|" ||
    e === "(" ||
    e === ")" ||
    e === "<" ||
    e === ">"
  );
}
function je(e) {
  return Ct(e) && e !== "(";
}
function C(e) {
  return (e >= "a" && e <= "z") || (e >= "A" && e <= "Z") || e === "_";
}
function F(e) {
  return C(e) || (e >= "0" && e <= "9");
}
function A(e) {
  return e >= "0" && e <= "9";
}
function vn(e) {
  return A(e) || (e >= "a" && e <= "f") || (e >= "A" && e <= "F");
}
function Nn(e) {
  return F(e) || e === "@";
}
function On(e) {
  return (
    e !== "" &&
    e !== " " &&
    e !== "\t" &&
    e !==
      `
` &&
    e !== "<" &&
    e !== ">" &&
    e !== "|" &&
    e !== "&" &&
    e !== ";" &&
    e !== "(" &&
    e !== ")" &&
    e !== "'" &&
    e !== '"' &&
    e !== "`" &&
    e !== "\\"
  );
}
function x(e) {
  while (e.i < e.len) {
    let r = e.src[e.i];
    if (r === " " || r === "\t" || r === "\r") o(e);
    else if (r === "\\")
      if (
        e.src[e.i + 1] ===
        `
`
      )
        o(e), o(e);
      else break;
    else break;
  }
}
function An(e) {
  while (e.i < e.len) {
    let r = e.src[e.i];
    if (r === " " || r === "\t") o(e);
    else if (
      r === "\\" &&
      e.src[e.i + 1] ===
        `
`
    )
      o(e), o(e);
    else break;
  }
}
function E(e, r = "arg") {
  x(e);
  let n = e.b;
  if (e.i >= e.len) return { type: "EOF", value: "", start: n, end: n };
  let t = e.src[e.i],
    s = c(e, 1),
    i = c(e, 2);
  if (
    t ===
    `
`
  )
    return (
      o(e),
      {
        type: "NEWLINE",
        value: `
`,
        start: n,
        end: e.b,
      }
    );
  if (t === "#") {
    let a = e.i > 0 ? e.src[e.i - 1] : "";
    if (a === "" || " \t\n;&|<>()`".includes(a)) {
      let l = e.i;
      while (
        e.i < e.len &&
        e.src[e.i] !==
          `
`
      )
        o(e);
      return { type: "COMMENT", value: e.src.slice(l, e.i), start: n, end: e.b };
    }
  }
  if (t === "&" && s === "&") return (o(e), o(e), { type: "OP", value: "&&", start: n, end: e.b });
  if (t === "|" && s === "|") return (o(e), o(e), { type: "OP", value: "||", start: n, end: e.b });
  if (t === "|" && s === "&") return (o(e), o(e), { type: "OP", value: "|&", start: n, end: e.b });
  if (t === ";" && s === ";" && i === "&")
    return (o(e), o(e), o(e), { type: "OP", value: ";;&", start: n, end: e.b });
  if (t === ";" && s === ";") return (o(e), o(e), { type: "OP", value: ";;", start: n, end: e.b });
  if (t === ";" && s === "&") return (o(e), o(e), { type: "OP", value: ";&", start: n, end: e.b });
  if (t === ">" && s === ">") return (o(e), o(e), { type: "OP", value: ">>", start: n, end: e.b });
  if (t === ">" && s === "&" && i === "-")
    return (o(e), o(e), o(e), { type: "OP", value: ">&-", start: n, end: e.b });
  if (t === ">" && s === "&") return (o(e), o(e), { type: "OP", value: ">&", start: n, end: e.b });
  if (t === ">" && s === "|") return (o(e), o(e), { type: "OP", value: ">|", start: n, end: e.b });
  if (t === "&" && s === ">" && i === ">")
    return (o(e), o(e), o(e), { type: "OP", value: "&>>", start: n, end: e.b });
  if (t === "&" && s === ">") return (o(e), o(e), { type: "OP", value: "&>", start: n, end: e.b });
  if (t === "<" && s === "<" && i === "<")
    return (o(e), o(e), o(e), { type: "OP", value: "<<<", start: n, end: e.b });
  if (t === "<" && s === "<" && i === "-")
    return (o(e), o(e), o(e), { type: "OP", value: "<<-", start: n, end: e.b });
  if (t === "<" && s === "<") return (o(e), o(e), { type: "OP", value: "<<", start: n, end: e.b });
  if (t === "<" && s === "&" && i === "-")
    return (o(e), o(e), o(e), { type: "OP", value: "<&-", start: n, end: e.b });
  if (t === "<" && s === "&") return (o(e), o(e), { type: "OP", value: "<&", start: n, end: e.b });
  if (t === "<" && s === "(")
    return (o(e), o(e), { type: "LT_PAREN", value: "<(", start: n, end: e.b });
  if (t === ">" && s === "(")
    return (o(e), o(e), { type: "GT_PAREN", value: ">(", start: n, end: e.b });
  if (t === "(" && s === "(") return (o(e), o(e), { type: "OP", value: "((", start: n, end: e.b });
  if (t === ")" && s === ")") return (o(e), o(e), { type: "OP", value: "))", start: n, end: e.b });
  if (t === "|" || t === "&" || t === ";" || t === ">" || t === "<")
    return (o(e), { type: "OP", value: t, start: n, end: e.b });
  if (t === "(" || t === ")") return (o(e), { type: "OP", value: t, start: n, end: e.b });
  if (r === "cmd") {
    if (t === "[") {
      let a = !1,
        l = (d) => {
          while (e.src[d] === "\\")
            if (
              e.src[d + 1] ===
              `
`
            )
              (d += 2), (a = !0);
            else if (
              e.src[d + 1] === "\r" &&
              e.src[d + 2] ===
                `
`
            )
              (d += 3), (a = !0);
            else break;
          return d;
        },
        f = l(e.i + 1);
      if (e.src[f] === "[") {
        let d = l(f + 1);
        if (a && e.src[d] === "(") e.zshCondParenDiff = !0;
      }
    }
    if (
      t === "[" &&
      s === "[" &&
      (i === " " ||
        i === "\t" ||
        i ===
          `
` ||
        i === "" ||
        i === "(")
    ) {
      if (i === "(") e.zshCondParenDiff = !0;
      return (o(e), o(e), { type: "OP", value: "[[", start: n, end: e.b });
    }
    if (t === "[") return (o(e), { type: "OP", value: "[", start: n, end: e.b });
    if (
      t === "{" &&
      (s === " " ||
        s === "\t" ||
        s ===
          `
`)
    )
      return (o(e), { type: "OP", value: "{", start: n, end: e.b });
    if (t === "}") return (o(e), { type: "OP", value: "}", start: n, end: e.b });
    if (t === "!" && (s === " " || s === "\t"))
      return (o(e), { type: "OP", value: "!", start: n, end: e.b });
  }
  if (t === '"') return (o(e), { type: "DQUOTE", value: '"', start: n, end: e.b });
  if (t === "'") {
    let a = e.i;
    o(e);
    while (e.i < e.len && e.src[e.i] !== "'") o(e);
    if (e.i < e.len) o(e);
    return { type: "SQUOTE", value: e.src.slice(a, e.i), start: n, end: e.b };
  }
  if (t === "$") {
    if (s === "(" && i === "(")
      return (o(e), o(e), o(e), { type: "DOLLAR_DPAREN", value: "$((", start: n, end: e.b });
    if (s === "(") return (o(e), o(e), { type: "DOLLAR_PAREN", value: "$(", start: n, end: e.b });
    if (s === "{") return (o(e), o(e), { type: "DOLLAR_BRACE", value: "${", start: n, end: e.b });
    if (s === "'") {
      let a = e.i;
      o(e), o(e);
      while (e.i < e.len && e.src[e.i] !== "'") {
        if (e.src[e.i] === "\\" && e.i + 1 < e.len) o(e);
        o(e);
      }
      if (e.i < e.len) o(e);
      return { type: "ANSI_C", value: e.src.slice(a, e.i), start: n, end: e.b };
    }
    return (o(e), { type: "DOLLAR", value: "$", start: n, end: e.b });
  }
  if (t === "`") return (o(e), { type: "BACKTICK", value: "`", start: n, end: e.b });
  if (A(t)) {
    let a = e.i;
    while (a < e.len && A(e.src[a])) a++;
    let l = a < e.len ? e.src[a] : "";
    if (l === ">" || l === "<") {
      let f = e.i;
      while (e.i < a) o(e);
      return { type: "WORD", value: e.src.slice(f, e.i), start: n, end: e.b };
    }
  }
  if (In(t) || t === "{" || t === "}") {
    let a = e.i;
    while (e.i < e.len) {
      let l = e.src[e.i];
      if (l === "\\") {
        if (e.i + 1 >= e.len) break;
        if (
          e.src[e.i + 1] ===
          `
`
        ) {
          o(e), o(e);
          continue;
        }
        o(e), o(e);
        continue;
      }
      if (!Mt(l) && l !== "{" && l !== "}" && l !== "#") break;
      o(e);
    }
    if (e.i > a) {
      let l = e.src.slice(a, e.i);
      if (/^-?\d+$/.test(l)) return { type: "NUMBER", value: l, start: n, end: e.b };
      return { type: "WORD", value: l, start: n, end: e.b };
    }
  }
  return (o(e), { type: "WORD", value: t, start: n, end: e.b });
}
function Bt(e, r, n) {
  let t = wn(e),
    s = $n(e);
  if (s >= Rn) return { root: null, timedOut: !1, asked: 0, answers: 0 };
  let i = {
    L: t,
    src: e,
    srcBytes: s,
    isAscii: s === e.length,
    nodeCount: 0,
    deadline: n.now() + (r ?? En),
    aborted: !1,
    timedOut: !1,
    inBacktick: 0,
    inDquote: 0,
    stopToken: null,
    sawIfOrLoop: !1,
    misreading: void 0,
    dollarQuotes: void 0,
    quotedCode: void 0,
    plainQuotedCode: void 0,
    bracketOffsets: void 0,
    quoteOffsets: void 0,
    quoteOrBackslashOffsets: void 0,
    operandsRead: new Set(),
    subscriptRead: 0,
    zshBraceDiff: e.includes("$\\\n"),
    dollarOperandDiff: !1,
    keywordDesync: !1,
    asked: 0,
    answers: 0,
    ports: n,
    zshMathClosesAlike: !1,
    zshMathDiff: !1,
    inForHead: !1,
  };
  return { root: Dn(i), timedOut: i.timedOut, asked: i.asked, answers: i.answers };
}
function Dn(e) {
  let r = e.src;
  try {
    let n = Cn(e);
    if (e.aborted) return null;
    if (!e.zshMathDiff) {
      let t = [];
      for (let s of r.matchAll(/(\$+)(\[|\((?:\\\n)*\()?/g)) {
        let i = s[1]?.length ?? 1,
          a = 0;
        while (r[s.index - a - 1] === "\\") a++;
        let l = s.index + i - 1,
          f = s[2]?.includes(`
`);
        if (s[2] !== void 0 && (i - (a % 2)) % 2 === 1 && (f || !e.L.dollarEnds.has(l)))
          t.push(be(e.L, l));
      }
      if (t.length > 0) {
        let s = [],
          i = [n];
        for (let a = i.pop(); a; a = i.pop())
          if (hr.has(a.type)) s.push(a);
          else {
            i.push(...a.children);
            let l = a.type === "heredoc_redirect" ? Sr(a) : void 0;
            if (l) s.push(l);
          }
        e.zshMathDiff =
          t.some((a) => !s.some((l) => l.startIndex <= a && a < l.endIndex)) && H(e, le);
      }
    }
    if (q4r.test(r) && H(e, ce)) e.dollarOperandDiff = !0;
    if (
      e.zshBraceDiff ||
      e.L.zshCondParenDiff ||
      e.dollarOperandDiff ||
      e.zshMathDiff ||
      e.keywordDesync
    ) {
      let t = u(e, "ERROR", n.startIndex, n.endIndex, [n]),
        s = e.misreading === void 0 ? t : { ...t, misreading: e.misreading };
      if (e.keywordDesync) return { ...s, keywordAfterPrefix: !0 };
      return s;
    }
    return e.misreading === void 0 ? n : { ...n, misreading: e.misreading };
  } catch {
    return null;
  }
}
function $n(e) {
  let r = 0;
  for (let n = 0; n < e.length; n++) {
    let t = e.charCodeAt(n);
    if (t < 128) r++;
    else if (t < 2048) r += 2;
    else if (t >= 55296 && t <= 56319) (r += 4), n++;
    else r += 3;
  }
  return r;
}
function Mn(e) {
  if ((e.nodeCount++, e.nodeCount > Sn)) throw ((e.aborted = !0), Error("budget"));
  if ((e.nodeCount & 127) === 0 && e.ports.now() > e.deadline)
    throw ((e.aborted = !0), (e.timedOut = !0), Error("timeout"));
}
function u(e, r, n, t, s) {
  return (Mn(e), { type: r, text: z(e, n, t), startIndex: n, endIndex: t, children: s });
}
function oka(e) {
  return /\$(?:\{(?:\([^)}]{0,32}\))?)?[#^=~+!]*(?:[A-Za-z_]\w*)?[\u0080-\uffff]/.test(e);
}
function z(e, r, n) {
  if (e.isAscii) return e.src.slice(r, n);
  let t = e.L;
  if (!t.byteTable) be(t, 0);
  let s = t.byteTable,
    i = 0,
    a = e.src.length;
  while (i < a) {
    let f = (i + a) >>> 1;
    if (s[f] < r) i = f + 1;
    else a = f;
  }
  let l = i;
  (i = l), (a = e.src.length);
  while (i < a) {
    let f = (i + a) >>> 1;
    if (s[f] < n) i = f + 1;
    else a = f;
  }
  return e.src.slice(l, i);
}
function y(e, r, n) {
  return u(e, r, n.start, n.end, []);
}
function Cn(e) {
  let r = [];
  x(e.L);
  while (!0) {
    let s = R(e.L);
    if (E(e.L, "cmd").type === "NEWLINE") {
      x(e.L);
      continue;
    }
    _(e.L, s);
    break;
  }
  let n = e.L.b;
  while (e.L.i < e.L.len) {
    let s = R(e.L),
      i = E(e.L, "cmd");
    if (i.type === "EOF") break;
    if (i.type === "NEWLINE") continue;
    if (i.type === "COMMENT") {
      r.push(y(e, "comment", i));
      continue;
    }
    _(e.L, s);
    let a = B(e, null);
    for (let l of a) r.push(l);
    if (a.length === 0) {
      let l = E(e.L, "cmd");
      if (l.type === "EOF") break;
      if (l.type === "OP" && l.value === ";;" && r.length > 0) continue;
      r.push(u(e, "ERROR", l.start, l.end, []));
    }
  }
  let t = r.length > 0 ? e.srcBytes : n;
  return u(e, "program", n, t, r);
}
function R(e) {
  return { i: e.i, b: e.b };
}
function _(e, r) {
  (e.i = r.i), (e.b = r.b), Ft(e);
}
function Ft(e) {
  for (let r = e.dollarStarts.at(-1); r !== void 0 && r >= e.i; r = e.dollarStarts.at(-1))
    e.dollarEnds.delete(r), e.dollarStarts.pop();
}
function Qe(e, r, n) {
  e.dollarEnds.set(r, n), e.dollarStarts.push(r);
}
function B(e, r) {
  let n = [];
  while (!0) {
    x(e.L);
    let t = R(e.L),
      s = E(e.L, "cmd");
    if (s.type === "EOF") {
      _(e.L, t);
      break;
    }
    if (s.type === "NEWLINE") {
      if (e.L.heredocs.length > 0) Je(e);
      continue;
    }
    if (s.type === "COMMENT") {
      n.push(y(e, "comment", s));
      continue;
    }
    if (r && s.type === "OP" && s.value === r) {
      _(e.L, t);
      break;
    }
    if (
      s.type === "OP" &&
      (s.value === ")" ||
        s.value === "}" ||
        s.value === ";;" ||
        s.value === ";&" ||
        s.value === ";;&" ||
        s.value === "))" ||
        s.value === "]]" ||
        s.value === "]")
    ) {
      _(e.L, t);
      break;
    }
    if (s.type === "BACKTICK" && e.inBacktick > 0) {
      _(e.L, t);
      break;
    }
    if (
      s.type === "WORD" &&
      (s.value === "then" ||
        s.value === "elif" ||
        s.value === "else" ||
        s.value === "fi" ||
        s.value === "do" ||
        s.value === "done" ||
        s.value === "esac")
    ) {
      _(e.L, t);
      break;
    }
    _(e.L, t);
    let i = Wt(e);
    if (!i) break;
    n.push(i), x(e.L);
    let a = R(e.L),
      l = E(e.L, "cmd");
    if (l.type === "OP" && (l.value === ";" || l.value === "&")) {
      let f = R(e.L),
        d = E(e.L, "cmd");
      if (
        (_(e.L, f),
        n.push(y(e, l.value, l)),
        d.type === "EOF" ||
          (d.type === "OP" &&
            (d.value === ")" ||
              d.value === "}" ||
              d.value === ";;" ||
              d.value === ";&" ||
              d.value === ";;&")) ||
          (d.type === "WORD" &&
            (d.value === "then" ||
              d.value === "elif" ||
              d.value === "else" ||
              d.value === "fi" ||
              d.value === "do" ||
              d.value === "done" ||
              d.value === "esac")))
      )
        continue;
    } else if (l.type === "NEWLINE") {
      if (e.L.heredocs.length > 0) Je(e);
      continue;
    } else _(e.L, a);
  }
  return n;
}
function Wt(e) {
  let r = yt(e);
  if (!r) return null;
  while (!0) {
    let n = R(e.L),
      t = E(e.L, "cmd");
    if (t.type === "OP" && (t.value === "&&" || t.value === "||")) {
      let s = y(e, t.value, t);
      Q(e);
      let i = yt(e);
      if (!i) {
        r = u(e, "ERROR", r.startIndex, s.endIndex, [r, s]);
        break;
      }
      if (i.type === "redirected_statement" && i.children.length >= 2) {
        let a = i.children[0],
          l = i.children.slice(1),
          f = u(e, "list", r.startIndex, a.endIndex, [r, s, a]),
          d = sl(l);
        r = u(e, "redirected_statement", f.startIndex, d.endIndex, [f, ...l]);
      } else r = u(e, "list", r.startIndex, i.endIndex, [r, s, i]);
    } else {
      _(e.L, n);
      break;
    }
  }
  return r;
}
function Q(e) {
  while (!0) {
    let r = R(e.L);
    if (E(e.L, "cmd").type !== "NEWLINE") {
      _(e.L, r);
      break;
    }
  }
}
function yt(e) {
  let r = V(e);
  if (!r) return null;
  let n = [r];
  while (!0) {
    let s = R(e.L),
      i = E(e.L, "cmd");
    if (i.type === "OP" && (i.value === "|" || i.value === "|&")) {
      let a = y(e, i.value, i);
      Q(e);
      let l = V(e);
      if (!l) {
        n.push(a);
        break;
      }
      if (l.type === "redirected_statement" && l.children.length >= 2 && n.length >= 1) {
        let f = l.children[0],
          d = l.children.slice(1),
          L = [...n, a, f],
          b = u(e, "pipeline", L[0].startIndex, f.endIndex, L),
          h = sl(d),
          p = u(e, "redirected_statement", b.startIndex, h.endIndex, [b, ...d]);
        (n.length = 0), n.push(p), (r = p);
        continue;
      }
      n.push(a, l);
    } else {
      _(e.L, s);
      break;
    }
  }
  if (n.length === 1) return n[0];
  let t = sl(n);
  return u(e, "pipeline", n[0].startIndex, t.endIndex, n);
}
function V(e) {
  x(e.L);
  let r = R(e.L),
    n = E(e.L, "cmd");
  if (n.type === "EOF") return (_(e.L, r), null);
  if (n.type === "OP" && n.value === "!") {
    let t = y(e, "!", n),
      s = V(e);
    if (!s) return u(e, "negated_command", t.startIndex, t.endIndex, [t]);
    if (s.type === "redirected_statement" && s.children.length >= 2) {
      let i = s.children[0],
        a = s.children.slice(1),
        l = u(e, "negated_command", t.startIndex, i.endIndex, [t, i]),
        f = sl(a);
      return u(e, "redirected_statement", l.startIndex, f.endIndex, [l, ...a]);
    }
    return u(e, "negated_command", t.startIndex, s.endIndex, [t, s]);
  }
  if (n.type === "OP" && n.value === "(") {
    let t = y(e, "(", n),
      s = B(e, ")"),
      i = E(e.L, "cmd"),
      a = i.type === "OP" && i.value === ")" ? y(e, ")", i) : u(e, ")", t.endIndex, t.endIndex, []),
      l = u(e, "subshell", t.startIndex, a.endIndex, [t, ...s, a]);
    return K(e, l);
  }
  if (n.type === "OP" && n.value === "((") {
    let t = y(e, "((", n),
      s = e.L.i,
      i = Re(e, "))", "var");
    x(e.L);
    let a = Be(e, s, ")", !0),
      l = [t, ...i];
    if ((c(e.L) !== ")" || c(e.L, 1) !== ")") && Jt(e, a, !0))
      l.push(u(e, "))", t.endIndex, t.endIndex, []));
    let f = E(e.L, "cmd"),
      d = f.value === "))" ? y(e, "))", f) : u(e, "))", t.endIndex, t.endIndex, []);
    return u(e, "compound_statement", t.startIndex, d.endIndex, [...l, d]);
  }
  if (n.type === "OP" && n.value === "{") {
    let t = y(e, "{", n),
      s = B(e, "}"),
      i = E(e.L, "cmd"),
      a = i.type === "OP" && i.value === "}" ? y(e, "}", i) : u(e, "}", t.endIndex, t.endIndex, []),
      l = u(e, "compound_statement", t.startIndex, a.endIndex, [t, ...s, a]);
    return K(e, l);
  }
  if (n.type === "OP" && (n.value === "[" || n.value === "[[")) {
    let t = y(e, n.value, n),
      s = n.value === "[" ? "]" : "]]",
      i = R(e.L),
      a = It(e, s);
    if ((x(e.L), n.value === "[" && c(e.L) !== "]")) {
      _(e.L, i);
      let h = e.stopToken;
      e.stopToken = "]";
      let p = V(e);
      if (((e.stopToken = h), p && p.type === "redirected_statement")) a = p;
      else _(e.L, i), (a = It(e, s));
      x(e.L);
    }
    let l = R(e.L),
      f = E(e.L, "arg"),
      d;
    if (f.value === s && je(c(e.L))) d = y(e, s, f);
    else _(e.L, l), (d = u(e, s, t.endIndex, t.endIndex, []));
    let L = a ? [t, a, d] : [t, d],
      b = K(e, u(e, "test_command", t.startIndex, d.endIndex, L));
    if (d.text === "]" && Pt(e)) e.misreading ??= "words_after_test";
    return b;
  }
  if (n.type === "WORD" && Ct(c(e.L))) {
    if (n.value === "if") return K(e, or(e, n), !0);
    if (n.value === "while" || n.value === "until") return K(e, ar(e, n), !0);
    if (n.value === "for") return K(e, wt(e, n), !0);
    if (n.value === "select") return K(e, wt(e, n), !0);
    if (n.value === "case") return K(e, cr(e, n), !0);
    if (n.value === "function") return fr(e, n);
    if (kn.has(n.value)) return K(e, Lr(e, n));
    if (n.value === "unset" || n.value === "unsetenv") {
      let t = R(e.L);
      x(e.L);
      let s = !1;
      if (c(e.L) === "(") E(e.L, "cmd"), x(e.L), (s = c(e.L) === ")");
      if ((_(e.L, t), !s)) return K(e, br(e, n));
    }
  }
  return (_(e.L, r), Bn(e));
}
function Bn(e) {
  let r = e.L.b,
    n = [],
    t = [];
  while (!0) {
    x(e.L);
    let T = qt(e);
    if (T) {
      n.push(T);
      continue;
    }
    let N = fe(e);
    if (N) {
      t.push(N);
      continue;
    }
    break;
  }
  x(e.L);
  let s = R(e.L),
    i = E(e.L, "cmd");
  if (
    i.type === "EOF" ||
    i.type === "NEWLINE" ||
    i.type === "COMMENT" ||
    i.type === "BACKTICK" ||
    (i.type === "OP" && i.value !== "{" && i.value !== "[" && i.value !== "[[") ||
    (i.type === "WORD" && Z4r.has(i.value) && i.value !== "in")
  ) {
    if (
      (_(e.L, s),
      (n.length > 0 || t.length > 0) &&
        i.type === "WORD" &&
        Z4r.has(i.value) &&
        i.value !== "in" &&
        H(e, ie))
    ) {
      let T = [...n, ...t].sort((N, w) => N.startIndex - w.startIndex);
      return (
        (e.keywordDesync = !0),
        e.ports.noteKeywordAfterPrefixFired(),
        u(e, "ERROR", r, sl(T).endIndex, T)
      );
    }
    if (n.length === 1 && t.length === 0) return n[0];
    if (t.length > 0 && n.length === 0) {
      let T = sl(t);
      return u(e, "redirected_statement", t[0].startIndex, T.endIndex, t);
    }
    if (n.length > 1 && t.length === 0) {
      let T = sl(n);
      return u(e, "variable_assignments", n[0].startIndex, T.endIndex, n);
    }
    if (n.length > 0 || t.length > 0) {
      let T = [...n, ...t],
        N = sl(T);
      return u(e, "command", r, N.endIndex, T);
    }
    return null;
  }
  _(e.L, s);
  let a = R(e.L),
    l = W(e, "cmd");
  if (l && l.type === "word") {
    x(e.L);
    let T = !1;
    if (c(e.L) === "(") {
      let N = R(e.L);
      E(e.L, "cmd"), x(e.L), (T = c(e.L) === ")"), _(e.L, N);
    }
    if (T) {
      let N = E(e.L, "cmd");
      x(e.L);
      let w = E(e.L, "cmd"),
        D = y(e, "(", N),
        U = y(e, ")", w);
      x(e.L), Q(e);
      let G = V(e);
      if (G) {
        let pe = [G];
        if (
          G.type === "redirected_statement" &&
          G.children.length >= 2 &&
          G.children[0].type === "compound_statement"
        )
          pe = G.children;
        let Ke = sl(pe),
          ee = u(e, "function_definition", l.startIndex, Ke.endIndex, [l, D, U, ...pe]),
          te = [...n, ...t].sort((an, cn) => an.startIndex - cn.startIndex);
        if (te.length === 0 || !H(e, me)) return ee;
        return (
          (e.keywordDesync = !0),
          e.ports.noteKeywordAfterPrefixFired(),
          u(e, "ERROR", r, ee.endIndex, [...te, ee])
        );
      }
    }
  }
  _(e.L, a);
  let f = W(e, "cmd");
  if (!f) {
    if (n.length === 1) return n[0];
    return null;
  }
  let d = u(e, "command_name", f.startIndex, f.endIndex, [f]);
  if (
    (n.length + t.length > 0 && Rt(f) && (f.text !== "time" || e.sawIfOrLoop)) ||
    f.text.startsWith("{")
  )
    e.misreading ??= "reserved_word_after_prefix";
  let b = [],
    h = [],
    p = null;
  while (!0) {
    x(e.L);
    let T = fe(e, !0);
    if (T) {
      if (T.type === "heredoc_redirect") p = T;
      else if (T.type === "herestring_redirect") b.push(T);
      else h.push(T);
      continue;
    }
    if (h.length > 0) {
      if (!(e.stopToken === "]" && c(e.L) === "]") && Pt(e))
        e.misreading ??= "words_after_redirect";
      break;
    }
    if (e.stopToken === "]" && c(e.L) === "]") break;
    let N = R(e.L),
      w = E(e.L, "arg");
    if (
      w.type === "EOF" ||
      w.type === "NEWLINE" ||
      w.type === "COMMENT" ||
      (w.type === "OP" &&
        (w.value === "|" ||
          w.value === "|&" ||
          w.value === "&&" ||
          w.value === "||" ||
          w.value === ";" ||
          w.value === ";;" ||
          w.value === ";&" ||
          w.value === ";;&" ||
          w.value === "&" ||
          w.value === ")" ||
          w.value === "}" ||
          w.value === "))"))
    ) {
      _(e.L, N);
      break;
    }
    _(e.L, N);
    let D = W(e, "arg");
    if (!D) {
      if (c(e.L) === "(") {
        if (c(e.L, 1) === "(" && P(e)) e.zshMathDiff = !0;
        let U = E(e.L, "cmd"),
          G = y(e, "(", U),
          pe = B(e, ")"),
          Ke = R(e.L),
          ee = E(e.L, "cmd"),
          te;
        if (ee.type === "OP" && ee.value === ")") te = y(e, ")", ee);
        else _(e.L, Ke), (te = u(e, ")", G.endIndex, G.endIndex, []));
        b.push(u(e, "subshell", G.startIndex, te.endIndex, [G, ...pe, te]));
        continue;
      }
      break;
    }
    if (D.type === "word" && D.text === "=") {
      b.push(u(e, "ERROR", D.startIndex, D.endIndex, [D]));
      continue;
    }
    if (
      (D.type === "word" || D.type === "concatenation") &&
      c(e.L) === "(" &&
      e.L.b === D.endIndex
    ) {
      b.push(u(e, "ERROR", D.startIndex, D.endIndex, [D]));
      continue;
    }
    b.push(D);
  }
  let S = Hn(f, b, h, p);
  if ((Et(f) || S.some(Et)) && H(e, j)) e.misreading ??= "bracket_word";
  let g = f.text === "time" && n.length + t.length === 0 && b[0]?.text === "!" ? b[0] : null;
  if (S.some((T) => T !== g && Rt(T))) e.misreading ??= "reserved_word_after_prefix";
  let v = [...n, ...t, d, ...b],
    I = v.length > 0 ? sl(v).endIndex : d.endIndex,
    k = v[0].startIndex,
    O = u(e, "command", k, I, v);
  if (p) {
    Je(e);
    let T = e.L.heredocs.shift();
    if (T && p.children.length >= 2) {
      let D = u(
          e,
          "heredoc_body",
          T.bodyStart,
          T.bodyEnd,
          T.quoted ? [] : jn(e, T.bodyStart, T.bodyEnd),
        ),
        U = u(e, "heredoc_end", T.endStart, T.endEnd, []);
      p = {
        type: p.type,
        text: z(e, p.startIndex, T.endEnd),
        startIndex: p.startIndex,
        endIndex: T.endEnd,
        children: [...p.children, D, U],
      };
    }
    let N = [...t, p, ...h],
      w = t.length > 0 ? Math.min(O.startIndex, t[0].startIndex) : O.startIndex;
    return u(e, "redirected_statement", w, p.endIndex, [O, ...N]);
  }
  if (h.length > 0) {
    let T = sl(h);
    return u(e, "redirected_statement", O.startIndex, T.endIndex, [O, ...h]);
  }
  return O;
}
function K(e, r, n = !1) {
  let t = [];
  while (!0) {
    x(e.L);
    let i = R(e.L),
      a = fe(e);
    if (!a) break;
    if (a.type === "herestring_redirect" && !n) {
      _(e.L, i);
      break;
    }
    t.push(a);
  }
  if (t.length === 0) return r;
  let s = sl(t);
  return u(e, "redirected_statement", r.startIndex, s.endIndex, [r, ...t]);
}
var Fn = 20000,
  Wn = /#|<<|`|\$'|\\[\s\S]|"(?:\\[\s\S]|[^"\\])*"?|'[^']*'?/g,
  Gt = /^(?:[#`]|<<|\$'$|".*(?:`|\$[([]|\$\{(?!\w*\})))/s,
  _e = /\\[\s\S]|\$'(?:\\[\s\S]|[^'\\])*'?|'[^']*'?|"(?:\\[\s\S]|[^"\\])*"?|\$\{|[}[\];\n]/g;
function Xe(e, r) {
  return e.type === "word" && e.endIndex - e.startIndex === 1 && e.text === r;
}
function zt(e, r = !0) {
  let n = e.type === "concatenation" ? e.children : [e],
    t = 0;
  for (let s of n)
    if (Xe(s, "[")) t++;
    else if (Xe(s, "]")) t = Math.max(0, t - 1);
    else if (t > 0 && !(r ? Un(s) : Ut(s))) return !0;
  return t > 0;
}
function Ut(e) {
  return (
    (e.type === "word" || (e.type === "number" && e.children.length === 0)) &&
    !/[{}"'`$\\]/.test(e.text)
  );
}
var Ht = `[](){}"'\`\\;|&<>#$
`,
  Gn = /^\$\{#?[A-Za-z_][A-Za-z0-9_]*(?:\[[A-Za-z0-9_@*]+\])?\}/,
  zn = /^\$\(\([A-Za-z0-9_+\-*/% ]*\)\)/;
function Ye(e, r) {
  let n = e.slice(r, r + 80),
    t = Gn.exec(n) ?? zn.exec(n);
  return t ? t[0].length : 0;
}
function Un(e) {
  if (Ut(e)) return !0;
  switch (e.type) {
    case "raw_string":
      return !/[[\]\n]/.test(e.text);
    case "string": {
      if (!e.text.startsWith('"')) return !1;
      let r = e.text.slice(1, -1);
      for (let n = r.indexOf("$"); n !== -1; n = r.indexOf("$", n + 1)) {
        let t = Ye(r, n);
        if (t > 0) (r = r.slice(0, n) + r.slice(n + t)), n--;
      }
      return !/[[\]\n\\`]|\$[({['"]/.test(r);
    }
    case "simple_expansion":
      return !0;
    case "expansion": {
      if (Ye(e.text, 0) === e.text.length) return !0;
      let r = e.text.slice(2, -1);
      return (
        e.text.startsWith("${") &&
        e.text.endsWith("}") &&
        /^[A-Za-z0-9_!@*?-]/.test(r) &&
        !/[ \t]/.test(r) &&
        !Tt(r)
      );
    }
    case "arithmetic_expansion":
      return e.text.startsWith("$((") && e.text.endsWith("))") && !Tt(e.text.slice(3, -2));
    default:
      return !1;
  }
}
function Tt(e) {
  for (let r of e) if (Ht.includes(r)) return !0;
  return !1;
}
function Et(e) {
  return (
    e.type === "concatenation" &&
    e.children[0].type === "word" &&
    Kn(e.children[0].text) &&
    e.children.some((r) => Xe(r, "[")) &&
    zt(e, !1)
  );
}
var St = /^[A-Za-z_\u0080-\uffff][A-Za-z0-9_\u0080-\uffff]*(?:\[.*\])?\+?=/s,
  Kt = new Set([...Z4r, "{", "}", "!", "[[", "]]", "time", "coproc"]);
function Rt(e) {
  return Kt.has(e.text) || e.text.startsWith("{");
}
function Hn(e, r, n, t) {
  if (e.text !== "time" && e.text !== "coproc" && !St.test(e.text)) return [];
  let s = [],
    i = [...r, ...n, ...(t ? [t] : [])];
  for (let d of i.sort((L, b) => L.startIndex - b.startIndex)) {
    if (!d.type.endsWith("_redirect")) {
      s.push(d);
      continue;
    }
    let L = d.children.findIndex((b) => /^[<>&|]+-?$/.test(b.type));
    if (L !== -1) {
      let b = /^[<>]&-$/.test(d.children[L].type);
      s.push(...d.children.slice(b ? L + 1 : L + 2));
    }
  }
  let a = e.text === "coproc" ? 2 : 1,
    l = e.text === "time" ? 2 : 0,
    f = [];
  for (let d of s) {
    if (a === 0) break;
    if ((f.push(d), l === 2 && d.text === "-p")) {
      l = 1;
      continue;
    } else if (l > 0 && d.text === "--") {
      l = 0;
      continue;
    } else if (Kt.has(d.text)) a = 1 / 0;
    else if (St.test(d.text) || !/^(?:word|number|concatenation|string|raw_string)$/.test(d.type));
    else a--;
    l = 0;
  }
  return f;
}
function Kn(e) {
  let r = e[0] ?? "";
  if (!C(r) && r < "\x80") return !1;
  for (let n = 1; n < e.length; n++) {
    let t = e.charAt(n);
    if (!F(t) && t < "\x80") return !1;
  }
  return !0;
}
function qn(e, r, n) {
  let t = "",
    s = 0,
    i = r;
  while (i < n) {
    let a = e[i];
    if (s === 0 && a === "$" && (t === "" || t === '"')) s = Ye(e, i);
    if (s > 0) s--;
    else if (t !== "") {
      if (e.startsWith(t, i)) (i += t.length - 1), (t = "");
      else if (
        t === "'"
          ? `[]
`.includes(a)
          : t === '"'
            ? `[]
\\\``.includes(a) ||
              (a === "$" && `({['"`.includes(e[i + 1] ?? " "))
            : Ht.includes(a) || (t === "}" && (a === " " || a === "\t"))
      )
        return !0;
    } else if (a === "[") return !0;
    else if (a === '"' || a === "'") t = a;
    else if (a === "$" && e.startsWith("((", i + 1)) (t = "))"), (i += 2);
    else if (a === "$" && e[i + 1] === "{") {
      if (!/[A-Za-z0-9_!@*?-]/.test(e[i + 2] ?? " ")) return !0;
      (t = "}"), (i += 1);
    } else if (a === "$" && `('"`.includes(e[i + 1] ?? " ")) return !0;
    else if (" \t\n;&|<>(){}`\\".includes(a)) return !0;
    i++;
  }
  return t !== "";
}
function qt(e) {
  let r = R(e.L);
  x(e.L);
  let n = e.L.b;
  if (!C(c(e.L))) return (_(e.L, r), null);
  while (F(c(e.L))) o(e.L);
  let t = e.L.b,
    s = t,
    i = e.L.i + 1;
  if (c(e.L) === "[") {
    Ve(e), o(e.L);
    let I = 1;
    while (e.L.i < e.L.len && I > 0) {
      let k = c(e.L);
      if (k === "[") I++;
      else if (k === "]") I--;
      o(e.L);
    }
    s = e.L.b;
  }
  let a = s > t && qn(e.src, i, e.L.i - 1),
    l = c(e.L),
    f = c(e.L, 1),
    d;
  if (l === "=" && f !== "=") d = "=";
  else if (l === "+" && f === "=") d = "+=";
  else return (_(e.L, r), null);
  let L = u(e, "variable_name", n, t, []),
    b = L;
  if (s > t) {
    ke(e, t);
    let I = u(e, "[", t, t + 1, []),
      k = Qn(e, t + 1, s - 1),
      O = u(e, "]", s - 1, s, []);
    if (((b = u(e, "subscript", n, s, [L, I, k, O])), a && H(e, j)))
      e.misreading ??= "bracket_word";
  }
  let h = e.L.b;
  if ((o(e.L), d === "+=")) o(e.L);
  let p = e.L.b,
    S = u(e, d, h, p, []),
    m = null;
  if (c(e.L) === "(") {
    let I = E(e.L, "cmd"),
      k = y(e, "(", I),
      O = [k];
    while (!0) {
      if ((x(e.L), c(e.L) === ")")) break;
      let U = c(e.L) === "[";
      if (U) Ve(e);
      let G = W(e, "arg", U);
      if (!G) break;
      O.push(G);
    }
    let T = E(e.L, "cmd"),
      N = T.value === ")" ? y(e, ")", T) : u(e, ")", k.endIndex, k.endIndex, []),
      w = c(e.L),
      D =
        T.value === ")" &&
        !(
          w === "" ||
          ` 	
;&|)`.includes(w)
        ) &&
        !(w === "`" && e.inBacktick > 0);
    if ((T.value !== ")" || D || O.some((U) => U.text.startsWith("#") || zt(U))) && H(e, j))
      e.misreading ??= "bracket_word";
    O.push(N), (m = u(e, "array", k.startIndex, N.endIndex, O));
  } else {
    let I = c(e.L);
    if (
      I &&
      I !== " " &&
      I !== "\t" &&
      I !==
        `
` &&
      I !== ";" &&
      I !== "&" &&
      I !== "|" &&
      I !== ")" &&
      I !== "}"
    )
      m = W(e, "arg");
  }
  let g = m ? [b, S, m] : [b, S],
    v = m ? m.endIndex : p;
  return u(e, "variable_assignment", n, v, g);
}
function Ve(e, r = 0, n = !0) {
  if (!Yt(e)) return;
  if (e.subscriptRead > Fn) {
    Ee(e, e.L.b, e.srcBytes, n);
    return;
  }
  let t = r,
    s = 0,
    i = e.L.len,
    a = !1;
  _e.lastIndex = e.L.i;
  for (let l = _e.exec(e.src); l; l = _e.exec(e.src)) {
    if (Gt.test(l[0])) {
      a = n && J(st(e), e.L.b, e.srcBytes);
      break;
    }
    if (((a ||= n && /^'.*(?:`|\$\()/s.test(l[0])), l[0] === "${")) s++;
    else if (l[0] === "}") s = Math.max(s - 1, 0);
    else if (s > 0) continue;
    else if (l[0] === "[") t++;
    else if (/^['"]/.test(l[0]) && l[0].includes("[")) t = 1 / 0;
    else if (
      l[0] === ";" ||
      l[0] ===
        `
` ||
      (l[0] === "]" && --t === 0 && e.src[_e.lastIndex] !== "[")
    ) {
      i = _e.lastIndex;
      break;
    }
  }
  (e.subscriptRead += i - e.L.i), Ee(e, e.L.b, be(e.L, i), a);
}
function Zn(e) {
  x(e.L);
  let r = c(e.L);
  if ((r === "@" || r === "*") && c(e.L, 1) === "]") {
    let n = e.L.b;
    return (o(e.L), u(e, "word", n, e.L.b, []));
  }
  if (r === "(" && c(e.L, 1) === "(") {
    let n = e.L.b;
    o(e.L), o(e.L);
    let t = u(e, "((", n, e.L.b, []),
      s = Se(e, "))", "var");
    x(e.L);
    let i;
    if (c(e.L) === ")" && c(e.L, 1) === ")") {
      let l = e.L.b;
      o(e.L), o(e.L), (i = u(e, "))", l, e.L.b, []));
    } else i = u(e, "))", e.L.b, e.L.b, []);
    let a = s ? [t, s, i] : [t, i];
    return u(e, "compound_statement", t.startIndex, i.endIndex, a);
  }
  return Se(e, "]", "word");
}
function Qn(e, r, n) {
  let t = z(e, r, n);
  if (/^\d+$/.test(t)) return u(e, "number", r, n, []);
  if (/^\$([a-zA-Z_]\w*)$/.exec(t)) {
    let i = u(e, "$", r, r + 1, []),
      a = u(e, "variable_name", r + 1, n, []);
    return u(e, "simple_expansion", r, n, [i, a]);
  }
  if (t.length === 2 && t[0] === "$" && Le.has(t.charAt(1))) {
    let i = u(e, "$", r, r + 1, []),
      a = u(e, "special_variable_name", r + 1, n, []);
    return u(e, "simple_expansion", r, n, [i, a]);
  }
  return u(e, "word", r, n, []);
}
function kt(e) {
  let r = c(e.L);
  if (
    r === "" ||
    r ===
      `
`
  )
    return !1;
  if (r === "|" || r === "&" || r === ";" || r === "(" || r === ")") return !1;
  if (r === "<" || r === ">") return c(e.L, 1) === "(";
  if (A(r) && Zt(e).isDescriptor) return !1;
  if (r === "}") return !1;
  if (e.stopToken === "]" && r === "]") return !1;
  return !0;
}
function Zt(e) {
  let r = e.L.i;
  while (r < e.L.len && A(e.L.src[r])) r++;
  let n = r < e.L.len ? e.L.src[r] : "",
    t = n === ">" || n === "<";
  if (t ? r - e.L.i > 1 && e.L.src[r + 1] !== "(" : r - e.L.i === 1 && e.L.src.startsWith("&>", r))
    e.misreading ??= "digits_before_redirect";
  return { end: r, isDescriptor: t };
}
function fe(e, r = !1) {
  let n = R(e.L);
  x(e.L);
  let t = null;
  if (A(c(e.L))) {
    let a = e.L.b,
      { end: l, isDescriptor: f } = Zt(e);
    if (f) {
      while (e.L.i < l) o(e.L);
      t = u(e, "file_descriptor", a, e.L.b, []);
    }
  }
  if (t === null && c(e.L) === "{") {
    let a = e.L.i + 1;
    if (a < e.L.len && /[A-Za-z_]/.test(e.L.src[a])) {
      while (a < e.L.len && /[A-Za-z0-9_]/.test(e.L.src[a])) a++;
      if (e.L.src[a] === "[") {
        let l = 0,
          f = !1,
          d = !1;
        while (a < e.L.len) {
          let L = e.L.src[a];
          if (f) {
            if (L === "'") f = !1;
          } else if (d) {
            if (L === "\\" && a + 1 < e.L.len) a++;
            else if (L === '"') d = !1;
          } else if (L === "\\" && a + 1 < e.L.len) a++;
          else if (L === "'") f = !0;
          else if (L === '"') d = !0;
          else if (L === "[") l++;
          else if (L === "]") {
            if ((l--, l === 0)) {
              a++;
              break;
            }
          } else if (
            L === "\\" &&
            e.L.src[a + 1] ===
              `
`
          ) {
            a += 2;
            continue;
          } else if (
            L ===
            `
`
          )
            break;
          a++;
        }
      }
      if (e.L.src[a] === "}") {
        let l = a + 1 < e.L.len ? e.L.src[a + 1] : "";
        if (l === ">" || l === "<") {
          let f = e.L.b;
          while (e.L.i <= a) o(e.L);
          t = u(e, "variable_name", f, e.L.b, []);
        }
      }
    }
  }
  let s = E(e.L, "arg");
  if (s.type !== "OP") return (_(e.L, n), null);
  let i = s.value;
  if (i === "<<<") {
    let a = y(e, "<<<", s);
    x(e.L);
    let l = W(e, "arg"),
      f = l ? l.endIndex : a.endIndex,
      d = l ? [a, l] : [a];
    return u(e, "herestring_redirect", t ? t.startIndex : a.startIndex, f, t ? [t, ...d] : d);
  }
  if (i === "<<" || i === "<<-") {
    let a = y(e, i, s);
    An(e.L);
    let l = e.L.b,
      f = !1,
      d = "",
      L = c(e.L);
    if (L === "'" || L === '"') {
      (f = !0), o(e.L);
      while (e.L.i < e.L.len && c(e.L) !== L) (d += c(e.L)), o(e.L);
      if (e.L.i < e.L.len) o(e.L);
    } else if (L === "\\") {
      if (
        ((f = !0),
        o(e.L),
        e.L.i < e.L.len &&
          c(e.L) !==
            `
`)
      )
        (d += c(e.L)), o(e.L);
      while (e.L.i < e.L.len && F(c(e.L))) (d += c(e.L)), o(e.L);
    } else while (e.L.i < e.L.len && On(c(e.L))) (d += c(e.L)), o(e.L);
    let b = e.L.b;
    if (L === '"' && /[`$\\\n]/.test(d))
      throw ((e.aborted = !0), Error("heredoc delimiter contains substitution/escape chars"));
    if (e.L.i < e.L.len) {
      let m = c(e.L);
      if (
        m !== " " &&
        m !== "\t" &&
        m !==
          `
` &&
        m !== "<" &&
        m !== ">" &&
        m !== "|" &&
        m !== "&" &&
        m !== ";" &&
        m !== "(" &&
        m !== ")"
      )
        throw ((e.aborted = !0), Error("heredoc delimiter word continues past scanned segment"));
    }
    if (/[\uD800-\uDFFF]/.test(d))
      throw ((e.aborted = !0), Error("heredoc delimiter contains astral/surrogate code unit"));
    let h = u(e, "heredoc_start", l, b, []);
    e.L.heredocs.push({
      delim: d,
      stripTabs: i === "<<-",
      quoted: f,
      bodyStart: 0,
      bodyEnd: 0,
      endStart: 0,
      endEnd: 0,
    });
    let p = t ? [t, a, h] : [a, h],
      S = t ? t.startIndex : a.startIndex;
    while (!0) {
      x(e.L);
      let m = c(e.L);
      if (
        m ===
          `
` ||
        m === "" ||
        e.L.i >= e.L.len
      )
        break;
      if (m === ">" || m === "<" || A(m)) {
        let I = R(e.L),
          k = fe(e);
        if (k && k.type === "file_redirect") {
          p.push(k);
          continue;
        }
        _(e.L, I);
      }
      if (m === "|" && c(e.L, 1) !== "|") {
        let I = e.L.b;
        o(e.L), x(e.L);
        let k = [];
        while (!0) {
          let O = V(e);
          if (!O) break;
          if ((k.push(O), x(e.L), c(e.L) === "|" && c(e.L, 1) !== "|")) {
            let T = e.L.b;
            o(e.L), k.push(u(e, "|", T, e.L.b, [])), x(e.L);
            continue;
          }
          break;
        }
        if (k.length > 0) {
          let O = sl(k);
          p.push(u(e, "pipeline", k[0].startIndex, O.endIndex, k));
        } else p.push(u(e, "ERROR", I, e.L.b, []));
        continue;
      }
      if ((m === "&" && c(e.L, 1) === "&") || (m === "|" && c(e.L, 1) === "|")) {
        let I = e.L.b;
        o(e.L), o(e.L), x(e.L);
        let k = V(e);
        if (k) p.push(k);
        else p.push(u(e, "ERROR", I, e.L.b, []));
        continue;
      }
      if (m === "&" || m === ";" || m === "(" || m === ")") {
        let I = e.L.b;
        while (
          e.L.i < e.L.len &&
          c(e.L) !==
            `
`
        )
          o(e.L);
        p.push(u(e, "ERROR", I, e.L.b, []));
        break;
      }
      let g = W(e, "arg");
      if (g) {
        p.push(g);
        continue;
      }
      let v = e.L.b;
      while (
        e.L.i < e.L.len &&
        c(e.L) !==
          `
`
      )
        o(e.L);
      if (e.L.b > v) p.push(u(e, "ERROR", v, e.L.b, []));
      break;
    }
    return u(e, "heredoc_redirect", S, e.L.b, p);
  }
  if (i === "<&-" || i === ">&-") {
    let a = y(e, i, s),
      l = [];
    if (t) l.push(t);
    l.push(a), x(e.L);
    let f = R(e.L),
      d = kt(e) ? W(e, "arg") : null;
    if (d) l.push(d);
    else _(e.L, f);
    let L = t ? t.startIndex : a.startIndex,
      b = d ? d.endIndex : a.endIndex;
    return u(e, "file_redirect", L, b, l);
  }
  if (
    i === ">" ||
    i === ">>" ||
    i === ">&" ||
    i === ">|" ||
    i === "&>" ||
    i === "&>>" ||
    i === "<" ||
    i === "<&"
  ) {
    let a = y(e, i, s),
      l = [];
    if (t) l.push(t);
    l.push(a);
    let f = a.endIndex,
      d = 0;
    while (!0) {
      if ((x(e.L), !kt(e))) break;
      if (!r && d >= 1) break;
      let b = c(e.L),
        h = c(e.L, 1),
        p = null;
      if ((b === "<" || b === ">") && h === "(") p = We(e);
      else p = W(e, "arg");
      if (!p) break;
      l.push(p), (f = p.endIndex), d++;
    }
    let L = t ? t.startIndex : a.startIndex;
    return u(e, "file_redirect", L, f, l);
  }
  return (_(e.L, n), null);
}
function We(e) {
  let r = c(e.L);
  if ((r !== "<" && r !== ">") || c(e.L, 1) !== "(") return null;
  let n = e.L.b;
  o(e.L), o(e.L);
  let t = u(e, r + "(", n, e.L.b, []),
    s = B(e, ")");
  x(e.L);
  let i;
  if (c(e.L) === ")") {
    let a = e.L.b;
    o(e.L), (i = u(e, ")", a, e.L.b, []));
  } else i = u(e, ")", e.L.b, e.L.b, []);
  return u(e, "process_substitution", n, i.endIndex, [t, ...s, i]);
}
function Je(e) {
  while (
    e.L.i < e.L.len &&
    e.L.src[e.L.i] !==
      `
`
  )
    o(e.L);
  if (e.L.i < e.L.len) o(e.L);
  for (let r = 0; r < e.L.heredocs.length; r++) {
    let n = e.L.heredocs[r],
      t = e.L.b,
      s = n.delim.length;
    if (n.stripTabs && n.delim.startsWith("\t"))
      throw ((e.aborted = !0), Error("ambiguous heredoc terminator (<<- tab-prefixed delim)"));
    while (e.L.i < e.L.len) {
      let i = e.L.i,
        a = e.L.b,
        l = i;
      if (n.stripTabs) while (l < e.L.len && e.L.src[l] === "\t") l++;
      if (e.L.src.startsWith(n.delim, l)) {
        let f = l + s,
          d = f < e.L.len ? e.L.src[f] : "";
        if (
          d === "" ||
          d ===
            `
` ||
          d === "\r"
        ) {
          while (e.L.i < l) o(e.L);
          let b = e.L.b;
          for (let h = 0; h < s; h++) o(e.L);
          if (
            ((e.L.heredocs[r] = { ...n, bodyStart: t, bodyEnd: a, endStart: b, endEnd: e.L.b }),
            e.L.i < e.L.len &&
              e.L.src[e.L.i] ===
                `
`)
          )
            o(e.L);
          return;
        }
        let L = f;
        while (L < e.L.len) {
          let b = e.L.src[L];
          if (
            b ===
            `
`
          )
            break;
          if (b === ")" || b === "`" || b === "}")
            throw ((e.aborted = !0), Error("ambiguous heredoc terminator (shell_eof_token)"));
          L++;
        }
      }
      while (
        e.L.i < e.L.len &&
        e.L.src[e.L.i] !==
          `
`
      )
        o(e.L);
      if (e.L.i < e.L.len) o(e.L);
    }
    e.L.heredocs[r] = { ...n, bodyStart: t, bodyEnd: e.L.b, endStart: e.L.b, endEnd: e.L.b };
  }
}
function jn(e, r, n) {
  let t = R(e.L);
  Xn(e, r);
  let s = [],
    i = e.L.b,
    a = !1;
  while (e.L.b < n) {
    let l = c(e.L);
    if (l === "\\") {
      let f = c(e.L, 1);
      if (f === "$" || f === "`" || f === "\\") {
        o(e.L), o(e.L);
        continue;
      }
      o(e.L);
      continue;
    }
    if (l === "$" || l === "`") {
      if (l === "$" && c(e.L, 1) === "'") {
        o(e.L);
        continue;
      }
      let f = e.L.b;
      e.inDquote++;
      let d = q(e);
      if (
        (e.inDquote--,
        d &&
          (d.type === "simple_expansion" ||
            d.type === "expansion" ||
            d.type === "command_substitution" ||
            d.type === "arithmetic_expansion" ||
            d.type === "ERROR"))
      ) {
        if (a && f > i) s.push(u(e, "heredoc_content", i, f, []));
        s.push(d), (i = e.L.b), (a = !0);
      }
      continue;
    }
    o(e.L);
  }
  if (a) s.push(u(e, "heredoc_content", i, n, []));
  return (_(e.L, t), s);
}
function Xn(e, r) {
  if (!e.L.byteTable) be(e.L, 0);
  let n = e.L.byteTable,
    t = 0,
    s = e.src.length;
  while (t < s) {
    let i = (t + s) >>> 1;
    if (n[i] < r) t = i + 1;
    else s = i;
  }
  (e.L.i = t), (e.L.b = r), Ft(e.L);
}
function Qt(e) {
  return Yt(e)
    ? {
        brackets: 0,
        subscriptDepth: 0,
        holdsDollar: !1,
        partsSeen: 0,
        afterExpansion: !1,
        subscriptRunsQuotes: !1,
      }
    : null;
}
function ye(e, r, n) {
  if (!n) return;
  let t = r.at(-1);
  if (n.brackets > 0 && t && (n.subscriptDepth > 0 || t.type !== "raw_string"))
    Ee(
      e,
      t.startIndex,
      t.endIndex,
      n.subscriptRunsQuotes &&
        (t.type === "raw_string" || (t.type !== "word" && J(st(e), t.startIndex, t.endIndex))),
    );
  for (; n.partsSeen < r.length; n.partsSeen++) {
    let { text: s, type: i } = r[n.partsSeen],
      a = r[n.partsSeen - 1];
    if (
      ((n.holdsDollar ||= !i.endsWith("_substitution") && s.includes("$")),
      (n.afterExpansion =
        i.endsWith("expansion") ||
        i === "ansi_c_string" ||
        i === "number" ||
        s === "]" ||
        (i === "word" &&
          (/\$[#^=~+]*\w+$/.test(s) ||
            (/^\$#?$/.test(a?.text ?? "") && /^[\^=~+]*\w+$/.test(s)) ||
            (s === "}" && a?.type === "word" && /\$\{\w*$/.test(a.text))))),
      n.subscriptDepth > 0 && /^['"`<>]/.test(s) && s.includes("["))
    )
      n.brackets = 1 / 0;
  }
}
function Pe(e, r) {
  if (!e) return;
  if (r === "[") {
    if (e.subscriptDepth === 0 && e.holdsDollar) e.subscriptDepth = e.brackets + 1;
    (e.subscriptRunsQuotes ||= e.afterExpansion), e.brackets++;
  } else if (r === "]") {
    if (
      ((e.afterExpansion = !0),
      (e.brackets = Math.max(e.brackets - 1, 0)),
      e.brackets < e.subscriptDepth)
    )
      (e.subscriptDepth = 0), (e.subscriptRunsQuotes = !1);
  }
}
function W(e, r, n = !1) {
  x(e.L);
  let t = [],
    s = Qt(e),
    i = !1;
  while (e.L.i < e.L.len) {
    ye(e, t, s);
    let f = c(e.L);
    if (
      f === " " ||
      f === "\t" ||
      f ===
        `
` ||
      f === "\r" ||
      f === "" ||
      f === "|" ||
      f === "&" ||
      f === ";" ||
      f === "(" ||
      f === ")"
    )
      break;
    if (i && Xt(e)) e.misreading ??= "brace_text_read_again";
    if (f === "<" || f === ">") {
      if (c(e.L, 1) === "(") {
        let L = We(e);
        if (L) t.push(L);
        continue;
      }
      break;
    }
    if (f === '"') {
      t.push(Z(e));
      continue;
    }
    if (f === "'") {
      let L = E(e.L, "arg");
      t.push(y(e, "raw_string", L));
      continue;
    }
    if (f === "$") {
      if (et(e, Jn)) e.misreading ??= "brace_text_read_again";
      let L = c(e.L, 1);
      if (L === "'") {
        let h = E(e.L, "arg");
        t.push(y(e, "ansi_c_string", h));
        continue;
      }
      if (L === '"') {
        let h = { type: "DOLLAR", value: "$", start: e.L.b, end: e.L.b + 1 };
        o(e.L), t.push(y(e, "$", h)), t.push(Z(e));
        continue;
      }
      if (L === "`") {
        let h = { type: "DOLLAR", value: "$", start: e.L.b, end: e.L.b + 1 };
        o(e.L), t.push(y(e, "$", h));
        continue;
      }
      let b = q(e);
      if (b) t.push(b);
      continue;
    }
    if (f === "`") {
      if (e.inBacktick > 0) break;
      let L = ze(e);
      t.push(L);
      continue;
    }
    if (f === "{") {
      let L = nr(e);
      if (L) {
        t.push(L);
        continue;
      }
      let b = c(e.L, 1);
      if (
        b === ";" ||
        b === "|" ||
        b === "&" ||
        b ===
          `
` ||
        b === "" ||
        b === ")" ||
        b === " " ||
        b === "\t"
      ) {
        let p = e.L.b;
        o(e.L), t.push(u(e, "word", p, e.L.b, []));
        continue;
      }
      let h = rr(e);
      if (h) {
        i ||= er(e, h);
        for (let p of h) Pe(s, p.text), t.push(p), ye(e, t, s);
        continue;
      }
    }
    if (f === "}") {
      let L = e.L.b;
      o(e.L), t.push(u(e, "word", L, e.L.b, []));
      continue;
    }
    if (f === "[" || f === "]") {
      if (t.length > 0 || n) Pe(s, f);
      let L = e.L.b;
      o(e.L), t.push(u(e, "word", L, e.L.b, []));
      continue;
    }
    let d = Yn(e);
    if (!d) break;
    if (
      d.type === "word" &&
      /^-?(0x)?[0-9]+#$/.test(d.text) &&
      c(e.L) === "$" &&
      (c(e.L, 1) === "{" || c(e.L, 1) === "(")
    ) {
      let L = q(e);
      if (L) {
        t.push(u(e, "number", d.startIndex, L.endIndex, [L]));
        continue;
      }
    }
    t.push(d);
  }
  if ((ye(e, t, s), s && s.subscriptDepth > 0)) Ve(e, s.brackets, s.subscriptRunsQuotes);
  if (t.some(tr) && t.some((f) => /(?<!\$)\{/.test(f.text)))
    e.misreading ??= "brace_text_read_again";
  if (t.length === 0) return null;
  if (t.length === 1) return t[0];
  let a = t[0],
    l = sl(t);
  return u(e, "concatenation", a.startIndex, l.endIndex, t);
}
function Yn(e) {
  let r = e.L.b,
    n = e.L.i;
  while (e.L.i < e.L.len) {
    let i = c(e.L);
    if (i === "\\") {
      if (e.L.i + 1 >= e.L.len) break;
      if (
        e.L.src[e.L.i + 1] ===
        `
`
      )
        break;
      o(e.L), o(e.L);
      continue;
    }
    if (
      i === " " ||
      i === "\t" ||
      i ===
        `
` ||
      i === "\r" ||
      i === "" ||
      i === "|" ||
      i === "&" ||
      i === ";" ||
      i === "(" ||
      i === ")" ||
      i === "<" ||
      i === ">" ||
      i === '"' ||
      i === "'" ||
      i === "$" ||
      i === "`" ||
      i === "{" ||
      i === "}" ||
      i === "[" ||
      i === "]"
    )
      break;
    o(e.L);
  }
  if (e.L.b === r) return null;
  let t = e.src.slice(n, e.L.i),
    s = /^-?\d+$/.test(t) ? "number" : "word";
  return u(e, s, r, e.L.b, []);
}
var jt = /(?:^|\{)(?:[A-Z]\.\.[a-z]|[a-z]\.\.[A-Z])(?:\.\.[-+]?\d+)?$/,
  Vn = /\$\$?(?:\[[^,}]*)?[,}]/y,
  Jn = /\$\[[^{]*\{/y,
  Pn = /\$\{\w+(?:(?::?[-=+?]|%%?|##?)[\w./*-]*)?\}/y;
function et(e, r) {
  return ((r.lastIndex = e.L.i), r.test(e.src));
}
function er(e, r) {
  return (
    sl(r).text !== "}" ||
    r.slice(1).some((n) => n.text.includes("{")) ||
    (!r.some((n) => n.text.replace(/\\[^]/g, "").includes(",")) && e.src.includes("}", e.L.i))
  );
}
function tr(e) {
  return (
    e.type === "string" &&
    e.children.some((r) => /^(?:`|\$\{)/.test(r.text) && r.text.includes('"'))
  );
}
function Xt(e) {
  let r = c(e.L);
  if (r === "`" || r === "'" || r === '"') return !0;
  let n = c(e.L, 1);
  return et(e, Vn) || (r === "$" && (n === "(" || n === "'" || (n === "{" && !et(e, Pn))));
}
function nr(e) {
  let r = R(e.L);
  if (c(e.L) !== "{") return null;
  let n = e.L.b;
  o(e.L);
  let t = e.L.b,
    s = e.L.b;
  while (A(c(e.L)) || C(c(e.L))) o(e.L);
  let i = e.L.b;
  if (i === s || c(e.L) !== "." || c(e.L, 1) !== ".") return (_(e.L, r), null);
  let a = e.L.b;
  o(e.L), o(e.L);
  let l = e.L.b,
    f = e.L.b;
  while (A(c(e.L)) || C(c(e.L))) o(e.L);
  let d = e.L.b;
  if (d === f || c(e.L) !== "}") return (_(e.L, r), null);
  let L = e.L.b;
  o(e.L);
  let b = e.L.b,
    h = z(e, s, i),
    p = z(e, f, d),
    S = /^\d+$/.test(h),
    m = /^\d+$/.test(p);
  if (S !== m) return (_(e.L, r), null);
  if (!S && (h.length !== 1 || p.length !== 1)) return (_(e.L, r), null);
  if (jt.test(`${h}..${p}`)) e.misreading ??= "brace_text_read_again";
  let g = S ? "number" : "word",
    v = m ? "number" : "word";
  return u(e, "brace_expression", n, b, [
    u(e, "{", n, t, []),
    u(e, g, s, i, []),
    u(e, "..", a, l, []),
    u(e, v, f, d, []),
    u(e, "}", L, b, []),
  ]);
}
function rr(e) {
  if (c(e.L) !== "{") return null;
  let r = e.L.b;
  o(e.L);
  let n = e.L.b,
    t = [u(e, "word", r, n, [])];
  while (e.L.i < e.L.len) {
    let s = c(e.L);
    if (
      s === "}" ||
      s ===
        `
` ||
      s === ";" ||
      s === "|" ||
      s === "&" ||
      s === " " ||
      s === "\t" ||
      s === "<" ||
      s === ">" ||
      s === "(" ||
      s === ")"
    )
      break;
    if (s === "[" || s === "]") {
      let l = e.L.b;
      o(e.L), t.push(u(e, "word", l, e.L.b, []));
      continue;
    }
    let i = e.L.b;
    while (e.L.i < e.L.len) {
      let l = c(e.L);
      if (l === "\\" && e.L.i + 1 < e.L.len) {
        o(e.L), o(e.L);
        continue;
      }
      if (
        l === "}" ||
        l ===
          `
` ||
        l === ";" ||
        l === "|" ||
        l === "&" ||
        l === " " ||
        l === "\t" ||
        l === "<" ||
        l === ">" ||
        l === "(" ||
        l === ")" ||
        l === "[" ||
        l === "]"
      )
        break;
      if (Xt(e)) e.misreading ??= "brace_text_read_again";
      o(e.L);
    }
    let a = e.L.b;
    if (a > i) {
      let l = z(e, i, a);
      if (c(e.L) === "}" && jt.test(l)) e.misreading ??= "brace_text_read_again";
      let f = /^-?\d+$/.test(l) ? "number" : "word";
      t.push(u(e, f, i, a, []));
    } else break;
  }
  if (c(e.L) === "}") {
    let s = e.L.b;
    o(e.L), t.push(u(e, "word", s, e.L.b, []));
  }
  return (ke(e, r), t);
}
function ke(e, r) {
  de(e, r, e.L.b);
  let n = we(e, r, e.srcBytes);
  if (n && !e.plainQuotedCode) {
    let t = [],
      s = !0;
    for (let i of e.src.matchAll(Wn)) {
      if (Gt.test(i[0])) {
        s = !1;
        break;
      }
      let a = i[0].startsWith("'") ? i[0].search(/`|\$\(/) : -1;
      if (a >= 0) t.push(be(e.L, i.index + a));
    }
    e.plainQuotedCode = s ? t : e.quotedCode;
  }
  if (
    (Ge(e, r, e.srcBytes) || (n && J(e.plainQuotedCode, r, e.srcBytes))) &&
    /\$\{(?!\w*\})/.test(z(e, r, e.L.b))
  )
    de(e, r, e.srcBytes);
}
function Z(e) {
  let r = e.L.b;
  o(e.L), e.inDquote++;
  let n = e.L.b,
    s = [u(e, '"', r, n, [])],
    i = e.L.b,
    a = e.L.i;
  while (e.L.i < e.L.len) {
    let f = c(e.L);
    if (f === '"') break;
    if (f === "\\" && e.L.i + 1 < e.L.len) {
      o(e.L), o(e.L);
      continue;
    }
    if (
      f ===
      `
`
    ) {
      ge(e, s, i, a), o(e.L), (i = e.L.b), (a = e.L.i);
      continue;
    }
    if (f === "$") {
      let d = c(e.L, 1);
      if (
        d === "(" ||
        d === "{" ||
        (d === "[" && P(e)) ||
        C(d) ||
        Le.has(d) ||
        A(d) ||
        d >= "\x80" ||
        (Ce.has(d) && $t(e, e.L.i + 1) !== -1)
      ) {
        ge(e, s, i, a);
        let L = q(e);
        if (L) s.push(L);
        (i = e.L.b), (a = e.L.i);
        continue;
      }
      if (d !== '"' && d !== "") {
        ge(e, s, i, a);
        let L = e.L.b;
        o(e.L), s.push(u(e, "$", L, e.L.b, [])), (i = e.L.b), (a = e.L.i);
        continue;
      }
    }
    if (f === "`") {
      ge(e, s, i, a);
      let d = ze(e);
      s.push(d), (i = e.L.b), (a = e.L.i);
      continue;
    }
    o(e.L);
  }
  ge(e, s, i, a);
  let l;
  if (c(e.L) === '"') {
    let f = e.L.b;
    o(e.L), (l = u(e, '"', f, e.L.b, []));
  } else l = u(e, '"', e.L.b, e.L.b, []);
  return (s.push(l), e.inDquote--, u(e, "string", r, l.endIndex, s));
}
function ge(e, r, n, t) {
  if (e.L.b > n) {
    let s = e.src.slice(t, e.L.i);
    if (!/^[ \t]+$/.test(s)) r.push(u(e, "string_content", n, e.L.b, []));
  }
}
function q(e) {
  let r = e.L.i,
    n = c(e.L, 1),
    t = e.L.b;
  if (n === "(" && c(e.L, 2) === "(") {
    o(e.L), o(e.L), o(e.L);
    let f = u(e, "$((", t, e.L.b, []),
      d = R(e.L),
      L = e.L.i,
      b = Re(e, "))", "var");
    x(e.L);
    let h = Be(e, L, ")", !0),
      p,
      S = !1;
    if (c(e.L) !== ")" || c(e.L, 1) !== ")") At(e, d, "))"), (S = !0), Dt(e, h);
    if ((Qe(e.L, r, e.L.i + 2), c(e.L) === ")" && c(e.L, 1) === ")")) {
      let m = e.L.b;
      o(e.L), o(e.L), (p = u(e, "))", m, e.L.b, []));
    } else p = u(e, "))", e.L.b, e.L.b, []);
    return u(e, S ? "ERROR" : "arithmetic_expansion", t, p.endIndex, [f, ...b, p]);
  }
  if (n === "[") {
    o(e.L), o(e.L);
    let f = u(e, "$[", t, e.L.b, []),
      d = R(e.L),
      L = e.L.i,
      b = Re(e, "]", "var");
    x(e.L);
    let h = Be(e, L, "]", !1),
      p,
      S = !1;
    if (c(e.L) !== "]") At(e, d, "]"), (S = !0), Dt(e, h);
    if ((Qe(e.L, r, e.L.i + 1), c(e.L) === "]")) {
      let m = e.L.b;
      o(e.L), (p = u(e, "]", m, e.L.b, []));
    } else p = u(e, "]", e.L.b, e.L.b, []);
    return u(e, S ? "ERROR" : "arithmetic_expansion", t, p.endIndex, [f, ...b, p]);
  }
  if (n === "(") {
    o(e.L), o(e.L);
    let f = u(e, "$(", t, e.L.b, []),
      { inDquote: d, inForHead: L } = e;
    (e.inDquote = 0), (e.inForHead = !1);
    let b = B(e, ")");
    (e.inDquote = d), (e.inForHead = L), x(e.L);
    let h,
      p = !1;
    if (c(e.L) === ")") {
      let S = e.L.b;
      o(e.L), (h = u(e, ")", S, e.L.b, []));
    } else {
      (p = !0), (e.zshBraceDiff = !0);
      let S = e.L.b,
        m = 1;
      while (e.L.i < e.L.len) {
        let g = c(e.L);
        if (g === "\\" && e.L.i + 1 < e.L.len) {
          o(e.L), o(e.L);
          continue;
        }
        if (g === '"' || g === "'") {
          if ((M(e, g), e.L.i < e.L.len)) o(e.L);
          continue;
        }
        if (g === "`") {
          o(e.L);
          while (e.L.i < e.L.len && c(e.L) !== "`") {
            if (c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
            o(e.L);
          }
          if (e.L.i < e.L.len) o(e.L);
          continue;
        }
        if (g === "$" && c(e.L, 1) === "$") {
          o(e.L), o(e.L);
          continue;
        }
        if (g === "$" && c(e.L, 1) === "'") {
          if ((M(e, "$'"), e.L.i < e.L.len)) o(e.L);
          continue;
        }
        if (g === "(") m++;
        else if (g === ")") {
          if ((m--, m === 0)) break;
        }
        o(e.L);
      }
      if ((b.push(u(e, "ERROR", S, e.L.b, [])), c(e.L) === ")")) {
        let g = e.L.b;
        o(e.L), (h = u(e, ")", g, e.L.b, []));
      } else h = u(e, "ERROR", e.L.b, e.L.b, []);
    }
    if (
      !p &&
      b.length === 1 &&
      b[0].type === "redirected_statement" &&
      b[0].children.length === 1 &&
      b[0].children[0].type === "file_redirect"
    )
      b = [...b[0].children];
    return (
      Qe(e.L, r, e.L.i), u(e, p ? "ERROR" : "command_substitution", t, h.endIndex, [f, ...b, h])
    );
  }
  if (n === "{") {
    o(e.L), o(e.L);
    let f = u(e, "${", t, e.L.b, []),
      d = sr(e),
      L,
      b = !1;
    while (
      c(e.L) ===
      `
`
    )
      o(e.L);
    if (c(e.L) === "}") {
      let h = e.L.b;
      o(e.L), (L = u(e, "}", h, e.L.b, []));
    } else {
      (b = !0), (e.zshBraceDiff = !0);
      let h = e.L.b,
        p = 1;
      while (e.L.i < e.L.len) {
        let m = c(e.L);
        if (m === "\\" && e.L.i + 1 < e.L.len) {
          o(e.L), o(e.L);
          continue;
        }
        if (m === '"' || m === "'") {
          if ((M(e, m), e.L.i < e.L.len)) o(e.L);
          continue;
        }
        if (m === "$" && c(e.L, 1) === "(") {
          let g = 1;
          o(e.L), o(e.L);
          while (e.L.i < e.L.len && g > 0) {
            let v = c(e.L);
            if (v === "\\" && e.L.i + 1 < e.L.len) o(e.L);
            else if (v === "$" && c(e.L, 1) === "$") o(e.L);
            else if (v === "$" && c(e.L, 1) === "'") M(e, "$'");
            else if (v === '"' || v === "'") M(e, v);
            else if (v === "`") {
              o(e.L);
              while (e.L.i < e.L.len && c(e.L) !== "`") {
                if (c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
                o(e.L);
              }
            } else if (v === "(") g++;
            else if (v === ")") g--;
            o(e.L);
          }
          continue;
        }
        if (m === "`") {
          o(e.L);
          while (e.L.i < e.L.len && c(e.L) !== "`") {
            if (c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
            o(e.L);
          }
          if (e.L.i < e.L.len) o(e.L);
          continue;
        }
        if (m === "$" && c(e.L, 1) === "$") {
          o(e.L), o(e.L);
          continue;
        }
        if (m === "$" && c(e.L, 1) === "'") {
          if ((M(e, "$'"), e.L.i < e.L.len)) o(e.L);
          continue;
        }
        if (m === "$" && c(e.L, 1) === "{") p++, o(e.L);
        else if (m === "}") {
          if ((p--, p === 0)) break;
        }
        o(e.L);
      }
      let S = u(e, "ERROR", h, e.L.b, []);
      if (c(e.L) === "}") {
        let m = e.L.b;
        o(e.L), (L = u(e, "}", m, e.L.b, []));
      } else L = u(e, "ERROR", e.L.b, e.L.b, []);
      d.push(S);
    }
    if (!b && e.inDquote > 0 && z(e, f.endIndex, L.startIndex).includes("'")) b = !0;
    if (!b && oka(z(e, t, L.startIndex))) b = !0;
    if (/\\\n|\$\[|\$\{[ \t\n|]/.test(z(e, f.endIndex, L.startIndex))) e.zshBraceDiff = !0;
    return u(e, b || e.zshBraceDiff || e.dollarOperandDiff ? "ERROR" : "expansion", t, L.endIndex, [
      f,
      ...d,
      L,
    ]);
  }
  if (n === "'") {
    if ((M(e, "$'"), c(e.L) === "'")) o(e.L);
    return (Ee(e, t, e.L.b), u(e, "ansi_c_string", t, e.L.b, []));
  }
  o(e.L);
  let s = e.L.b,
    i = u(e, "$", t, s, []),
    a = c(e.L);
  if (a >= "\x80") {
    while (F(c(e.L)) || c(e.L) >= "\x80") o(e.L);
    return u(e, "ERROR", t, e.L.b, []);
  }
  if (a === "_" && !F(c(e.L, 1)) && c(e.L, 1) < "\x80") {
    let f = e.L.b;
    o(e.L);
    let d = u(e, "special_variable_name", f, e.L.b, []);
    return u(e, "simple_expansion", t, e.L.b, [i, d]);
  }
  if (C(a)) {
    let f = e.L.b;
    while (F(c(e.L))) o(e.L);
    if (c(e.L) >= "\x80") {
      while (F(c(e.L)) || c(e.L) >= "\x80") o(e.L);
      return u(e, "ERROR", t, e.L.b, []);
    }
    let d = u(e, "variable_name", f, e.L.b, []);
    return u(e, "simple_expansion", t, e.L.b, [i, d]);
  }
  let l = a === "#" && !Ce.has(c(e.L, 1));
  if (Ce.has(a) && !l) {
    let f = $t(e, e.L.i);
    if (f !== -1) {
      while (e.L.i < f) o(e.L);
      return u(e, "ERROR", t, e.L.b, []);
    }
  }
  if (A(a)) {
    let f = e.L.b;
    o(e.L);
    let d = u(e, "variable_name", f, e.L.b, []);
    return u(e, "simple_expansion", t, e.L.b, [i, d]);
  }
  if (Le.has(a)) {
    let f = e.L.b;
    o(e.L);
    let d = u(e, "special_variable_name", f, e.L.b, []);
    return u(e, "simple_expansion", t, e.L.b, [i, d]);
  }
  return i;
}
function sr(e) {
  let r = [];
  x(e.L);
  {
    let i = c(e.L),
      a = c(e.L, 1);
    if (i === "#" && a === "!" && c(e.L, 2) === "}") return (o(e.L), o(e.L), r);
    if (i === "!" && a === "#") {
      let l = 2;
      if (c(e.L, l) === "#") l++;
      if (c(e.L, l) === " ") l++;
      if (c(e.L, l) === "}") {
        while (l-- > 0) o(e.L);
        return r;
      }
    }
  }
  if (c(e.L) === "#") {
    let i = e.L.b;
    o(e.L), r.push(u(e, "#", i, e.L.b, []));
  }
  let n = c(e.L);
  if ((n === "!" || n === "=" || n === "~") && (C(c(e.L, 1)) || A(c(e.L, 1)))) {
    let i = e.L.b;
    o(e.L), r.push(u(e, n, i, e.L.b, []));
  }
  if ((x(e.L), C(c(e.L)))) {
    let i = e.L.b;
    while (F(c(e.L))) o(e.L);
    r.push(u(e, "variable_name", i, e.L.b, []));
  } else if (A(c(e.L))) {
    let i = e.L.b;
    while (A(c(e.L))) o(e.L);
    r.push(u(e, "variable_name", i, e.L.b, []));
  } else if (Le.has(c(e.L))) {
    let i = e.L.b;
    o(e.L), r.push(u(e, "special_variable_name", i, e.L.b, []));
  }
  if (c(e.L) === "[") {
    let i = r.at(-1),
      a = e.L.b;
    o(e.L);
    let l = u(e, "[", a, e.L.b, []),
      f = Zn(e);
    x(e.L);
    let d = e.L.b;
    if (c(e.L) === "]") o(e.L);
    let L = u(e, "]", d, e.L.b, []);
    if (i) {
      let b = f ? [i, l, f, L] : [i, l, L],
        h = u(e, "subscript", i.startIndex, e.L.b, b);
      r.pop(), r.push(h);
    } else {
      let b = f ? [l, f, L] : [l, L];
      r.push(u(e, "ERROR", a, e.L.b, b));
    }
  }
  x(e.L);
  let t = c(e.L);
  if ((t === "*" || t === "@") && c(e.L, 1) === "}") {
    let i = e.L.b;
    return (o(e.L), r.push(u(e, t, i, e.L.b, [])), r);
  }
  if (t === "@" && C(c(e.L, 1))) {
    let i = e.L.b;
    o(e.L), r.push(u(e, "@", i, e.L.b, []));
    while (F(c(e.L))) o(e.L);
    return r;
  }
  let s = c(e.L);
  if (s === ":") {
    let i = c(e.L, 1);
    if (i === "}") return (o(e.L), r);
    if (i !== "-" && i !== "=" && i !== "?" && i !== "+") {
      o(e.L), x(e.L);
      let a = c(e.L),
        l;
      if (a === "-" && A(c(e.L, 1))) {
        let f = e.L.b;
        o(e.L);
        while (A(c(e.L))) o(e.L);
        l = u(e, "number", f, e.L.b, []);
      } else l = Se(e, ":}", "var");
      if (l) r.push(l);
      if ((x(e.L), c(e.L) === ":")) {
        o(e.L), x(e.L);
        let f = c(e.L),
          d;
        if (f === "-" && A(c(e.L, 1))) {
          let L = e.L.b;
          o(e.L);
          while (A(c(e.L))) o(e.L);
          d = u(e, "number", L, e.L.b, []);
        } else d = Se(e, "}", "var");
        if (d) r.push(d);
      }
      return r;
    }
  }
  if (
    s === ":" ||
    s === "#" ||
    s === "%" ||
    s === "/" ||
    s === "^" ||
    s === "," ||
    s === "-" ||
    s === "=" ||
    s === "?" ||
    s === "+"
  ) {
    let i = e.L.b,
      a = c(e.L, 1),
      l = s;
    if (s === ":" && (a === "-" || a === "=" || a === "?" || a === "+"))
      o(e.L), o(e.L), (l = s + a);
    else if ((s === "#" || s === "%" || s === "/" || s === "^" || s === ",") && a === s)
      o(e.L), o(e.L), (l = s + s);
    else o(e.L);
    let f = r.at(-1)?.type,
      d =
        f === "variable_name" ||
        (f === "special_variable_name" && !(r[0]?.type === "#" && r[1]?.text === "#")) ||
        f === "subscript";
    r.push(u(e, l, i, e.L.b, []));
    let L = e.L.b,
      b = r.length,
      h =
        l === "#" ||
        l === "##" ||
        l === "%" ||
        l === "%%" ||
        l === "/" ||
        l === "//" ||
        l === "^" ||
        l === "^^" ||
        l === "," ||
        l === ",,";
    if (l === "/" || l === "//") {
      let p = c(e.L);
      if (p === "#" || p === "%") {
        let m = e.L.b;
        o(e.L), r.push(u(e, p, m, e.L.b, []));
      }
      if (c(e.L) === '"') {
        r.push(Z(e));
        let m = Oe(e, "regex", !0);
        if (m) r.push(m);
      } else {
        let m = Oe(e, "regex", !0);
        if (m) r.push(m);
      }
      let S = e.L.b;
      if ((de(e, L, S), c(e.L) === "/")) {
        let m = e.L.b;
        o(e.L), r.push(u(e, "/", m, e.L.b, []));
        let g = Oe(e, "replword", !1);
        if (
          (Ge(e, L, e.L.b) || we(e, L, e.L.b)) &&
          (r[0]?.type === "#" || /^#?%?$|\[/.test(z(e, L, S)))
        )
          de(e, L, e.L.b);
        if (g)
          if (
            g.type === "concatenation" &&
            g.children.length === 2 &&
            g.children[0].type === "command_substitution"
          )
            r.push(g.children[0]), r.push(g.children[1]);
          else r.push(g);
      }
    } else if (l === "#" || l === "##" || l === "%" || l === "%%") for (let p of ir(e)) r.push(p);
    else {
      let p = Oe(e, h ? "regex" : "word", !1);
      if (p) r.push(p);
    }
    if (l[0] !== "/" && (h || r[0]?.type === "#" || (!d && (l === "+" || l === "="))))
      de(e, L, e.L.b);
    if (!d && J((e.quoteOrBackslashOffsets ??= Ie(e, /['\\]/g)), L, e.L.b)) {
      let p = r.slice(b).reverse(),
        S = "",
        m = L;
      for (let g = p.pop(); g; g = p.pop())
        if (
          e.operandsRead.has(g) ||
          (g.type === "command_substitution" && g.children[0]?.type === "$(")
        )
          (S += z(e, m, g.startIndex)), (m = g.endIndex);
        else p.push(...g.children.toReversed());
      for (let g of r.slice(b)) e.operandsRead.add(g);
      if (/['\\]/.test(S + z(e, m, e.L.b)) && H(e, ue)) e.zshBraceDiff = !0;
    }
  }
  return r;
}
function Ee(e, r, n, t = !1) {
  let s = Ge(e, r, n)
    ? "dollar_quote_string"
    : t && we(e, r, n)
      ? "quoted_code_in_subscript"
      : void 0;
  if (s && H(e, xe)) e.misreading = s;
}
function de(e, r, n) {
  let t = we(e, r, n) && J((e.bracketOffsets ??= Ie(e, /\[/g)), r, n) && J(st(e), r, n);
  Ee(e, r, n, t);
}
function Yt(e) {
  return Ge(e, e.L.b, e.srcBytes) || we(e, e.L.b, e.srcBytes);
}
function Ge(e, r, n) {
  if (e.misreading !== void 0) return !1;
  return ((e.dollarQuotes ??= Ie(e, /\$(?='(?!(?:\\[nrt]| )+'))/g)), J(e.dollarQuotes, r, n));
}
function we(e, r, n) {
  if (e.misreading !== void 0) return !1;
  return ((e.quotedCode ??= Ie(e, /'[^'`]*?(?:`|\$\()/g)), J(e.quotedCode, r, n));
}
function st(e) {
  return (e.quoteOffsets ??= Ie(e, /'/g));
}
function Ie(e, r) {
  return Array.from(e.src.matchAll(r), (n) => be(e.L, n.index + n[0].length - 1));
}
function J(e, r, n) {
  let t = 0,
    s = e.length;
  while (t < s) {
    let i = (t + s) >>> 1;
    if (e[i] < r) t = i + 1;
    else s = i;
  }
  return t < e.length && e[t] < n;
}
function Oe(e, r, n) {
  let t = e.L.b;
  if (r === "word" && c(e.L) === "(") {
    o(e.L);
    let L = [u(e, "(", t, e.L.b, [])];
    while (e.L.i < e.L.len) {
      x(e.L);
      let b = c(e.L);
      if (
        b === ")" ||
        b === "}" ||
        b ===
          `
` ||
        b === ""
      )
        break;
      let h = e.L.b;
      while (e.L.i < e.L.len) {
        let p = c(e.L);
        if (
          p === ")" ||
          p === "}" ||
          p === " " ||
          p === "\t" ||
          p ===
            `
` ||
          p === ""
        )
          break;
        if (p === "\\" && e.L.i + 1 < e.L.len) {
          o(e.L), o(e.L);
          continue;
        }
        if (p === "$" && c(e.L, 1) === "$") {
          o(e.L), o(e.L);
          continue;
        }
        if (p === "$" && c(e.L, 1) === "'") {
          if ((M(e, "$'"), c(e.L) === "'")) o(e.L);
          continue;
        }
        if (p === "$" && c(e.L, 1) === "(") e.zshBraceDiff = !0;
        if (p === '"' || p === "'") {
          if ((M(e, p), c(e.L) === p)) o(e.L);
          continue;
        }
        if (p === "`") {
          (e.zshBraceDiff = !0), o(e.L);
          while (e.L.i < e.L.len && c(e.L) !== "`") {
            if (c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
            o(e.L);
          }
          if (c(e.L) === "`") o(e.L);
          continue;
        }
        if (p === "{") e.zshBraceDiff = !0;
        o(e.L);
      }
      if (e.L.b > h) L.push(u(e, "word", h, e.L.b, []));
      else break;
    }
    if (c(e.L) === ")") {
      let b = e.L.b;
      o(e.L), L.push(u(e, ")", b, e.L.b, []));
    }
    while (
      c(e.L) ===
      `
`
    )
      o(e.L);
    return u(e, "array", t, e.L.b, L);
  }
  if (r === "regex") {
    while (e.L.i < e.L.len) {
      let L = c(e.L);
      if (L === "{") e.zshBraceDiff = !0;
      if (L === "}") break;
      if (n && L === "/") break;
      if (L === "\\" && e.L.i + 1 < e.L.len) {
        o(e.L), o(e.L);
        continue;
      }
      if (L === '"' || L === "'") {
        o(e.L);
        let b = H(e, oe);
        while (e.L.i < e.L.len && c(e.L) !== L) {
          if (c(e.L) === "\\" && e.L.i + 1 < e.L.len) {
            if (L === "'" && b && c(e.L, 1) === "'") e.zshBraceDiff = !0;
            o(e.L);
          } else if (L === '"' && b && !e.zshBraceDiff) {
            if (c(e.L) === "`") e.zshBraceDiff = !0;
            else if (c(e.L) === "$") {
              let h = 1;
              while (
                c(e.L, h) === "\\" &&
                c(e.L, h + 1) ===
                  `
`
              )
                h += 2;
              let p = c(e.L, h);
              if (p === "{" || p === "(" || p === "[") e.zshBraceDiff = !0;
            }
          }
          o(e.L);
        }
        if (c(e.L) === L) o(e.L);
        continue;
      }
      if (L === "`") {
        (e.zshBraceDiff = !0), o(e.L);
        while (e.L.i < e.L.len && c(e.L) !== "`") {
          if (c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
          o(e.L);
        }
        if (c(e.L) === "`") o(e.L);
        continue;
      }
      if (L === "$") {
        let b = c(e.L, 1);
        if (b === "$" && H(e, ae)) {
          let h = 2;
          while (c(e.L, h) === "$") h++;
          if (h % 2 === 0 && c(e.L, h) === "{") e.dollarOperandDiff = !0;
          for (let p = 1; p < h; p++) o(e.L);
          continue;
        }
        if (b === "{") {
          let h = 0;
          o(e.L), o(e.L), h++;
          while (e.L.i < e.L.len && h > 0) {
            let p = c(e.L);
            if (p === "\\" && e.L.i + 1 < e.L.len) o(e.L);
            else if (p === "$" && c(e.L, 1) === "$") o(e.L);
            else if (p === "$" && c(e.L, 1) === "'") M(e, "$'");
            else if (p === '"' || p === "'") M(e, p);
            else if (p === "`") {
              (e.zshBraceDiff = !0), o(e.L);
              while (e.L.i < e.L.len && c(e.L) !== "`") {
                if (c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
                o(e.L);
              }
            } else if (p === "$" && c(e.L, 1) === "{") h++, o(e.L);
            else if (p === "$" && c(e.L, 1) === "(") e.zshBraceDiff = !0;
            else if (p === "{") e.zshBraceDiff = !0;
            else if (p === "}") h--;
            o(e.L);
          }
          continue;
        }
        if (b === "(") {
          e.zshBraceDiff = !0;
          let h = 0;
          o(e.L), o(e.L), h++;
          while (e.L.i < e.L.len && h > 0) {
            let p = c(e.L);
            if (p === "\\" && e.L.i + 1 < e.L.len) o(e.L);
            else if (p === "$" && c(e.L, 1) === "$") o(e.L);
            else if (p === "$" && c(e.L, 1) === "'") M(e, "$'");
            else if (p === '"' || p === "'") M(e, p);
            else if (p === "`") {
              o(e.L);
              while (e.L.i < e.L.len && c(e.L) !== "`") {
                if (c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
                o(e.L);
              }
            } else if (p === "(") h++;
            else if (p === ")") h--;
            o(e.L);
          }
          continue;
        }
      }
      o(e.L);
    }
    let d = e.L.b;
    if (d === t) return null;
    return u(e, "regex", t, d, []);
  }
  let s = [],
    i = e.L.b,
    a = Qt(e),
    l = e.L.b;
  while (e.L.i < e.L.len) {
    if (e.L.b === i) ye(e, s, a);
    let d = c(e.L);
    if (d === "}") break;
    if (d === "{") e.zshBraceDiff = !0;
    if (n && d === "/") break;
    if (d === "\\" && e.L.i + 1 < e.L.len) {
      o(e.L), o(e.L);
      continue;
    }
    if (a) {
      if (
        d === " " ||
        d === "\t" ||
        d ===
          `
`
      )
        l = e.L.b + 1;
      else if (d === "]" || a.brackets > 0 || e.L.b > l) Pe(a, d);
    }
    let L = c(e.L, 1);
    if (d === "$") {
      if (L === "{" || L === "(" || L === "[") {
        X(e, s, i, a);
        let b = q(e);
        if (b) s.push(b);
        i = e.L.b;
        continue;
      }
      if (L === "'") {
        X(e, s, i, a);
        let b = e.L.b;
        if ((M(e, "$'"), c(e.L) === "'")) o(e.L);
        s.push(u(e, "ansi_c_string", b, e.L.b, [])), (i = e.L.b);
        continue;
      }
      if (C(L) || A(L) || Le.has(L) || L >= "\x80") {
        X(e, s, i, a);
        let b = q(e);
        if (b) s.push(b);
        i = e.L.b;
        continue;
      }
      if (a) (a.holdsDollar = !0), (a.afterExpansion = !0);
    }
    if (d === '"') {
      X(e, s, i, a), s.push(Z(e)), (i = e.L.b);
      continue;
    }
    if (d === "'") {
      X(e, s, i, a);
      let b = e.L.b;
      if ((M(e, d), c(e.L) === "'")) o(e.L);
      s.push(u(e, "raw_string", b, e.L.b, [])), (i = e.L.b);
      continue;
    }
    if ((d === "<" || d === ">") && L === "(") {
      (e.zshBraceDiff = !0), X(e, s, i, a);
      let b = We(e);
      if (b) s.push(b);
      i = e.L.b;
      continue;
    }
    if (d === "`") {
      X(e, s, i, a);
      let b = ze(e);
      s.push(b), (i = e.L.b);
      continue;
    }
    o(e.L);
  }
  if ((X(e, s, i, a), s.length > 1 && s[0].type === "word" && /^[ \t]+$/.test(s[0].text)))
    s.shift();
  if (s.length === 0) return null;
  if (s.length === 1) return s[0];
  let f = sl(s);
  return u(e, "concatenation", s[0].startIndex, f.endIndex, s);
}
function X(e, r, n, t) {
  if (e.L.b > n) r.push(u(e, "word", n, e.L.b, [])), ye(e, r, t);
}
function ir(e) {
  let r = [],
    n = e.L.b;
  while (e.L.i < e.L.len) {
    let t = c(e.L);
    if (t === "}") break;
    if (t === "{") e.zshBraceDiff = !0;
    if (t === "\\" && e.L.i + 1 < e.L.len) {
      o(e.L), o(e.L);
      continue;
    }
    if (t === '"') {
      Ae(e, r, n), r.push(Z(e)), (n = e.L.b);
      continue;
    }
    if (t === "'") {
      Ae(e, r, n);
      let s = e.L.b;
      o(e.L);
      while (e.L.i < e.L.len && c(e.L) !== "'") o(e.L);
      if (c(e.L) === "'") o(e.L);
      r.push(u(e, "raw_string", s, e.L.b, [])), (n = e.L.b);
      continue;
    }
    if (t === "`") {
      (e.zshBraceDiff = !0), o(e.L);
      while (e.L.i < e.L.len && c(e.L) !== "`") {
        if (c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
        o(e.L);
      }
      if (c(e.L) === "`") o(e.L);
      continue;
    }
    if (t === "$") {
      let s = c(e.L, 1);
      if (s === "$") {
        o(e.L), o(e.L);
        continue;
      }
      if (s === "'") {
        Ae(e, r, n);
        let i = e.L.b;
        if ((M(e, "$'"), c(e.L) === "'")) o(e.L);
        r.push(u(e, "ansi_c_string", i, e.L.b, [])), (n = e.L.b);
        continue;
      }
      if (s === "{") {
        let i = 1;
        o(e.L), o(e.L);
        while (e.L.i < e.L.len && i > 0) {
          let a = c(e.L);
          if (a === "\\" && e.L.i + 1 < e.L.len) o(e.L);
          else if (a === "$" && c(e.L, 1) === "$") o(e.L);
          else if (a === "$" && c(e.L, 1) === "'") M(e, "$'");
          else if (a === '"' || a === "'") M(e, a);
          else if (a === "`") {
            (e.zshBraceDiff = !0), o(e.L);
            while (e.L.i < e.L.len && c(e.L) !== "`") {
              if (c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
              o(e.L);
            }
          } else if (a === "$" && c(e.L, 1) === "{") i++, o(e.L);
          else if (a === "$" && c(e.L, 1) === "(") e.zshBraceDiff = !0;
          else if (a === "{") e.zshBraceDiff = !0;
          else if (a === "}") i--;
          o(e.L);
        }
        continue;
      }
      if (s === "(") {
        e.zshBraceDiff = !0;
        let i = 1;
        o(e.L), o(e.L);
        while (e.L.i < e.L.len && i > 0) {
          let a = c(e.L);
          if (a === "\\" && e.L.i + 1 < e.L.len) o(e.L);
          else if (a === "$" && c(e.L, 1) === "$") o(e.L);
          else if (a === "$" && c(e.L, 1) === "'") M(e, "$'");
          else if (a === '"' || a === "'") M(e, a);
          else if (a === "`") {
            o(e.L);
            while (e.L.i < e.L.len && c(e.L) !== "`") {
              if (c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
              o(e.L);
            }
          } else if (a === "(") i++;
          else if (a === ")") i--;
          o(e.L);
        }
        continue;
      }
    }
    o(e.L);
  }
  return (Ae(e, r, n), r);
}
function Ae(e, r, n) {
  if (e.L.b > n) r.push(u(e, "regex", n, e.L.b, []));
}
function ze(e) {
  let r = e.L.b;
  o(e.L);
  let n = u(e, "`", r, e.L.b, []),
    t = e.L.i;
  {
    let d = !1;
    while (t < e.L.len) {
      let L = e.L.src[t];
      if (L === "\\") {
        let b = e.L.src[t + 1];
        if (
          b === "`" ||
          b === "$" ||
          b === "\\" ||
          b === '"' ||
          b ===
            `
`
        )
          d = !0;
        t += 2;
        continue;
      }
      if (L === "`") break;
      t++;
    }
    if (d) {
      let L = e.L.b;
      while (e.L.i < t) o(e.L);
      let b = u(e, "backtick_escape_unsupported", L, e.L.b, []);
      e.zshMathDiff ||= foo.test(b.text) && P(e);
      let h;
      if (c(e.L) === "`") {
        let p = e.L.b;
        o(e.L), (h = u(e, "`", p, e.L.b, []));
      } else h = u(e, "`", e.L.b, e.L.b, []);
      return u(e, "command_substitution", r, h.endIndex, [n, b, h]);
    }
  }
  e.inBacktick++;
  let s = e.inDquote;
  e.inDquote = 0;
  let i = R(e.L),
    a = e.L.heredocs;
  e.L.heredocs = [];
  let l = [];
  while (!0) {
    if ((x(e.L), c(e.L) === "`" || c(e.L) === "")) break;
    let d = R(e.L),
      L = E(e.L, "cmd");
    if (L.type === "EOF" || L.type === "BACKTICK") {
      _(e.L, d);
      break;
    }
    if (L.type === "NEWLINE") continue;
    _(e.L, d);
    let b = Wt(e);
    if (!b) break;
    if ((l.push(b), x(e.L), c(e.L) === "`")) break;
    let h = R(e.L),
      p = E(e.L, "cmd");
    if (p.type === "OP" && (p.value === ";" || p.value === "&")) l.push(y(e, p.value, p));
    else if (p.type !== "NEWLINE") _(e.L, h);
  }
  if (((e.L.heredocs = a), e.inBacktick--, (e.inDquote = s), e.L.i !== t)) {
    _(e.L, i);
    while (e.L.i < t) o(e.L);
    l.length = 0;
    let d = u(e, "backtick_body_overrun", n.endIndex, e.L.b, []);
    (e.zshMathDiff ||= foo.test(d.text) && P(e)), l.push(d);
  }
  let f;
  if (c(e.L) === "`") {
    let d = e.L.b;
    o(e.L), (f = u(e, "`", d, e.L.b, []));
  } else f = u(e, "`", e.L.b, e.L.b, []);
  if (l.length === 0) l.push(u(e, "backtick_body_empty", n.endIndex, e.L.b, []));
  return u(e, "command_substitution", r, f.endIndex, [n, ...l, f]);
}
function or(e, r) {
  e.sawIfOrLoop = !0;
  let n = y(e, "if", r),
    t = [n],
    s = B(e, null);
  t.push(...s), Te(e, "then", t);
  let i = B(e, null);
  t.push(...i);
  while (!0) {
    let l = R(e.L),
      f = E(e.L, "cmd");
    if (f.type === "WORD" && f.value === "elif") {
      let d = y(e, "elif", f),
        L = B(e, null),
        b = [d, ...L];
      Te(e, "then", b);
      let h = B(e, null);
      b.push(...h);
      let p = sl(b);
      t.push(u(e, "elif_clause", d.startIndex, p.endIndex, b));
    } else if (f.type === "WORD" && f.value === "else") {
      let d = y(e, "else", f),
        L = B(e, null),
        b = L.length > 0 ? sl(L) : d;
      t.push(u(e, "else_clause", d.startIndex, b.endIndex, [d, ...L]));
    } else {
      _(e.L, l);
      break;
    }
  }
  Te(e, "fi", t);
  let a = sl(t);
  return u(e, "if_statement", n.startIndex, a.endIndex, t);
}
function ar(e, r) {
  e.sawIfOrLoop = !0;
  let n = y(e, r.value, r),
    t = [n],
    s = B(e, null);
  t.push(...s);
  let i = tt(e);
  if (i) t.push(i);
  let a = sl(t);
  return u(e, "while_statement", n.startIndex, a.endIndex, t);
}
function wt(e, r) {
  let n = y(e, r.value, r);
  if ((x(e.L), r.value === "for" && c(e.L) === "(" && c(e.L, 1) === "(")) {
    let b = e.L.b;
    o(e.L), o(e.L);
    let h = u(e, "((", b, e.L.b, []),
      p = [n, h],
      S = e.inForHead;
    for (let k = 0; k < 3; k++) {
      let O = e.L.i;
      (e.inForHead = k < 2), x(e.L);
      let T = Re(e, k < 2 ? ";" : "))", "assign");
      p.push(...T), x(e.L);
      let N = k < 2 ? ";" : ")",
        w = Be(e, O, N, k === 2);
      if (!(k < 2 ? c(e.L) === ";" : c(e.L) === ")" && c(e.L, 1) === ")") && Jt(e, w, k === 2))
        p.push(u(e, "ERROR", e.L.b, e.L.b, []));
      if (k < 2) {
        if (c(e.L) === ";") {
          let U = e.L.b;
          o(e.L), p.push(u(e, ";", U, e.L.b, []));
        }
      }
    }
    if (((e.inForHead = S), x(e.L), c(e.L) === ")" && c(e.L, 1) === ")")) {
      let k = e.L.b;
      o(e.L), o(e.L), p.push(u(e, "))", k, e.L.b, []));
    } else p.push(u(e, "))", e.L.b, e.L.b, []));
    let m = R(e.L),
      g = E(e.L, "cmd");
    if (g.type === "OP" && g.value === ";") p.push(y(e, ";", g));
    else if (g.type !== "NEWLINE") _(e.L, m);
    let v = tt(e);
    if (v) p.push(v);
    else if ((Q(e), x(e.L), c(e.L) === "{")) {
      let k = e.L.b;
      o(e.L);
      let O = u(e, "{", k, e.L.b, []),
        T = B(e, "}"),
        N;
      if (c(e.L) === "}") {
        let w = e.L.b;
        o(e.L), (N = u(e, "}", w, e.L.b, []));
      } else N = u(e, "}", e.L.b, e.L.b, []);
      p.push(u(e, "compound_statement", O.startIndex, N.endIndex, [O, ...T, N]));
    }
    let I = sl(p);
    return u(e, "c_style_for_statement", n.startIndex, I.endIndex, p);
  }
  let t = [n],
    s = E(e.L, "arg");
  if (s.type === "WORD" && C(s.value[0] ?? "") && [...s.value].every(F))
    t.push(u(e, "variable_name", s.start, s.end, []));
  else t.push(u(e, "ERROR", s.start, s.end, []));
  x(e.L);
  let i = R(e.L),
    a = E(e.L, "arg");
  if (a.type === "WORD" && a.value === "in") {
    t.push(y(e, "in", a));
    let b;
    while (!0) {
      x(e.L);
      let h = c(e.L);
      if (
        h === ";" ||
        h ===
          `
` ||
        h === ""
      )
        break;
      if (h === "#")
        b ??= e.L.src.indexOf(
          `
`,
          e.L.i,
        );
      let p = W(e, "arg");
      if (!p) break;
      t.push(p);
    }
    if (b !== void 0 && e.L.i !== b) e.misreading ??= "hash_in_for_list";
  } else _(e.L, i);
  let l = R(e.L),
    f = E(e.L, "cmd");
  if (f.type === "OP" && f.value === ";") t.push(y(e, ";", f));
  else if (f.type !== "NEWLINE") _(e.L, l);
  let d = tt(e);
  if (d) t.push(d);
  let L = sl(t);
  return u(e, "for_statement", n.startIndex, L.endIndex, t);
}
function tt(e) {
  Q(e);
  let r = R(e.L),
    n = E(e.L, "cmd");
  if (n.type !== "WORD" || n.value !== "do") return (_(e.L, r), null);
  let t = y(e, "do", n),
    s = B(e, null),
    i = [t, ...s];
  Te(e, "done", i);
  let a = sl(i);
  return u(e, "do_group", t.startIndex, a.endIndex, i);
}
function cr(e, r) {
  let n = y(e, "case", r),
    t = [n];
  x(e.L);
  let s = W(e, "arg");
  if (s) t.push(s);
  x(e.L), Te(e, "in", t), Q(e);
  while (!0) {
    x(e.L), Q(e);
    let a = R(e.L),
      l = E(e.L, "arg");
    if (l.type === "WORD" && l.value === "esac") {
      t.push(y(e, "esac", l));
      break;
    }
    if (l.type === "EOF") break;
    _(e.L, a);
    let f = lr(e);
    if (!f) break;
    t.push(f);
  }
  let i = sl(t);
  return u(e, "case_statement", n.startIndex, i.endIndex, t);
}
function lr(e) {
  x(e.L);
  let r = e.L.b,
    n = [];
  if (c(e.L) === "(") {
    let f = e.L.b;
    o(e.L), n.push(u(e, "(", f, e.L.b, []));
  }
  let t = !0;
  while (!0) {
    x(e.L);
    let f = c(e.L);
    if (f === ")" || f === "") break;
    let d = ur(e);
    if (d.length === 0) break;
    if (!t && d.length > 1) {
      let L = d.map((p) =>
          p.type === "extglob_pattern" ? u(e, "word", p.startIndex, p.endIndex, []) : p,
        ),
        b = L[0],
        h = sl(L);
      n.push(u(e, "concatenation", b.startIndex, h.endIndex, L));
    } else n.push(...d);
    if (
      ((t = !1),
      x(e.L),
      c(e.L) === "\\" &&
        c(e.L, 1) ===
          `
`)
    )
      o(e.L), o(e.L), x(e.L);
    if (c(e.L) === "|") {
      let L = e.L.b;
      if (
        (o(e.L),
        n.push(u(e, "|", L, e.L.b, [])),
        c(e.L) === "\\" &&
          c(e.L, 1) ===
            `
`)
      )
        o(e.L), o(e.L);
    } else break;
  }
  if (c(e.L) === ")") {
    let f = e.L.b;
    o(e.L), n.push(u(e, ")", f, e.L.b, []));
  }
  let s = B(e, null);
  n.push(...s);
  let i = R(e.L),
    a = E(e.L, "cmd");
  if (a.type === "OP" && (a.value === ";;" || a.value === ";&" || a.value === ";;&"))
    n.push(y(e, a.value, a));
  else _(e.L, i);
  if (n.length === 0) return null;
  if (s.length === 0)
    for (let f = 0; f < n.length; f++) {
      let d = n[f];
      if (d.type !== "extglob_pattern") continue;
      let L = z(e, d.startIndex, d.endIndex);
      if (/^[-+?*@!][a-zA-Z]/.test(L) && !/[*?(]/.test(L))
        n[f] = u(e, "word", d.startIndex, d.endIndex, []);
    }
  let l = sl(n);
  return u(e, "case_item", r, l.endIndex, n);
}
function ur(e) {
  x(e.L);
  let r = R(e.L),
    n = e.L.b,
    t = e.L.i,
    s = 0,
    i = !1,
    a = !1,
    l = !1;
  while (e.L.i < e.L.len) {
    let b = c(e.L);
    if (b === "\\" && e.L.i + 1 < e.L.len) {
      o(e.L), o(e.L);
      continue;
    }
    if (b === "$" && c(e.L, 1) === "$") {
      (i = !0), o(e.L), o(e.L);
      continue;
    }
    let h = b === "$" && c(e.L, 1) === "'";
    if (b === '"' || b === "'" || h) {
      l = !0;
      let p = h ? "'" : b;
      if (h) o(e.L);
      o(e.L);
      while (e.L.i < e.L.len && c(e.L) !== p) {
        if (b !== "'" && c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
        o(e.L);
      }
      if (c(e.L) === p) o(e.L);
      continue;
    }
    if (b === "(") {
      s++, o(e.L);
      continue;
    }
    if (s > 0) {
      if (b === ")") {
        s--, o(e.L);
        continue;
      }
      if (
        b ===
        `
`
      )
        break;
      o(e.L);
      continue;
    }
    if (
      b === ")" ||
      b === "|" ||
      b === " " ||
      b === "\t" ||
      b ===
        `
`
    )
      break;
    if (b === "$") i = !0;
    if (b === "[") a = !0;
    o(e.L);
  }
  if (e.L.b === n) return [];
  let f = e.src.slice(t, e.L.i),
    d = /[*?+@!]\(/.test(f);
  if (l && !d) return (_(e.L, r), dr(e));
  if (!d && (i || a)) {
    _(e.L, r);
    let b = W(e, "arg");
    return b ? [b] : [];
  }
  let L = d || /[*?]/.test(f) || /^[-+?*@!][a-zA-Z]/.test(f) ? "extglob_pattern" : "word";
  return (ke(e, n), [u(e, L, n, e.L.b, [])]);
}
function dr(e) {
  let r = [],
    n = e.L.b,
    t = e.L.b,
    s = e.L.i;
  while (e.L.i < e.L.len) {
    let i = c(e.L);
    if (i === "\\" && e.L.i + 1 < e.L.len) {
      o(e.L), o(e.L);
      continue;
    }
    if (i === '"') {
      De(e, r, t, s), r.push(Z(e)), (t = e.L.b), (s = e.L.i);
      continue;
    }
    if (i === "'") {
      De(e, r, t, s);
      let a = E(e.L, "arg");
      r.push(y(e, "raw_string", a)), (t = e.L.b), (s = e.L.i);
      continue;
    }
    if (i === "$" && c(e.L, 1) === "$") {
      o(e.L), o(e.L);
      continue;
    }
    if (i === "$" && c(e.L, 1) === "'") {
      De(e, r, t, s);
      let a = E(e.L, "arg");
      r.push(y(e, "ansi_c_string", a)), (t = e.L.b), (s = e.L.i);
      continue;
    }
    if (
      i === ")" ||
      i === "|" ||
      i === " " ||
      i === "\t" ||
      i ===
        `
`
    )
      break;
    o(e.L);
  }
  return (De(e, r, t, s), ke(e, n), r);
}
function De(e, r, n, t) {
  if (e.L.i > t) {
    let s = e.src.slice(t, e.L.i),
      i = /[*?]/.test(s) ? "extglob_pattern" : "word";
    r.push(u(e, i, n, e.L.b, []));
  }
}
function fr(e, r) {
  let n = y(e, "function", r);
  x(e.L);
  let t = E(e.L, "arg"),
    s = u(e, "word", t.start, t.end, []),
    i = [n, s];
  if ((x(e.L), c(e.L) === "(" && c(e.L, 1) === ")")) {
    let f = E(e.L, "cmd");
    i.push(y(e, "(", f));
    let d = e.L.b;
    o(e.L), i.push(u(e, ")", d, e.L.b, []));
  }
  x(e.L), Q(e);
  let a = V(e);
  if (a)
    if (
      a.type === "redirected_statement" &&
      a.children.length >= 2 &&
      a.children[0].type === "compound_statement"
    )
      i.push(...a.children);
    else i.push(a);
  let l = sl(i);
  return u(e, "function_definition", n.startIndex, l.endIndex, i);
}
function Lr(e, r) {
  let n = y(e, r.value, r),
    t = [n],
    s = [];
  while (!0) {
    x(e.L);
    let d = fe(e);
    if (d) {
      s.push(d);
      continue;
    }
    let L = c(e.L);
    if (L === "(") {
      t.push(u(e, "variable_name", e.L.b, e.L.b + 1, []));
      break;
    }
    if (
      L === "" ||
      L ===
        `
` ||
      L === ";" ||
      L === "&" ||
      L === "|" ||
      L === ")" ||
      L === "<" ||
      L === ">"
    )
      break;
    let b = qt(e);
    if (b) {
      t.push(b);
      continue;
    }
    if (L === '"' || L === "'" || L === "$") {
      let S = W(e, "arg");
      if (S) {
        t.push(S);
        continue;
      }
      break;
    }
    let h = R(e.L),
      p = E(e.L, "arg");
    if (p.type === "WORD" || p.type === "NUMBER")
      if (p.value.startsWith("-")) t.push(y(e, "word", p));
      else if (C(p.value[0] ?? "")) t.push(u(e, "variable_name", p.start, p.end, []));
      else t.push(y(e, "word", p));
    else {
      _(e.L, h);
      break;
    }
  }
  let i = sl(t),
    a = u(e, "declaration_command", n.startIndex, i.endIndex, t);
  if (s.length === 0) return a;
  let l = sl(s),
    f = Math.max(a.endIndex, l.endIndex);
  return u(e, "redirected_statement", n.startIndex, f, [a, ...s]);
}
function br(e, r) {
  let n = y(e, "unset", r),
    t = [n],
    s = [];
  while (!0) {
    x(e.L);
    let d = fe(e);
    if (d) {
      s.push(d);
      continue;
    }
    let L = c(e.L);
    if (L === "(") {
      t.push(u(e, "variable_name", e.L.b, e.L.b + 1, []));
      break;
    }
    if (
      L === "" ||
      L ===
        `
` ||
      L === ";" ||
      L === "&" ||
      L === "|" ||
      L === ")" ||
      L === "<" ||
      L === ">"
    )
      break;
    let b = W(e, "arg");
    if (!b) break;
    if (b.type === "word")
      if (b.text.startsWith("-")) t.push(b);
      else t.push(u(e, "variable_name", b.startIndex, b.endIndex, []));
    else t.push(b);
  }
  let i = sl(t),
    a = u(e, "unset_command", n.startIndex, i.endIndex, t);
  if (s.length === 0) return a;
  let l = sl(s),
    f = Math.max(a.endIndex, l.endIndex);
  return u(e, "redirected_statement", n.startIndex, f, [a, ...s]);
}
function Te(e, r, n) {
  Q(e);
  let t = R(e.L),
    s = E(e.L, "cmd");
  if (s.type === "WORD" && s.value === r) n.push(y(e, r, s));
  else _(e.L, t);
}
function It(e, r) {
  return it(e, r);
}
function it(e, r) {
  let n = vt(e, r);
  if (!n) return null;
  while (!0) {
    x(e.L);
    let t = R(e.L);
    if (r === "]]" && c(e.L) === "|" && c(e.L, 1) === "|") {
      let s = e.L.b;
      o(e.L), o(e.L);
      let i = u(e, "||", s, e.L.b, []);
      Ue(e, r);
      let a = vt(e, r);
      if (!a) {
        _(e.L, t);
        break;
      }
      n = u(e, "binary_expression", n.startIndex, a.endIndex, [n, i, a]);
    } else break;
  }
  return n;
}
function vt(e, r) {
  let n = Nt(e, r);
  if (!n) return null;
  while (!0) {
    x(e.L);
    let t = R(e.L);
    if (r === "]]" && c(e.L) === "&" && c(e.L, 1) === "&") {
      let s = e.L.b;
      o(e.L), o(e.L);
      let i = u(e, "&&", s, e.L.b, []);
      Ue(e, r);
      let a = Nt(e, r);
      if (!a) {
        _(e.L, t);
        break;
      }
      n = u(e, "binary_expression", n.startIndex, a.endIndex, [n, i, a]);
    } else break;
  }
  return n;
}
function Ue(e, r) {
  if ((x(e.L), r === "]]"))
    while (!0) {
      let n = c(e.L);
      if (
        n ===
        `
`
      )
        o(e.L), x(e.L);
      else if (n === "#")
        while (
          c(e.L) &&
          c(e.L) !==
            `
`
        )
          o(e.L);
      else break;
    }
}
function Nt(e, r) {
  if ((Ue(e, r), c(e.L) === "(")) {
    let t = e.L.b;
    o(e.L);
    let s = u(e, "(", t, e.L.b, []),
      i = it(e, r);
    x(e.L);
    let a;
    if (c(e.L) === ")") {
      let f = e.L.b;
      o(e.L), (a = u(e, ")", f, e.L.b, []));
    } else a = u(e, ")", e.L.b, e.L.b, []);
    let l = i ? [s, i, a] : [s, a];
    return u(e, "parenthesized_expression", s.startIndex, a.endIndex, l);
  }
  return pr(e, r);
}
function Vt(e, r) {
  Ue(e, r);
  let n = c(e.L),
    t = (s) =>
      s === " " ||
      s === "\t" ||
      s ===
        `
` ||
      s === "";
  if (n === "!" && (t(c(e.L, 1)) || c(e.L, 1) === "(")) {
    let s = e.L.b;
    o(e.L);
    let i = u(e, "!", s, e.L.b, []),
      a = Vt(e, r);
    if (!a) return i;
    return u(e, "unary_expression", i.startIndex, a.endIndex, [i, a]);
  }
  if (n === "(") {
    let s = e.L.b;
    o(e.L);
    let i = u(e, "(", s, e.L.b, []),
      a = it(e, r);
    x(e.L);
    let l;
    if (c(e.L) === ")") {
      let d = e.L.b;
      o(e.L), (l = u(e, ")", d, e.L.b, []));
    } else l = u(e, ")", e.L.b, e.L.b, []);
    let f = a ? [i, a, l] : [i, l];
    return u(e, "parenthesized_expression", i.startIndex, l.endIndex, f);
  }
  if (n === "-" && C(c(e.L, 1))) {
    let s = R(e.L),
      i = e.L.b;
    o(e.L);
    while (F(c(e.L))) o(e.L);
    if (!t(c(e.L))) return (_(e.L, s), Me(e, r));
    let a = u(e, "test_operator", i, e.L.b, []),
      l = e.L.i;
    x(e.L);
    let f = Me(e, r);
    if (!f) {
      let d = e.src.slice(l, e.L.i);
      if (!/^(?:[ \t]|\\\n)*$/.test(d)) {
        let L = u(e, "test_rhs_missing", a.endIndex, e.L.b, []);
        return u(e, "unary_expression", a.startIndex, e.L.b, [a, L]);
      }
      return a;
    }
    return u(e, "unary_expression", a.startIndex, f.endIndex, [a, f]);
  }
  return Me(e, r);
}
function $e(e, r, n) {
  let t = u(e, "test_rhs_missing", n.endIndex, e.L.b, []);
  return u(e, "binary_expression", r.startIndex, e.L.b, [r, n, t]);
}
function pr(e, r) {
  x(e.L);
  let n = Vt(e, r);
  if (!n) return null;
  x(e.L);
  let t = c(e.L),
    s = c(e.L, 1),
    i = null,
    a = e.L.b;
  if (t === "=" && s === "=") o(e.L), o(e.L), (i = u(e, "==", a, e.L.b, []));
  else if (t === "!" && s === "=") o(e.L), o(e.L), (i = u(e, "!=", a, e.L.b, []));
  else if (t === "=" && s === "~") o(e.L), o(e.L), (i = u(e, "=~", a, e.L.b, []));
  else if (t === "=" && s !== "=") o(e.L), (i = u(e, "=", a, e.L.b, []));
  else if (r === "]]" && t === "<" && s !== "<") o(e.L), (i = u(e, "<", a, e.L.b, []));
  else if (r === "]]" && t === ">" && s !== ">") o(e.L), (i = u(e, ">", a, e.L.b, []));
  else if (t === "-" && C(s)) {
    o(e.L);
    while (F(c(e.L))) o(e.L);
    i = u(e, "test_operator", a, e.L.b, []);
  }
  if (!i) return n;
  if (
    r === "]]" &&
    i.type === "=" &&
    ![
      " ",
      "\t",
      `
`,
      "",
    ].includes(c(e.L))
  )
    e.misreading ??= "equals_in_test";
  if ((en(e), r === "]]")) {
    let f = i.type;
    if (f === "=~") {
      x(e.L);
      let d = c(e.L),
        L = null;
      if (d === '"' || d === "'") {
        let b = R(e.L),
          h = d === '"' ? Z(e) : y(e, "raw_string", E(e.L, "arg")),
          p = e.L.i,
          S = p;
        while (S < e.L.len && (e.src[S] === " " || e.src[S] === "\t")) S++;
        let m = e.src[S] ?? "",
          g = S + 1;
        while (e.src[g] === "\\")
          if (
            e.src[g + 1] ===
            `
`
          )
            g += 2;
          else if (
            e.src[g + 1] === "\r" &&
            e.src[g + 2] ===
              `
`
          )
            g += 3;
          else break;
        let v = e.src[g] ?? "";
        if (
          (m === "]" && v === "]" && S > p) ||
          (m === "&" && v === "&") ||
          (m === "|" && v === "|" && S > p) ||
          m ===
            `
` ||
          m === ""
        )
          L = h;
        else _(e.L, b);
      }
      if (!L) L = Ot(e, !0);
      if (!L) return $e(e, n, i);
      return u(e, "binary_expression", n.startIndex, L.endIndex, [n, i, L]);
    }
    if (f === "=") {
      let d = Ot(e, !1);
      if (!d) return $e(e, n, i);
      return u(e, "binary_expression", n.startIndex, d.endIndex, [n, i, d]);
    }
    if (f === "==" || f === "!=") {
      let d = xr(e);
      if (d.length === 0) return $e(e, n, i);
      let L = sl(d);
      return u(e, "binary_expression", n.startIndex, L.endIndex, [n, i, ...d]);
    }
  }
  let l = Me(e, r);
  if (!l) return $e(e, n, i);
  return u(e, "binary_expression", n.startIndex, l.endIndex, [n, i, l]);
}
function Ot(e, r) {
  x(e.L);
  let n = e.L.b,
    t = 0;
  while (e.L.i < e.L.len) {
    let s = c(e.L);
    if (s === "\\" && e.L.i + 1 < e.L.len) {
      o(e.L), o(e.L);
      continue;
    }
    if (
      s ===
      `
`
    ) {
      if (t === 0) break;
      o(e.L);
      continue;
    }
    if (s === '"' || s === "'") {
      let i = s;
      o(e.L);
      while (e.L.i < e.L.len && c(e.L) !== i) {
        if (i === '"' && c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
        o(e.L);
      }
      if (e.L.i < e.L.len) o(e.L);
      continue;
    }
    if (s === "`") {
      o(e.L);
      while (e.L.i < e.L.len && c(e.L) !== "`") {
        if (c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
        o(e.L);
      }
      if (e.L.i < e.L.len) o(e.L);
      continue;
    }
    if (t === 0) {
      if (s === " " || s === "\t") break;
      if (s === "&" || (!r && s === "|")) break;
      if (s === ")") break;
    }
    if (s === "(") t++;
    else if (s === ")" && t > 0) t--;
    o(e.L);
  }
  if (e.L.b === n) return null;
  return (ke(e, n), u(e, "regex", n, e.L.b, []));
}
var hr = new Set(["raw_string", "ansi_c_string", "comment", "subscript"]);
function xr(e) {
  x(e.L);
  let r = [],
    n = e.L.b,
    t = e.L.b,
    s = e.L.i,
    i = 0;
  while (e.L.i < e.L.len) {
    let a = c(e.L);
    if (a === "\\" && e.L.i + 1 < e.L.len) {
      o(e.L), o(e.L);
      continue;
    }
    if (
      a ===
      `
`
    ) {
      if (i === 0) break;
      o(e.L);
      continue;
    }
    if (i === 0) {
      if (a === "&" || a === "|") break;
      if (a === " " || a === "\t") {
        let l = e.L.i;
        for (;;) {
          let b = e.L.src[l];
          if (b === " " || b === "\t") l++;
          else if (
            b === "\\" &&
            e.L.src[l + 1] ===
              `
`
          )
            l += 2;
          else if (
            b === "\\" &&
            e.L.src[l + 1] === "\r" &&
            e.L.src[l + 2] ===
              `
`
          )
            l += 3;
          else break;
        }
        let f = e.L.src[l] ?? "",
          d = l + 1;
        while (e.L.src[d] === "\\")
          if (
            e.L.src[d + 1] ===
            `
`
          )
            d += 2;
          else if (
            e.L.src[d + 1] === "\r" &&
            e.L.src[d + 2] ===
              `
`
          )
            d += 3;
          else break;
        let L = e.L.src[d] ?? "";
        if (
          (f === "]" && L === "]") ||
          (f === "&" && L === "&") ||
          (f === "|" && L === "|") ||
          f === "#" ||
          f ===
            `
`
        )
          break;
        o(e.L);
        continue;
      }
    }
    if (a === "$") {
      let l = c(e.L, 1);
      if (l === "'") {
        Y(e, r, t, s);
        let f = E(e.L, "arg");
        r.push(y(e, "ansi_c_string", f)), (t = e.L.b), (s = e.L.i);
        continue;
      }
      if (l === '"') {
        Y(e, r, t, s);
        let f = { type: "DOLLAR", value: "$", start: e.L.b, end: e.L.b + 1 };
        o(e.L), r.push(y(e, "$", f)), r.push(Z(e)), (t = e.L.b), (s = e.L.i);
        continue;
      }
      if (l === "(" || l === "{" || (l === "[" && P(e)) || C(l) || Le.has(l) || l >= "\x80") {
        Y(e, r, t, s);
        let f = q(e);
        if (f) r.push(f);
        (t = e.L.b), (s = e.L.i);
        continue;
      }
    }
    if (a === '"') {
      Y(e, r, t, s), r.push(Z(e)), (t = e.L.b), (s = e.L.i);
      continue;
    }
    if (a === "'") {
      Y(e, r, t, s);
      let l = E(e.L, "arg");
      r.push(y(e, "raw_string", l)), (t = e.L.b), (s = e.L.i);
      continue;
    }
    if (a === "`") {
      Y(e, r, t, s);
      let l = ze(e);
      r.push(l), (t = e.L.b), (s = e.L.i);
      continue;
    }
    if ((a === "<" || a === ">") && c(e.L, 1) === "(") {
      Y(e, r, t, s);
      let l = We(e);
      if (l) r.push(l);
      (t = e.L.b), (s = e.L.i);
      continue;
    }
    if (a === ")" && i === 0) break;
    if (a === "(") i++;
    else if (a === ")" && i > 0) i--;
    o(e.L);
  }
  return (Y(e, r, t, s), de(e, n, e.L.b), r);
}
function Y(e, r, n, t) {
  if (e.L.i > t) {
    let s = e.src.slice(t, e.L.i),
      i = /^\d+$/.test(s) ? "number" : "extglob_pattern";
    r.push(u(e, i, n, e.L.b, []));
  }
}
function Me(e, r) {
  if ((en(e), r === "]" && c(e.L) === "]" && je(c(e.L, 1) ?? ""))) return null;
  if (r === "]]" && c(e.L) === "]" && c(e.L, 1) === "]" && je(c(e.L, 2) ?? "")) return null;
  return W(e, "arg");
}
var mr = new Map([
    ["=", 2],
    ["+=", 2],
    ["-=", 2],
    ["*=", 2],
    ["/=", 2],
    ["%=", 2],
    ["<<=", 2],
    [">>=", 2],
    ["&=", 2],
    ["^=", 2],
    ["|=", 2],
    ["||", 4],
    ["&&", 5],
    ["|", 6],
    ["^", 7],
    ["&", 8],
    ["==", 9],
    ["!=", 9],
    ["<", 10],
    [">", 10],
    ["<=", 10],
    [">=", 10],
    ["<<", 11],
    [">>", 11],
    ["+", 12],
    ["-", 12],
    ["*", 13],
    ["/", 13],
    ["%", 13],
    ["**", 14],
  ]),
  _r = new Set(["=", "+=", "-=", "*=", "/=", "%=", "<<=", ">>=", "&=", "^=", "|=", "**"]);
function At(e, r, n) {
  _(e.L, r);
  let t = 0;
  while (e.L.i < e.L.len) {
    let s = c(e.L);
    if (n === "))" || n === ")") {
      if (s === "(") t++;
      else if (s === ")")
        if (t === 0) {
          if (n === ")" || c(e.L, 1) === ")") return;
        } else t--;
    } else if (n === "]") {
      if (s === "[") t++;
      else if (s === "]") {
        if (t === 0) return;
        t--;
      }
    } else if (ve(e, n)) return;
    o(e.L);
  }
}
var gr = /^(?!.*<<)(?:[\w\s$+\-*/%<>=!&|^~?:,.()[\];]|\$\{#?\w+\})*$/s;
function P(e) {
  return H(e, le);
}
function Be(e, r, n, t) {
  if (!P(e)) return -1;
  let s = e.L,
    i = Ze(s.src, r, n, s.dollarEnds, e.inForHead),
    a = c(s) === n && (!t || c(s, 1) === ")"),
    l =
      i < s.i ||
      (a && i !== s.i) ||
      (t && s.src[i + 1] !== ")") ||
      !gr.test(s.src.slice(s.i, i)) ||
      (!a && /["']/.test(s.src.slice(r, i)));
  return ((e.zshMathDiff ||= l), (e.zshMathClosesAlike = !l), i);
}
function Jt(e, r, n) {
  if (!(e.zshMathClosesAlike || H(e, he)) || r < e.L.i || (n && e.L.src[r + 1] !== ")")) return !1;
  while (e.L.i < r) o(e.L);
  return !0;
}
function Dt(e, r) {
  if (e.L.i !== r && P(e)) e.zshMathDiff = !0;
}
function Se(e, r, n = "var") {
  e.inDquote++;
  let t = Fe(e, r, n);
  return (e.inDquote--, t);
}
function Re(e, r, n = "var") {
  let t = [];
  while (!0) {
    let s = Se(e, r, n);
    if (s) t.push(s);
    if ((x(e.L), c(e.L) === "," && !ve(e, r))) {
      o(e.L);
      continue;
    }
    break;
  }
  return t;
}
function Fe(e, r, n) {
  let t = nt(e, r, 0, n);
  if (!t) return null;
  if ((x(e.L), c(e.L) === "?")) {
    let s = e.L.b;
    o(e.L);
    let i = u(e, "?", s, e.L.b, []),
      a = nt(e, ":", 0, n);
    x(e.L);
    let l;
    if (c(e.L) === ":") {
      let b = e.L.b;
      o(e.L), (l = u(e, ":", b, e.L.b, []));
    } else l = u(e, ":", e.L.b, e.L.b, []);
    let f = Fe(e, r, n),
      d = f ?? l,
      L = [t, i];
    if (a) L.push(a);
    if ((L.push(l), f)) L.push(f);
    return u(e, "ternary_expression", t.startIndex, d.endIndex, L);
  }
  return t;
}
function yr(e) {
  let r = c(e.L),
    n = c(e.L, 1),
    t = c(e.L, 2);
  if (r === "<" && n === "<" && t === "=") return ["<<=", 3];
  if (r === ">" && n === ">" && t === "=") return [">>=", 3];
  if (r === "*" && n === "*") return ["**", 2];
  if (r === "<" && n === "<") return ["<<", 2];
  if (r === ">" && n === ">") return [">>", 2];
  if (r === "=" && n === "=") return ["==", 2];
  if (r === "!" && n === "=") return ["!=", 2];
  if (r === "<" && n === "=") return ["<=", 2];
  if (r === ">" && n === "=") return [">=", 2];
  if (r === "&" && n === "&") return ["&&", 2];
  if (r === "|" && n === "|") return ["||", 2];
  if (r === "+" && n === "=") return ["+=", 2];
  if (r === "-" && n === "=") return ["-=", 2];
  if (r === "*" && n === "=") return ["*=", 2];
  if (r === "/" && n === "=") return ["/=", 2];
  if (r === "%" && n === "=") return ["%=", 2];
  if (r === "&" && n === "=") return ["&=", 2];
  if (r === "^" && n === "=") return ["^=", 2];
  if (r === "|" && n === "=") return ["|=", 2];
  if (r === "+" && n !== "+") return ["+", 1];
  if (r === "-" && n !== "-") return ["-", 1];
  if (r === "*") return ["*", 1];
  if (r === "/") return ["/", 1];
  if (r === "%") return ["%", 1];
  if (r === "<") return ["<", 1];
  if (r === ">") return [">", 1];
  if (r === "&") return ["&", 1];
  if (r === "|") return ["|", 1];
  if (r === "^") return ["^", 1];
  if (r === "=") return ["=", 1];
  return null;
}
function nt(e, r, n, t) {
  let s = rt(e, r, t);
  if (!s) return null;
  while (!0) {
    if ((x(e.L), ve(e, r))) break;
    if (c(e.L) === ",") break;
    let i = yr(e);
    if (!i) break;
    let [a, l] = i,
      f = mr.get(a);
    if (f === void 0 || f < n) break;
    let d = e.L.b;
    for (let p = 0; p < l; p++) o(e.L);
    let L = u(e, a, d, e.L.b, []),
      b = _r.has(a) ? f : f + 1,
      h = nt(e, r, b, t);
    if (!h) break;
    s = u(e, "binary_expression", s.startIndex, h.endIndex, [s, L, h]);
  }
  return s;
}
function rt(e, r, n) {
  if ((x(e.L), ve(e, r))) return null;
  let t = c(e.L),
    s = c(e.L, 1);
  if ((t === "+" && s === "+") || (t === "-" && s === "-")) {
    let i = e.L.b;
    o(e.L), o(e.L);
    let a = u(e, t + s, i, e.L.b, []),
      l = rt(e, r, n);
    if (!l) return a;
    return u(e, "unary_expression", a.startIndex, l.endIndex, [a, l]);
  }
  if (t === "-" || t === "+" || t === "!" || t === "~") {
    if (n !== "var" && t === "-" && A(s)) {
      let f = e.L.b;
      o(e.L);
      while (A(c(e.L))) o(e.L);
      return u(e, "number", f, e.L.b, []);
    }
    let i = e.L.b;
    o(e.L);
    let a = u(e, t, i, e.L.b, []),
      l = rt(e, r, n);
    if (!l) return a;
    return u(e, "unary_expression", a.startIndex, l.endIndex, [a, l]);
  }
  return Tr(e, r, n);
}
function Tr(e, r, n) {
  let t = Er(e, r, n);
  if (!t) return null;
  let s = c(e.L),
    i = c(e.L, 1);
  if ((s === "+" && i === "+") || (s === "-" && i === "-")) {
    let a = e.L.b;
    o(e.L), o(e.L);
    let l = u(e, s + i, a, e.L.b, []);
    return u(e, "postfix_expression", t.startIndex, l.endIndex, [t, l]);
  }
  return t;
}
function Er(e, r, n) {
  if ((x(e.L), ve(e, r))) return null;
  let t = c(e.L);
  if (t === "(") {
    let s = e.L.b;
    o(e.L);
    let i = u(e, "(", s, e.L.b, []),
      a = Re(e, ")", n);
    x(e.L);
    let l;
    if (c(e.L) === ")") {
      let f = e.L.b;
      o(e.L), (l = u(e, ")", f, e.L.b, []));
    } else l = u(e, ")", e.L.b, e.L.b, []);
    return u(e, "parenthesized_expression", i.startIndex, l.endIndex, [i, ...a, l]);
  }
  if (t === '"') return Z(e);
  if (t === "$") return q(e);
  if (A(t)) {
    let s = e.L.b;
    while (A(c(e.L))) o(e.L);
    if (e.L.b - s === 1 && t === "0" && (c(e.L) === "x" || c(e.L) === "X")) {
      o(e.L);
      while (vn(c(e.L))) o(e.L);
    } else if (c(e.L) === "#") {
      o(e.L);
      while (Nn(c(e.L))) o(e.L);
      if (c(e.L) === "$" && P(e)) {
        let i = u(e, "number", s, e.L.b, []),
          a = q(e);
        return a ? u(e, "binary_expression", s, e.L.b, [i, a]) : i;
      }
    }
    return u(e, "number", s, e.L.b, []);
  }
  if (C(t)) {
    let s = e.L.b;
    while (F(c(e.L))) o(e.L);
    let i = c(e.L);
    if (n === "assign") {
      x(e.L);
      let l = c(e.L),
        f = c(e.L, 1);
      if (l === "=" && f !== "=") {
        let d = u(e, "variable_name", s, e.L.b, []),
          L = e.L.b;
        o(e.L);
        let b = u(e, "=", L, e.L.b, []),
          h = Fe(e, r, n),
          p = h ? h.endIndex : b.endIndex;
        return u(e, "variable_assignment", s, p, h ? [d, b, h] : [d, b]);
      }
    }
    if (i === "[") {
      let l = u(e, "variable_name", s, e.L.b, []),
        f = e.L.b;
      o(e.L);
      let d = u(e, "[", f, e.L.b, []),
        L = Fe(e, "]", "var") ?? q(e);
      x(e.L);
      let b;
      if (c(e.L) === "]") {
        let p = e.L.b;
        o(e.L), (b = u(e, "]", p, e.L.b, []));
      } else b = u(e, "]", e.L.b, e.L.b, []);
      let h = L ? [l, d, L, b] : [l, d, b];
      return u(e, "subscript", s, b.endIndex, h);
    }
    return u(e, n === "var" ? "variable_name" : "word", s, e.L.b, []);
  }
  return null;
}
function ve(e, r) {
  let n = c(e.L);
  if (r === "))") return n === ")" && c(e.L, 1) === ")";
  if (r === ")") return n === ")";
  if (r === ";") return n === ";";
  if (r === ":") return n === ":";
  if (r === "]") return n === "]";
  if (r === "}") return n === "}";
  if (r === ":}") return n === ":" || n === "}";
  return (
    n === "" ||
    n ===
      `
`
  );
}
function M(e, r) {
  let n = r.at(-1);
  if (r === "$'") o(e.L);
  o(e.L);
  while (e.L.i < e.L.len && c(e.L) !== n) {
    if (r !== "'" && c(e.L) === "\\" && e.L.i + 1 < e.L.len) o(e.L);
    else if ((n === '"' || e.inDquote > 0) && (c(e.L) === "$" || c(e.L) === "`"))
      e.zshBraceDiff = !0;
    o(e.L);
  }
}
function Pt(e) {
  let r = R(e.L),
    n = E(e.L, "arg");
  return (
    _(e.L, r),
    (!["EOF", "NEWLINE", "COMMENT", "OP"].includes(n.type) || n.value === "<<<") &&
      !(n.type === "BACKTICK" && e.inBacktick > 0)
  );
}
function en(e) {
  if ((x(e.L), c(e.L) === "#")) e.misreading ??= "hash_in_test";
}
function Sr(e) {
  let [r, n] = e.children,
    t = e.children.at(-2),
    s = e.children.at(-1);
  if (
    r &&
    n?.type === "heredoc_start" &&
    /^(?:'[^'\\\s()]+'|"[^"$`\\\s()]+")$/.test(n.text) &&
    t?.type === "heredoc_body" &&
    t.children.length === 0 &&
    s?.type === "heredoc_end" &&
    s.text === n.text.slice(1, -1) &&
    !e.children.some((i) => i.type === "ERROR") &&
    e.text.slice(
      e.text.indexOf(`
`) + 1,
    ) ===
      t.text + s.text &&
    G8s(r.type, t.text, s.text)
  )
    return t;
  return;
}
function H(e, r) {
  if ((e.asked & r) === 0) (e.asked |= r), (e.answers |= e.ports.readSwitches(r, e.src));
  return (e.answers & r) !== 0;
}
import { AsyncLocalStorage as Rr } from "async_hooks";
var kr = "tengu_tingly_pearl";
function z8s() {
  return Ir(kr, !0);
}
var He = new Rr();
async function VPn(e, r) {
  let n = { off: e, fired: !1 };
  return { result: await He.run(n, r), fired: n.fired };
}
function UZt(e) {
  return He.run({ off: !0, fired: !1 }, e);
}
function qPn() {
  return He.getStore()?.off === !0;
}
function e6r() {
  let e = He.getStore();
  if (e) e.fired = !0;
}
var wr = "tengu_calm_nautilus";
function tn() {
  return Ir(wr, !0);
}
import { AsyncLocalStorage as nn } from "async_hooks";
var vr = "tengu_sturdy_lantern",
  Nr = "bot_protected_tengu_splendid_melody",
  Or = "bot_protected_tengu_reflective_marble",
  Ar = "bot_protected_tengu_adaptive_robin",
  ot = new nn();
function xze(e) {
  return ot.run(!0, e);
}
function rn() {
  return Ir(Or, !0);
}
function xsd() {
  return Ir(Ar, !0);
}
function Psd() {
  return ot.getStore() !== !0 && Ir(vr, !0);
}
var at = new nn();
async function rka(e) {
  let r = {};
  return { result: await at.run(r, e), ...r };
}
function K8s() {
  return at.getStore() !== void 0;
}
function zbt(e) {
  return sn(e.misreading);
}
function t6r(e) {
  return sn(pt(e) ? "pattern_flag" : void 0);
}
function sn(e) {
  if (e === void 0 || ot.getStore() === !0 || !Ir(Nr, !0)) return;
  let r = at.getStore();
  if (r === void 0) return e;
  r.misreading ??= e;
  return;
}
var Dr = ie | oe | ae | ce | j | ue;
function on(e) {
  return (e.asked & ~Dr) !== 0;
}
function poo(e, r) {
  let n = 0;
  if ((e & ie) !== 0 && z8s() && !qPn()) n |= ie;
  if ((e & oe) !== 0 && tn()) n |= oe;
  if ((e & ae) !== 0 && Lt()) n |= ae;
  if ((e & ce) !== 0 && B8e(r)) n |= ce;
  if ((e & le) !== 0 && J4r()) n |= le;
  if ((e & he) !== 0 && B8s() && J4r()) n |= he;
  if ((e & xe) !== 0 && qe()) n |= xe;
  if ((e & me) !== 0 && ht() && !qPn()) n |= me;
  if ((e & j) !== 0 && rn()) n |= j;
  if ((e & ue) !== 0 && bt()) n |= ue;
  return n;
}
var $r = {
    now: () => performance.now(),
    readSwitches: (e, r) => poo(e, r),
    noteKeywordAfterPrefixFired: () => e6r(),
  },
  Mr = { parse: Wr },
  Cr = 64,
  Br = 1e4,
  Fr = 32000,
  re = se(new Map(), (e) => e.clear());
function y_() {
  return Mr;
}
function Wr(e, r) {
  if (r !== void 0 || e.length > Br) {
    let i = ct(e, r);
    return (lt(i.root, i), i.root);
  }
  let n = re.get(e);
  if (n !== void 0 && n.switches.answers === poo(n.switches.asked, e)) {
    if (n.root.keywordAfterPrefix) e6r();
    return (lt(n.root, n.switches), n.root);
  }
  re.delete(e);
  let t = ct(e);
  if (t.timedOut) t = ct(e);
  let s = t.root;
  if ((lt(s, t), s !== null)) {
    let i = e.length;
    for (let a of re.keys()) i += a.length;
    for (let a of re.keys()) {
      if (re.size < Cr && i <= Fr) break;
      re.delete(a), (i -= a.length);
    }
    re.set(e, { root: s, switches: { asked: t.asked, answers: t.answers } });
  }
  return s;
}
function ct(e, r) {
  return qka(() => Bt(e, r, $r));
}
function lt(e, r) {
  if (e === null || on(r)) W8s();
}
export {
  q4r,
  Jba,
  Y4r,
  foo,
  Rsd,
  B8s,
  j8s,
  W8s,
  X4r,
  Qba,
  J4r,
  Zba,
  eka,
  tka,
  nka,
  B8e,
  $Zt,
  G8s,
  Q4r,
  Z4r,
  oka,
  z8s,
  VPn,
  UZt,
  qPn,
  e6r,
  xze,
  xsd,
  Psd,
  rka,
  K8s,
  zbt,
  t6r,
  poo,
  y_,
};
