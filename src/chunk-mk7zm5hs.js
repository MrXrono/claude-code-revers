// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { xsd, zbt, y_ } from "/$bunfs/root/chunk-ckpg1crf.js";
import {
  H8e,
  LZt,
  Vit,
  n$t,
  NZt,
  oqo,
  U4r,
  M8s,
  B4r,
  j4r,
  D8s,
  z4r,
  Wbt,
  o$t,
} from "/$bunfs/root/chunk-ant09e1p.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
function qzo(e) {
  return NZt.test(e) || eto(e);
}
function eto(e) {
  return Vit.test(e) || n$t.test(e) || oqo.test(e) || B4r.test(e) || j4r.test(e) || D8s.test(e);
}
function gQt(e) {
  return e.type === "ERROR" || e.children.some(gQt);
}
var T = new Set(["program", "list", "pipeline"]),
  A = new Set([
    "&&",
    "||",
    "|",
    ";",
    "&",
    "|&",
    `
`,
  ]),
  WC = 1e4,
  K = 65536,
  j = 16,
  q = 128;
function ik(e) {
  if (!e) return [];
  if (e.length > WC) return [e];
  let t = y_().parse(e);
  if (!t) return [e];
  let r = [],
    n = (i) => {
      if (A.has(i.type) || i.type === "comment") return;
      if (i.type === "redirected_statement") {
        for (let s of i.children) if (!s.type.endsWith("_redirect")) n(s);
        return;
      }
      if (T.has(i.type)) {
        for (let s of i.children) n(s);
        return;
      }
      r.push(i.text);
    };
  return (n(t.type === "ERROR" && t.children[0]?.type === "program" ? t.children[0] : t), r);
}
function R(e) {
  switch (e.type) {
    case "ERROR":
      return !0;
    case "heredoc_redirect":
      if (
        !e.children.some((t) => t.type === "heredoc_body") ||
        (E(e) && /(?:^|[^\\])(?:\\\\)*`/.test(e.text))
      )
        return !0;
      break;
    case "heredoc_start":
      if (e.text.includes("$")) return !0;
      break;
    case "subscript":
      if (/\$\((?!\([^()]*\)\))|`|\$\{[ \t\n|]|\[.*\[/s.test(e.text)) return !0;
      return e.children.some((t) => t.type !== "word" && R(t));
    case "word":
      if (U4r.test(e.text)) return !0;
      break;
    case "regex":
    case "extglob_pattern":
      if (/(?:^|[^\\])(?:\\\\)*(?:`|\$\((?!\([^()]*\)\))|\$\{[ \t\n|]|[<>]\()/.test(e.text))
        return !0;
      break;
  }
  return e.children.some(R);
}
function iga(e) {
  return R(e) || Yzo(e, { unparsedBodyOverruns: !0 }) === null;
}
function aga(e) {
  if (e.length > WC) return !0;
  let t = y_().parse(e);
  return t?.type !== "program" || X(t).isAndGated;
}
var V = new Set(["exec", "exit", "set", "setopt", "trap"]),
  J = new Set(["<<", "<<-", "heredoc_start", "heredoc_body", "heredoc_end", "file_redirect"]),
  ee = 200;
function G(e) {
  switch (e.type) {
    case "command":
      if (e.children.some(({ text: t }) => t.length <= 16 && V.has(t.replace(/[\\'"]/g, ""))))
        return !0;
      break;
    case "heredoc_redirect":
      if (e.children.some((t) => !J.has(t.type))) return !0;
      break;
    case "heredoc_body":
      if (e.text.endsWith("\\\n")) return !0;
      break;
  }
  return e.children.some(G);
}
function lga(e) {
  if (Vit.test(e) || n$t.test(e) || oqo.test(e)) return { unknown: "not_parsed" };
  try {
    let t = y_().parse(e, ee);
    if (t?.type !== "program" || zbt(t) !== void 0 || R(t)) return { unknown: "not_parsed" };
    let { leaf: r, isAndGated: n } = X(t);
    return r === void 0 || n || G(t) ? { unknown: "may_be_another" } : { text: r.text };
  } catch (t) {
    if (t instanceof RangeError) return { unknown: "not_parsed" };
    throw t;
  }
}
function X(e) {
  let t = !1,
    r = e;
  while (r !== void 0 && (T.has(r.type) || r.type === "redirected_statement")) {
    let n = r.children.findLastIndex(
      (i) => !A.has(i.type) && i.type !== "comment" && !i.type.endsWith("_redirect"),
    );
    if (r.type === "list" && r.children[n - 1]?.type === "&&") t = !0;
    r = r.children[n];
  }
  return { leaf: r, isAndGated: t };
}
function yQt(e) {
  if (!e || e.length > WC) return [];
  let t = y_().parse(e);
  return t ? c5s(t) : [];
}
function c5s(e) {
  return Yzo(e) ?? [];
}
function Yzo(e, { unparsedBodyOverruns: t = !1 } = {}) {
  let r = [],
    n = K,
    i = j,
    s = { first: [], second: [] },
    o = !1,
    u = (a) => {
      if (o) return;
      if (a.type === "command") r.push(a.text), (n -= a.text.length);
      let f = m5s(a);
      if (f !== null) (i -= 1), (n -= f.length);
      if (n < 0 || i < 0) {
        o = !0;
        return;
      }
      if (f !== null) {
        let l = y_().parse(f);
        if (l) u(l);
        else if (t) o = !0;
        return;
      }
      p5s(a, s);
      for (let l of a.children) u(l);
    };
  if ((u(e), o)) return null;
  for (let { bodyRoot: a } of u5s(s)) {
    if (a) u(a);
    if (o) break;
  }
  return r;
}
function* u5s(e) {
  for (let t = 0; t < q; t += 1) {
    let r = e.first.shift() ?? e.second.shift();
    if (r === void 0) return;
    yield { body: r, bodyRoot: y_().parse(r) };
  }
}
function H(e, t, r) {
  if (e.type === "backtick_escape_unsupported") r.push({ body: e, quoted: t });
  let n =
    e.type === "string" || (t && e.type === "command_substitution" && e.children[0]?.type === "`");
  for (let i of e.children) H(i, n, r);
}
function te(e, t, r) {
  let n = Buffer.from(e),
    i = "",
    s = 0;
  for (let { body: o, quoted: u } of t)
    (i += n.toString("utf8", s, o.startIndex) + M(o.text, u ? r : "%")), (s = o.endIndex);
  return i + n.toString("utf8", s);
}
function dga(e, t) {
  let r = [];
  if ((H(t, !1, r), r.length === 0 || r.some(({ body: n }) => /\\[`$\\]/.test(n.text)))) return [];
  return C(['"', "%"].map((n) => te(e, r, n))).map((n) => ({ line: n, lineRoot: y_().parse(n) }));
}
function f5s(e, t = !1, r = { parsesLeft: q }) {
  let n = F(e),
    i = r.parsesLeft > 0 ? n : [];
  r.parsesLeft -= i.length;
  let s = i.flatMap((o) => y_().parse(o) ?? []);
  return (
    (t && (s.length < n.length || r.parsesLeft < 0)) ||
    (i.length > 0 && !/\\[`$\\]/.test(e.text) && U(s, (o) => o.type === "ERROR") === i.length) ||
    [...e.children, ...s].some((o) => f5s(o, t, r))
  );
}
function p5s(e, t) {
  let [r, n] = F(e);
  if (r !== void 0) t.first.push(r);
  if (n !== void 0) t.second.push(n);
}
function F(e) {
  if (e.type !== "backtick_escape_unsupported") return [];
  return C(['\\"', '"'].map((t) => M(e.text, t)));
}
function M(e, t) {
  return e.replace(/\\([`$\\\n"])/g, (r, n) =>
    n ===
    `
`
      ? ""
      : n === '"'
        ? t
        : n,
  );
}
function m5s(e) {
  if (e.type !== "expansion" && e.type !== "ERROR") return null;
  let t = e.text;
  if (!/^\$\{[ \t\n|]/.test(t)) return null;
  let r = t.endsWith("}") ? t.length - 1 : t.length;
  return t.slice(2, r).trim().replace(/^\|/, "").replace(/;$/, "").trim();
}
function _Qt(e) {
  if (!e || e.length > WC) return null;
  let t = y_().parse(e);
  if (!t) return null;
  return Z(t);
}
function BKr(e) {
  if (!e || e.length > WC) return null;
  let t = y_().parse(e);
  if (!t) return null;
  if (gQt(t) || z4r(t) !== null || Y(t) || Q(t) || h5s(e)) return null;
  if (e.includes("`")) return null;
  let r = Z(t);
  if (r === null) return null;
  let n = xsd();
  return r.some((i) => oe(i, n)) ? null : r;
}
var D = /(?<!\$)\{|(?<=[$\\]\$)\{|\$'|\$"/,
  re = /[;&|<>\n]/,
  ne = /(?:^|[ \t])[-/]/,
  ie = /[()]/;
function se(e) {
  let t = e.search(/(?<!\$)\{|(?<=[$\\]\$)\{/);
  return t === -1 || /['"\\]/.test(e.slice(t));
}
function oe(e, t) {
  if (D.test(e) && I(e)) return !0;
  let r = e.replace(/['"\\]/g, ""),
    n = o$t(t ? e.replace(/\$(?=['"\\])/g, "_") : e);
  if (D.test(n) && (re.test(n) || ie.test(n) || (ne.test(r) && se(e)))) return !0;
  if (v.test(e) || ce(e)) return !0;
  let i = Wbt(e).replace(ue, "");
  if (!t || !(i.includes("${") || ae.test(i))) return !1;
  for (let { index: s } of e.matchAll(/\$\{/g)) if (((P.lastIndex = s + 2), !P.test(e))) return !0;
  return v.test(r);
}
var S = String.raw`(?:[A-Za-z_]\w*(?:\[(?:-?\d+|[@*])\])?|\d+|[@*#?$-])`,
  ue = /\$\{\w+\}(?!\[|:[a-zA-Z&])/g,
  ae = /\$[#+^=~]*(?:\w+|[@*?!-])\[/,
  P = new RegExp(
    [
      String.raw`#?${S}\}`,
      String.raw`${S}(?::[-+?]|[-+?#%/^,])`,
      String.raw`${S}:(?: ?-?\d+(?:: ?-?\d+)?|: ?-?\d+)\}`,
      String.raw`!\}`,
      String.raw`[A-Za-z_]\w*:?=\d+\}`,
    ].join("|"),
    "y",
  ),
  v = /\$\(|`|<\(|>\(|\$\[|\$\{[ \t\n|]/;
function ce(e) {
  let t;
  for (let r = 0; r < e.length; r++) {
    let n = e.charAt(r);
    if (t !== void 0) {
      if (t === '"' && n === "\\") r++;
      else if (n === t) t = void 0;
      continue;
    }
    if (n === "\\") {
      r++;
      continue;
    }
    if (n === "'" || n === '"') {
      t = n;
      continue;
    }
    if (n === "$" && e[r + 1] === '"') return !0;
  }
  return !1;
}
var le = new Set(["file_descriptor", "number", ">&", "<&"]);
function Q(e) {
  if (e.type.endsWith("_redirect")) {
    if (!fe(e)) return !0;
  }
  return e.children.some(Q);
}
function fe(e) {
  let t = e.children.map((n) => n.type);
  if (
    !(
      (t.length === 2 && t[0] !== "file_descriptor") ||
      (t.length === 3 && t[0] === "file_descriptor")
    )
  )
    return !1;
  return e.children.every((n) => {
    if (!le.has(n.type) || n.children.length !== 0) return !1;
    return n.type === "number" || n.type === "file_descriptor" ? /^\d+$/.test(n.text) : !0;
  });
}
function Z(e) {
  let t = [],
    r = !0,
    n = (i) => {
      if (!r) return;
      if (A.has(i.type) || i.type === "comment") return;
      if (i.type === "redirected_statement") {
        for (let s of i.children) {
          if (s.type.endsWith("_redirect")) {
            if (b(s)) {
              r = !1;
              return;
            }
            continue;
          }
          n(s);
        }
        return;
      }
      if (T.has(i.type)) {
        for (let s of i.children) n(s);
        return;
      }
      if (i.type === "negated_command") {
        for (let s of i.children) if (s.type !== "!") n(s);
        return;
      }
      if (i.type === "command" || i.type === "variable_assignment") {
        if (b(i)) {
          r = !1;
          return;
        }
        t.push(i.text);
        return;
      }
      r = !1;
    };
  return (n(e), r ? t : null);
}
function b(e) {
  let t = e.type === "command" || e.type === "variable_assignment";
  for (let r of e.children) {
    if (r.type === "subshell" && t) return !0;
    if (b(r)) return !0;
  }
  return !1;
}
function h5s(e) {
  if (!e) return !1;
  if (e.length > WC) return !0;
  let t = y_().parse(e);
  if (!t) return !0;
  let r = !1,
    n = (i) => {
      if (r) return;
      if (i.type === "expansion" && i.text.includes("(")) {
        r = !0;
        return;
      }
      for (let s of i.children) n(s);
    };
  return (n(t), r);
}
function sD(e) {
  if (!e || e.length > WC) return [];
  let t = y_().parse(e);
  if (!t) return [];
  let r = H8e(t, null);
  if (!r) return [];
  return LZt(r);
}
var N = new Set([
  "command_substitution",
  "process_substitution",
  "expansion",
  "simple_expansion",
  "arithmetic_expansion",
]);
function w(e) {
  if (N.has(e.type)) return !0;
  return e.children.some(w);
}
var de = new Set([
  "command_substitution",
  "process_substitution",
  "arithmetic_expansion",
  "subshell",
]);
function Y(e) {
  if (de.has(e.type)) return !0;
  return e.children.some(Y);
}
var pe = new Set(["ansi_c_string", "translated_string"]);
function O(e) {
  if (pe.has(e.type)) return !0;
  return e.children.some(O);
}
var z = new Set([
  "<",
  ">",
  ">>",
  "<<",
  "<<-",
  "<<<",
  "<&",
  ">&",
  "&>",
  "&>>",
  ">|",
  ">&-",
  "<&-",
  "file_descriptor",
  "heredoc_start",
  "heredoc_body",
  "heredoc_content",
  "heredoc_end",
]);
function k(e) {
  if (e.type.endsWith("_redirect")) {
    let t = e.children.filter((s) => !z.has(s.type)),
      r = e.children.some((s) => s.type === ">&-" || s.type === "<&-"),
      n =
        !r &&
        e.children.some((s) => s.type === ">&" || s.type === "<&") &&
        t.some((s) => y(s).startsWith("-")),
      i = e.type === "heredoc_redirect" || r || n ? 0 : 1;
    if (t.length > i) return !0;
  }
  return e.children.some(k);
}
function E(e) {
  if (e.type === "heredoc_redirect") {
    let r = e.children.find((i) => i.type === "heredoc_start")?.text ?? "";
    if (
      !(
        r.length >= 2 &&
        ((r.startsWith("'") && r.endsWith("'")) || (r.startsWith('"') && r.endsWith('"')))
      ) ||
      r.includes("\\")
    )
      return !0;
  }
  return e.children.some(E);
}
function cga(e, t) {
  if (!e) return !1;
  if (e.length > WC || qzo(e)) return !0;
  let r = y_().parse(e);
  if (!r || gQt(r)) return !0;
  let n = (o) =>
      k(o) ||
      E(o) ||
      w(o) ||
      O(o) ||
      (o.type !== "heredoc_redirect" && I(o.text)) ||
      (o.type !== "heredoc_redirect" &&
        !o.children.every((u) => z.has(u.type) || B(u, /\s/.test(u.text)))) ||
      (o.type !== "heredoc_redirect" &&
        o.children.some((u) => u.type === "word" && u.text.startsWith("="))),
    i = (o) => {
      if (N.has(o.type)) return;
      if (o.type === "command") return o;
      let u;
      for (let a of o.children) {
        if (a.type.endsWith("_redirect")) continue;
        let f = i(a);
        if (f) u = f;
      }
      return u;
    },
    s = (o) => {
      if (N.has(o.type)) return !1;
      if (o.type === "redirected_statement") {
        let u = o.children.find((f) => f.type === "command") ?? i(o),
          a = u ? t(u.text) : !0;
        for (let f of o.children)
          if (f.type.endsWith("_redirect")) {
            if (a && n(f)) return !0;
          } else if (s(f)) return !0;
        return !1;
      }
      if (o.type === "command") {
        let u = t(o.text);
        for (let a of o.children)
          if (a.type.endsWith("_redirect")) {
            if (u && n(a)) return !0;
          } else if (s(a)) return !0;
        return !1;
      }
      if (o.type.endsWith("_redirect")) return n(o);
      return o.children.some(s);
    };
  return s(r);
}
var he = new Set(["word", "string", "raw_string", "number"]),
  _e = /(?:^|[^\\])(?:\\\\)*[;|&<>]/,
  ge = /(?:^|[^\\])(?:\\\\)*\\$/;
function B(e, t = !1) {
  if (e.type === "concatenation") return e.children.every((r) => B(r, t));
  if (e.type === "word") {
    if (U4r.test(e.text)) return !1;
    if (_e.test(e.text) || ge.test(e.text)) return !1;
    if (t && M8s.test(e.text)) return !1;
    return !0;
  }
  if (e.type === "string" || e.type === "raw_string") {
    let r = e.type === "raw_string" ? "'" : '"';
    return e.text.length >= 2 && e.text.startsWith(r) && e.text.endsWith(r);
  }
  return he.has(e.type);
}
function I(e) {
  let t = null,
    r = !1,
    n = !1;
  for (let i = 0; i < e.length; i++) {
    let s = e.charAt(i);
    if (t === "'") {
      if (s === "'") t = null;
      continue;
    }
    if (t === '"') {
      if (s === "\\" && i + 1 < e.length && '$`"\\'.includes(e.charAt(i + 1))) {
        i++;
        continue;
      }
      if (s === "`") return !0;
      if (s === "$" && /[A-Za-z0-9_{(@*#?$!-]/.test(e[i + 1] ?? "")) return !0;
      if (s === '"') t = null;
      continue;
    }
    if (s === "\\") {
      i++;
      continue;
    }
    if (s === "`") return !0;
    if (s === "$" && (e[i + 1] === "'" || e[i + 1] === '"')) return !0;
    if (s === "$" && /[A-Za-z0-9_{(@*#?$!-]/.test(e[i + 1] ?? "")) return !0;
    if (s === "=" && e[i + 1] === "(") return !0;
    if (s === "*" || s === "?" || s === "[") return !0;
    if (s === "'" || s === '"') {
      t = s;
      continue;
    }
    if (
      s ===
      `
`
    )
      return !1;
    if (s === " " || s === "\t") {
      (r = !1), (n = !1);
      continue;
    }
    if (s === "{") {
      r = !0;
      continue;
    }
    if (r && (s === "," || (s === "." && e[i + 1] === "."))) {
      n = !0;
      continue;
    }
    if (s === "}" && r && n) return !0;
  }
  return t !== null;
}
function uga(e) {
  if (!e || e.length > WC) return !0;
  if (qzo(e)) return !0;
  if (I(e)) return !0;
  let t = y_().parse(e);
  if (!t || gQt(t)) return !0;
  let r = t.children.filter((i) => i.type !== "comment");
  if (
    r.length !== 1 ||
    (L(r, 0).type !== "command" &&
      !(
        L(r, 0).type === "redirected_statement" &&
        L(r, 0).children.some((i) => i.type === "command")
      ))
  )
    return !0;
  if (w(t) || O(t) || k(t) || E(t)) return !0;
  let n = H8e(t, null);
  if (!n) return !0;
  for (let i of n.children) {
    if (i.type === "command_name" || i.type === "variable_assignment") continue;
    if (i.type.endsWith("_redirect")) continue;
    if (!B(i, /\s/.test(i.text))) return !0;
  }
  return !1;
}
function y(e) {
  switch (e.type) {
    case "raw_string":
      return e.text.slice(1, -1);
    case "string":
      return e.text.slice(1, -1).replace(/\\([$`"\\\n])/g, (t, r) =>
        r ===
        `
`
          ? ""
          : r,
      );
    case "word":
      return e.text.replace(/\\([\s\S])/g, (t, r) =>
        r ===
        `
`
          ? ""
          : r,
      );
    default:
      return e.text;
  }
}
function Zte(e, t) {
  let r = {
    commandWithoutRedirections: e,
    redirections: [],
    hasDangerousRedirection: !1,
    dangerousRedirectionReason: void 0,
  };
  if (!e || e.length > WC) return r;
  let n = y_().parse(e, t);
  if (!n) return r;
  let i = [],
    s = !1,
    o,
    u = (l) => {
      if (l.type === "file_redirect") {
        let p = null,
          m = !1,
          d = null,
          W = 0;
        for (let c of l.children)
          if (c.type === ">" || c.type === "&>" || c.type === ">|") p = ">";
          else if (c.type === ">>" || c.type === "&>>" || c.type === ">>|") p = ">>";
          else if (c.type === ">&") (p = ">"), (m = !0);
          else if (c.type === "<&") {
            let g = l.children.filter((h) => h !== c && h.type !== "file_descriptor");
            if (g.length > 1 || g.some((h) => y(h).startsWith("-"))) {
              if (((s = !0), o !== "network_device")) o = "shell_expansion";
            }
            return;
          } else if (c.type === ">&-" || c.type === "<&-") {
            if (l.children.filter((h) => h !== c && h.type !== "file_descriptor").length > 0) {
              if (((s = !0), o !== "network_device")) o = "shell_expansion";
            }
            return;
          } else if (c.type === "<") {
            let g = l.children.filter((x) => x !== c && x.type !== "file_descriptor");
            if (g.length > 1) {
              if (((s = !0), o !== "network_device")) o = "shell_expansion";
              return;
            }
            let h = g[0];
            if (h) {
              let x = y(h);
              if (/^\/dev\/(tcp|udp)\//.test(x)) (s = !0), (o = "network_device");
            }
            return;
          } else if (c.type !== "file_descriptor") (d = c), W++;
        if (!p || !d) return;
        if (W > 1) {
          if (((s = !0), o !== "network_device")) o = "shell_expansion";
          return;
        }
        if (m && y(d).startsWith("-")) {
          if (((s = !0), o !== "network_device")) o = "shell_expansion";
          return;
        }
        if (d.type === "number" && d.children.length === 0 && m) return;
        if (
          !(
            (d.type === "word" && d.children.length === 0) ||
            (d.type === "number" && d.children.length === 0) ||
            d.type === "raw_string" ||
            (d.type === "string" &&
              !d.children.some((c) => c.type !== "string_content" && c.type !== '"'))
          )
        ) {
          if (((s = !0), o !== "network_device")) o = "shell_expansion";
          return;
        }
        let _ = y(d);
        if (/^~|[*?[]/.test(_)) {
          if (((s = !0), o !== "network_device")) o = "shell_expansion";
          return;
        }
        if (_.startsWith("!") || _.startsWith("=")) {
          if (((s = !0), o !== "network_device")) o = "shell_expansion";
          return;
        }
        if (m && !/^[A-Za-z0-9./_-]+$/.test(_)) {
          if (((s = !0), o !== "network_device")) o = "shell_expansion";
          return;
        }
        if (/^\/dev\/(tcp|udp)\//.test(_)) {
          (s = !0), (o = "network_device");
          return;
        }
        i.push({ target: _, operator: p });
        return;
      }
      for (let p of l.children) u(p);
    };
  u(n);
  let a = [],
    f = (l) => {
      if (l.type === "comment") return;
      if (l.type === "redirected_statement") {
        for (let p of l.children) if (!p.type.endsWith("_redirect")) f(p);
        return;
      }
      if (T.has(l.type)) {
        for (let p of l.children) f(p);
        return;
      }
      a.push(l.text);
    };
  return (
    f(n.type === "ERROR" && n.children[0]?.type === "program" ? n.children[0] : n),
    {
      commandWithoutRedirections: a.length > 0 ? a.join(" ") : e,
      redirections: i,
      hasDangerousRedirection: s,
      dangerousRedirectionReason: o,
    }
  );
}
export {
  qzo,
  eto,
  gQt,
  WC,
  ik,
  iga,
  aga,
  lga,
  yQt,
  c5s,
  Yzo,
  u5s,
  dga,
  f5s,
  p5s,
  m5s,
  _Qt,
  BKr,
  h5s,
  sD,
  cga,
  uga,
  Zte,
};
