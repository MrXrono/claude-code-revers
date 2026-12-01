// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ac } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Eo } from "/$bunfs/root/chunk-f5webssj.js";
import { MW } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { GC } from "/$bunfs/root/chunk-y600pnpd.js";
import { CL } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { _4o, Pdd } from "/$bunfs/root/chunk-v2370tgk.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
var P8n = "usage limit",
  qLr = ` (after ${P8n})`;
function O8n(e, n = !1) {
  let t = GC(e, n);
  if (t === void 0) return;
  return /^\d/.test(t) ? `resets at ${t}` : `resets ${t}`;
}
function O(e) {
  let n = O8n(e);
  return n === void 0 ? P8n : `${P8n} ${n}`;
}
function S({ resetsAt: e, isHeldForLogin: n }) {
  return n ? "login changed \xB7 send a prompt to continue" : O(e);
}
function P$l(e) {
  return `Paused \xB7 ${S(e)}`;
}
function O$l(e) {
  if (e.isHeldForLogin) return "Paused \xB7 login changed \xB7 continue it from the terminal";
  let n = O8n(e.resetsAt, !0) ?? "resets";
  return `Paused \xB7 continues after the ${P8n} ${n}`;
}
function eXi(e) {
  return [["paused", S(e)], ["paused", e.isHeldForLogin ? "login changed" : P8n], ["paused"]];
}
var m = new Set(["__proto__", "constructor", "prototype"]),
  c = /(?:\s|\/\/[^\n\r\u2028\u2029]*(?:[\n\r\u2028\u2029]|$)|\/\*[^*]*\*+(?:[^/*][^*]*\*+)*\/)*/y,
  R = /[\n\r\u2028\u2029]/,
  k = /[A-Za-z_$][\w$]*/y,
  j = /[\w$\\]/,
  E = /(?:(?:0|[1-9][0-9]*)(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?/y,
  p = /x([0-9a-fA-F]{2})|u([0-9a-fA-F]{4})|u\{([0-9a-fA-F]+)\}/y,
  M = new Map([
    [
      "n",
      `
`,
    ],
    ["r", "\r"],
    ["t", "\t"],
    ["b", "\b"],
    ["f", "\f"],
    ["v", "\v"],
  ]);
function v(e, n) {
  if (e[n] !== "{") return;
  try {
    return z(e, n);
  } catch {
    return;
  }
}
function W(e, n) {
  let t = f(e, n);
  if (e[t] === ";") return t + 1;
  if (t >= e.length) return n;
  if (!R.test(e.slice(n, t))) return;
  let r = g(e, t);
  if (r === void 0 || r === "in" || r === "instanceof") return;
  return n;
}
function f(e, n) {
  return ((c.lastIndex = n), c.exec(e) ? c.lastIndex : n);
}
function g(e, n) {
  k.lastIndex = n;
  let t = k.exec(e);
  if (!t || P(e, n + t[0].length)) return;
  return t[0];
}
function P(e, n) {
  let t = e[n];
  return t !== void 0 && (j.test(t) || t.charCodeAt(0) > 127);
}
function x(e, n) {
  switch (e[n]) {
    case "{":
      return z(e, n);
    case "[":
      return A(e, n, "]", x);
    case "'":
    case '"':
    case "`":
      return G(e, n);
    case "-": {
      let r = b(e, f(e, n + 1));
      return r && { value: -r.value, end: r.end };
    }
    default:
      break;
  }
  let t = b(e, n);
  if (t) return t;
  switch (g(e, n)) {
    case "true":
      return { value: !0, end: n + 4 };
    case "false":
      return { value: !1, end: n + 5 };
    case "null":
      return { value: null, end: n + 4 };
    default:
      return;
  }
}
function z(e, n) {
  let t = A(e, n, "}", N);
  if (!t) return;
  let r = Object.create(null);
  for (let [o, i] of t.value) r[o] = i;
  return { value: r, end: t.end };
}
function N(e, n) {
  let t = e[n],
    r;
  if (t === "'" || t === '"') r = G(e, n);
  else {
    let s = g(e, n);
    r = s === void 0 ? void 0 : { value: s, end: n + s.length };
  }
  if (!r || m.has(r.value)) return;
  let o = f(e, r.end);
  if (e[o] !== ":") return;
  let i = x(e, f(e, o + 1));
  return i && { value: [r.value, i.value], end: i.end };
}
function A(e, n, t, r) {
  let o = [],
    i = n + 1;
  while (!0) {
    if (((i = f(e, i)), e[i] === t)) return { value: o, end: i + 1 };
    if (o.length > 0) {
      if (e[i] !== ",") return;
      if (((i = f(e, i + 1)), e[i] === t)) return { value: o, end: i + 1 };
    }
    let s = r(e, i);
    if (!s) return;
    o.push(s.value), (i = s.end);
  }
}
function b(e, n) {
  E.lastIndex = n;
  let t = E.exec(e);
  if (!t) return;
  let r = n + t[0].length;
  if (P(e, r) || e[r] === ".") return;
  return { value: Number(t[0]), end: r };
}
function G(e, n) {
  let t = e[n],
    r = t === "`",
    o = "",
    i = n + 1,
    s = i;
  while (s < e.length) {
    let a = e[s];
    if (a === t) return { value: o + e.slice(i, s), end: s + 1 };
    if (a === "\\") {
      let l = F(e, s);
      if (!l) return;
      (o += e.slice(i, s) + l.value), (s = i = l.end);
    } else if (
      r
        ? a === "$" && e[s + 1] === "{"
        : a ===
            `
` || a === "\r"
    )
      return;
    else if (r && a === "\r")
      (o += `${e.slice(i, s)}
`),
        (s = i =
          s +
          (e[s + 1] ===
          `
`
            ? 2
            : 1));
    else s++;
  }
  return;
}
function F(e, n) {
  let t = e[n + 1];
  if (t === void 0) return;
  let r = M.get(t);
  if (r !== void 0) return { value: r, end: n + 2 };
  if (t === "0") {
    let o = e[n + 2];
    if (o !== void 0 && o >= "0" && o <= "9") return;
    return { value: "\x00", end: n + 2 };
  }
  if (t >= "1" && t <= "9") return;
  if (t === "x" || t === "u") {
    p.lastIndex = n + 1;
    let o = p.exec(e);
    if (!o) return;
    let i = parseInt(o[1] ?? o[2] ?? o[3] ?? "", 16);
    if (i > 1114111) return;
    return { value: String.fromCodePoint(i), end: p.lastIndex };
  }
  if (t === "\r")
    return {
      value: "",
      end:
        n +
        (e[n + 2] ===
        `
`
          ? 3
          : 2),
    };
  return { value: R.test(t) ? "" : t, end: n + 2 };
}
var C = new RegExp(`^${c.source}export\\s+const\\s+meta\\s*=\\s*(?=\\{)`);
function LO(e, { validateBody: n = !0, maxBytes: t = CL } = {}) {
  if (e.length > t) return { error: `Script exceeds ${t} bytes` };
  let r = n ? null : C.exec(e);
  if (r) {
    let u = v(e, r[0].length),
      y = u && W(e, u.end);
    if (u && y !== void 0) {
      let h = T(u.value);
      if (!("error" in h)) return { meta: h.meta, scriptBody: _(e, y) };
    }
  }
  let { parse: o } = import.meta.require("/$bunfs/root/chunk-v4qdr15h.js"),
    i;
  try {
    i = o(e, {
      sourceType: "module",
      allowAwaitOutsideFunction: !0,
      allowReturnOutsideFunction: !0,
    });
  } catch (u) {
    return { error: D(u, e) };
  }
  let s = i.body[0],
    a = s?.type === "ExportNamedDeclaration" ? B(s) : void 0;
  if (!s || a === void 0)
    return {
      error:
        "`export const meta = { name, description, phases }` must be the FIRST statement in the script",
    };
  let l;
  try {
    l = L(a);
  } catch (u) {
    return { error: `meta must be a pure literal: ${u instanceof Error ? u.message : String(u)}` };
  }
  let d = T(l);
  if ("error" in d) return d;
  return { meta: d.meta, scriptBody: _(e, s.end) };
}
function _(e, n) {
  return e
    .slice(n)
    .replace(/^[;\s]*\n/, "")
    .trimStart();
}
function M$l(e) {
  return !("error" in LO(e));
}
var w = 80;
function D(e, n) {
  let t = e instanceof Error ? e.message : String(e),
    r =
      "Workflow scripts must be plain JavaScript \u2014 common causes are TypeScript syntax (type annotations, interfaces, generics) and broken string quoting or escaping.",
    o = U(e) ? e.loc : void 0,
    i = o
      ? n.split(`
`)[o.line - 1]
      : void 0;
  if (!o || i === void 0)
    return `Script parse error: ${t}. ${"Workflow scripts must be plain JavaScript \u2014 common causes are TypeScript syntax (type annotations, interfaces, generics) and broken string quoting or escaping."}`;
  let s = Math.max(0, Math.min(o.column, i.length)),
    a = Math.max(0, Math.min(s - Math.floor(w / 2), i.length - w)),
    l = i.slice(a, a + w),
    d = `${Ac(" ", s - a)}^`;
  return `Script parse error: ${t}

${l}
${d}

${"Workflow scripts must be plain JavaScript \u2014 common causes are TypeScript syntax (type annotations, interfaces, generics) and broken string quoting or escaping."}`;
}
function U(e) {
  if (typeof e !== "object" || e === null || !("loc" in e)) return !1;
  let n = e.loc;
  return (
    typeof n === "object" &&
    n !== null &&
    "line" in n &&
    typeof n.line === "number" &&
    "column" in n &&
    typeof n.column === "number"
  );
}
function B(e) {
  let n = e.declaration;
  if (!n || n.type !== "VariableDeclaration") return;
  if (n.kind !== "const" || n.declarations.length !== 1 || n.declarations[0] === void 0) return;
  let t = n.declarations[0];
  return t.id.type === "Identifier" && t.id.name === "meta" && t.init?.type === "ObjectExpression"
    ? t.init
    : void 0;
}
function I(e) {
  switch (e.type) {
    case "Literal":
      return e.value;
    case "ArrayExpression":
      return e.elements.map((t) => {
        if (t === null) throw Error("sparse arrays not allowed");
        if (t.type === "SpreadElement") throw Error("spread not allowed in meta");
        return I(t);
      });
    case "ObjectExpression":
      return L(e);
    case "TemplateLiteral": {
      let n = e;
      if (n.expressions.length > 0) throw Error("template interpolation not allowed in meta");
      return n.quasis.map((t) => t.value.cooked ?? "").join("");
    }
    case "UnaryExpression": {
      let n = e;
      if (
        n.operator === "-" &&
        n.argument.type === "Literal" &&
        typeof n.argument.value === "number"
      )
        return -n.argument.value;
      throw Error("only negative-number unary allowed in meta");
    }
    default:
      throw Error(`non-literal node type in meta: ${e.type}`);
  }
}
function L(e) {
  let n = Object.create(null);
  for (let t of e.properties) {
    if (t.type !== "Property") throw Error("only plain properties allowed in meta");
    let r = t;
    if (r.computed) throw Error("computed keys not allowed in meta");
    if (r.method || r.kind !== "init") throw Error("methods/accessors not allowed in meta");
    n[V(r)] = I(r.value);
  }
  return n;
}
function V(e) {
  let n;
  if (e.key.type === "Identifier") n = e.key.name;
  else if (e.key.type === "Literal") n = String(e.key.value);
  else throw Error(`unsupported key type in meta: ${e.key.type}`);
  if (m.has(n)) throw Error(`reserved key name not allowed in meta: ${n}`);
  return n;
}
function T(e) {
  let n = e.name;
  if (typeof n !== "string" || n.length === 0)
    return { error: "meta.name must be a non-empty string" };
  let t = e.description;
  if (typeof t !== "string" || t.length === 0)
    return { error: "meta.description must be a non-empty string" };
  let r = typeof e.title === "string" && e.title.length > 0 ? e.title : void 0,
    o = typeof e.whenToUse === "string" ? e.whenToUse : void 0,
    i = H(e.phases);
  return { meta: { name: n, description: t, title: r, whenToUse: o, phases: i } };
}
function H(e) {
  if (!Array.isArray(e)) return;
  let n = [];
  for (let t of e)
    if (De(t) && "title" in t) {
      let { title: r, detail: o, model: i } = t;
      if (typeof r === "string")
        n.push({
          title: r,
          detail: typeof o === "string" ? o : void 0,
          model: typeof i === "string" ? i : void 0,
        });
    }
  return n.length > 0 ? n : void 0;
}
function YLr() {
  return MW()?.settings.workflowSizeGuideline !== void 0;
}
function UHo(e) {
  return _4o(MW()?.settings.workflowSizeGuideline) ?? _4o(e);
}
function IUs(e, n) {
  let t = UHo(e);
  return t === void 0 ? { size: n, isDefault: !0 } : { size: t, isDefault: !1 };
}
function XLr(e, n) {
  let t = Eo();
  return ((t.sessionStartWorkflowSizeGuideline ??= IUs(e, n)), t.sessionStartWorkflowSizeGuideline);
}
function BHo(e, n) {
  let { size: t, isDefault: r } = XLr(e, n);
  if (t === "unrestricted") return "";
  return `

${Pdd(t, r)}`;
}
function I$l(e, n, t) {
  let r = IUs(n, t).size,
    o;
  for (let s = e.length - 1; s >= 0; s--) {
    let a = e[s];
    if (a?.type === "attachment" && a.attachment.type === "workflow_size_guideline_change") {
      o = a.attachment.size;
      break;
    }
  }
  let i = o ?? XLr(n, t).size;
  if (r !== i) return [{ type: "workflow_size_guideline_change", size: r }];
  return [];
}
export { P8n, qLr, O8n, P$l, O$l, eXi, YLr, UHo, IUs, XLr, BHo, I$l, LO, M$l };
