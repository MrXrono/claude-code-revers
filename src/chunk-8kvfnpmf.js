// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { DYl, uxe } from "/$bunfs/root/chunk-1t400mez.js";
import { Xbt } from "/$bunfs/root/chunk-s85074e6.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var j = "https://json-schema.org/draft/2020-12/schema",
  k = 5,
  S = new WeakMap();
function v(i, { tool: n, feature: r }) {
  if (!Oe(i)) return null;
  let o = S.get(i);
  if (o !== void 0) return o;
  if (Xbt())
    return (
      t(
        `[${n}] input schema not checked before the call: sessions that share a process compile no schemas, so the server checks it`,
      ),
      S.set(i, null),
      null
    );
  let c = null,
    f = i.$schema;
  if (i.$async)
    t(
      `[${n}] input schema not checked: its root says $async, and its validator answers with a promise`,
      { level: "warn" },
    );
  else if (f === void 0 || f === j || f === `${j}#`)
    try {
      let { Ajv2020: m } = import.meta.require("/$bunfs/root/chunk-bwr5vcrw.js");
      c = new m({ allErrors: !0, strict: !1, validateFormats: !1 }).compile(i);
    } catch (m) {
      t(`[${n}] input schema not checked: Ajv could not compile it: ${d(m)}`, { level: "warn" });
    }
  else
    t(`[${n}] input schema not checked: it declares ${y(f)}, and only draft 2020-12 is checked`, {
      level: "warn",
    });
  if (c === null) a(r, "input_schema_not_checked");
  return (S.set(i, c), c);
}
var P = new Set(["allOf", "anyOf", "contains", "if", "oneOf"]),
  I = {
    array: "a list",
    boolean: "true or false",
    integer: "a whole number",
    number: "a number",
    object: "an object",
    string: "text",
  };
function VTr(i, n, r) {
  let o = v(n, r);
  if (o === null || o(i)) return;
  let c = Oe(n) && Oe(n.properties) ? Object.keys(n.properties) : [],
    f = new Set(Oe(n) && Array.isArray(n.required) ? n.required : []),
    { ignoreInside: m } = r,
    h = (o.errors ?? []).filter(
      (e) =>
        m === void 0 ||
        (!e.instancePath.startsWith(`/${m}/`) && !(e.instancePath === `/${m}` && P.has(e.keyword))),
    );
  if (h.length === 0) return;
  let b = h.flatMap((e) => {
      let s = e.params.additionalProperty;
      return e.keyword === "additionalProperties" && e.instancePath === "" && typeof s === "string"
        ? [s]
        : [];
    }),
    g = new Map(b.map((e) => [e, c.find((s) => O(e, s))])),
    l = C([
      ...b.map((e) => {
        let s = g.get(e);
        return `it has no argument ${uxe(e)}${s === void 0 ? "" : ` (did you mean ${uxe(s)}?)`}`;
      }),
      ...h.flatMap((e) => {
        let s = DYl(e.instancePath),
          u = e.params;
        switch (e.keyword) {
          case "additionalProperties":
            return s === void 0 ? [] : [`${s} has no field ${uxe(String(u.additionalProperty))}`];
          case "required": {
            let p = String(u.missingProperty);
            if (s !== void 0) return [`${s} needs the field ${uxe(p)}`];
            return [...g.values()].includes(p) ? [] : [`the argument ${uxe(p)} is required`];
          }
          case "type": {
            let p = (Array.isArray(u.type) ? u.type : [u.type]).filter((w) => w !== "null");
            return p.length === 0
              ? []
              : [
                  `${s ?? "the arguments"} must be ${p.map((w) => I[String(w)] ?? String(w)).join(" or ")}`,
                ];
          }
          case "minLength":
            return [
              u.limit === 1
                ? `${s ?? "the arguments"} must not be empty`
                : `${s ?? "the arguments"} must be at least ${String(u.limit)} characters`,
            ];
          case "maxLength":
            return [`${s ?? "the arguments"} must be at most ${String(u.limit)} characters`];
          case "maxItems":
            return [`${s ?? "the arguments"} must have at most ${String(u.limit)} entries`];
          case "enum":
            if (Array.isArray(u.allowedValues))
              return [
                `${s ?? "the arguments"} must be one of ${u.allowedValues.map((p) => y(p)).join(", ")}`,
              ];
            break;
        }
        return [`${s ?? "the arguments"} ${e.message ?? "are not valid"}`];
      }),
    ]);
  if (l.length === 0) return;
  let A = l.length > k ? `, and ${l.length - k} more` : "",
    _ = c.map((e) => (f.has(e) ? `${e} (required)` : e));
  return {
    listed: `${l.slice(0, k).join("; ")}${A}`,
    takes: _.length === 0 ? "" : ` ${r.tool} takes ${_.join(", ")}.`,
  };
}
function O(i, n) {
  let r = i.toLowerCase(),
    o = n.toLowerCase();
  return (
    r === o ||
    o.endsWith(`_${r}`) ||
    o.startsWith(`${r}_`) ||
    r.endsWith(`_${o}`) ||
    r.startsWith(`${o}_`)
  );
}
import { isAbsolute as x } from "path";
var K1e = 4096;
function wqn(i, n) {
  let { tool: r, local: o, ref: c, refWord: f, maxFiles: m, nothingDone: h } = n;
  if (!Array.isArray(i)) return F(n);
  if (i.length > m)
    return {
      error: `${r} takes at most ${m} files; this call has ${i.length}. ${h}`,
      code: "too_many_files",
    };
  let b = [];
  for (let g of i) {
    if (!Oe(g)) return F(n);
    if (g[c] !== void 0)
      return {
        error: `${r} file entries must give a \`${o}\`; this client uploads the file and fills in the ${f} itself. If these ${f}s came from an approval given before Claude Code restarted, that approval cannot be reused: call ${r} again with paths. ${h}`,
        code: `model_${c}`,
      };
    let l = g[o];
    if (typeof l !== "string" || l === "" || l.length > K1e) return F(n);
    if (!x(l))
      return {
        error: `Cannot attach "${l}": ${r} file paths must be absolute paths as this session sees them. ${h}`,
        code: "relative_path",
      };
    b.push(l);
  }
  return b;
}
function F({ tool: i, arg: n, local: r, nothingDone: o }) {
  return {
    error: `${i} \`${n}\` must be a list of objects, each with a \`${r}\` of at most ${K1e} characters, such as [{"${r}": "/absolute/path/to/report.csv"}]. ${o}`,
    code: "bad_entry",
  };
}
export { VTr, K1e, wqn };
