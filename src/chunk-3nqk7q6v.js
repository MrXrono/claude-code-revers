// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _h } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, M, u } from "/$bunfs/root/chunk-43ad939j.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Cn } from "/$bunfs/root/chunk-n8pccja5.js";
import { ic, U3r } from "/$bunfs/root/chunk-e94tej22.js";
import { fr } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Wf } from "/$bunfs/root/chunk-js1t4nw2.js";
import { $_r } from "/$bunfs/root/chunk-ktsve542.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { vn } from "/$bunfs/root/chunk-tvkg5ts3.js";
import { FHn } from "/$bunfs/root/chunk-h95cnm7g.js";
import { iQo } from "/$bunfs/root/chunk-ck0qrb59.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var d1e = "__replStep",
  D = `{${d1e}();`,
  B = `(${d1e}(),`,
  W = `;${d1e}();`,
  _mt = "__replRaw",
  nOt = "__replAt",
  oOt = "__replEnter",
  H = 300000000,
  NTo = 64,
  H_r = 5;
function lLi() {
  return H;
}
var k = 500,
  L = 2000000,
  K = 120,
  A = `0/*${d1e}*/||`,
  O = `0/*${d1e}*/,`,
  v = `${_mt}(${A}`,
  bqt = `/*${d1e}[`;
