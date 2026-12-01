// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pKa, vis } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { t, y, ts } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Aoo } from "/$bunfs/root/chunk-s85074e6.js";
import { N9s, F9s } from "/$bunfs/root/chunk-xzkd689e.js";
import { k, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { C, rm } from "/$bunfs/root/chunk-g9vxew3r.js";
var A = /^[a-zA-Z0-9_.-]{1,64}$/,
  x = ["$defs", "definitions", "$schema", "additionalProperties", "description", "title"];
function b(e, i) {
  return C(e.map((a) => (k(a) ? F9s(a, i) : a)));
}
function V(e) {
  if (!k(e)) return null;
  let i = e.required;
  if (Array.isArray(i) && i.length > 0 && i.every((o) => typeof o === "string"))
    return i.join(", ");
  let a = e.properties;
  if (k(a)) {
    let o = Object.keys(a);
    if (o.length > 0) return o.join(", ");
  }
  return null;
}
function T(e, { everyBranch: i = !1 } = {}) {
  if (!k(e)) return { outcome: "unchanged" };
  let a = N9s.filter((o) => o in e);
  if (a.length === 0) return { outcome: "unchanged" };
  try {
    let o = Object.create(null),
      r = 0,
      n = new Set(),
      c = new Map(),
      p = (s, u = !1) => {
        if (!k(s)) return;
        (r += n.has(s) ? 0 : pKa(s)), n.add(s);
        for (let [d, m] of Object.entries(s)) {
          if (!A.test(d) || !k(m)) continue;
          if (!(d in o)) {
            if (((o[d] = m), u)) c.set(d, [m]);
          } else if (u) c.get(d)?.push(m);
        }
      };
    p(e.properties);
    for (let s of a) {
      let u = e[s];
      if (!Array.isArray(u))
        return { outcome: "drop", reason: `input schema has top-level ${s} that is not an array` };
      for (let d of b(u, e)) if (k(d)) p(d.properties, i && s !== "allOf");
    }
    for (let [s, u] of c) {
      let d = u.length > 1 ? rm(u, ts) : u;
      if (d.length > 1)
        o[s] = {
          anyOf: [
            ...d.filter(({ type: m }) => m === "string"),
            ...d.filter(({ type: m }) => m !== "string"),
          ],
        };
    }
    if (pKa(o) > r + 132 && vis("merged_schema"))
      return {
        outcome: "drop",
        reason: `input schema's numeric property names take too much memory once its top-level ${a.join("/")} branches are merged: rename them`,
      };
    let f = new Set(),
      h = (s) => {
        if (!Array.isArray(s)) return;
        for (let u of s) if (typeof u === "string" && u in o) f.add(u);
      };
    h(e.required);
    let j = e.allOf;
    if (Array.isArray(j)) {
      for (let s of b(j, e)) if (k(s)) h(s.required);
    }
    for (let s of i ? ["anyOf", "oneOf"] : []) {
      let u = b(Array.isArray(e[s]) ? e[s] : [], e),
        d = new Map();
      for (let [m, O] of u.entries()) {
        let _ = k(O) ? O.required : void 0;
        for (let R of Array.isArray(_) ? _ : []) if ((d.get(R) ?? 0) === m) d.set(R, m + 1);
      }
      h([...d.keys()].filter((m) => d.get(m) === u.length));
    }
    let P = a.includes("anyOf") || a.includes("oneOf"),
      v = { type: "object", properties: o, required: [...f] };
    for (let s of x) if (s in e) v[s] = e[s];
    let N = q(a, e, P);
    if (!("additionalProperties" in e)) v.additionalProperties = !0;
    return { outcome: "normalized", schema: v, note: N, combinators: a };
  } catch {
    return {
      outcome: "drop",
      reason: `input schema uses top-level ${a.join("/")} and could not be normalized`,
    };
  }
}
function q(e, i, a) {
  if (!a)
    return "Input constraint: all listed parameters apply together (flattened from a JSON Schema allOf).";
  let o = e.includes("oneOf") ? "oneOf" : "anyOf",
    r = i[o],
    n = Array.isArray(r)
      ? C(
          b(r, i)
            .map(V)
            .filter((f) => f !== null),
        )
      : [],
    c =
      o === "oneOf"
        ? "Provide parameters for exactly one of"
        : "Provide parameters for at least one of";
  if (n.length === 0)
    return `Input constraint: ${c} the documented parameter groups (flattened from a JSON Schema ${o}).`;
  let p = n.map((f) => `(${f})`).join(" or ");
  return `Input constraint: ${c}: ${p}.`;
}
var S = "https://json-schema.org/draft/2020-12/schema",
  g;
function F() {
  if (g === void 0) {
    try {
      let { Ajv2020: e } = import.meta.require("/$bunfs/root/chunk-bwr5vcrw.js");
      g = new e({ validateFormats: !1 }).getSchema(S) ?? null;
    } catch {
      g = null;
    }
    if (g === null)
      t("MCP: draft 2020-12 meta-validator unavailable \u2014 tool schema checks fail open", {
        level: "warn",
      }),
        l("tengu_mcp_degraded", { reason: w("schema_validator_unavailable") });
  }
  return g;
}
function I(e) {
  if (!k(e) || !k(e.properties)) return null;
  for (let i of Object.keys(e.properties)) if (!A.test(i)) return i;
  return null;
}
function z(e) {
  return M(F, e, !1);
}
function M(e, i, a) {
  let o = I(i);
  if (o !== null)
    return {
      valid: !1,
      check: "propertyKey",
      detail: `property key ${y(o.slice(0, 80))} does not match ${A}`,
    };
  let r = i;
  if (k(i)) {
    let n = Object.entries(i);
    if (n.some(([, p]) => p === null))
      (n = n.filter(([, p]) => p !== null)), (r = Object.fromEntries(n));
    let c = it(r, "$schema");
    if (c !== void 0)
      if (a) {
        let { $schema: p, ...f } = r;
        r = f;
      } else if (typeof c === "string" && (c === S || c === `${S}#`));
      else return { valid: !0 };
  }
  try {
    if (Aoo(r)) return { valid: !0 };
    let n = e();
    if (n === null) return { valid: !0 };
    if (n(r)) return { valid: !0 };
    let c = n.errors?.[0];
    return {
      valid: !1,
      check: "meta",
      detail: c ? `schema${c.instancePath} ${c.message ?? "is invalid"}` : "schema is invalid",
    };
  } catch (n) {
    return {
      valid: !1,
      check: "meta",
      detail: `validation threw: ${n instanceof Error ? n.message : String(n)}`,
    };
  }
}
var K = 64;
function g1i(e, i) {
  let a = k(e) && ("anyOf" in e || "oneOf" in e),
    o = E(e, i, a);
  return a && (o.verdict === "drop" || o.apiWouldReject !== void 0 || H(o.normalized?.schema))
    ? E(e, i, !1)
    : o;
}
function H(e) {
  let i = (r) => Array.isArray(r) && r.length >= 2 && !r.every((n) => typeof n === "string"),
    a = (r, n) =>
      r === "required" || r === "type"
        ? i(n)
        : (r === "dependencies" || r === "dependentRequired") && k(n) && Object.values(n).some(i),
    o = e ? [[e, 1]] : [];
  for (let r = o.pop(); r !== void 0; r = o.pop()) {
    let [n, c] = r;
    if (c > K) return !0;
    let p = (f) => {
      if (typeof f === "object" && f !== null) o.push([f, c + 1]);
    };
    if (Array.isArray(n)) {
      n.forEach(p);
      continue;
    }
    for (let [f, h] of Object.entries(n)) {
      if (a(f, h)) return !0;
      p(h);
    }
  }
  return !1;
}
function E(e, i, a) {
  let o = T(e, { everyBranch: a });
  if (o.outcome === "drop")
    return { verdict: "drop", cause: "schema_unsupported", reason: o.reason };
  if (o.outcome === "normalized" && !i.normalizeEnabled)
    return {
      verdict: "drop",
      cause: "normalize_gated",
      reason: `its input schema uses top-level ${o.combinators.join("/")}, which the Anthropic API does not accept`,
    };
  let r =
      o.outcome === "normalized"
        ? { schema: o.schema, note: o.note, combinators: o.combinators }
        : void 0,
    n = z(r?.schema ?? e);
  if (n.valid) return { verdict: "send", normalized: r, apiWouldReject: void 0 };
  if (!i.apiValidateEnabled) return { verdict: "send", normalized: r, apiWouldReject: n };
  return { verdict: "drop", cause: "api_invalid", normalized: r, rejection: n };
}
export { g1i };
