// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Wo } from "/$bunfs/root/chunk-09sg9z2y.js";
import {
  Iza,
  O6,
  Mza,
  MFn,
  vui,
  Dza,
  TV,
  Lza,
  _xd,
  Her,
  Ner,
} from "/$bunfs/root/chunk-22xnp11n.js";
var tut = TV(Object.freeze({ status: "aborted" })),
  nut = { custom: "custom" },
  yxd = { Minute: -1 },
  E = Symbol("message"),
  C = {
    name: { value: "ZodError", writable: !0, enumerable: !0, configurable: !0 },
    message: {
      get() {
        return (this[E] ??= Ner(this.issues));
      },
      set(e) {
        this[E] = e;
      },
      enumerable: !0,
      configurable: !0,
    },
    [E]: { writable: !0 },
  };
class NW {
  static name = "ZodError";
  constructor(e) {
    Object.defineProperties(this, C), Object.defineProperty(this, "issues", { value: e });
  }
  static [Symbol.hasInstance](e) {
    return e instanceof v || NW.prototype.isPrototypeOf(e) || !!e?._zod?.traits?.has("ZodError");
  }
  toString() {
    return this.message;
  }
}
class v extends Error {
  static name = "ZodError";
  constructor(e) {
    let { stackTraceLimit: t } = Error,
      n = t !== void 0 && Reflect.set(Error, "stackTraceLimit", 0);
    super();
    if (n) Error.stackTraceLimit = t;
    Object.defineProperties(this, C), Object.defineProperty(this, "issues", { value: e });
  }
  toString() {
    return this.message;
  }
}
function RFn(e) {
  let t = [];
  for (let { message: n, path: r = [] } of [...e.issues].sort(
    (i, s) => (i.path?.length ?? 0) - (s.path?.length ?? 0),
  )) {
    t.push(`\u2716 ${n}`);
    let i = "";
    for (let [s, d] of r.entries())
      if (typeof d === "number") i += `[${d}]`;
      else if (typeof d === "symbol" || /[^\w$]/.test(d)) i += `[${JSON.stringify(String(d))}]`;
      else i += s === 0 ? d : `.${d}`;
    if (r.length > 0) t.push(`  \u2192 at ${i}`);
  }
  return t.join(`
`);
}
class jae {
  error;
  checks;
  parent = void 0;
  metadata = void 0;
  run;
  constructor(e, t) {
    (this.error = Iza(e)), (this.checks = t && [t]), (this.run = t ? this.readAndCheck : this.read);
  }
  get def() {
    return this.parent && this.parent.checks === this.checks ? this.parent.def : this;
  }
  get optin() {
    return;
  }
  get optout() {
    return;
  }
  get choices() {
    return;
  }
  get children() {
    return ne;
  }
  get description() {
    let e = this.metadata?.description;
    return typeof e === "string" ? e : void 0;
  }
  tags(e) {
    return;
  }
  readAndCheck(e, t, n) {
    return this.applyChecks(this.read(e, t, n), t, n);
  }
  applyChecks(e, t, n) {
    if (e === t.unfinished && e !== void 0) return e;
    let { found: r } = t,
      i = t.halted || A(r, n);
    for (let s of this.checks) {
      if (i) {
        if (s.rule.kind !== "length" || TV(e)?.length === void 0 || re(r, n)) continue;
      }
      let d = r.length;
      e = _xd(s, e, r, n);
      for (let p = d; p < r.length; p++) (r[p].schema ??= this), (i ||= r[p].continue !== !0);
    }
    return e;
  }
  refuse(e, t, n) {
    return (n.found.push({ expected: e, code: "invalid_type", input: t, schema: this }), t);
  }
  copy(e) {
    return Object.assign(Object.create(Object.getPrototypeOf(this)), this, e);
  }
  with(e) {
    return this.copy({
      checks: this.checks ? [...this.checks, e] : [e],
      run: this.readAndCheck,
      parent: this,
    });
  }
  parse(e) {
    return oe(this, e, this.parse);
  }
  safeParse(e, t) {
    let n = q(!!t?.reportInput),
      r = this.run(e, n, 0);
    if (n.found.length === 0) return { success: !0, data: r };
    let i;
    return {
      success: !1,
      get error() {
        return (i ??= new v(Her(n.found, n.reportInput)));
      },
      set error(s) {
        i = s;
      },
    };
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  check(e) {
    return this.with(O6({ kind: "custom", inspect: TV(e) }));
  }
  refine(e, t) {
    return this.with(Mza(e, t));
  }
  superRefine(e) {
    return this.with(O6({ kind: "superRefine", inspect: TV(e) }));
  }
  describe(e) {
    return this.meta({ description: e });
  }
  meta(e) {
    return e ? this.copy({ metadata: { ...this.metadata, ...e }, parent: this }) : this.metadata;
  }
  brand() {
    return this;
  }
  optional() {
    return new xan(this);
  }
  nullable() {
    return new Ler(this);
  }
  nullish() {
    return new xan(new Ler(this));
  }
  default(e) {
    return new rss(this, e);
  }
  prefault(e) {
    return new sss(this, e);
  }
  catch(e) {
    return new out(this, e);
  }
  readonly() {
    return new iss(this);
  }
  array() {
    return new PFn(this);
  }
  or(e) {
    return new Epo([this, e]);
  }
  and(e) {
    return new Sui(this, e);
  }
  transform(e) {
    return new rut(this, new L(TV(e)));
  }
  pipe(e) {
    return new rut(this, TV(e));
  }
}
class m extends jae {
  get type() {
    return "string";
  }
  read(e, t) {
    return typeof e === "string" ? e : this.refuse("string", e, t);
  }
  min(e, t) {
    return this.with(O6({ kind: "length", minimum: e, maximum: 1 / 0 }, t));
  }
  max(e, t) {
    return this.with(O6({ kind: "length", minimum: -1 / 0, maximum: e }, t));
  }
  length(e, t) {
    return this.with(O6({ kind: "length", minimum: e, maximum: e, exact: !0 }, t));
  }
  regex(e, t) {
    return this.with(O6({ kind: "format", format: "regex", pattern: e }, t));
  }
  startsWith(e, t) {
    return this.with(vui("starts_with", e, t));
  }
  endsWith(e, t) {
    return this.with(vui("ends_with", e, t));
  }
  includes(e, t) {
    return this.with(vui("includes", e, t));
  }
  lowercase(e) {
    return this.with(MFn("lowercase", e));
  }
  trim() {
    return this.with(O6({ kind: "rewrite", apply: (e) => e.trim() }));
  }
  toLowerCase() {
    return this.with(O6({ kind: "rewrite", apply: (e) => e.toLowerCase() }));
  }
}
class nss extends m {
  url(e) {
    return this.with(O6({ kind: "url", format: "url", protocol: void 0 }, e));
  }
  email(e) {
    return this.with(MFn("email", e));
  }
  date(e) {
    return this.with(MFn("date", e));
  }
  datetime(e) {
    return this.with(Dza(e));
  }
}
class bpo extends jae {
  get type() {
    return "number";
  }
  get format() {
    let e = this.checks?.findLast((t) => t.rule.kind === "integer")?.rule;
    return e?.kind === "integer" ? e.format : null;
  }
  read(e, t) {
    if (typeof e !== "number") return this.refuse("number", e, t);
    if (!Number.isFinite(e))
      t.found.push({
        expected: "number",
        code: "invalid_type",
        received: String(e),
        input: e,
        schema: this,
      });
    return e;
  }
  gt(e, t) {
    return this.with(O6({ kind: "above", bound: e, inclusive: !1 }, t));
  }
  min(e, t) {
    return this.with(O6({ kind: "above", bound: e, inclusive: !0 }, t));
  }
  lt(e, t) {
    return this.with(O6({ kind: "below", bound: e, inclusive: !1 }, t));
  }
  max(e, t) {
    return this.with(O6({ kind: "below", bound: e, inclusive: !0 }, t));
  }
  lte(e, t) {
    return this.max(e, t);
  }
  positive(e) {
    return this.gt(0, e);
  }
  nonnegative(e) {
    return this.min(0, e);
  }
  int(e) {
    return this.with(O6(H, e));
  }
  finite() {
    return this;
  }
}
class oss extends jae {
  get type() {
    return "boolean";
  }
  read(e, t) {
    return typeof e === "boolean" ? e : this.refuse("boolean", e, t);
  }
}
class N extends nss {
  read(e, t) {
    return super.read(Y(String, e), t);
  }
}
class B extends bpo {
  read(e, t) {
    return super.read(Y(Number, e), t);
  }
}
class V extends oss {
  read(e) {
    return Boolean(e);
  }
}
class O extends jae {
  read(e, t) {
    return e;
  }
}
class Z extends O {
  get type() {
    return "unknown";
  }
}
class F extends O {
  get type() {
    return "any";
  }
}
class z extends O {
  get type() {
    return "custom";
  }
}
class kpo extends jae {
  get type() {
    return "never";
  }
  read(e, t) {
    return this.refuse("never", e, t);
  }
}
class D extends jae {
  get type() {
    return "null";
  }
  get choices() {
    return new Set([null]);
  }
  read(e, t) {
    return e === null ? e : this.refuse("null", e, t);
  }
}
class J extends jae {
  get type() {
    return "undefined";
  }
  get choices() {
    return new Set([void 0]);
  }
  read(e, t) {
    return e === void 0 ? e : this.refuse("undefined", e, t);
  }
}
class vpo extends jae {
  values;
  known;
  constructor(e, t) {
    super(t);
    this.values = e;
    this.known = [...e];
  }
  get type() {
    return "literal";
  }
  get value() {
    if (this.values.length > 1) throw Error("This schema has several values: read `values`");
    return this.values[0];
  }
  get choices() {
    return new Set(this.known);
  }
  read(e, t) {
    if (!this.known.includes(e)) {
      let n = this.values;
      t.found.push({ code: "invalid_value", values: n, input: e, schema: this });
    }
    return e;
  }
}
class xFn extends jae {
  entries;
  options;
  known;
  constructor(e, t) {
    super(t);
    this.entries = e;
    (this.options = ie(e)), (this.known = new Set(this.options));
  }
  get type() {
    return "enum";
  }
  get enum() {
    return this.entries;
  }
  get choices() {
    return this.known;
  }
  read(e, t) {
    if (!this.known.has(e)) {
      let n = this.options;
      t.found.push({ code: "invalid_value", values: n, input: e, schema: this });
    }
    return e;
  }
  exclude(e) {
    let t = { ...this.entries };
    for (let n of e) delete t[n];
    return new xFn(t, { error: this.error });
  }
}
class Pza extends jae {
  prefix;
  pattern;
  constructor(e) {
    super();
    this.prefix = e;
    this.pattern = new RegExp(`^${Wo(e)}[\\s\\S]{0,}$`);
  }
  get type() {
    return "template_literal";
  }
  read(e, t) {
    if (typeof e !== "string") return this.refuse("string", e, t);
    if (!this.pattern.test(e))
      t.found.push({
        code: "invalid_format",
        format: "template_literal",
        pattern: this.pattern.source,
        input: e,
      });
    return e;
  }
}
class w extends jae {
  innerType;
  constructor(e) {
    super();
    this.innerType = e;
  }
  get optin() {
    return this.innerType.optin;
  }
  get optout() {
    return this.innerType.optout;
  }
  get choices() {
    return this.innerType.choices;
  }
  get children() {
    return [this.innerType];
  }
  unwrap() {
    return this.innerType;
  }
}
class xan extends w {
  get type() {
    return "optional";
  }
  get optin() {
    return this.innerType.optin ?? "optional";
  }
  get optout() {
    return "optional";
  }
  get choices() {
    return P(this.innerType.choices, void 0);
  }
  read(e, t, n) {
    if (e !== void 0) return this.innerType.run(e, t, n);
    if (this.innerType.optin !== "defaulted") return e;
    let r = t.found.length,
      i = this.innerType.run(e, t, r);
    if (t.found.length === r) return i;
    return ((t.found.length = r), (t.halted = !1), e);
  }
}
class Ler extends w {
  get type() {
    return "nullable";
  }
  get choices() {
    return P(this.innerType.choices, null);
  }
  read(e, t, n) {
    return e === null ? e : this.innerType.run(e, t, n);
  }
}
class _ui extends w {
  get type() {
    return "nonoptional";
  }
  get optin() {
    return;
  }
  get optout() {
    return;
  }
  get choices() {
    let e = this.innerType.choices;
    return e && new Set([...e].filter((t) => t !== void 0));
  }
  read(e, t, n) {
    let r = this.innerType.run(e, t, n);
    if (r === void 0 && t.found.length === n) t.found.push(U());
    return r;
  }
}
class rss extends w {
  fallback;
  constructor(e, t) {
    super(e);
    this.fallback = t;
  }
  get type() {
    return "default";
  }
  get defaultValue() {
    return ee(this.fallback);
  }
  get optin() {
    return "defaulted";
  }
  get optout() {
    return;
  }
  read(e, t, n) {
    let r = e === void 0 ? e : this.innerType.run(e, t, n);
    return r === void 0 ? this.defaultValue : r;
  }
}
class sss extends w {
  fallback;
  constructor(e, t) {
    super(e);
    this.fallback = t;
  }
  get type() {
    return "prefault";
  }
  get defaultValue() {
    return ee(this.fallback);
  }
  get optin() {
    return "defaulted";
  }
  get optout() {
    return;
  }
  read(e, t, n) {
    let r = e === void 0 ? this.defaultValue : e;
    return this.innerType.run(r, t, n);
  }
}
class out extends w {
  fallback;
  constructor(e, t) {
    super(e);
    this.fallback = t;
  }
  get type() {
    return "catch";
  }
  get optin() {
    return this.innerType.optin ?? "optional";
  }
  read(e, t) {
    let n = t.found.length,
      r = this.innerType.run(e, t, n);
    if (t.found.length === n) return r;
    let i = t.found.splice(n);
    if (((t.halted = !1), typeof this.fallback !== "function")) return this.fallback;
    let s;
    return this.fallback({
      value: e,
      issues: i,
      input: e,
      get error() {
        if (!s) s = { issues: Her(i, t.reportInput) };
        return s;
      },
    });
  }
}
class iss extends w {
  get type() {
    return "readonly";
  }
  tags(e) {
    return this.innerType.tags(e);
  }
  read(e, t, n) {
    let r = this.innerType.run(e, t, n);
    return r === t.unfinished ? r : Object.freeze(r);
  }
}
class zAt extends jae {
  getter;
  cell = {};
  constructor(e) {
    super();
    this.getter = e;
  }
  get type() {
    return "lazy";
  }
  get innerType() {
    return (this.cell.built ??= this.getter());
  }
  get optin() {
    return this.innerType.optin;
  }
  get optout() {
    return this.innerType.optout;
  }
  get children() {
    return [this.cell.built];
  }
  tags(e) {
    return this.innerType.tags(e);
  }
  unwrap() {
    return this.innerType;
  }
  with(e) {
    return Object.assign(super.with(e), { cell: { ...this.cell } });
  }
  read(e, t, n) {
    return this.innerType.run(e, t, n);
  }
}
class L extends jae {
  change;
  constructor(e) {
    super();
    this.change = e;
  }
  get type() {
    return "transform";
  }
  get optin() {
    return "optional";
  }
  read(e, t, n) {
    if (t.circular?.has(e)) throw Error("A circular value cannot pass through a transform");
    return Lza(t.found, n, e, void 0, (r) => this.change(e, r));
  }
}
class rut extends jae {
  out;
  in;
  constructor(e, t) {
    super();
    this.out = t;
    this.in = e;
  }
  get type() {
    return "pipe";
  }
  get optin() {
    return this.in.optin;
  }
  get optout() {
    return this.out.optout;
  }
  get choices() {
    return this.in.choices;
  }
  get children() {
    return [this.in, this.out];
  }
  tags(e) {
    return this.in.tags(e);
  }
  read(e, t, n) {
    let r = this.in.run(e, t, n);
    for (let i = n; i < t.found.length; i++)
      if (t.found[i].code !== "unrecognized_keys") return ((t.halted = !0), r);
    return ((t.unfinished = void 0), this.out.run(r, t, n));
  }
}
class Epo extends jae {
  options;
  constructor(e, t) {
    super(t);
    this.options = e;
  }
  get type() {
    return "union";
  }
  get optin() {
    let e = this.options.map((t) => t.optin);
    return e.includes("defaulted") ? "defaulted" : e.find(Boolean);
  }
  get optout() {
    return this.options.map((e) => e.optout).find(Boolean);
  }
  get choices() {
    let e = this.options.map((t) => t.choices);
    return e.every((t) => t !== void 0) ? new Set(e.flatMap((t) => [...t])) : void 0;
  }
  get children() {
    return this.options;
  }
  read(e, t, n) {
    let { options: r } = this;
    if (r.length === 1) return r[0].run(e, t, n);
    let { found: i } = t,
      s = [i.length],
      d = 0,
      p = 0,
      l;
    for (let h = 0; h < r.length; h++) {
      let c = i.length,
        f = r[h].run(e, t, c);
      if (i.length === c) return ((i.length = n), f);
      if (!t.halted && !A(i, c)) d++, (p = s.length), (l = f);
      (t.halted = !1), s.push(i.length);
    }
    if (d === 1) return ((i.length = s[p]), i.splice(n, s[p - 1] - n), l);
    return this.refuseAll(e, t, s);
  }
  refuseAll(e, t, n) {
    let { found: r } = t,
      i = this.options.map((s, d) => Her(r.slice(n[d], n[d + 1]), t.reportInput));
    return (
      (r.length = n[0]), r.push({ code: "invalid_union", input: e, errors: i, schema: this }), e
    );
  }
}
class G extends Epo {
  discriminator;
  byTag = void 0;
  constructor(e, t, n) {
    super(t, n);
    this.discriminator = e;
  }
  tags(e) {
    let t = this.options.flatMap((r) => [...(r.tags(e) ?? [])]),
      n = new Set(t);
    if (e === this.discriminator && t.indexOf(void 0) !== t.lastIndexOf(void 0)) n.delete(void 0);
    return n.size > 0 ? n : void 0;
  }
  read(e, t, n) {
    if (!b(e))
      return (
        t.found.push({ code: "invalid_type", expected: "object", input: e, schema: this }), e
      );
    this.byTag ??= this.sortByTag();
    let r = this.byTag.get(e[this.discriminator]);
    return r ? r.run(e, t, n) : this.refuseTag(e, t);
  }
  sortByTag() {
    let e = new Map(),
      t = !0;
    for (let n of this.options) {
      let r = n.tags(this.discriminator);
      if (!r?.size) throw Error("An option of a discriminated union has no tag");
      for (let i of r) {
        if (e.has(i) && i !== void 0)
          throw Error("Two options of a discriminated union share a tag");
        (t &&= !e.has(i)), e.set(i, n);
      }
    }
    if (!t) e.delete(void 0);
    return e;
  }
  refuseTag(e, t) {
    let { discriminator: n } = this;
    return (
      t.found.push({
        code: "invalid_union",
        errors: [],
        note: "No matching discriminator",
        discriminator: n,
        options: [...(this.tags(n) ?? [])],
        input: e,
        path: [n],
        schema: this,
      }),
      e
    );
  }
}
class Sui extends jae {
  left;
  right;
  constructor(e, t) {
    super();
    this.left = e;
    this.right = t;
  }
  get type() {
    return "intersection";
  }
  get children() {
    return [this.left, this.right];
  }
  read(e, t, n) {
    let { found: r } = t,
      i = r.length,
      s = this.left.run(e, t, i);
    t.halted = !1;
    let d = r.length,
      p = this.right.run(e, t, d);
    if (((t.halted = !1), (t.unfinished = void 0), r.length > i)) de(r, i, d);
    try {
      return K(s, p, []);
    } catch (l) {
      if (A(r, n)) return e;
      throw l;
    }
  }
}
class g extends jae {
  isRecursive = void 0;
  static reachesCycle(e, t) {
    if (e instanceof zAt || e instanceof _Te) t.set(e, !0);
    let n = !1;
    for (let r of e.children) {
      let i =
        r &&
        ((r instanceof g ? r.isRecursive : null) ?? (t.has(r) ? t.get(r) : g.reachesCycle(r, t)));
      if (i) return !0;
      n = i === void 0 ? i : n;
    }
    if (n === !1 && e instanceof g) e.isRecursive = !1;
    else if (n === void 0 || e instanceof zAt) t.set(e, n);
    return n;
  }
  copy(e) {
    return super.copy({ ...e, isRecursive: void 0 });
  }
  read(e, t) {
    let n = this.isRecursive !== !1 && this.mayRecur();
    if (!this.fits(e)) return this.refuse(this.type, e, t);
    if (!n) return this.fill(e, this.blank(e), t);
    let r = this.recall(e, t);
    if (r) return r.output;
    let i = this.blank(e),
      s = { output: i, start: t.found.length, issues: void 0 };
    return (t.made.get(this).set(e, s), this.fill(e, i, t, s));
  }
  mayRecur() {
    if (this.isRecursive !== !0) {
      let e = g.reachesCycle(this, new Map());
      this.isRecursive = e ?? (this.isRecursive === null || null);
    }
    return this.isRecursive !== !1;
  }
  recall(e, t) {
    t.made ??= new Map();
    let n = t.made.get(this);
    if (n === void 0) {
      t.made.set(this, new Map());
      return;
    }
    let r = n.get(e);
    if (r?.issues) for (let i of r.issues) t.found.push(Q(i));
    else if (r) (t.unfinished = r.output), (t.circular ??= new Set()).add(r.output);
    return r;
  }
}
class PFn extends g {
  element;
  constructor(e, t) {
    super(t);
    this.element = e;
  }
  get type() {
    return "array";
  }
  get children() {
    return [this.element];
  }
  fits(e) {
    return Array.isArray(e);
  }
  blank(e) {
    return Array(e.length);
  }
  fill(e, t, n, r) {
    for (let i = 0; i < e.length; i++) {
      let s = n.found.length;
      if (((t[i] = this.element.run(e[i], n, s)), n.found.length > s)) _(n, s, i);
    }
    return S(t, n, r);
  }
  min(e, t) {
    return this.with(O6({ kind: "length", minimum: e, maximum: 1 / 0 }, t));
  }
  max(e, t) {
    return this.with(O6({ kind: "length", minimum: -1 / 0, maximum: e }, t));
  }
  nonempty(e) {
    return this.min(1, e);
  }
  length(e, t) {
    return this.with(O6({ kind: "length", minimum: e, maximum: e, exact: !0 }, t));
  }
}
class wui extends g {
  items;
  restType;
  constructor(e, t, n) {
    super(n);
    this.items = e;
    this.restType = t;
  }
  get type() {
    return "tuple";
  }
  get children() {
    return this.restType ? [...this.items, this.restType] : this.items;
  }
  rest(e) {
    return this.copy({ restType: e, parent: void 0, metadata: void 0 });
  }
  fits(e) {
    return Array.isArray(e);
  }
  blank() {
    return [];
  }
  fill(e, t, n, r) {
    let { items: i, restType: s } = this,
      { found: d } = n,
      p = { inclusive: !0, origin: "array", input: e, schema: this };
    if (!s) {
      let a = i.findLastIndex((y) => !y.optin) + 1;
      if (e.length < a) return (d.push({ code: "too_small", minimum: a, ...p }), S(t, n, r));
      if (e.length > i.length) d.push({ code: "too_big", maximum: i.length, ...p });
    }
    let l = i.findLastIndex((a) => !a.optout),
      h = d.length,
      c = !1;
    for (let [a, y] of i.entries()) {
      let k = d.length,
        te = W(y, e[a], a, n);
      if (((c ||= a >= e.length && a > l && (d.length > k || y.optin === "optional")), c))
        d.length = k;
      else t[a] = te;
    }
    while (t.length > e.length && t.at(-1) === void 0 && i.at(t.length - 1).optout) t.length--;
    let f = d.splice(h);
    for (let a = i.length; s && a < e.length; a++) t[a] = W(s, e[a], a, n);
    for (let a of f) d.push(a);
    return S(t, n, r);
  }
}
class ass extends g {
  keyType;
  valueType;
  isPartial;
  constructor(e, t, n, r) {
    super(r);
    this.keyType = e;
    this.valueType = t;
    this.isPartial = n;
  }
  get type() {
    return "record";
  }
  get children() {
    return [this.keyType, this.valueType];
  }
  fits(e) {
    return R(e);
  }
  blank() {
    return {};
  }
  fill(e, t, n, r) {
    let { keyType: i, valueType: s } = this,
      { found: d } = n,
      p = i.choices,
      l = p !== void 0 && !this.isPartial,
      h = [],
      c = l ? se(p) : ue(e);
    for (let f = 0; f < c.length; f++) {
      let a = c[f],
        y = this.nameFor(a, n, p && !l && h);
      if (y !== "__proto__") {
        let k = d.length;
        if (((t[y] = s.run(e[a], n, k)), d.length > k)) _(n, k, a);
      }
    }
    if (l) {
      for (let f in e) if (!p.has(f)) h.push(f);
    }
    if (h.length > 0) d.push(X(h, e, this));
    return S(t, n, r);
  }
  nameFor(e, t, n) {
    if (e === "__proto__") return e;
    let { found: r } = t,
      i = r.length,
      s = this.keyType.run(e, t, i);
    if (r.length === i) return TV(s);
    let d = r.splice(i);
    if (((t.halted = !1), typeof e === "string" && /^-?\d+(?:\.\d+)?$/.test(e))) {
      if (((s = this.keyType.run(Number(e), t, i)), r.length === i)) return TV(s);
      (r.length = i), (t.halted = !1);
    }
    if (n) n.push(e);
    else
      r.push({
        code: "invalid_key",
        origin: "record",
        issues: Her(d, t.reportInput),
        input: e,
        path: [e],
        schema: this,
      });
    return "__proto__";
  }
}
class _Te extends g {
  given;
  others;
  fields = void 0;
  isRead = !1;
  constructor(e, t, n) {
    super(n);
    this.given = e;
    this.others = t;
  }
  get type() {
    return "object";
  }
  get shape() {
    if (!this.isRead) (this.given = { ...this.given }), (this.isRead = !0);
    return this.given;
  }
  get children() {
    let e = Object.values(this.shape);
    return this.others ? [...e, this.others] : e;
  }
  tags(e) {
    let t = this.shape[e];
    return t?.optin ? P(t.choices, void 0) : t?.choices;
  }
  fits(e) {
    return (
      (this.fields ??= Object.entries(this.shape)
        .filter(([t]) => t !== "__proto__")
        .map(([t, n]) => ({ key: t, schema: n, optin: n.optin, optout: n.optout }))),
      b(e)
    );
  }
  blank() {
    return {};
  }
  fill(e, t, n, r) {
    let { found: i } = n,
      s = this.fields;
    for (let d = 0; d < s.length; d++) {
      let p = s[d],
        { key: l } = p,
        h = e[l],
        c = i.length,
        f = p.schema.run(h, n, c);
      if (h === void 0 && !(l in e)) {
        let { optin: a, optout: y } = p;
        if (a && y) {
          if (i.length > c) (i.length = c), (n.halted = !1);
          else if (a === "defaulted" && f !== void 0) t[l] = f;
          continue;
        }
        if (!a) {
          if (i.length === c) i.push(U());
        } else if (f !== void 0 || a === "defaulted") t[l] = f;
      } else t[l] = f;
      if (i.length > c) _(n, c, l);
    }
    return this.others ? this.fillOthers(e, t, n, r) : S(t, n, r);
  }
  fillOthers(e, t, n, r) {
    let { shape: i } = this,
      s = this.others,
      d = s instanceof kpo,
      p;
    for (let l in e) {
      if (Object.hasOwn(i, l)) continue;
      if (d) (p ??= []).push(l);
      else if (l !== "__proto__") t[l] = W(s, e[l], l, n);
    }
    if (p) n.found.push(X(p, e, this));
    return S(t, n, r);
  }
  reshape(e, t = this.others) {
    return this.copy({
      given: e,
      isRead: e !== this.given || this.isRead,
      others: t,
      fields: void 0,
      parent: void 0,
      metadata: void 0,
    });
  }
  chosen(e) {
    if (e === void 0) return Object.keys(this.shape);
    let t = [];
    for (let n in e) {
      if (!Object.hasOwn(this.shape, n))
        throw Error("The mask names a key that the object schema lacks");
      if (e[n]) t.push(n);
    }
    return t;
  }
  refuseChecks() {
    if (this.checks) throw Error("The checks of this object schema expect its old shape");
  }
  keyof() {
    return j(Object.keys(this.shape));
  }
  catchall(e) {
    return this.reshape(this.given, e);
  }
  loose() {
    return this.reshape(this.given, new Z());
  }
  passthrough() {
    return this.loose();
  }
  strict() {
    return this.catchall(new kpo());
  }
  strip() {
    return Object.assign(this.reshape(this.given), { others: void 0 });
  }
  extend(e) {
    if (Object.keys(e).some((t) => Object.hasOwn(this.shape, t))) this.refuseChecks();
    return this.safeExtend(e);
  }
  safeExtend(e) {
    return this.reshape({ ...this.shape, ...e });
  }
  merge(e) {
    return (
      this.refuseChecks(),
      Object.assign(this.safeExtend(e.shape), { others: e.others, checks: e.checks, run: e.run })
    );
  }
  pick(e) {
    return (
      this.refuseChecks(),
      this.reshape(Object.fromEntries(this.chosen(e).map((t) => [t, this.shape[t]])))
    );
  }
  omit(e) {
    this.refuseChecks();
    let t = { ...this.shape };
    for (let n of this.chosen(e)) delete t[n];
    return this.reshape(t);
  }
  partial(e) {
    return (
      this.refuseChecks(),
      this.safeExtend(Object.fromEntries(this.chosen(e).map((t) => [t, new xan(this.shape[t])])))
    );
  }
  required(e) {
    return this.safeExtend(
      Object.fromEntries(this.chosen(e).map((t) => [t, new _ui(this.shape[t])])),
    );
  }
}
function o(e) {
  return new nss(e);
}
function dX(e) {
  return new m(e, MFn("uuid", e));
}
function STe(e) {
  return new m(e, MFn("guid", e));
}
function OFn(e) {
  return new m(e, MFn("base64", e));
}
function lss(e) {
  return new m(void 0, O6({ kind: "url", format: "url", protocol: e?.protocol }));
}
var aC = {
  datetime(e) {
    return new m(e, Dza(e));
  },
  date(e) {
    return new m(e, MFn("date", e));
  },
};
function T(e) {
  return new bpo(e);
}
function Tf(e) {
  return new bpo(e, O6(H, e));
}
function dss() {
  let [e, t] = [-2147483648, 2147483647];
  return new bpo(void 0, O6({ kind: "integer", format: "int32", minimum: e, maximum: t }));
}
function M(e) {
  return new oss(e);
}
var yfe = {
  string(e) {
    return new N(e);
  },
  number(e) {
    return new B(e);
  },
  boolean() {
    return new V();
  },
};
function ce() {
  return new Z();
}
function XWt() {
  return new F();
}
function IFn(e) {
  return new kpo(e);
}
function Mw(e) {
  return new D(e);
}
function lC(e) {
  return new J(e);
}
function x(e, t) {
  return new vpo(Array.isArray(e) ? e : [e], t);
}
function j(e, t) {
  return new xFn(Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e, t);
}
function yh(e, t) {
  let n = e && Mza(e, t);
  if (n && (typeof t !== "object" || t.abort === void 0)) n.abort = !0;
  return new z(t, n);
}
function I(e, t) {
  return new PFn(e, t);
}
function Ck(e, t) {
  return new wui(e, t ?? null);
}
function Te(e, t, n) {
  return new ass(e, t, !1, n);
}
function zVe(e, t) {
  return new ass(e, t, !0);
}
function u(e, t) {
  return new _Te(e, void 0, t);
}
function Ne(e, t) {
  return new _Te(e, new kpo(), t);
}
function Fn(e, t) {
  return new _Te(e, new Z(), t);
}
function pt(e, t) {
  return new Epo(e, TV(t));
}
function jo(e, t, n) {
  return new G(e, t, n);
}
function qY(e) {
  return new zAt(e);
}
function tu(e, t) {
  return new rut(new L(e), t);
}
var ne = [],
  H = {
    kind: "integer",
    format: "safeint",
    minimum: Number.MIN_SAFE_INTEGER,
    maximum: Number.MAX_SAFE_INTEGER,
  };
function q(e) {
  return {
    found: [],
    reportInput: e,
    halted: !1,
    made: void 0,
    unfinished: void 0,
    circular: void 0,
  };
}
function A(e, t) {
  for (let n = t; n < e.length; n++) if (e[n].continue !== !0) return !0;
  return !1;
}
function re(e, t) {
  for (let n = t; n < e.length; n++) if (e[n].continue === !1) return !0;
  return !1;
}
function _(e, t, n) {
  e.halted = !1;
  for (let r = t; r < e.found.length; r++) (e.found[r].path ??= []).unshift(n);
}
function W(e, t, n, r) {
  let i = r.found.length,
    s = e.run(t, r, i);
  if (r.found.length > i) _(r, i, n);
  return s;
}
function U() {
  return { code: "invalid_type", expected: "nonoptional", input: void 0 };
}
function X(e, t, n) {
  return { code: "unrecognized_keys", keys: e, input: t, continue: !0, schema: n };
}
function oe(e, t, n) {
  let r = q(!1),
    i = e.run(t, r, 0);
  if (r.found.length === 0) return i;
  let s = new v(Her(r.found, !1));
  throw (Error.captureStackTrace?.(s, n), s);
}
function S(e, t, n) {
  if (n) (n.issues = t.found.slice(n.start).map(Q)), (t.unfinished = void 0);
  return e;
}
function Q(e) {
  return e.path ? { ...e, path: [...e.path] } : { ...e };
}
function ie(e) {
  return Object.values(e);
}
function P(e, t) {
  return e && new Set([...e, t]);
}
function Y(e, t) {
  try {
    return e(t);
  } catch {
    return t;
  }
}
function ee(e) {
  if (typeof e === "function") return e();
  if (R(e)) return { ...e };
  if (Array.isArray(e)) return [...e];
  if (e instanceof Map) return new Map(e);
  return e instanceof Set ? new Set(e) : e;
}
function se(e) {
  return [...e].filter((t) => typeof t === "string");
}
function ue(e) {
  let t = Object.keys(e);
  for (let n of Object.getOwnPropertySymbols(e))
    if (Object.prototype.propertyIsEnumerable.call(e, n)) t.push(n);
  return t;
}
function b(e) {
  return typeof e === "object" && e !== null && !Array.isArray(e);
}
function R(e) {
  if (!b(e)) return !1;
  let t = e.constructor;
  return typeof t !== "function" || (b(t.prototype) && Object.hasOwn(t.prototype, "isPrototypeOf"));
}
function de(e, t, n) {
  let r = [new Set(), new Set()],
    i = new Map(),
    s;
  for (let [h, c] of e.splice(t).entries()) {
    let f = r[t + h < n ? 0 : 1];
    if (c.code === "unrecognized_keys" && !c.path?.length)
      (s ??= c), c.keys.forEach((a) => f.add(a));
    else if (c.code === "invalid_key" && c.path?.length === 1) {
      let a = c.path[0];
      f.add(a), i.set(a, i.get(a) ?? c);
    } else e.push(c);
  }
  let d = [...r[0]].filter((h) => r[1].has(h)),
    p = new Set(s?.keys),
    l = d.filter((h) => p.has(h));
  if (l.length > 0) e.push({ ...s, keys: l });
  for (let h of d) if (!p.has(h) && i.has(h)) e.push(i.get(h));
}
function K(e, t, n) {
  if (e === t || (e instanceof Date && t instanceof Date && +e === +t)) return e;
  if (R(e) && R(t)) {
    let i = { ...e, ...t };
    Reflect.deleteProperty(i, "__proto__");
    for (let s of Object.keys(e))
      if (s !== "__proto__" && Object.prototype.propertyIsEnumerable.call(t, s))
        n.push(s), (i[s] = K(e[s], t[s], n)), n.pop();
    return i;
  }
  if (Array.isArray(e) && Array.isArray(t) && e.length === t.length) {
    let i = [];
    for (let s = 0; s < e.length; s++) n.push(s), i.push(K(e[s], t[s], n)), n.pop();
    return i;
  }
  let r = JSON.stringify(n);
  throw Error(`Unmergable intersection. Error path: ${r}`);
}
export {
  tut,
  nut,
  yxd,
  NW,
  RFn,
  jae,
  nss,
  bpo,
  oss,
  kpo,
  vpo,
  xFn,
  Pza,
  xan,
  Ler,
  _ui,
  rss,
  sss,
  out,
  iss,
  zAt,
  rut,
  Epo,
  Sui,
  PFn,
  wui,
  ass,
  _Te,
  o,
  dX,
  STe,
  OFn,
  lss,
  aC,
  T,
  Tf,
  dss,
  M,
  yfe,
  ce,
  XWt,
  IFn,
  Mw,
  lC,
  x,
  j,
  yh,
  I,
  Ck,
  Te,
  zVe,
  u,
  Ne,
  Fn,
  pt,
  jo,
  qY,
  tu,
};
