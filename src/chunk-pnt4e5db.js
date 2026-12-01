// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
var B = 16,
  R = 8,
  K = 6,
  M = 4,
  N = 8,
  F = 3,
  G = 1,
  z = 64;
class O {
  #t = [];
  #e = [];
  #n = new Int32Array(0);
  #r = new Uint16Array(0);
  #s = new Uint16Array(0);
  #o = new Int32Array(0);
  #a = new Int32Array(z);
  #l = new Int32Array(z);
  #i = 0;
  reset(t) {
    let n = t.length;
    (this.#t = t),
      (this.#e = Array(n).fill("")),
      (this.#n = new Int32Array(n)),
      (this.#r = new Uint16Array(n)),
      (this.#s = new Uint16Array(n)),
      (this.#o = new Int32Array(n)),
      (this.#i = 0);
  }
  index(t, n) {
    for (let s = t; s < n; s++) {
      let o = this.#t[s],
        e = o.toLowerCase();
      this.#e[s] = e;
      let i = e.length;
      this.#r[s] = i;
      let c = 0,
        r = 0,
        a = 0;
      for (let d = 0; d < i; d++) {
        let m = e.charCodeAt(d);
        if (m >= 97 && m <= 122) (c |= 1 << (m - 97)), (a |= 1 << (m - 97));
        else if ((m === 47 || m === 92) && d < i - 1) (r = d + 1), (a = 0);
      }
      (this.#n[s] = c), (this.#s[s] = i === o.length ? r : 0), (this.#o[s] = a);
    }
  }
  publish(t) {
    this.#i = t;
  }
  search(t, n) {
    let s = t !== t.toLowerCase(),
      o = Math.min(t.length, z),
      e = [],
      i = 0;
    for (let l = 0; l < o; l++) {
      let u = t.charAt(l);
      e.push(u);
      let h = u.charCodeAt(0);
      if (h >= 97 && h <= 122) i |= 1 << (h - 97);
    }
    let c = o * (B + R) + N + 32,
      r = [],
      a = -1 / 0,
      d = this.#t,
      m = this.#e,
      j = this.#n,
      k = this.#r,
      H = this.#s,
      Y = this.#o,
      D = this.#i,
      v = this.#a,
      _ = this.#l;
    t: for (let l = 0; l < D; l++) {
      if ((j[l] & i) !== i) continue;
      let u = s ? d[l] : m[l],
        h = u.indexOf(e[0]);
      if (h === -1) continue;
      v[0] = h;
      let b = 0,
        w = 0,
        y = h;
      for (let f = 1; f < o; f++) {
        if (((h = u.indexOf(e[f], y + 1)), h === -1)) continue t;
        v[f] = h;
        let g = h - y - 1;
        if (g === 0) w += M;
        else b += F + g * G;
        y = h;
      }
      let A = H[l],
        S = b > 0 && v[0] < A && (Y[l] & i) === i ? V(u, e, A, _) : -1 / 0;
      if (r.length === n && c + Math.max(w - b, S) <= a) continue;
      let I = d[l],
        C = k[l],
        p = w - b + T(I, v, o),
        x = 0;
      if (S !== -1 / 0) {
        let f = S + T(I, _, o);
        if (f >= p) (p = f), (x = A);
      }
      if (((p += o * B + Math.max(0, 32 - (C >> 2))), r.length < n)) {
        if ((r.push({ pathIndex: l, fuzzScore: p, scanFrom: x }), r.length === n))
          r.sort((f, g) => f.fuzzScore - g.fuzzScore), (a = r[0].fuzzScore);
      } else if (p > a) {
        let f = 0,
          g = r.length;
        while (f < g) {
          let P = (f + g) >> 1;
          if (r[P].fuzzScore < p) f = P + 1;
          else g = P;
        }
        r.splice(f, 0, { pathIndex: l, fuzzScore: p, scanFrom: x }),
          r.shift(),
          (a = L(r, 0).fuzzScore);
      }
    }
    r.sort((l, u) => u.fuzzScore - l.fuzzScore);
    let E = r.length,
      U = [];
    for (let l = 0; l < E; l++) {
      let u = L(r, l).pathIndex,
        h = L(d, u),
        b = L(m, u),
        w = s ? h : b,
        y = [],
        A = L(r, l).scanFrom;
      for (let C = 0; C < o; C++) {
        let p = w.indexOf(L(e, C), A);
        y.push(p), (A = p + 1);
      }
      if (!s && b.length !== h.length) Z(h, y);
      let S = l / E,
        I = h.includes("test") ? Math.min(S * 1.05, 1) : S;
      U.push({ path: h, score: I, positions: y });
    }
    return U;
  }
}
function V(t, n, s, o) {
  let e = 0,
    i = s - 1;
  for (let c = 0; c < n.length; c++) {
    let r = t.indexOf(n[c], i + 1);
    if (r === -1) return -1 / 0;
    o[c] = r;
    let a = r - i - 1;
    if (c > 0) e += a === 0 ? M : -(F + a * G);
    i = r;
  }
  return e;
}
function T(t, n, s) {
  let o = 0;
  for (let e = 0; e < s; e++) o += X(t, n[e]);
  return o;
}
function X(t, n) {
  if (n === 0) return N;
  let s = t.charCodeAt(n - 1);
  if (W(s)) return R;
  if (J(s) && Q(t.charCodeAt(n))) return K;
  return 0;
}
function W(t) {
  return t === 47 || t === 92 || t === 45 || t === 95 || t === 46 || t === 32;
}
function J(t) {
  return t >= 97 && t <= 122;
}
function Q(t) {
  return t >= 65 && t <= 90;
}
function Z(t, n) {
  let s = 0,
    o = 0,
    e = 0;
  while (e < n.length && s < t.length) {
    let i = t.codePointAt(s),
      c = i > 65535 ? 2 : 1,
      r = String.fromCodePoint(i).toLowerCase().length;
    while (e < n.length && n[e] < o + r) (n[e] = s), e++;
    (s += c), (o += r);
  }
}
var q = 100,
  BKn = 4;
class Pkr {
  table = new O();
  paths = [];
  topLevelCache = null;
  buildGen = 0;
  loadFromFileList(t) {
    let n = new Set(),
      s = [];
    for (let o of t) if (o.length > 0 && !n.has(o)) n.add(o), s.push(o);
    this.buildIndex(s);
  }
  loadFromFileListAsync(t) {
    let n = () => {},
      s = new Promise((e) => {
        n = e;
      }),
      o = this.buildAsync(t, n);
    return { queryable: s, done: o };
  }
  async buildAsync(t, n) {
    let s = ++this.buildGen,
      o = new Set(),
      e = [],
      i = performance.now();
    for (let r = 0; r < t.length; r++) {
      let a = L(t, r);
      if (a.length > 0 && !o.has(a)) o.add(a), e.push(a);
      if ((r & 255) === 255 && performance.now() - i > BKn) {
        if ((await ei(), this.buildGen !== s)) return (n(), !1);
        i = performance.now();
      }
    }
    this.reset(e), (i = performance.now());
    let c = !0;
    for (let r = 0; r < e.length; r += 256) {
      let a = r + 256;
      if (
        (this.table.index(r, Math.min(a, e.length)), a <= e.length && performance.now() - i > BKn)
      ) {
        if ((this.table.publish(a), c)) n(), (c = !1);
        if ((await ei(), this.buildGen !== s)) return !1;
        i = performance.now();
      }
    }
    return (this.table.publish(e.length), n(), !0);
  }
  buildIndex(t) {
    this.buildGen++, this.reset(t), this.table.index(0, t.length), this.table.publish(t.length);
  }
  reset(t) {
    this.table.reset(t), (this.paths = t), (this.topLevelCache = null);
  }
  search(t, n) {
    if (n <= 0) return [];
    if (t.length === 0)
      return (
        (this.topLevelCache ??= tt(this.paths, q)),
        this.topLevelCache
          .slice(0, n)
          .map(({ path: s, score: o }) => ({ path: s, score: o, positions: [] }))
      );
    return this.table.search(t, n);
  }
}
function tt(t, n) {
  let s = new Set();
  for (let e of t) {
    let i = e.length;
    for (let r = 0; r < e.length; r++) {
      let a = e.charCodeAt(r);
      if (a === 47 || a === 92) {
        i = r;
        break;
      }
    }
    let c = e.slice(0, i);
    if (c.length > 0) {
      if ((s.add(c), s.size >= n)) break;
    }
  }
  let o = Array.from(s);
  return (
    o.sort((e, i) => {
      let c = e.length - i.length;
      if (c !== 0) return c;
      return e < i ? -1 : e > i ? 1 : 0;
    }),
    o.map((e) => ({ path: e, score: 0, positions: [] }))
  );
}
export { BKn, Pkr };
