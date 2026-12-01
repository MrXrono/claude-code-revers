// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Yl } from "/$bunfs/root/chunk-hh04f5zh.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { _f, Oo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { Uo } from "/$bunfs/root/chunk-we8hdwty.js";
import { N3r } from "/$bunfs/root/chunk-e94tej22.js";
import { Eo } from "/$bunfs/root/chunk-f5webssj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Yi } from "/$bunfs/root/chunk-16659z4r.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { eie } from "/$bunfs/root/chunk-n8pccja5.js";
import { hs } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { pHe } from "/$bunfs/root/chunk-qn9sm9c1.js";
import { KGe, Yte } from "/$bunfs/root/chunk-hrbek959.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { isDeepStrictEqual as w } from "util";
function iYe(e) {
  return typeof e === "object" && e !== null && "type" in e && e.type === "tool_reference";
}
function Q2s(e, n) {
  return `${e}
${n}`;
}
function wAn(e) {
  return iYe(e) && "tool_name" in e && typeof e.tool_name === "string";
}
function bAn(e) {
  return (
    typeof e === "object" &&
    e !== null &&
    "type" in e &&
    e.type === "tool_result" &&
    "content" in e &&
    Array.isArray(e.content)
  );
}
var J = Object.freeze([]),
  O = new WeakMap();
