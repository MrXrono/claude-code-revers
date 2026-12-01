// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { $_e } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { rx } from "/$bunfs/root/chunk-43b9tehq.js";
import { Pl } from "/$bunfs/root/chunk-2tdrdvt9.js";
import { aBa, mli, cV } from "/$bunfs/root/chunk-kvsk6k4n.js";
import { $Cr, ARl } from "/$bunfs/root/chunk-80fdvzwc.js";
import { EL } from "/$bunfs/root/chunk-e4ds40ak.js";
import { zs } from "/$bunfs/root/chunk-at5h8wd2.js";
import { h_, kQt, rke, a2o, d2o } from "/$bunfs/root/chunk-qeqysmdn.js";
import {
  Ale,
  Vko,
  Gll,
  gPt,
  qko,
  CGn,
  Pmr,
  Yko,
  Omr,
  vZe,
  mpn,
  Dmr,
  Lmr,
  Nmr,
  Cle,
  edl,
  yPt,
  Jko,
  Qko,
  _Pt,
  Fmr,
  _Vt,
  PGn,
  $mr,
  Umr,
  tdl,
  Zko,
  Bmr,
  evo,
  jmr,
} from "/$bunfs/root/chunk-hzr63yha.js";
import { rFt, Xzo } from "/$bunfs/root/chunk-cfska7jg.js";
import { Gmr } from "/$bunfs/root/chunk-xne6fhfg.js";
import { d1e, _mt, nOt, oOt, NTo, H_r, bqt, xmn, FTo } from "/$bunfs/root/chunk-3nqk7q6v.js";
import { CTo, vmn } from "/$bunfs/root/chunk-vgsnkcnt.js";
import { Ose } from "/$bunfs/root/chunk-32njg2xr.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { jh } from "/$bunfs/root/chunk-h95cnm7g.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { Gt } from "/$bunfs/root/chunk-wk2fs3n6.js";
import { AsyncLocalStorage as mt, AsyncResource as ht } from "async_hooks";
import * as ee from "vm";
var De = Gt("/$bunfs/root/bunlink.prelude.js-a9dx9a78.txt");
var Tle = 0;
var be = "__replLink",
  $e = { name: "repl-kernel", lineOffset: 0 },
  gt = 32,
  Fe = 65536,
  yt = Array.from({ length: 4096 });
function wt() {}
var bt = 536870912,
  St = 500,
  Et = "'use strict'; run => { const value = run(); return value }",
  ye = [];
