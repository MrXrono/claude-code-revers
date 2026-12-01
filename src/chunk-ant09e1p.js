// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { Qo } from "/$bunfs/root/chunk-8e8ebty4.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Mr } from "/$bunfs/root/chunk-km97xqf9.js";
import { ip } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { Y4r, G8s, Q4r, Z4r, oka, Psd, zbt, t6r, y_ } from "/$bunfs/root/chunk-ckpg1crf.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { homedir as yr } from "os";
import { posix as _r } from "path";
import { isDeepStrictEqual as br } from "util";
function jI(e) {
  return e.replace(/^.*[\\/]/, "").replace(/\.exe$/i, "");
}
function eqo(e) {
  for (let t of [jI(e), e]) {
    if (t.includes("zsh")) return "zsh";
    if (t.includes("bash")) return "bash";
  }
  return;
}
var er = "tengu_warm_sunrise";
function tr() {
  return Ir(er, !0);
}
function C8s(e) {
  return e !== "-rm" || tr();
}
import { AsyncLocalStorage as St } from "async_hooks";
var Tt = 5000,
  Ze = 65536,
  Se = 1e4,
  G = new St(),
  Ue = new St();
async function vsd(e) {
  let t = Ue.getStore() ?? { noted: !1 };
  return { result: await Ue.run(t, e), tooLong: t.noted };
}
function Ge() {
  let e = Ue.getStore();
  if (e !== void 0) e.noted = !0;
}
class Te extends Error {}
function R8s(e) {
  return e instanceof Te;
}
var He = {
  now() {
    let { user: e, system: t } = process.threadCpuUsage?.() ?? process.cpuUsage();
    return (e + t) / 1000;
  },
};
function Esd(e) {
  return G.getStore() === void 0 ? G.run({ left: Tt }, e) : e();
}
async function tqo(e) {
  let t = He.now(),
    n = G.getStore() ?? { left: Tt },
    r = n.until !== void 0;
  n.until ??= t + n.left;
  try {
    return { result: await G.run(n, e), outOfTime: n.outOfTime === !0 };
  } catch (i) {
    if (i instanceof Te) return { outOfTime: !0 };
    throw i;
  } finally {
    if (!r) (n.until = void 0), (n.left -= He.now() - t);
  }
}
function Bba(e = 0) {
  let t = G.getStore();
  if (t?.until !== void 0 && (e > Se || He.now() > t.until)) Ve();
}
function Tsd() {
  return G.getStore()?.until !== void 0;
}
function Asd() {
  let e = G.getStore();
  if (e !== void 0) e.spliced = 0;
  Bba();
}
function Pt(e) {
  let t = e.some(
    ({ argv: n, envVars: r, redirects: i }) =>
      n.some((s) => s.length > Se) ||
      r.some(({ value: s }) => s.length > Se) ||
      i.some(({ target: s }) => s.length > Se),
  );
  if (t) Ge(), Ve();
  return t;
}
function Ve() {
  let e = G.getStore();
  if (e?.until !== void 0) throw ((e.outOfTime = !0), new Te());
}
function $t(e) {
  let t = G.getStore();
  if (t?.until !== void 0) {
    if (((t.spliced = (t.spliced ?? 0) + e), t.spliced > Ze)) Ve();
  }
}
function DZt(e) {
  return /^-[pvV]+$/.test(e) && /[vV]/.test(e);
}
function L8e(e, t) {
  return /^-[a-zA-Z]+$/.test(e) && [...t].some((n) => e.includes(n));
}
function qe(e) {
  return /^[+-][^iEF]*$/.test(e) && /[aA]/.test(e);
}
function Csd(e, t) {
  return /^-[a-z]+$/.test(e) && [...t].some((n) => e.includes(n));
}
var nr = "tengu_vast_puddle",
  rr = "tengu_snappy_tower",
  sr = "tengu_sleepy_hippo";
function Nt() {
  return Ir(nr, !0);
}
function vt() {
  return Ir(rr, !0);
}
function It() {
  return Ir(sr, !0);
}
import { AsyncLocalStorage as ir } from "async_hooks";
var or = "tengu_nested_ripple";
function Ot() {
  return Ir(or, !0);
}
var ee = new ir();
async function jba(e) {
  let t = ee.getStore() ?? { reading: "refuse", refusals: 0 },
    n = t.refusals;
  return [await ee.run(t, e), t.refusals > n ? t.firstReason : void 0];
}
function Lt(e) {
  let t = ee.getStore();
  if (t !== void 0 && t.reading === "refuse") (t.refusals += 1), (t.firstReason ??= e);
}
function GPn(e) {
  return ee.run({ reading: "rule off", refusals: 0 }, e);
}
function Wba(e) {
  return ee.run({ reading: "as bash reads it", refusals: 0 }, e);
}
function Ct() {
  let e = ee.getStore()?.reading;
  return e === "rule off" || e === "as bash reads it";
}
function Pe() {
  return ee.getStore()?.reading === "as bash reads it";
}
var Dt = 1e4,
  ar = new Set(["export", "declare", "typeset", "readonly", "local", "unset", "unsetenv"]),
  lr = new Set(["word", "string", "raw_string", "number"]),
  je = new Set(["command_substitution", "process_substitution"]),
  Ke = new Set(["command", "declaration_command"]);
