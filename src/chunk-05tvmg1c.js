// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ip } from "/$bunfs/root/chunk-0xh61m10.js";
import { mNr } from "/$bunfs/root/chunk-njt4kcr1.js";
import { k, Kb } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { isAbsolute as _, relative as M, sep as S } from "path";
function n3e(o, e) {
  let r = M(o, e);
  return !(_(r) || r === ".." || r.startsWith(`..${S}`));
}
var RHr = { tsconfig: "tsconfig.json", gitignore: ".gitignore" };
var L9n = "claude-code";
var xHr = "index.d.ts";
var evn = "claude-code-mcp";
var H9n = "claude-code-tools";
import { dirname as j, join as P } from "path";
var c_t = P(j(Ip), "types");
var l = (o) => o.replace(/\s+/g, " ").trim().replace(/\*\//g, "* /");
function u(o, e) {
  let { description: r } = o,
    t = typeof r === "string" ? l(r) : "";
  return t === ""
    ? ""
    : `${e}/** ${t} */
`;
}
var dQi = (o) => (mNr.test(o) ? o : y(o));
function x(o) {
  return typeof o === "string" || typeof o === "number" || typeof o === "boolean" || o === null
    ? y(o)
    : "unknown";
}
var h = 32;
function o3e(o, e = "", r = 0) {
  if (o === !0 || r > h) return "unknown";
  if (o === !1) return "never";
  if (!k(o)) return "unknown";
  if ("const" in o) return x(o.const);
  if (Array.isArray(o.enum)) return o.enum.map(x).join(" | ") || "never";
  let n = [o.anyOf, o.oneOf].find(Kb);
  if (n !== void 0) {
    let t = n.map((i) => o3e(i, e, r + 1));
    return t.length === 0 ? "unknown" : C(t).join(" | ");
  }
  if (Kb(o.allOf)) {
    let t = o.allOf.map((s) => o3e(s, e, r + 1));
    return t.length === 0
      ? "unknown"
      : t.map((s) => (s.includes(" | ") ? `(${s})` : s)).join(" & ");
  }
  if (Kb(o.type))
    return C(o.type.map((t) => o3e({ ...o, type: t }, e, r + 1))).join(" | ") || "unknown";
  switch (o.type) {
    case "string":
      return "string";
    case "number":
    case "integer":
      return "number";
    case "boolean":
      return "boolean";
    case "null":
      return "null";
    case "array": {
      if (Kb(o.items)) return `[${o.items.map((s) => o3e(s, e, r + 1)).join(", ")}]`;
      let t = o3e(o.items, e, r + 1);
      return t.includes(" | ") || t.includes(" & ") || t.includes("/*") ? `Array<${t}>` : `${t}[]`;
    }
    case "object":
    case void 0: {
      if (!k(o.properties)) {
        let m = o.type === "object",
          p = "$ref" in o;
        return m ? "{}" : p ? `unknown /* $ref ${l(String(o.$ref))} */` : "unknown";
      }
      let t = new Set(Kb(o.required) ? o.required.map(String) : []),
        i = `${e}  `,
        s = Object.entries(o.properties).map(([m, p]) => {
          let T = k(p) ? u(p, i) : "",
            g = t.has(m) ? "" : "?",
            O = o3e(p, i, r + 1);
          return `${T}${i}${dQi(m)}${g}: ${O}`;
        });
      return s.length === 0
        ? "{}"
        : `{
${s.join(`
`)}
${e}}`;
    }
    default:
      return "unknown";
  }
}
var PHr = (o, e, r = (n) => o3e(n.inputSchema, "    ")) => [
  "declare module 'claude-code' {",
  `  interface ${o} {`,
  ...[...e]
    .sort((n, t) => n.name.localeCompare(t.name))
    .map((n) => {
      let i = n.description === void 0 ? "" : u({ description: n.description }, "    "),
        s = dQi(n.name);
      return `${i}    ${s}: ${r(n)}`;
    }),
  "  }",
  "}",
];
var y1s = (o) =>
  [
    "// The inputs of the MCP tools the session had connected when this mod",
    "// was last saved, from each server's tools/list inputSchema.",
    "// Merges into the engine's ToolCallInput (types/ McpToolInputs) so",
    '// `e.tool === "mcp__<server>__<tool>"` narrows to the tool\'s arguments.',
    "// Written again at a save of the mod with a server connected.",
    "export {}",
    ...PHr("McpToolInputs", o),
    "",
  ].join(`
`);
var cQi = {
  target: "es2023",
  lib: ["es2023"],
  module: "esnext",
  moduleResolution: "bundler",
  strict: !0,
  noUncheckedIndexedAccess: !0,
  noEmit: !0,
  skipLibCheck: !0,
  jsx: "react",
  jsxFactory: "h",
  jsxFragmentFactory: "Fragment",
};
import { join as c, relative as D, resolve as F, sep as v } from "path";
function uQi(o) {
  let e = c(o.path, "hooks"),
    r = o.modulePath === void 0 ? void 0 : F(o.modulePath),
    n = r !== void 0 && !n3e(e, r);
  return [e, c(o.path, "types"), c(o.path, "tests"), ...(n ? [r] : [])].map((t) =>
    D(c(o.path, c_t), t).split(v).join("/"),
  );
}
import { sep as Y } from "path";
var VHd = `${y({ extends: [".", ...c_t.split(Y), RHr.tsconfig].join("/") }, null, 2)}
`;
var qHd = (
  o,
  e,
) => `${y({ compilerOptions: { ...cQi, typeRoots: ["."], types: o }, include: e }, null, 2)}
`;
export { n3e, RHr, L9n, xHr, evn, H9n, c_t, dQi, o3e, PHr, y1s, cQi, uQi, VHd, qHd };