function le(e) {
  return `!${e}`;
}
function We(e) {
  let t = e.length;
  for (let n of e) t += typeof n === "string" ? n.length : 0;
  return t;
}
function we(e) {
  let t = typeof e;
  return e === null || t === "string" || t === "number" || t === "boolean" || t === "undefined";
}
class Be {
  inProcess = !0;
  #r;
  #o;
  #t;
  #n;
  #s;
  #e;
  #a;
  #i = new mt();
  #u = new Map();
  #c = new FinalizationRegistry((e) => this.#_(e));
  #l = new Map();
  #d = "";
  #g = 0;
  #f = [];
  #p = [];
  #h = 0;
  #m = 1 / 0;
  constructor(e) {
    (this.#r = e), (this.#o = new Map(e.ops.map((l) => [l.name, l])));
    let t = vmn();
    (this.#t = cV(
      { __proto__: null },
      {
        codeGeneration: { strings: !1, wasm: !1 },
        importModuleDynamically: t,
        microtaskMode: "afterEvaluate",
      },
    )),
      (this.#n = ee.runInContext(CTo, this.#t, { importModuleDynamically: t })),
      (this.#a = this.#k(Et)),
      $Cr(this.#k("Promise.prototype")),
      ARl(this.#k("RangeError.prototype"));
    let n = (l, ...L) => this.#y(l, L),
      {
        addLong: r,
        settle: o,
        forget: i,
        areBuiltinsFrozen: c,
        wordsOf: T,
      } = this.#k(De)(Object.setPrototypeOf(n, null), y(e.ops), be);
    (this.#s = { addLong: r, settle: o, forget: i, areBuiltinsFrozen: c, wordsOf: T }),
      (this.#e = this.#R("0", $e));
  }
  check(e, t) {
    this.#M(e, this.#R(e, t));
  }
  run(e, { timeoutMs: t, tag: n, input: r, source: o }) {
    if (o !== void 0 && this.#s.areBuiltinsFrozen() !== !0)
      return {
        ok: !1,
        cause: "lost",
        error: "the built-ins were not frozen before the first script",
      };
    let i = this.#l.get(e);
    try {
      i ??= this.#R(e, o ?? $e);
    } catch (c) {
      return { ok: !1, cause: "parse", error: String(c) };
    }
    if (o === void 0) this.#M(e, i);
    else this.#l.delete(e);
    return ((this.#d = r ?? ""), this.#b(i, n, t));
  }
  reply(e, t, n, r = []) {
    this.#s.settle(e, this.#S(t, r));
    let o = this.#b(this.#e, Tle, n);
    return o.ok ? { ok: !0 } : o;
  }
  forget(e) {
    return (e.forEach((t) => this.#s.forget(t)), { ok: !0 });
  }
  cancel() {}
  close() {
    this.#l.clear();
  }
  #b(e, t, n) {
    this.#m = performance.now() + n - Math.min(St, n / 2);
    try {
      let r = new ht("repl-turn").runInAsyncScope(() =>
        this.#i.run(this.#T(t), () =>
          this.#a(e.runInContext.bind(e, this.#t, { timeout: n, displayErrors: !1 })),
        ),
      );
      return { ok: !0, value: we(r) ? r : null };
    } catch (r) {
      if (!EL(r)) return { ok: !1, cause: "thrown", error: this.#s.wordsOf(r) };
      let o = b(r) === "ERR_SCRIPT_EXECUTION_TIMEOUT";
      if (o) this.#E();
      return { ok: !1, cause: o ? "timeout" : "thrown", error: r.message };
    } finally {
      (this.#d = ""), (this.#m = 1 / 0), this.#O();
    }
  }
  #y(e, t) {
    if (e === "" && t[0] === !0) return (this.#i.enterWith(this.#T(Tle)), "");
    if (e === "+") return (this.#f.push(t[0]), "");
    if (e === "") {
      let L = this.#d;
      return ((this.#d = ""), L);
    }
    let n = this.#f.splice(0);
    Reflect.apply(wt, void 0, yt);
    let r = this.#o.get(e),
      o = t.pop(),
      i = n.slice(n.length - (typeof o === "number" ? o : 0));
    if (r === void 0 || !t.every(we) || !i.every(we))
      return le("REPL: only text, numbers and flags can be sent to the host.");
    let c = r.mode === "sync" ? le("REPL: the host failed to answer.") : "",
      T = ye,
      l = {
        name: e,
        args: t,
        long: i,
        tag: this.#i.getStore()?.tag ?? Tle,
        id: r.mode === "async" ? ++this.#g : void 0,
        reply: (L, W = ye) => {
          (c = L), (T = W);
        },
        refuse: (L) => {
          (c = le(L)), (T = ye);
        },
      };
    if ((r.mode === "async" && !r.atOnce) || r.followsCalls)
      return this.#w(l)
        ? String(l.id)
        : le(
            "REPL: too many calls, or too much data, in one turn. Await some of the calls before making more.",
          );
    while (performance.now() > this.#m);
    return (this.#r.called(l), l.id === void 0 ? this.#S(c, T) : String(l.id));
  }
  #S(e, t) {
    return (t.forEach((n, r) => this.#s.addLong(r, n)), t.length === 0 ? e : `+${e}`);
  }
  #w(e) {
    if (e.id === void 0 ? this.#p.length >= 2 * Fe : this.#p.length >= Fe || this.#h >= bt)
      return !1;
    return (this.#p.push(e), (this.#h += We(e.args) + We(e.long)), !0);
  }
  #E() {
    let e = new Set();
    this.#p = this.#p.filter(({ id: t, tag: n }) => {
      if (t === void 0) return !e.has(n);
      return (this.#s.forget(t), e.add(n), !1);
    });
  }
  #O() {
    let e = this.#p;
    (this.#p = []), (this.#h = 0);
    for (let t of e)
      try {
        this.#r.called(t);
      } catch {}
  }
  #T(e) {
    let t = this.#u.get(e)?.deref();
    if (t === void 0) (t = { tag: e }), this.#u.set(e, new WeakRef(t)), this.#c.register(t, e);
    return t;
  }
  #_(e) {
    if (this.#u.get(e)?.deref() === void 0) this.#u.delete(e), this.#r.released(e);
  }
  #M(e, t) {
    if ((this.#l.set(e, t), this.#l.size > gt)) rx(this.#l);
  }
  #R(e, { name: t, lineOffset: n }) {
    return new ee.Script(e, { filename: t, lineOffset: n, importModuleDynamically: this.#n });
  }
  #k(e) {
    return ee.runInContext(e, this.#t, { importModuleDynamically: this.#n });
  }
}
var P_s = {
  link: `(link => (delete globalThis.${be}, link))(globalThis.${be})`,
  hasClock: !0,
  mostDepth: 2000,
  hostFrames: [
    `
    at runInContext (`,
    `
runInContext@`,
  ],
  open: (e) => new Be(e),
};
import { types as K } from "util";
var { keys: se, getOwnPropertyDescriptor: V, getPrototypeOf: pe, defineProperty: kt } = Object,
  { apply: D, ownKeys: Ke } = Reflect,
  { isArray: X } = Array,
  { stringify: Ee, parse: Ot } = JSON,
  oe = String,
  Ue = BigInt,
  Rt = Symbol,
  He = ["valueOf", "toString", Symbol.toPrimitive, Symbol.toStringTag],
  v = { Map, Set, WeakMap, WeakSet, Date, RegExp, DataView, Uint8Array, TypeError },
  Tt = Object.prototype,
  Mt = Array.prototype,
  ke = RegExp.prototype,
  Ge = globalThis,
  H = (e, t) => V(e, t).get,
  Ye = pe(Int8Array.prototype),
  _t = H(Ye, Symbol.toStringTag),
  xt = H(Ye, "length"),
  vt = H(ke, "source"),
  Pt = H(Map.prototype, "size"),
  At = H(Set.prototype, "size"),
  Ct = H(DataView.prototype, "buffer"),
  Lt = H(DataView.prototype, "byteOffset"),
  Nt = H(DataView.prototype, "byteLength"),
  jt = H(ArrayBuffer.prototype, "byteLength"),
  It = Map.prototype.forEach,
  Dt = Set.prototype.forEach,
  $t = Date.prototype.getTime,
  Xe = String.prototype.valueOf,
  Ft = Number.prototype.valueOf,
  Wt = [Number, Boolean, BigInt].map((e) => e.prototype.valueOf),
  qe = (e) =>
    new v.Map(
      e
        .split(" ")
        .filter((t) => typeof Ge[t] === "function")
        .map((t) => [t, Ge[t]]),
    ),
  Bt = qe(
    "Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float16Array Float32Array Float64Array BigInt64Array BigUint64Array",
  ),
  Oe = qe(
    "Error EvalError RangeError ReferenceError SyntaxError TypeError URIError AggregateError SuppressedError",
  );
var Je = new Map([...Oe].map(([e, t]) => [t.prototype, e])),
  Kt = Object.entries({
    d: "hasIndices",
    g: "global",
    i: "ignoreCase",
    m: "multiline",
    s: "dotAll",
    u: "unicode",
    v: "unicodeSets",
    y: "sticky",
  })
    .filter(([, e]) => e in ke)
    .map(([e, t]) => [e, H(ke, t)]),
  Ve = new Set(["message", "name", "stack", "then", "toJSON", "toString", "valueOf"]),
  Ut = new Set(["line", "column", "originalLine", "originalColumn", "sourceURL"]),
  Ht = {
    typed: "a typed array",
    view: "a DataView",
    buffer: "an ArrayBuffer",
    regexp: "a RegExp",
    date: "a Date",
    map: "a Map",
    set: "a Set",
    error: "an Error",
  };
var Se = { $: "u" };
function ne(e, t, n, r = !0) {
  kt(e, t, { value: n, writable: !0, enumerable: r, configurable: !0 });
}
function re(e, t) {
  let n = V(e, t);
  return n !== void 0 && "value" in n ? n.value : void 0;
}
function fe(e, t) {
  try {
    return (D(e, t, []), !0);
  } catch {
    return !1;
  }
}
function Jt(e) {
  for (let t in e) return V(e, t) !== void 0;
  return !1;
}
function Vt(e) {
  for (let t = 0; t < He.length; t++) if (V(e, He[t]) !== void 0) return !0;
  return !1;
}
function zt(e) {
  if (Vt(e) && fe(Ft, e)) return !0;
  return V(e, "length") !== void 0 ? fe(Xe, e) : !Jt(e) && Wt.some((t) => fe(t, e));
}
function Qe(e) {
  return e - e === 0 && (e !== 0 || 1 / e > 0);
}
function de(e) {
  return Qe(e) ? e : { $: "n", v: e === 0 ? "-0" : oe(e) };
}
function z(e) {
  throw new v.TypeError(e);
}
function J(e) {
  return X(e) ? e : z("not a list");
}
function ze(e) {
  return typeof e === "number" && e >= 0 && e % 1 === 0 && e <= 9007199254740991
    ? e
    : z("not a count");
}
function B(e, t = 1 / 0) {
  return typeof e === "string" && e.length <= t ? e : z("not text");
}
var me = Ee("\x00");
function Yt(e, t) {
  let n = t === void 0 ? [] : { __proto__: null },
    r = (t ?? e).length;
  for (let o = 0; o < r; o++) {
    let i = t === void 0 ? o : t[o];
    n[i] = e[i];
  }
  return n;
}
function ie(e, t) {
  if (typeof e === "string") {
    if (e.length < 64 && e !== "\x00") return e;
    return ((t[t.length] = e), "\x00");
  }
  if (e === null || typeof e !== "object") return e;
  let n = X(e) ? void 0 : se(e),
    r = (n ?? e).length,
    o;
  for (let i = 0; i < r; i++) {
    let c = n === void 0 ? i : n[i],
      T = t.length,
      l = ie(e[c], t);
    if (t.length > T) (o ??= Yt(e, n)), (o[c] = l);
  }
  return o ?? e;
}
function Xt(e, t) {
  let n = 0,
    r = (i) => {
      let c = X(i) ? void 0 : se(i),
        T = (c ?? i).length;
      for (let l = 0; l < T; l++) {
        let L = c === void 0 ? l : c[l],
          W = i[L];
        if (W === "\x00") i[L] = B(t[n++]);
        else if (W !== null && typeof W === "object") r(W);
      }
    },
    o = { data: e };
  return (r(o), n === t.length ? o.data : z("not its long strings"));
}
function Ze(e, t) {
  let n = e.length;
  for (let r = 0; r < t.length; r++) {
    let o = t[r];
    n += typeof o === "string" ? o.length : NaN;
  }
  return n;
}
function et(e) {
  let { mostItems: t, mostDepth: n, mostDigits: r, mostChars: o, kindOf: i, hides: c } = e,
    T = new v.TypeError(
      "REPL: the call was not made, because its arguments are too large. Pass less, or write the data to a file.",
    ),
    l = (w) => (w < t ? w : t),
    L = (w, P) => {
      let O = w;
      for (let p = 0; p < 64; p++) {
        if (O === null || Je.has(O)) return !0;
        if (c(O)) return !1;
        let M = V(O, P);
        if (M !== void 0) {
          let F = M.value === null ? "null" : typeof M.value;
          return "value" in M && F !== "object" && F !== "function";
        }
        O = pe(O);
      }
      return !1;
    },
    W = (w) => {
      let P = re(w, "length");
      if (typeof P !== "number" || P <= t || !fe(Xe, w)) return se(w);
      let O = [];
      for (let p = 0; p < t; p++) O[p] = oe(p);
      return O;
    },
    Le = (w) => i(w) === void 0 && !zt(w),
    Ne = (w, P) => {
      let O = new v.Set(),
        p = o,
        M = (S, _, f) => {
          let s = V(S, _);
          return s !== void 0 && "value" in s && F(s.value, f);
        },
        F = (S, _) => {
          if (typeof S === "string") return (p -= S.length) >= 0;
          if (typeof S === "boolean" || S === null) return !0;
          if (typeof S === "number") return Qe(S);
          if (
            typeof S !== "object" ||
            _ > n ||
            c(S) ||
            O.has(S) ||
            P?.(S) !== void 0 ||
            V(S, "toJSON") !== void 0
          )
            return !1;
          O.add(S);
          let f = pe(S);
          if (X(S)) {
            let { length: u } = S;
            if (f !== Mt || u > t) return !1;
            for (let m = 0; m < u; m++) if (!M(S, m, _ + 1)) return !1;
            return !0;
          }
          if (f !== Tt || !Le(S)) return !1;
          let s = se(S);
          for (let u = 0; u < s.length; u++)
            if ((p -= s[u].length) < 0 || !M(S, s[u], _ + 1)) return !1;
          return !0;
        };
      return F(w, 0);
    },
    je = (w, P, O) => {
      let p = new v.Map(),
        M = new v.Set(),
        F = o,
        S = r,
        _,
        f = (a) => {
          throw (_ = a);
        },
        s = (a) => ((F -= typeof a === "string" ? a.length : 0), F < 0 ? f(T) : a),
        u = (a) => {
          (F -= 2 * l(a)), s(void 0);
        },
        m = (a, N, j) => {
          u(j);
          let g = new v.Uint8Array(a, N, l(j)),
            k = [];
          for (let h = 0; h < l(j); h++) k[h] = g[h];
          return k;
        },
        E = (a, N) => (a === Se ? N === void 0 : a === N || !M.has(a)),
        Y = (a, N) => {
          let j = (I) => {
              let x = re(a, I),
                C = typeof x;
              return C === "string" || C === "number" || C === "boolean" || C === "bigint"
                ? s(oe(x))
                : null;
            },
            g = L(a, "name") && L(a, "message"),
            k = g ? Ke(a) : se(a),
            h = [];
          for (let I = 0; I < l(k.length); I++) {
            let x = k[I];
            if (typeof x !== "string" || Ve.has(x) || (!g && Ut.has(x))) continue;
            let C = V(a, x);
            if (C === void 0 || !("value" in C)) continue;
            let ce = G(C.value, N + 1);
            if (E(ce, C.value)) h[h.length] = [s(x), ce, C.enumerable === !0];
          }
          let R = g ? j("stack") : null;
          return {
            $: "e",
            c: Je.get(pe(a)) ?? null,
            m: j("message") ?? "",
            n: j("name"),
            s: R === null ? null : e.shownStack(R),
            v: h,
          };
        },
        U = (a, N, j) => {
          switch (N) {
            case "typed": {
              let g = D(xt, a, []);
              u(g);
              let k = [];
              for (let h = 0; h < l(g); h++) {
                let R = a[h];
                k[h] = typeof R === "bigint" ? oe(R) : de(R);
              }
              return { $: "t", c: D(_t, a, []), v: k, n: g };
            }
            case "view": {
              let g = D(Nt, a, []),
                k = D(Ct, a, []),
                h = D(Lt, a, []);
              return { $: "dv", v: m(k, h, g), n: g };
            }
            case "buffer": {
              let g = D(jt, a, []);
              return { $: "ab", v: m(a, 0, g), n: g };
            }
            case "regexp": {
              let g = "";
              for (let [h, R] of Kt) g += D(R, a, []) ? h : "";
              let k = re(a, "lastIndex");
              return { $: "re", s: s(D(vt, a, [])), f: g, l: typeof k === "number" ? de(k) : 0 };
            }
            case "date":
              return { $: "d", v: de(D($t, a, [])) };
            case "weakmap":
              return { $: "wm" };
            case "weakset":
              return { $: "ws" };
            case "map": {
              let g = [];
              D(It, a, [
                (h, R) => {
                  if (g.length < t) g[g.length] = [R, h];
                },
              ]);
              let k = [];
              for (let [h, R] of g) {
                let I = G(h, j + 1);
                if (E(I, h)) k[k.length] = [I, G(R, j + 1)];
              }
              return { $: "m", v: k, n: D(Pt, a, []) };
            }
            case "set": {
              let g = [];
              D(Dt, a, [
                (h) => {
                  if (g.length < t) g[g.length] = h;
                },
              ]);
              let k = [];
              for (let h of g) {
                let R = G(h, j + 1);
                if (E(R, h)) k[k.length] = R;
              }
              return { $: "s", v: k, n: D(At, a, []) };
            }
            case "error":
              return Y(a, j);
            case "promise":
              return z("a promise has no node");
          }
        },
        G = (a, N) => {
          switch (typeof a) {
            case "string":
              return s(a);
            case "boolean":
              return a;
            case "number":
              return de(a);
            case "undefined":
            case "function":
              return Se;
            case "bigint":
              return ge(s(oe(a)));
            case "symbol":
              return { $: "y", v: s(a.description ?? null) };
            case "object":
              return a === null ? null : pt(a, N);
          }
        },
        ge = (a) => (
          (S -= a.length),
          O === !0 && S < 0
            ? f(
                new v.TypeError(
                  `REPL: the call was not made, because its BigInts have over ${r} digits together. Pass them as text.`,
                ),
              )
            : { $: "b", v: a }
        ),
        pt = (a, N) => {
          let j = e.jsonTextOf(a);
          if (j !== void 0) return { $: "j", t: j.text, p: j.printsAsJson };
          if (O === !0 && N > n)
            f(
              new v.TypeError(
                `REPL: the call was not made, because an argument nests more than ${n} levels deep. Pass a flatter value.`,
              ),
            );
          if (c(a) || N > n) return Se;
          let g = p.get(a);
          if (g !== void 0) return { $: "r", i: g };
          let k = P?.(a);
          if (k !== void 0) return s(k);
          let h = X(a) ? void 0 : i(a);
          if (h === "promise")
            return "[a promise that was not awaited: add await to get its value]";
          let R = p.size;
          if ((p.set(a, R), h !== void 0))
            try {
              return { ...U(a, h, N), i: R };
            } catch {
              if (_ !== void 0) throw _;
              p.forEach((C, ce) => {
                if (C >= R) p.delete(ce);
              });
              let x = `[${Ht[h] ?? "a value"} that could not be copied out of the script]`;
              return (M.add(x), x);
            }
          let I = [];
          if (X(a)) {
            let { length: x } = a;
            u(x);
            for (let C = 0; C < l(x); C++) I[C] = G(re(a, C), N + 1);
            return { $: "a", i: R, v: I, n: x };
          }
          for (let x of W(a)) (I[I.length] = s(x)), (I[I.length] = G(re(a, x), N + 1));
          return { $: "o", i: R, v: I };
        };
      return G(w, 0);
    },
    Ie = (w) => {
      let P = new v.Map(),
        O = r,
        p = (f, s) => (P.set(f.i, s), s),
        M = (f, s) => {
          if (ze(f.n) > t) ne(s, "truncatedFrom", f.n);
          return p(f, s);
        },
        F = (f) => {
          let s = J(f.v),
            u = new v.Uint8Array(s.length);
          for (let m = 0; m < s.length; m++) u[m] = s[m];
          return u.buffer;
        },
        S = (f) => {
          let s = Oe.has(f.c) ? f.c : "Error",
            u = Oe.get(s),
            m = B(f.m),
            E =
              s === "AggregateError"
                ? new u([], m)
                : s === "SuppressedError"
                  ? new u(void 0, void 0, m)
                  : new u(m);
          if (typeof f.n === "string" && f.n !== s) ne(E, "name", f.n, !1);
          ne(E, "stack", typeof f.s === "string" ? f.s : void 0, !1), Ke(E), p(f, E);
          for (let Y of J(f.v)) {
            let [U, G, ge] = J(Y);
            if (!Ve.has(B(U))) ne(E, U, _(G), ge === !0);
          }
          return E;
        },
        _ = (f) => {
          if (f === null || typeof f !== "object") return f;
          let s = f;
          switch (s.$) {
            case "u":
              return;
            case "n":
              return s.v === "-0" ? -0 : +B(s.v);
            case "b":
              return (
                (O -= B(s.v).length),
                O < 0
                  ? `[a BigInt left out: the BigInts here have over ${r} digits together]`
                  : Ue(s.v)
              );
            case "y":
              return Rt(typeof s.v === "string" ? s.v : void 0);
            case "r":
              return P.get(s.i);
            case "j":
              return e.parseJsonText(B(s.t), s.p === !0);
            case "o": {
              let u = p(s, {}),
                m = J(s.v);
              for (let E = 0; E + 1 < m.length; E += 2) ne(u, B(m[E]), _(m[E + 1]));
              return u;
            }
            case "a": {
              let u = p(s, []),
                m = J(s.v);
              if (l(ze(s.n)) !== m.length) z("not its length");
              for (let E = 0; E < m.length; E++) u[E] = _(m[E]);
              return ((u.length = s.n), u);
            }
            case "t": {
              let u = Bt.get(B(s.c)) ?? z("not a typed array"),
                m = J(s.v),
                E = new u(m.length),
                Y = s.c === "BigInt64Array" || s.c === "BigUint64Array";
              for (let U = 0; U < m.length; U++) E[U] = Y ? Ue(B(m[U], 21)) : _(m[U]);
              return M(s, E);
            }
            case "dv":
              return M(s, new v.DataView(F(s)));
            case "ab":
              return M(s, F(s));
            case "re": {
              let u = new v.RegExp(B(s.s), B(s.f));
              return ((u.lastIndex = _(s.l)), p(s, u));
            }
            case "d":
              return p(s, new v.Date(_(s.v)));
            case "wm":
              return p(s, new v.WeakMap());
            case "ws":
              return p(s, new v.WeakSet());
            case "m": {
              let u = M(s, new v.Map());
              for (let m of J(s.v)) {
                let [E, Y] = J(m);
                u.set(_(E), _(Y));
              }
              return u;
            }
            case "s": {
              let u = M(s, new v.Set());
              for (let m of J(s.v)) u.add(_(m));
              return u;
            }
            case "e":
              return S(s);
            default:
              return z("not a tag");
          }
        };
      return _(w);
    };
  return {
    isPlain: Ne,
    isPlainKind: Le,
    namesOf: W,
    readsQuietly: L,
    treeOf: je,
    readTree: Ie,
    tooLong: T,
    encode: (w, P, O) => {
      let p = [];
      return {
        text: typeof w === "string" || Ne(w, P) ? Ee(ie(w, p)) : `~${Ee(ie(je(w, P, O), p))}`,
        long: p,
      };
    },
    decode: (w, P) => {
      let O = w[0] === "~",
        p = Ot(O ? w.slice(1) : w),
        M = P.length > 0 || w.includes(me) ? Xt(p, P) : p;
      return O ? Ie(M) : M;
    },
  };
}
var he = 134217728,
  tt = 2000,
  qt = 3 * tt + 8,
  Te = 1e6,
  Qt = [
    ["promise", K.isPromise],
    ["typed", K.isTypedArray],
    ["view", K.isDataView],
    ["buffer", K.isArrayBuffer],
    ["regexp", K.isRegExp],
    ["date", K.isDate],
    ["weakmap", K.isWeakMap],
    ["weakset", K.isWeakSet],
    ["map", K.isMap],
    ["set", K.isSet],
    ["error", K.isNativeError],
  ],
  nt = Io(() =>
    et({
      mostItems: jh,
      mostDepth: tt,
      mostDigits: Te,
      mostChars: 1 / 0,
      kindOf: (e) =>
        Object.getPrototypeOf(e) === Object.prototype ? void 0 : Qt.find(([, t]) => t(e))?.[0],
      hides: Pl,
      jsonTextOf: (e) => {
        let t = gPt(e);
        return t === void 0 ? void 0 : { text: t, printsAsJson: qko(e) };
      },
      shownStack: (e) => e,
      parseJsonText: () => {
        throw TypeError("only the host writes JSON text into a tree");
      },
    }),
  );
function rt({ leftoverMs: e, keepsBudget: t }) {
  return `{${e === void 0 ? "" : `"l":${e},`}${t ? '"k":true,' : ""}`;
}
function Re(e, t, n) {
  let r = [],
    o = y(ie(n, r));
  return { text: `${e}"${t}":${o}}`, long: r };
}
function ae(e, t = {}) {
  let n = rt(t) + (CGn(e) ? '"g":true,' : "");
  if (e !== null && typeof e === "object") {
    let o = gPt(e);
    if (o !== void 0) {
      let i = qko(e) ? `"p":${o.length},` : "";
      return { text: `${n}${i}"v":${o}}`, long: [] };
    }
  }
  let r = nt();
  return r.isPlain(e) ? Re(n, "v", e) : Re(n, "x", r.treeOf(e));
}
function Me(e, t) {
  let { name: n, message: r, toolName: o, error: i, detailJson: c } = e,
    T = io(
      { name: n, message: r, toolName: o, error: i, detailJson: c },
      (l) => typeof l === "string",
    );
  return Re(rt(t), "e", T);
}
function ot(e, t = []) {
  if (typeof e !== "string") throw TypeError("not text");
  if (
    !(
      t.length * me.length <= e.length &&
      Ze(e, t) <= (e === me ? Fmr : he) &&
      $_e(e[0] === "~" ? e.slice(1) : e, qt)
    )
  )
    throw TypeError("too long, or nested too deep");
  return nt().decode(e, t);
}
function st(e) {
  if (e.length > he || !$_e(e, 1)) throw TypeError("too long, or nested too deep");
  return te(e).filter((t) => typeof t === "string");
}
function it() {
  return new Map(Object.entries(_Vt()).map(([e, t]) => [e, { schema: t, fields: PGn(t) }]));
}
function at({ schema: e, fields: t }, n, r) {
  if (
    n.slice(t.length).some((i) => i != null) ||
    !Array.isArray(r) ||
    (r.length > 0 && !t.some(({ type: i }) => i === "any"))
  )
    return;
  let o = {};
  try {
    t.forEach(({ name: i, type: c }, T) => {
      let l = n[T] ?? void 0;
      o[i] = c === "any" ? ot(l, r) : l;
    });
  } catch {
    return;
  }
  return e.input.safeParse(o).data;
}
var Zt = 1500;
function q() {
  return rke() + Zt;
}
var en = 1000,
  tn = 60,
  _e = "REPL: the host takes no such call, or an argument is too long.";
class xe extends Cle {}
class ve {
  #r;
  #o = it();
  #t = new Map();
  #n = new FinalizationRegistry((e) => this.#u(e));
  #s = new WeakMap();
  #e = new WeakMap();
  #a = new WeakMap();
  #i = new WeakMap();
  constructor(e) {
    this.#r = e;
  }
  answer(e, t) {
    let n = this.#o.get(e.name),
      r = n?.schema.mode,
      o = () => {
        let i =
          n !== void 0 && (r === "async") === (e.id !== void 0) ? at(n, e.args, e.long) : void 0;
        if (i === void 0) throw (t.script.console.warn(_e), new xe(_e));
        return t.within(() => _Pt[e.name](t.script, i));
      };
    if (e.id !== void 0) {
      if (!this.#t.has(e.id)) this.#t.set(e.id, t.tag), this.#c(e.id, t, o);
      return;
    }
    try {
      let i = o();
      if (r === "sync") {
        let { text: c, long: T } = ae(i);
        e.reply(c, T);
      }
    } catch (i) {
      e.refuse(d(i));
    }
  }
  turnStarted(e) {
    this.#s.set(e, e.isOver), this.#e.set(e, (this.#e.get(e) ?? 0) + 1);
  }
  takeBudget(e) {
    let t = this.#e.get(e) ?? 0;
    return (this.#e.set(e, Math.max(0, t - 1)), t > 0);
  }
  waiting() {
    return new Set(this.#t.values());
  }
  forgetAllOf(e) {
    for (let [t, n] of this.#t) if (n === e) this.#u(t);
  }
  #u(e) {
    if (this.#t.delete(e)) this.#r.forget(e);
  }
  #c(e, t, n) {
    if (t.ending !== void 0) {
      t.ending.then(() => this.#c(e, t, n));
      return;
    }
    if (t.script.cancelled || this.#l(t.script)) {
      this.#u(e);
      return;
    }
    let r = ei(),
      o = new Promise((c) => c(n()));
    this.#n.register(o, e, o);
    let i = o.finally(() => this.#n.unregister(o));
    Promise.allSettled([i, r]).then(([c]) => this.#d(e, t, c));
  }
  #l(e) {
    if (!e.isOver && !e.outside) return !1;
    let t = (this.#a.get(e) ?? 0) + 1;
    return (this.#a.set(e, t), t > en);
  }
  #d(e, { tag: t, script: n }, r) {
    let o = !this.takeBudget(n);
    if (o && n.isOver) {
      let l = (this.#i.get(n) ?? 0) + 1;
      if ((this.#i.set(n, l), l > tn)) {
        this.#u(e);
        return;
      }
    }
    let i = n.holdPending(),
      c = this.#s.get(n) ?? n.isOver;
    this.#s.delete(n);
    let T = { leftoverMs: c ? d2o() : void 0, keepsBudget: o };
    this.#r.post({
      tag: t,
      send: (l) => {
        if (n.cancelled) this.#u(e);
        if (!this.#t.delete(e)) return;
        n.shared.turns.resume(n);
        let { text: L, long: W } = nn(r, T);
        return l.reply(e, L, q(), W);
      },
      reported: i,
    });
  }
}
function nn(e, t) {
  try {
    if (e.status === "fulfilled") return ae(e.value, t);
    if (e.reason instanceof xe) return Me({ name: "TypeError", message: _e }, t);
    let n = edl(e.reason);
    return "thrown" in n ? Me(n.thrown, t) : ae(n.value, t);
  } catch (n) {
    return ae({ error: d(n) }, t);
  }
}
var ut = `${oOt}()`,
  rn = { step: d1e, raw: _mt, at: nOt, enter: oOt },
  Pe = "'use strict';",
  on =
    "Array, Error, JSON, Map, Math, Number, Object, Promise, Proxy, Reflect, RegExp, String, Symbol, SyntaxError, WeakMap, globalThis";
function ue(e) {
  return `(${e.slice(e.indexOf(Pe) + Pe.length)})`;
}
function ct(e, t) {
  let n = {
      ...t,
      ops: Object.entries(_Vt()).map(([i, c]) => ({ name: i, mode: c.mode, fields: PGn(c) })),
      hasClock: e.hasClock,
      hostFrames: e.hostFrames ?? [],
      mostDepth: e.mostDepth,
      mostItems: jh,
      mostTextChars: Fmr,
      mostJsonChars: he,
      mostDigits: Te,
      stride: e.hasClock
        ? { first: 1, most: NTo, slowMs: H_r }
        : { first: 4096, most: 16384, slowMs: 50 },
      shellTextKey: Yko,
      rewrites: FTo,
      sourceMark: bqt,
      mcpErrorName: vZe,
      unawaitedMessage: Vko,
      leftoverMessage: Gmr,
    },
    r = Ose(() => import.meta.require("/$bunfs/root/chunk-5gb3k7n2.js")),
    o = Object.entries(rn).map((i) => i.join(": "));
  return `${Pe}
const { ${o.join(", ")} } =
${ue(r)}(${e.link}, ${y(n)}, {
  harden: shownStack => { ${mli}(new WeakMap(), new WeakMap()); ${aBa("shownStack(s)")} },
  intake: () => ({ sanitize: ${Nmr()} }),
  guardLists: ${Pmr},
  preludes: ({ ${on} }) => ({
    shell: ${ue(Omr())},
    file: ${ue(Dmr)},
    team: ${ue(Lmr)},
    running: ${ue($mr)},
  }),
}).entries;
JSON.stringify(Object.getOwnPropertyNames(globalThis))`;
}
var sn = 1e4;
class Ae {
  #r;
  #o;
  #t;
  #n = [];
  #s = [];
  #e = [];
  #a;
  constructor(e, t) {
    (this.#o = e), (this.#t = t);
  }
  get lost() {
    return this.#r;
  }
  get turnOf() {
    return this.#a?.tag;
  }
  lose(e) {
    (this.#r = e), this.#o.close();
  }
  post(e) {
    this.#n.push(e), this.#i();
  }
  forget(e) {
    this.#e.push(e), this.#i();
  }
  cancel(e) {
    if (this.#a?.tag === e && !this.#o.inProcess) this.#o.cancel();
  }
  afterTurn(e) {
    this.#s.push(e);
  }
  #i() {
    while (this.#a === void 0) {
      let e = this.#n.shift() ?? this.#u();
      if (e === void 0) return;
      this.#a = e;
      let t = performance.now(),
        n = this.#c(e);
      if (n instanceof Promise) {
        this.#l(n).then((r) => {
          this.#d(e, r, t), this.#i();
        });
        return;
      }
      this.#d(e, n, t);
    }
  }
  #u() {
    if (this.#e.length === 0) return;
    let e = this.#e;
    return ((this.#e = []), { tag: Tle, send: (t) => t.forget(e) });
  }
  #c(e) {
    if (this.lost !== void 0) return;
    try {
      return e.send(this.#o);
    } catch (t) {
      return { ok: !1, cause: "lost", error: d(t) };
    }
  }
  async #l(e) {
    let t = Promise.withResolvers(),
      n = setTimeout(t.reject, rke() + sn, Error("the engine did not answer"));
    try {
      return await Promise.race([e, t.promise]);
    } catch (r) {
      return { ok: !1, cause: "lost", error: d(r) };
    } finally {
      clearTimeout(n);
    }
  }
  #d(e, t, n) {
    if (t?.ok === !1) {
      if (t.cause === "lost") this.lose(t.error);
      this.#t(t, e.tag, Math.round(performance.now() - n));
    }
    e.reported?.(t), this.#s.splice(0).forEach((r) => r()), (this.#a = void 0);
  }
}
import { AsyncResource as lt } from "async_hooks";
class Q {
  text;
  stack;
  constructor(e, t) {
    this.text = e;
    this.stack = t;
  }
}
function Z(e) {
  let t = new A(e, "a REPL engine ended a script");
  return ((t.stack = ""), t);
}
class Ce {
  tag;
  script;
  pauseSource;
  ending;
  #r;
  #o = Promise.withResolvers();
  #t = new lt("repl-script");
  #n;
  #s = "";
  #e;
  #a = !1;
  constructor(e, t, n) {
    (this.#r = e), (this.script = t), (this.tag = n), this.#o.promise.catch(() => {});
    let { outstanding: r, turns: o } = t.shared;
    this.pauseSource = {
      self: t,
      outstanding: r,
      ownTimers: () => t.timers.size,
      subscribeTurns: (i) => o.started.subscribe(i),
    };
  }
  get binding() {
    return this.script;
  }
  within(e) {
    return this.#t.runInAsyncScope(e);
  }
  prepare(e, t) {
    return ((this.#n = Bmr(this.script, e, t, (n) => this.#r.isGlobalName(n))), this.#n.code);
  }
  compile() {
    this.#s = this.#r.compile(tdl(this.#n?.code ?? ""), this.#c());
  }
  start() {
    if (this.#n !== void 0) this.#n.started = !0;
    this.#t = new lt("repl-script");
    let e = { start: { budget: this.script.stepBudget, bound: rke() } };
    return (
      this.#r.messages.post({
        tag: this.tag,
        send: () =>
          this.script.cancelled
            ? void 0
            : this.#r.send(this.#s, {
                timeoutMs: q(),
                tag: this.tag,
                input: y(e),
                source: this.#c(),
              }),
        reported: (t) => {
          if (t === void 0)
            this.fail(
              Z(`REPL: ${this.#r.messages.lost ?? "the script was stopped before it started"}`),
            );
          else if (!t.ok && t.cause === "parse") this.fail(Z(t.error));
          else if (!t.ok && t.cause === "thrown") this.fail(new Q(t.error, ""));
        },
      }),
      {
        spentMs:
          this.#e !== void 0 && this.ending === void 0
            ? (this.script.firstCallAt ?? performance.now()) - this.#e
            : 0,
      }
    );
  }
  settled() {
    return this.#o.promise;
  }
  end(e) {
    this.script.end(e), this.#n?.end();
  }
  namesNotSet() {
    return this.#n?.namesNotSet() ?? [];
  }
  isUnsetRead(e) {
    return this.#n?.isUnsetRead(e) ?? !1;
  }
  stops() {
    let { clockStops: e, budgetStops: t, memoryStops: n } = this.script;
    return { clock: e, budget: t, memory: n };
  }
  get hasWaited() {
    return this.#e !== void 0;
  }
  firstWait() {
    this.#e ??= performance.now();
  }
  returned(e) {
    this.#i(() => {
      if (this.#n !== void 0) this.#n.returned = !0;
      this.#o.resolve({ v: e });
    });
  }
  threw(e, t, n) {
    this.#i(() => this.fail(n ? e : new Q(e, t)));
  }
  fire(e) {
    this.#r.fire(e, this);
  }
  fail(e) {
    this.#o.reject(e);
  }
  stopped(e) {
    return ((this.#a = !0), this.#u(() => this.fail(e)));
  }
  #i(e) {
    if (this.#a) return;
    this.#r.messages.afterTurn(this.#u(e));
  }
  #u(e) {
    let t = Promise.withResolvers();
    return (
      (this.ending = t.promise),
      () => {
        e(),
          ei().then(() => {
            if (this.ending === t.promise) this.ending = void 0;
            t.resolve();
          });
      }
    );
  }
  #c() {
    return { name: kQt, lineOffset: evo(this.#n?.code ?? "") };
  }
}
var an = 256;
function XWd(e, t = P_s) {
  if (Xzo(rFt()))
    throw Error(
      "The REPL tool cannot run scripts in this session: the JavaScript engine under Claude Code failed Code Mode's engine check.",
    );
  return new xmr(e, t);
}
class xmr extends Zko {
  messages;
  #r;
  #o;
  #t;
  #n;
  #s;
  #e = new Map();
  #a = new Set();
  #i = new Set();
  #u = new Set();
  #c = new Set();
  #l = Tle;
  #d;
  #g = [];
  #f;
  constructor(e, t) {
    super();
    this.#r = t;
    for (let { name: r } of Jko(e)) this.toolNames.add(r);
    (this.#n = this.#h()),
      (this.#s = this.#h()),
      this.#s.script.end("cancelled"),
      (this.#o = t.open({
        ops: Object.entries(_Vt()).map(([r, { mode: o, atOnce: i, followsCalls: c }]) => ({
          name: r,
          mode: o,
          atOnce: i,
          followsCalls: c,
        })),
        called: (r) => this.#t.answer(r, this.#p(r)),
        released: (r) => this.#w(r),
      })),
      (this.messages = new Ae(this.#o, (r, o, i) => this.#E(r, o, i))),
      (this.#t = new ve(this.messages)),
      (this.turns.onStart = (r, o) => {
        if (o === "start") this.#t.turnStarted(r);
      });
    let n = ct(t, {
      shellKind: Qko(),
      consoleIsRing: h_(),
      hasTeam: !zs(),
      memory: this.#o.inProcess ? { readMs: a2o, message: Umr() } : void 0,
    });
    this.messages.post({
      tag: Tle,
      send: (r) => r.run(n, { timeoutMs: rke(), tag: Tle }),
      reported: (r) => {
        this.#d = new Set(dt(r));
      },
    });
  }
  get runs() {
    return this;
  }
  get isLost() {
    return this.messages.lost !== void 0;
  }
  clearAllTimers() {
    this.timers.clearAll();
  }
  scriptGlobalNames() {
    return (this.#y(), this.#g.filter((e) => !this.unset.names.has(e)));
  }
  isGlobalName(e) {
    return (this.#d?.has(e) ?? Object.hasOwn(globalThis, e)) || this.toolNames.has(e);
  }
  enter(e) {
    let t = yPt.enter(this, e),
      n = new Ce(this, t, ++this.#l);
    if ((this.#b(), this.#f !== void 0)) throw new mpn(this.#f);
    return (
      (t.run = n),
      t.whenEnded(() => this.#S(n)),
      this.#e.set(n.tag, n),
      this.#i.add(n.tag),
      t.begin(),
      this.#t.takeBudget(t),
      t.endOnAbort(e.stopSignal),
      n
    );
  }
  thrownText(e) {
    return EL(e) ? e.message : xmn(e instanceof Q ? e.text : String(e));
  }
  thrownWhere(e, t) {
    return e instanceof Q ? jmr(e.stack, t) : "";
  }
  compile(e, t) {
    let n = this.#r.script?.(e) ?? e;
    return (this.#o.check?.(n, t), n);
  }
  send(e, t) {
    return (this.#i.delete(t.tag), this.#o.run(e, t));
  }
  fire(e, { tag: t, script: n }) {
    if ((this.#t.takeBudget(n), this.#c.has(e))) return;
    this.#c.add(e),
      this.#i.delete(t),
      this.#m(t, () => (this.#c.delete(e), n.ended ? void 0 : { fire: e }));
  }
  #p({ name: e, tag: t }) {
    let n = this.#e.get(t) ?? (t === Tle ? this.#n : this.#s);
    return e === "stopped" && (n.script.ended || n.script.outside)
      ? (this.#e.get(this.messages.turnOf ?? Tle) ?? n)
      : n;
  }
  #h() {
    let e = yPt.outside(this),
      t = { tag: Tle, script: e, ending: void 0, within: (n) => n() };
    return (
      (e.run = { firstWait() {}, returned() {}, threw() {}, fire: (n) => this.fire(n, t) }), t
    );
  }
  #m(e, t, n) {
    this.messages.post({
      tag: e,
      send: (r) => {
        let o = t();
        return o && r.run(ut, { timeoutMs: q(), tag: e, input: y(o) });
      },
      reported: n,
    });
  }
  #b() {
    let { toolNames: e, timers: t } = this,
      n = [...e.difference(this.#u)];
    n.forEach((r) => this.#u.add(r)),
      this.#m(
        Tle,
        () => ({ install: { tools: n, armed: [...t.armed.keys(), ...this.#c] } }),
        (r) => {
          if (r === void 0 || (r.ok && r.value === "")) return;
          this.#f = r.ok ? String(r.value).slice(0, 200) : "(script globals)";
          let { message: o } = new mpn(this.#f);
          this.messages.lose(o), this.#E({ ok: !1, cause: "lost", error: o }, Tle, 0);
        },
      );
  }
  #y(e) {
    this.#m(
      Tle,
      () => ({ names: !0 }),
      (t) => {
        (this.#g = dt(t) ?? this.#g), e?.();
      },
    );
  }
  #S({ tag: e, script: t }) {
    if (t.cancelled) this.messages.cancel(e), this.#t.forgetAllOf(e);
    if (!this.#o.inProcess) this.#y();
    if ((this.#a.add(e), this.#i.has(e))) this.#w(e);
    if (this.#a.size > an) {
      let n = this.#t.waiting(),
        r = this.#a.values().find((o) => !n.has(o) && this.#e.get(o)?.script.pendingCalls === 0);
      if (r !== void 0) this.#w(r);
    }
  }
  #w(e) {
    if (this.#a.delete(e)) this.#i.delete(e), this.#e.delete(e), this.#t.forgetAllOf(e);
    else if (this.#e.has(e)) this.#i.add(e);
  }
  #E(e, t, n) {
    if (e.cause === "lost")
      for (let r of this.#e.values())
        r.fail(
          Z(
            `REPL: the script was stopped (${e.error}), and the REPL lost its variables and functions.`,
          ),
        );
    else if (e.cause === "timeout") this.#O(this.#e.get(e.tag ?? t), n);
  }
  #O(e, t) {
    let n = rke(),
      r = e?.hasWaited === !1,
      o = [...this.#e.values()]
        .filter((i) => i === e || (!r && i.hasWaited && !i.script.ended))
        .map((i) =>
          i.stopped(
            i === e
              ? Z(
                  `REPL: ${r ? `the script's synchronous run took ${n} ms, its wall clock,` : `a turn ran ${t} ms, past its wall clock of ${n} ms,`} and was stopped. The step budget counts loops and calls, not the time one built-in call takes, such as a regular expression match over a long input; give such a call less to do.`,
                )
              : Ale(
                  Z(
                    `REPL: this script was stopped, because code in this REPL ran past the wall clock of ${n} ms, which stops every running script. The slow code may be another script's or this one's. What this script defined is kept. Check what it did, then run the rest again.`,
                  ),
                  Gll,
                ),
          ),
        );
    this.#y(() => o.forEach((i) => i()));
  }
}
function dt(e) {
  if (!e?.ok || typeof e.value !== "string") return;
  try {
    return st(e.value);
  } catch {
    return;
  }
}
export { Tle, P_s, XWd, xmr };