async function x8s(e) {
  if (!e || e.length > Dt) return null;
  try {
    let t = y_().parse(e);
    if (!t) return null;
    let n = H8e(t, null),
      r = cr(n);
    return { rootNode: t, envVars: r, commandNode: n, originalCommand: e };
  } catch {
    return null;
  }
}
var ck = Symbol("parse-aborted");
async function vB(e) {
  if (!e) return null;
  if (e.length > Dt)
    return (l("tengu_tree_sitter_parse_abort", { cmdLength: e.length, panic: !1 }), ck);
  try {
    let t = y_().parse(e);
    if (t === null)
      return (l("tengu_tree_sitter_parse_abort", { cmdLength: e.length, panic: !1 }), ck);
    return t;
  } catch {
    return (l("tengu_tree_sitter_parse_abort", { cmdLength: e.length, panic: !0 }), ck);
  }
}
function H8e(e, t) {
  let { type: n, children: r } = e;
  if (Ke.has(n)) return e;
  if (n === "variable_assignment" && t)
    return t.children.find((i) => Ke.has(i.type) && i.startIndex > e.startIndex) ?? null;
  if (n === "pipeline") {
    for (let i of r) {
      let s = H8e(i, e);
      if (s) return s;
    }
    return null;
  }
  if (n === "redirected_statement") return r.find((i) => Ke.has(i.type)) ?? null;
  for (let i of r) {
    let s = H8e(i, e);
    if (s) return s;
  }
  return null;
}
function cr(e) {
  if (!e || e.type !== "command") return [];
  let t = [];
  for (let n of e.children)
    if (n.type === "variable_assignment") t.push(n.text);
    else if (n.type === "command_name" || n.type === "word") break;
  return t;
}
function LZt(e) {
  if (e.type === "declaration_command") {
    let r = e.children[0];
    return r && ar.has(r.text) ? [r.text] : [];
  }
  let t = [],
    n = !1;
  for (let r of e.children) {
    if (r.type === "variable_assignment") continue;
    if (r.type === "command_name" || (!n && r.type === "word")) {
      n = !0;
      let i = r.children[0] ?? r;
      if (i.type === "concatenation")
        t.push(i.children.some((s) => je.has(s.type)) ? i.text : i.children.map($e).join(""));
      else t.push($e(i));
      continue;
    }
    if (lr.has(r.type)) t.push($e(r));
    else if (r.type === "concatenation") {
      if (r.children.some((i) => je.has(i.type))) break;
      t.push(r.children.map($e).join(""));
    } else if (je.has(r.type)) break;
  }
  return t;
}
function $e(e) {
  if (e.type === "word") return e.text.replace(/\\(.)/g, "$1");
  return ur(e.text);
}
function ur(e) {
  return e.length >= 2 && ((e[0] === '"' && e.at(-1) === '"') || (e[0] === "'" && e.at(-1) === "'"))
    ? e.slice(1, -1)
    : e;
}
import { AsyncLocalStorage as fr } from "async_hooks";
var Ye = new fr();
async function Gba(e, t) {
  let n = { accepted: e, refused: !1 };
  return { result: await Ye.run(n, t), refused: n.refused };
}
function F4r(e) {
  return Ye.run({ accepted: !0, refused: !1 }, e);
}
function _ne() {
  let e = Ye.getStore();
  if (e === void 0) return !0;
  return ((e.refused = !0), !e.accepted);
}
var dr = "bot_protected_tengu_reflective_ember";
function zba() {
  return Ir(dr, !0);
}
function HZt() {
  return zba() && _ne();
}
function Wt(e, t) {
  let n = Qe(e, t, "line"),
    r = n.search(hr);
  return (r !== -1 && zt.test(n.slice(r + 2))) || Ft(e, t, !1);
}
var Xe = "\x03",
  pr = "\x02",
  hr = /[$<>]\((?!\(?\x03)/,
  zt =
    /(?:^|[ \t\n;&|()<>])(?:#|(?:case|esac)(?=$|[ \t\n;&|()<>]))|(?:^|[^<])(?:<<(?![<\x02])|<<<+[<\x02])|\$(?=$|[ \t\n;&|)<>])/;
function Ft(e, t, n) {
  let r = e.children[0]?.type;
  if (e.type === "process_substitution" || (e.type === "command_substitution" && r === "$(")) {
    let s = Qe(e, t, "substitution");
    if (n || zt.test(s.slice(2, -1)) || !Mt(s.slice(1))) return !0;
  } else if (r === "$((" && !Mt(Qe(e, t, "substitution").slice(1))) return !0;
  let i =
    n ||
    e.type === "arithmetic_expansion" ||
    e.type === "c_style_for_statement" ||
    r === "((" ||
    (e.type === "string" &&
      e.children.some((s, o) => s.type === "$" && e.children[o + 1]?.text.startsWith("[")));
  return e.children.some((s) => Ft(s, t, i));
}
function Mt(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++)
    if (e[n] === "(") t++;
    else if (e[n] === ")" && --t === 0) return n === e.length - 1;
  return !1;
}
function Qe(e, t, n) {
  let r = "",
    i = e.startIndex,
    s = Bt(e, n).sort((o, a) => o.start - a.start);
  for (let o of s) if (o.start >= i) (r += t.toString("latin1", i, o.start) + o.left), (i = o.end);
  return (r + t.toString("latin1", i, e.endIndex)).replace(/\\([^])/g, (o, a) =>
    a ===
    `
`
      ? ""
      : a === " " || a === "\t"
        ? a
        : "_",
  );
}
function Bt(e, t) {
  return e.children.flatMap((n) => {
    let r = mr(n, t);
    return r === null ? Bt(n, t) : [{ start: n.startIndex, end: n.endIndex, left: r }];
  });
}
function mr(e, t) {
  switch (e.type) {
    case "raw_string":
      return "''";
    case "string":
      return '""';
    case "ansi_c_string":
      return "$''";
    case "simple_expansion":
      return "$x";
    case "comment":
      return " #";
    case "heredoc_body":
      return t === "line" ? " " : null;
    case "heredoc_redirect":
      return t === "substitution" && gr(e) ? "<<" + pr : null;
    case "command_substitution":
      return e.children[0]?.type === "$(" ? "$(" + Xe + ")" : "``";
    case "process_substitution":
      return e.text.charAt(0) + "(" + Xe + ")";
    case "arithmetic_expansion":
      return e.children[0]?.type === "$((" ? "$((" + Xe + "))" : null;
    default:
      return null;
  }
}
function gr(e) {
  let [t, n, r, i] = e.children;
  if (
    !t ||
    !n ||
    !r ||
    !i ||
    (t.type !== "<<" && t.type !== "<<-") ||
    n.type !== "heredoc_start" ||
    !/^(?:(?!(?:case|esac)$)\w+|'[^'\\\s()]+'|"[^"$`\\\s()]+")$/.test(n.text) ||
    r.type !== "heredoc_body" ||
    r.startIndex !== n.endIndex + 1 ||
    i.type !== "heredoc_end"
  )
    return !1;
  return G8s(t.type, r.text, i.text);
}
var xr = "tengu_staged_pumpkin";
function re() {
  return Ir(xr, !0);
}
var an = '"(?:\\$PWD|\\$\\(pwd\\))',
  Kba = new RegExp(`${an}/`),
  P8s = new RegExp(`^${an}(/[^"$\`\\\\\\n]*)"$`),
  yt = new Set(["program", "list", "pipeline", "redirected_statement"]),
  Re = new Set([
    "&&",
    "||",
    "|",
    ";",
    "&",
    "|&",
    `
`,
  ]),
  ln = new Set([
    "command",
    "pipeline",
    "list",
    "negated_command",
    "declaration_command",
    "unset_command",
  ]),
  Rr = new Set(["test_command", "redirected_statement"]),
  Vse = "__CMDSUB_OUTPUT__",
  C = "__TRACKED_VAR__",
  kr = new Set(["file_redirect", "herestring_redirect", "heredoc_redirect"]),
  D = "__UNCERTAIN_VAR__";
function xi(e) {
  return e.includes(Vse) || e.includes(C) || e.includes(D);
}
function O8s(e) {
  let t = [Vse, C, D].find((n) => e.startsWith(n));
  return t === void 0 ? void 0 : e.slice(t.length);
}
function nqo(e) {
  let t = [Vse, C, D].map((n) => e.indexOf(n));
  return e.slice(0, Math.min(...t.filter((n) => n !== -1), e.length));
}
function S4(e) {
  return e.replaceAll(Vse, "$(\u2026)").replaceAll(C, "${\u2026}");
}
function _Pe(e) {
  return e.replaceAll(Vse, "").replaceAll(C, "");
}
function $4r(e, t) {
  return t.kind === "simple" && t.declarationPrefixes === void 0
    ? t.commands
    : e.commands.map((n) => ({ ...n, argv: n.argv.map(_Pe) }));
}
var W = 0,
  Le = 0,
  V = 0,
  Er = /["`\\]/;
function wr(e, t) {
  return (
    t > 0 &&
    e[t - 1] ===
      `
`
  );
}
function Vba(e) {
  if (e.includes(C) || e.includes(D)) return !0;
  let t = e.indexOf(Vse);
  while (t !== -1) {
    if (!wr(e, t)) return !0;
    t = e.indexOf(Vse, t + Vse.length);
  }
  return !1;
}
function qba(e) {
  return e.startsWith(Vse) || e.startsWith(C) || e.startsWith(D);
}
var Ut = /[ \t\n*?[]/,
  Ar = /^-[ioe]$/,
  Sr = /^-[ioe]./,
  Tr = /^--(input|output|error)=/,
  Ht = new Set([
    "BASHOPTS",
    "BASH_VERSINFO",
    "EUID",
    "PPID",
    "SHELLOPTS",
    "UID",
    "FUNCNAME",
    "GROUPS",
    "BASH_ARGC",
    "BASH_ARGV",
    "BASH_LINENO",
    "BASH_SOURCE",
    "BASHPID",
  ]),
  st = new Set([
    "HOME",
    "PWD",
    "OLDPWD",
    "USER",
    "LOGNAME",
    "SHELL",
    "PATH",
    "HOSTNAME",
    "UID",
    "EUID",
    "PPID",
    "RANDOM",
    "SECONDS",
    "LINENO",
    "TMPDIR",
    "BASH_VERSION",
    "BASHPID",
    "SHLVL",
    "HISTFILE",
    "IFS",
  ]),
  Pr = new Set(["?", "$", "!", "#", "0", "-"]),
  $r = new Set([
    "command_substitution",
    "process_substitution",
    "expansion",
    "simple_expansion",
    "brace_expression",
    "subshell",
    "compound_statement",
    "for_statement",
    "while_statement",
    "until_statement",
    "if_statement",
    "case_statement",
    "function_definition",
    "test_command",
    "ansi_c_string",
    "translated_string",
    "herestring_redirect",
    "heredoc_redirect",
  ]),
  Nr = [...$r];
function I8s(e) {
  if (!e) return -2;
  if (e === "ERROR") return -1;
  let t = Nr.indexOf(e);
  return t >= 0 ? t + 1 : 0;
}
var it = {
    ">": ">",
    ">>": ">>",
    "<": "<",
    ">&": ">&",
    "<&": "<&",
    ">|": ">|",
    "&>": "&>",
    "&>>": "&>>",
    "<<<": "<<<",
  },
  aoo = {
    test: (e) =>
      e.split(/\s/).some((t) => {
        let n = t.indexOf("{"),
          r = t.lastIndexOf("}"),
          i = n < 0 || r < n ? "" : t.slice(n + 1, r);
        return i.includes(",") || i.includes("..");
      }),
  },
  ot = /\{[^{]*\\}/,
  at = /\{[^{}]*\\\{/,
  Vit = /[\x00-\x08\x0B-\x1F\x7F]/,
  n$t = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/,
  jbt = /[\u00A0\u1680\u2000-\u200B\u2028\u2029\u202F\u205F\u3000\uFEFF]/,
  NZt = /\\[ \t]/,
  oqo = /(?:^|[^ \t\\])(?:\\\\)*\\\n|[ \t](?:\\\\)+\\\n|\\[ \t]\\\n/,
  vr = new RegExp(`${NZt.source}|${oqo.source}`),
  Or = /\\[ \t\n]/,
  U4r = /(?:^|[^\\])(?:\\\\)*(?:[`$]|[<>=]\()/,
  M8s = /(?:^|[^\\])(?:\\\\)*['"]/,
  B4r = /~\[/,
  j4r = /(?:^|[\s;&|])=[a-zA-Z_]/,
  D8s = /<\d*-\d*>/,
  Lr = /\{[^{}]*['"]/,
  lt = /[*?[]/;
function N8e(e) {
  if (!lt.test(e)) return !1;
  let t = !1,
    n = !1,
    r = !1,
    i = !0,
    s = 0;
  while (s < e.length) {
    let o = e.charAt(s);
    if (r)
      if (o === "\\" && (e[s + 1] === "`" || e[s + 1] === "\\" || e[s + 1] === "$")) s += 2;
      else {
        if (o === "`") r = !1;
        s++;
      }
    else if (t) {
      if (o === "'") t = !1;
      s++;
    } else if (n)
      if (o === "\\" && (e[s + 1] === '"' || e[s + 1] === "\\" || e[s + 1] === "`")) s += 2;
      else if (o === "`") (r = !0), s++;
      else {
        if (o === '"') n = !1;
        s++;
      }
    else if (o === "\\" && s + 1 < e.length) {
      if (
        e[s + 1] !==
        `
`
      )
        i = !1;
      s += 2;
    } else if (o === "#" && i) {
      while (
        s < e.length &&
        e[s] !==
          `
`
      )
        s++;
      i = !0;
    } else if (o === "`") (r = !0), (i = !1), s++;
    else {
      if (o === "*" || o === "?" || o === "[") return !0;
      if (o === "'") t = !0;
      else if (o === '"') n = !0;
      (i =
        o === " " ||
        o === "\t" ||
        o ===
          `
` ||
        o === ";" ||
        o === "|" ||
        o === "&" ||
        o === "(" ||
        o === ")" ||
        o === "<" ||
        o === ">"),
        s++;
    }
  }
  return !1;
}
var Cr = /[*?]|\[[^[\]]*\]/;
function Ne(e) {
  return Cr.test(e);
}
function F8e(e) {
  let t = e.argvUnquotedGlob;
  if (e.carveOutMayDesyncQuoteScan === !0 || (t === void 0 && e.argv.some(xi)))
    return (
      e.argv.some(Ne) || e.redirects.some((r) => r.op !== "<<" && r.op !== "<<<" && Ne(r.target))
    );
  if (t === void 0) return !1;
  if (t.length !== e.argv.length) return e.argv.some(Ne);
  return e.argv.some((r, i) => Ne(r) && (t[i] === !0 || xi(r)));
}
function cn(e) {
  let t = e.lastIndexOf("{");
  if (t === -1) return e;
  let n = [],
    r = !1,
    i = !1,
    s = !1,
    o = !0,
    a = 0;
  while (a <= t) {
    let m = e.charAt(a);
    if (s)
      if (m === "\\" && (e[a + 1] === "`" || e[a + 1] === "\\" || e[a + 1] === "$")) a += 2;
      else {
        if (m === "`") s = !1;
        else if (m === "{") n.push(a);
        a++;
      }
    else if (r) {
      if (m === "'") r = !1;
      else if (m === "{") n.push(a);
      a++;
    } else if (i)
      if (m === "\\" && (e[a + 1] === '"' || e[a + 1] === "\\" || e[a + 1] === "`")) a += 2;
      else if (m === "`") (s = !0), a++;
      else {
        if (m === '"') i = !1;
        else if (m === "{") n.push(a);
        a++;
      }
    else if (m === "\\" && a + 1 < e.length) {
      if (
        e[a + 1] !==
        `
`
      )
        o = !1;
      a += 2;
    } else if (m === "#" && o) {
      while (
        a < e.length &&
        e[a] !==
          `
`
      )
        a++;
      o = !0;
    } else if (m === "`") (s = !0), (o = !1), a++;
    else {
      if (m === "'") r = !0;
      else if (m === '"') i = !0;
      (o =
        m === " " ||
        m === "\t" ||
        m ===
          `
` ||
        m === ";" ||
        m === "|" ||
        m === "&" ||
        m === "(" ||
        m === ")" ||
        m === "<" ||
        m === ">"),
        a++;
    }
  }
  let u = "",
    d = 0;
  for (let m of n) (u += `${e.slice(d, m)} `), (d = m + 1);
  return u + e.slice(d);
}
var Zt = String.fromCharCode(36);
function Be(e, t) {
  if (e.type === t) return !0;
  for (let n of e.children) if (n && Be(n, t)) return !0;
  return !1;
}
async function Db(e, t = {}) {
  if (e === "") return { kind: "simple", commands: [], bareAssignmentNames: [] };
  let n = await vB(e);
  if (n === null) return { kind: "simple", commands: [], bareAssignmentNames: [] };
  let r = w4(e, n, t);
  if (n !== ck && (r.kind === "simple" || r.nodeType !== void 0)) return { ...r, tree: n };
  return r;
}
function W4r(e, t) {
  let n = (i) => Array.from({ length: e }, (s, o) => i(o));
  if (e <= 3)
    return {
      readings: Array.from({ length: 2 ** e }, (i, s) =>
        n((o) => Math.floor(s / 2 ** o) % 2 === 1),
      ),
      exhaustive: !0,
    };
  let r = [n(() => !1), n(() => !0)];
  for (let i = 0; e <= 8 && i < e; i++) r.push(n((s) => s === i));
  if (t?.length === e && !r.some((i) => i.every((s, o) => s === t[o]))) r.push([...t]);
  return { readings: r, exhaustive: !1 };
}
function w4(e, t, n = {}) {
  let r = Dr(e, t, n);
  if (r.kind !== "simple") t6r(e);
  return r;
}
function Dr(e, t, n) {
  let r = Gt(e, t, n, "first");
  if (r.kind === "simple" && Pt(r.commands) && t !== ck) return Fn(t);
  let i = t === ck ? void 0 : zbt(t);
  if (i !== void 0 && r.kind === "simple")
    return { kind: "too-complex", reason: Q4r[i], differential: !0 };
  if (r.kind === "simple" && n.readsDivergentShapes !== !0 && t !== ck && loo(e, t))
    return {
      kind: "too-complex",
      reason: "A nested command in this command can't be checked before it runs",
      differential: !0,
      divergentShape: !0,
      keepsRemovalVerdict: !0,
    };
  return r.kind === "simple" && r.hasLoop === !0 && vt() && !br(r, Gt(e, t, n, "later"))
    ? { ...r, laterLoopPassesDiffer: !0 }
    : r;
}
function loo(e, t) {
  return e.includes("(") && Psd() && Wt(t, Buffer.from(e, "utf8"));
}
function Gt(
  e,
  t,
  {
    plainUnquotedHeredocs: n = !1,
    declarationPrefix: r,
    readsDivergentShapes: i = !1,
    unsetPidEmpty: s = !1,
    passesEscapedBlanks: o = !1,
  },
  a,
) {
  if (n$t.test(e))
    return { kind: "too-complex", reason: "Contains lone surrogate", differential: !0 };
  if (Vit.test(e))
    return { kind: "too-complex", reason: "Contains control characters", differential: !0 };
  if (jbt.test(e))
    return { kind: "too-complex", reason: "Contains Unicode whitespace", differential: !0 };
  if (Or.test(e) && (o ? oqo : vr).test(e))
    return {
      kind: "too-complex",
      reason: "Contains backslash-escaped whitespace",
      differential: !0,
    };
  if (B4r.test(e))
    return {
      kind: "too-complex",
      reason: "Contains zsh ~[ dynamic directory syntax",
      differential: !0,
    };
  if (j4r.test(e))
    return { kind: "too-complex", reason: "Contains zsh =cmd equals expansion", differential: !0 };
  if (D8s.test(e))
    return {
      kind: "too-complex",
      reason: "Contains zsh <N-M> numeric-range glob",
      differential: !0,
    };
  if (Lr.test(cn(e)))
    return {
      kind: "too-complex",
      reason: "Contains brace with quote character (expansion obfuscation)",
      differential: !0,
    };
  if (e.trim() === "") return { kind: "simple", commands: [], bareAssignmentNames: [] };
  if (t === ck)
    return {
      kind: "too-complex",
      reason: "Parser aborted (timeout, resource limit, or over-length)",
      nodeType: "PARSE_ABORT",
    };
  for (let S of ["backtick_body_empty", "backtick_body_overrun", "backtick_escape_unsupported"])
    if (Be(t, S))
      return {
        kind: "too-complex",
        reason:
          S === "backtick_body_empty"
            ? "empty backtick substitution \u2014 bash joins the surrounding words, so the parsed command boundaries cannot be trusted"
            : "backtick substitution scan could not be trusted (" +
              S +
              ") \u2014 the parsed bytes may differ from what bash executes",
        differential: !0,
      };
  let d = Buffer.from(e, "utf8");
  {
    let S = hn(t, d, 0);
    if (S) return S;
  }
  {
    let S = mn(t);
    if (S) return S;
  }
  let m = (S) => S === 32 || S === 9 || S === 10 || S === 13 || S === 59 || S === 38,
    _ = (S, ne) => {
      let Z = S;
      while (Z < ne) {
        let At = d[Z];
        if (m(At)) Z++;
        else if (At === 92 && (d[Z + 1] === 10 || (d[Z + 1] === 13 && d[Z + 2] === 10)))
          Z += d[Z + 1] === 13 ? 3 : 2;
        else break;
      }
      return Z;
    },
    h = t.children
      .filter((S) => S !== null)
      .map((S) => [S.startIndex, S.endIndex])
      .sort((S, ne) => S[0] - ne[0]),
    f = 0;
  for (let [S, ne] of h) {
    if (_(f, S) < S)
      return { kind: "too-complex", reason: "Parser skipped input between top-level statements" };
    if (ne > f) f = ne;
  }
  if (_(f, d.length) < d.length)
    return { kind: "too-complex", reason: "Parser did not consume trailing input" };
  {
    let S = $n(t, d);
    if (S !== null)
      return {
        kind: "too-complex",
        reason: `Redirect uses ${bt(S)} fd-variable assignment \u2014 modifies shell variable as side effect`,
      };
  }
  {
    let S = Nn(t);
    if (S) return S;
  }
  let c = i ? null : un(t);
  if (c !== null)
    return {
      kind: "too-complex",
      reason: c,
      nodeType: "ERROR",
      differential: !0,
      divergentShape: !0,
    };
  let x = ce,
    p = I,
    g = K,
    b = me,
    y = q,
    w = X,
    R = H,
    T = Y,
    k = be,
    N = Q,
    M = j;
  j = !1;
  let Vn = le;
  le = !1;
  let qn = ge;
  ge = !1;
  let jn = pe;
  pe = !1;
  let Kn = xe;
  xe = s;
  let Yn = ye;
  ye = 0;
  let Xn = _e,
    Qn = te,
    Jn = J;
  (_e = a === "later"),
    (te = null),
    (J = 0),
    (ce = n),
    (I = i),
    (K = !1),
    (me = e.length * fs),
    (q = r),
    (X = 0),
    (H = new Map()),
    (Y = !1),
    (be = new Set()),
    (Q = void 0);
  let v;
  try {
    if (((v = qr(t)), j && v.kind === "simple")) v = { ...v, usesAssignedValue: !0 };
    if (le && v.kind === "simple") v = { ...v, forWordMayReachNetwork: !0 };
    if (pe && v.kind === "simple") v = { ...v, readsUnsetPid: !0 };
    if (Y && v.kind === "simple")
      v = {
        kind: "too-complex",
        reason:
          "A variable set in front of a declaration inside a branch or loop can't be checked before it runs",
      };
    let S = os();
    if (r === void 0 && S !== void 0)
      v = { ...v, declarationPrefixes: S.length, declarationPrefixBashKeeps: S };
    if (r !== void 0 && v.kind === "simple" && as() !== r.length)
      v = {
        kind: "too-complex",
        reason:
          "The variables set in front of declarations in this command can't be checked before it runs",
      };
    if (K) v = { ...v, uncertainWrite: !0 };
  } finally {
    (ce = x),
      (I = p),
      (K = g),
      (me = b),
      (q = y),
      (X = w),
      (H = R),
      (Y = T),
      (be = k),
      (Q = N),
      (j = M),
      (le = Vn),
      (ge = qn),
      (pe = jn),
      (xe = Kn),
      (ye = Yn),
      (_e = Xn),
      (te = Qn),
      (J = Jn);
  }
  if (v.kind === "too-complex" && v.nodeType !== "ERROR" && (fn(t) || dn(t)))
    return { ...v, nodeType: "ERROR" };
  return v;
}
function un(e) {
  if (e.children.length === 0)
    return e.startIndex === e.endIndex && !e.type.startsWith("heredoc_") ? "Parse error" : null;
  for (let t of e.children) {
    let n = t === null ? null : un(t);
    if (n !== null) return n;
  }
  return e.type === "test_command" && e.children[0]?.type === "[" && !/^\[[ \t]/.test(e.text)
    ? "[ glued to the next word names another command"
    : null;
}
function fn(e) {
  if (e.type === "ERROR" && (e.text.startsWith("${") || pn(e.text))) return !0;
  for (let t of e.children) if (t && fn(t)) return !0;
  return !1;
}
function dn(e) {
  let t = e.children;
  for (let n = 0; n < t.length; n++) {
    let r = t[n];
    if (!r) continue;
    if (
      r.type === "simple_expansion" &&
      r.children.some((i) => i?.type === "special_variable_name" && i.text === "#")
    ) {
      let i = "";
      for (let o = n + 1; o < t.length; o++) {
        let a = t[o]?.text ?? "";
        if (((i += a), !/^[\w\u0080-\uffff]*$/.test(a))) break;
      }
      let s = /^[\w\u0080-\uffff]*(?=\[|:[a-zA-Z&])/.exec(i);
      if (s && /[\u0080-\uffff]/.test(s[0])) return !0;
    }
    if (dn(r)) return !0;
  }
  return !1;
}
function pn(e) {
  return /^\$[#^=~+]*[\w\u0080-\uffff]+$/.test(e) && /[\u0080-\uffff]/.test(e);
}
function hn(e, t, n) {
  for (let r of e.children) {
    if (!r) continue;
    let i = r.startIndex - 1 - n;
    if (r.type === "comment" && i >= 0 && (t[i] === 41 || t[i] === 40))
      return {
        kind: "too-complex",
        reason:
          "comment glued to a paren \u2014 bash reads `)#\u2026` and `(#\u2026` as a comment, but zsh reads a keyword- or word-glued `(\u2026)` as a glob group whose `#\u2026` text is word content that executes",
        differential: !0,
      };
    let s = hn(r, t, n);
    if (s) return s;
  }
  for (let r of e.children) {
    if (!r) continue;
    if (r.type === "case_item" && !r.children.some((i) => i !== void 0 && i.type === ")") && _n(r))
      return {
        kind: "too-complex",
        reason:
          "`case` pattern group holds a comment \u2014 bash reads no comment inside a pattern list, but zsh reads the group as one glob word and expands its contents",
        differential: !0,
      };
    if (r.type === "function" && !e.children.some((i) => i !== void 0 && i.type === "(")) {
      let i = e.children[1],
        s = e.children.find((a) => a !== void 0 && a.type === "redirected_statement")?.children[0],
        o =
          e.children.find((a) => a !== void 0 && a.type === "subshell") ??
          (s?.type === "subshell" ? s : void 0);
      if (i !== void 0 && o !== void 0 && Gr(t, i.endIndex - n, o.startIndex - n))
        return {
          kind: "too-complex",
          reason:
            "`function` with a parenthesised body and no `()` \u2014 bash reads a subshell body, but zsh reads one glob-group word and expands its contents",
          differential: !0,
        };
    }
    if (Wr.has(r.type) && t[r.endIndex - n] === 40)
      return {
        kind: "too-complex",
        reason: `\`${r.type}\` glued to a paren \u2014 bash reads a keyword and a subshell, but zsh reads one glob-group word and expands its contents`,
        differential: !0,
      };
  }
  return null;
}
var Wr = new Set(["if", "elif", "else", "while", "until", "case"]);
function mn(e) {
  if (e.type === "declaration_command" || e.type === "unset_command") {
    if (
      e.type === "declaration_command" &&
      e.children.some(
        (s) =>
          s !== void 0 &&
          (/^(?:export|readonly)$/.test(e.children[0]?.text ?? "") ? Fr : _t).test(F(s.text)),
      ) &&
      !ae(e)
    )
      return {
        kind: "too-complex",
        reason: `${e.children[0]?.text ?? "declare"} with a flag that changes assignment semantics and an operand it would evaluate`,
        differential: !0,
      };
    let t =
        e.type === "unset_command" ||
        /^(?:declare|typeset|local|export)$/.test(e.children[0]?.text ?? ""),
      n = /^(?:declare|typeset|local)$/.test(e.children[0]?.text ?? ""),
      r = e.children.some((s) => s !== void 0 && /^[-+][A-Za-z]*[fF]/.test(F(s.text))),
      i;
    for (let [s, o] of e.children.entries()) {
      if (!o) continue;
      if (s > 1 && i !== void 0 && o.type !== "variable_assignment" && o.startIndex === i.endIndex)
        return {
          kind: "too-complex",
          reason: `${e.children[0]?.text ?? e.type} operand '${i.text}${o.text}' is split across adjacent quoted segments \u2014 the shell joins them into one word the analyzer cannot verify`,
          differential: !0,
        };
      if (s > 0 && o.type === "ansi_c_string" && /^\$'[-+]/.test(o.text))
        return {
          kind: "too-complex",
          reason: `${e.children[0]?.text ?? e.type} flag ${o.text} \u2014 a $'\u2026' flag word the shell decodes`,
          differential: !0,
        };
      if (s > 0 && !/^[-+]/.test(F(o.text))) {
        let a =
          o.type === "word" ||
          o.type === "raw_string" ||
          o.type === "concatenation" ||
          o.type === "variable_name" ||
          o.type === "number";
        if (o.type === "ansi_c_string" && (t || e.children[0]?.text === "readonly"))
          return {
            kind: "too-complex",
            reason: `${e.children[0]?.text ?? e.type} operand ${o.text} \u2014 a $'\u2026' word the shell decodes, which may carry a subscript the parser cannot read`,
            differential: !0,
          };
        if (n) {
          if (!Me(o, r))
            return {
              kind: "too-complex",
              reason: `${e.children[0]?.text ?? "declare"} operand '${o.text}' is not a plain NAME with an inert value \u2014 the shell may re-parse it as a subscript, an expanded name or a compound assignment`,
              differential: !0,
            };
          i = o;
          continue;
        }
        let u = ie(o.text),
          d = /^['"]?[A-Za-z_]\w*=/.test(o.text),
          m = a
            ? (t && u.includes("[")) ||
              (d ? u.slice(1).includes("\\") : o.text.slice(1).includes("\\"))
            : o.type === "string" && (d ? u.includes("\\") : o.text.includes("\\")),
          _ = o.type === "variable_assignment" && /['\\]/.test(ie(o.text)),
          h = a && t && /^['"]?\$/.test(u) && /[[`'"]/.test(o.text);
        if (m || _ || h)
          return {
            kind: "too-complex",
            reason: `${e.children[0]?.text ?? e.type} operand '${o.text}' carries a subscript or escape the shell evaluates \u2014 the parser read it as literal text`,
            differential: !0,
          };
        if (
          o.type === "variable_name"
            ? !(fe.test(o.text) || (r && Ce.test(o.text)))
            : (o.type === "word" ||
                o.type === "concatenation" ||
                o.type === "raw_string" ||
                (o.type === "string" && ie(o.text) !== o.text)) &&
              !Vt(o.text, r, e.children[0]?.text === "readonly")
        )
          return {
            kind: "too-complex",
            reason: `${e.children[0]?.text ?? e.type} operand '${o.text}' is not a plain variable name \u2014 the shell expands or matches it before assigning`,
            differential: !0,
          };
      }
      i = o;
    }
  }
  if (e.type === "command") {
    let t = e.children.find((i) => i !== void 0 && i.type === "command_name"),
      n = t === void 0 ? -1 : e.children.indexOf(t),
      r = e.children.filter((i, s) => i !== void 0 && s > n && i.type !== "command_name");
    if (t !== void 0) {
      if (De(t) && r.some((d) => !/^[-+]/.test(F(d.text))))
        return {
          kind: "too-complex",
          reason: `command head ${t.text} \u2014 a $'\u2026' word the shell decodes before looking the command up`,
          differential: !0,
        };
      let i = et(t.text),
        s = r,
        o = !1,
        a = !1;
      while (L8s.test(i) && s.length > 0) {
        o = !0;
        while (s.length > 0 && /^-/.test(F(L(s, 0).text))) {
          let d = F(L(s, 0).text);
          if (i === "command" && /^-[pP]*[vV]/.test(d)) a = !0;
          s = s.slice(i === "exec" && /^-[cl]*a$/.test(d) ? 2 : 1);
        }
        if (!a && s.length > 0 && De(s[0]) && s.slice(1).some((d) => !/^[-+]/.test(F(d.text))))
          return {
            kind: "too-complex",
            reason: `command head ${L(s, 0).text} after ${i} \u2014 a $'\u2026' word the shell decodes before looking the command up`,
            differential: !0,
          };
        (i = s.length > 0 ? et(L(s, 0).text) : ""), (s = s.slice(1));
      }
      let u = o || et(t.text) !== t.text || G4r.test(t.text);
      if (!a && u && G4r.test(i)) {
        let d = i === "integer" || i === "float",
          m = { ...e, children: [t, ...(d ? [{ ...t, text: "-i" }] : []), ...s] },
          _ = s
            .map((p) => F(p.text))
            .filter((p) => /^[-+]/.test(p))
            .join(""),
          h =
            d ||
            (/^(?:declare|typeset|local|private)$/.test(i) && zr.test(_)) ||
            (/^(?:export|readonly)$/.test(i) && Br.test(_)),
          f = s.filter((p) => !/^[-+]/.test(F(p.text))),
          c = /[fF]/.test(_),
          x = (h && !ae(m)) || s.some((p) => p.type === "ansi_c_string" && /^\$'[-+]/.test(p.text));
        if (/^(?:declare|typeset|local|integer|float|private)$/.test(i))
          x ||= f.some((p) => !Me(p, c));
        else
          x ||= f.some((p) => {
            if (p.type === "ansi_c_string") return !0;
            let g = ie(p.text);
            return (
              /[\\'"]/.test(g.replace(/^['"]/, "").replace(/['"]$/, "")) ||
              (i !== "readonly" && g.includes("[")) ||
              /^['"]?\$/.test(g) ||
              ((p.type === "word" ||
                p.type === "concatenation" ||
                p.type === "raw_string" ||
                (p.type === "string" && ie(p.text) !== p.text)) &&
                !Vt(p.text, c, i === "readonly"))
            );
          });
        if (x)
          return {
            kind: "too-complex",
            reason: `${i} spelled '${o ? `${t.text} \u2026` : t.text}' with an operand the shell would evaluate \u2014 the parser did not read this as a declaration`,
            differential: !0,
          };
      }
    }
  }
  for (let t of e.children) {
    if (!t) continue;
    let n = mn(t);
    if (n) return n;
  }
  return null;
}
var L8s = /^(?:builtin|command|exec|time|coproc|noglob|nocorrect|-)$/,
  G4r = /^(?:declare|typeset|local|export|readonly|unset|integer|float|private)$/,
  _t = /^[-+].*[nialuAEFLRZ]/,
  zr = /[nialuAEFLRZ]/,
  Fr = /^[-+].*[aAiluEFLRZ]/,
  Br = /[aAiluEFLRZ]/,
  Je = { assigning: /^[-+][rtx]+$/, listing: /^(?:-[fgprtxU]+|\+[grtx]+)$/ },
  Ur = new Map([
    ["declare", Je],
    ["typeset", Je],
    ["local", { assigning: Je.assigning, listing: /^-[fprtx]+$/ }],
    ["export", { listing: /^-[aAfnp]+$/ }],
    ["readonly", { listing: /^-[aAfpx]+$/ }],
  ]);
function gn(e, t) {
  let n = Ur.get(e),
    r = new Set(),
    i = e === "readonly",
    s = !1,
    o;
  for (let a of t)
    if (!/^[-+]/.test(a)) {
      if (o !== void 0 && a.includes("="))
        return `${e} ${o} with an assignment \u2014 not every supported bash and zsh assigns under that option, so the value cannot be statically verified`;
      let u = a.replace(/\+?=.*/s, "");
      if (i && a.includes("=") && r.has(u))
        return `${e} names '${S4(u)}' twice \u2014 the first makes it read-only, so bash does not carry out the second`;
      r.add(u), (s = !0);
    } else if (s)
      return `${e} word '${S4(a)}' comes after the options \u2014 the shell reads it as a name, which it cannot be, and bash and zsh go on from that error differently`;
    else if (a === "--") s = !0;
    else if (n?.assigning?.test(a)) i ||= /^-.*r/.test(a);
    else if (n?.listing.test(a)) o ??= a;
    else
      return `${e} option '${S4(a)}' is not one bash and zsh are both known to accept \u2014 a shell that rejects it assigns nothing, so the names it declares cannot be statically verified`;
  return null;
}
function xn(e, t) {
  let n = t.filter((r) => !/^[-+]/.test(r));
  if (e === "local" && n.some((r) => r.includes("=")))
    return "'local' outside a function \u2014 bash refuses that and assigns nothing, so the value cannot be statically verified";
  if ((e === "export" || e === "readonly") && n.length > 0 && t.some(qe))
    return `'${e}' gives a name the array attribute \u2014 zsh empties a value it held and bash keeps it, so it cannot be statically verified`;
  return null;
}
var fe = /^[A-Za-z_][A-Za-z0-9_]*$/,
  Ce = /^[A-Za-z_][\w.:-]*$/;
function Vt(e, t, n = !1) {
  let r = ie(e),
    i = e[0];
  if (i === "'" || i === '"') {
    if (((r = r.slice(1)), r.endsWith(i))) r = r.slice(0, -1);
  } else if (/^\\[A-Za-z_]/.test(r)) r = r.slice(1);
  if (n && (i === "'" || i === '"')) {
    let s = e.indexOf("["),
      o = e.indexOf(i, 1);
    if (s > 0 && o > s) r = r.replace(/\[[\s\S]*$/, "");
  }
  return ((r = r.replace(/\+$/, "")), fe.test(r) || (t && Ce.test(r)));
}
function De(e) {
  return e.type === "ansi_c_string" || e.children.some((t) => t !== void 0 && De(t));
}
function et(e) {
  return e.replace(/\$(['"])/g, "$1").replace(/["'\\]/g, "");
}
var Hr = new Set([
    "command_substitution",
    "process_substitution",
    "arithmetic_expansion",
    "expansion",
    "simple_expansion",
  ]),
  ct = "$_";
function Zr(e) {
  let t = [],
    n = (o) => {
      for (let a of o.children) {
        if (!a) continue;
        if (Hr.has(a.type)) t.push([a.startIndex - e.startIndex, a.endIndex - e.startIndex]);
        else n(a);
      }
    };
  if ((n(e), t.length === 0)) return e.text;
  t.sort((o, a) => o[0] - a[0]);
  let r = Buffer.from(e.text, "utf8"),
    i = "",
    s = 0;
  for (let [o, a] of t) {
    if (o < s || a > r.length) return e.text;
    (i += r.subarray(s, o).toString("utf8") + ct), (s = a);
  }
  return i + r.subarray(s).toString("utf8");
}
function yn(e) {
  if (e.type === "expansion" && e.text.replace(/\$\(\(?|[<>]\(/g, "").includes("(")) return !0;
  return e.children.some((t) => t !== void 0 && yn(t));
}
function Me(e, t) {
  if (e.type === "number" || /^\d+$/.test(e.text)) return !0;
  let n = Zr(e);
  if (e.type !== "raw_string" && e.type !== "string" && aoo.test(cn(n))) return !1;
  let r = /^['"]/.test(n) ? n.slice(1) : n,
    i = r.indexOf("="),
    s = (i < 0 ? r : r.slice(0, i)).replace(/\+$/, "");
  if (!(t ? /^[A-Za-z_][\w.:-]*['"]?$/ : /^[A-Za-z_]\w*['"]?$/).test(s)) return !1;
  if (i < 0) return !0;
  if (
    e.children.find((d, m) => d !== void 0 && m >= 2 && d.type !== "=" && d.type !== "+=")?.type ===
    "array"
  )
    return !0;
  if (De(e) || /\$'./.test(n)) return !1;
  if (yn(e)) return !1;
  let u = r.slice(i + 1);
  for (;;)
    if (/^[\\'"]/.test(u)) u = u.slice(1);
    else if (/^\$['"]/.test(u)) u = u.slice(2);
    else if (u.startsWith(ct)) u = u.slice(ct.length);
    else break;
  return !u.startsWith("(");
}
function ie(e) {
  let t = 0,
    n = null,
    r = e[0] === "'" || e[0] === '"' ? e[0] : null;
  for (let i = r === null ? 0 : 1; i < e.length; i += 1) {
    let s = e[i];
    if (n !== null) {
      if (s === n) n = null;
    } else if ((s === "'" || s === '"') && s !== r) n = s;
    else if (s === "[") t += 1;
    else if (s === "]" && t > 0) t -= 1;
    else if (s === "=" && t === 0) return e.slice(0, i);
  }
  return e;
}
function _n(e) {
  return e.children.some((t) => t !== void 0 && (t.type === "comment" || _n(t)));
}
function Gr(e, t, n) {
  let r = t;
  while (r < n) {
    let i = e[r];
    if (i === 32 || i === 9) r += 1;
    else if (i === 92 && e[r + 1] === 10) r += 2;
    else return !1;
  }
  return !0;
}
function ae(e) {
  let t = e.children
      .map((i) => (i === void 0 ? "" : F(i.text)))
      .filter((i) => /^[-+]/.test(i))
      .join(""),
    r = /[iEF]/.test(t)
      ? /^[A-Za-z_][\w.-]*=(?:(['"]?)[0-9+\-*\/% ().]*\1|\([0-9+\-*\/% ().\s]*\))$/
      : /^[A-Za-z_][\w.-]*(?:\+?=(?:(['"]?)[\w.\/ -]*\1|\([\w\s.\/-]*\)))?$/;
  return e.children.every((i, s) => {
    if (!i || s === 0 || /^[-+]/.test(F(i.text))) return !0;
    return r.test(i.text);
  });
}
function F(e) {
  let t = /^\$?(['"])([-+][^'"]*)\1$/.exec(e);
  if (t) return t[2];
  return /^\\[-+]/.test(e) ? e.slice(1) : e;
}
var bn = new Set(["for_statement", "while_statement"]),
  Vr = 5;
function qt(e) {
  return bn.has(e.type) && ip();
}
function qr(e) {
  let t = z4r(e);
  if (t) return t;
  let n = [],
    r = new Map(),
    i = [],
    s = O(e, n, r, i, !1, !0);
  if (s) return s;
  let o = [...bn].some((u) => Be(e, u)),
    a = o ? void 0 : n.at(-1);
  for (let u of I ? [] : n) {
    let [d = "", ...m] = u.argv,
      _ = Un(d, m) ?? (u === a ? null : xn(d, m));
    if (_ !== null)
      return {
        kind: "too-complex",
        reason: _,
        divergentShape: !0,
        ...(u.argvUnquotedGlob === void 0 && { nodeType: "declaration_command" }),
      };
  }
  return { kind: "simple", commands: n, bareAssignmentNames: i, hasLoop: o };
}
function jr(e, t, n, r) {
  return !t
    .subarray(n.endIndex - e.startIndex, r.startIndex - e.startIndex)
    .toString("utf8")
    .replace(/\\\r?\n/g, "")
    .includes(`
`);
}
var Kr = new Set([
    "command",
    "variable_assignment",
    "variable_assignments",
    "list",
    "pipeline",
    "redirected_statement",
    "negated_command",
    "declaration_command",
    "unset_command",
    "test_command",
    "subshell",
    "compound_statement",
    "if_statement",
    "while_statement",
    "for_statement",
    "case_statement",
    "function_definition",
    "ERROR",
  ]),
  Yr = new Set(["negated_command", "if_statement", "while_statement", "for_statement", "subshell"]);
function z4r(e) {
  let t = null,
    n;
  for (let r of e.children) {
    if (!r) continue;
    if (Kr.has(r.type)) {
      if (t !== null) {
        let s = r;
        while (yt.has(s.type)) {
          let o = s.children.find((a) => a != null);
          if (!o) break;
          s = o;
        }
        if (Yr.has(s.type) && jr(e, (n ??= Buffer.from(e.text, "utf8")), t, s))
          return {
            kind: "too-complex",
            reason:
              s.type === "subshell"
                ? "`(\u2026)` group directly follows a statement or word on the same line \u2014 bash rejects the line, but zsh reads the glued `(\u2026)` as a glob-group word and expands what follows it"
                : "statement directly follows another statement on the same line \u2014 bash reads the text as one command (`!` and shell keywords are plain words after an assignment), not two statements",
            differential: !0,
          };
      }
      t = r;
    } else t = null;
    let i = z4r(r);
    if (i) return i;
  }
  return null;
}
function O(e, t, n, r, i = !1, s = !1) {
  if (e.type === "command") {
    let o = ds(e, [], t, n, r);
    if (o.kind !== "simple") return o;
    if (s) for (let a of o.commands) a.andChainOperand = !0;
    return (t.push(...o.commands), null);
  }
  if (e.type === "redirected_statement") return es(e, t, n, r, i, s);
  if (e.type === "comment") return null;
  if (yt.has(e.type)) {
    let o = e.type === "pipeline",
      a = t.length,
      u = !1;
    if (!o) {
      for (let f of e.children)
        if (f && (f.type === "||" || f.type === "&")) {
          u = !0;
          break;
        }
    }
    let d = u ? new Map(n) : null,
      m = o ? new Map(n) : n,
      _ = null,
      h =
        s &&
        (e.type === "program"
          ? U(e.children, (f) => f && f.type !== "comment") === 1
          : e.type === "list" && !e.children.some((f) => f && Re.has(f.type) && f.type !== "&&"));
    for (let f of e.children) {
      if (!f) continue;
      if (Re.has(f.type)) {
        if (
          ((ge ||= f.type === "&"),
          f.type === "||" || f.type === "|" || f.type === "|&" || f.type === "&")
        )
          if (f.type === "||") {
            if (((_ ??= new Set()), J === 0)) for (let p of n.keys()) _.add(p);
            let x = d ?? n;
            m = new Map(x);
            for (let [p, g] of n) if (x.get(p) !== g) P(m, p);
            for (let p of x.keys()) if (!n.has(p)) P(m, p);
          } else m = new Map(d ?? n);
        else if (_ !== null) {
          for (let x of _) P(n, x);
          (_ = null), (m = n);
        }
        continue;
      }
      let c = O(f, t, m, r, e.type === "program", h);
      if (c) return c;
      if (_ !== null && J > 0) se(n, m);
    }
    if (_ !== null) for (let f of _) P(n, f);
    if (o) {
      if ((se(n, m), t.length === a)) oe(t, e);
    }
    return null;
  }
  if (e.type === "negated_command") {
    let o = t.length;
    for (let a of e.children) {
      if (!a) continue;
      if (a.type === "!") continue;
      let u = O(a, t, n, r);
      if (u) return u;
    }
    if (t.length === o) oe(t, e);
    return null;
  }
  if (e.type === "declaration_command") {
    let o = t.length,
      a = e.children.some((g) => g !== null && ue(g)),
      u = (g, b) => {
        if (!a) return null;
        let y = n.get(g),
          w = o === 0 && !xi(b),
          R = y !== void 0 && !xi(y);
        return w || R
          ? we(
              `'${g}' is assigned by a declaration carrying an expansion that can fail at runtime, which assigns nothing when it fails \u2014 its value cannot be statically verified`,
            )
          : null;
      },
      d = V,
      m = new Map(n),
      _ = !1,
      h = !1,
      f = !1,
      c = [],
      x = -1;
    for (let g of e.children) {
      if (!g) continue;
      let b = g.startIndex === x;
      switch (((x = g.endIndex), g.type)) {
        case "export":
        case "local":
        case "readonly":
        case "declare":
        case "typeset":
          c.push(g.text);
          break;
        case "word":
        case "number":
        case "raw_string":
        case "string":
        case "concatenation": {
          if (b)
            return {
              kind: "too-complex",
              reason: `${c[0] ?? "declaration"} operand is split across adjacent quoted segments \u2014 the shell joins them into one word the analyzer cannot verify`,
              differential: !0,
            };
          let y = B(g, t, m, r);
          if (typeof y !== "string") return y;
          if (/^[+-].*m/.test(y))
            return {
              kind: "too-complex",
              reason: `${c[0]} flag ${y} \u2014 zsh -m/+m pattern-assigns every matching variable; cannot statically model target set`,
              nodeType: "declaration_command",
            };
          if (c[0] === "declare" || c[0] === "typeset" || c[0] === "local" || c[0] === "readonly") {
            if (/^[+-].*f/.test(y)) _ = !0;
            if (/^[+-].*[uU]/.test(y)) h = !0;
            if (_ && h)
              return {
                kind: "too-complex",
                reason: `${c[0]} with both -f and -u/-U flags \u2014 zsh marks a function for autoload (synonym of 'autoload'), creating a function from file contents at call time`,
                nodeType: "declaration_command",
              };
          }
          if ((c[0] === "declare" || c[0] === "typeset" || c[0] === "local") && _t.test(y))
            return {
              kind: "too-complex",
              reason: `declare flag ${y} changes assignment semantics (nameref/integer/float/array/width-truncation/case-conversion)`,
              ...(ae(e) ? { nodeType: "declaration_command" } : { differential: !0 }),
            };
          if ((c[0] === "export" || c[0] === "readonly") && qe(y) && !ae(e))
            return {
              kind: "too-complex",
              reason: `${c[0]} flag ${y} with an operand bash would evaluate as a compound array assignment`,
              differential: !0,
            };
          if ((c[0] === "export" || c[0] === "readonly") && /^[+-].*[iluEFLRZ]/.test(y))
            return {
              kind: "too-complex",
              reason: `${c[0]} flag ${y} \u2014 zsh bin_typeset mathevals (-i/-E/-F), width-truncates (-L/-R/-Z), or case-converts (-l/-u) the assigned value`,
              ...(ae(e) ? { nodeType: "declaration_command" } : { differential: !0 }),
            };
          if (/^[+-].*T/.test(y))
            return {
              kind: "too-complex",
              reason: `${c[0]} -T creates a user-defined zsh tied pair \u2014 tracked literals for its operands are unreliable`,
              nodeType: "declaration_command",
            };
          if (
            (c[0] === "declare" || c[0] === "typeset" || c[0] === "local" || c[0] === "export") &&
            y[0] !== "-" &&
            /^[^=]*\[/.test(y)
          )
            return {
              kind: "too-complex",
              reason: `${c[0]} positional '${y}' contains array subscript \u2014 zsh/bash evaluate $(cmd) in subscripts`,
              differential: !0,
            };
          if (
            (c[0] === "declare" || c[0] === "typeset" || c[0] === "local") &&
            !/^[-+]/.test(y) &&
            !Me(
              g,
              c.some((w) => /^[-+][A-Za-z]*[fF]/.test(w)),
            )
          )
            return {
              kind: "too-complex",
              reason: `${c[0]} operand '${g.text}' is not a plain NAME with an inert value \u2014 the shell may re-parse it as a subscript, an expanded name or a compound assignment`,
              differential: !0,
            };
          if (y[0] !== "-") {
            let w = y.indexOf("=");
            if (w > 0) {
              let R = y.slice(0, w);
              if (/^[A-Za-z_][A-Za-z0-9_]*\+?$/.test(R)) {
                let T = R.endsWith("+");
                f ||= T;
                let k = T ? R.slice(0, -1) : R,
                  N = u(k, y.slice(w + 1));
                if (N) return N;
                rt(n, { name: k, value: y.slice(w + 1), isAppend: T }, o > 0), r.push(k);
              }
            }
          }
          c.push(y);
          break;
        }
        case "variable_assignment": {
          if (
            (c[0] === "declare" || c[0] === "typeset" || c[0] === "local") &&
            !Me(
              g,
              c.some((R) => /^[-+][A-Za-z]*[fF]/.test(R)),
            )
          )
            return {
              kind: "too-complex",
              reason: `${c[0]} operand '${g.text}' is not a plain NAME with an inert value \u2014 the shell may re-parse it as a subscript, an expanded name or a compound assignment`,
              differential: !0,
            };
          let y = mt(g, t, m, r);
          if ("kind" in y) return y;
          let w = u(y.name, y.value);
          if (w) return w;
          rt(n, y, o > 0), (f ||= y.isAppend), r.push(y.name), c.push(`${y.name}=${y.value}`);
          break;
        }
        case "variable_name": {
          let y = g.text;
          if (
            (c[0] === "declare" || c[0] === "typeset" || c[0] === "local" || c[0] === "export") &&
            y[0] !== "-" &&
            /^[^=]*\[/.test(y)
          )
            return {
              kind: "too-complex",
              reason: `${c[0]} positional '${y}' contains array subscript \u2014 backslash-escaped form de-escapes to [$(cmd)] at runtime`,
              differential: !0,
            };
          let w = c.some((R) => /^-[A-Za-z]*[fF]/.test(R));
          if (!fe.test(y) && !(w && Ce.test(y)))
            return {
              kind: "too-complex",
              reason: `${c[0]} operand '${y}' is not a plain variable name \u2014 the shell may turn it into an assignment the parser did not see`,
              differential: !0,
            };
          c.push(y);
          break;
        }
        case "ansi_c_string":
          return {
            kind: "too-complex",
            reason: `${c[0] ?? "declaration"} operand ${g.text} \u2014 a $'\u2026' word the shell decodes, which may carry a subscript the parser cannot read`,
            differential: !0,
          };
        default:
          return A(g);
      }
    }
    let p = gn(c[0] ?? "", c.slice(1));
    if (p !== null && !I)
      return {
        kind: "too-complex",
        reason: p,
        divergentShape: !0,
        ...(ae(e) && { nodeType: "declaration_command" }),
      };
    return (
      t.push({
        argv: c,
        envVars: [],
        redirects: [],
        text: e.text,
        hasUnquotedGlob: N8e(e.text),
        carveOutMayDesyncQuoteScan: V !== d,
        ...(f && { operandAppends: f }),
      }),
      null
    );
  }
  if (e.type === "variable_assignment") {
    let o = t.length,
      a = mt(e, t, n, r);
    if ("kind" in a) return a;
    if (iqo(a.name))
      return {
        kind: "too-complex",
        reason: `${a.name} assignment alters command lookup/execution for subsequent commands`,
        nodeType: "variable_assignment",
      };
    if (Gn(a.name, a.value))
      return {
        kind: "too-complex",
        reason: `${a.name} has integer attribute \u2014 assignment arith-evals RHS, which can execute subscript command substitution or abort/diverge at runtime`,
        nodeType: "variable_assignment",
      };
    if ((rt(n, a, o > 0), r.push(a.name), t.length === o && (ue(e) || Ht.has(a.name)))) oe(t, e);
    return null;
  }
  if (e.type === "for_statement") {
    if (qt(e)) return A(e);
    let o = en(e, t, n, r);
    if ("kind" in o) return o;
    let a = null,
      u = null,
      d = t.length,
      m = !1;
    for (let f of e.children) {
      if (!f) continue;
      if (f.type === "variable_name") a = f.text;
      else if (f.type === "do_group") u = f;
      else if (f.type === "select")
        return {
          kind: "too-complex",
          reason: "select statement reads stdin into $REPLY; cannot statically model",
          nodeType: "for_statement",
        };
      else if (f.type === "for" || f.type === "in" || f.type === ";") continue;
      else if (f.type === "command_substitution") {
        let c = kt(f, t, n, r);
        if (c) return c;
        le ||= Kt(Vse);
      } else {
        let c = B(f, t, n, r);
        if (typeof c !== "string") return c;
        if (((le ||= !ns.has(f.type) && Kt(c)), ue(f))) m = !0;
        else if ((N8e(f.text) || ze(f)) && Nt()) m = !0;
      }
    }
    if (a === null || u === null) return A(e);
    if (
      a === "PS4" ||
      a === "IFS" ||
      Ht.has(a) ||
      a === "BASH_ARGV0" ||
      iqo(a) ||
      wt.has(a) ||
      st.has(a) ||
      Mn.has(a)
    )
      return {
        kind: "too-complex",
        reason: `${a} as loop variable bypasses assignment validation`,
        nodeType: "for_statement",
      };
    let _ = n.get(a);
    if (_ !== void 0 && !xi(_))
      return {
        kind: "too-complex",
        reason: `for-loop variable '${a}' would overwrite tracked literal ${JSON.stringify(_.slice(0, 40))}; post-loop value cannot be statically determined`,
        nodeType: "for_statement",
      };
    n.delete(a), r.push(a);
    let h = new Map(n);
    nt(h, u);
    for (let f of o) P(h, f);
    h.delete(a);
    for (let f of u.children) {
      if (!f) continue;
      if (f.type === "do" || f.type === "done" || f.type === ";") continue;
      let c = O(f, t, h, r);
      if (c) return c;
    }
    if ((se(n, h), m && t.length === d)) oe(t, e);
    return null;
  }
  if (e.type === "if_statement" || e.type === "while_statement") {
    if (qt(e)) return A(e);
    let o = null,
      a = null;
    if (e.type === "while_statement") {
      let d = en(e, t, n, r);
      if ("kind" in d) return d;
      (o = new Set(n.keys())), (a = new Map(n)), nt(n, e);
      for (let m of d) P(n, m), P(a, m);
    }
    let u = !1;
    for (let d of e.children) {
      if (!d) continue;
      if (
        d.type === "if" ||
        d.type === "fi" ||
        d.type === "else" ||
        d.type === "elif" ||
        d.type === "while" ||
        d.type === "until" ||
        d.type === ";"
      )
        continue;
      if (d.type === "then") {
        u = !0;
        continue;
      }
      if (d.type === "do_group") {
        let f = new Map(n);
        nt(f, d);
        for (let c of d.children) {
          if (!c) continue;
          if (c.type === "do" || c.type === "done" || c.type === ";") continue;
          let x = O(c, t, f, r);
          if (x) return x;
        }
        se(n, f);
        continue;
      }
      if (d.type === "elif_clause" || d.type === "else_clause") {
        let f = new Map(n);
        for (let c of d.children) {
          if (!c) continue;
          if (c.type === "elif" || c.type === "else" || c.type === "then" || c.type === ";")
            continue;
          let x = O(c, t, f, r);
          if (x) return x;
        }
        se(n, f);
        continue;
      }
      let m = new Map(n),
        _ = t.length,
        h = O(d, t, m, r);
      if (h) return h;
      if (!u) {
        for (let [f, c] of m) {
          let x = (a ?? n).get(f);
          if (x !== void 0 && !xi(x) && c !== x)
            return {
              kind: "too-complex",
              reason: `'${f}' was tracked as literal '${x}' but condition may modify it (||/pipeline/unset/&&-short-circuit) \u2014 cannot prove downstream value`,
              nodeType: e.type,
            };
          if (x?.includes(D) === !0 && c !== x) {
            n.set(f, x);
            continue;
          }
          n.set(f, c);
        }
        for (let f of n.keys())
          if (!m.has(f)) {
            let c = (a ?? n).get(f);
            if (c !== void 0 && !xi(c))
              return {
                kind: "too-complex",
                reason: `'${f}' was tracked as literal '${c}' but condition may unset it (&&-short-circuit) \u2014 cannot prove downstream value`,
                nodeType: e.type,
              };
            P(n, f);
          }
        for (let f = _; f < t.length; f++) {
          let c = t[f];
          if (c?.argv[0] === "read" && !Pe()) {
            for (let p of c.argv.slice(1))
              if (!p.startsWith("-") && /^[A-Za-z_][A-Za-z0-9_]*$/.test(p)) {
                let g = n.get(p);
                if (g !== void 0 && !xi(g))
                  return {
                    kind: "too-complex",
                    reason: `'read ${p}' in condition may not execute (||/pipeline/subshell); cannot prove it overwrites tracked literal '${g}'`,
                    nodeType: e.type,
                  };
                P(n, p);
              }
            let x = n.get("REPLY");
            if (x !== void 0 && !xi(x))
              return {
                kind: "too-complex",
                reason: `'read' in condition may write stdin to REPLY; cannot prove it overwrites tracked literal '${x}'`,
                nodeType: e.type,
              };
            P(n, "REPLY");
          }
        }
      } else se(n, m);
    }
    if (o !== null) {
      for (let d of [...n.keys()]) if (!o.has(d)) n.delete(d);
    }
    return null;
  }
  if (e.type === "subshell") {
    let o = new Map(n),
      a = t.length,
      u = !1;
    for (let d of e.children) {
      if (!d) continue;
      if (d.type === "(" || d.type === ")") continue;
      if (d.type !== "comment") u = !0;
      let m = O(d, t, o, r);
      if (m) return m;
    }
    if (u && t.length === a) oe(t, e);
    return null;
  }
  if (e.type === "test_command") {
    let o = e.children.some((m) => m?.type === "[["),
      a = kn(e, o);
    if (a) return a;
    let u = ["[["],
      d = V;
    for (let m of e.children) {
      if (!m) continue;
      if (m.type === "[[" || m.type === "]]" || m.type === "[" || m.type === "]") continue;
      let _ = En(m, u, t, n, r, o);
      if (_) return _;
    }
    return (
      t.push({
        argv: u,
        envVars: [],
        redirects: [],
        text: e.text,
        hasUnquotedGlob: N8e(e.text),
        carveOutMayDesyncQuoteScan: V !== d,
      }),
      null
    );
  }
  if (e.type === "unset_command") {
    let o = [],
      a = V,
      u = t.length > 0,
      d = !1,
      m = !1,
      _ = !1;
    for (let h of e.children) {
      if (!h) continue;
      switch (h.type) {
        case "unset":
          o.push(h.text), (_ = h.text === "unsetenv");
          break;
        case "variable_name":
          if (!fe.test(h.text) && !(d && Ce.test(h.text)))
            return {
              kind: "too-complex",
              reason: `${o[0] ?? "unset"} operand '${h.text}' is not a plain variable name \u2014 the shell may expand or evaluate it`,
              differential: !0,
            };
          if ((o.push(h.text), (m = !0), d || _)) {
            let f = ut(
              n.get(h.text),
              `'${h.text}' no longer has a statically known value at this unset \u2014 cannot verify what the command leaves behind`,
              "unset_command",
            );
            if (f !== null) return f;
            break;
          }
          if (SPe(h.text))
            return {
              kind: "too-complex",
              reason: `'unset' targets shell variable ${h.text} (exec-influencing / integer-attr / IFS / PS4)`,
              nodeType: "unset_command",
            };
          ft(n, h.text, u);
          break;
        case "word": {
          let f = B(h, t, n, r);
          if (typeof f !== "string") return f;
          if (f.startsWith("-")) {
            if (m) return A(h);
            if (f !== "-f" && f !== "-v") return A(h);
            if (f === "-f") d = !0;
            o.push(f);
            break;
          }
          if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(f)) return A(h);
          if ((o.push(f), (m = !0), d || _)) {
            let c = ut(
              n.get(f),
              `'${f}' no longer has a statically known value at this unset \u2014 cannot verify what the command leaves behind`,
              "unset_command",
            );
            if (c !== null) return c;
            break;
          }
          if (SPe(f))
            return {
              kind: "too-complex",
              reason: `'unset' targets shell variable ${f} (exec-influencing / integer-attr / IFS / PS4)`,
              nodeType: "unset_command",
            };
          ft(n, f, u);
          break;
        }
        case "ansi_c_string":
        case "raw_string":
        case "string":
        case "concatenation":
          if (/\[/.test(h.text) || h.type === "ansi_c_string")
            return {
              kind: "too-complex",
              reason: `${o[0] ?? "unset"} operand ${h.text} carries a subscript \u2014 bash and zsh evaluate $(cmd) inside it`,
              differential: !0,
            };
          return A(h);
        default:
          return A(h);
      }
    }
    return (
      t.push({
        argv: o,
        envVars: [],
        redirects: [],
        text: e.text,
        hasUnquotedGlob: N8e(e.text),
        carveOutMayDesyncQuoteScan: V !== a,
      }),
      null
    );
  }
  return A(e);
}
var Rn = new Set([
  "unary_expression",
  "binary_expression",
  "negated_expression",
  "parenthesized_expression",
]);
function jt(e, t) {
  let n = 0;
  while (n < e.length) {
    let r = e.charAt(n);
    if (r === " " || r === "\t") {
      n++;
      continue;
    }
    if (
      r === "\\" &&
      e[n + 1] ===
        `
`
    ) {
      n += 2;
      continue;
    }
    if (
      t &&
      r ===
        `
`
    ) {
      n++;
      continue;
    }
    if (t && r === "#") {
      n++;
      while (
        n < e.length &&
        e[n] !==
          `
`
      )
        n++;
      continue;
    }
    return !1;
  }
  return !0;
}
function kn(e, t) {
  let n = Buffer.from(e.text, "utf8"),
    r = e.startIndex;
  for (let i of e.children) {
    if (!i) continue;
    if (i.startIndex > r) {
      let s = n.subarray(r - e.startIndex, i.startIndex - e.startIndex).toString("utf8");
      if (!jt(s, t))
        return {
          kind: "too-complex",
          reason:
            "Test command has unparsed bytes between children \u2014 parser dropped content that shell will see",
        };
    }
    if (((r = Math.max(r, i.endIndex)), Rn.has(i.type))) {
      let s = kn(i, t);
      if (s) return s;
    }
  }
  if (r < e.endIndex) {
    let i = n.subarray(r - e.startIndex).toString("utf8");
    if (!jt(i, t))
      return {
        kind: "too-complex",
        reason:
          "Test command has unparsed bytes after its last child \u2014 parser dropped content that shell will see",
      };
  }
  return null;
}
function Xr(e) {
  let t = !1,
    n = !1,
    r = !1,
    i = 0,
    s;
  for (let o = 0; o < e.length; o++) {
    let a = e[o];
    if (!t && a === "\\") {
      o++;
      continue;
    }
    if (!n && a === "'") {
      t = !t;
      continue;
    }
    if (!t && a === '"') {
      n = !n;
      continue;
    }
    if (!t && !n) {
      if (a === "=" && e[o + 1] === "(" && (r || o === 0 || s === "|")) return !0;
      if (a === "(") i++;
      else if (a === ")") i = Math.max(0, i - 1);
      else if (i === 0 && (a === "|" || a === "&") && s === a) r = !0;
      s = a;
    }
  }
  return !1;
}
function tt(e) {
  let t = e.replace(/\[(?::[a-zA-Z]+:|=[A-Za-z0-9-]*=|\.[A-Za-z0-9-]*\.|[!^]?)\]\](?!\])/g, "\x00"),
    n = /[A-Za-z0-9_]/,
    r = t.indexOf("]]");
  while (r !== -1) {
    let i = r > 0 ? t[r - 1] : "",
      s = r + 2 < t.length ? t.charAt(r + 2) : "";
    if (!(n.test(i) && n.test(s))) return !0;
    r = t.indexOf("]]", r + 1);
  }
  return !1;
}
var Qr = /^([\w\u0080-\uffff]*|[-?*@!#])(\[|:[a-zA-Z&])/,
  Jr = /^([\w\u0080-\uffff]*|[-?*@!#$])(\[|:[a-zA-Z&])/;
function En(e, t, n, r, i, s) {
  if (Rn.has(e.type)) {
    for (let o = 0; o < e.children.length; o++) {
      let a = e.children[o];
      if (!a) continue;
      if (
        (a.type === "simple_expansion" || a.type === "expansion") &&
        (e.children[o + 1]?.text.startsWith("[") ||
          /^:[a-zA-Z&]/.test(e.children[o + 1]?.text ?? "") ||
          (a.children.some((d) => d?.type === "special_variable_name") &&
            Jr.test(e.children[o + 1]?.text ?? "")))
      )
        return {
          kind: "too-complex",
          reason: "zsh $name[expr] / $name:mod in [[ ]] operand \u2014 recursive eval",
          differential: !0,
        };
      if (s && a.type === "!" && e.children[o + 1]?.startIndex === a.endIndex)
        return {
          kind: "too-complex",
          reason: "zsh reads !( in [[ ]] as part of a word",
          differential: !0,
        };
      let u = En(a, t, n, r, i, s);
      if (u) return u;
    }
    return null;
  }
  switch (e.type) {
    case "test_operator":
    case "!":
    case "(":
    case ")":
    case "&&":
    case "||":
    case "==":
    case "=":
    case "!=":
    case "<":
    case ">":
    case "=~":
      return (t.push(e.text), null);
    case "regex":
    case "extglob_pattern":
      if (/\$([({[\w#?!*@$'"+~^=-]|[\u0080-\uffff])|`|[<>]\(/.test(e.text))
        return {
          kind: "too-complex",
          reason: `[[ ]] ${e.type === "extglob_pattern" ? "pattern" : e.type} contains expansion / command / process substitution`,
          differential: !0,
        };
      if (e.text.startsWith("=("))
        return {
          kind: "too-complex",
          reason: `[[ ]] ${e.type === "extglob_pattern" ? "pattern" : e.type} contains zsh =(CMD) process substitution`,
          differential: !0,
        };
      if (e.type === "regex" && Xr(e.text))
        return {
          kind: "too-complex",
          reason: `[[ ]] ${e.type} contains zsh =(CMD) process substitution`,
          differential: !0,
        };
      if (e.type === "extglob_pattern") {
        let o = e.text,
          a = 0;
        while (a < o.length) {
          if (o[a] === "\\" && a + 1 < o.length) {
            a += 2;
            continue;
          }
          if (o[a] === "&")
            return {
              kind: "too-complex",
              reason: "[[ ]] pattern contains unquoted & (zsh splits the word at & at any depth)",
              differential: !0,
            };
          a++;
        }
      }
      if (e.type === "regex") {
        let o = e.text,
          a = 0,
          u = 0;
        while (u < o.length) {
          let d = o.charAt(u);
          if (d === "\\" && u + 1 < o.length) {
            u += 2;
            continue;
          }
          if (a === 0 && d === "|" && o[u + 1] === d)
            return {
              kind: "too-complex",
              reason: "[[ ]] regex contains glued || (zsh splits it as a cond operator)",
              differential: !0,
            };
          if (d === "&")
            return {
              kind: "too-complex",
              reason: "[[ ]] regex contains unquoted & (zsh splits the word at & at any depth)",
              differential: !0,
            };
          if (d === '"' || d === "'") {
            let m = d;
            u++;
            while (u < o.length && o[u] !== m) {
              if (m === '"' && o[u] === "\\" && u + 1 < o.length) u++;
              u++;
            }
            if (u < o.length) u++;
            continue;
          }
          if (d === "(") a++;
          else if (d === ")") {
            if ((a--, a < 0))
              return {
                kind: "too-complex",
                reason: "[[ ]] regex has unbalanced parentheses (parser desync)",
                differential: !0,
              };
          }
          u++;
        }
        if (a !== 0)
          return {
            kind: "too-complex",
            reason: "[[ ]] regex has unbalanced parentheses (parser desync)",
            differential: !0,
          };
      }
      if (e.text.includes("&&"))
        return {
          kind: "too-complex",
          reason:
            "[[ ]] pattern leaf contains `&&` \u2014 shell cond-lexer divergence (zsh splits the word there)",
          differential: !0,
        };
      if (tt(e.text))
        return {
          kind: "too-complex",
          reason:
            "[[ ]] pattern leaf contains a potential standalone `]]` closer \u2014 shell cond-lexer divergence (zsh may close the conditional early)",
          differential: !0,
        };
      return (t.push(e.text), null);
    case "test_rhs_missing":
      return {
        kind: "too-complex",
        reason:
          "Test command comparison is missing its right-hand side \u2014 parser dropped consumed bytes",
      };
    default: {
      let o = B(e, n, r, i);
      if (typeof o !== "string") {
        if (s && o.kind === "too-complex") {
          let { nodeType: a, ...u } = o;
          return { ...u, differential: !0 };
        }
        return o;
      }
      if ((s && (tt(o) || tt(e.text))) || /]].*[;\n&|<>]/s.test(o))
        return {
          kind: "too-complex",
          reason: s
            ? "[[ ]] quoted operand contains `]]` closer or `]]`+separator bytes \u2014 possible parser quote-state desync"
            : "test command quoted operand contains `]]`+separator bytes \u2014 possible parser quote-state desync",
          differential: !0,
        };
      return (t.push(o), null);
    }
  }
}
function wn(e) {
  let t = null;
  for (let n of e.children) {
    if (!n || n.type === "!" || n.type === "comment" || Re.has(n.type)) continue;
    t = n;
  }
  if (!t) return null;
  if (t.type === "list" || t.type === "negated_command") return wn(t);
  if (!ln.has(t.type) && !Rr.has(t.type)) return t;
  return null;
}
function P(e, t) {
  if (e.get(t)?.includes(D)) return;
  e.set(t, C);
}
var ke = `${D}\x00`;
function Ee(e) {
  return I && e.startsWith(ke) ? e.slice(ke.length) : e;
}
function ut(e, t, n) {
  if (e === void 0) return null;
  if (!xi(Ee(e))) return null;
  return !I && e.includes(D)
    ? { kind: "too-complex", reason: t, nodeType: n, divergentShape: !0 }
    : { kind: "too-complex", reason: t, nodeType: n };
}
function ft(e, t, n) {
  if ((be.add(t), n && I)) K = !0;
  e.set(t, !n ? "" : I ? ke : D);
}
function An(e, t) {
  for (let [n, r] of e)
    if (t.get(n) !== r) {
      if (!I && H.get(n) === r) Y = !0;
      (K ||= I), e.set(n, !I ? D : r.includes(D) ? r : ke + r);
    }
  for (let n of t.keys()) if (!e.has(n)) e.set(n, D);
}
function es(e, t, n, r, i, s) {
  let o = [],
    a = null,
    u = [],
    d = [];
  for (let p of e.children) {
    if (!p) continue;
    if (p.type === "file_redirect") u.push(p);
    else if (p.type === "heredoc_redirect") d.push(p);
    else if (ln.has(p.type)) {
      if (p.type === "list" || p.type === "negated_command") {
        let g = wn(p);
        if (g) return A(g);
      }
      a = p;
    } else return A(p);
  }
  if (!a) {
    for (let p of u) {
      let g = We(p, t, n, r);
      if ("kind" in g) return g;
      o.push(g);
    }
    for (let p of d) {
      let g = dt(p, n);
      if (g) return g;
    }
    return (
      t.push({ argv: [], envVars: [], redirects: o, text: e.text, hasUnquotedGlob: N8e(e.text) }),
      null
    );
  }
  let m = t.length,
    _ =
      ce && i && a.type === "command" && u.length === 0 && d.length === 1
        ? d[0]?.children.find((p) => p?.type === "pipeline")
        : void 0,
    h,
    f = !1;
  if (a.type === "list") {
    let p = a.children;
    if (p.length === 3 && p[0] && p[1]?.type === "&&" && p[2]) {
      let g = O(p[0], t, n, r, !1, s);
      if (g) return g;
      (h = new Map(n)), (f = !0);
      let b = O(p[2], t, n, r, !1, s);
      if (b) return b;
    } else {
      let g = O(a, t, n, r, !1, s);
      if (g) return g;
      h = n;
    }
  } else if (yt.has(a.type)) {
    let p = O(a, t, n, r, !1, s);
    if (p) return p;
    h = n;
  } else {
    (h = new Map(n)), (f = !0);
    let p = O(a, t, _ ? new Map(n) : n, r, !1, s && !_);
    if (p) return p;
  }
  if (f) An(n, h);
  let c = t.length > m ? t.at(-1) : void 0,
    x = c?.envVars[0]?.name;
  if (x !== void 0 && u.some((p) => ue(p))) {
    let p = Ie(x);
    if (p) return p;
  }
  for (let p of u) {
    let g = We(p, t, h, r);
    if ("kind" in g) return g;
    o.push(g);
  }
  if (c) {
    let p = Cn(u, c, o, t, h, r);
    if (p) return p;
  }
  for (let p of d) {
    let g = dt(p, h, _);
    if (g) return g;
  }
  if (_) {
    let p = O(_, t, n, r);
    if (p) return p;
  }
  if (d.length > 0)
    for (let p = m; p < t.length; p++) {
      let g = t[p];
      if (g) g.argvSourceLiteral = !1;
    }
  if (o.length > 0)
    if (t.length > m) {
      let p = t.at(-1);
      if (p) p.redirects.push(...o);
    } else
      t.push({ argv: [], envVars: [], redirects: o, text: e.text, hasUnquotedGlob: N8e(e.text) });
  return null;
}
function Sn(e) {
  {
    let r = e.startIndex,
      i;
    for (let s of e.children) {
      if (!s) continue;
      if (s.startIndex > r) {
        let o = (i ??= Buffer.from(e.text, "utf8"))
          .subarray(r - e.startIndex, s.startIndex - e.startIndex)
          .toString("utf8");
        if (!/^(?:[ \t]|\\\n)*$/.test(o))
          return {
            kind: "too-complex",
            reason:
              "Redirect has unparsed bytes between children \u2014 parser dropped content that shell will see",
          };
      }
      r = s.endIndex;
    }
    if (r < e.endIndex) {
      let s = Buffer.from(e.text, "utf8")
        .subarray(r - e.startIndex)
        .toString("utf8");
      if (!/^(?:[ \t]|\\\n)*$/.test(s))
        return {
          kind: "too-complex",
          reason:
            "Redirect has unparsed trailing bytes \u2014 parser dropped content that shell will see",
        };
    }
  }
  let t = null,
    n = 0;
  for (let r of e.children) {
    if (!r) continue;
    if (r.type === "variable_name")
      return {
        kind: "too-complex",
        reason: `Redirect uses ${r.text} fd-variable assignment \u2014 modifies shell variable as side effect`,
      };
    if (r.type === "file_descriptor") continue;
    if (r.type === ">&-" || r.type === "<&-") {
      t = r.type;
      continue;
    }
    if (r.type in it) {
      t = r.type;
      continue;
    }
    if ((t === ">&" || t === "<&") && r.text.startsWith("-"))
      return {
        kind: "too-complex",
        reason:
          "Redirect target after >& or <& starts with - \u2014 bash treats the dash as close-fd and passes the rest to the command as a hidden argument",
      };
    if (t === ">&-" || t === "<&-")
      return {
        kind: "too-complex",
        reason:
          "Close-fd redirect is followed by a word \u2014 bash passes it to the command as a hidden argument",
      };
    n++, (t = null);
  }
  if (n > 1)
    return {
      kind: "too-complex",
      reason: "Redirect has multiple targets \u2014 post-redirect args swallowed",
    };
  return null;
}
var Tn = new Set(["heredoc_start", "heredoc_body", "<<", "<<-", "heredoc_end", "file_descriptor"]),
  Pn = new Set(["file_redirect", "pipeline"]),
  ts = /^\{(?:\w|[^\x00-\x7F])+(\[.*\])?\}$/su;
function bt(e) {
  let t = /^\{((?:\w|[^\x00-\x7F])+)/u.exec(e)?.[1];
  if (t === void 0) return "{\u2026}";
  let n = /^\w{1,64}$/.test(t) ? t : "\u2026";
  return e[t.length + 1] === "[" ? `{${n}[\u2026]}` : `{${n}}`;
}
function $n(e, t) {
  let n = t[e.startIndex] === 123 ? ts.exec(e.text) : null;
  if (n) {
    let r = e.endIndex,
      i = !1;
    for (;;) {
      let u = t[r];
      if (u === 32 || u === 9) (i = !0), r++;
      else if (u === 92 && t[r + 1] === 10) r += 2;
      else break;
    }
    let s = t[r],
      o = t[r + 1];
    if ((((s === 62 || s === 60) && o !== 40) || (s === 38 && o === 62)) && !(i && n[1] !== void 0))
      return e.text;
  }
  for (let r of e.children)
    if (r) {
      let i = $n(r, t);
      if (i !== null) return i;
    }
  return null;
}
function Nn(e) {
  if (e.type === "file_redirect") {
    let t = Sn(e);
    if (t) return t;
  }
  if (e.type === "herestring_redirect" || e.type === "heredoc_redirect") {
    for (let t of e.children)
      if (t?.type === "variable_name")
        return {
          kind: "too-complex",
          reason: `Redirect uses ${bt(t.text)} fd-variable assignment \u2014 modifies shell variable as side effect`,
        };
    if (e.type === "heredoc_redirect") {
      for (let t of e.children)
        if (t && !Tn.has(t.type) && !Pn.has(t.type))
          return {
            kind: "too-complex",
            reason: "Text after the heredoc start on the same line cannot be statically analyzed",
          };
    }
  }
  for (let t of e.children)
    if (t) {
      let n = Nn(t);
      if (n) return n;
    }
  return null;
}
function We(e, t, n, r) {
  let i = W,
    s = Le,
    o = null,
    a = null,
    u;
  {
    let d = Sn(e);
    if (d) return d;
  }
  for (let d of e.children) {
    if (!d) continue;
    if (d.type === "file_descriptor") u = Number(d.text);
    else if (d.type === "variable_name")
      return {
        kind: "too-complex",
        reason: `Redirect uses ${d.text} fd-variable assignment \u2014 modifies shell variable as side effect`,
      };
    else if (d.type in it) o = it[d.type] ?? null;
    else if (d.type === ">&-" || d.type === "<&-") {
      if (e.children.some((m) => m !== d && m?.type !== "file_descriptor"))
        return {
          kind: "too-complex",
          reason:
            "Close-fd redirect is followed by a word \u2014 bash passes it to the command as a hidden argument",
        };
      return A(d);
    } else if (a !== null)
      return {
        kind: "too-complex",
        reason: "Redirect has multiple targets \u2014 post-redirect args swallowed",
      };
    else if ((o === ">&" || o === "<&") && d.text.startsWith("-"))
      return {
        kind: "too-complex",
        reason:
          "Redirect target after >& or <& starts with - \u2014 bash treats the dash as close-fd and passes the rest to the command as a hidden argument",
      };
    else if (d.type === "word" || d.type === "number") {
      if (d.children.length > 0) return A(d);
      if (aoo.test(d.text)) return A(d);
      if (ot.test(d.text)) return A(d);
      if (at.test(d.text)) return A(d);
      if (/(?:^|[^\\])(?:\\\\)*[`$]/.test(d.text)) return A(d);
      a = d.text.replace(/\\([\s\S])/g, (m, _) =>
        _ ===
        `
`
          ? ""
          : _,
      );
    } else if (d.type === "raw_string") a = Wn(d.text);
    else if (d.type === "string") {
      let m = Dn(d, t, n, r);
      if (typeof m !== "string") return m;
      a = m;
    } else if (d.type === "concatenation") {
      let m = B(d, t, n, r);
      if (typeof m !== "string") return m;
      if (/(?:^|[^\\])(?:\\\\)*[`$]/.test(d.text))
        return {
          kind: "too-complex",
          reason:
            "Redirect target concatenation contains $/` \u2014 unanalyzable gap or substitution",
          nodeType: "concatenation",
        };
      a = m;
    } else return A(d);
  }
  if (!o || a === null) return { kind: "too-complex", reason: "Unrecognized redirect shape" };
  if (xi(a))
    return {
      kind: "too-complex",
      reason: "Redirect target contains $(cmd) output \u2014 path is runtime-determined",
      nodeType: e.type,
    };
  if (
    a.includes(`
`)
  )
    return {
      kind: "too-complex",
      reason: "Redirect target contains newline \u2014 potential path traversal",
      nodeType: e.type,
    };
  if (a.startsWith("!"))
    return {
      kind: "too-complex",
      reason: "Redirect target starts with ! \u2014 zsh clobber or history expansion",
      nodeType: e.type,
    };
  if (a.startsWith("="))
    return {
      kind: "too-complex",
      reason: "Redirect target starts with = \u2014 zsh expands to PATH binary",
      nodeType: e.type,
    };
  if ((o === ">&" || o === "<&") && a.startsWith("-"))
    return {
      kind: "too-complex",
      reason:
        "Redirect target after >& or <& starts with - \u2014 bash treats the dash as close-fd and passes the rest to the command as a hidden argument",
    };
  if (o === ">&" && !/^[A-Za-z0-9./_-]+$/.test(a))
    return {
      kind: "too-complex",
      reason:
        "bash `>&` applies a second word-expansion pass to its target \u2014 path cannot be statically validated",
      nodeType: e.type,
    };
  return { op: o, target: a, fd: u, targetSourceLiteral: W === i && Le === s };
}
var ce = !1,
  I = !1,
  K = !1,
  me = 0,
  vn = new WeakMap(),
  q,
  X = 0,
  Q,
  H = new Map(),
  Y = !1,
  j = !1,
  le = !1,
  ge = !1,
  pe = !1,
  xe = !1,
  ye = 0,
  _e = !1,
  te = null,
  J = 0,
  be = new Set();
function we(e) {
  return I ? null : { kind: "too-complex", reason: e, divergentShape: !0 };
}
var ns = new Set(["raw_string", "string", "arithmetic_expansion"]),
  rs = /(?:^|[\\/])proc(?:[\\/]+\.)*[\\/]+sys\b/i,
  ss = /^[\\/][a-z]:/i,
  is = ["fd", "stdin", "stdout", "stderr"];
function z(e, t) {
  if (e.length > 64 || /[(){}[]/.test(e)) return !0;
  let n = e.replace(/\*+|\?|[^*?]+/g, (r) =>
    r.startsWith("*") ? ".*" : r === "?" ? "." : r.replace(/\W/g, "\\$&"),
  );
  return new RegExp(`^${n}$`, "i").test(t);
}
function Kt(e) {
  if (E() !== "windows" || !It()) return !1;
  let t = _r.normalize(e.replaceAll("\\", "/"));
  return (
    Qo(e) ||
    [e, t].some((n) => {
      let r = n.split(/[\\/]+/).filter((h) => h !== "" && h !== "."),
        i = /^[\\/]/.test(n) || r.length >= 5,
        s = (h = "") => /^\*+$/.test(h),
        o = [],
        a = [0],
        u = [],
        d = !1,
        m = !1,
        _ = (h) => z(o[h] ?? "", "proc") && (!s(o[h]) || (i && a.includes(h)));
      for (let h of r)
        if (h.startsWith(".") && (z(h, ".") || z(h, ".."))) {
          if ((a.push(o.length), d)) u.push(o.length);
        } else {
          o.push(h),
            (d ||= _(o.length - 1) || (m && is.some((x) => z(h, x)))),
            (m ||= !s(h) && z(h, "dev"));
          let f = z(h, "root") || z(h, "cwd"),
            c = !s(h) && z(h, "cygdrive");
          if ((_(o.length - 3) && f) || (_(o.length - 2) && c) || (u.length > 0 && (f || c)))
            a.push(o.length);
        }
      return (
        rs.test(n) ||
        ss.test(n) ||
        a.some(
          (h, f) =>
            (f > 0 || i || !(s(o[0]) && s(o[1]))) &&
            z(o[h] ?? "", "proc") &&
            z(o[h + 1] ?? "", "sys"),
        ) ||
        u.some((h) => z(o[h] ?? "", "sys"))
      );
    }) ||
    /^~[^/]/.test(e) ||
    xi(e)
  );
}
function Ie(e) {
  return we(
    `'${e}' is set for one command that carries an expansion which can fail at runtime \u2014 whether the assignment stands for later commands cannot be statically verified`,
  );
}
function os() {
  return Q;
}
function as() {
  return X;
}
var ls = /`|\\[$`\\\n]/,
  Yt = fe.source.slice(1, -1),
  cs = new RegExp(`\\$(?:${Yt}(?![A-Za-z0-9_\\u0080-\\uffff])|\\{${Yt}\\})(?!\\[|:[A-Za-z&])`, "g");
function dt(e, t, n) {
  let r = null,
    i = null,
    s = null,
    o = !1;
  for (let u of e.children) {
    if (!u) continue;
    if (Tn.has(u.type)) {
      if (u.type === "heredoc_start") r = u.text;
      else if (u.type === "heredoc_body") s = u;
      else if (u.type === "<<-") o = !0;
      else if (u.type === "heredoc_end") i = u.text;
    } else if (
      u === n &&
      u.children.at(-1)?.type === "command" &&
      u.children.every(
        (d) =>
          d?.type === "|" ||
          (d?.type === "command" && !d.children.some((m) => m?.type.endsWith("_redirect"))),
      )
    );
    else if (Pn.has(u.type)) {
      let d = A(u);
      return d.kind === "too-complex" ? { ...d, afterHeredocDelimiter: !0 } : d;
    } else
      return {
        kind: "too-complex",
        reason: "Text after the heredoc start on the same line cannot be statically analyzed",
      };
  }
  if (s === null)
    return {
      kind: "too-complex",
      reason: "Heredoc body was not scanned by the parser",
      nodeType: "heredoc_redirect",
    };
  if (n) {
    let u = Buffer.from(e.text, "utf8")
        .subarray(0, s.startIndex - e.startIndex)
        .toString("utf8"),
      d = e.children
        .slice(0, e.children.indexOf(s))
        .map((m) => (m === n ? "|" : "") + (m?.text ?? ""))
        .join("");
    if (
      u.indexOf(`
`) !==
        u.length - 1 ||
      u.includes("\\") ||
      u.replace(/[ \t\n]/g, "") !== d.replace(/[ \t]/g, "")
    )
      return {
        kind: "too-complex",
        reason: "More than a pipeline follows the heredoc delimiter on its line",
      };
  }
  let a =
    r !== null &&
    ((r.startsWith("'") && r.endsWith("'")) ||
      (r.startsWith('"') && r.endsWith('"')) ||
      r.startsWith("\\"));
  if (!a) {
    let u = s.children.filter((m) => m?.type !== "heredoc_content");
    if (
      !(
        ce &&
        t !== void 0 &&
        r !== null &&
        fe.test(r) &&
        i === r &&
        !ls.test(s.text) &&
        (s.text.match(/\$/g)?.length ?? 0) === u.length &&
        (s.text.match(cs)?.length ?? 0) === u.length &&
        u.every(
          (m) => (
            W++,
            (m?.type === "simple_expansion" || m?.type === "expansion") &&
              typeof Ae(m, t, !0) === "string"
          ),
        )
      )
    )
      return {
        kind: "too-complex",
        reason: "Heredoc with unquoted delimiter undergoes shell expansion",
        nodeType: "heredoc_redirect",
        differential: !0,
      };
  }
  if (r !== null && (r.startsWith("'") || r.startsWith('"')) && r.slice(1, -1).includes("\\"))
    return {
      kind: "too-complex",
      reason: "Quoted heredoc delimiter contains backslash",
      nodeType: "heredoc_redirect",
    };
  if (a)
    for (let u of s.children) {
      if (!u) continue;
      if (u.type !== "heredoc_content") return A(u);
    }
  if (r !== null && s !== null) {
    let u = !a ? r : r.startsWith("\\") ? r.slice(1) : r.slice(1, -1);
    if (u.length > 0) {
      if (o && u.startsWith("\t"))
        return {
          kind: "too-complex",
          reason: "Heredoc uses <<- with a tab-prefixed delimiter",
          nodeType: "heredoc_redirect",
        };
      for (let d of s.text.split(`
`)) {
        let m = o ? d.replace(/^\t+/, "") : d;
        if (!m.startsWith(u)) continue;
        let _ = m.slice(u.length);
        if (/[)`}]/.test(_))
          return {
            kind: "too-complex",
            reason:
              "Heredoc body line starts with the delimiter and contains a shell metacharacter bash may treat as a terminator",
            nodeType: "heredoc_redirect",
          };
      }
    }
  }
  return null;
}
function In(e, t, n, r) {
  for (let i of e.children) {
    if (!i) continue;
    if (i.type === "<<<") continue;
    if (i.type === "variable_name")
      return {
        kind: "too-complex",
        reason: `Redirect uses ${bt(i.text)} fd-variable assignment \u2014 modifies shell variable as side effect`,
      };
    let s = B(i, t, n, r);
    if (typeof s !== "string") return s;
    if (Oe.test(s)) return A(i);
  }
  return null;
}
var pt = new Set(["command", "builtin", "noglob", "nocorrect", "time"]),
  On = /^[A-Za-z_][A-Za-z0-9_]*\+?=[A-Za-z0-9_.,:/@%+=-]*$/,
  ht = new Set(["builtin", "command", "noglob"]),
  Rt = new Set(["declare", "typeset", "local", "export", "readonly"]),
  Ln = new Set([...Rt, "integer", "float", "private"]),
  K4r = new Set([
    ":",
    "break",
    "continue",
    "return",
    "exit",
    "shift",
    "times",
    "set",
    "export",
    "readonly",
    "unset",
  ]);
function ve(e, t, n, r, i) {
  if (e === void 0) return null;
  let [, s = "", o = ""] = /^([A-Za-z_][A-Za-z0-9_]*)([\s\S]*)$/.exec(e) ?? [];
  if (s === "" || (n ? o === "" : o !== "" && !/^[[?]/.test(o))) return null;
  let a = r.get(s);
  if (!i.includes(s) && !be.has(s) && !H.has(s) && (a === void 0 || xi(a))) return null;
  if (!Ot() || Ct()) return null;
  let u = o,
    d = s;
  if (u.startsWith("[")) {
    let h = 0,
      f = u.length;
    for (let c = 0; c < u.length; c++)
      if (u[c] === "[") h++;
      else if (u[c] === "]" && --h === 0) {
        f = c + 1;
        break;
      }
    (d += "[\u2026]"), (u = u.slice(f));
  }
  if (u !== "") d += u.startsWith("?") ? "?\u2026" : "\u2026";
  let _ = `In zsh, 'read ${S4(t === null ? d : `${t} ${d}`)}' can set ${s} differently from bash or leave it unchanged, and this command set or unset ${s} earlier, so ${s}'s value after the read can't be checked before the command runs`;
  if (!_e) Lt(_);
  return { kind: "too-complex", reason: _, differential: !0 };
}
function us(e, t, n, r, i, s) {
  let o = [],
    a = [],
    u = (p, g = !0) => {
      let b = p.match(/^[A-Za-z_][A-Za-z0-9_]*/);
      if (b) {
        if ((o.push(b[0]), g)) a.push(b[0]);
      }
    },
    d = e,
    m = !1,
    _,
    h = [];
  for (;;) {
    let p = d[0];
    if (p === void 0) break;
    if (pt.has(p)) {
      if ((_ === "builtin" || _ === "command") && p !== "builtin" && p !== "command") {
        if (p === "noglob" && !m)
          return {
            kind: "too-complex",
            reason: `'${_} noglob' runs the wrapped command on zsh (for 'command', under POSIX_BUILTINS) but not bash \u2014 cannot statically model whether it executes`,
            nodeType: "command",
          };
        m = !0;
      }
      let g = 1;
      while (g < d.length && /^-[-pvV]*$/.test(d[g])) {
        if (/[vV]/.test(d[g]) || (p === "builtin" && /p/.test(d[g]) && re())) m = !0;
        g++;
      }
      (d = d.slice(g)), (_ = p);
    } else if (p === "!") {
      if (_ === "builtin" || _ === "command") m = !0;
      (d = d.slice(1)), (_ = void 0);
    } else if (/^[A-Za-z_]\w*(\[[^\]]*\])?\+?=/.test(p)) {
      if (_ !== void 0 && ht.has(_) && re()) {
        if (!(On.test(p) && !xi(p)) && !m) {
          let y = Xt(_, p);
          if (y) return y;
        }
        m = !0;
      }
      let g = o.length;
      u(p), h.push({ word: p, target: o.length > g ? g : void 0 }), (d = d.slice(1)), (_ = void 0);
    } else {
      if (_ !== void 0 && ht.has(_) && !m && p !== "[" && /[*?[]/.test(p) && re()) {
        let g = Xt(_, p);
        if (g) return g;
      }
      break;
    }
  }
  let f = d[0];
  if (f === void 0) for (let p of t) u(p.name);
  else if (Rt.has(f)) {
    let p = !1;
    for (let g = 1; g < d.length; g++) {
      let b = d[g];
      if (!p && b === "--") {
        p = !0;
        continue;
      }
      if (!p && /^[+-].*m/.test(b))
        return {
          kind: "too-complex",
          reason: `'${f} ${b}' (wrapped form) \u2014 zsh -m/+m pattern-assigns every matching variable; cannot statically model target set`,
          nodeType: "command",
        };
      if (!p && b.startsWith("-")) continue;
      if (b.includes("=")) u(b);
    }
  } else if (f === "read" && Pe());
  else if (f === "read") {
    let p = 1,
      g = !1,
      b = !1;
    while (p < d.length) {
      let y = d[p];
      if (!g && y === "--") {
        (g = !0), p++;
        continue;
      }
      if (!g && y.startsWith("-")) {
        if (de.has(y)) {
          if (rn.has(y)) {
            let T = ve(d[p + 1], y, !1, n, r);
            if (T) return T;
          }
          p += 2;
          continue;
        }
        let R = !1;
        for (let T = 1; T < y.length; T++) {
          let k = y.charAt(T);
          if (k === "a" || k === "A") {
            let N = T < y.length - 1 ? y.slice(T + 1) : d[p + 1];
            if (N) {
              let M = ve(N, y.slice(0, T + 1), !0, n, r);
              if (M) return M;
              u(N), (b = !0);
            }
            R = T === y.length - 1;
            break;
          }
          if (de.has("-" + k)) {
            if (((R = T === y.length - 1), R && rn.has("-" + k))) {
              let N = ve(d[p + 1], y, !1, n, r);
              if (N) return N;
            }
            break;
          }
        }
        p += R ? 2 : 1;
        continue;
      }
      let w = ve(y, null, !0, n, r);
      if (w) return w;
      u(y), (b = !0), p++;
    }
    if (!b) o.push("REPLY");
  } else if (f === "printf")
    for (let p = 1; p < d.length; p++) {
      let g = d[p];
      if (g === "--" || !g.startsWith("-")) break;
      if (g === "-v") {
        if (d[p + 1]) u(d[p + 1]);
        p++;
        continue;
      }
      if (g.startsWith("-v")) u(g.slice(2));
    }
  else if (f === "getopts") {
    let p = d[1] === "--" ? 1 : 0;
    if (d[2 + p]) u(d[2 + p]);
    o.push("OPTARG"), P(n, "OPTIND");
  } else if (f === "wait")
    for (let p = 1; p < d.length; p++) {
      let g = d[p];
      if (g === "--" || !g.startsWith("-")) break;
      for (let b = 1; b < g.length; b++)
        if (g[b] === "p") {
          if (b < g.length - 1) u(g.slice(b + 1));
          else if (d[p + 1]) u(d[p + 1]), p++;
          break;
        }
    }
  else if (!m && (f === "unset" || f === "unsetenv")) {
    let p = !1,
      g = !1;
    for (let b = 1; b < d.length; b++) {
      let y = L(d, b);
      if (y.startsWith("-")) {
        if (g)
          return {
            kind: "too-complex",
            reason: `'unset \u2026 ${y}' (wrapped form) \u2014 flag after name; getopt stops at first non-option`,
            nodeType: "command",
          };
        if (y !== "-f" && y !== "-v")
          return {
            kind: "too-complex",
            reason: `'unset ${y}' (wrapped form) \u2014 flag other than -f/-v (zsh -m pattern-unset, bash -n nameref) cannot be statically modelled`,
            nodeType: "command",
          };
        if (y === "-f") p = !0;
        continue;
      }
      if (((g = !0), !/^[A-Za-z_][A-Za-z0-9_]*$/.test(y)))
        return {
          kind: "too-complex",
          reason: `'unset ${y}' (wrapped form) \u2014 non-identifier operand may pathname-expand; cannot statically know which var is unset`,
          nodeType: "command",
        };
      if (p || f === "unsetenv") {
        let w = ut(
          n.get(y),
          `'${y}' no longer has a statically known value at this unset (wrapped form) \u2014 cannot verify what the command leaves behind`,
          "command",
        );
        if (w !== null) return w;
        continue;
      }
      if (SPe(y))
        return {
          kind: "too-complex",
          reason: `'unset' targets shell variable ${y} (exec-influencing / integer-attr / IFS / PS4)`,
          nodeType: "command",
        };
      if (s) {
        let w = we(
          `'unset ${y}' is in a command carrying an expansion that can fail at runtime \u2014 whether the name is cleared cannot be statically verified`,
        );
        if (w) return w;
      }
      ft(n, y, i);
    }
  } else if (f === "print")
    for (let p = 1; p < d.length; p++) {
      let g = d[p];
      if (g === "--" || g === "-" || !g.startsWith("-")) break;
      let b = !1;
      for (let y = 1; y < g.length; y++) {
        let w = g.charAt(y);
        if (w === "v") {
          let R = y < g.length - 1 ? g.slice(y + 1) : d[p + 1];
          if (R) u(R);
          b = y === g.length - 1;
          break;
        }
        if (As.has("-" + w)) {
          b = y === g.length - 1;
          break;
        }
      }
      if (b) p++;
    }
  else if (f === "set")
    for (let p = 1; p < d.length; p++) {
      let g = d[p];
      if (g === "--" || !/^[-+]/.test(g)) break;
      let b = g.indexOf("A", 1);
      if (b === -1) {
        if (g.endsWith("o")) p++;
        continue;
      }
      if (b < g.length - 1) u(g.slice(b + 1));
      else if (d[p + 1]) u(d[p + 1]);
      break;
    }
  else if (f === "mapfile" || f === "readarray") {
    let p = !1;
    for (let g = 1; g < d.length; g++) {
      let b = L(d, g);
      if (b.startsWith("-")) {
        if (/^-[dnOsuCc]$/.test(b)) g++;
        continue;
      }
      u(b), (p = !0);
    }
    if (!p) o.push("MAPFILE");
  } else if (!m && (f === "cd" || f === "chdir" || f === "pushd" || f === "popd")) {
    let p = !1;
    if (f === "pushd" || f === "popd")
      for (let g = 1; g < d.length; g++) {
        let b = d[g];
        if (b === "--") break;
        if (L8e(b, "n")) {
          p = !0;
          break;
        }
        if (f === "popd" && (/^\+0*[1-9]/.test(b) || /^-0+$/.test(b))) {
          p = !0;
          break;
        }
      }
    if (!p) P(n, "PWD"), P(n, "OLDPWD");
    if (f === "pushd" || f === "popd") P(n, "DIRSTACK"), P(n, "dirstack");
  }
  let c = f !== void 0 && Ln.has(f) ? t.length + h.length : 0,
    x = X;
  if (((X += c), c > 0 && q === void 0)) {
    let p = f === "export" || f === "readonly" || d.some((b) => /^-[A-Za-z]*[xr]/.test(b)),
      g = new Set();
    for (let b of p ? d.slice(1) : []) {
      let y = /^[A-Za-z_]\w*/.exec(b);
      if (y !== null) g.add(y[0]);
    }
    Q = [
      ...(Q ?? []),
      ...t.map((b) => g.has(b.name)),
      ...h.map(({ word: b }) => g.has(/^[A-Za-z_]\w*/.exec(b)?.[0] ?? "")),
    ];
  }
  if (c > 0 && q !== void 0) {
    let p = {
        kind: "too-complex",
        reason: `A variable set in front of ${f} in this command can't be checked before it runs`,
      },
      g = [...t];
    for (let { word: b } of h) {
      let y = /^([A-Za-z_]\w*)(\+?)=([^]*)$/.exec(b);
      if (y === null) return p;
      let [, w = "", R, T = ""] = y;
      g.push(R === "+" ? { name: w, value: T, isAppend: !0 } : { name: w, value: T });
    }
    if (q.length < x + g.length || (h.length > 0 && g.length > 1)) return p;
    for (let b = h.length - 1; b >= 0; b--) {
      let y = h[b]?.target;
      if (y !== void 0) o.splice(y, 1);
    }
    for (let [b, y] of g.entries()) {
      if (q[x + b] !== !0) continue;
      let w = y.isAppend ? n.get(y.name) : "",
        R = w === void 0 ? void 0 : Ee(w);
      if (xi(y.value) || SPe(y.name)) return p;
      if (R === void 0 || xi(R))
        return p.kind === "too-complex" && !I && w?.includes(D) === !0
          ? { ...p, divergentShape: !0 }
          : p;
      if (s) {
        let k = we(
          `'${y.name}' is appended to by a command carrying an expansion that can fail at runtime \u2014 whether the append happens cannot be statically verified`,
        );
        if (k) return k;
      }
      let T = (R === w ? "" : ke) + R + y.value;
      n.set(y.name, T), H.set(y.name, R + y.value);
    }
  }
  if (f !== void 0 && t.length > 0 && !(c > 0 && q !== void 0) && K4r.has(f))
    for (let p of t) u(p.name);
  for (let p of o) {
    if (SPe(p))
      return {
        kind: "too-complex",
        reason: `'${f ?? t[0]?.name}' writes shell variable ${p} (exec-influencing / integer-attr / IFS) \u2014 value cannot be statically verified`,
        nodeType: "command",
      };
    P(n, p);
  }
  return (r.push(...a), null);
}
function Xt(e, t) {
  return I
    ? null
    : {
        kind: "too-complex",
        reason: `'${e} ${S4(t)}' has a pattern the shell may expand, so this command can't be checked before it runs`,
        nodeType: "command",
        divergentShape: !0,
        keepsRemovalVerdict: !0,
      };
}
var Qt = /^([A-Za-z_]\w*)(?:\[[\s\S]*?\])?(\+?)=([\s\S]*)$/,
  fs = 16;
function Cn(e, t, n, r, i, s) {
  let o = [...t.envVars],
    a = vn.get(t.argv),
    u = !1;
  for (let [c, x] of t.argv.entries()) {
    let [, p, g, b] = Qt.exec(x) ?? [],
      [, y] = /^([A-Za-z_]\w*)\[/.exec(x) ?? [];
    if (p !== void 0 && b !== void 0)
      o.push({
        name: p,
        value: b,
        isAppend: g === "+",
        word: a?.[c],
        isOtherElement: /^\w+\[[1-9]\d*\]/.test(x),
      });
    else if (y !== void 0) o.push({ name: y, value: C }), (u = !0);
    else if (!u && (o.length > t.envVars.length || !/^(?:time|coproc|!|-p|--)$/.test(x)))
      return null;
  }
  let d = new Set(o.map((c) => c.name)),
    m = e.filter(
      (c) =>
        (c?.type === "file_redirect" || c?.type === "herestring_redirect") && Fe(c, d) !== null,
    );
  if (m.length === 0) return null;
  let _ = we(
    "A redirect in this command may read a variable the same command sets, and shells can differ on which value it gets",
  );
  if (_) return _.kind === "too-complex" ? { ..._, keepsRemovalVerdict: !0 } : _;
  let h = new Map(i),
    f = new Set();
  for (let { name: c, value: x, isAppend: p, word: g, isOtherElement: b } of o) {
    let y = x;
    if (g !== void 0 && Fe(g, f) !== null) {
      let R = [],
        T = Jt(g) ? B(g, R, h, s) : void 0;
      if (((y = typeof T === "string" ? Qt.exec(T)?.[3] : void 0), y !== void 0)) {
        let k = r.findIndex((N) => N.argv === t.argv);
        r.splice(k === -1 ? r.length : k, 0, ...R);
      }
    }
    if (b) continue;
    let w = p ? h.get(c) : "";
    if (w === void 0 || y === void 0) P(h, c);
    else h.set(c, w + y);
    f.add(c);
  }
  for (let c of m) {
    if (!Jt(c)) continue;
    let x = r.length;
    if (c.type === "file_redirect") {
      let g = We(c, r, h, s);
      if (((r.length = x), !("kind" in g))) n.push(g);
      continue;
    }
    if (In(c, r, h, s)) r.length = x;
  }
  return null;
}
function Jt(e) {
  if (e.text.length > me) return !1;
  return ((me -= e.text.length), !0);
}
function ds(e, t, n, r, i) {
  let s = W,
    o = V,
    a = n.length,
    u = [],
    d = [];
  if (I) vn.set(u, d);
  let m = [],
    _ = [],
    h = [],
    f = [...t],
    c = e.children.some((R) => R && kr.has(R.type)) ? new Map(r) : null,
    x = 0,
    p = !1;
  for (let R of e.children) {
    if (!R) continue;
    let T = ue(R);
    switch (((p ||= T), R.type)) {
      case "variable_assignment": {
        if (h.length > 0) {
          let N = Fe(R, new Set(h.map((M) => M.name)));
          if (N !== null)
            return {
              kind: "too-complex",
              reason: `Env-prefix value references \`$${N}\` assigned by an earlier env-prefix in the same command \u2014 runtime sees the earlier assignment, static analysis does not`,
              nodeType: "variable_assignment",
            };
        }
        let k = mt(R, n, r, i);
        if ("kind" in k) return k;
        if (Gn(k.name, k.value))
          return {
            kind: "too-complex",
            reason: `${k.name} has integer attribute \u2014 env-prefix arith-evals value, which can execute subscript command substitution or abort/diverge at runtime`,
            nodeType: "variable_assignment",
          };
        if (
          (h.push(
            k.isAppend
              ? { name: k.name, value: k.value, isAppend: !0 }
              : { name: k.name, value: k.value },
          ),
          T)
        )
          x = h.length - 1;
        break;
      }
      case "command_name": {
        let k = R.children[0] ?? R;
        if (ip()) {
          if (k.type === "simple_expansion" || k.type === "expansion") return A(k);
          if ((k.type === "string" || k.type === "concatenation") && zn(k)) return A(k);
        }
        let N = B(k, n, r, i);
        if (typeof N !== "string") return N;
        u.push(N), d.push(k), m.push(N8e(k.text) || ze(k));
        break;
      }
      case "word":
      case "number":
      case "raw_string":
      case "string":
      case "concatenation":
      case "arithmetic_expansion": {
        let k = B(R, n, r, i);
        if (typeof k !== "string") return k;
        if (/^--?[\nA-Za-z0-9_]/.test(k) && xi(k))
          return {
            kind: "too-complex",
            reason: "Argument starting with `-` contains runtime-determined content",
            nodeType: R.type,
          };
        if (
          (u.push(k),
          d.push(R),
          m.push(N8e(R.text) || ze(R)),
          R.type === "string" && !r.has("PWD") && P8s.test(R.text))
        )
          _.push({ start: R.startIndex, end: R.endIndex });
        break;
      }
      case "simple_expansion": {
        W++;
        let k = Ae(R, r, !1);
        if (typeof k !== "string") return k;
        u.push(k), d.push(R), m.push(!0);
        break;
      }
      case "file_redirect": {
        let k = h[0]?.name;
        if (k !== void 0 && T) {
          let M = Ie(k);
          if (M) return M;
        }
        let N = We(R, n, r, i);
        if ("kind" in N) return N;
        f.push(N);
        break;
      }
      case "herestring_redirect": {
        W++;
        let k = h[0]?.name;
        if (k !== void 0 && T) {
          let M = Ie(k);
          if (M) return M;
        }
        let N = In(R, n, r, i);
        if (N) return N;
        break;
      }
      default:
        return A(R);
    }
  }
  if (c) {
    let R = Cn(e.children, { argv: u, envVars: h }, f, n, r, i);
    if (R) return R;
  }
  let g = h[0]?.name;
  if (x > 0 && g !== void 0) {
    let R = Ie(g);
    if (R) return R;
  }
  {
    let R = us(u, h, r, i, a > 0, p);
    if (R) return R;
  }
  if (c) An(r, c);
  let b = (R, T) =>
      R === "" || /["'\\ \t\n$`;|&<>(){}#]/.test(R) || (T === 0 && R.includes("="))
        ? `'${R.replaceAll("'", "'\\''")}'`
        : R,
    y =
      /\$[A-Za-z_]/.test(e.text) ||
      e.text.includes(`
`)
        ? [
            ...h.map((R) => `${R.name}${R.isAppend && HZt() ? "+" : ""}=${b(R.value)}`),
            ...u.map((R, T) => b(R, T)),
          ].join(" ")
        : e.text,
    w = N8e(e.text);
  return {
    kind: "simple",
    commands: [
      {
        argv: u,
        envVars: h,
        redirects: f,
        text: y,
        hasUnquotedGlob: w,
        argvSourceLiteral: W === s,
        carveOutMayDesyncQuoteScan: V !== o,
        argvUnquotedGlob: m,
        ...(_.length > 0 && { atShellCwd: { start: e.startIndex, end: e.endIndex, words: _ } }),
      },
    ],
    bareAssignmentNames: [],
  };
}
function ze(e) {
  switch (e.type) {
    case "word":
    case "number":
      if (!lt.test(e.text)) return !1;
      for (let t = 0; t < e.text.length; t++)
        if (e.text[t] === "\\") t++;
        else if (lt.test(e.text[t])) return !0;
      return !1;
    case "string":
    case "raw_string":
    case "simple_expansion":
    case "arithmetic_expansion":
      return !1;
    case "concatenation":
      return e.children.some((t) => t !== null && ze(t));
    default:
      return !0;
  }
}
function kt(e, t, n, r) {
  if (ce && Be(e, "heredoc_redirect")) return A(e);
  let i = new Map(n),
    s = t.length,
    o = !1;
  {
    let a = Buffer.from(e.text, "utf8"),
      u = (_) => _ === 32 || _ === 9 || _ === 10 || _ === 13 || _ === 59 || _ === 38,
      d = (_, h) => {
        let f = _;
        while (f < h) {
          let c = a[f];
          if (u(c)) f++;
          else if (c === 92 && (a[f + 1] === 10 || (a[f + 1] === 13 && a[f + 2] === 10)))
            f += a[f + 1] === 13 ? 3 : 2;
          else return !1;
        }
        return !0;
      },
      m = 0;
    for (let _ of e.children) {
      if (!_) continue;
      let h = _.startIndex - e.startIndex;
      if (!d(m, h))
        return {
          kind: "too-complex",
          reason: "command substitution contains bytes no parsed node accounts for",
        };
      m = _.endIndex - e.startIndex;
    }
    if (!d(m, a.length))
      return {
        kind: "too-complex",
        reason: "command substitution contains bytes no parsed node accounts for",
      };
  }
  for (let a of e.children) {
    if (!a) continue;
    if (a.type === "$(" || a.type === "`" || a.type === ")") continue;
    if (a.type !== "comment") o = !0;
    let u = O(a, t, i, r);
    if (u) return u;
  }
  if (o && t.length === s) oe(t, e);
  return null;
}
function B(e, t, n, r) {
  if (!e) return { kind: "too-complex", reason: "Null argument node" };
  switch (e.type) {
    case "word": {
      if (aoo.test(e.text))
        return {
          kind: "too-complex",
          reason: "Word contains brace expansion syntax",
          nodeType: "word",
          differential: !0,
        };
      if (ot.test(e.text) || at.test(e.text))
        return {
          kind: "too-complex",
          reason: "Brace body contains backslash-escaped brace",
          nodeType: "word",
          differential: !0,
        };
      if (U4r.test(e.text))
        return {
          kind: "too-complex",
          reason: "Word contains unescaped ` or $ \u2014 parser missed expansion",
          nodeType: "word",
          differential: !0,
        };
      if (M8s.test(e.text))
        return {
          kind: "too-complex",
          reason: "Word contains unescaped quote \u2014 parser absorbed quote into brace-body word",
          nodeType: "word",
        };
      return e.text.replace(/\\(.)/g, "$1");
    }
    case "number":
      if (e.children.length > 0)
        return {
          kind: "too-complex",
          reason: "Number node contains expansion (NN# arithmetic base syntax)",
          nodeType: e.children[0]?.type,
        };
      return e.text;
    case "raw_string":
      return Wn(e.text);
    case "string":
      return Dn(e, t, n, r);
    case "concatenation": {
      if (aoo.test(e.text))
        return {
          kind: "too-complex",
          reason: "Brace expansion",
          nodeType: "concatenation",
          differential: !0,
        };
      if (ot.test(e.text) || at.test(e.text))
        return {
          kind: "too-complex",
          reason: "Brace body contains backslash-escaped brace",
          nodeType: "concatenation",
          differential: !0,
        };
      let i = "",
        s = !1,
        o = e.startIndex;
      for (let a = 0; a < e.children.length; a++) {
        let u = e.children[a];
        if (!u) continue;
        if (u.startIndex > o)
          return {
            kind: "too-complex",
            reason:
              "Concatenation has unparsed bytes between children \u2014 parser dropped content that shell will see",
            nodeType: "concatenation",
          };
        if (((o = u.endIndex), u.type === "word" && u.text.includes("{"))) s = !0;
        if (
          (u.type === "simple_expansion" || u.type === "expansion") &&
          (e.children[a + 1]?.text.startsWith("[") ||
            /^:[a-zA-Z&]/.test(e.children[a + 1]?.text ?? ""))
        )
          return {
            kind: "too-complex",
            reason: "zsh $name[expr] / $name:mod in bare concatenation \u2014 recursive eval",
            nodeType: "concatenation",
            differential: !0,
          };
        let d = B(u, t, n, r);
        if (typeof d !== "string") return d;
        i += d;
      }
      if (s && (i.includes(",") || i.includes("..")))
        return {
          kind: "too-complex",
          reason: "Brace expansion (unquoted `{` in concatenation with `,`/`..`)",
          nodeType: "concatenation",
        };
      if (B4r.test(i))
        return {
          kind: "too-complex",
          reason: "zsh ~[ dynamic directory syntax (post-collapse)",
          nodeType: "concatenation",
          differential: !0,
        };
      if (j4r.test(i))
        return {
          kind: "too-complex",
          reason: "zsh =cmd expansion (post-collapse)",
          nodeType: "concatenation",
          differential: !0,
        };
      return i;
    }
    case "arithmetic_expansion": {
      W++;
      let i = Et(e);
      if (i) return i;
      return C;
    }
    case "simple_expansion":
      return (W++, Ae(e, n, !1));
    default:
      return A(e);
  }
}
function Dn(e, t, n, r) {
  let i = "",
    s = -1,
    o = !1,
    a = !1,
    u = !1,
    d;
  for (let m of e.children) {
    if (!m) continue;
    if (s !== -1 && m.startIndex > s) {
      let _ = (d ??= Buffer.from(e.text, "utf8"))
        .subarray(s - e.startIndex, m.startIndex - e.startIndex)
        .toString("utf8");
      if (_.includes("`"))
        return {
          kind: "too-complex",
          reason:
            "Unanalyzable backtick body in double-quoted string gap \u2014 shell-evaluated value unknown",
          nodeType: "string",
          differential: !0,
        };
      if (_.length > 0) (i += _), (a = !0);
    }
    switch (((s = m.endIndex), m.type)) {
      case '"':
        s = m.endIndex;
        break;
      case "string_content":
        (i += m.text.replace(/\\\n/g, "").replace(/\\([$`"\\])/g, "$1")), (a = !0);
        break;
      case Zt: {
        let _ = e.children.indexOf(m),
          h = e.children[_ + 1];
        if (h?.type === "string_content") {
          if (h.text.startsWith("["))
            return {
              kind: "too-complex",
              reason:
                "Legacy $[...] arithmetic inside double-quotes \u2014 recursive subscript eval",
              nodeType: "string",
              differential: !0,
            };
          if (/^[+^=~]/.test(h.text))
            return {
              kind: "too-complex",
              reason:
                "zsh $+/$^/$=/$~ prefix-flag expansion \u2014 value defeats downstream content checks",
              nodeType: "string",
              differential: !0,
            };
          let f = e.children[_ - 1];
          if (
            /^:[a-zA-Z&]/.test(h.text) &&
            f?.type === "simple_expansion" &&
            f.endIndex === m.startIndex &&
            f.children.some((c) => c?.type === "special_variable_name")
          )
            return {
              kind: "too-complex",
              reason: 'zsh "$name[expr]" / "$name:mod" inside double-quotes \u2014 recursive eval',
              nodeType: "string",
              differential: !0,
            };
        }
        (i += Zt), (a = !0);
        break;
      }
      case "command_substitution": {
        let _ = hs(m);
        if (_ === "DANGEROUS") return A(m);
        if (_ !== null) {
          let f = _.replace(/\n+$/, "");
          if (Er.test(m.text)) V++;
          if (
            f.includes(`
`)
          ) {
            if (/^--?[A-Za-z0-9]/.test(i + f))
              return {
                kind: "too-complex",
                reason: "cat-heredoc body would make the argument start with option syntax",
                nodeType: "command_substitution",
              };
            Le++,
              (i +=
                `
` + Vse),
              (a = !0);
            break;
          }
          Le++, (i += f), (a = !0);
          break;
        }
        let h = kt(m, t, n, r);
        if (h) return h;
        W++, (i += Vse), (o = !0);
        break;
      }
      case "simple_expansion": {
        W++;
        let _ = Ae(m, n, !0);
        if (typeof _ !== "string") return _;
        {
          let h = e.children[e.children.indexOf(m) + 1],
            f = m.children.some((c) => c?.type === "special_variable_name");
          if (
            h?.type === "string_content" &&
            (h.text.startsWith("[") || /^:[a-zA-Z&]/.test(h.text) || (f && Qr.test(h.text)))
          )
            return {
              kind: "too-complex",
              reason: 'zsh "$name[expr]" / "$name:mod" inside double-quotes \u2014 recursive eval',
              nodeType: "string",
              differential: !0,
            };
        }
        if (xi(_)) o = !0;
        else if (_ !== "") a = !0;
        else u = !0;
        i += _;
        break;
      }
      case "arithmetic_expansion": {
        let _ = Et(m);
        if (_) return _;
        W++, (i += C), (o = !0);
        break;
      }
      default:
        return A(m);
    }
  }
  if (o) {
    if ([...i.replaceAll(Vse, "").replaceAll(C, "")].length <= 1) return A(e);
  }
  if (!a && !o && !u && e.text.length > 2) {
    let m = e.text.slice(1, -1);
    if (m.includes("`") || m.includes("$("))
      return {
        kind: "too-complex",
        reason: "Delimiters-only string node contains unparsed command substitution",
        nodeType: "string",
        differential: !0,
      };
    return m;
  }
  return i;
}
var ps =
  /^(?:[0-9]+|0[xX][0-9a-fA-F]+|[0-9]+#[0-9a-zA-Z]+|[-+*/%^&|~!<>=?:(),]+|<<|>>|\*\*|&&|\|\||[<>=!]=|\$\(\(|\)\))$/;
function Et(e) {
  for (let t of e.children) {
    if (!t) continue;
    if (t.children.length === 0) {
      if (!ps.test(t.text))
        return {
          kind: "too-complex",
          reason: `Arithmetic expansion references variable or non-literal: ${t.text}`,
          nodeType: "arithmetic_expansion",
        };
      continue;
    }
    switch (t.type) {
      case "binary_expression":
      case "unary_expression":
      case "ternary_expression":
      case "parenthesized_expression": {
        let n = Et(t);
        if (n) return n;
        break;
      }
      default:
        return A(t);
    }
  }
  return null;
}
function oe(e, t) {
  e.push({
    argv: ["true"],
    envVars: [],
    redirects: [],
    text: t.text,
    hasUnquotedGlob: N8e(t.text),
  });
}
function ue(e) {
  if (e.type === "arithmetic_expansion") return !0;
  for (let t of e.children) if (t && ue(t)) return !0;
  return !1;
}
function hs(e) {
  let t = null;
  for (let i of e.children) {
    if (!i) continue;
    if (i.type === "$(" || i.type === ")") continue;
    if (i.type === "redirected_statement" && t === null) t = i;
    else return null;
  }
  if (!t) return null;
  let n = !1,
    r = null;
  for (let i of t.children) {
    if (!i) continue;
    if (i.type === "command") {
      let s = i.children.filter((a) => a);
      if (s.length !== 1) return null;
      let o = s[0];
      if (o?.type !== "command_name" || o.text !== "cat") return null;
      n = !0;
    } else if (i.type === "heredoc_redirect") {
      if (dt(i) !== null) return null;
      for (let s of i.children) {
        if (s?.type === "<<-") return null;
        if (s?.type === "heredoc_body") r = s.text;
      }
    } else return null;
  }
  if (!n || r === null) return null;
  if (xt.test(r)) return "DANGEROUS";
  if (coo(r) !== !1) return "DANGEROUS";
  return r;
}
function mt(e, t, n, r) {
  let i = null,
    s = "",
    o = !1;
  for (let a of e.children) {
    if (!a) continue;
    if (a.type === "variable_name") i = a.text;
    else if (a.type === "=" || a.type === "+=") {
      o = a.type === "+=";
      continue;
    } else if (a.type === "command_substitution") {
      let u = kt(a, t, n, r);
      if (u) return u;
      s = Vse;
    } else if (a.type === "simple_expansion") {
      let u = Ae(a, n, !0);
      if (typeof u !== "string") return u;
      s = u;
    } else {
      let u = B(a, t, n, r);
      if (typeof u !== "string") return u;
      s = u;
    }
  }
  if (i === null)
    return {
      kind: "too-complex",
      reason: "Variable assignment without name",
      nodeType: "variable_assignment",
    };
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(i))
    return {
      kind: "too-complex",
      reason: `Invalid variable name (bash treats as command): ${i}`,
      nodeType: "variable_assignment",
    };
  if (i === "IFS")
    return {
      kind: "too-complex",
      reason: "IFS assignment changes word-splitting \u2014 cannot model statically",
      nodeType: "variable_assignment",
    };
  if (i === "PS4" || i === "PROMPT4") {
    if (o)
      return {
        kind: "too-complex",
        reason: "PS4 += cannot be statically verified \u2014 combine into a single PS4= assignment",
        nodeType: "variable_assignment",
      };
    if (xi(s))
      return {
        kind: "too-complex",
        reason: "PS4 value derived from cmdsub/variable \u2014 runtime unknowable",
        nodeType: "variable_assignment",
      };
    if (!/^[A-Za-z0-9 _+:./=[\]-]*$/.test(s.replace(/\$\{[A-Za-z_][A-Za-z0-9_]*\}/g, "")))
      return {
        kind: "too-complex",
        reason:
          "PS4 value outside safe charset \u2014 only ${VAR} refs and [A-Za-z0-9 _+:.=/[]-] allowed",
        nodeType: "variable_assignment",
      };
  }
  if (s.includes("~") && !I)
    return {
      kind: "too-complex",
      reason: "Tilde in assignment value \u2014 bash may expand at assignment time",
      nodeType: "variable_assignment",
    };
  return { name: i, value: s, isAppend: o };
}
var Mn = new Set([
  "_",
  "RANDOM",
  "SECONDS",
  "LINENO",
  "BASH_COMMAND",
  "FUNCNAME",
  "EPOCHSECONDS",
  "EPOCHREALTIME",
  "SRANDOM",
  "BASHPID",
  "BASH_MONOSECONDS",
  "BASH_TRAPSIG",
  "HISTCMD",
  "ERRNO",
  "REPLY",
  "reply",
  "PIPESTATUS",
  "pipestatus",
  "BASH_SOURCE",
  "DIRSTACK",
  "GROUPS",
  "BASH_ARGV",
  "BASH_ARGC",
  "BASH_SUBSHELL",
  "BASH_LINENO",
  "BASH_ARGV0",
  "BASH_REMATCH",
  "MATCH",
  "match",
  "MBEGIN",
  "MEND",
  "mbegin",
  "mend",
  "OPTARG",
  "OPTIND",
  "argv",
  "FIGNORE",
  "fignore",
  "PSVAR",
  "psvar",
  "WATCH",
  "watch",
  "HISTCHARS",
  "histchars",
  "PS1",
  "PROMPT",
  "prompt",
  "PS2",
  "PROMPT2",
  "PS3",
  "PROMPT3",
  "PS4",
  "PROMPT4",
  "RPS1",
  "RPROMPT",
  "RPS2",
  "RPROMPT2",
]);
function Ae(e, t, n) {
  let r = null,
    i = !1;
  for (let u of e.children) {
    if (u?.type === "variable_name") {
      r = u.text;
      break;
    }
    if (u?.type === "special_variable_name") {
      (r = u.text), (i = !0);
      break;
    }
  }
  if (r === null) return A(e);
  let s = t.get(r);
  ye += s?.length ?? 0;
  let o = ye > Ze ? Fn(e) : void 0;
  if (($t(s?.length ?? 0), o !== void 0)) return o;
  let a = s === void 0 ? void 0 : Ee(s);
  if (a !== void 0) {
    if (a.includes(D)) {
      let u = A(e);
      return u.kind === "too-complex" && !I ? { ...u, divergentShape: !0 } : u;
    }
    if (Mn.has(r)) return n && st.has(r) && r !== "BASHPID" ? C : A(e);
    if (xi(a)) {
      if (!n) return A(e);
      return ((j ||= a !== C && a !== Vse), a);
    }
    if (!n) {
      if (a === "") return A(e);
      if (Ut.test(a)) return A(e);
    }
    return ((j = !0), a);
  }
  if (r === "HOME") {
    let u = yr();
    if (!n && (u === "" || Ut.test(u))) return A(e);
    return u;
  }
  if (n) {
    if (st.has(r)) return C;
    if (i && (Pr.has(r) || /^[0-9]+$/.test(r))) {
      if (r === "!" && !ge && Y4r()) {
        if (((j = !0), (pe = !0), xe)) return "";
      }
      return C;
    }
  }
  return A(e);
}
function nt(e, t) {
  he(t, e);
}
function en(e, t, n, r) {
  if (!_e || e === te) return [];
  if (J >= Vr)
    return {
      kind: "too-complex",
      reason: "Loops nested too deeply to follow the variables they change",
      nodeType: e.type,
    };
  let i = new Map(n),
    s = te,
    o = j,
    a = K,
    u = X,
    d = Q,
    m = H,
    _ = Y;
  (H = new Map(m)), (te = e), J++;
  let h = O(e, [...t], i, [...r]);
  return (
    J--,
    (te = s),
    (j = o),
    (K = a),
    (X = u),
    (Q = d),
    (H = m),
    (Y = _),
    h ?? [...n.keys()].filter((f) => i.get(f) !== n.get(f))
  );
}
function tn(e, t) {
  let n = () => {
    for (let r of t.keys()) P(t, r);
  };
  for (let r of e) {
    if (r?.type === "unset" && r.text === "unsetenv") return;
    if (
      !r ||
      r.type === "unset" ||
      r.type === "file_redirect" ||
      r.type === "heredoc_redirect" ||
      r.type === "herestring_redirect"
    )
      continue;
    if (r.type === "variable_name") {
      P(t, r.text.replace(/\\/g, ""));
      continue;
    }
    if (r.type === "word") {
      if (r.text.startsWith("-")) {
        if (r.text === "--" || /^-[fvn]+$/.test(r.text)) continue;
        n();
        continue;
      }
      if (/^\\?[A-Za-z_][A-Za-z0-9_]*$/.test(r.text)) {
        P(t, r.text.replace(/^\\/, ""));
        continue;
      }
    }
    n();
  }
}
function gt(e) {
  if (!e) return null;
  switch (e.type) {
    case "word":
    case "number":
      return e.text.replace(/\\(.)/g, "$1");
    case "raw_string":
      return e.text.slice(1, -1);
    case "string": {
      let t = e.children.filter((n) => n && n.type !== '"');
      if (t.length === 0) return "";
      if (t.length === 1 && t[0]?.type === "string_content") return t[0].text;
      return null;
    }
    case "concatenation": {
      let t = "";
      for (let n of e.children) {
        let r = gt(n);
        if (r === null) return null;
        t += r;
      }
      return t;
    }
    default:
      return null;
  }
}
function he(e, t) {
  if (
    e.type === "function_definition" ||
    e.type === "subshell" ||
    e.type === "command_substitution" ||
    e.type === "process_substitution"
  )
    return;
  if (e.type === "pipeline") {
    let n = null;
    for (let r of e.children) if (r && !Re.has(r.type)) n = r;
    if (n) he(n, t);
    return;
  }
  if (e.type === "list" || e.type === "program") {
    let n = e.children;
    for (let r = 0; r < n.length; r++) {
      let i = n[r];
      if (!i || Re.has(i.type)) continue;
      let s = r + 1;
      while (s < n.length && !n[s]) s++;
      if (n[s]?.type === "&") continue;
      he(i, t);
    }
    return;
  }
  if (e.type === "variable_assignment") {
    for (let n of e.children)
      if (n?.type === "variable_name") {
        P(t, n.text);
        break;
      }
  }
  if (e.type === "for_statement") {
    for (let n of e.children)
      if (n?.type === "variable_name") {
        P(t, n.text);
        break;
      }
  }
  if (e.type === "unset_command") tn(e.children, t);
  if (e.type === "command") {
    let n,
      r,
      i = [],
      s = [],
      o = !1;
    for (let c of e.children) {
      if (!c) continue;
      if (c.type === "command_name") (r = c), (n = gt(c.children[0] ?? c) ?? void 0), (o = !0);
      else if (
        !o ||
        c.type === "file_redirect" ||
        c.type === "herestring_redirect" ||
        c.type === "heredoc_redirect"
      );
      else i.push(gt(c) ?? ""), s.push(c);
    }
    let a = !1,
      u;
    while (n !== void 0 && (pt.has(n) || n === "!")) {
      if (
        (u === "builtin" || u === "command") &&
        n !== "builtin" &&
        n !== "command" &&
        n !== "noglob"
      )
        a = !0;
      let c = n === "!" ? void 0 : n;
      while (i.length > 0) {
        let x = i[0];
        if (/^-[-pvV]*$/.test(x)) {
          if (/[vV]/.test(x) || (c === "builtin" && /p/.test(x) && re())) a = !0;
          i.shift(), s.shift();
        } else if (/^[A-Za-z_]\w*(\[[^\]]*\])?\+?=/.test(x)) {
          if (c !== void 0 && ht.has(c) && ((On.test(x) && !xi(x)) || I) && re()) a = !0;
          let p = x.match(/^[A-Za-z_][A-Za-z0-9_]*/)[0];
          P(t, p), i.shift(), s.shift(), (c = void 0);
        } else break;
      }
      (u = c), (n = i.shift()), s.shift();
    }
    let d = i,
      m = (c) => {
        if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(c)) P(t, c);
      };
    if (n === "read" && !Pe()) {
      P(t, "REPLY");
      let c = 0,
        x = !1;
      while (c < d.length) {
        let p = d[c];
        if (!x && p === "--") {
          (x = !0), c++;
          continue;
        }
        if (!x && p.startsWith("-")) {
          if (de.has(p)) {
            c += 2;
            continue;
          }
          let g = !1;
          for (let b = 1; b < p.length; b++) {
            let y = p.charAt(b);
            if (y === "a" || y === "A") {
              m(b < p.length - 1 ? p.slice(b + 1) : (d[c + 1] ?? "")), (g = b === p.length - 1);
              break;
            }
            if (de.has("-" + y)) {
              g = b === p.length - 1;
              break;
            }
          }
          c += g ? 2 : 1;
          continue;
        }
        m(p), c++;
      }
    } else if (n === "mapfile" || n === "readarray") {
      P(t, "MAPFILE");
      for (let c = 0; c < d.length; c++) {
        let x = L(d, c);
        if (x.startsWith("-")) {
          if (/^-[dnOsuCc]$/.test(x)) c++;
          continue;
        }
        m(x);
      }
    } else if (n === "unset" && !a) tn(s, t);
    let _ = r?.children[0],
      h = _?.type === "word" ? _.text.replace(/\\(.)/g, "$1") : void 0,
      f = h !== void 0 && !K4r.has(h) && !pt.has(h) && !(q === void 0 ? Rt : Ln).has(h);
    for (let c of e.children) if (c && (c.type !== "variable_assignment" || !f)) he(c, t);
    return;
  }
  if (e.type === "declaration_command") {
    for (let n of e.children)
      if (
        n?.type === "string" ||
        n?.type === "raw_string" ||
        n?.type === "word" ||
        n?.type === "number" ||
        n?.type === "concatenation" ||
        n?.type === "variable_name"
      ) {
        let r = n.text.replace(/['"\\]/g, ""),
          i = /^([A-Za-z_][A-Za-z0-9_]*)\+?=/.exec(r);
        if (i) P(t, i[1]);
        else {
          let s = r.indexOf("=");
          if (s > 0 && r.lastIndexOf("$", s - 1) !== -1) for (let o of [...t.keys()]) P(t, o);
        }
      }
  }
  for (let n of e.children) if (n) he(n, t);
}
function se(e, t) {
  for (let [n, r] of t) {
    let i = e.get(n);
    if (i !== void 0 && i !== r) {
      let s = Ee(r);
      if (H.get(n) === s && Ee(i) !== s) Y = !0;
      P(e, n);
    }
  }
  for (let n of e.keys()) if (!t.has(n)) P(e, n);
}
function rt(e, t, n = !1) {
  if (xe && t.value === "" && !t.isAppend) {
    e.set(t.name, "");
    return;
  }
  if (n) {
    P(e, t.name);
    return;
  }
  if (t.isAppend && !e.has(t.name)) return;
  let r = e.get(t.name);
  if (r !== void 0 && r !== t.value && !t.isAppend && !xi(t.value)) {
    P(e, t.name);
    return;
  }
  let i = t.isAppend ? (r ?? "") + t.value : t.value;
  e.set(t.name, i);
}
function Wn(e) {
  return e.slice(1, -1);
}
function zn(e) {
  for (let t of e.children) {
    if (!t) continue;
    if (t.type === "simple_expansion" || t.type === "expansion") return !0;
    if (zn(t)) return !0;
  }
  return !1;
}
function ms(e) {
  if (e === "~" || e.startsWith("~/")) return "HOME";
  if (e === "~+" || e.startsWith("~+/")) return "PWD";
  if (e === "~-" || e.startsWith("~-/")) return "OLDPWD";
  return null;
}
function Fe(e, t) {
  let n = e.type === "variable_assignment";
  for (let r of e.children) {
    if (!r) continue;
    if (r.type === "variable_name") {
      if (n) continue;
      if (t.has(r.text)) return r.text;
    }
    if (r.type === "word") {
      let s = ms(r.text);
      if (s !== null && t.has(s)) return s;
    }
    let i = Fe(r, t);
    if (i !== null) return i;
  }
  return null;
}
function Fn(e) {
  return (Ge(), A(e));
}
function A(e) {
  if (e.type === "ERROR")
    return {
      kind: "too-complex",
      reason:
        pn(e.text) || (e.text.startsWith("${") && oka(e.text))
          ? "A $ followed by non-ASCII text in this command can't be checked before it runs"
          : "Parse error",
      nodeType: e.type,
    };
  let t = gs.get(e.type);
  return {
    kind: "too-complex",
    reason: `${t === void 0 ? "This command" : `${t} in this command`} can't be checked before it runs`,
    nodeType: e.type,
  };
}
var gs = new Map([
  ["simple_expansion", "A variable"],
  ["expansion", "A variable in braces"],
  ["command_substitution", "A nested command"],
  ["process_substitution", "A command used as a file"],
  ["brace_expression", "A brace pattern"],
  ["ansi_c_string", "Text with escape codes"],
  ["translated_string", "Translatable text"],
  ["test_command", "A test in brackets"],
  ["herestring_redirect", "A here-string"],
  ["heredoc_redirect", "A here-document"],
  ["subshell", "A group in parentheses"],
  ["compound_statement", "A group in braces or double parentheses"],
  ["for_statement", "A for or select loop"],
  ["c_style_for_statement", "A counting for loop"],
  ["while_statement", "A while or until loop"],
  ["until_statement", "An until loop"],
  ["if_statement", "An if statement"],
  ["case_statement", "A case statement"],
  ["function_definition", "A function definition"],
  ["array", "A list of values"],
  ["string", "Quoted text"],
  ["file_redirect", "A file redirect"],
  ["pipeline", "A pipeline"],
  ["concatenation", "Joined pieces of text"],
  ["variable_assignment", "A variable assignment"],
  ["variable_assignments", "Variable assignments"],
]);
function Yba(e) {
  let t = [],
    n = 0,
    r = !1,
    i = !1;
  while (n < e.length) {
    let s = e.charAt(n);
    if (s === "\\" && !r) {
      n += 2;
      continue;
    }
    if (s === "'" && !i) {
      (r = !r), n++;
      continue;
    }
    if (s === '"' && !r) {
      (i = !i), n++;
      continue;
    }
    if (!r && s === "$" && e[n + 1] === "{") {
      let o = 1,
        a = n + 2,
        u = !1,
        d = !1;
      while (a < e.length && o > 0) {
        let m = e.charAt(a);
        if (m === "\\" && !u) {
          a += 2;
          continue;
        }
        if (m === "'" && !d) u = !u;
        else if (m === '"' && !u) d = !d;
        else if (!u && !d) {
          if (m === "{") o++;
          else if (m === "}") o--;
        }
        a++;
      }
      t.push(e.slice(n + 2, o === 0 ? a - 1 : a)), (n = a);
      continue;
    }
    n++;
  }
  return t;
}
function Wbt(e) {
  let t = "",
    n = !1,
    r = !1;
  for (let i = 0; i < e.length; i++) {
    let s = e.charAt(i);
    if (n) {
      if (s === "'") (n = !1), (t += s);
      continue;
    }
    if (s === "\\" && !n) {
      let o = e[i + 1];
      if ((i++, o !== void 0 && !"$'\"`\\".includes(o))) t += o;
      continue;
    }
    if (s === '"') {
      (r = !r), (t += s);
      continue;
    }
    if (s === "'" && !r) {
      (n = !0), (t += s);
      continue;
    }
    t += s;
  }
  return t;
}
function o$t(e) {
  let t = "",
    n;
  for (let r = 0; r < e.length; r++) {
    let i = e.charAt(r);
    if (n === "'") {
      if (i === "'") n = void 0;
      continue;
    }
    if (n === '"') {
      if (i === "\\") r++;
      else if (i === '"') n = void 0;
      continue;
    }
    if (i === "\\") {
      r++;
      continue;
    }
    if (i === "'" || i === '"') {
      n = i;
      continue;
    }
    t += i;
  }
  return t;
}
var V4r = [
    "strftime",
    "pcre_match",
    "zstat",
    "zselect",
    "zgetattr",
    "zlistattr",
    "ztie",
    "zuntie",
    "syserror",
    "zsystem",
    "zftp",
    "zcurses",
  ],
  Bn = new Set(["zformat", "zparseopts", "zstyle", "zregexparse", "getln", "vared", ...V4r]);
function Un(e, t) {
  return e === "stat" && t.some((n) => /^-[gnNolLtTrs]*[AH]/.test(n)) && _ne()
    ? "'stat' with -A or -H \u2014 zsh's stat builtin stores its result in the variable that option names, so a tracked value cannot be statically verified"
    : null;
}
var r$t = new Set([
    "zmodload",
    "emulate",
    "sysopen",
    "sysread",
    "syswrite",
    "sysseek",
    "zpty",
    "ztcp",
    "zsocket",
    "zf_rm",
    "zf_mv",
    "zf_ln",
    "zf_chmod",
    "zf_chown",
    "zf_mkdir",
    "zf_rmdir",
    "zf_chgrp",
    "repeat",
    "foreach",
    "zcompile",
    "setopt",
    "unsetopt",
    "disable",
    "shopt",
    "autoload",
    "functions",
    ...Bn,
  ]),
  xs = new Set([
    "-exec",
    "-execdir",
    "-ok",
    "-okdir",
    "-delete",
    "-rm",
    "-fprint",
    "-fprint0",
    "-fprintf",
    "-fls",
    "-files0-from",
  ]);
function zPn(e) {
  return xs.has(e) && C8s(e);
}
var ys = new Set([
    "-name",
    "-iname",
    "-path",
    "-ipath",
    "-lname",
    "-ilname",
    "-regex",
    "-iregex",
    "-wholename",
    "-iwholename",
    "-samefile",
    "-newer",
    "-anewer",
    "-cnewer",
    "-mnewer",
    "-perm",
    "-user",
    "-group",
    "-uid",
    "-gid",
    "-size",
    "-type",
    "-xtype",
    "-fstype",
    "-inum",
    "-links",
    "-used",
    "-context",
    "-amin",
    "-cmin",
    "-mmin",
    "-atime",
    "-ctime",
    "-mtime",
    "-mindepth",
    "-maxdepth",
    "-printf",
    "-regextype",
    "-D",
    "-f",
    "-flags",
    "-Bnewer",
    "-Btime",
    "-Bmin",
    "-files0-from",
    "-xattrname",
  ]),
  _s = /^-newer[aBcm][aBcmt]$/,
  Hn = /^-(?:[EHLPXdsx]*D|f|[dsx]*[EHLPX][EHLPXdsx]*f)$/,
  bs = /^-[dsx]+f$/;
function doo(e) {
  return ys.has(e) || _s.test(e) || Hn.test(e);
}
function rqo(e) {
  return Hn.test(e);
}
function sqo(e) {
  return bs.test(e);
}
var $8e = new Set([
    "eval",
    "source",
    ".",
    "exec",
    "nocorrect",
    "fc",
    "coproc",
    "trap",
    "enable",
    "mapfile",
    "readarray",
    "hash",
    "bind",
    "complete",
    "compgen",
    "alias",
    "let",
  ]),
  Gbt = new Set(["awk", "gawk", "mawk", "nawk"]),
  Rs = /^(?:-[FvW]$|--(?:fie|a$|as))/;
function coo(e) {
  if (/(?<![A-Za-z_])system[\s\\]*\(/.test(e))
    return "awk program contains system() which executes arbitrary commands";
  if (/(?:^|[^|])\|&?[^/|%";#{}]*"/.test(e) || /(?:^|[^|])\|&?[\s\\]*getline\b/.test(e))
    return 'awk program contains a command pipe (| "cmd" or | getline) which executes arbitrary commands';
  if (/@[\s\\]*(?:load|include)\b|@[\s\\]*\w+(?:::\w+)?(?:\[[^\]]*\])*[\s\\]*\(/.test(e))
    return "awk program contains @load/@include or an @indirect call which can execute arbitrary code";
  if (/(?<![A-Za-z_])extension[\s\\]*\(/.test(e))
    return "awk program contains extension() which loads arbitrary native code (legacy gawk)";
  if (/"\/inet[46]?\//.test(e))
    return "awk program opens a gawk /inet/ network socket which can exfiltrate data";
  return !1;
}
var qit = new Set(["bash", "sh", "zsh", "dash", "ksh", "mksh", "ash", "hush", "rbash"]),
  ks = new Set(["busybox", "toybox", "wsl", "su", "runuser"]),
  Sne = new Set([...qit, "fish", "csh", "tcsh", "rsh", ...ks, "cmd", "powershell", "pwsh"]),
  U8e = new Set([
    "time",
    "command",
    "builtin",
    "noglob",
    "env",
    "nice",
    "nohup",
    "sudo",
    "doas",
    "stdbuf",
    "timeout",
  ]),
  Mke = new Set([
    "watch",
    "ionice",
    "chrt",
    "setsid",
    "taskset",
    "strace",
    "ltrace",
    "script",
    "flock",
    "unshare",
    "nsenter",
    "sandbox-exec",
  ]);
function Zn(e) {
  return r$t.has(e) && (!Bn.has(e) || _ne());
}
function Xba(e) {
  let t = jI(e);
  return $8e.has(e) || Zn(e) || Mke.has(e) || Mke.has(t) || t === "rm" || t === "rmdir";
}
var H8s = {
    test: new Set(["-v", "-R", "-t"]),
    "[": new Set(["-v", "-R", "-t"]),
    "[[": new Set(["-v", "-R", "-t"]),
    printf: new Set(["-v"]),
    read: new Set(["-a"]),
    unset: new Set(["-v"]),
    wait: new Set(["-p"]),
  },
  uoo = new Set(["-eq", "-ne", "-lt", "-le", "-gt", "-ge"]),
  KPn = /^-?(0[xX][0-9a-fA-F]+|[0-9]+#[0-9a-zA-Z]+|[0-9]+)$/,
  N8s = new Set(["read", "unset"]),
  nn = new Set([
    "declare",
    "typeset",
    "local",
    "export",
    "readonly",
    "private",
    "float",
    "integer",
  ]),
  F8s = /^[+-][-+\w:]*P/,
  FZt = new Set([
    "declare",
    "typeset",
    "local",
    "export",
    "readonly",
    "print",
    "getopts",
    "set",
    "zparseopts",
    "zformat",
    "zstyle",
    ...V4r,
    "autoload",
    "shift",
    "exit",
    "return",
    "break",
    "continue",
    "bye",
    "logout",
    "vared",
    "private",
    "getln",
    "zregexparse",
    "float",
    "integer",
  ]),
  $8s = new Set([
    "pipefail",
    "errexit",
    "nounset",
    "xtrace",
    "noglob",
    "noclobber",
    "verbose",
    "monitor",
    "notify",
    "vi",
    "emacs",
    "errtrace",
    "functrace",
    "hashall",
    "physical",
    "ignoreeof",
  ]),
  U8s = new Set(["e", "u", "x", "f", "C", "v", "m", "b", "E", "T", "h", "P", "n"]),
  Es = new Set([
    "path",
    "home",
    "dirstack",
    "tmpprefix",
    "bash_env",
    "env",
    "cdpath",
    "globignore",
    "shell",
    "fpath",
    "bash_loadables_path",
    "module_path",
    "manpath",
    "mailpath",
    "readnullcmd",
    "nullcmd",
    "histfile",
    "zdotdir",
    "functions",
    "commands",
    "aliases",
    "galiases",
    "saliases",
    "bash_cmds",
    "bash_aliases",
    "execignore",
    "bash_source_path",
    "lang",
    "language",
    "lc_all",
    "lc_ctype",
    "lc_collate",
    "lc_messages",
    "lc_numeric",
    "lc_time",
    "histchars",
    "textdomain",
    "textdomaindir",
  ]),
  wt = new Set([
    "RANDOM",
    "SECONDS",
    "LINENO",
    "OPTIND",
    "MAILCHECK",
    "HISTCMD",
    "SRANDOM",
    "EPOCHSECONDS",
    "EPOCHREALTIME",
    "BASHPID",
    "BASH_MONOSECONDS",
    "BASH_TRAPSIG",
    "COLUMNS",
    "LINES",
    "SHLVL",
    "ERRNO",
    "TMOUT",
    "HISTSIZE",
    "SAVEHIST",
    "TRY_BLOCK_ERROR",
    "TRY_BLOCK_INTERRUPT",
    "KEYTIMEOUT",
    "LISTMAX",
    "LOGCHECK",
    "PERIOD",
    "FUNCNEST",
    "UID",
    "EUID",
    "GID",
    "EGID",
    "REPORTTIME",
    "REPORTMEMORY",
    "DIRSTACKSIZE",
    "BAUD",
    "ZLE_RPROMPT_INDENT",
    "MBEGIN",
    "MEND",
    "PPID",
    "ARGC",
    "ZSH_SUBSHELL",
    "TTYIDLE",
    "status",
  ]);
function Gn(e, t) {
  if (!wt.has(e)) return !1;
  if (t.includes("[") || t.includes("`") || /\$\(/.test(t) || xi(t)) return !0;
  if (!/^(0|[1-9][0-9]{0,17})$/.test(t)) return !0;
  return !1;
}
function iqo(e) {
  let t = e.toLowerCase();
  return Es.has(t) || t.startsWith("ld_") || t.startsWith("dyld_") || t.startsWith("bash_func_");
}
function SPe(e) {
  return iqo(e) || e === "IFS" || e === "PS4" || e === "PROMPT4" || wt.has(e);
}
var de = new Set(["-p", "-d", "-n", "-N", "-t", "-u", "-i"]),
  rn = new Set(["-p", "-t", "-n"]),
  sn = new Set(["-t", "-n", "-N"]),
  on = /^(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)$/,
  ws = /^[A-Za-z_][A-Za-z0-9_]*\[/,
  As = new Set(["-f", "-C", "-x", "-X", "-u"]),
  xt = /\/proc\/.*\/environ/,
  Oe = /\n[^\S\n]*#/;
function qse(e, t) {
  let n = t?.sourceGlobRecord !== !1,
    r = null;
  for (let i of e) {
    let s = i.argv,
      o = !1;
    for (;;) {
      let h = s[0] === void 0 ? void 0 : jI(s[0]),
        f =
          h === "time" ||
          h === "nohup" ||
          h === "timeout" ||
          h === "nice" ||
          h === "stdbuf" ||
          h === "env" ||
          h === "command" ||
          h === "xargs"
            ? h
            : s[0];
      if (f === "time" || f === "nohup") {
        if (((s = s.slice(1)), s[0] !== void 0 && !/^[\w./~+-]+$/.test(s[0])))
          return { ok: !1, reason: `'${f} ${s[0]}' can't be checked before it runs` };
      } else if (f === "timeout") {
        let c = 1;
        while (c < s.length) {
          let x = s[c];
          if (x === "--foreground" || x === "--preserve-status" || x === "--verbose") c++;
          else if (/^--(?:kill-after|signal)=[A-Za-z0-9_.+-]+$/.test(x)) c++;
          else if (
            (x === "--kill-after" || x === "--signal") &&
            s[c + 1] &&
            /^[A-Za-z0-9_.+-]+$/.test(s[c + 1])
          )
            c += 2;
          else if (x.startsWith("--"))
            return { ok: !1, reason: `'timeout ${x}' can't be checked before it runs` };
          else if (x === "-v") c++;
          else if ((x === "-k" || x === "-s") && s[c + 1] && /^[A-Za-z0-9_.+-]+$/.test(s[c + 1]))
            c += 2;
          else if (/^-[ks][A-Za-z0-9_.+-]+$/.test(x)) c++;
          else if (x.startsWith("-"))
            return { ok: !1, reason: `'timeout ${x}' can't be checked before it runs` };
          else break;
        }
        if (s[c] && /^\d+(?:\.\d+)?[smhd]?$/.test(s[c])) s = s.slice(c + 1);
        else if (s[c])
          return { ok: !1, reason: `timeout duration '${s[c]}' can't be checked before it runs` };
        else break;
      } else if (f === "nice")
        if (s[1] === "-n" && s[2] && /^-?\d+$/.test(s[2])) s = s.slice(3);
        else if (s[1] && /^-\d+$/.test(s[1])) s = s.slice(2);
        else if (s[1] && (/[$(`]/.test(s[1]) || xi(s[1])))
          return {
            ok: !1,
            reason: `nice argument '${s[1]}' contains expansion \u2014 cannot statically determine wrapped command`,
          };
        else s = s.slice(1);
      else if (f === "env") {
        let c = 1;
        while (c < s.length) {
          let x = L(s, c);
          if (x.includes("=") && !x.startsWith("-")) c++;
          else if (x === "-i" || x === "-0" || x === "-v") c++;
          else if (x === "-u" && s[c + 1]) c += 2;
          else if (x.startsWith("-"))
            return { ok: !1, reason: `'env ${x}' can't be checked before it runs` };
          else break;
        }
        if (c < s.length) s = s.slice(c);
        else break;
      } else if (f === "stdbuf") {
        let c = 1;
        while (c < s.length) {
          let x = s[c];
          if (Ar.test(x) && s[c + 1]) c += 2;
          else if (Sr.test(x)) c++;
          else if (Tr.test(x)) c++;
          else if (x.startsWith("-"))
            return { ok: !1, reason: `'stdbuf ${x}' can't be checked before it runs` };
          else break;
        }
        if (c > 1 && c < s.length) s = s.slice(c);
        else break;
      } else if (f === "command") {
        let c = 1,
          x = !1;
        while (c < s.length && L(s, c).startsWith("-") && s[c] !== "--") {
          let p = s[c];
          if (!/^-[pvV]+$/.test(p))
            return { ok: !1, reason: `'command ${p}' can't be checked before it runs` };
          if (p.includes("v") || p.includes("V")) x = !0;
          c++;
        }
        if (s[c] === "--") c++;
        if (x || c >= s.length) break;
        s = s.slice(c);
      } else if (s[0] === "builtin" || s[0] === "noglob") {
        let c = s[0] === "builtin" && s[1] === "--" ? 2 : 1;
        if (c < s.length) s = s.slice(c);
        else break;
      } else if (f === "xargs")
        if (s.length >= 2 && !L(s, 1).startsWith("-")) (s = s.slice(1)), (o = !0);
        else break;
      else break;
    }
    let a = s[0];
    if (a === void 0) continue;
    let u = jI(a);
    if (a === "")
      return { ok: !1, reason: "Empty command name \u2014 argv[0] may not reflect what bash runs" };
    if (xi(a))
      return { ok: !1, reason: "Command name is runtime-determined (placeholder argv[0])" };
    if (a.startsWith("-") || a.startsWith("|") || a.startsWith("&"))
      return { ok: !1, reason: "Command appears to be an incomplete fragment" };
    let d = Mr(H8s, u),
      m = u === "test" || u === "[" || u === "[[";
    if (d !== void 0)
      for (let h = 1; h < s.length; h++) {
        let f = s[h],
          c = s[h + 1];
        if (d.has(f) && c !== void 0 && (c.includes("[") || xi(c)))
          return {
            ok: !1,
            reason: `'${u} ${f}' operand contains array subscript or runtime-determined value \u2014 bash evaluates $(cmd) in subscripts`,
          };
        if (m) {
          if (f === "-t" && c !== void 0 && !KPn.test(c))
            return {
              ok: !1,
              reason: `'${u} -t' operand is non-numeric \u2014 zsh arith-evals identifiers (may run $(cmd))`,
            };
          continue;
        }
        if (f.length > 2 && f[0] === "-" && f[1] !== "-" && !f.includes("[")) {
          for (let x of d)
            if (x.length === 2 && f.includes(x.charAt(1))) {
              let p = s[h + 1];
              if (p !== void 0 && (p.includes("[") || xi(p)))
                return {
                  ok: !1,
                  reason: `'${u} ${x}' (combined in '${f}') operand contains array subscript \u2014 bash evaluates $(cmd) in subscripts`,
                };
            }
        }
        if (f.length > 2 && f[0] === "-" && u !== "read")
          for (let x of d) {
            if (x.length !== 2) continue;
            let p = f.indexOf(x.charAt(1), 1);
            if (p === -1 || p === f.length - 1) continue;
            let g = f.slice(p + 1);
            if (/[A-Za-z_][A-Za-z0-9_]*\[/.test(g) || xi(g))
              return {
                ok: !1,
                reason: `'${u} ${x}' (fused in '${f}') operand contains array subscript \u2014 bash evaluates $(cmd) in subscripts`,
              };
          }
      }
    if (m)
      for (let h = 2; h < s.length; h++) {
        if (!uoo.has(s[h])) continue;
        for (let f of [s[h - 1], s[h + 1]]) {
          if (f === void 0) continue;
          if (f.includes("[") || !KPn.test(f))
            return {
              ok: !1,
              reason: `'${u} ... ${s[h]} ...' operand is non-numeric \u2014 \`[[\` arithmetically evaluates identifiers/subscripts (may run $(cmd))`,
            };
        }
      }
    if (N8s.has(u)) {
      let h = !1;
      for (let f = 1; f < s.length; f++) {
        let c = s[f];
        if (h !== !1) {
          let x = h;
          if (((h = !1), x === "numeric" && !on.test(c)))
            return {
              ok: !1,
              reason: `'read ${s[f - 1]}' operand '${c}' is non-numeric \u2014 zsh arith-evals subscripts/expressions (may run $(cmd))`,
            };
          if (
            x === "prompt" &&
            (ws.test(c) || (c[0] === "-" && /[A-Za-z_][A-Za-z0-9_]*\[/.test(c)) || c.includes(Vse))
          )
            return {
              ok: !1,
              reason: `'read ${s[f - 1]}' operand '${c}' is a subscripted NAME, dash-prefixed with a subscript, or runtime-determined \u2014 zsh -p takes no operand; may arith-eval the subscript and run $(cmd)`,
            };
          continue;
        }
        if (c[0] === "-") {
          if (u === "read") {
            if (sn.has(c)) h = "numeric";
            else if (c === "-p") h = "prompt";
            else if (de.has(c)) h = "string";
            else if (c.length > 2)
              for (let x = 1; x < c.length; x++) {
                let p = "-" + c[x],
                  g = sn.has(p);
                if (g || de.has(p)) {
                  if (x === c.length - 1) h = g ? "numeric" : p === "-p" ? "prompt" : "string";
                  else if (g && !on.test(c.slice(x + 1)))
                    return {
                      ok: !1,
                      reason: `'read ${p}' (fused in '${c}') operand is non-numeric \u2014 zsh arith-evals subscripts/expressions (may run $(cmd))`,
                    };
                  else if (p === "-p") {
                    let b = c.slice(x + 1);
                    if (/[A-Za-z_][A-Za-z0-9_]*\[/.test(b) || b.includes(Vse))
                      return {
                        ok: !1,
                        reason: `'read -p' fused remainder '${b}' contains a subscripted identifier or cmdsub \u2014 on zsh (-p is no-arg) this may reach matheval via a following option and run $(cmd)`,
                      };
                  }
                  break;
                }
              }
          }
          continue;
        }
        if (c.includes("[") || xi(c))
          return {
            ok: !1,
            reason: `'${u}' positional NAME '${c}' contains array subscript or runtime-determined value \u2014 bash evaluates $(cmd) in subscripts`,
          };
      }
    }
    if (FZt.has(u)) {
      let h = u === "declare" || u === "typeset" || u === "local",
        f = h || u === "export" || u === "readonly",
        c = h || u === "readonly",
        x = !1,
        p = !1;
      for (let y = 1; y < s.length; y++) {
        let w = s[y];
        if (c) {
          if (/^[+-].*f/.test(w)) x = !0;
          if (/^[+-].*[uU]/.test(w)) p = !0;
          if (x && p)
            return {
              ok: !1,
              reason: `'${u}' with both -f and -u/-U flags (reached as plain command via wrapper/quote) \u2014 zsh marks a function for autoload (synonym of 'autoload')`,
            };
        }
        if (h && _t.test(w))
          return {
            ok: !1,
            reason: `'${u}' with -n/-i/-a/-A/-E/-F/-L/-R/-Z/-l/-u flag (reached as plain command via wrapper/quote) changes assignment eval semantics`,
          };
        if (nn.has(u) && /^[+-].*[iluEFLRZ]/.test(w))
          return {
            ok: !1,
            reason: `'${u}' with -i/-E/-F/-L/-R/-Z/-l/-u flag (reached as plain command via wrapper/quote) \u2014 zsh bin_typeset mathevals, width-truncates, or case-converts the value`,
          };
        if ((f || u === "private") && /^[+-].*m/.test(w))
          return {
            ok: !1,
            reason: `'${u}' with -m/+m flag (reached as plain command via wrapper/quote) \u2014 zsh pattern-assigns every matching variable`,
          };
        if (nn.has(u) && /^[+-].*T/.test(w))
          return {
            ok: !1,
            reason: `'${u} -T' creates a user-defined zsh tied pair \u2014 tracked literals for its operands are unreliable`,
          };
        let R = w.includes("[") && /[$`]/.test(w);
        if (R || xi(w))
          return {
            ok: !1,
            reason: R
              ? `'${u}' operand '${S4(w)}' contains array subscript with expansion \u2014 shell arith-evals $(cmd) in subscripts`
              : `'${u}' operand '${S4(w)}' is runtime-determined and may carry an array subscript \u2014 shell arith-evals $(cmd) in subscripts`,
          };
        if ((u === "float" || u === "integer") && !/^[+-]/.test(w))
          return {
            ok: !1,
            reason: `zsh '${u}' operand \u2014 implicit typeset -E/-i arithmetically evaluates the (existing or assigned) value`,
          };
      }
      let g = f && a === u ? gn(u, s.slice(1)) : null;
      if (g !== null) return { ok: !1, reason: g };
      let b = a === u && (t?.hasLoop !== !1 || i !== e.at(-1)) ? xn(u, s.slice(1)) : null;
      if (b !== null) return { ok: !1, reason: b };
    }
    if (u === "printf")
      for (let h = 1; h < s.length; h++) {
        let f = L(s, h),
          c = f.includes("[") && /[$`]/.test(f);
        if (c || xi(f))
          return {
            ok: !1,
            reason: c
              ? `printf operand '${S4(f)}' contains array subscript with expansion \u2014 zsh arith-evals %d/%i operands (may run $(cmd))`
              : `printf operand '${S4(f)}' is runtime-determined and may carry an array subscript \u2014 zsh arith-evals %d/%i operands (may run $(cmd))`,
          };
      }
    if (u === "set")
      for (let h = 1; h < s.length; h++) {
        let f = s[h];
        if (f === "--") break;
        if (!/^[-+]/.test(f)) continue;
        for (let c = 1; c < f.length; c++) {
          let x = f.charAt(c);
          if (x === "o") {
            let p = c < f.length - 1 ? f.slice(c + 1) : s[h + 1];
            if (p !== void 0 && p !== "" && !$8s.has(p.toLowerCase().replace(/[_-]/g, "")))
              return {
                ok: !1,
                reason: `'set -o/+o ${p}' changes shell parsing/globbing state \u2014 can enable globsubst/extendedglob and defeat static analysis`,
              };
            if (c === f.length - 1) h++;
            break;
          }
          if (x === "A") break;
          if (!U8s.has(x))
            return {
              ok: !1,
              reason: `'set ${f[0]}${x}' changes shell option state (allexport/keyword/\u2026) \u2014 defeats static env-var analysis; see SET_O_SAFE_LETTERS`,
            };
        }
      }
    if (u === "print" && s.some((h) => F8s.test(h)))
      return { ok: !1, reason: "What 'print -P' expands can't be checked before it runs" };
    if (u === "jobs")
      for (let h = 1; h < s.length; h++) {
        let f = s[h];
        if (/^[+-].*x/.test(f))
          return { ok: !1, reason: "What 'jobs -x' starts can't be checked before it runs" };
      }
    if (Z4r.has(a))
      return {
        ok: !1,
        reason: `Shell keyword '${u}' as command name \u2014 tree-sitter mis-parse`,
      };
    if (o) {
      if (u === "find" || u === "jq")
        return { ok: !1, reason: `What xargs adds to ${u} can't be checked before it runs` };
      if (Gbt.has(u)) {
        let h = !1;
        for (let f = 1; f < s.length; f++) {
          let c = s[f];
          if (c === "--") {
            h = f + 1 < s.length;
            break;
          }
          if (c === "-" || !c.startsWith("-")) {
            h = !0;
            break;
          }
          if (!c.includes("=") && Rs.test(c)) f++;
        }
        if (!h)
          return { ok: !1, reason: `The program xargs gives ${u} can't be checked before it runs` };
      }
    }
    if (u === "jq") {
      for (let h of s) {
        if (/\bsystem\s*\(/.test(h))
          return {
            ok: !1,
            reason: "jq command contains system() function which executes arbitrary commands",
          };
        if (/\b(?:include|import)\b/.test(h))
          return {
            ok: !1,
            reason:
              'jq command contains include/import \u2014 modules can load arbitrary .jq files via {search:"."} and call env or other builtins',
          };
      }
      if (
        s.some((h) =>
          /^(?:-[A-Za-z]*[fL]|--(?:from-file|rawfile|slurpfile|library-path)(?:$|=))/.test(h),
        )
      )
        return {
          ok: !1,
          reason:
            "jq command contains dangerous flags that could execute code or read arbitrary files",
        };
    }
    if (Gbt.has(u)) {
      if (i.hasUnquotedGlob || (n && F8e(i)))
        return {
          ok: !1,
          reason:
            "awk command contains unquoted glob characters \u2014 could glob-expand to a planted program or flag before awk runs",
        };
      for (let h of s) {
        let f = coo(h);
        if (f !== !1) return { ok: !1, reason: f };
        if (xi(h))
          return { ok: !1, reason: "awk is given text that can't be checked before it runs" };
      }
      if (
        s.some((h) => /^-[bcCghIkMnNOPrsStV]*[fEileDW]/.test(h) || /^--(?:fil|e|i|lo|s|de)/.test(h))
      )
        return { ok: !1, reason: "awk has an option that can't be checked before it runs" };
    }
    if (u === "find") {
      if (i.hasUnquotedGlob || (n && F8e(i)))
        return {
          ok: !1,
          reason:
            "find contains unquoted glob characters \u2014 could glob-expand to a dangerous action before find runs",
        };
      let h = !1;
      for (let f = 1; f < s.length; f++) {
        let c = s[f],
          x = h;
        if (((h = !1), zPn(c)))
          return {
            ok: !1,
            reason: `find with '${c}' executes commands or modifies files \u2014 cannot be auto-allowed by a Bash(find:*) prefix rule`,
          };
        if (sqo(c))
          return {
            ok: !1,
            reason: `find option '${c}' is read differently by different versions of find \u2014 could hide a following action`,
          };
        if (!x && rqo(c)) {
          h = !0;
          continue;
        }
        if (!x && doo(c)) {
          f++;
          continue;
        }
        if (xi(c))
          return {
            ok: !1,
            reason:
              "find argument is runtime-determined \u2014 could resolve to a dangerous action",
          };
        if (/[[\]*?]/.test(c))
          return {
            ok: !1,
            reason: `find argument '${c}' contains glob characters \u2014 could glob-expand to a dangerous action`,
          };
      }
    }
    if (Zn(a)) return { ok: !1, reason: `Zsh builtin '${u}' can bypass security checks` };
    let _ = Un(a, s.slice(1));
    if (_ !== null) return { ok: !1, reason: _ };
    if ($8e.has(a))
      if (u === "fc" && !s.slice(1).some((h) => /^[+-].*[es]/.test(h)));
      else if (u === "compgen" && !s.slice(1).some((h) => /^[+-].*[CFW]/.test(h)));
      else return { ok: !1, reason: `'${u}' evaluates arguments as shell code` };
    if (Mke.has(u) && s.length > 1)
      return { ok: !1, reason: `What '${u}' starts can't be checked before it runs` };
    for (let h of i.argv)
      if (h.includes("/proc/") && xt.test(h))
        return { ok: !1, reason: "Accesses /proc/*/environ which may expose secrets" };
    for (let h of i.redirects)
      if (h.target.includes("/proc/") && xt.test(h.target))
        return { ok: !1, reason: "Accesses /proc/*/environ which may expose secrets" };
    for (let h of i.argv)
      if (
        h.includes(`
`) &&
        Oe.test(h)
      )
        r ??= {
          ok: !1,
          kind: "newline-hash",
          reason:
            "Newline followed by # inside a quoted argument can hide arguments from path validation",
        };
    for (let h of i.envVars)
      if (
        h.value.includes(`
`) &&
        Oe.test(h.value)
      )
        r ??= {
          ok: !1,
          kind: "newline-hash",
          reason:
            "Newline followed by # inside an env var value can hide arguments from path validation",
        };
    for (let h of i.redirects)
      if (
        h.target.includes(`
`) &&
        Oe.test(h.target)
      )
        r ??= {
          ok: !1,
          kind: "newline-hash",
          reason:
            "Newline followed by # inside a redirect target can hide arguments from path validation",
        };
  }
  if (r) return r;
  return { ok: !0 };
}
export {
  jI,
  eqo,
  C8s,
  vsd,
  R8s,
  Esd,
  tqo,
  Bba,
  Tsd,
  Asd,
  DZt,
  L8e,
  Csd,
  jba,
  GPn,
  Wba,
  x8s,
  ck,
  vB,
  H8e,
  LZt,
  Gba,
  F4r,
  _ne,
  zba,
  HZt,
  Kba,
  P8s,
  Vse,
  xi,
  O8s,
  nqo,
  S4,
  _Pe,
  $4r,
  Vba,
  qba,
  I8s,
  aoo,
  Vit,
  n$t,
  jbt,
  NZt,
  oqo,
  U4r,
  M8s,
  B4r,
  j4r,
  D8s,
  N8e,
  F8e,
  Db,
  W4r,
  w4,
  loo,
  L8s,
  G4r,
  z4r,
  K4r,
  Yba,
  Wbt,
  o$t,
  V4r,
  r$t,
  zPn,
  doo,
  rqo,
  sqo,
  $8e,
  Gbt,
  coo,
  qit,
  Sne,
  U8e,
  Mke,
  Xba,
  H8s,
  uoo,
  KPn,
  N8s,
  F8s,
  FZt,
  $8s,
  U8s,
  iqo,
  SPe,
  qse,
};
