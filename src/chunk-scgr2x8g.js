// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Vt, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Emo } from "/$bunfs/root/chunk-j1694q4f.js";
import { BTe } from "/$bunfs/root/chunk-6w9kfknr.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { zs } from "/$bunfs/root/chunk-at5h8wd2.js";
import { Tm } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Bt, st } from "/$bunfs/root/chunk-1qref4py.js";
import { Tr } from "/$bunfs/root/chunk-47fzd4y3.js";
import { Jt } from "/$bunfs/root/chunk-146dcaqz.js";
import { wt } from "/$bunfs/root/chunk-e94tej22.js";
import { fr, pk } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { $n, IB } from "/$bunfs/root/chunk-swy8w906.js";
import { aFt } from "/$bunfs/root/chunk-2rwddpb1.js";
import { bne } from "/$bunfs/root/chunk-6n9e6neq.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { FPe } from "/$bunfs/root/chunk-v2370tgk.js";
import { Jo } from "/$bunfs/root/chunk-t7bdwc06.js";
import { OL } from "/$bunfs/root/chunk-kbbmkpst.js";
import { h_, cg, Hse, sbt, Rg, i2o, bQt, lNe } from "/$bunfs/root/chunk-qeqysmdn.js";
import { Uc } from "/$bunfs/root/chunk-472q6bep.js";
import { eD } from "/$bunfs/root/chunk-5tf0d7k1.js";
import { UVn } from "/$bunfs/root/chunk-6zkxaw2m.js";
import { T5, y5t, lMt, aOl, F0l } from "/$bunfs/root/chunk-80fdvzwc.js";
import { j_ } from "/$bunfs/root/chunk-znjh9sz3.js";
import { $N } from "/$bunfs/root/chunk-asgxtdqc.js";
import { K7l } from "/$bunfs/root/chunk-vgpkfc7e.js";
import { I0t, M0t, j0e } from "/$bunfs/root/chunk-y58dfkdm.js";
import { BHo } from "/$bunfs/root/chunk-a52n9wh5.js";
import { eK } from "/$bunfs/root/chunk-8g3aqg7n.js";
import { Toa, lUr } from "/$bunfs/root/chunk-ffezph1r.js";
import { Uq } from "/$bunfs/root/chunk-nyc5fwzc.js";
import { dQi, o3e } from "/$bunfs/root/chunk-05tvmg1c.js";
import { z_s, wPt } from "/$bunfs/root/chunk-sba66v27.js";
import { xle } from "/$bunfs/root/chunk-h5q9ygzb.js";
import { lOi, dOi } from "/$bunfs/root/chunk-ghb55vhx.js";
import { F_r } from "/$bunfs/root/chunk-3nqk7q6v.js";
import { Hkr } from "/$bunfs/root/chunk-nnbwznsr.js";
import { pvr, mvr } from "/$bunfs/root/chunk-vytgbqfh.js";
import { gc } from "/$bunfs/root/chunk-w7egdcfq.js";
import { CQt } from "/$bunfs/root/chunk-rsm2np3b.js";
import { T3 } from "/$bunfs/root/chunk-emxvxqz4.js";
import { vr } from "/$bunfs/root/chunk-eyq7w5d2.js";
import { Kn } from "/$bunfs/root/chunk-tv3459zj.js";
import { qge } from "/$bunfs/root/chunk-8t269xcn.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { wM } from "/$bunfs/root/chunk-7q9m1w1j.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
var Ne = "tengu_steady_quill",
  Ndl =
    "// A script that read many records from an MCP tool ends with a [fields] line: the fields that only some have, and rare values, each told once a tool. Read it before you filter or write.";
function nvo() {
  if (!h_()) return !1;
  return Vt(Ne, !1) === !0;
}
function v() {
  return nvo() ? "FL:" : "";
}
var Re = "tengu_silly_phoenix",
  Le = "tengu_modular_fog",
  Ce = "tengu_lively_beacon";
function G() {
  return { objects: Vt(Re, !1) === !0, types: Vt(Le, !1) === !0, form: Vt(Ce, "off") };
}
function MGn(e, n) {
  try {
    let o = eD(e, n),
      t = [...(o?.toolDescriptions ?? [])]
        .flatMap(([r, s]) => (pk(r) && !o?.toolServers.has(r) ? [s] : []))
        .join();
    if (t.includes("and output, where the tool's server declares it")) return !0;
    return t.includes("limit?: number}. Resolves") ? !1 : void 0;
  } catch {
    return;
  }
}
function Fdl(e) {
  return e === !0 || G().objects;
}
function ovo(e) {
  if (e !== void 0) return e && !UVn();
  let { types: n, objects: o } = G();
  return n && o && !UVn();
}
var re = { all: 12000, names: 6000, noteTypes: 12000, lazy: !1 },
  se = { capped: re, lazy: { ...re, all: 18000, noteTypes: 6000, lazy: !0 } };