function xmn(t) {
  return t
    .replaceAll(/\/\*__replStep\[[^*]*\*\//g, "")
    .replaceAll(v, "(")
    .replaceAll(A, "")
    .replaceAll(O, "");
}
var FTo = [
    [W, ""],
    [v, "("],
    [A, ""],
    [O, ""],
    [D, "{"],
    [B, "("],
  ],
  z =
    "This script is too costly to parse: it nests default values, destructuring or for heads too deeply, nests a lot of code too deeply, or has a regular expression with too many named groups. Move the inner parts into variables or functions of their own.",
  Y = "bun:wrap";
class VZe extends Error {
  place;
  constructor(t, s) {
    super(t);
    this.place = s;
  }
}
function WX(t, s, l) {
  let { parse: i } = import.meta.require("/$bunfs/root/chunk-v4qdr15h.js"),
    p = 0,
    n,
    d = !1;
  try {
    return i(t, {
      onRegExp: (a) => {
        if (((p += U(a)), p > L)) throw new VZe(z);
      },
      onToken: (a) => {
        if ((l?.push(a.end), d)) s?.add(a.start);
        (d =
          a.type === "(" &&
          (n?.type !== "name" ||
            n.end !== a.start ||
            /^(of|yield)$/.test(t.slice(n.start, n.end)))),
          (n = a);
      },
      sourceType: "script",
      allowAwaitOutsideFunction: !0,
      allowReturnOutsideFunction: !0,
    });
  } catch (a) {
    if (
      !(a instanceof SyntaxError) ||
      !("loc" in a) ||
      typeof a.loc !== "object" ||
      a.loc === null ||
      !("line" in a.loc) ||
      !("column" in a.loc) ||
      typeof a.loc.line !== "number" ||
      typeof a.loc.column !== "number"
    )
      throw a;
    let { line: m, column: h } = a.loc,
      x = ` (${m}:${h})`;
    throw new VZe(a.message.endsWith(x) ? a.message.slice(0, -x.length) : a.message, {
      line: m,
      column: h,
    });
  }
}
function j(t) {
  if (t > FHn) throw SyntaxError("REPL: a function can take 1,000 parameters at most.");
}
function gks(t, s) {
  let l = import.meta.require("/$bunfs/root/chunk-vxa0zrp8.js"),
    i = new Set(),
    p = WX(t, i),
    n = [],
    d = [],
    a = Pmn(p);
  if (a !== void 0 && !a.async) n.push({ at: a.start, text: "async " });
  let m = (e) => {
      if (e.type === "BlockStatement") {
        let E = e.body.findLast((r) => r.type === "ExpressionStatement" && r.directive !== void 0);
        n.push(E === void 0 ? { at: e.start + 1, text: `${d1e}();` } : { at: E.end, text: W });
        return;
      }
      n.push({ at: e.start, text: D }), n.push({ at: e.end, text: "}" });
    },
    h = (e) => s?.get(e.start) ?? "",
    x = (e) => {
      if (e.body.type === "BlockStatement") {
        m(e.body), n.push({ at: e.end - 1, text: h(e) });
        return;
      }
      i.delete(e.body.start), n.push({ at: e.body.start, text: B });
      let E = e.body.end === e.end;
      n.push(
        { at: e.body.end, text: E ? `${h(e)})` : ")" },
        { at: e.end - 1, text: E ? "" : h(e) },
      );
    };
  if (
    (l.full(p, (e, E) => {
      switch (e.type) {
        case "Identifier":
          if (e.name === d1e)
            throw SyntaxError("REPL: the name __replStep is reserved. Use another name.");
          if (e.name === _mt)
            throw SyntaxError("REPL: the name __replRaw is reserved. Use another name.");
          if (e.name === nOt)
            throw SyntaxError("REPL: the name __replAt is reserved. Use another name.");
          if (e.name === oOt)
            throw SyntaxError("REPL: the name __replEnter is reserved. Use another name.");
          return;
        case "ObjectExpression": {
          let [r] = e.properties;
          if (
            e.properties.length === 1 &&
            r?.type === "Property" &&
            (r.key.type === "Literal"
              ? r.key.value === "raw"
              : !r.computed && r.key.type === "Identifier" && r.key.name === "raw")
          )
            d.push(e);
          return;
        }
        case "ObjectPattern":
          for (let [r, g] of $_r(e, E, t)) n.push({ at: r, text: g });
          return;
        case "WithStatement":
          throw SyntaxError("REPL: a with block is not supported.");
        case "ImportExpression":
          if (e.source.type === "Literal" && e.source.value === Y)
            throw new VZe(
              "This script uses syntax that REPL code cannot run, such as a decorator, an `accessor` field or a `using` declaration: it needs helper functions that are loaded by import, and REPL code cannot import.",
            );
          return;
        case "ForStatement":
        case "ForInStatement":
        case "ForOfStatement":
        case "WhileStatement":
        case "DoWhileStatement":
          m(e.body);
          return;
        case "FunctionDeclaration":
        case "FunctionExpression":
          j(e.params.length), m(e.body), n.push({ at: e.end - 1, text: h(e) });
          return;
        case "ClassDeclaration":
        case "ClassExpression":
          n.push({ at: e.end - 1, text: h(e) });
          return;
        case "ArrowFunctionExpression":
          j(e.params.length), x(e);
          return;
        default:
          return;
      }
    }),
    t.includes(bqt) || FTo.some(([e]) => t.includes(e)))
  )
    throw SyntaxError(
      "REPL: text in this script matches code that REPL reserves for itself (__replStep with its punctuation). To use it as data, write the name in two parts: '__repl' + 'Step'.",
    );
  let { nesting: c, cost: w, costAsWritten: R, rewritable: S } = J(p, i);
  if (c > k)
    throw new VZe(
      `This script is nested too deeply: the limit is ${k} levels of syntax. Build a deep value with a loop or JSON.parse.`,
    );
  if (w > L) throw new VZe(z);
  if (R > L)
    n = [
      ...S.map((e) => ({ at: e.end, text: ")" })),
      ...n,
      ...S.map((e) => ({
        at: e.start,
        text: e.type === "ArrayExpression" || e.type === "ObjectExpression" ? `(${A}` : `(${O}`,
      })),
    ];
  n = [
    ...d.map((e) => ({ at: e.end, text: "))" })),
    ...n,
    ...d.map((e) => ({ at: e.start, text: `(${v}` })),
  ];
  let _ = "",
    b = 0;
  for (let { at: e, text: E } of n.sort((r, g) => r.at - g.at)) (_ += t.slice(b, e) + E), (b = e);
  return _ + t.slice(b);
}
function U(t) {
  let s = t.split(/\(\?<[^=!]/).length - 1;
  return s && s * t.split(/[(|]/).length;
}
function J(t, s) {
  let l = 0,
    i = 0,
    p = 0,
    n = 0,
    d = 0,
    a = [],
    m = [[t, 0, 0, 1, 1, !1]];
  for (let x = m.pop(); x; x = m.pop()) {
    let [c, w, R, S, _, b] = x;
    if (
      ((l = Math.max(l, w)), (i = Math.max(i, w + R / 16)), p++, c.type === "Literal" && c.regex)
    ) {
      let r = U(c.regex.pattern);
      (n += r && r * S), (d += r && r * _);
    }
    let e =
        /^(Variable|Function|Catch)/.test(c.type) || (b && /Pattern|Property|Rest/.test(c.type)),
      E = c.type === "ArrayExpression" || c.type === "ObjectExpression";
    for (let r of Object.values(c).flat()) {
      if (!iQo(r)) continue;
      let g =
          r.start === c.start ||
          (c.type === "IfStatement" && r === c.alternate && r.type === "IfStatement"),
        V =
          (c.type === "ArrowFunctionExpression" && r !== c.body && r.type !== "Identifier") ||
          (r.type !== "VariableDeclaration" &&
            (c.type === "ForStatement"
              ? r === c.init
              : (c.type === "ForInStatement" || c.type === "ForOfStatement") && r === c.left)) ||
          (c.type === "CallExpression" &&
            c.callee.type === "Identifier" &&
            c.callee.name === "async" &&
            r !== c.callee),
        q = !e && (r.type === "ArrayPattern" || r.type === "ObjectPattern"),
        N = r.type === "ArrayExpression" || r.type === "ObjectExpression",
        C =
          (N || r.type === "AssignmentExpression" || r.type === "SequenceExpression") &&
          s.has(r.start) &&
          !(g && c.type === "SequenceExpression"),
        T = (V ? 2 : 1) * (q ? 2 : 1),
        P = T * (E ? 2 : 1) * (C ? 2 : 1);
      E &&= !/Literal$|FunctionExpression$|^CallExpression$/.test(
        r.type === "Property" ? r.value.type : r.type,
      );
      let F = r.end - r.start;
      if (P > 1) n += F * S * (P - 1);
      if (T > 1) d += F * _ * (T - 1);
      if (N || C) a.push(r);
      m.push([r, g ? w : w + 1, g ? R + 1 : R, S * P, _ * T, e]);
    }
  }
  let h = 2 * p * Math.max(0, l - K);
  return { nesting: l, cost: d * i + h, costAsWritten: n * i + h, rewritable: a };
}
function Pmn(t) {
  let s = t.body.at(-1);
  if (s === void 0) return;
  if (
    t.body
      .slice(0, -1)
      .every(
        (p) =>
          p.type === "VariableDeclaration" &&
          p.kind === "var" &&
          p.declarations.every((n) => n.id.type === "Identifier" && !n.init),
      ) &&
    s.type === "ExpressionStatement" &&
    s.expression.type === "CallExpression" &&
    s.expression.arguments.length === 0
  ) {
    let p = s.expression.callee;
    if (
      (p.type === "ArrowFunctionExpression" || p.type === "FunctionExpression") &&
      p.params.length === 0 &&
      !p.generator
    )
      return p;
  }
  let i = Error(
    "REPL: the script was not run. The REPL tool could not prepare it to run; this is a fault in the tool, not in the script. The same script will fail the same way, so write it another way, and tell the user.",
  );
  throw ((i.stack = void 0), i);
}
function FGd() {
  return X("tengu_bright_clover", { safe: !1 }) && Wf("auto", { peek: !0 }) === "arbiter";
}
function $Gd(t) {
  return (
    `${U3r}: when your work is complete, send one last ${fr} call whose code is only await ${ic}({message: \`<your full report>\`}). Write the report out in that call, with no variables and no \${}. It is a JavaScript string, so write \\\\ for a backslash, \\\` for a backtick and \\\${ for \${. That call ends your run.` +
    (t ? ` Do not also send the report with ${vn}: your caller would get it twice.` : "")
  );
}
var dLi = `Your report was not sent, because a script failed or something new arrived first. Read what arrived, then call ${ic} again.`,
  kqt = se(new Map(), (t) => t.clear()),
  N_r = se(new Map(), (t) => t.clear());
function UGd(t, s) {
  let l = cLi(t);
  if (s) kqt.set(t, {});
  else kqt.delete(t);
  return s && l;
}
function cLi(t) {
  return t !== void 0 && kqt.get(t)?.held !== void 0;
}
var Q = f(() => u({ message: o().describe("Your full report for your caller") })),
  Z = f(() => u({ success: M(), message: o() })),
  G = "Hand in your final report to your caller. The call ends your run, so make it your last.",
  F_r = Cn({
    registryToolId: "9bd314a8-dbf1-5d05-aeee-8f21ec501ad2",
    name: ic,
    backgrounding: "never",
    maxResultSizeChars: 1e5,
    alwaysLoad: !0,
    get inputSchema() {
      return Q();
    },
    get outputSchema() {
      return Z();
    },
    async description() {
      return G;
    },
    async prompt() {
      return G;
    },
    create(t) {
      return {
        async call({ message: s }, l) {
          let i = kqt.get(t.agentId ?? "");
          if (i === void 0 || s.trim() === "")
            return I(!1, "Nothing was sent. Write your report as plain text instead.");
          let p = l.enclosingToolUseId;
          if (i.held !== void 0 && i.held.scriptId === p)
            return I(!1, "Not sent: this script has already reported.");
          return (
            (i.held = { message: s, reply: l.parentMessage, scriptId: p }),
            I(!0, "Your report is noted. It goes out unless you are told that it was not sent.")
          );
        },
      };
    },
    mapToolResultToToolResultBlockParam(t, s) {
      return { tool_use_id: s, type: "tool_result", content: [{ type: "text", text: y(t) }] };
    },
    renderToolUseMessage() {
      return null;
    },
  });
function I(t, s) {
  return { data: { success: t, message: s } };
}
function BGd(t, s) {
  let l = t.filter((i) => i !== F_r);
  return s ? [...l, F_r] : l;
}
var ee = new Map([
    [
      "n",
      `
`,
    ],
    ["t", "\t"],
    ...[..."\\'\"`$"].map((t) => [t, t]),
  ]),
  te = new RegExp(
    String.raw`^\s*(?:return\s+)?(?:await\s+)?(?:tools\.)?${ic}\(\s*\{\s*(['"]?)message\1\s*:\s*(String\.raw)?`,
  );
function yks(t) {
  if (typeof t !== "string") return;
  let s = te.exec(t),
    l = t.lastIndexOf("}");
  if (s === null || !/^\}\s*\)\s*;?\s*$/.test(t.slice(l))) return;
  let i = _h(t.slice(s[0].length, l).trimEnd(), ",").trimEnd(),
    p;
  try {
    p = WX(`(${i})`).body[0];
  } catch {
    return;
  }
  let n = p?.type === "ExpressionStatement" ? p.expression : void 0;
  if (n?.start !== 1 || n.end !== i.length + 1) return;
  let d = s[2] !== void 0,
    a =
      n.type === "Literal" && !d
        ? n.value
        : n.type === "TemplateLiteral" && n.quasis.length === 1
          ? n.quasis[0]?.value[d ? "raw" : "cooked"]
          : void 0;
  if (typeof a !== "string") return;
  let m = i.slice(1, -1);
  return { text: d ? m : m.replace(/\\([\s\S])/g, (h, x) => ee.get(x) ?? h), passed: a };
}
function jGd(t, s) {
  let l = t.findLast((p) => p.type === "assistant" && !p.isVirtual),
    i = l && N_r.get(l.uuid);
  if (l === void 0 || i === void 0) return;
  return (N_r.delete(l.uuid), i.review !== null || s?.includes(i.text) ? i.review : void 0);
}
export {
  d1e,
  _mt,
  nOt,
  oOt,
  NTo,
  H_r,
  lLi,
  bqt,
  xmn,
  FTo,
  VZe,
  WX,
  gks,
  Pmn,
  FGd,
  $Gd,
  dLi,
  kqt,
  N_r,
  UGd,
  cLi,
  F_r,
  BGd,
  yks,
  jGd,
};