function vla(e) {
  let n = O.get(e);
  if (n === void 0) {
    let o = [];
    for (let r of e) {
      if (!bAn(r)) continue;
      for (let a of r.content)
        if (wAn(a)) o.push({ toolUseId: r.tool_use_id, toolName: a.tool_name });
    }
    (n = o.length === 0 ? J : o), O.set(e, n);
  }
  return n;
}
function Brt(e, n) {
  let o = [];
  for (let r of e) {
    let { type: a } = r;
    if (
      n?.surfacedOnWire !== void 0 &&
      a === "attachment" &&
      r.attachment.type === "deferred_tools_delta"
    ) {
      let l = r.attachment.surfacedNames;
      for (let f of Array.isArray(l) ? l : [])
        if (typeof f === "string" && n.surfacedOnWire.has(f))
          o.push({ toolUseId: r.uuid, toolName: f });
      continue;
    }
    if (a !== "user") continue;
    let d = r.message?.content;
    if (!Array.isArray(d)) continue;
    for (let { toolUseId: l, toolName: f } of vla(d))
      if (typeof l === "string") o.push({ toolUseId: l, toolName: f });
  }
  return o;
}
var W = [
  "betas",
  "tool_choice",
  "thinking",
  "context_management",
  "output_config",
  "speed",
  "temperature",
  "max_tokens",
];
function SYl(e) {
  return {
    model: e.model,
    tools: e.tools.map((n, o) => ({
      key: z(n, o),
      deferred: lXt(n),
      bound: lXt(n),
      cacheControl: void 0,
      body: n,
    })),
    system: e.system.map((n) => ({ preamble: !1, cacheControl: void 0, body: n })),
    messages: [],
    envelope: {},
    seeded: !0,
  };
}
function Ela(e, n = {}) {
  let o =
      n.boundDeferredToolNames ?? (n.bindReferencedDeferredTools === !0 ? se(e.messages) : void 0),
    r = typeof e.system === "string" ? [{ type: "text", text: e.system }] : (e.system ?? []),
    a = {};
  for (let d of W) {
    let l =
      d === "betas" ? te(e.betas) : d === "context_management" ? oe(e.context_management) : e[d];
    if (l !== void 0) a[d] = l;
  }
  return {
    model: e.model,
    envelope: a,
    tools: (e.tools ?? []).map((d, l) => {
      let f = d;
      if ("ownership_metadata" in d) {
        let { ownership_metadata: g, ...u } = d;
        f = u;
      }
      return {
        key: z(d, l),
        deferred: d.defer_loading === !0,
        bound: d.defer_loading === !0 && typeof d.name === "string" && o?.has(d.name) === !0,
        cacheControl: v(d),
        body: M(f),
      };
    }),
    system: r.map((d) => ({ preamble: Yte(d), cacheControl: v(d), body: M(d) })),
    messages: e.messages.map((d, l, f) => ({
      role: d.role,
      turnScopedSystem: d.role === "system" && l === f.length - 1,
      blocks:
        typeof d.content === "string"
          ? [{ thinking: !1, cacheControl: void 0, body: { type: "text", text: d.content } }]
          : d.content.map((g) => ({
              thinking: g.type === "thinking" || g.type === "redacted_thinking",
              cacheControl: v(g),
              body: Z2s(ie(M(g)), void 0),
            })),
    })),
  };
}
function O1o(e) {
  return {
    model: e.model,
    tools: e.tools.filter(re).map((n) => n.body),
    system: e.system.filter((n) => !n.preamble).map((n) => n.body),
    messages: e.messages
      .filter((n) => !n.turnScopedSystem)
      .map((n) => ({
        role: n.role,
        content: n.blocks.filter((o) => !o.thinking).map((o) => o.body),
      })),
  };
}
function wYl(e) {
  return e.part === "tool" || e.part === "system" || e.part === "message";
}
var C = 16;
function Tla(e, n) {
  return e.seeded ? N(e, n) : [...N(e, n), ...Z(e, n), ...ee(e, n), ...ne(e, n)];
}
function N(e, n) {
  let o = O1o(e),
    r = O1o(n),
    a = [],
    d = (y) => (a.push(y), a.length < C),
    l = (y) =>
      new Map(
        [...y.filter((h) => !h.deferred), ...y.filter((h) => h.bound)].map((h) => [h.key, h]),
      ),
    f = l(e.tools),
    g = l(n.tools),
    u = [],
    p = !1;
  for (let [y, h] of f) {
    let k = h.body,
      _ = g.get(y);
    if (_ === void 0) {
      if (h.deferred) {
        if (!e.seeded) u.push({ part: "tool", id: y, kind: "removed", prev: k });
        continue;
      }
      if (((p = !0), !d({ part: "tool", id: y, kind: "removed", prev: k }))) return a;
    } else if (h.deferred !== _.deferred) {
      p = !0;
      let T = h.deferred
        ? { part: "tool", id: y, kind: "added", next: _.body }
        : { part: "tool", id: y, kind: "removed", prev: k };
      if (!d(T)) return a;
    } else if (!w(k, _.body)) {
      p ||= !h.deferred;
      let T = _.body,
        b = [...Object.keys(k), ...Object.keys(T)].find((R) => !w(Kq(k, R), Kq(T, R))) ?? "?";
      if (!d({ part: "tool", id: y, kind: "changed", field: b, prev: k, next: T })) return a;
    }
  }
  for (let [y, h] of g)
    if (!f.has(y) && !h.deferred) {
      if (((p = !0), !d({ part: "tool", id: y, kind: "added", next: h.body }))) return a;
    }
  if (!p) {
    let y = (T) => [...T.values()].flatMap((b) => (b.deferred ? [] : [b.key])),
      h = y(f),
      _ = y(g)
        .filter((T) => f.has(T))
        .find((T, b) => h[b] !== T);
    if (_ !== void 0) d({ part: "tool", id: _, kind: "reordered" });
  }
  let x = Math.max(o.system.length, r.system.length);
  for (let y = 0; y < x; y++) {
    let h = o.system[y],
      k = r.system[y],
      _ = h === void 0 ? "added" : k === void 0 ? "removed" : "changed";
    if (_ !== "changed" || !w(h, k)) {
      if (!d({ part: "system", index: y, kind: _, prev: h, next: k })) return a;
    }
  }
  for (let [y, h] of o.messages.entries()) {
    let k = r.messages[y];
    if (k !== void 0 && w(h, k)) continue;
    let _ = {
      part: "message",
      index: y,
      role: h.role,
      kind: k === void 0 ? "removed" : "changed",
      prev: h,
      next: k,
    };
    if (!d(_)) return a;
  }
  for (let y of u) if (!d(y)) break;
  return a;
}
function Z(e, n) {
  let o = [],
    r = Math.min(e.messages.length, n.messages.length);
  for (let a = 0; a < r && o.length < C; a++) {
    let d = B(e.messages[a]),
      l = B(n.messages[a]);
    if (d.length === 0 && l.length === 0) continue;
    if (d.length === l.length && d.every((g, u) => g === l[u])) continue;
    let f =
      d.slice(0, l.length).every((g, u) => g === l[u]) ||
      l.slice(0, d.length).every((g, u) => g === d[u]);
    o.push({
      part: "thinking",
      index: a,
      kind: !f ? "changed" : l.length < d.length ? "dropped" : "added",
    });
  }
  return o;
}
function B(e) {
  return e.blocks.flatMap((n) => {
    if (!n.thinking) return [];
    let o = Kq(n.body, "signature"),
      r = Kq(n.body, "data");
    return [typeof o === "string" ? o : typeof r === "string" ? r : "?"];
  });
}
function ee(e, n) {
  let o = j(e, e.messages.length),
    r = j(n, e.messages.length),
    a = [];
  for (let [d, { at: l, marker: f }] of o) {
    if (a.length >= C) return a;
    let g = r.get(d);
    if (g === void 0) a.push({ part: "cache", at: l, kind: "dropped", prev: f, next: void 0 });
    else if (!w(f, g.marker))
      a.push({ part: "cache", at: l, kind: "changed", prev: f, next: g.marker });
  }
  for (let [d, { at: l, marker: f }] of r) {
    if (a.length >= C) return a;
    if (!o.has(d)) a.push({ part: "cache", at: l, kind: "added", prev: void 0, next: f });
  }
  return a;
}
function j(e, n) {
  let o = new Map();
  for (let r of e.tools)
    if (r.cacheControl !== void 0)
      o.set(`tools:${r.key}`, { at: { segment: "tools", key: r.key }, marker: r.cacheControl });
  return (
    e.system.forEach((r, a) => {
      if (r.cacheControl !== void 0)
        o.set(`system:${a}`, { at: { segment: "system", index: a }, marker: r.cacheControl });
    }),
    e.messages.slice(0, n).forEach((r, a) => {
      r.blocks.forEach((d, l) => {
        if (d.cacheControl !== void 0)
          o.set(`messages:${a}.${l}`, {
            at: { segment: "messages", index: a, block: l },
            marker: d.cacheControl,
          });
      });
    }),
    o
  );
}
function ne(e, n) {
  return [
    ["model", e.model, n.model],
    ["attribution_header", K(e), K(n)],
    ["deferred_tools", I(e), I(n)],
    ...W.map((r) => [r, e.envelope[r], n.envelope[r]]),
  ]
    .filter(([, r, a]) => !w(r, a))
    .map(([r, a, d]) => ({ part: "envelope", id: r, kind: "changed", prev: a, next: d }));
}
function te(e) {
  return e && [...e].sort();
}
function oe(e) {
  if (!Oe(e) || !Array.isArray(e.edits)) return e;
  return {
    ...e,
    edits: e.edits.map((n) => {
      if (
        !Oe(n) ||
        !Oe(n.trigger) ||
        !Oe(n.keep) ||
        n.trigger.type !== "tool_uses" ||
        n.keep.type !== "tool_uses" ||
        typeof n.trigger.value !== "number" ||
        typeof n.keep.value !== "number"
      )
        return n;
      let o = n.trigger.value - n.keep.value,
        { trigger: r, keep: a, ...d } = n;
      return { ...d, triggerLessKeep: o };
    }),
  };
}
function K(e) {
  for (let n of e.system) {
    let o = Kq(n.body, "text");
    if (typeof o === "string" && o.startsWith(KGe)) return o;
  }
  return "";
}
function I(e) {
  return e.tools
    .filter((n) => n.deferred)
    .map((n) => n.key)
    .sort()
    .join(",");
}
function re(e) {
  return !e.deferred || e.bound;
}
function lXt(e) {
  return Kq(e, "defer_loading") === !0;
}
function se(e) {
  let n = new Set();
  for (let o of e) {
    if (typeof o.content === "string") continue;
    if (o.role === "system") {
      for (let a of o.content) {
        let d = Kq(a, "tool"),
          l =
            Kq(a, "type") === "tool_addition" && typeof d === "object" && d !== null
              ? Kq(d, "name")
              : void 0;
        if (typeof l === "string") n.add(Yl(l));
      }
      continue;
    }
    if (o.role !== "user") continue;
    for (let a of o.content) {
      if (!bAn(a)) continue;
      for (let d of a.content) if (wAn(d)) n.add(Yl(d.tool_name));
    }
  }
  return n;
}
function v(e) {
  return "cache_control" in e ? e.cache_control : void 0;
}
function M(e) {
  if (!("cache_control" in e)) return e;
  let { cache_control: n, ...o } = e;
  return o;
}
function ie(e) {
  if (!("safeguards" in e)) return e;
  let { safeguards: n, ...o } = e;
  return o;
}
function Kq(e, n) {
  if (e === void 0) return;
  let o = Object(e),
    r;
  for (let a of Object.keys(e)) {
    let d = o[a];
    if (a === n) r = d;
  }
  return r;
}
function P(e) {
  let n = Kq(e, "type") === "tool_addition" ? Kq(e, "tool") : void 0;
  if (typeof n !== "object" || n === null) return;
  let o = Kq(n, "definition");
  return typeof o === "object" && o !== null ? { tool: n, definition: o } : void 0;
}
var Ala = "https://address-not-recorded.invalid";
function I1o(e) {
  return typeof e === "object" && e !== null && typeof Kq(e, "server_url") === "string"
    ? { ...e, server_url: Ala }
    : e;
}
function bYl(e) {
  let n = P(e)?.definition,
    o = Kq(n, "name");
  return typeof o === "string" && Kq(n, "input_schema") !== void 0 ? o : void 0;
}
function Cla(e) {
  for (let n of e) if (P(n) !== void 0) return !0;
  return !1;
}
function Djr(e) {
  return Kq(P(e)?.definition, "ownership_metadata");
}
function Z2s(e, n) {
  let o = P(e);
  if (o === void 0 || n === Djr(e)) return e;
  let { ownership_metadata: r, ...a } = { ownership_metadata: void 0, ...o.definition },
    d = n === void 0 ? a : { ...o.definition, ownership_metadata: n };
  return { ...e, tool: { ...o.tool, definition: d } };
}
function z(e, n) {
  let o = Kq(e, "name");
  if (typeof o === "string") return o;
  let r = Kq(e, "type");
  return typeof r === "string" ? r : `tools[${n}]`;
}
function zSt(e) {
  let { type: n, name: o, defer_loading: r, input_schema: a } = V(e);
  return (
    typeof o === "string" &&
    r === !0 &&
    (n === void 0 || n === "custom") &&
    Q(a) &&
    !("cache_control" in e)
  );
}
function kYl(e) {
  let { type: n, name: o, description: r, defer_loading: a, input_schema: d } = V(e);
  return (
    typeof o === "string" &&
    (r === void 0 || typeof r === "string") &&
    a !== !0 &&
    (n === void 0 || n === "custom") &&
    Q(d) &&
    !("cache_control" in e)
  );
}
var eKs = ["strict", "eager_input_streaming", "citations"];
function XJn(e) {
  return e.some((n) => Kq(n, "eager_input_streaming") === !0);
}
function kAn(e, { strict: n, eager: o, citations: r }) {
  let a = { ...e };
  if (!n && "strict" in a) {
    let { strict: d, ...l } = a;
    a = l;
  }
  if (!o && "eager_input_streaming" in a) {
    let { eager_input_streaming: d, ...l } = a;
    a = l;
  }
  if (!r && "citations" in a) {
    let { citations: d, ...l } = a;
    a = l;
  }
  return a;
}
function Q(e) {
  return typeof e === "object" && e !== null && !Array.isArray(e) && Kq(e, "type") === "object";
}
function V(e) {
  return { __proto__: null, ...e };
}
import { isDeepStrictEqual as q } from "util";
function E(e, n) {
  return (hs(e) || e === pHe) && n(e) ? e : Yl(e);
}
function G() {
  if (!_f()) return !1;
  return !(s.CLAUDE_CODE_SIMPLE || s.CLAUDE_CODE_DISABLE_ATTACHMENTS);
}
function jrt() {
  let e = Eo();
  return ((e.keptDeferredToolsEnabled ??= G()), e.keptDeferredToolsEnabled);
}
function M1o() {
  return Eo().keptDeferredToolsEnabled ?? G();
}
function Ljr() {
  return _f() && Yi();
}
var ae = 5000;
function S(e) {
  return Q2s(e.toolUseId, e.toolName);
}
class Y {
  #e = new Map();
  #n = new Set();
  #t = new Set();
  #o = new Map();
  #r = new Map();
  #s = !1;
  #i = 0;
  get(e) {
    return this.#e.get(S(e));
  }
  set(e, n) {
    let o = S(e);
    if (!this.#e.delete(o) && this.#e.size >= ae) {
      let r = this.#e.keys().next().value;
      if (r !== void 0) this.#e.delete(r);
    }
    if ((this.#e.set(o, n), this.#n.add(e.toolName), n.kind === "sent")) this.#t.add(e.toolName);
  }
  get sentToolNames() {
    return this.#t;
  }
  sentEntryOf(e) {
    let n;
    for (let o of this.#e.values())
      if (o.kind === "sent" && "name" in o.entry.schema && o.entry.schema.name === e) n = o.entry;
    return n;
  }
  hasTool(e) {
    return this.#n.has(e);
  }
  get size() {
    return this.#e.size;
  }
  noteSpliced(e, n) {
    this.#r.set(e, n);
  }
  splicedInputSchema(e) {
    return this.#r.get(e);
  }
  telemetrySignatureChanged(e, n) {
    if (n === this.#o.get(e)) return !1;
    return (this.#o.set(e, n), !0);
  }
  get generation() {
    return this.#i;
  }
  noteRetractionFailure() {
    let e = !this.#s;
    return ((this.#s = !0), e);
  }
  clear() {
    this.#e.clear(), this.#n.clear(), this.#t.clear(), this.#o.clear(), this.#r.clear(), this.#i++;
  }
}
var D1o = new Ue(() => new Y());
function PG() {
  return D1o.of(F());
}
function H(e, n, o, r = !0, a) {
  let d = eie(o),
    l = new Map();
  for (let p of n) {
    let x = e.get(p),
      y = x?.kind === "sent" && "name" in x.entry.schema ? x.entry.schema.name : void 0,
      h = E(p.toolName, (k) => d.has(k) || k === y);
    if (l.has(h)) continue;
    if (x?.kind === "sent" && (r || !x.entry.isMcp)) l.set(h, x.entry);
  }
  let f = new Set(),
    g = [],
    u = [];
  for (let p of n) {
    let x = e.get(p);
    if (x?.kind === "stripped") {
      f.add(S(p));
      continue;
    }
    if (x?.kind === "sent") continue;
    let y = E(p.toolName, (k) => d.has(k) || l.has(k)),
      h = l.get(y);
    if (h) g.push({ reference: p, entry: h });
    else if (!d.has(y) && !a?.keeps(y)) u.push(p);
  }
  return { kept: l, strippedReferenceKeys: f, resolvedAgainstKept: g, unrecordedDepartures: u };
}
function Rla(e, n, o, { keepMcp: r = !0, surfacedOnWire: a, declaredInline: d } = {}) {
  try {
    if (!jrt() || Uo("hipaa")) return;
    let l = Brt(e, { surfacedOnWire: a });
    if (l.length === 0) return;
    let f = PG(),
      g = f.generation,
      u = Oo(o),
      p = A(u, o),
      {
        kept: x,
        strippedReferenceKeys: y,
        resolvedAgainstKept: h,
        unrecordedDepartures: k,
      } = H(f, l, n, r, d);
    if (p) {
      for (let { reference: _, entry: T } of h) f.set(_, { kind: "sent", entry: T });
      for (let _ of k) f.set(_, { kind: "stripped" });
    }
    return {
      references: l,
      kept: x,
      strippedReferenceKeys: y,
      writes: p,
      category: u,
      querySource: o,
      generation: g,
    };
  } catch (l) {
    i(l), m("mcp_kept_deferred_tools", "plan_failed");
    return;
  }
}
function vYl(e, n, { keepMcp: o = !0, surfacedOnWire: r } = {}) {
  try {
    let a = PG();
    if (!jrt() || Uo("hipaa")) return;
    let d = eie(n);
    if ([...a.sentToolNames].every((f) => d.has(E(f, () => !0)))) return [];
    let { kept: l } = H(a, Brt(e, { surfacedOnWire: r }), n, o);
    return [...l.keys()].filter((f) => !d.has(f));
  } catch (a) {
    Hjr(a);
    return;
  }
}
function vAn(e) {
  let n = PG(),
    o = e.findLastIndex((r) => r.type === "system" && r.subtype === "compact_boundary");
  return new Set(
    Brt(e.slice(o + 1))
      .filter((r) => n.get(r)?.kind !== "stripped")
      .map((r) => r.toolName),
  );
}
function EYl(e) {
  let n = PG(),
    o = new Set();
  for (let r of e?.references ?? []) if (n.get(r)?.kind === "stripped") o.add(S(r));
  return o;
}
function Hjr(e) {
  if ((i(e), PG().noteRetractionFailure())) m("mcp_kept_deferred_tools", "retraction_failed");
}
function TYl(e, n, o, { requestCarriesStructuredOutputs: r, requestDeclaresSearchCitations: a }) {
  try {
    let d = Math.max(n.length - 1, 0),
      l = PG(),
      f = l.generation !== e.generation,
      g = { strict: r, eager: XJn(n), citations: a },
      u = [],
      p = [],
      x;
    for (let [k, _] of e.kept) {
      if (x === void 0) {
        x = new Map();
        for (let [R, D] of n.entries()) if ("name" in D && !x.has(D.name)) x.set(D.name, R);
      }
      let T = x.get(k),
        b = T === void 0 ? void 0 : n[T];
      if (T !== void 0 && b !== void 0) {
        if ("defer_loading" in b && b.defer_loading && !f) {
          let R = kAn(_.schema, g);
          if (((n[T] = R), !("name" in R) || R.name !== k)) x = void 0;
        }
        continue;
      }
      p.push([k, _]), u.push(kAn(_.schema, g));
    }
    if ((n.splice(d, 0, ...u), !f)) {
      for (let [k, { schema: _, isMcp: T }] of p)
        if (!T && "input_schema" in _) l.noteSpliced(k, _.input_schema);
    }
    if (!e.writes || f) return;
    let y = e.querySource ?? "";
    if (p.length === 0 && e.strippedReferenceKeys.size === 0) l.telemetrySignatureChanged(y, "");
    else {
      t(
        `Dynamic tool loading: keeping ${p.length} departed deferred tool(s) declared; ${e.strippedReferenceKeys.size} reference(s) held stripped`,
      );
      let k = `${p
        .map(([_]) => _)
        .sort()
        .join(",")}|${e.strippedReferenceKeys.size}`;
      if (l.telemetrySignatureChanged(y, k)) {
        let _ = me(e.category);
        c("mcp_kept_deferred_tools", {
          kept_count: p.length,
          kept_mcp_count: U(p, ([, T]) => T.isMcp),
          stripped_reference_count: e.strippedReferenceKeys.size,
          ...(_ !== void 0 && { query_source_category: _ }),
        });
      }
    }
    let h = new Map();
    for (let k of e.references) {
      if (e.strippedReferenceKeys.has(S(k))) continue;
      let _ = E(k.toolName, (R) => o.has(R) || e.kept.has(R)),
        T = o.get(_);
      if (e.kept.has(_) || !T || !("defer_loading" in T.schema) || T.schema.defer_loading !== !0)
        continue;
      let b = h.get(_);
      if (b === void 0) (b = { schema: T.schema, isMcp: T.isMcp }), h.set(_, b);
      l.set(k, { kind: "sent", entry: b });
    }
  } catch (d) {
    i(d), m("mcp_kept_deferred_tools", "record_failed");
  }
}
function Njr(e, n, o) {
  try {
    let r = o?.strippedReferences ?? new Set();
    if ((n.length === 0 && r.size === 0) || !M1o()) return 0;
    let a = PG(),
      d = new Map();
    for (let u of n)
      if (zSt(u) && !d.has(u.name)) d.set(u.name, { schema: u, isMcp: u.name.startsWith("mcp__") });
    let l;
    if (o?.surfacedCarrier !== void 0) {
      l = new Set();
      for (let u of e) {
        if (
          u.type !== "attachment" ||
          u.attachment.type !== "deferred_tools_delta" ||
          o.surfacedCarrier.nameOnlyAnnouncements.has(u.uuid)
        )
          continue;
        let p = u.attachment.surfacedNames;
        for (let x of Array.isArray(p) ? p : []) if (typeof x === "string" && d.has(x)) l.add(x);
      }
      for (let u of l) o.surfacedCarrier.surfacedOnWire.add(u);
    }
    let f = 0,
      g = new Set();
    for (let u of Brt(e, { surfacedOnWire: l })) {
      let p = a.get(u);
      if (r.has(S(u))) {
        if (p?.kind !== "stripped") a.set(u, { kind: "stripped" }), f++;
        continue;
      }
      if (p !== void 0) continue;
      let x = E(u.toolName, (h) => d.has(h)),
        y = d.get(x);
      if (y === void 0) continue;
      a.set(u, { kind: "sent", entry: y }), g.add(x), f++;
    }
    if (f > 0)
      t(
        `Dynamic tool loading: seeded ${f} tool reference(s) to ${g.size} deferred tool(s) the previous process sent`,
      );
    return f;
  } catch (r) {
    return (i(r), m("mcp_kept_deferred_tools", "seed_failed"), 0);
  }
}
function de(e, n) {
  if (q(e, n)) return !0;
  let o = { ...e };
  for (let r of eKs) if (!(r in n)) delete o[r];
  return q(o, n);
}
function AYl(e, n, o, r, a, d) {
  try {
    if (n.size === 0 || !jrt()) return;
    let l = PG();
    if (l.generation !== d) return;
    if (!A(Oo(a), a)) return;
    let f = new Map();
    for (let g of Brt(e, { surfacedOnWire: n })) {
      if (l.get(g) !== void 0) continue;
      let u = E(g.toolName, (y) => r?.kept.has(y) === !0 || o.has(y)),
        p = r?.kept.get(u) ?? o.get(u);
      if (!p || !("defer_loading" in p.schema) || p.schema.defer_loading !== !0) continue;
      let x = f.get(u);
      if (x === void 0) (x = { schema: p.schema, isMcp: p.isMcp }), f.set(u, x);
      l.set(g, { kind: "sent", entry: x });
    }
  } catch (l) {
    i(l), m("mcp_kept_deferred_tools", "record_failed");
  }
}
function CYl(e, n) {
  try {
    let o = X(n);
    for (let r = 0; r < e.length; r++) {
      let a = o.get(L(e, r).name);
      if (a !== void 0 && zSt(a)) e[r] = a;
    }
  } catch (o) {
    i(o);
  }
}
function RYl(e, n) {
  try {
    let o = PG();
    if (!e.writes || o.generation !== e.generation) return;
    let r = X(n),
      a = new Map();
    for (let d of e.references) {
      if (e.strippedReferenceKeys.has(S(d))) continue;
      let l = E(d.toolName, (p) => r.has(p)),
        f = r.get(l),
        g = o.get(d);
      if (f === void 0 || g?.kind !== "sent" || de(g.entry.schema, f)) continue;
      let u = a.get(l);
      if (u === void 0) (u = { schema: f, isMcp: g.entry.isMcp }), a.set(l, u);
      o.set(d, { kind: "sent", entry: u });
    }
  } catch (o) {
    i(o), m("mcp_kept_deferred_tools", "record_failed");
  }
}
function A(e, n) {
  return e === "main" || (e === "subagent" && n !== N3r);
}
function L1o(e) {
  return A(Oo(e), e);
}
function X(e) {
  let n = new Map();
  for (let o of e)
    if ("defer_loading" in o && o.defer_loading === !0 && "name" in o && typeof o.name === "string")
      if ("cache_control" in o) {
        let { cache_control: r, ...a } = o;
        n.set(o.name, a);
      } else n.set(o.name, o);
  return n;
}
export {
  iYe,
  Q2s,
  wAn,
  bAn,
  vla,
  Brt,
  SYl,
  Ela,
  O1o,
  wYl,
  Tla,
  lXt,
  Kq,
  Ala,
  I1o,
  bYl,
  Cla,
  Djr,
  Z2s,
  zSt,
  kYl,
  eKs,
  XJn,
  kAn,
  jrt,
  M1o,
  Ljr,
  D1o,
  PG,
  Rla,
  vYl,
  vAn,
  EYl,
  Hjr,
  TYl,
  Njr,
  AYl,
  CYl,
  RYl,
  L1o,
};