function $dl() {
  let e = G().form;
  return typeof e === "string" && Object.hasOwn(se, e) ? se[e] : void 0;
}
import { createHash as he } from "crypto";
var k = { kind: "text", text: "unknown" },
  M = { kind: "text", text: "object" },
  Y = { kind: "text", text: "string" },
  Me = 2000,
  B = 8,
  pe = 200,
  me = 400,
  ye = /^[A-Za-z_$][\w$]*$/,
  V = /^[\w$.:/+@-]{1,48}$/,
  $e = /^[A-Za-z0-9]{1,12} [A-Za-z0-9]{1,12}$/,
  Ie = 8,
  je = new Set(["date", "date-time", "time", "email", "uri", "uuid"]),
  Pe = new Set([
    "items",
    "results",
    "result",
    "data",
    "records",
    "rows",
    "values",
    "entries",
    "nodes",
    "edges",
    "list",
    "hits",
  ]),
  De = 20000,
  Fe = 30000,
  We = 60000,
  ie = 100;
function ehr(e, n) {
  return b(e)
    ? D(e, 0, n, {
        left: Me,
        literalChars: De,
        keyChars: Fe,
        docChars: We,
        root: e,
        expanding: new Set(),
      })
    : k;
}
function D(e, n, o, t) {
  if (!b(e) || --t.left < 0) return k;
  let r = (c) => D(c, n, o, t),
    s = d(e, "$ref");
  if (typeof s === "string") {
    let c = s.length > 300 ? null : /^#\/(\$defs|definitions)\/(.+)$/.exec(s),
      g = c?.[1] !== void 0 ? d(t.root, c[1]) : void 0;
    if (c?.[2] === void 0 || !b(g) || !Object.hasOwn(g, c[2])) return k;
    if (t.expanding.has(s)) return M;
    t.expanding.add(s);
    try {
      return D(g[c[2]], n, c[2], t);
    } finally {
      t.expanding.delete(s);
    }
  }
  if (Object.hasOwn(e, "const")) return ue(le(e.const), t);
  let i = w(d(e, "enum"));
  if (i !== void 0) return ((t.left -= i.length), t.left < 0 ? k : P(i.map((c) => ue(le(c), t))));
  let a = w(d(e, "anyOf")) ?? w(d(e, "oneOf")),
    l = w(d(e, "allOf"))?.filter(Z) ?? [],
    m = d(e, "properties"),
    u = [...(a?.some(Z) ? [P(a.map(r))] : []), ...l.map(r)];
  if (u.length > 0) {
    let c = b(m) ? [z(e, n, o, t), ...u] : u;
    return ae(e, c.length === 1 && c[0] !== void 0 ? c[0] : { kind: "all", of: c });
  }
  let T = d(e, "type"),
    p = w(T) ?? [T];
  return ae(
    e,
    P(
      p.map((c) => {
        switch (c) {
          case "string":
          case "boolean":
          case "null":
            return { kind: "text", text: c };
          case "number":
          case "integer":
            return { kind: "text", text: "number" };
          case "array": {
            let g = w(d(e, "prefixItems")) ?? w(d(e, "items"));
            return g ? { kind: "tuple", of: g.map(r) } : { kind: "array", item: r(d(e, "items")) };
          }
          case "object":
            return z(e, n, o, t);
          default:
            return b(m) ? z(e, n, o, t) : k;
        }
      }),
    ),
  );
}
function z(e, n, o, t) {
  if (n >= B || t.keyChars < 0) return M;
  let r = d(e, "properties"),
    s = b(r) ? Object.keys(r) : [],
    i = s.slice(0, pe);
  if (
    ((t.keyChars -= s.length + Tm(i, (c) => c.length)),
    t.keyChars < 0 || i.some((c) => c.length > ie))
  )
    return M;
  let a = new Set(w(d(e, "required")) ?? []),
    l = d(e, "additionalProperties"),
    m = d(e, "title"),
    u = b(r)
      ? i.map((c) => {
          let g = r[c],
            j = b(g) ? ve(g, t) : "",
            W = b(g) ? Ye(g) : void 0;
          return {
            name: c,
            isOptional: !a.has(c),
            type: D(g, n + 1, Be(c, o), t),
            ...(j !== "" && { doc: j }),
            ...(W !== void 0 && { fact: W }),
          };
        })
      : [],
    T = u.length === 0 && b(l) && Z(l) ? D(l, n + 1, o, t) : void 0;
  if (u.length === 0 && T === void 0) return l === !1 || b(r) ? { kind: "text", text: "{}" } : M;
  let p = typeof m === "string" && m.length <= ie && ye.test(m) ? m : n === 0 ? void 0 : o;
  return {
    kind: "object",
    fields: u,
    ...(T !== void 0 && { rest: T }),
    ...(p !== void 0 && { name: p }),
  };
}
function ve(e, n) {
  let o = d(e, "description");
  if (typeof o !== "string" || n.docChars < 0) return "";
  let t = o.slice(0, 4 * me);
  return ((n.docChars -= t.length), t.trim());
}
function Be(e, n) {
  return Pe.has(e) ? n : e;
}
var He = /(^|, )default (?!(-?[\d.]+|true|false)$).*$/,
  H =
    "cents|minor units|major units|dollars|basis points|percent|nanoseconds|microseconds|milliseconds|seconds|minutes|hours|days|bytes|kilobytes|megabytes",
  Ue = new RegExp(`\\b(?:in (?:whole )?|integer )(${H})\\b(?!,? or |, (?:${H})| per )`),
  Ke = new RegExp(
    `(?:^(?:number of )?|\\()(${H})(?: (?:to|since|until|before|after|between)\\b|\\)|\\.?$)`,
  ),
  qe =
    /\b(or|not|never|no|cannot|avoid|unlike|rather|instead|without|divide|multiply|ms|kb|mb|gb|thousands|millions)\b|n['\u2019]t|[.;] /,
  Ge = new RegExp(`\\b(${H})\\b`, "g");
function ze({ name: e, type: n, doc: o }) {
  let t = (a) => (a.kind === "text" ? a.text === "number" : a.kind === "union" && a.of.some(t));
  if (o === void 0 || !t(n)) return;
  let r = o.toLowerCase().replace(/^(optional|required)\W+/, ""),
    s = Ue.exec(r) ?? (C(r.match(Ge) ?? []).length === 1 ? Ke.exec(r) : null),
    i = s?.[1];
  return i === void 0 || qe.test(r.slice(0, s?.index)) || e.toLowerCase().includes(i) ? void 0 : i;
}
function Ye(e) {
  let n = d(e, "format"),
    o = d(e, "default"),
    t = d(e, "maximum") ?? d(e, "maxItems"),
    r = [
      ...(typeof n === "string" && je.has(n) ? [n] : []),
      ...(typeof t === "number" && Math.abs(t) < 1e9 ? [`max ${t}`] : []),
      ...(typeof o === "number" ||
      typeof o === "boolean" ||
      (typeof o === "string" && V.test(o) && DGn(o))
        ? [`default ${o}`]
        : []),
    ];
  return r.length > 0 ? r.join(", ") : void 0;
}
function ae(e, n) {
  return d(e, "nullable") === !0 ? P([n, { kind: "text", text: "null" }]) : n;
}
var Ve = {
  minimum: "min",
  exclusiveMinimum: "over",
  maximum: "max",
  exclusiveMaximum: "under",
  multipleOf: "multiple of",
  minLength: "min length",
  maxLength: "max length",
  minItems: "min items",
  maxItems: "max items",
};
function Ze(e) {
  let n = {
    ...(d(e, "exclusiveMinimum") === !0 && { minimum: "over" }),
    ...(d(e, "exclusiveMaximum") === !0 && { maximum: "under" }),
  };
  return [
    ...Object.entries({ ...Ve, ...n }).flatMap(([o, t]) => {
      let r = d(e, o);
      return typeof r !== "number" ||
        Math.abs(r) >= 1000000000000000 ||
        (r <= 1 && (o === "minLength" || o === "minItems"))
        ? []
        : [`${t} ${r}`];
    }),
    ...(d(e, "uniqueItems") === !0 ? ["unique"] : []),
  ];
}
function X(e) {
  let n = d(e, "anyOf") ?? d(e, "oneOf");
  if (!Array.isArray(n) || n.length !== 2) return;
  let o = n.filter((t) => !b(t) || d(t, "type") !== "null");
  return o.length === 1 ? o[0] : void 0;
}
var Xe = 4;
function K(e, n = 0) {
  if (!b(e) || n > Xe) return [];
  let o = d(e, "type"),
    t = (w(o) ?? [o]).filter((i) => i !== "null"),
    r =
      t.length === 1 &&
      t[0] === "integer" &&
      !Object.hasOwn(e, "enum") &&
      !Object.hasOwn(e, "const"),
    s = Object.hasOwn(e, "prefixItems") ? void 0 : d(e, "items");
  return [
    ...(r ? ["integer"] : []),
    ...Ze(e),
    ...K(X(e), n + 1),
    ...K(s, n + 1).map((i) => `each ${i}`),
  ];
}
function ue(e, n) {
  if (e.kind !== "text") return e;
  return ((n.literalChars -= e.text.length), n.literalChars < 0 && e.text.startsWith('"') ? Y : e);
}
function le(e) {
  return typeof e === "string"
    ? { kind: "text", text: y(e.slice(0, me)) }
    : typeof e === "number" || typeof e === "boolean" || e === null
      ? { kind: "text", text: String(e) }
      : k;
}
function P(e) {
  let n = new Map();
  for (let t of e.flatMap((r) => (r.kind === "union" ? r.of : r))) n.set(SDe(t), t);
  let o = [...n.values()];
  return o.length === 0 ? k : o.length === 1 && o[0] !== void 0 ? o[0] : { kind: "union", of: o };
}
function R(e, n, o = 0) {
  switch (e.kind) {
    case "text":
      return e.text.startsWith('"') &&
        (n.bare || (n.tokensOnly && !V.test(e.text.slice(1, -1))) || !DGn(e.text))
        ? Y
        : e;
    case "array":
      return { kind: "array", item: R(e.item, n, o) };
    case "union": {
      let t = U(e.of, (i) => i.kind === "text" && i.text.startsWith('"')),
        r = t >= 2 && t <= Ie,
        s = e.of.map((i) =>
          R(
            i,
            r && i.kind === "text" && $e.test(i.text.slice(1, -1)) ? { ...n, tokensOnly: !1 } : n,
            o,
          ),
        );
      return P(s.includes(Y) ? s.filter((i) => i.kind !== "text" || !i.text.startsWith('"')) : s);
    }
    case "tuple":
    case "all": {
      let t = n.tokensOnly ? { ...n, bare: !0 } : n;
      return {
        kind: e.kind,
        of: e.of.map((r) => R(r, e.kind === "tuple" || r.kind === "text" ? t : n, o)),
      };
    }
    case "object": {
      if (
        o >= n.depth ||
        (n.tokensOnly && e.fields.some((i) => !V.test(i.name))) ||
        e.fields.some((i) => !DGn(i.name))
      )
        return M;
      let t = e.fields.filter((i) => !(n.requiredOnly && i.isOptional));
      if (t.length === 0 && e.fields.length > 0 && e.rest === void 0) return M;
      let r = (e.omitted ?? 0) + e.fields.length - t.length,
        s = t.map((i) => {
          let a = n.tokensOnly || i.doc === void 0 ? "" : Je(i.doc, n.docChars),
            l = n.bare ? void 0 : n.tokensOnly ? i.fact?.replace(He, "") : i.fact,
            m = [n.tokensOnly && ze(i), l].filter(Boolean).join(", ");
          return {
            name: i.name,
            isOptional: i.isOptional,
            type: R(i.type, n, o + 1),
            ...(a !== "" && { doc: a }),
            ...(m && { fact: m }),
          };
        });
      return {
        ...e,
        fields: s,
        ...(e.rest && { rest: R(e.rest, n, o + 1) }),
        ...(r > 0 && { omitted: r }),
      };
    }
  }
}
function Je(e, n) {
  if (n <= 0) return "";
  let o = e
    .slice(0, 4 * n)
    .normalize("NFKC")
    .replace(/\s+/g, " ")
    .replace(/[\p{Cc}\p{Cf}]/gu, "")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2013\u2014]/g, "-");
  if (/[^\x20-\x7e]|</.test(o) || TVt(o)) return "";
  let t = o.trim().replace(/`{2,}/g, "''").replaceAll("*/", "*\\/").replaceAll(">", "\u203A");
  if (t.length <= n && e.length <= 4 * n) return t.replace(/\.$/, "");
  let r = ne(t, n),
    s = r.lastIndexOf(" ");
  return `${s > n / 2 ? r.slice(0, s) : r}\u2026`;
}
var ce = new WeakMap();
function SDe(e, n, o = !1) {
  if (n === void 0) {
    let r = ce.get(e);
    if (r === void 0) (r = de(e, void 0)), ce.set(e, r);
    return r;
  }
  return (e.kind === "object" && !o ? n.get(SDe(e)) : void 0) ?? de(e, n);
}
function de(e, n) {
  let o = (r) => SDe(r, n),
    t = (r) => (r.kind === "union" || r.kind === "all" ? `(${o(r)})` : o(r));
  switch (e.kind) {
    case "text":
      return e.text;
    case "array":
      return `${t(e.item)}[]`;
    case "tuple":
      return `[${e.of.map(o).join(", ")}]`;
    case "union":
      return e.of.map(o).join(" | ");
    case "all":
      return e.of.map(t).join(" & ");
    case "object": {
      let r = e.fields.map((s) => {
        let i = [s.doc, s.fact].filter(Boolean).join("; ");
        return `${ye.test(s.name) ? s.name : y(s.name)}${s.isOptional ? "?" : ""}: ${o(s.type)}${i === "" ? "" : ` /* ${i} */`}`;
      });
      if (e.rest !== void 0) r.push(`[key: string]: ${o(e.rest)}`);
      if (e.omitted !== void 0) r.push(`/* ${e.omitted} optional left out */`);
      return `{${r.join(", ")}}`;
    }
  }
}
var Qe = 60;
function thr(e, n = new Set()) {
  let o = new Map(),
    t = (i) => {
      switch (i.kind) {
        case "text":
          return;
        case "array":
          return t(i.item);
        case "object": {
          let a = o.get(SDe(i));
          if (a !== void 0) {
            if ((a.count++, i.name !== void 0)) a.names.add(fe(i.name));
            return;
          }
          if (
            (o.set(SDe(i), {
              node: i,
              count: 1,
              names: new Set(i.name === void 0 ? [] : [fe(i.name)]),
            }),
            i.fields.forEach((l) => t(l.type)),
            i.rest !== void 0)
          )
            t(i.rest);
          return;
        }
        default:
          i.of.forEach(t);
      }
    };
  e.forEach(t);
  let r = new Map(),
    s = new Map();
  for (let [i, { node: a, count: l, names: m }] of o) {
    if (l < 2 || i.length < Qe || a.kind !== "object") continue;
    let u = m.size === 1 ? [...m][0] : "T",
      T = u;
    for (let p = 2; s.has(T) || n.has(T); p++) T = `${u}${p}`;
    r.set(i, T), s.set(T, a);
  }
  return { names: r, nodes: s };
}
var en = new Set(["Array", "Date", "Error", "Map", "Object", "Promise", "Record", "Set", "String"]),
  Te =
    /systemnotification|nonusersource|tasknotification|basedirectoryforthisskill|asyouanswertheusersquestions|systemreminder/,
  nn = { 0: "o", 1: "i", l: "i", 3: "e", 4: "a", "@": "a", 5: "s", $: "s", 7: "t" },
  tn = new RegExp(Te.source.replaceAll("l", "i"));
function TVt(e) {
  let n = e.toLowerCase(),
    o = (t) => t.replace(/[^a-z]/g, "");
  return Te.test(o(n)) || tn.test(o(n.replace(/[01l34@5$7]/g, (t) => nn[t])));
}
function DGn(e) {
  return /^[\x20-\x7e]*$/.test(e) && !/[<>`]|\/\*|\*\//.test(e) && !TVt(e);
}
function fe(e) {
  let o = (e ?? "")
    .split(/[_.\s-]+/)
    .filter(Boolean)
    .map((t) => L(t, 0).toUpperCase() + t.slice(1))
    .join("")
    .replace(/ies$/, "y")
    .replace(/(ss|us|is)$|s$/, "$1");
  return !/^[A-Za-z][A-Za-z0-9]{0,31}$/.test(o) || !DGn(o) ? "T" : en.has(o) ? `${o}_` : o;
}
var on = [
  { docChars: 120, depth: B },
  { docChars: 48, depth: B },
  { docChars: 0, depth: B },
  { docChars: 0, depth: 3 },
  { docChars: 0, depth: 3, bare: !0 },
  { docChars: 0, depth: 3, bare: !0, requiredOnly: !0 },
  { docChars: 0, depth: 2, bare: !0 },
  { docChars: 0, depth: 2, bare: !0, requiredOnly: !0 },
  { docChars: 0, depth: 1, bare: !0 },
  { docChars: 0, depth: 1, bare: !0, requiredOnly: !0 },
  { docChars: 0, depth: 0 },
];
function rvo(e, n, { docChars: o = 1 / 0, tokensOnly: t = !1 } = {}) {
  for (let r of on) {
    let s = R(e, { tokensOnly: t, ...r, docChars: Math.min(r.docChars, o) }),
      i = SDe(s);
    if (i.length <= n && !TVt(i)) return { node: s, text: i };
  }
  return { node: k, text: "unknown" };
}
function Z(e) {
  return (
    b(e) &&
    ["type", "properties", "items", "anyOf", "oneOf", "allOf", "const", "enum", "$ref"].some((n) =>
      Object.hasOwn(e, n),
    )
  );
}
function w(e) {
  return Array.isArray(e) ? e.slice(0, pe) : void 0;
}
function d(e, n) {
  return Object.hasOwn(e, n) ? it(e, n) : void 0;
}
function b(e) {
  return typeof e === "object" && e !== null && !Array.isArray(e);
}
var rn = "tengu_iridescent_coral";
function Ae() {
  return Vt(rn, !1);
}
function sn(e) {
  let n = Ae();
  return Array.isArray(n) ? e !== void 0 && BTe(e, n) : n === !0;
}
var an =
    "A loop makes agents cheap to type, not to run: over a long list, give each agent a group of items rather than one. A second round of agents over the same items costs about as much for each item as the first, so run one only on the items where a report gave a concrete doubt. Where the user or a skill says how to split or check the work, follow that.",
  ypn = 120,
  Oe = 80,
  un = 1000,
  ln = 300,
  cn = [
    "description",
    "properties",
    "prefixItems",
    "items",
    "type",
    "anyOf",
    "oneOf",
    "allOf",
    "const",
    "enum",
    "required",
  ],
  dn = 3,
  fn = new Set(["e.g", "i.e", "vs"]),
  pn = "list",
  mn = "run_in_background",
  yn = [st, Bt],
  Tn = ["type", "properties", "items", "anyOf", "oneOf", "allOf", "const", "enum", "$ref"];
