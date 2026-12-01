// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
var q = typeof Bun > "u" ? 0 : 0.035;
function H({ round: n, slotLimit: t, matched: e }, r) {
  let i = Math.min(n - 1, t) - r + 1,
    o = Math.max(0, Math.min(i, (n >> 1) - r));
  return (o > 0 ? 80 : 0) + o * (115 + q * i) + (i - o) * 30 + e * 3;
}
function z(n, t) {
  let e = (n * (n + 1)) / 2,
    r = (e * (2 * n + 1)) / 3;
  return n * 80 + (e / 2) * 145 + (r / 2) * q + 2 * n * t * 3;
}
var sn = 1e4,
  on = 30000,
  F = 134217728;
function v(n, t, e, r) {
  let { maxEditLength: i, timeout: o, maxSearchSteps: s = 1 / 0 } = e,
    a = r?.steps,
    u = Date.now(),
    c = u + (o ?? 1 / 0),
    g = Y(e),
    h = n,
    l = t,
    d = G(),
    m = [G()],
    b = { bits: new Int32Array(4), used: 0, rows: [] };
  for (let p = 0; !j(d, b, h, l, a); p = d.firstSlot) {
    let f = Date.now();
    if (!(d.round <= (i ?? 1 / 0) && f <= c) || (g -= H(d, p)) < 0) return;
    let x = Math.min(d.round, d.slotLimit) - d.firstSlot + 1,
      y = d.steps + x,
      N = sn + 8 * (n.length + t.length) + (r?.size ?? 0);
    if (h === n && (y > Math.min(s, N) || (f - u - 1) * on > N)) {
      while (a?.next().done === !1);
      let B = n.length < t.length ? n : t,
        W = new Map();
      for (let M = 0; M < B.length; M++) W.set(B[M], M);
      (h = J(n, W)), (l = J(t, W));
      let _ = e.skipsSearchOfUnshared && un(h, l);
      if (_) {
        let M = _[0].length + _[1].length,
          k = n.length - M,
          O = t.length - M;
        return k * O > s || k + O > (i ?? 1 / 0) ? void 0 : _;
      }
      let D = y <= s && cn(h, l);
      if (D && d.round < D.edits && D.edits <= (i ?? 1 / 0) && Z(D.edits) <= s) {
        let M = g;
        for (let k = d.round; k < D.edits && M >= 0 && M < 1 / 0; k++) {
          let O = k === d.round ? D.pairs : 0;
          M -= H({ round: k + 1, slotLimit: 1 / 0, matched: O }, 0);
        }
        if (M >= 0 && Date.now() <= c) return D.matches;
      }
    }
    if (y > s) return;
    if (b.used + x > F) m.push({ ...d, reach: d.reach.slice() }), (b.used = 0);
  }
  let S = new Uint8Array(d.round + 1),
    w = (d.round + n.length - t.length) / 2;
  for (let p = d.round; p > 0; ) {
    let f = m.pop(),
      x = Math.max(1, f.round);
    if (p < d.round) {
      b.used = 0;
      while (f.round <= p) if ((j(f, b, h, l), Date.now() > c)) return;
    }
    for (; p >= x; p--) {
      let y = (b.rows[p] ?? NaN) + w;
      (S[p] = ((b.bits[y >> 5] ?? 0) >> y) & 1), (w -= 1 - (S[p] ?? NaN));
    }
  }
  let A = [],
    E = 0,
    I = 0;
  for (let p = 0; p <= d.round; p++) {
    if (p > 0) (I += S[p] ?? NaN), (E += 1 - (S[p] ?? NaN));
    let f = P(h, l, E, I);
    if (((E += f), (I += f), f > 0 || p === d.round)) A.push({ oldEnd: E, newEnd: I, length: f });
  }
  return A;
}
function Q(n, t, e) {
  return (
    n <= (e.maxEditLength ?? 1 / 0) &&
    0 <= (e.timeout ?? 1 / 0) &&
    Z(n) <= (e.maxSearchSteps ?? 1 / 0) &&
    z(n, t) <= Y(e)
  );
}
function Y({ timeout: n, maxSearchSteps: t }) {
  return t === void 0 ? ((n ?? 1 / 0) + 1) * 1e6 : 1 / 0;
}
function Z(n) {
  return (n * (n + 3)) / 2;
}
function G() {
  return {
    round: 0,
    firstSlot: 0,
    slotLimit: 1 / 0,
    steps: -1,
    matched: 0,
    reach: new Int32Array(8),
  };
}
function j(n, t, e, r, i) {
  let { round: o, firstSlot: s, reach: a } = n,
    u = Math.min(o, n.slotLimit),
    c = t.used >> 5,
    g = c + ((u - s) >> 5) + 1;
  if (g > t.bits.length) t.bits = X(t.bits, g < F >> 8 ? 2 * g : g + (F >> 5));
  let { bits: h } = t;
  h.fill(0, c, g);
  let l = t.used - s;
  (t.rows[o] = l), (t.used = g << 5), (n.matched = 0);
  let d = s > 0 ? a[s - 1] : -1;
  for (let m = s; m <= u; m++) {
    if (e instanceof Int32Array && r instanceof Int32Array)
      (m = an(n, h, l, e, r, m, u, d)), (d = a.at(-1));
    let b = a[m],
      S = d + 1;
    if (d < b) (S = b), (h[(l + m) >> 5] |= 1 << (l + m));
    (d = b), (n.matched -= S);
    let w = o - 2 * m,
      A,
      E;
    do (S += P(e, r, S, S + w)), (A = S === e.length), (E = S + w === r.length);
    while (A !== E && i?.next().done === !1);
    if (A && E) return !0;
    if (((n.matched += S), (a[m] = S), E)) n.firstSlot = m + 1;
    else if (A) {
      n.slotLimit = m;
      break;
    }
  }
  if (u + 3 > a.length) n.reach = X(a, 2 * a.length);
  return ((n.reach[u + 1] = -1), (n.steps += Math.min(u, n.slotLimit) - s + 1), n.round++, !1);
}
function an(n, t, e, r, i, o, s, a) {
  let { reach: u, round: c } = n,
    g = 0,
    h = a,
    l = o,
    d = r.length,
    m = i.length,
    b = !1;
  while (l < s && !b) {
    let S = (e + l) >> 5,
      w = Math.min(s, ((S + 1) << 5) - e) | 0,
      A = 0;
    for (let E = (c - 2 * l) | 0; l < w; l++, E = (E - 2) | 0) {
      let I = u[l],
        p = (I - h - 1) >> 31,
        f = (I + ((h + 1 - I) & p)) | 0;
      if (f >= d || ((f + E) | 0) >= m) {
        b = !0;
        break;
      }
      if (r[f] === i[(f + E) | 0]) {
        let x = f,
          y = Math.min(d, m - E) | 0;
        do f = (f + 1) | 0;
        while (f < y && r[f] === i[(f + E) | 0]);
        if (f === y) {
          b = !0;
          break;
        }
        g += f - x;
      }
      (A |= (p + 1) << (e + l)), (u[l] = f), (h = I);
    }
    t[S] = (t[S] ?? 0) | A;
  }
  return ((n.matched += g), (u[u.length - 1] = h), l);
}
function P(n, t, e, r) {
  let i = Math.min(n.length - e, t.length - r),
    o = 0;
  while (o < i && n[e + o] === t[r + o]) o++;
  return o;
}
function X(n, t) {
  let e = new Int32Array(t);
  return (e.set(n), e);
}
function J(n, t) {
  let e = new Int32Array(n.length);
  for (let r = 0; r < n.length; r++) e[r] = t.get(n[r]) ?? -1;
  return e;
}
function un(n, t) {
  let e = Math.min(n.length, t.length),
    r = P(n, t, 0, 0),
    i = 0;
  while (r + i < e && n[n.length - i - 1] === t[t.length - i - 1]) i++;
  let o = new Uint8Array(e);
  for (let s of n.subarray(r, n.length - i)) o[s] = 1;
  if (t.subarray(r).some((s) => o[s])) return;
  for (let s of n.subarray(n.length - i)) o[s] = 1;
  return t.subarray(r, t.length - i).some((s) => o[s])
    ? void 0
    : [
        { oldEnd: r, newEnd: r, length: r },
        { oldEnd: n.length, newEnd: t.length, length: i },
      ];
}
function cn(n, t) {
  let e = new Int32Array(Math.min(n.length, t.length) + 1),
    r = new Int32Array(e.length);
  for (let c of n) e[c + 1] = (e[c + 1] ?? NaN) + 1;
  for (let c of t) r[c + 1] = (r[c + 1] ?? NaN) + 1;
  let i = [],
    o = 0,
    s = 0,
    a = 0,
    u = 0;
  for (;;) {
    while (a < n.length && !r[(n[a] ?? NaN) + 1]) a++;
    while (u < t.length && !e[(t[u] ?? NaN) + 1]) u++;
    let c = P(n, t, a, u);
    for (let h = a + c; a < h; a++) s += r[(n[a] ?? NaN) + 1] ?? NaN;
    (u += c), (o += c);
    let g = a === n.length && u === t.length;
    if (c === 0 && !g) return;
    if ((i.push({ oldEnd: a, newEnd: u, length: c }), g))
      return { matches: i, edits: n.length + t.length - 2 * o, pairs: s };
  }
}
var T = 65536;
function C(n, t, e, r) {
  let i = typeof Bun > "u" ? void 0 : Bun.diff;
  if (!i) return;
  let o = t.length < e.length ? t : e,
    s = i[n](o, o)?.[0]?.count ?? 0;
  if (s > T) return;
  let a = 0;
  for (let u = T; u >= 1; u /= 2) {
    let c = a + u;
    if (s + c <= T && Q(c, s, r)) a = c;
  }
  return { diff: i, maxEditLength: a };
}
var dn = "\\ No newline at end of file",
  en = 128;
