// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ac, Ns, ne, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { iqe, omo, Tis, OCt } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { H6 } from "/$bunfs/root/chunk-x83fnzv5.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { Uas } from "/$bunfs/root/chunk-e00a632f.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
function Oe(e) {
  let t = new Int32Array(e.length);
  for (let n = 0; n < e.length; n++) t[n] = n;
  return { text: e, origin: t };
}
function De(e, t, n) {
  let s = [];
  for (let r of e.text.matchAll(t)) {
    let { keep: i, insert: o, keepEnd: c = 0 } = n(r),
      l = r.index ?? 0,
      a = r[0].length,
      u = Math.min(Math.max(i | 0, 0), a),
      g = Math.min(Math.max(c | 0, 0), a - u);
    s.push([l + u, l + a - g, o]);
  }
  return G(e, s);
}
function G(e, t) {
  if (t.length === 0) return e;
  let { text: n, origin: s } = e,
    r = n.length;
  for (let [a, u, g] of t) r += g.length - (u - a);
  let i = new Int32Array(r),
    o = [],
    c = 0,
    l = 0;
  for (let [a, u, g] of t)
    o.push(n.slice(c, a)),
      i.set(s.subarray(c, a), l),
      (l += a - c),
      o.push(g),
      i.fill(-1, l, l + g.length),
      (l += g.length),
      (c = u);
  return (o.push(n.slice(c)), i.set(s.subarray(c), l), { text: o.join(""), origin: i });
}
function ce(e, t, n) {
  return { text: e.text.slice(t, n), origin: e.origin.slice(t, n) };
}
function Doe(e) {
  let t = 0;
  while (t < e.length && e.charCodeAt(t) <= 32) t++;
  let n = e.slice(t),
    s = /^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),
    r = s?.[1]?.toLowerCase(),
    i = s ? n.slice(s[0].length) : n,
    o = i.indexOf(":"),
    c = i.indexOf("/");
  if (!(r !== void 0 ? r !== "file" : o !== -1 && (c === -1 || o < c) && !/^[A-Za-z]:/.test(i))) {
    let h = s ? U(i) : i;
    return h.includes("@[") || h.startsWith("[");
  }
  let a = U(i),
    u = s
      ? /^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(a)
      : /^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(a),
    g = u !== null && !!CCt(`ssh://${u[1]}/`)?.hostname;
  return /[[\]]/.test(a.slice(g ? u[0].length : 0));
}
function CCt(e) {
  try {
    return new URL(e);
  } catch {
    return null;
  }
}
function U(e) {
  return e.replace(/%([0-9A-Fa-f]{2})/g, (t, n) => {
    let s = parseInt(n, 16);
    return s === 0 ? t : String.fromCharCode(s);
  });
}
function ITe(e, { asRewritten: t = !1 } = {}) {
  let n = e.trimStart(),
    s = /^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);
  if (s) {
    let r = s[1]?.toLowerCase();
    if (r === "file") return null;
    if (r === "http" || r === "https") {
      let i = CCt(n);
      return i?.hostname ? { host: i.hostname, path: i.pathname } : null;
    }
    return Le(emo(n.slice(s[0].length)), "/");
  }
  return Le(t ? emo(n) : n, ":");
}
function ve(e, t) {
  let n = e.indexOf("@["),
    s = n === -1 ? 0 : n + 1,
    r = e[s] === "[" ? s : -1,
    i = r === -1 ? -1 : e.indexOf("]", r + 1),
    o = e.indexOf(t, i === -1 ? 0 : i + 1);
  return { open: r, close: i, cut: o };
}
function Le(e, t) {
  let { open: n, close: s, cut: r } = ve(e, t),
    i = n === -1 ? 0 : n,
    o = e.indexOf("/");
  if (t === ":" && (r === -1 || (o !== -1 && o < e.indexOf(":")))) return null;
  let c = r === -1 ? "" : e.slice(t === ":" ? r + 1 : r);
  if (s !== -1) {
    let g = e.slice(s + 1, r === -1 ? e.length : r),
      h = e.slice(0, i) + e.slice(i + 1, s),
      A = Ke(g) !== g ? h : Ke(h),
      f = A.slice(A.lastIndexOf("@") + 1),
      p = CCt(`ssh://[${f}]/`)?.hostname;
    return f ? { host: p || f, path: c } : null;
  }
  let l = r === -1 ? e : e.slice(0, r),
    a = l.slice(l.lastIndexOf("@") + 1);
  if (a.startsWith("[")) return null;
  let u = t === "/" ? a.replace(/:\d*$/, "") : a;
  return u ? { host: u, path: c } : null;
}
function Ne(e) {
  let { text: t, from: n } = St(e),
    { close: s, cut: r } = ve(t, "/"),
    i = r === -1 ? t.length : r,
    o = [],
    c = (l, a) => {
      let u = t.lastIndexOf("@", a - 1);
      if (u >= l) o.push([n(l), n(u)]);
    };
  if (s === -1) c(0, i);
  else c(0, s), c(s + 1, i);
  return o;
}
function emo(e) {
  return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g, (t) => {
    try {
      return decodeURIComponent(t);
    } catch {
      return U(t);
    }
  });
}
function St(e) {
  if (!e.includes("%")) return { text: e, from: (r) => r };
  let t = [],
    n = "",
    s = 0;
  for (let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)) {
    for (let a = s; a < r.index; a++) t.push(a);
    n += e.slice(s, r.index);
    let i, o;
    try {
      (i = decodeURIComponent(r[0])),
        (o = Array.from(i, (a) => {
          let u = a.codePointAt(0);
          return u < 128 ? 1 : u < 2048 ? 2 : u < 65536 ? 3 : 4;
        }));
    } catch {
      (i = U(r[0])), (o = Array.from(i, () => 1));
    }
    let c = r.index,
      l = 0;
    for (let a of o) {
      let u = i.codePointAt(l) > 65535 ? 2 : 1;
      for (let g = 0; g < u; g++) t.push(c);
      (l += u), (c += 3 * a);
    }
    (n += i), (s = r.index + r[0].length);
  }
  for (let r = s; r <= e.length; r++) t.push(r);
  return { text: n + e.slice(s), from: (r) => t[r] };
}
function Ke(e) {
  let t = e.indexOf(":"),
    n = e.slice(t + 1);
  if (t === -1 || !/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n)) return e;
  let s = Number.parseInt(n.trim(), 10);
  return s >= 0 && s < 65536 ? e.slice(0, t) : e;
}
var _t = /\s/g,
  Tt = /[\n\r\u2028\u2029]/g,
  wt = /(?:@|%40)(?:\[|%5B)/gi,
  $t = /^(?:\[|%5B)/i,
  Ct = /\]|%5D/gi,
  aKa = /(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,
  Pe = /(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,
  It = /[,;|&]/g,
  Ot = /(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,
  Dt = /["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,
  Lt = /["'`]/,
  Kt = /[;|&\n]/g,
  Be = /\[REDACTED|\*\*\*:\*\*\*/g,
  We = `@|%40|${Be.source}`,
  vt = 64,
  Nt = 2048,
  Ut = /[\s"'`]/g;
function ae(e) {
  let t = [],
    n = b(e, Ut),
    s = 0;
  for (let r = e.indexOf("://"); r !== -1; ) {
    let i = r + 3;
    if (r >= s && Pe.test(e.slice(Math.max(0, r - 8), r))) {
      s = Math.min(n(i), i + Nt);
      for (let [o, c] of Ne(e.slice(i, s))) t.push([i + o, i + c]);
    }
    r = e.indexOf("://", i);
  }
  return t;
}
function CPd(e) {
  return Ze(e).spans;
}
function Ze(e) {
  let t = [],
    n = [];
  if (!e.includes("://")) return { spans: t, hostParts: n };
  let s = b(e, _t),
    r = b(e, /\//g),
    i = le(e, wt),
    o = b(e, Ct),
    c = b(e, /\//g),
    l = b(e, Kt),
    a = b(e, /[/?#]/g),
    u = b(e, It),
    g = b(e, /@/g),
    h = b(e, /%40/gi),
    A = b(e, Be),
    f = b(e, /[:%]/g),
    p = b(e, /["'`,;|&<>{}()]/g),
    E = ze(e, !1),
    x = ze(e, !0);
  for (let m = e.indexOf("://"); m !== -1; ) {
    let d = m + 3,
      O = e.indexOf("://", d),
      k = s(d),
      Z = g(d),
      C;
    if (aKa.test(e.slice(Math.max(0, m - 8), m))) {
      let R = Math.min(a(d), k),
        v = Math.min(u(d), R);
      if (
        ((C = Z < R ? Math.max(E(d, R), x(Z, R)) : Math.max(E(d, Math.min(r(d), k)), x(d, v))),
        C <= d)
      ) {
        let N = Math.min(R, l(d));
        n.push({ start: d, fieldEnd: Math.min(v, N), lastEncodedAt: x(d, N) });
      }
    } else {
      let R = Math.min(r(d), k),
        v = Math.min(k, O === -1 ? e.length : O),
        N = Pe.test(e.slice(Math.max(0, m - 8), m)),
        H = N ? i(d) : null,
        $e = N ? $t.exec(e.slice(d, d + 3)) : null,
        Rt = [
          [$e !== null ? d + $e[0].length : -1, v],
          [H !== null && H.index < v ? H.index + H[0].length : -1, k],
        ];
      for (let [Ce, kt] of Rt) {
        let Ie = Ce === -1 ? k : o(Ce);
        if (Ie < kt) R = Math.max(R, Math.min(c(Ie), k));
      }
      C = Math.max(E(d, R), x(d, R));
    }
    if (C > d)
      t.push({
        start: d,
        end: C,
        separatorEnd: C + (e[C] === "@" ? 1 : 3),
        loginEnd: Z <= C ? Z : Math.min(h(d), C),
      });
    else {
      let R = A(d);
      if (R > d && R < Math.min(k, r(d), p(d)) && f(d) < R)
        t.push({ start: d, end: R, separatorEnd: R, loginEnd: R });
    }
    m = O;
  }
  return { spans: t, hostParts: n };
}
function He(e, t) {
  let { spans: n, hostParts: s } = Ze(e);
  if (n.length === 0 && s.length === 0) return [];
  let r = t(),
    i = b(e, /[\s"'>}|,;&`)\]]/g),
    o = b(e, /\s/g),
    c = [],
    l = [];
  for (let f of n)
    c.push({ start: f.start, end: f.end, loginEnd: f.loginEnd }), l.push({ ...f, userinfo: f });
  let a = V(e, r);
  for (let f of s) {
    let p = a(f.start)[0];
    if (p && p.keyStart < f.fieldEnd && e.slice(f.start, p.keyStart).includes("%")) {
      let E = f.lastEncodedAt > p.keyStart ? f.lastEncodedAt : p.valueStart;
      c.push({ start: f.start, end: E, loginEnd: E }),
        l.push(
          E > p.valueStart
            ? {
                start: f.start,
                end: E,
                userinfo: { start: f.start, end: E, separatorEnd: E + 3, loginEnd: E },
              }
            : { start: f.start, end: E },
        );
    }
  }
  if (l.length === 0) return [];
  c.sort((f, p) => f.start - p.start);
  let u = V(e, r),
    g = 0;
  for (let f = 0, p = u(f); p[0] !== void 0; ) {
    let E,
      x = null;
    for (let d of p)
      if (((x = d.valueEnd()), x !== null)) {
        E = d;
        break;
      }
    if (E === void 0 || x === null) {
      (f = p[0].keyStart + 1), (p = u(f));
      continue;
    }
    while (g < c.length && L(c, g).start <= E.keyStart) g++;
    let m = c[g];
    if (m !== void 0 && m.start < x) {
      let d = e[E.valueStart] ?? "",
        k =
          (d === '"' || d === "'") && x - 1 > E.valueStart && e[x - 1] === d
            ? Math.max(x, m.end)
            : o(Math.max(x, m.end, i(m.loginEnd + 1)));
      l.push({ start: E.valueStart, end: k });
    }
    (f = x), (p = u(f));
  }
  let h = {
      nextKey: V(e, r),
      plainKeys: V(e, r),
      nextLineEnd: b(e, Tt),
      span: 0,
      lineEnd: -1,
      resumeAt: 0,
      overflowEnd: Pt(e, () => h.lineEnd),
    },
    A = [];
  for (let f of Wt(l)) {
    let p = A.at(-1);
    A.push(
      p !== void 0 && f.start < p.end
        ? Me(e, { start: H6(A).start, end: Math.max(p.end, f.end) }, h)
        : Me(e, f, h),
    );
  }
  return A.map((f) => (f.userinfo ? f : Bt(e, f)));
}
var Ue = new WeakMap();
function Mt(e) {
  let t = Ue.get(e);
  if (!t)
    (t = {
      word: new RegExp(e.word, "gi"),
      notTail: new RegExp(`(?!${e.tail})[^]`, "gi"),
      separator: new RegExp(e.separator, "iy"),
      value: new RegExp(e.value, "iy"),
    }),
      Ue.set(e, t);
  return t;
}
function V(e, t) {
  let n = t.map((s) => {
    let { word: r, notTail: i, separator: o, value: c } = Mt(s),
      l = le(e, r),
      a = b(e, i),
      u = -1,
      g = -1,
      h = -1,
      A = null,
      f = (m) => {
        if (m !== h) (h = m), (c.lastIndex = m), (A = c.test(e) ? c.lastIndex : null);
        return A;
      },
      p = (m) => {
        if (m !== u) (u = m), (o.lastIndex = m), (g = o.test(e) ? o.lastIndex : -1);
        return g;
      },
      E = -1,
      x = null;
    return (m) => {
      if (E !== -1 && m >= E && (x === null || m <= x.keyStart)) return x;
      (E = m), (x = null);
      for (let d = l(m); d !== null; ) {
        let O = d.index + d[0].length,
          k = p(s.tail ? a(O) : O);
        if (k !== -1) {
          x = { keyStart: d.index, valueStart: k, valueEnd: () => f(k) };
          break;
        }
        d = l(d.index + 1);
      }
      return x;
    };
  });
  return (s) => {
    let r = [];
    for (let i of n) {
      let o = i(s);
      if (o && (!r[0] || o.keyStart <= r[0].keyStart))
        r = r[0] && o.keyStart === r[0].keyStart ? [...r, o] : [o];
    }
    return r;
  };
}
function Me(e, t, n) {
  if (t.userinfo && zt(e, t.userinfo, n)) return t;
  let s = t.end;
  n.resumeAt = Math.max(n.resumeAt, t.start);
  for (let r = n.nextKey(n.resumeAt); r[0] !== void 0 && r[0].keyStart < s; ) {
    let i = r[0].keyStart;
    if (i > n.lineEnd) {
      let a = n.nextLineEnd(i);
      (n.span = vt * (a - n.lineEnd)), (n.lineEnd = a);
    }
    let o = null,
      c = r[0];
    for (let a of r)
      if (((o = a.valueEnd()), o !== null)) {
        c = a;
        break;
      }
    let l = o ?? c.valueStart;
    if (((n.span -= l - i), n.span < 0))
      return { start: t.start, end: Math.max(s, n.overflowEnd(t.start)) };
    (s = Math.max(s, l)), (n.resumeAt = c.valueStart), (r = n.nextKey(n.resumeAt));
  }
  return s === t.end ? t : { start: t.start, end: s };
}
function zt(e, t, n) {
  if (
    e[t.end] !== "@" ||
    Dt.test(e.slice(t.start, t.end)) ||
    !Ot.test(e.slice(Math.max(0, t.start - 36), t.start - 3))
  )
    return !1;
  for (
    let s = n.plainKeys(t.start);
    s[0] !== void 0 && s[0].keyStart < t.end;
    s = n.plainKeys(s[0].keyStart + 1)
  )
    if (s.some((r) => r.valueStart === t.end)) return !1;
  return !0;
}
function Pt(e, t) {
  let n = b(e, /["'`]/g),
    s = -1,
    r = e.length;
  return (i) => {
    if (t() !== s) (s = t()), (r = n(i) < s ? e.length : s);
    return r;
  };
}
function Bt(e, t) {
  let n = e[t.end - 1];
  if (n === void 0 || !Lt.test(n)) return t;
  return (e.slice(t.start, t.end).split(n).length - 1) % 2 === 1
    ? { start: t.start, end: t.end - 1 }
    : t;
}
function Wt(e) {
  e.sort((n, s) => n.start - s.start || s.end - n.end);
  let t = [];
  for (let n of e) {
    let s = t.at(-1);
    if (s === void 0 || n.start >= s.end) t.push(n);
    else t[t.length - 1] = { start: s.start, end: Math.max(s.end, n.end) };
  }
  return t;
}
function b(e, t) {
  let n = le(e, t);
  return (s) => n(s)?.index ?? e.length;
}
function le(e, t) {
  let n = -1,
    s = null;
  return (r) => {
    if (n === -1 || r < n || (s !== null && r > s.index))
      (t.lastIndex = r), (s = t.exec(e)), (n = r);
    return s;
  };
}
function ze(e, t) {
  let n = t ? "%40" : "@",
    s = new Int32Array(16),
    r = 0,
    i = 0;
  return (o, c) => {
    let l = Math.min(c, e.length) - n.length;
    while (i <= l) {
      let h = e.indexOf(n, i);
      if (h === -1) {
        i = e.length;
        break;
      }
      if (r === s.length) {
        let A = new Int32Array(r * 2);
        A.set(s), (s = A);
      }
      (s[r++] = h), (i = h + 1);
    }
    let a = 0,
      u = r;
    while (a < u) {
      let h = (a + u) >>> 1;
      if (s[h] <= l) a = h + 1;
      else u = h;
    }
    let g = a === 0 ? -1 : s[a - 1];
    return g >= o ? g : -1;
  };
}
class ue {
  heads = new Uint32Array(1024);
  rows = Array(1024);
  takesEveryText = !1;
  constructor(e, t) {
    for (let [n, s] of [
      [e, !1],
      [t, !0],
    ])
      for (let r of n) {
        let i = Zt(r);
        this.takesEveryText ||= i === null;
        for (let o of i ?? []) {
          let c = ((o.charCodeAt(0) & 31) << 5) | (o.charCodeAt(1) & 31);
          (this.heads[c] |= o.length === 2 ? 4294967295 : 1 << (o.charCodeAt(2) & 31)),
            (this.rows[c] ??= []).push({ text: s ? o.toLowerCase() : o, isAnyCase: s });
        }
      }
  }
  test(e) {
    if (this.takesEveryText) return !0;
    let { heads: t } = this,
      { length: n } = e,
      s = 0;
    for (let r = 0; r < n; r++) {
      let i = e.charCodeAt(r);
      if (i > 127 || (((t[s] >>> (i & 31)) & 1) !== 0 && this.standsAt(s, e, r - 2))) return !0;
      s = ((s << 5) | (i & 31)) & 1023;
    }
    return t[s] === 4294967295 && this.standsAt(s, e, n - 2);
  }
  standsAt(e, t, n) {
    for (let s of this.rows[e]) {
      let r = s.text.length - 1;
      while (r >= 0) {
        let i = t.charCodeAt(n + r);
        if ((s.isAnyCase && i >= 65 && i <= 90 ? i + 32 : i) !== s.text.charCodeAt(r)) break;
        r--;
      }
      if (r < 0) return !0;
    }
    return !1;
  }
}
function Zt(e) {
  let t = { source: e, at: 0 },
    n = Ge(t);
  return n !== null && t.at === e.length && n.every((s) => s.length >= 2) ? n : null;
}
function Ge(e) {
  let t = [],
    n = [""];
  for (;;) {
    let s = e.source[e.at];
    if (s === void 0 || s === ")" || s === "|") {
      if ((t.push(...n), s !== "|")) return t;
      e.at++, (n = [""]);
      continue;
    }
    let r = Ht(e);
    if (r === null) return null;
    if (e.source[e.at] === "?") e.at++, r.push("");
    n = n.flatMap((i) => r.map((o) => i + o));
  }
}
function Ht(e) {
  let { source: t } = e;
  if (t.startsWith("(?:", e.at)) {
    e.at += 3;
    let r = Ge(e);
    return t[e.at++] === ")" ? r : null;
  }
  if (t[e.at] === "[") {
    let r = t.indexOf("]", e.at),
      i = [];
    for (let o = e.at + 1; o < r; o++) {
      let c = t.charCodeAt(o);
      if (t[o + 1] === "-" && o + 2 < r) o += 2;
      for (let l = c; l <= t.charCodeAt(o); l++) i.push(String.fromCharCode(l));
      if ("\\^[".includes(String.fromCharCode(c)) || "\\^[".includes(t[o]) || t.charCodeAt(o) > 127)
        return null;
    }
    return ((e.at = r + 1), i.length > 0 ? i : null);
  }
  let n = e.at;
  while (n < t.length && !"\\^$.*+?()[]{}|".includes(t.charAt(n)) && t.charCodeAt(n) <= 127) n++;
  if (t[n] === "?" && n - e.at > 1) n--;
  if (n > e.at) {
    let r = t.slice(e.at, n);
    return ((e.at = n), [r]);
  }
  let s = t[e.at + 1] ?? "";
  if (t[e.at] !== "\\" || !"\\^$.*+?()[]{}|/-".includes(s)) return null;
  return ((e.at += 2), s === "" ? null : [s]);
}
function rx(e) {
  let t = e.keys().next();
  if (!t.done) e.delete(t.value);
}
function RCt(e) {
  let t = e[Symbol.iterator]().next();
  if (!t.done) return t.value;
  throw TypeError("Read the oldest entry of an empty collection");
}
var q = String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,
  he = "Bearer|Basic",
  Ve = { operations: 33792, code: 16605 },
  Gt = 2097152,
  ot = {
    run: omo,
    members: iqe,
    room: { operations: 384912, code: 425553 },
    roomForEscapedKeys: { operations: 577280, code: 638329 },
  },
  Vt = {
    run: "",
    members: "",
    room: { operations: 114048, code: 24907 },
    roomForEscapedKeys: { operations: 171072, code: 37360 },
  },
  Ft = new RegExp(`[\\x00-\\x7f\\s\\u0085]${Tis.source}`);
class T {
  build;
  roomOf;
  withoutInvisibles;
  withInvisibles;
  static thisRun;
  constructor(e, t = (n) => n.room) {
    this.build = e;
    this.roomOf = t;
  }
  for(e) {
    return Ft.test(e)
      ? (this.withInvisibles ??= this.make(ot))
      : (this.withoutInvisibles ??= this.make(Vt));
  }
  make(e) {
    let t = this.roomOf(e);
    if (t === void 0 || typeof Bun > "u" || !("transfer" in ArrayBuffer.prototype) || Uas())
      return this.build(e);
    if (T.thisRun?.refusal !== void 0) throw T.thisRun.refusal;
    let n = this.build(e),
      s = [],
      r;
    try {
      for (let [i, o] of [
        [Ve.operations, t.operations],
        [Ve.code, t.code],
      ])
        for (let c = i; ; c = Math.floor(c * 1.5))
          if ((s.push(new ArrayBuffer(Math.min(c, o))), c >= o)) break;
      if (T.thisRun === void 0) s.push(new ArrayBuffer(Gt));
    } catch (i) {
      r = i;
    }
    for (let i of s) i.transfer(0);
    if (T.thisRun === void 0)
      queueMicrotask(() => {
        T.thisRun = void 0;
      });
    if (((T.thisRun = { refusal: r }), r !== void 0)) throw r;
    return n;
  }
}
function ct({ members: e }) {
  return `[\\s\\u0085${e}]`;
}
var Fe = "[^\\s\\u0085,;&}\\])]+",
  Ye = "(?![\\w\\[({$/+=~!@%^?\\\\-])",
  Q = "\\n\\r\\x0b\\x0c\\u0085\\u2028\\u2029",
  I = "[\\s\\u0085]",
  lKa = new RegExp(ct(ot)),
  RPd = new RegExp(`(?:[=:]|["']|\\b(?:${OCt("bearer|basic")}))$`, "i"),
  Yt = `\\\\+(?:"[^"${Q}]*(?<!\\\\)(?=\\\\+")|'[^'${Q}]*(?<!\\\\)(?=\\\\+'))`,
  Je = `[^\\s\\u0085,;&})"'\\\\]+`,
  pe = "AWS|GOOGLE|GCP|GCLOUD|AZURE",
  _ = "[\\w=-]",
  w = `${_}{20,}(?:\\.[0-9a-z]{9})?`,
  Jt = "[\\w.-]{0,256}(?![\\w.-])",
  Xe = `${I}*(?!${I})`;
function P(e) {
  let { run: t, members: n } = e,
    s = OCt(q, t),
    r = ct(e),
    i = `(?:${OCt(he, t)})${n && `[${n}]*`}[\\s\\u0085]+`,
    o = `"[^"${Q}]*"|'[^'${Q}]*'|"[^"]*"${Ye}|'[^']*'${Ye}|[^\\s-]{0,4}\\[REDACTED\\]['"\`]?|${i}(?:\\[REDACTED\\]|${Fe})|${Fe}`,
    c = `(?:${s})${Jt}`,
    l = `\\b(?:${OCt(pe, t)})${t}_\\w+`,
    a = `[^\\s\\u0085,;&}\\])"']{0,64}?(?:${c}|${l})`;
  return {
    sensitiveKeyWord: s,
    authScheme: i,
    sensitiveAssign: `${c}(?:${t}["'])?${r}*[=:]${Xe}(${o})`,
    cloudEnvVar: `${l}${r}*[=:]${I}*(${o})`,
    sensitiveAssignEscaped: `${c}${t}\\\\+["']${r}*[=:]${Xe}(${Yt}|${i}${Je}|${Je}|\\\\+["'][^\\s\\u0085,;&})"'\\\\]*)`,
    nextKey: `(?:${i})?(?:[{[(]{0,8}(?:"${a}"|'${a}')|${a})${r}*[=:]`,
    nextKeyOrEscaped: `(?:${i})?(?:[{[(]{0,8}(?:"${a}"|'${a}'|\\\\+"${a}\\\\+"|\\\\+'${a}\\\\+')|${a})${r}*[=:]`,
    urlKeyRules: [
      { word: `(?:${s})`, tail: "[\\w.-]", separator: `["']?${I}*[=:]${I}*`, value: o },
      { word: `\\b(?:${pe})_\\w`, tail: "\\w", separator: `${I}*[=:]${I}*`, value: o },
      { word: `\\b(?:${he})`, tail: "", separator: `${I}+`, value: "[A-Za-z0-9+/=._~-]{20,}" },
    ],
  };
}
var at = /\\["']/,
  lt = "\\][^\\s\"'>}|,;&`)\\]]*",
  B = "[A-Za-z0-9_-]",
  me = `${B}{10}${B}*`,
  je = `\\.${me}\\.${me}`,
  Ae = `(?<!${B})(?=${B}+${je})(?:${B}*?-)??(eyJ${me}${je})`,
  ut = `(?:${pe})_`,
  M = "\\[REDACTED\\]",
  ee = [
    {
      id: "url-userinfo",
      needs: "@",
      needsUrl: !0,
      source: `:\\/\\/((["'])[^/@\\s]*\\2(?=@)|(?:[^/@\\s"'|,;&\`]+(?=@))|[^/@\\s"'|,;&\`]*["'|,;&\`][^/@\\s]*@)@?`,
      confidence: "low",
    },
    {
      id: "gcp-service-account",
      needs: "\\.iam\\.gserviceaccount\\.com",
      source: "\\b([a-z0-9-]{1,64}@[a-z0-9-]+\\.iam\\.gserviceaccount\\.com)\\b",
      flags: "i",
      confidence: "low",
    },
    {
      id: "loose-anthropic-key",
      needs: "sk-",
      source: "\\b(sk-ant-?[\\w-]{10,})",
      confidence: "low",
    },
    {
      id: "http-auth-scheme",
      needs: he,
      source: (e) => `\\b${e.authScheme}([A-Za-z0-9+/=._~-]{20,})`,
      flags: "i",
      confidence: "low",
    },
    { id: "loose-jwt", needs: "eyJ", prefilter: /eyJ/, source: Ae, confidence: "low" },
    {
      id: "sensitive-assign",
      needs: q,
      source: (e) => e.sensitiveAssign,
      flags: "i",
      confidence: "low",
    },
    { id: "cloud-env-var", needs: ut, source: (e) => e.cloudEnvVar, flags: "i", confidence: "low" },
    {
      id: "url-userinfo-tail",
      needs: M,
      source:
        ":\\/\\/(\\[REDACTED\\](?!@|%40[^\\s\"'>}|,;&`)\\]@/]*(?:[\\s\"'>}|,;&`)\\]/]|$))[^\\s\"'>}|,;&`)\\]]*?(?=[\\s\"'>}|,;&`)\\]]|:\\/\\/|$))",
      confidence: "low",
    },
    {
      id: "url-userinfo-later-at",
      needs: M,
      source: ":\\/\\/(\\[REDACTED\\]@(?:[^\\s:/?#\"'>}|,;&`)\\]]|:(?!\\/\\/)){0,256})(?=@|%40)",
      confidence: "low",
    },
    {
      id: "url-userinfo-encoded",
      needs: `%40|${M}`,
      needsUrl: !0,
      source:
        ":\\/\\/((?:\\[REDACTED\\]@)?(?:(?:[^/?#@\\s\"',;&<>|)\\]{}`[]*[\"'`<>{}[\\]][^/?#@\\s,;&|{}\"'`<>[\\]()]*(?=%40))|[^/?#@\\s\"',;&<>|)\\]}`[]+(?=%40)|(?=[^/?#@\\s\"',;&<>|)\\]}`[]*?(?:%|:[^/?#@\\s\"',;&<>|)\\]}`[]))[^/?#@\\s\"',;&<>|)\\]}`[]+(?=\\[REDACTED\\])))",
      confidence: "low",
    },
    { id: "masked-value-rest", needs: M, source: `\\[REDACTED\\](${lt})`, confidence: "low" },
    {
      id: "anthropic-signed-key-rest",
      needs: M,
      redactOnly: !0,
      prefilter: /\[REDACTED\]\.eyJ/,
      source: "\\[REDACTED\\]\\.(eyJ[\\w-]+\\.[\\w-]+)",
      confidence: "low",
    },
    {
      id: "sensitive-assign-escaped",
      needs: q,
      redactOnly: !0,
      prefilter: at,
      source: (e) => e.sensitiveAssignEscaped,
      flags: "i",
      confidence: "low",
    },
    {
      id: "aws-access-token",
      needs: "A3T|AKIA|ASIA|ABIA|ACCA",
      source: "\\b((?:A3T[A-Z0-9]|AKIA|ASIA|ABIA|ACCA)[A-Z2-7]{16})\\b",
      confidence: "high",
    },
    {
      id: "gcp-api-key",
      needs: "AIza",
      source: "\\b(AIza[\\w-]{35})(?![\\w-])",
      confidence: "high",
    },
    {
      id: "google-oauth-client-secret",
      needs: "GOCSPX-",
      source: "\\bGOCSPX-[\\w-]{28}(?![\\w-])",
      confidence: "high",
    },
    {
      id: "azure-ad-client-secret",
      needs: "Q~",
      source: `(?:^|[\\\\'"\\x60\\s>=:(,)])([a-zA-Z0-9_~.]{3}\\dQ~[a-zA-Z0-9_~.-]{31,34})(?:$|[\\\\'"\\x60\\s<),])`,
      confidence: "high",
    },
    {
      id: "digitalocean-pat",
      needs: "dop_v1_",
      source: `\\b(dop_v1_[a-f0-9]{64})(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "digitalocean-access-token",
      needs: "doo_v1_",
      source: `\\b(doo_v1_[a-f0-9]{64})(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "anthropic-api-key",
      needs: "sk-",
      source: `\\b(sk[-]ant[-]api03-[a-zA-Z0-9_\\-]{93}AA)(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "anthropic-admin-api-key",
      needs: "sk-",
      source: `\\b(sk-ant-admin01-[a-zA-Z0-9_\\-]{93}AA)(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "anthropic-oauth-token",
      needs: "sk-",
      source: `\\b(sk-ant-(?:oat|ort)\\d{2}-[\\w-]{20,})(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      run: "[\\w-]",
      confidence: "high",
    },
    {
      id: "openai-api-key",
      needs: "sk-",
      source: "sk-[A-Za-z0-9_-]{8,200}T3BlbkFJ[A-Za-z0-9_-]{8,200}",
      confidence: "high",
    },
    {
      id: "openai-legacy-api-key",
      needs: "sk-",
      source: "\\bsk-[a-zA-Z0-9]{48}(?![a-zA-Z0-9])",
      confidence: "high",
    },
    {
      id: "huggingface-access-token",
      needs: "hf_",
      source: `\\b(hf_[a-zA-Z]{34})(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "supabase-secret-key",
      needs: "sb_secret_",
      source: "\\bsb_secret_[A-Za-z0-9_-]{20,}",
      confidence: "high",
    },
    {
      id: "supabase-access-token",
      needs: "sbp_",
      source: "\\bsbp_[a-z0-9]{40,}",
      confidence: "high",
    },
    { id: "github-pat", needs: "ghp_", source: "ghp_[0-9a-zA-Z]{36}", confidence: "high" },
    {
      id: "github-fine-grained-pat",
      needs: "github_pat_",
      source: "github_pat_\\w{82}",
      confidence: "high",
    },
    {
      id: "github-app-token",
      needs: "ghu_|ghs_",
      source: "(?:ghu|ghs)_[0-9a-zA-Z]{36}",
      confidence: "high",
    },
    { id: "github-oauth", needs: "gho_", source: "gho_[0-9a-zA-Z]{36}", confidence: "high" },
    {
      id: "github-refresh-token",
      needs: "ghr_",
      source: "ghr_[0-9a-zA-Z]{36}",
      confidence: "high",
    },
    { id: "gitlab-pat", needs: "glpat-", source: `glpat-${w}`, displayRun: _, confidence: "high" },
    {
      id: "gitlab-deploy-token",
      needs: "gldt-",
      source: `gldt-${w}`,
      displayRun: _,
      confidence: "high",
    },
    {
      id: "gitlab-runner-authentication-token",
      needs: "glrt-",
      source: `glrt-${w}`,
      displayRun: _,
      confidence: "high",
    },
    {
      id: "gitlab-oauth-app-secret",
      needs: "gloas-",
      source: `gloas-${w}`,
      displayRun: _,
      confidence: "high",
    },
    {
      id: "gitlab-pipeline-trigger-token",
      needs: "glptt-",
      source: `glptt-${w}`,
      displayRun: _,
      confidence: "high",
    },
    {
      id: "gitlab-kubernetes-agent-token",
      needs: "glagent-",
      source: `glagent-${w}`,
      displayRun: _,
      confidence: "high",
    },
    {
      id: "gitlab-incoming-mail-token",
      needs: "glimt-",
      source: `glimt-${w}`,
      displayRun: _,
      confidence: "high",
    },
    {
      id: "gitlab-scim-oauth-token",
      needs: "glsoat-",
      source: `glsoat-${w}`,
      displayRun: _,
      confidence: "high",
    },
    {
      id: "gitlab-ci-build-token",
      needs: "glcbt-",
      source: `glcbt-${w}`,
      displayRun: _,
      confidence: "high",
    },
    {
      id: "gitlab-feed-token",
      needs: "glft-",
      source: `glft-${w}`,
      displayRun: _,
      confidence: "high",
    },
    {
      id: "gitlab-feature-flag-client-token",
      needs: "glffct-",
      source: `glffct-${w}`,
      displayRun: _,
      confidence: "high",
    },
    {
      id: "slack-bot-token",
      needs: "xox",
      source: "xoxb-[0-9]{10,13}-[0-9]{10,13}[a-zA-Z0-9-]*",
      confidence: "high",
    },
    {
      id: "slack-user-token",
      needs: "xox",
      source: "xox[a-z](?:-[0-9]{10,13}){3}-[a-zA-Z0-9-]{28,34}",
      confidence: "high",
    },
    {
      id: "slack-rotation-token",
      needs: "xox",
      source: "xoxe(?:\\.xox[a-z])?-[0-9]-[A-Za-z0-9-]{28,}",
      confidence: "high",
    },
    {
      id: "slack-app-token",
      needs: "xapp-",
      source: "xapp-\\d-[A-Z0-9]+-\\d+-[a-z0-9]+",
      flags: "i",
      confidence: "high",
    },
    {
      id: "slack-workflow-token",
      needs: "xwfp-",
      source: "\\bxwfp-[a-zA-Z0-9-]{20,}",
      confidence: "high",
    },
    {
      id: "slack-webhook-url",
      needs: "hooks\\.slack\\.com/",
      source:
        "(?:https?://)?hooks\\.slack\\.com/(?:services|workflows|triggers)/[A-Za-z0-9+/_-]{40,}",
      flags: "i",
      confidence: "high",
    },
    {
      id: "twilio-api-key",
      needs: "SK[0-9a-fA-F]",
      source: "SK[0-9a-fA-F]{32}",
      confidence: "high",
    },
    {
      id: "sendgrid-api-token",
      needs: "SG\\.",
      source: `\\b(SG\\.[a-zA-Z0-9=_\\-.]{66})(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "npm-access-token",
      needs: "npm_",
      source: `\\b(npm_[a-zA-Z0-9]{36})(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "pypi-upload-token",
      needs: "pypi-AgEIcHlwaS5vcmc",
      source: "pypi-AgEIcHlwaS5vcmc[\\w-]{50,1000}",
      confidence: "high",
    },
    {
      id: "databricks-api-token",
      needs: "dapi[a-f0-9]",
      source: `\\b(dapi[a-f0-9]{32}(?:-\\d)?)(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "hashicorp-tf-api-token",
      needs: "\\.atlasv1\\.",
      source: "[a-zA-Z0-9]{14}\\.atlasv1\\.[a-zA-Z0-9\\-_=]{60,70}",
      confidence: "high",
    },
    {
      id: "pulumi-api-token",
      needs: "pul-",
      source: `\\b(pul-[a-f0-9]{40})(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "postman-api-token",
      needs: "PMAK-",
      source: `\\b(PMAK-[a-fA-F0-9]{24}-[a-fA-F0-9]{34})(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "grafana-api-key",
      needs: "eyJ",
      source: `\\b(eyJrIjoi[A-Za-z0-9+/]{70,400}={0,3})(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "grafana-cloud-api-token",
      needs: "glc_",
      source: `\\b(glc_[A-Za-z0-9+/]{32,400}={0,3})(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "grafana-service-account-token",
      needs: "glsa_",
      source: `\\b(glsa_[A-Za-z0-9]{32}_[A-Fa-f0-9]{8})(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "sentry-user-token",
      needs: "sntryu_",
      source: `\\b(sntryu_[a-f0-9]{64})(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "sentry-org-token",
      needs: "sntrys_",
      source:
        "\\bsntrys_eyJpYXQiO[a-zA-Z0-9+/]{10,200}(?:LCJyZWdpb25fdXJs|InJlZ2lvbl91cmwi|cmVnaW9uX3VybCI6)[a-zA-Z0-9+/]{10,200}={0,2}_[a-zA-Z0-9+/]{43}",
      confidence: "high",
    },
    {
      id: "stripe-access-token",
      needs: "(?:sk|rk)_(?:test|live|prod)_",
      source: `\\b((?:sk|rk)_(?:test|live|prod)_[a-zA-Z0-9]{10,99})(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
      confidence: "high",
    },
    {
      id: "shopify-access-token",
      needs: "shpat_",
      source: "shpat_[a-fA-F0-9]{32}",
      confidence: "high",
    },
    {
      id: "shopify-shared-secret",
      needs: "shpss_",
      source: "shpss_[a-fA-F0-9]{32}",
      confidence: "high",
    },
  ],
  Xt = 64,
  F = "-----",
  Y = "BEGIN";
function Ee(e, t, n) {
  let s = n
      ? /(?:-----BEGIN[ A-Z0-9_-]{0,100}?|\[REDACTED(?:-[A-Z]{1,20})?\](?:-{1,4}BEGIN)?([ A-Z0-9_-]{0,100}?))PRIVATE KEY(?: BLOCK)?-----/gi
      : /-----BEGIN[ A-Z0-9_-]{0,100}?PRIVATE KEY(?: BLOCK)?-----/gi,
    r = n
      ? /(?:-----END[ A-Z0-9_-]{0,100}?|\[REDACTED(?:-[A-Z]{1,20})?\](?:-{1,4}END)?([ A-Z0-9_-]{0,100}?))PRIVATE KEY(?: BLOCK)?-----/gi
      : /-----END[ A-Z0-9_-]{0,100}?PRIVATE KEY(?: BLOCK)?-----/gi;
  s.lastIndex = t;
  let i = de(s, e);
  if (!i) return null;
  r.lastIndex = i.index + i[0].length + Xt;
  let o = de(r, e);
  if (!o) return null;
  while (o[0].startsWith("[")) {
    let c = de(r, e);
    if (!c) break;
    o = c;
  }
  return { start: i.index, end: o.index + o[0].length };
}
function de(e, t) {
  let n = e.exec(t);
  while (n?.[1] !== void 0 && /^-|--/.test(n[1])) (e.lastIndex = n.index + 1), (n = e.exec(t));
  return n;
}
function jt(e) {
  return Ee(e, 0, !0) !== null;
}
function tmo(e) {
  let t = dt(e);
  if (t.length === 0) return e;
  let n = "",
    s = 0;
  for (let r of t) (n += e.slice(s, r.start) + "[REDACTED]"), (s = r.end);
  return n + e.slice(s);
}
function xPd(e) {
  return tmo(e).replace(
    /(?:-----BEGIN|\[REDACTED(?:-[A-Z]{1,20})?\])[ A-Z0-9_-]{0,100}?PRIVATE KEY(?: BLOCK)?-----[\s\S]*/i,
    "[REDACTED]",
  );
}
function qt(e) {
  let t = [];
  if (!/\[REDACTED/i.test(e)) return t;
  for (let { start: n, end: s } of ft(e, 0, !0)) {
    let r = n;
    for (let i of e
      .slice(n, s)
      .matchAll(/-----(?:BEGIN|END)[ A-Z0-9_-]{0,100}?PRIVATE KEY(?: BLOCK)?-----/gi))
      t.push({ start: r, end: n + i.index }), (r = n + i.index + i[0].length);
    t.push({ start: r, end: s });
  }
  return t.filter((n) => n.end - n.start >= 10);
}
function dt(e) {
  let t = F.length,
    n = e.indexOf(F);
  while (n !== -1) {
    while (e.charCodeAt(n + t) === 45) n++;
    let s = 0;
    while (s < Y.length && (e.charCodeAt(n + t + s) | 32) === (Y.charCodeAt(s) | 32)) s++;
    if (s === Y.length) break;
    n = e.indexOf(F, n + t);
  }
  return n === -1 ? [] : ft(e, n, !1);
}
function ft(e, t, n) {
  let s = [];
  for (let r = Ee(e, t, n); r; r = Ee(e, r.end, n)) s.push(r);
  return s;
}
var ye = `(?:[\\x60'"\\s;]|\\\\[nr]|$)`,
  fe = "(?=[^a-zA-Z0-9_\\-+=]|$)",
  Qe = "(?<![a-zA-Z0-9_\\-])";
function Qt() {
  return ee.map(({ id: e, confidence: t, source: n, flags: s = "", displayRun: r }) => {
    let i = { id: e, confidence: t },
      o = s.replace("g", "") + "g";
    if (t !== "high" || typeof n !== "string") return { ...i, regexFor: W(n, o) };
    let c = gt(n);
    if (r === void 0) return { ...i, regexFor: W(Qe + c + fe, o) };
    return {
      ...i,
      prefilter: new RegExp(c, s.replace("g", "")),
      regexFor: W(`(?<!${r})(?=${r}+${fe})${r}*?${Qe}(${c})${fe}`, o),
    };
  });
}
function z(e) {
  return ee.map((t) => {
    let n = (t.flags ?? "").replace("g", ""),
      s = {
        id: t.id,
        confidence: t.confidence,
        ...(t.redactOnly === !0 && { redactOnly: t.redactOnly }),
        ...(t.prefilter !== void 0 && { prefilter: t.prefilter }),
      };
    if (t.run === void 0 || typeof t.source !== "string")
      return { ...s, regexFor: W(t.source, e ? n + "g" : (t.flags ?? "")) };
    return {
      ...s,
      prefilter: new RegExp(gt(t.source), n),
      regexFor: W(
        `(?:(?<!${t.run})|(?<=\\\\[nr]))(?=${t.run}+${ye})${t.run}*?${t.source}`,
        e ? n + "g" : n,
      ),
    };
  });
}
function W(e, t) {
  if (typeof e === "string") {
    let s;
    return () => (s ??= new RegExp(e, t));
  }
  let n = new T(
    (s) => new RegExp(e(P(s)), t),
    () => {
      return;
    },
  );
  return (s) => n.for(s);
}
function gt(e) {
  return e.endsWith(ye) ? e.slice(0, -ye.length) : e;
}
function J(e, t) {
  if (typeof t !== "string") return "[REDACTED]";
  let n = t.length >= 2 && (t[0] === '"' || t[0] === "'") && t.at(-1) === t[0] ? t[0] : "",
    s = e.lastIndexOf(t);
  return `${e.slice(0, s)}${n}[REDACTED]${n}${e.slice(s + t.length)}`;
}
function en(e) {
  let t = e[1];
  if (typeof t !== "string") return { keep: 0, insert: "[REDACTED]" };
  let n = t.length >= 2 && (t[0] === '"' || t[0] === "'") && t.at(-1) === t[0] ? 1 : 0,
    s = e[0].lastIndexOf(t);
  return { keep: s + n, insert: "[REDACTED]", keepEnd: e[0].length - s - t.length + n };
}
function te(e, t) {
  let n = sn(e, t),
    s = He(e, () => t.urlKeyRules.for(e)).map(({ start: o, end: c }) => {
      let l = /^(["'])[^]*\1$/.test(e.slice(o, c)) ? 1 : 0;
      return [o + l, c - l];
    }),
    r = ae(e),
    i = qt(e).map(({ start: o, end: c }) => [o, c]);
  return r.length === 0 && n.length === 0 && i.length === 0 ? s : ht([...s, ...r, ...n, ...i]);
}
var tn = new RegExp(lt, "y"),
  nn = 512;
function sn(e, { emptyKeys: t, escapedEmptyKeys: n }) {
  let s = et(e, t.for(e));
  return at.test(e) ? [...s, ...et(e, n.for(e))] : s;
}
function et(e, { assign: t, nextKey: n, valueWithWhitespace: s, skipsStrays: r }) {
  let i = [],
    o,
    c = 0,
    l = tn;
  t.lastIndex = 0;
  for (let a = t.exec(e); a !== null; a = t.exec(e)) {
    let u = a[1] ?? a[2] ?? a[3],
      g = a.index + a[0].length,
      h = g - u.length;
    n.lastIndex = h;
    let A = u.length <= nn && n.test(e) ? n.lastIndex : void 0;
    if (A !== void 0 && A < g) {
      if (((s.lastIndex = A), !s.test(e))) A = void 0;
    }
    if (r && o !== void 0 && a.index >= o && a.index < c && A === void 0) {
      (o = void 0), (t.lastIndex = c);
      continue;
    }
    if (o !== void 0 && a.index < o) {
      let f = /^(["'])[^]*\1$/.test(u),
        p = f && c <= h ? 1 : 0;
      (l.lastIndex = g), i.push([h + p, !f && l.test(e) ? l.lastIndex : g - p]);
    }
    if (((c = g), (o = A), o !== void 0)) t.lastIndex = h;
  }
  return i;
}
function ht(e) {
  let t = e.filter(([s, r]) => r > s).sort((s, r) => s[0] - r[0]),
    n = [];
  for (let [s, r] of t) {
    let i = n.at(-1);
    if (i !== void 0 && s <= i[1]) i[1] = Math.max(i[1], r);
    else n.push([s, r]);
  }
  return n;
}
function K(e, t) {
  let { text: n, origin: s } = e,
    r = [],
    i = 0;
  for (let o = 0; o < n.length; ) {
    let c = s[o];
    while (i < t.length && t[i][1] <= c) i++;
    let l = t[i];
    if (c < 0 || l === void 0 || c < l[0]) {
      o++;
      continue;
    }
    let a = o;
    while (a > 0 && s[a - 1] < 0) a--;
    while (o < n.length && (s[o] < 0 || (s[o] >= l[0] && s[o] < l[1]))) o++;
    let u = r.at(-1);
    if (u !== void 0 && u[1] >= a) u[1] = o;
    else r.push([a, o, "[REDACTED]"]);
  }
  return G(e, r);
}
var rn = 512,
  on = 512,
  cn = [
    { needs: We, needsUrl: !0 },
    { needs: `${F}${Y}|\\[REDACTED`, flags: "i" },
    { needs: q, flags: "i" },
    { needs: ut, flags: "i" },
  ],
  an = 1e4;
function tt(e) {
  let t = new Set(),
    n = new Set(),
    s = new Set();
  for (let { needs: r, needsUrl: i, flags: o } of e)
    if (i === !0) s.add(r);
    else if (o?.includes("i") === !0) n.add(r);
    else t.add(r);
  return { anywhere: new ue(t, n), inUrl: s.size > 0 ? new RegExp([...s].join("|"), "i") : null };
}
function nt(e, t) {
  return (
    typeof t !== "string" ||
    t.length > an ||
    e.anywhere.test(t) ||
    (t.includes("://") && e.inUrl?.test(t) === !0)
  );
}
class pt {
  testRules = null;
  redactRules = null;
  displayRules = null;
  keyScans = {
    urlKeyRules: new T((e) => P(e).urlKeyRules),
    emptyKeys: new T((e) => {
      let t = P(e);
      return {
        assign: new RegExp(`${t.sensitiveAssign}|${t.cloudEnvVar}`, "gi"),
        nextKey: new RegExp(t.nextKey, "iy"),
        valueWithWhitespace: new RegExp(`["']|${t.authScheme}`, "iy"),
        skipsStrays: !1,
      };
    }),
    escapedEmptyKeys: new T(
      (e) => {
        let t = P(e);
        return {
          assign: new RegExp(
            `${t.sensitiveAssign}|${t.cloudEnvVar}|${t.sensitiveAssignEscaped}`,
            "gi",
          ),
          nextKey: new RegExp(t.nextKeyOrEscaped, "iy"),
          valueWithWhitespace: new RegExp(`\\\\*["']|${t.authScheme}`, "iy"),
          skipsStrays: !0,
        };
      },
      (e) => e.roomForEscapedKeys,
    ),
  };
  sensitiveKeyWord = new T(
    (e) => new RegExp(P(e).sensitiveKeyWord, "i"),
    () => {
      return;
    },
  );
  needs = null;
  tokenNeeds = null;
  resultCache = new Map();
  mayHoldSecret(e) {
    return ((this.needs ??= tt([...ee, ...cn])), nt(this.needs, e));
  }
  mayHoldToken(e) {
    return (
      (this.tokenNeeds ??= tt(ee.filter((t) => t.confidence === "high"))), nt(this.tokenNeeds, e)
    );
  }
  scan(e) {
    this.testRules ??= z(!1);
    let t = [];
    for (let n of this.testRules)
      if (n.confidence === "high" && n.prefilter?.test(e) !== !1 && n.regexFor(e).test(e))
        t.push({
          ruleId: n.id,
          label: n.id
            .split("-")
            .map((s) => Kn[s] ?? Ns(s))
            .join(" "),
        });
    if (jt(e)) t.push({ ruleId: "private-key", label: "Private Key" });
    return t;
  }
  redactContext(e, t = !1) {
    this.redactRules ??= z(!0);
    let n = tmo(e);
    for (let s of this.redactRules)
      if (s.confidence === "low" && ge(s, t, n)) n = n.replace(s.regexFor(n), J);
    return n;
  }
  redactTokens(e) {
    this.redactRules ??= z(!0);
    let t = e;
    for (let n of this.redactRules)
      if (n.confidence === "high" && n.prefilter?.test(t) !== !1) t = t.replace(n.regexFor(t), J);
    return t;
  }
  trackedByRules(e, t = !1) {
    return this.trackedTokens(this.trackedContext(e, t));
  }
  trackedContext(e, t = !1) {
    let n = G(
      Oe(e),
      dt(e).map(({ start: s, end: r }) => [s, r, "[REDACTED]"]),
    );
    return this.trackedRules(n, "low", t);
  }
  redactOnlyRules(e) {
    this.redactRules ??= z(!0);
    let t = e;
    for (let n of this.redactRules)
      if (n.redactOnly === !0 && ge(n, !0, t)) t = t.replace(n.regexFor(t), J);
    return t;
  }
  trackedTokens(e) {
    return this.trackedRules(e, "high");
  }
  trackedRules(e, t, n = !1) {
    this.redactRules ??= z(!0);
    let s = e;
    for (let r of this.redactRules)
      if (r.confidence === t && ge(r, n, s.text)) {
        let i = r.regexFor(s.text);
        (i.lastIndex = 0), (s = De(s, i, en));
      }
    return s;
  }
  redactWithUrlRanges(e) {
    let t = te(e, this.keyScans);
    if (t.length > 0) return K(this.trackedByRules(e, !0), t).text;
    let n = this.redactContext(e, !0);
    return this.mayHoldToken(n) ? this.redactTokens(n) : n;
  }
  redactTracked(e) {
    return K(this.trackedByRules(e, !0), te(e, this.keyScans));
  }
  redact(e) {
    if (!this.mayHoldSecret(e)) return e;
    let t = e.length <= rn;
    if (t) {
      let s = this.resultCache.get(e);
      if (s !== void 0) return s;
    }
    let n = this.redactWithUrlRanges(e);
    if (t) {
      if (this.resultCache.size >= on) rx(this.resultCache);
      this.resultCache.set(e, n);
    }
    return n;
  }
  redactForDisplay(e) {
    this.displayRules ??= Qt();
    let t = e;
    for (let n of this.displayRules) {
      if (n.confidence !== "high" || n.prefilter?.test(t) === !1) continue;
      t = t.replace(n.regexFor(t), gn);
    }
    return t;
  }
}
var y = new pt();
function xCt(e) {
  return y.scan(e);
}
var Aut = "[hidden for privacy]",
  mt = se({ reporter: void 0 }, (e) => {
    e.reporter = void 0;
  });
function PPd(e) {
  mt.reporter = e;
}
function CJe(e) {
  try {
    mt.reporter?.(e);
  } catch {}
}
function hln(e) {
  try {
    return y.redact(e);
  } catch (t) {
    CJe(t);
    return;
  }
}
function Ys(e) {
  return hln(e) ?? Aut;
}
function nee(e) {
  return y.redactTokens(y.redactContext(e));
}
var ln = /:\/\/\[REDACTED\](?=[.-])/g,
  st = "[REDACTED\uE000]";
function dKa(e) {
  let t = e.replaceAll("\uE000", "\uFFFD").replace(ln, `://${st}`);
  return y.redactTokens(y.redactContext(t).replaceAll(st, "[REDACTED]"));
}
function dfi(e) {
  return y.redactContext(e);
}
function IV(e) {
  return y.redactTokens(e);
}
var es = new RegExp(Ae),
  ts = new RegExp(Ae, "g");
var wGt = 16384;
function D6(e, t) {
  try {
    return un(e, t);
  } catch (n) {
    return (CJe(n), Aut);
  }
}
function un(e, t) {
  let n = te(e, y.keyScans);
  if (n.length === 0) return bt(y.redactContext(e, !0), t);
  let s = y.trackedContext(e, !0);
  for (let r = t + 2 * wGt; ; r *= 2) {
    if (s.text.length <= r) return K(y.trackedTokens(s), n).text;
    let i = y.trackedTokens(ce(s, 0, r)),
      o = i.text.length - wGt;
    if (o >= t) {
      let c = ne(i.text, o).length,
        l = K(ce(i, 0, c), n);
      if (l.text.length >= t) return l.text;
    }
  }
}
function OPd(e, t) {
  return bt(dfi(e), t);
}
var dn = /[$\x60|;&<>()\s]/,
  fn = /[/.@:~*?\\]/;
function gn(e, t) {
  let n = typeof t === "string" ? t : e;
  if (dn.test(n) || fn.test(n)) return e;
  return J(e, t);
}
function zz(e) {
  return y.redactForDisplay(e);
}
function MV(e, t = Ys) {
  if (typeof e === "string") return t(e);
  if (Array.isArray(e)) return e.map((n) => MV(n, t));
  if (e !== null && typeof e === "object") {
    let n = Object.create(null),
      s = Object.entries(e),
      r = t === Ys ? uKa(s.map(([i]) => i)) : void 0;
    for (let [i, [o, c]] of s.entries()) {
      let l = r ? r[i] : o;
      if (typeof c === "string") {
        if (t === Ys) {
          n[l] = cKa(o, c);
          continue;
        }
        let a = `${o}: `,
          u = t(a + c);
        n[l] = u === Aut ? Aut : u.startsWith(a) ? u.slice(a.length) : t(c);
      } else n[l] = MV(c, t);
    }
    return n;
  }
  return e;
}
function cKa(e, t) {
  try {
    return hn(e, t);
  } catch (n) {
    return (CJe(n), Aut);
  }
}
function hn(e, t) {
  let n = `${e}: `,
    s = n + t,
    r = te(s, y.keyScans);
  if (r.length === 0) {
    let l = y.redact(s);
    if (l.startsWith(n)) return l.slice(n.length);
    let a = nee(s);
    return a.startsWith(n) ? y.redactOnlyRules(a.slice(n.length)) : y.redact(t);
  }
  let i = [];
  for (let [l, a] of r) if (a > n.length) i.push([Math.max(l, n.length), a]);
  let o = y.trackedByRules(s, !0);
  if (o.text.startsWith(n)) return K(o, i).text.slice(n.length);
  let c = y.trackedByRules(s);
  return c.text.startsWith(n) ? y.redactOnlyRules(K(c, i).text.slice(n.length)) : y.redact(t);
}
function uKa(e, t = Ys) {
  let n = e.map((i) => t(i));
  if (n.every((i, o) => i === e[o])) return n;
  let s = new Set(n.filter((i, o) => i === e[o])),
    r = new Map();
  return n.map((i, o) => {
    if (i === e[o]) return i;
    let c = i,
      l = r.get(i) ?? 2;
    while (s.has(c)) (c = `${i} (${l})`), l++;
    return (r.set(i, l), s.add(c), c);
  });
}
function ftr(e) {
  let t = Object.create(null);
  for (let [n, s] of Object.entries(e)) t[n] = y.sensitiveKeyWord.for(n).test(n) ? "[REDACTED]" : s;
  return t;
}
var bO = "[redacted URL]";
function rt(e) {
  let t = S(e);
  if (!/%(?:40|3a|5c)/i.test(t)) return e;
  let n = /^(?:https?|wss?|ftp|file):/i.test(t);
  return t.replace(n ? /%(40|3a)/gi : /%(40|3a|5c)/gi, (s, r) =>
    String.fromCharCode(parseInt(r, 16)),
  );
}
function xe(e, t, n) {
  let s = t(e),
    r = rt(e);
  if (s === n || r === e) return s;
  return s !== null && rt(s) === t(r) ? s : n;
}
function ptr(e) {
  return xe(e, pn, null);
}
function pn(e) {
  try {
    let t = new URL(e);
    if (!t.host || ke(e) || Re(t) || _e(e, t) || At(e)) return null;
    return (
      (t.username = ""),
      (t.password = ""),
      (t.search = ""),
      (t.hash = ""),
      t.toString().replace(/\/$/, "")
    );
  } catch {
    return null;
  }
}
var fKa = /[@:]|\/\//;
function cfi(e) {
  let t = ptr(e);
  if (t === null) return null;
  let { protocol: n, host: s, pathname: r } = new URL(t);
  if (!fKa.test(r)) return t;
  let i = r
    .replace(/@/g, "%40")
    .replace(/:/g, "%3A")
    .replace(/\/{2,}/g, (o) => `/${Ac("%2F", o.length - 1)}`);
  return `${n}//${s}${i}`;
}
function bis(e) {
  let t = [],
    n = 0;
  for (let [s, r] of ht(ae(e))) t.push(e.slice(n, s), "[REDACTED]"), (n = r);
  return (
    t.push(e.slice(n)),
    t.join("").replace(/:\/\/[^/?#]*(@|%40)/g, (s, r) => (r === "@" ? "://" : "://[REDACTED]%40"))
  );
}
function hR(e) {
  return xe(e, X, bO);
}
function X(e) {
  if (!e) return e;
  if (ie(e) || yt(e) || ke(e)) return bO;
  try {
    let t = new URL(e);
    if (!t.host) throw TypeError("opaque");
    if (
      ((t.username !== "" || t.password !== "") &&
        `${t.pathname}${t.search}${t.hash}`.includes("@")) ||
      Re(t) ||
      _e(e, t)
    )
      return bO;
    return (
      (t.username = ""),
      (t.password = ""),
      (t.search = ""),
      (t.hash = ""),
      t.toString().replace(/\/$/, "")
    );
  } catch {
    let t = S(e),
      n = Te(t),
      s = t.slice(n),
      r = we(s),
      i = s.search(/[?#]/);
    if (r !== -1 && i !== -1 && i < r) return bO;
    let o = r === -1 ? s : s.slice(r + 1),
      c = o.search(/[?#]/);
    if (c !== -1 && o.includes("@", c) && (r !== -1 || !Cn(o, c, n !== 0))) return bO;
    let l = qe(qe(r === -1 ? t : t.slice(n + r + 1), "?"), "#"),
      a = l.lastIndexOf("@"),
      u = a === -1 ? l : l.slice(a + 1);
    return D(u) &&
      !D(t) &&
      !/^:\d+\/?$/.test(u.startsWith("[") ? u.slice(u.indexOf("]") + 1) : u.slice(u.indexOf(":")))
      ? bO
      : u;
  }
}
var be = /^(?:(?:file:\/\/)?[a-z]:(?:\\|\/(?!\/))|\\\\)/i;
function Ng(e) {
  return xe(e, mn, bO);
}
function mn(e) {
  if (ie(e) || ke(e)) return bO;
  if (be.test(e)) {
    let r = e.indexOf("?", e.startsWith("\\\\?\\") ? 4 : 0);
    return r === -1 ? e : e.slice(0, r);
  }
  if (yt(e) && !$n(e)) return bO;
  let t;
  try {
    t = new URL(e);
  } catch {
    return j(e, it(e) ? X(e) : e);
  }
  if (!t.host) return j(e, t.search || t.hash || it(e) ? X(e) : e);
  if (_e(e, t)) return bO;
  let n = t.username !== "" && Se(t.protocol.slice(0, -1)),
    s = t.username !== "" && !/^[^:]*:\//.test(S(e));
  return j(e, n || s || t.password || oe(t.username) || Re(t) || t.search || t.hash ? X(e) : e);
}
function gln(e) {
  return j(e, hR(e));
}
function RJe(e, t, n) {
  return t === "" || t === n ? e : e.split(t).join(n);
}
function fMe(e, t) {
  let n = typeof t === "string" || t === void 0 ? [t] : t;
  for (let s of n) {
    let r = En(s),
      i = s && r.length > 0 ? Ng(s) : "";
    for (let o of r) e = RJe(e, o, i);
  }
  return Ly(e);
}
function En(e) {
  if (!e || !xt.test(e) || Ng(e) === e) return [];
  let t = [e],
    n = Te(e),
    s = e.slice(n),
    r = s.indexOf("/");
  for (let i of new Set([s.indexOf("@"), we(s)]))
    if (n !== 0 && i !== -1 && (r === -1 || i < r)) t.push(e.slice(0, n) + s.slice(i + 1));
  return t;
}
function yn(e) {
  let t = S(e),
    n = Te(t),
    s = n !== 0,
    r = t.indexOf("#");
  if (t.includes("?") || (r !== -1 && (s || t.includes("@", r)))) return !0;
  let i = t.slice(n),
    o = we(i);
  if (o === -1) return !1;
  let c = t.slice(0, n - 3),
    l = /^(?:ftps?|wss?)$/i.test(c) ? i.slice(0, o).replace(/^[/\\]+/, "") : i.slice(0, o);
  return oe(l) || (s && (/https?$/i.test(c) || (!l.includes("/") && Se(c))));
}
var mtr = /:|%3a/i;
function Re(e) {
  return (
    !e.hostname.startsWith("[") &&
    /%3a/i.test(e.hostname) &&
    `${e.pathname}${e.search}${e.hash}`.includes("@")
  );
}
function oe(e) {
  return mtr.test(e);
}
function ke(e) {
  let t = S(e),
    n = t.indexOf(":"),
    s = n === -1 ? "" : t.slice(0, n);
  if (
    !/^[a-z][a-z0-9+.-]*$/i.test(s) ||
    !/(?:ssh|git\+ssh|ssh\+git|git|file)$/i.test(s) ||
    be.test(t)
  )
    return !1;
  let r = t.slice(n + 1),
    i = qe(r.slice(/^\/*/.exec(r)[0].length), "/"),
    o = i.search(/[?#]/);
  if (!(/%40/i.test(i) || (o !== -1 && i.includes("@", o)))) return !1;
  let c = i.replace(/%([0-9a-f]{2})/gi, (a, u) => String.fromCharCode(parseInt(u, 16))),
    l = c.lastIndexOf("@");
  return l !== -1 && c.slice(0, l).includes(":");
}
function D(e) {
  let t = e.indexOf(":"),
    n = e.indexOf("/");
  return t > 0 && !e.includes("://") && (n === -1 || t < n);
}
function j(e, t) {
  let n = (r, i) => {
    let o = S(r);
    return (
      An(r) ||
      (/^(?:ssh|git|git\+ssh|ssh\+git|file):\/\//i.test(o) &&
        i !== r &&
        !i.toLowerCase().startsWith(o.slice(0, o.indexOf("://") + 3).toLowerCase())) ||
      (D(r) && (xn(r) || /[\t\n\r]/.test(r) || bn(r, i)))
    );
  };
  return (t !== e && D(t) && !D(e)) || n(e, t) || n(t, t) ? bO : t;
}
function An(e) {
  let t = e.replace(/^[\u0000-\u0020]+/, ""),
    n = /^[a-z+\t\n\r]*:[\t\n\r]*\/[\t\n\r]*\//i.exec(t),
    s =
      n !== null && /^(?:ssh|git|git\+ssh|ssh\+git|file):\/\/$/i.test(n[0].replace(/[\t\n\r]/g, ""))
        ? n
        : null;
  if (!s && !D(e)) return !1;
  let r = s
      ? /^(?:[\w.~+-]+(?::[^@/?#%\s[\]]*)?@)?(?:\w(?:[\w.-]*\w)?|\[[\da-f]*:[\da-f.]*:[\da-f:.]*\])?(?::[\w~-]*)?(?:\/|$)/i
      : /^(?:[\w.~+-]+@)?(?:\w(?:[\w.-]*\w)?|\[[\da-f]*:[\da-f.]*:[\da-f:.]*\]):/i,
    i = s ? t.slice(s[0].length) : e,
    o = s ? i.slice(Math.max(i.indexOf("/"), 0)) : "";
  return !r.test(i) || /(?:@|%40)(?:\[|%5b)/i.test(o);
}
function xn(e) {
  try {
    return new URL(e).host !== "";
  } catch {
    return !1;
  }
}
function bn(e, t) {
  let n = S(e),
    s = n.indexOf(":"),
    r = n.slice(0, s);
  if (s <= 0 || /[/?#]/.test(r) || e.includes("://")) return !1;
  let i = r.lastIndexOf("@"),
    o = n.indexOf("@["),
    c = o !== -1 ? o + 1 : n.startsWith("[") ? 0 : -1,
    l = r.slice(i + 1);
  if (c !== -1) {
    let a = n.indexOf("]", c);
    if (c !== i + 1 || n[a + 1] !== ":" || /[/?#@\\]/.test(n.slice(c + 1, a))) return !0;
    l = n.slice(c, a + 1);
  }
  return t !== e && t !== bO && !t.startsWith(`${l}:`);
}
function it(e) {
  return yn(e) || Rn(e);
}
function Rn(e) {
  let t = e.replace(/^[\u0000-\u0020]+/, ""),
    n = t.indexOf("://");
  if (n !== -1 && /[?#]/.test(t)) return !0;
  let s = qe(n === -1 ? t : t.slice(n + 3), "/"),
    r = s.lastIndexOf("@");
  return r !== -1 && (oe(s.slice(0, r)) || (n !== -1 && Se(t.slice(0, n))));
}
function Se(e) {
  return !/^(?:ssh|git\+ssh|ssh\+git)$/i.test(e);
}
function S(e) {
  return e.replace(/^[\u0000-\u0020]+/, "").replace(/[\t\n\r]/g, "");
}
var re = "(^|[^a-z0-9+.-]|%[0-9a-f]{2})",
  kn = "https?|wss?|ftps?",
  Et = "ssh\\+git|git\\+ssh|ssh|git",
  Sn = new RegExp(
    `[a-z](?:[a-z0-9+.-]{1,31}:\\/+|:\\/\\/)|(?:https?|ftps?):(?!\\/)|${re}(?:wss?|file):(?!\\/)|${re}(?:${Et}):(?!\\/)(?=[^@/?#\\s]*?(?::|%3a))`,
    "i",
  );
function ie(e, { forDestination: t = !1 } = {}) {
  let n = S(e).replace(/\\/g, "/"),
    s = n.search(/[?#]/),
    r = s === -1 ? n : n.slice(0, s),
    i = (t ? /^[a-z][a-z0-9+.-]*:\/*/i.exec(r) : null) ?? /:\/+/.exec(r);
  if (!i) return !1;
  let o = i.index + i[0].length,
    c = (t ? Sn : /[a-z][a-z0-9+.-]{1,31}:\/+/i).exec(r.slice(o)),
    l = o + (c?.index ?? 0) + (c?.[0].length ?? 0);
  return c !== null && (n.includes("@", l) || /%40/i.test(qe(n.slice(l), "/")));
}
function yt(e) {
  let t = S(e);
  if (be.test(t) || /^file:/i.test(t)) return !1;
  return At(e);
}
function At(e) {
  let t = S(e),
    n = t.search(/[?#]/),
    r = (n === -1 ? t : t.slice(0, n)).indexOf("\\");
  return r !== -1 && t.includes("@", r);
}
function _n(e) {
  let t = S(e),
    n = /(?:ssh|git\+ssh|ssh\+git|git):\/\//i.exec(t);
  if (!n) return !1;
  let s = t
      .slice(n.index + n[0].length)
      .replace(/%40/gi, "@")
      .replace(/%5b/gi, "["),
    r = s.search(/[/?#]/);
  return r !== -1 && s.includes("@[", r);
}
function Tn(e, t) {
  if (!/^(?:ssh|git|git\+ssh|ssh\+git):$/i.test(t.protocol)) return !1;
  let n = ITe(S(e))?.host;
  return n !== void 0 && n.toLowerCase() !== emo(t.hostname).toLowerCase();
}
function _e(e, t) {
  return (
    ie(e, { forDestination: !0 }) ||
    ie(t.href, { forDestination: !0 }) ||
    _n(e) ||
    Tn(e, t) ||
    (t.protocol === "file:" && wn(e))
  );
}
function wn(e) {
  let t = S(e),
    n = t.search(/[?#]/),
    r = (n === -1 ? t : t.slice(0, n)).indexOf("\\"),
    i = t.lastIndexOf("@");
  return r !== -1 && i > r && /:|%3a/i.test(t.slice(r, i));
}
function $n(e) {
  return (
    /^[\w .+~@\\/-]*$/.test(e) &&
    !/\\(?:[^A-Za-z0-9@]|$)| $|\.[_~+]*\.|(?:^|\/)[_~+]*\.[_~+]*$/.test(e) &&
    !/(?:^|[^\\])@|@[^\\/ ]*(?:[/ ]|$)/.test(e)
  );
}
function Te(e) {
  let t = e.indexOf("://");
  return t !== -1 && /^[a-z][a-z0-9+.-]*$/i.test(e.slice(0, t)) ? t + 3 : 0;
}
function we(e) {
  let t = e.indexOf("@");
  if (t === -1) return -1;
  let n = e.search(/[?#]/);
  if (n !== -1 && n < t && e.lastIndexOf("/", n) !== -1) return -1;
  let s = e.indexOf("/", t);
  return e.lastIndexOf("@", s === -1 ? e.length : s);
}
function Cn(e, t, n) {
  let s = e.indexOf("/");
  if (s <= 0 || s > t) return !1;
  let r = e.slice(0, s).replace(/^\[[^\]]*\]/, "");
  return !oe(n ? r.replace(/:\d+$/, "") : r);
}
var In = /[a-z][a-z0-9+.-]{0,31}:\/\/[^\s'"`<>]+/gi,
  xt = /[\s'"`<>]/,
  IPd = "whitespace, quotes, backticks or angle brackets";
function MPd(e) {
  return /^https?:\/\//i.test(e) && !xt.test(e);
}
var On = /(^|[\s'"`<>])([^\s'"`<>]*(?:@|%40)[^\s'"`<>]*)/gi,
  Dn = new RegExp(`${re}(?:${kn}):(?!\\/\\/)|${re}(?:${Et}):(?!\\/\\/)`, "gi");
function Ln(e) {
  let t = e.toLowerCase(),
    n = Math.max(t.lastIndexOf("@"), t.lastIndexOf("%40"));
  for (let s of e.matchAll(Dn)) {
    let r = s.index + s[0].length;
    if (n < r) return -1;
    let i = s.index + (s[1] ?? s[2] ?? "").length;
    if (s[2] === void 0) return i;
    let o = t.indexOf(":", r),
      c = Math.min(o === -1 ? n : o, n);
    if ((o !== -1 && o < n) || t.slice(r, c).includes("%3a")) return i;
  }
  return -1;
}
function Ly(e) {
  if (!e) return e;
  return e
    .replace(In, (t) => Ng(t))
    .replace(On, (t, n, s) => {
      let r = Ln(s);
      return r === -1 ? n + s : n + s.slice(0, r) + Ng(s.slice(r));
    });
}
function ge(e, t, n) {
  return (t || e.redactOnly !== !0) && (e.prefilter === void 0 || e.prefilter.test(n));
}
function bt(e, t) {
  for (let n = t + 2 * wGt; ; n *= 2) {
    if (e.length <= n) return IV(e);
    let s = IV(e.slice(0, n)),
      r = s.length - wGt;
    if (r >= t) return ne(s, r);
  }
}
var Kn = {
  aws: "AWS",
  gcp: "GCP",
  api: "API",
  pat: "PAT",
  ad: "AD",
  tf: "TF",
  oauth: "OAuth",
  npm: "NPM",
  pypi: "PyPI",
  jwt: "JWT",
  ci: "CI",
  scim: "SCIM",
  github: "GitHub",
  gitlab: "GitLab",
  openai: "OpenAI",
  digitalocean: "DigitalOcean",
  huggingface: "HuggingFace",
  hashicorp: "HashiCorp",
  sendgrid: "SendGrid",
};
export {
  Doe,
  CCt,
  ITe,
  emo,
  aKa,
  CPd,
  rx,
  RCt,
  lKa,
  RPd,
  tmo,
  xPd,
  xCt,
  Aut,
  PPd,
  CJe,
  hln,
  Ys,
  nee,
  dKa,
  dfi,
  IV,
  wGt,
  D6,
  OPd,
  zz,
  MV,
  cKa,
  uKa,
  ftr,
  bO,
  ptr,
  fKa,
  cfi,
  bis,
  hR,
  Ng,
  gln,
  RJe,
  fMe,
  mtr,
  IPd,
  MPd,
  Ly,
};