function G_s(e) {
  return e.isMcp !== !0 && [...CQt, OL, $N, eK].includes(e.name);
}
async function hn(e, n, o) {
  if (!Rg(e)) return [];
  let t = wPt(
      e,
      bne() ? { ...n, alwaysDenyRules: { ...n.alwaysDenyRules, command: [] } } : n,
      o,
    ).filter(
      (u) =>
        u.isMcp !== !0 &&
        !u.name.startsWith(IB) &&
        sbt(u, e) &&
        !mt(u, vr) &&
        u.name !== pn &&
        !z_s(u),
    ),
    r = await lMt(t),
    s = new Map([[kt, `In PowerShell code: ${Hkr}`]]);
  if (zs() && Emo() === "html")
    s.set(
      Jo,
      "An option's preview must be a self-contained HTML fragment: no <html> or <body> wrapper, no <script> or <style> tags, inline style attributes only. Single-select questions only.",
    );
  if (E() === "windows")
    s.set(
      Ee,
      "Runs Git Bash, and so does $. Use Unix shell syntax, not PowerShell's or cmd.exe's.",
    );
  let i = Hse() && !cg() && e.some((u) => u.isMcp !== !0 && mt(u, Tr)),
    a = j_(),
    l = t.some((u) => mt(u, Ee)) ? T5() : [],
    m = r ? [] : [...yn, ...l];
  return t.flatMap((u) => {
    if (u === F_r) return [];
    if (a && G_s(u)) return [];
    if ((m.some((c) => mt(u, c)) && !lUr(u)) || (a && Toa(u)))
      return mt(u, Jt)
        ? [{ name: u.name, schema: void 0, doc: ge(void 0, t) }]
        : [{ name: u.name, schema: void 0 }];
    let T = _n(u, r, i);
    if (T === void 0) return [];
    let p = mt(u, Jt) ? ge(T, t) : s.get(u.name);
    return [{ name: u.name, schema: T, doc: p }];
  });
}
function ge(e, n) {
  let o = e && A(e, "properties"),
    t = O(o) && Object.hasOwn(o, "edits"),
    r = n.some((s) => mt(s, $n));
  return [
    "",
    pvr,
    mvr,
    `${r ? `Before writing a new page, load the \`${T3}\` skill and read it. ` : ""}To change an artifact that this conversation didn't publish, read it in this conversation first, or the publish is refused. Build on what comes back, and publish from a later script with its link as \`url\`: without \`url\`, that publish creates a separate artifact. To change a page that you published in this conversation, publish the same \`file_path\` again with no \`url\`${t ? ", and a small change as `edits`" : ""}.`,
  ].join(`
   * `);
}
function Udl(e) {
  let n = e.flatMap(({ name: r, schema: s, doc: i }) =>
      s === void 0
        ? []
        : [
            ...(i === void 0 ? [] : [`  /** ${i} */`]),
            `  ${dQi(r)}(input: ${Dxi(s, "  ", ypn, 1 / 0)?.text ?? "unknown"}): Promise<unknown>`,
          ],
    ),
    o = e.filter(({ schema: r }) => r === void 0);
  if (o.length > 0)
    n.push(
      `  // Also callable as tools.<name>(input); describeTool(name) returns each one's input schema: ${o.map(({ name: r }) => r).join(", ")}`,
      ...o.flatMap(({ name: r, doc: s }) =>
        s === void 0
          ? []
          : [
              `  // ${r}:${s.replaceAll(
                `
   * `,
                `
  // `,
              )}`,
            ],
      ),
    );
  let t = On(e);
  if (t !== "") n.push(`  // ${t}`);
  return n.length === 0
    ? ""
    : `interface Tools {
${n.join(`
`)}
}`;
}
function On(e) {
  let n = (o) => e.some((t) => mt(t, o));
  return [
    n(Kn) ? K7l() : "",
    n(Uq) ? `Pass ${Uq} discard_changes only after the user has confirmed.` : "",
  ]
    .filter(Boolean)
    .join(" ");
}
function Dxi(e, n, o, t, r = !1) {
  let s = { docChars: o, hasFacts: r, schemasLeft: un, charsLeft: t, isWhole: !0 };
  try {
    return { text: o3e(q(e, 0, !1, An(e), new Set(), s), n), isWhole: s.isWhole };
  } catch (i) {
    if (i === Se) return;
    throw i;
  }
}
function gn(e, n, o, t, r) {
  if (e.isMcp === !0) return;
  if (mt(e, Tr)) return xle() ? Promise.resolve("TE:") : void 0;
  if (!mt(e, fr)) return;
  let s = (xle() ? "TE:" : "") + (ovo() ? "RT:" : "") + (aFt() ? "NE:" : "");
  if (!Rg(n)) return Promise.resolve(s + v());
  if (bne()) {
    let i = n.filter((l) => l.isMcp !== !0 && !i2o.has(l.name) && !G_s(l)).map((l) => l.name),
      a = he("sha256")
        .update(y([i.sort(), t && [...t].sort(), i.includes(wt) && r]))
        .digest("hex");
    return Promise.resolve(`${s}${v()}TB${a.slice(0, 16)}:`);
  }
  return o()
    .then((i) => Hxi(n, i, t, r))
    .then((i) => {
      let a = he("sha256")
        .update(cg() && n.some((l) => mt(l, Tr)) ? Tr : "")
        .update(y(i))
        .update(Lxi(n, t).join())
        .update(bn(i, r))
        .digest("hex");
      return `${s}${v()}TD${a.slice(0, 16)}:`;
    });
}
function Bdl(e, n, { toolAliases: o }) {
  if (!cg() || !I0t() || qge() || !n.some((s) => s.name === e) || (o?.[e] ?? e) !== e) return "";
  let t = M0t(),
    r = Math.min(j0e(), lNe);
  return `
Time limit: in this session a command that moved to the background at its timeout is stopped after ${t} ms there. To leave a job running, start it with \`await ${e}({command, run_in_background: true, timeout})\`. The call returns at once, the script's output names the task and the file with its output, and \`timeout\` is how long the job may run (${t} ms if you give none${r > t ? `, at most ${r} ms` : ""}).
`;
}
function Lxi(e, n) {
  if (!Rg(e)) return [];
  return [
    ["$", gc() ? Ee : kt],
    ["edit", st],
    ["write", Bt],
    ["file", xe],
  ]
    .filter(([, t]) => (n?.has(t) === !1 || bQt(t)) && !e.some((r) => r.name === t))
    .map(([t]) => t);
}
async function Hxi(e, n, o, t) {
  return (await hn(e, n, o)).map((r) =>
    r.name === Uc && r.schema !== void 0
      ? {
          ...r,
          doc: `
${Uc}: ${lOi(dOi)}${BHo(_e().workflowSizeGuideline, FPe())}`.replaceAll(
            /\n+/g,
            `
   * `,
          ),
        }
      : r.name === wt && r.schema !== void 0 && sn(t)
        ? {
            ...r,
            doc: `${F0l().replaceAll(
              `

`,
              " ",
            )} ${an}`,
          }
        : r,
  );
}
function bn(e, n) {
  if (!e.some((t) => mt(t, wt) && t.schema !== void 0)) return "";
  let o = Ae();
  return Array.isArray(o) ? y([n, o]) : "";
}
aOl((e, n) => gn(e, n.tools, n.getToolPermissionContext, n.primitiveToolGrant, n.modelFacts.model));
function _n(e, n, o) {
  let t;
  try {
    t = y5t(e, { remoteToolForwarding: n });
  } catch {
    return;
  }
  if (!O(t) || (t.type !== "object" && !O(t.properties))) return;
  let r = mt(e, Ee) || mt(e, kt);
  if (!o || !r || !O(t.properties)) return t;
  let { [mn]: s, ...i } = t.properties;
  return { ...t, properties: i };
}
function An(e) {
  let n = A(e, "$defs"),
    o = A(e, "definitions");
  return { $defs: O(n) ? n : {}, definitions: O(o) ? o : {} };
}
function A(e, n) {
  return Object.hasOwn(e, n) ? it(e, n) : void 0;
}
var Se = Error("the printed type is over its limit");
function N(e, n) {
  if (((e.charsLeft -= n), e.charsLeft < 0)) throw Se;
}
function I(e, n) {
  return (N(e, n.length), n);
}
function be(e) {
  return typeof e === "string" ? e.length + 2 : 1;
}
function q(e, n, o, t, r, s) {
  if (!O(e)) return e;
  N(s, 1), s.schemasLeft--;
  let i = O(A(e, "properties"));
  if (s.schemasLeft < 0 || (i && n >= dn)) return ee(e, o, s);
  let a = A(e, "$ref");
  if (typeof a === "string") {
    let S = a.length > ln ? null : /^#\/(\$defs|definitions)\/(.+)$/.exec(a),
      f = S?.[1] === "$defs" ? t.$defs : t.definitions,
      h = S?.[2];
    if (h === void 0 || r.has(a) || !Object.hasOwn(f, h)) return ee(e, o, s);
    let x = o ? A(e, "description") : void 0,
      _;
    r.add(a);
    try {
      _ = q(f[h], n, o && typeof x !== "string", t, r, s);
    } finally {
      r.delete(a);
    }
    if (typeof x !== "string")
      return o && O(_) ? { ..._, description: J(_.description, [e], s) } : _;
    if (O(_)) {
      let ke = F(x, s);
      return { ..._, description: J(ke, [f[h], e], s) };
    }
    return _ === !0 ? { description: F(x, s) } : _;
  }
  let l = A(e, "type"),
    m = A(e, "additionalProperties");
  if (!i && (l === "object" || l === void 0) && m !== void 0 && m !== !1) return ee(e, o, s);
  let u = Array.isArray(A(e, "prefixItems")),
    T = (S) => q(S, n, !1, t, r, s),
    p = {};
  for (let S of cn) {
    if (!Object.hasOwn(e, S)) continue;
    let f = e[S];
    switch (S) {
      case "description":
        if (o && typeof f === "string") p.description = F(f, s);
        break;
      case "properties":
        if (O(f))
          p.properties = Object.fromEntries(
            Object.keys(f).map((h) => (N(s, h.length), [h, q(f[h], n + 1, !0, t, r, s)])),
          );
        break;
      case "prefixItems":
        if (Array.isArray(f)) p.items = I(s, f).map(T);
        break;
      case "items":
        if (!u) p.items = Array.isArray(f) ? I(s, f).map(T) : T(f);
        break;
      case "type":
        p.type = Array.isArray(f) ? C(I(s, f).filter((h) => typeof h === "string")) : f;
        break;
      case "anyOf":
      case "oneOf":
        if (!Array.isArray(f)) break;
        if (I(s, f).some(Q)) p[S] = f.map(T);
        else s.isWhole = !1;
        break;
      case "allOf": {
        let h = Array.isArray(f) ? I(s, f) : [],
          x = h.filter(Q);
        if (x.length > 0) p.allOf = x.map(T);
        if (h.some((_) => O(_) && !Q(_) && A(_, "required") !== void 0)) s.isWhole = !1;
        break;
      }
      case "const":
        N(s, be(f)), (p.const = f);
        break;
      case "enum":
        if (Array.isArray(f)) {
          for (let h of f) N(s, be(h));
          p.enum = f;
        }
        break;
      case "required":
        if (Array.isArray(f)) p.required = I(s, f).filter((h) => typeof h === "string");
        break;
    }
  }
  if (o) p.description = J(p.description, [e], s);
  let { anyOf: c, oneOf: g, allOf: j, description: W, ...te } = p,
    oe = [
      ...(Array.isArray(c) ? [{ anyOf: c }] : []),
      ...(Array.isArray(g) ? [{ oneOf: g }] : []),
      ...(Array.isArray(j) ? j : []),
    ];
  return O(te.properties) && oe.length > 0 ? { description: W, allOf: [te, ...oe] } : p;
}
function J(e, n, o) {
  if (!o.hasFacts) return e;
  let t = n.filter(O).flatMap((r) => [
    ...K(r),
    ...["format", "pattern", "default"].flatMap((s) => {
      let i = Object.hasOwn(r, s) ? r : X(r),
        a = O(i) ? A(i, s) : void 0;
      if (a === void 0 || a === null) return [];
      let l =
        typeof a === "object" || String(a).length > Oe ? "" : s === "format" ? String(a) : y(a);
      if (l === "" || l.length > Oe || /\s\s|```|\*\//.test(l))
        return ((o.isWhole &&= typeof a === "object" && wM(a)), []);
      return [`${s} ${l}`];
    }),
  ]);
  return t.length === 0 ? e : `${e ?? ""} (${F(t.join(", "), o)})`.trimStart();
}
function Q(e) {
  return O(e) && Tn.some((n) => Object.hasOwn(e, n));
}
function F(e, n) {
  let o = e.length > 4 * n.docChars,
    t = (o ? e.slice(0, 4 * ypn) : e)
      .replace(/\s+/g, " ")
      .trim()
      .replaceAll("```", "'''")
      .replaceAll("*/", "*\\/");
  if (!o && t.length <= n.docChars) return (N(n, t.length), t);
  (n.isWhole = !1), N(n, ypn / 2);
  let r = ne(t, ypn),
    s = [...r.matchAll(/(\S*)\. (?=["'(\[]?[A-Z])/g)]
      .filter((m) => !fn.has(L(m, 1).replace(/^\W+/, "").toLowerCase()))
      .map((m) => m.index + L(m, 1).length)
      .at(-1);
  if (s !== void 0 && s > ypn / 2) return `${r.slice(0, s + 1)} \u2026`;
  let i = r.lastIndexOf(" "),
    a = i > ypn / 2,
    l = a ? r.slice(0, i) : r;
  return a && /[.!?]$/.test(l) ? `${l} \u2026` : `${l}\u2026`;
}
function ee(e, n, o) {
  o.isWhole = !1;
  let t = n ? A(e, "description") : void 0;
  return typeof t === "string" ? { description: F(t, o) } : !0;
}
function O(e) {
  return typeof e === "object" && e !== null && !Array.isArray(e);
}
var we = new WeakMap();
function svo(e, n) {
  let o = e.isMcp === !0 && ovo(n) ? e.outputJSONSchema : void 0;
  if (o === null || typeof o !== "object") return;
  let t = we.get(o);
  if (t === void 0) {
    try {
      let r = ehr(o, Sn(e));
      t = r.kind === "text" && /^(object|unknown|\{\})$/.test(r.text) ? null : r;
    } catch {
      t = null;
    }
    we.set(o, t);
  }
  return t ?? void 0;
}
function Sn(e) {
  let n = e.mcpInfo?.toolName ?? e.name;
  return n.split(/[_.-]/).filter(Boolean).at(-1) ?? n;
}
export {
  Ndl,
  nvo,
  MGn,
  Fdl,
  ovo,
  $dl,
  ehr,
  SDe,
  thr,
  TVt,
  DGn,
  rvo,
  ypn,
  G_s,
  Udl,
  Dxi,
  Bdl,
  Lxi,
  Hxi,
  svo,
};