function L1l(n, t) {
  return V(n, t, v(n, t, {}), (e) => e);
}
function H1l(n, t) {
  let e = C("words", n, t, {}),
    r = e?.diff.words(n, t, { maxEditLength: e.maxEditLength });
  if (r) return r;
  let i = nn(n),
    o = nn(t);
  return V(i, o, v(i, o, {}), (s) => s.join(""));
}
function wNr(n, t, e = {}) {
  let r = C("lines", n, t, e),
    i = r?.diff.lines(n, t, { maxEditLength: r.maxEditLength });
  if (r && (i || r.maxEditLength === e.maxEditLength)) return i;
  let o = rn(n, t, 1, e);
  if (!o) return;
  let [{ oldLines: s, newLines: a, head: u, headLines: c, tail: g }, h] = o,
    l = V(s, a, h, (d) =>
      d.at(-1).endsWith(`
`)
        ? d
            .join(`
`)
            .slice(0, -1)
        : d.join(`
`) +
          `
`,
    );
  if (u) (L(l, 0).count += c), (L(l, 0).value = u + L(l, 0).value);
  if (g)
    (l.at(-1).count +=
      It(
        g.slice(0, -1),
        `
`,
      ) + 1),
      (l.at(-1).value += g);
  return l;
}
function ihe(n, t, e, r, i, o, s) {
  let { context: a } = s,
    u = C("lines", e, r, s),
    c = u?.diff.hunks(e, r, { maxEditLength: u.maxEditLength, context: a });
  if (u && (c || u.maxEditLength === s.maxEditLength))
    return c && { oldFileName: n, newFileName: t, oldHeader: i, newHeader: o, hunks: c };
  let g = rn(e, r, a, s);
  if (!g) return;
  let [{ oldLines: h, newLines: l, headLines: d }, m] = g,
    b = d + 1,
    S = [],
    w,
    A = 0,
    E = 0;
  for (let I of m) {
    let p = I.oldEnd - I.length,
      f = I.newEnd - I.length;
    if (p > A || f > E) {
      if (!w) {
        let N = Math.min(a, A);
        (w = { oldStart: b + A - N, oldLines: N, newStart: b + E - N, newLines: N, lines: [] }),
          S.push(w),
          R(w, " ", l, E - N, E);
      }
      R(w, "-", h, A, p), R(w, "+", l, E, f);
      let x = I.length <= 2 * a && I !== m.at(-1),
        y = x ? I.length : Math.min(a, I.length);
      if ((R(w, " ", l, f, f + y), (w.oldLines += p - A + y), (w.newLines += f - E + y), !x))
        w = void 0;
    }
    (A = I.oldEnd), (E = I.newEnd);
  }
  return { oldFileName: n, newFileName: t, oldHeader: i, newHeader: o, hunks: S };
}
function V(n, t, e, r) {
  let i = [],
    o = 0,
    s = 0;
  for (let { oldEnd: a, newEnd: u, length: c } of e) {
    let g = a - c,
      h = u - c;
    if (g > o) i.push({ count: g - o, added: !1, removed: !0, value: r(n.slice(o, g)) });
    if (h > s) i.push({ count: h - s, added: !0, removed: !1, value: r(t.slice(s, h)) });
    if (c > 0) i.push({ count: c, added: !1, removed: !1, value: r(t.slice(h, u)) });
    (o = a), (s = u);
  }
  return i;
}
function rn(n, t, e, r) {
  let i = Math.min(n.length, t.length),
    o = K(n, t, i, 1),
    s = K(n, t, i - o, -1),
    a = o;
  for (let b = 0; b <= e && a > 0; b++)
    a =
      a > 1
        ? n.lastIndexOf(
            `
`,
            a - 2,
          ) + 1
        : 0;
  let u = n.slice(n.length - s),
    c = u.slice(
      u.indexOf(`
`) + 1 || s,
    ),
    g = n.slice(0, a),
    h = {
      oldLines: U(n.slice(a, n.length - c.length)),
      newLines: U(t.slice(a, t.length - c.length)),
      head: g,
      headLines: It(
        g,
        `
`,
      ),
      tail: c,
    },
    l = hn(h),
    d = v(h.oldLines, h.newLines, r, { steps: l, size: c.length });
  if (!d) return;
  let m = d.at(-1);
  while (m.length < e && !l.next().done)
    (m.length += h.oldLines.length - m.oldEnd),
      (m.oldEnd = h.oldLines.length),
      (m.newEnd = h.newLines.length);
  return [h, d];
}
function* hn(n) {
  for (let t = en; n.tail; t *= 2) {
    let e =
      n.tail.indexOf(
        `
`,
        t,
      ) + 1 || n.tail.length;
    for (let r of U(n.tail.slice(0, e))) n.oldLines.push(r), n.newLines.push(r);
    (n.tail = n.tail.slice(e)), yield;
  }
}
function K(n, t, e, r) {
  let i = 0;
  for (let o = 1073741824; o >= en; o /= 2) {
    let s = i + o;
    if (
      s <= e &&
      (r === 1
        ? n.slice(i, s) === t.slice(i, s)
        : n.slice(-s, n.length - i) === t.slice(-s, t.length - i))
    )
      i = s;
  }
  return i;
}
function U(n) {
  let t = n.split(`
`),
    e = t.pop();
  if (e)
    t.push(
      e +
        `
`,
    );
  return t;
}
function nn(n) {
  let t = [];
  for (let e = 0, r = 0; e < n.length; e = r) {
    let i = tn(n, r++);
    if (i) while (r < n.length && tn(n, r) === i) r++;
    else if (
      n.startsWith(
        `\r
`,
        e,
      ) ||
      n.codePointAt(e) > 65535
    )
      r++;
    t.push(n.slice(e, r));
  }
  return t;
}
function tn(n, t) {
  let e = n.charCodeAt(t),
    r = e | 32;
  if (
    e < 192
      ? (r >= 97 && r <= 122) || (e >= 48 && e <= 57) || e === 95 || e === 173
      : e < 768
        ? r !== 247 && e !== 711 && (e < 728 || e > 733)
        : e >> 8 === 30
  )
    return "word";
  return e !== 10 && e !== 13 && !L(n, t).trim() ? "space" : void 0;
}
function R(n, t, e, r, i) {
  if (r === i) return;
  let o = (
    t +
    e.slice(r, i).join(
      `
` + t,
    )
  ).split(`
`);
  for (let s of o) n.lines.push(s || dn);
}
export { L1l, H1l, wNr, ihe };
