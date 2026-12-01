// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne, Sl, cA } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { K, Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Cn } from "/$bunfs/root/chunk-n8pccja5.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
function Xbt() {
  return K() || Ed();
}
var oe = 32,
  I = new Set(["array", "boolean", "integer", "null", "number", "object", "string"]),
  ie = /^[A-Za-z_][-A-Za-z0-9._]*$/u,
  se = /^[^#]*#?$/u;
function Aoo(e, s = 0) {
  if (typeof e === "boolean") return !0;
  if (!k(e) || s > oe) return !1;
  for (let r in e) {
    let n = e[r];
    switch (r) {
      case "type":
        if (I.has(n)) break;
        if (!Array.isArray(n) || n.length === 0 || new Set(n).size !== n.length) return !1;
        for (let a of n) if (!I.has(a)) return !1;
        break;
      case "title":
      case "description":
      case "format":
      case "pattern":
      case "$comment":
      case "$schema":
      case "$ref":
      case "$dynamicRef":
      case "$recursiveRef":
      case "contentEncoding":
      case "contentMediaType":
        if (typeof n !== "string") return !1;
        break;
      case "$id":
        if (typeof n !== "string" || !se.test(n)) return !1;
        break;
      case "$anchor":
      case "$dynamicAnchor":
      case "$recursiveAnchor":
        if (typeof n !== "string" || !ie.test(n)) return !1;
        break;
      case "properties":
      case "patternProperties":
      case "dependentSchemas":
      case "$defs":
      case "definitions":
        if (!k(n)) return !1;
        for (let a in n) if (!Aoo(n[a], s + 1)) return !1;
        break;
      case "items":
      case "contains":
      case "additionalProperties":
      case "propertyNames":
      case "if":
      case "then":
      case "else":
      case "not":
      case "unevaluatedItems":
      case "unevaluatedProperties":
      case "contentSchema":
        if (!Aoo(n, s + 1)) return !1;
        break;
      case "prefixItems":
      case "allOf":
      case "anyOf":
      case "oneOf":
        if (!Array.isArray(n) || n.length === 0) return !1;
        for (let a of n) if (!Aoo(a, s + 1)) return !1;
        break;
      case "required":
        if (!Array.isArray(n) || new Set(n).size !== n.length) return !1;
        for (let a of n) if (typeof a !== "string") return !1;
        break;
      case "enum":
      case "examples":
        if (!Array.isArray(n)) return !1;
        break;
      case "minimum":
      case "maximum":
      case "exclusiveMinimum":
      case "exclusiveMaximum":
        if (!Number.isFinite(n)) return !1;
        break;
      case "maxLength":
      case "minLength":
      case "maxItems":
      case "minItems":
      case "maxContains":
      case "minContains":
      case "maxProperties":
      case "minProperties":
        if (!Number.isInteger(n) || Number(n) < 0) return !1;
        break;
      case "uniqueItems":
      case "deprecated":
      case "readOnly":
      case "writeOnly":
        if (typeof n !== "boolean") return !1;
        break;
      case "const":
      case "default":
        break;
      case "multipleOf":
        if (!Number.isFinite(n) || Number(n) <= 0) return !1;
        break;
      case "dependentRequired":
      case "dependencies":
      case "$vocabulary":
        return !1;
      default:
        break;
    }
  }
  return !0;
}
var ue = /^http:\/\/json-schema\.org\/draft-07\/schema#?$/;
function M(e) {
  return q(e) && Aoo(e) && (e.$schema === void 0 || ue.test(String(e.$schema)));
}
function q(e) {
  if (typeof e !== "object" || e === null) return !0;
  let s = Object.entries(e);
  if (
    Array.isArray(e)
      ? s.length !== e.length
      : Object.getPrototypeOf(e) !== Object.prototype ||
        s.length !== Object.getOwnPropertyNames(e).length
  )
    return !1;
  return s.every(
    ([r, n]) =>
      r !== "additionalItems" &&
      r !== "$id" &&
      q(n) &&
      (r !== "enum" ||
        !Array.isArray(n) ||
        (n.length > 0 &&
          n.every((a) => typeof a !== "object" || a === null) &&
          new Set(n).size === n.length)),
  );
}
var ae = 32,
  ce = 1e5,
  C = 80,
  v = new Set(["object", "array", "string", "integer", "number", "boolean", "null"]);
function ZPn(e) {
  if (e.reason === "root_not_object")
    return "the API only accepts an object-rooted tool input schema, so every request would be rejected";
  return e.scope === "whole"
    ? "no output can satisfy this schema, so StructuredOutput validation would fail on every attempt"
    : "one property or item sub-schema admits no value, so any output that fills it in fails validation";
}
function H(e) {
  if (h(e, "type") !== "object")
    return {
      ok: !1,
      finding: {
        reason: "root_not_object",
        scope: "whole",
        message:
          "the root schema must declare type: 'object' (the API rejects any other root type for a tool input schema); wrap arrays or primitives in an object property",
      },
    };
  let s = T(e, "", !0, ae, { remaining: ce });
  return s === void 0 ? { ok: !0 } : { ok: !1, finding: s };
}
function T(e, s, r, n, a) {
  if (n <= 0 || --a.remaining < 0) return;
  if (!k(e) || Object.hasOwn(e, "$ref")) return;
  let c = le(e),
    d = de(e, s, c);
  if (d !== void 0) return { ...d, scope: r ? "whole" : "subschema" };
  let m = h(e, "properties");
  if (L(c, "object") && k(m)) {
    let b = h(e, "required"),
      O = new Set(Array.isArray(b) ? b.filter(E) : []),
      te = S(c, "object");
    for (let [P, re] of Object.entries(m)) {
      if (P === "__proto__") continue;
      let R = T(re, `${s}/properties/${ye(P)}`, r && te && O.has(P), n - 1, a);
      if (R !== void 0) return R;
    }
  }
  let g = h(e, "items");
  if (L(c, "array") && k(g)) return T(g, `${s}/items`, !1, n - 1, a);
  return;
}
function de(e, s, r) {
  let n = s === "" ? "the root object" : `the sub-schema at ${he(s)}`,
    a = h(e, "required");
  if (
    S(r, "object") &&
    Array.isArray(a) &&
    h(e, "additionalProperties") === !1 &&
    h(e, "patternProperties") === void 0
  ) {
    let g = h(e, "properties"),
      b = k(g) ? g : {};
    for (let O of a)
      if (E(O) && !Object.hasOwn(b, O))
        return {
          reason: "required_property_forbidden",
          message: `${n} lists "${z(O)}" in required but does not declare it in properties, and additionalProperties is false, so no object can satisfy it \u2014 declare the property or drop it from required`,
        };
  }
  let c = h(e, "enum");
  if (r !== void 0 && Array.isArray(c) && c.length > 0) {
    if (!c.some((g) => D(r, g)))
      return {
        reason: "enum_type_mismatch",
        message: `${n} declares type ${F(r)} but none of its enum values has that type, so no value can satisfy it \u2014 change type to match the enum values or vice versa`,
      };
  }
  let d = h(e, "const");
  if (d !== void 0) {
    if (r !== void 0 && !D(r, d))
      return {
        reason: "const_mismatch",
        message: `${n} declares type ${F(r)} but its const value does not have that type, so no value can satisfy it`,
      };
    if (Array.isArray(c) && c.length > 0 && pe(d) && !c.some((g) => g === d))
      return {
        reason: "const_mismatch",
        message: `${n} has a const value that is not one of its enum values, so no value can satisfy it`,
      };
  }
  let m = fe(e, r);
  if (m !== void 0)
    return { reason: "crossed_bounds", message: `${n} has ${m}, so no value can satisfy it` };
  return;
}
function fe(e, s) {
  if (S(s, "number") || S(s, "integer") || me(s, "number", "integer")) {
    let r = _(h(e, "minimum")),
      n = _(h(e, "exclusiveMinimum")),
      a = _(h(e, "maximum")),
      c = _(h(e, "exclusiveMaximum")),
      d =
        n !== void 0 && (r === void 0 || n >= r)
          ? { value: n, exclusive: !0, keyword: "exclusiveMinimum" }
          : r !== void 0
            ? { value: r, exclusive: !1, keyword: "minimum" }
            : void 0,
      m =
        c !== void 0 && (a === void 0 || c <= a)
          ? { value: c, exclusive: !0, keyword: "exclusiveMaximum" }
          : a !== void 0
            ? { value: a, exclusive: !1, keyword: "maximum" }
            : void 0;
    if (
      d !== void 0 &&
      m !== void 0 &&
      (d.value > m.value || (d.value === m.value && (d.exclusive || m.exclusive)))
    )
      return `${d.keyword} ${d.value} and ${m.keyword} ${m.value}, which admit no number`;
  }
  if (S(s, "string")) {
    let r = j(e, "minLength", "maxLength");
    if (r !== void 0) return r;
  }
  if (S(s, "array")) {
    let r = j(e, "minItems", "maxItems");
    if (r !== void 0) return r;
  }
  if (S(s, "object")) {
    let r = j(e, "minProperties", "maxProperties");
    if (r !== void 0) return r;
    let n = _(h(e, "maxProperties")),
      a = h(e, "required");
    if (n !== void 0 && Array.isArray(a)) {
      let c = U(a, E);
      if (c > n) return `${c} required properties but maxProperties ${n}`;
    }
  }
  return;
}
function j(e, s, r) {
  let n = _(h(e, s)),
    a = _(h(e, r));
  return n !== void 0 && a !== void 0 && n > a ? `${s} ${n} greater than ${r} ${a}` : void 0;
}
function le(e) {
  let s = h(e, "type"),
    r;
  if (typeof s === "string" && v.has(s)) r = [s];
  else if (Array.isArray(s) && s.length > 0 && s.every((n) => typeof n === "string" && v.has(n)))
    r = s.slice();
  else return;
  if (h(e, "nullable") === !0 && !r.includes("null")) r.push("null");
  return r;
}
function E(e) {
  return typeof e === "string" && !(e in Object.prototype);
}
function L(e, s) {
  return e === void 0 || e.includes(s);
}
function S(e, s) {
  return e !== void 0 && e.length === 1 && e[0] === s;
}
function me(e, s, r) {
  return (
    e !== void 0 && e.length === 2 && ((e[0] === s && e[1] === r) || (e[0] === r && e[1] === s))
  );
}
function D(e, s) {
  return e.some((r) => {
    switch (r) {
      case "null":
        return s === null;
      case "boolean":
        return typeof s === "boolean";
      case "string":
        return typeof s === "string";
      case "number":
        return typeof s === "number" && Number.isFinite(s);
      case "integer":
        return typeof s === "number" && Number.isInteger(s);
      case "array":
        return Array.isArray(s);
      case "object":
        return k(s);
      default:
        return !0;
    }
  });
}
function pe(e) {
  return e === null || typeof e === "string" || typeof e === "number" || typeof e === "boolean";
}
function _(e) {
  return typeof e === "number" && Number.isFinite(e) ? e : void 0;
}
function h(e, s) {
  return Object.hasOwn(e, s) ? e[s] : void 0;
}
function F(e) {
  return e.length === 1 ? `'${e[0]}'` : `[${e.map((s) => `'${s}'`).join(", ")}]`;
}
function ye(e) {
  return z(e).replaceAll("~", "~0").replaceAll("/", "~1");
}
var V = 300;
function he(e) {
  return e.length > V ? `\u2026${Sl(e, V)}` : e;
}
function z(e) {
  let s = cA(e.replace(/\s+/g, " "));
  return s.length > C ? `${ne(s, C)}\u2026` : s;
}
var ge = new Set([
    "$schema",
    "type",
    "description",
    "title",
    "properties",
    "required",
    "additionalProperties",
    "items",
    "enum",
    "const",
    "anyOf",
  ]),
  be = new Set(["$schema", "description", "title"]),
  J = new Set(["object", "array", "string", "integer", "number", "boolean", "null"]),
  Se = 32,
  _e = 1e5;
function k9s(e) {
  let s = x(e, Se, { remaining: _e });
  if ("reason" in s) return { ok: !1, reason: s.reason };
  if (s.node.type !== "object") return { ok: !1, reason: "root_not_object" };
  return { ok: !0, schema: { ...s.node, type: "object" } };
}
function X(e) {
  return (
    e === null ||
    typeof e === "string" ||
    (typeof e === "number" && Number.isFinite(e)) ||
    typeof e === "boolean"
  );
}
function x(e, s, r) {
  if (s <= 0) return { reason: "max_depth" };
  if (--r.remaining < 0) return { reason: "max_nodes" };
  if (!k(e)) return { reason: "not_object" };
  for (let c of Object.keys(e)) if (!ge.has(c)) return { reason: "unsupported_keyword" };
  let n = {};
  if (e.description !== void 0) {
    if (typeof e.description !== "string") return { reason: "unsupported_keyword" };
    n.description = e.description;
  }
  if (e.title !== void 0) {
    if (typeof e.title !== "string") return { reason: "unsupported_keyword" };
    n.title = e.title;
  }
  if (e.anyOf !== void 0) {
    for (let d of Object.keys(e))
      if (d !== "anyOf" && !be.has(d)) return { reason: "unsupported_keyword" };
    if (!Array.isArray(e.anyOf) || e.anyOf.length === 0) return { reason: "unsupported_keyword" };
    let c = [];
    for (let d of e.anyOf) {
      let m = x(d, s - 1, r);
      if ("reason" in m) return m;
      c.push(m.node);
    }
    return ((n.anyOf = c), { node: n });
  }
  if (e.const !== void 0) {
    if (!X(e.const)) return { reason: "unsupported_const" };
    n.const = e.const;
  }
  if (e.enum !== void 0) {
    if (
      !Array.isArray(e.enum) ||
      e.enum.length === 0 ||
      !e.enum.every(X) ||
      new Set(e.enum).size !== e.enum.length
    )
      return { reason: "unsupported_enum" };
    n.enum = e.enum.slice();
  }
  let a = e.type;
  if (a !== void 0)
    if (typeof a === "string") {
      if (!J.has(a)) return { reason: "unsupported_type" };
      n.type = a;
    } else if (Array.isArray(a)) {
      if (
        a.length === 0 ||
        !a.every((c) => typeof c === "string" && J.has(c) && c !== "object" && c !== "array") ||
        new Set(a).size !== a.length
      )
        return { reason: "unsupported_type" };
      n.type = a.slice();
    } else return { reason: "unsupported_type" };
  if (
    a !== "object" &&
    (e.properties !== void 0 || e.required !== void 0 || e.additionalProperties !== void 0)
  )
    return { reason: "mismatched_keywords" };
  if (a !== "array" && e.items !== void 0) return { reason: "mismatched_keywords" };
  if (a === "object") {
    let c = e.properties;
    if (!k(c)) return { reason: "no_properties" };
    if (e.additionalProperties !== void 0 && e.additionalProperties !== !1)
      return { reason: "additional_properties" };
    if (e.required !== void 0) {
      if (
        !Array.isArray(e.required) ||
        !e.required.every((m) => typeof m === "string" && Object.hasOwn(c, m)) ||
        new Set(e.required).size !== e.required.length
      )
        return { reason: "invalid_required" };
      n.required = e.required.slice();
    }
    let d = [];
    for (let [m, g] of Object.entries(c)) {
      let b = x(g, s - 1, r);
      if ("reason" in b) return b;
      d.push([m, b.node]);
    }
    (n.properties = Object.fromEntries(d)), (n.additionalProperties = !1);
  } else if (a === "array") {
    let c = e.items;
    if (c === void 0 || Array.isArray(c)) return { reason: "unsupported_items" };
    let d = x(c, s - 1, r);
    if ("reason" in d) return d;
    n.items = d.node;
  } else if (a === void 0 && n.enum === void 0 && !("const" in n))
    return { reason: "missing_type" };
  return { node: n };
}
var Oe = f(() => u({}).passthrough()),
  ke = f(() => o().describe("Structured output tool result")),
  Va = "StructuredOutput";
function Aad(e) {
  return e.isNonInteractiveSession || e.isBgSession === !0;
}
function Rqo(e, s) {
  if (e?.type !== "tool_use" || e.name !== Va) return null;
  if (e.id !== void 0 && s.has(e.id)) return null;
  let r = e.input,
    n = r !== null && typeof r === "object" && "text" in r ? r.text : void 0;
  return typeof n === "string" && n.length > 0 ? n : null;
}
function Q(e = {}, s = () => {}) {
  return Cn({
    registryToolId: "613fc4d5-e765-50d0-bc48-8defd5589270",
    ...e,
    isMcp: !1,
    isEnabled() {
      return !0;
    },
    isConcurrencySafe() {
      return !0;
    },
    isReadOnly() {
      return !0;
    },
    isOpenWorld() {
      return !1;
    },
    name: Va,
    searchHint: "return the final response as structured JSON",
    backgrounding: "never",
    maxResultSizeChars: 1e5,
    async description() {
      return "Return structured output in the requested format";
    },
    async prompt() {
      return "Use this tool to return your final response in the requested structured format. You MUST call this tool exactly once at the end of your response to provide the structured output.";
    },
    get inputSchema() {
      return Oe();
    },
    get outputSchema() {
      return ke();
    },
    create() {
      return {
        async call(r) {
          return (
            await s(r),
            { data: "Structured output provided successfully", structured_output: r, endsTurn: !0 }
          );
        },
      };
    },
    renderToolUseMessage(r) {
      let n = Object.keys(r);
      if (n.length === 0) return null;
      if (n.length <= 3) return n.map((a) => `${a}: ${y(r[a])}`).join(", ");
      return `${n.length} fields: ${n.slice(0, 3).join(", ")}\u2026`;
    },
    mapToolResultToToolResultBlockParam(r, n) {
      return { tool_use_id: n, type: "tool_result", content: r };
    },
  });
}
var I6r = Q(),
  Y = new WeakMap();
function eOn(e, s) {
  if (s) return B(e, s);
  let r = Y.get(e);
  if (r) return r;
  let n = B(e);
  return (Y.set(e, n), n);
}
var Zka = 1e5,
  we = 1e4;
function ee(e, s, r) {
  if (--s.n < 0 || r > we) return !0;
  if (typeof e !== "object" || e === null) return !1;
  for (let n of Object.values(e)) if (ee(n, s, r + 1)) return !0;
  return !1;
}
function eva(e, s) {
  try {
    if (ee(e, { n: Zka }, 0)) return { error: "schema too large" };
    if (Boolean(e.$async)) return { error: "$async schemas are not supported" };
    if (s)
      return {
        async validate(d) {
          let { invalid: m, mismatch: g } = await s(d),
            b = m ?? g;
          return b ? { message: b, keywords: "elsewhere" } : void 0;
        },
      };
    if (Xbt()) return { error: "this session compiles no schemas" };
    let { Ajv: r } = import.meta.require("/$bunfs/root/chunk-bwr5vcrw.js"),
      n = M(e),
      a = new r({
        validateSchema: !n,
        allErrors: !0,
        validateFormats: !1,
        multipleOfPrecision: 6,
        logger: console,
      });
    if (!n && !a.validateSchema(e)) return { error: a.errorsText(a.errors) };
    let c = a.compile(e);
    return {
      validate(d) {
        if (c(d)) return;
        let m = c.errors ?? [];
        return {
          message: m.map((g) => Ae(g, d)).join(", "),
          keywords: m.map((g) => g.keyword).join(","),
        };
      },
    };
  } catch (r) {
    return { error: r instanceof Error ? r.message : String(r) };
  }
}
function B(e, s) {
  try {
    let r = eva(e, s);
    if ("error" in r) return r;
    let n;
    try {
      let c = k9s(e);
      if (c.ok) n = c.schema;
      l("tengu_structured_output_strict_schema", {
        outcome: c.ok ? w("converted") : w("fallback"),
        reason: c.ok ? void 0 : p(c.reason),
      });
    } catch (c) {
      t(
        `Strict structured-output schema derivation failed, falling back to non-strict: ${c instanceof Error ? c.message : String(c)}`,
        { level: "error" },
      );
    }
    let a;
    try {
      let c = H(e);
      if (!c.ok) a = c.finding;
      l("tengu_structured_output_schema_lint", {
        outcome: c.ok ? w("ok") : w("unsatisfiable"),
        reason: c.ok ? void 0 : p(c.finding.reason),
        scope: c.ok ? void 0 : p(c.finding.scope),
      });
    } catch (c) {
      i(c);
    }
    return {
      ...(a && { unsatisfiable: a }),
      tool: Q({ inputJSONSchema: e, ...(n && { strictInputJSONSchema: n }) }, async (c) => {
        let d = await r.validate(c);
        if (d)
          throw new A(
            `Output does not match required schema: ${d.message}`,
            `StructuredOutput schema mismatch: ${d.keywords}`,
          );
      }),
    };
  } catch (r) {
    return { error: r instanceof Error ? r.message : String(r) };
  }
}
var W = 300,
  Z = 80;
function Ae(e, s) {
  let r = `${e.instancePath || "root"}: ${e.message}`;
  switch (e.keyword) {
    case "additionalProperties": {
      let n = e.params.additionalProperty;
      return typeof n === "string"
        ? `${r} ('${n.length > Z ? ne(n, Z) + "\u2026" : n}' is not allowed)`
        : r;
    }
    case "minLength":
    case "maxLength": {
      let n = N(s, e.instancePath);
      return typeof n === "string" ? `${r} (got ${[...n].length})` : r;
    }
    case "minItems":
    case "maxItems": {
      let n = N(s, e.instancePath);
      return Array.isArray(n) ? `${r} (got ${n.length})` : r;
    }
    case "minProperties":
    case "maxProperties": {
      let n = N(s, e.instancePath);
      return k(n) ? `${r} (got ${Object.keys(n).length})` : r;
    }
    case "enum": {
      let n = e.params.allowedValues,
        a = Array.isArray(n) ? G(n) : void 0;
      return a === void 0 ? r : `${r}: ${a}`;
    }
    case "const": {
      let n = "allowedValue" in e.params ? G(e.params.allowedValue) : void 0;
      return n === void 0 ? r : `${r}: ${n}`;
    }
    default:
      return r;
  }
}
function N(e, s) {
  let r = e;
  for (let n of s.split("/").slice(1)) {
    let a = n.replaceAll("~1", "/").replaceAll("~0", "~");
    if (Array.isArray(r)) r = r[Number(a)];
    else if (k(r) && Object.hasOwn(r, a)) r = r[a];
    else return;
  }
  return r;
}
function G(e) {
  let s;
  try {
    s = y(e);
  } catch {
    return;
  }
  if (typeof s !== "string") return;
  return s.length > W ? ne(s, W) + "\u2026" : s;
}
export { Xbt, Aoo, ZPn, k9s, Va, Aad, Rqo, I6r, eOn, Zka, eva };
