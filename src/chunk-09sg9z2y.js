// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function Ac(t, n) {
  return t.repeat(Number.isFinite(n) && n > 0 ? n : 0);
}
function Wo(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Ns(t) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function P(t, n, e = n + "s") {
  return t === 1 ? n : e;
}
function TM(t) {
  let n = 0;
  for (let e = 0; e < t.length; e++) {
    let r = t.charCodeAt(e);
    if (r >= 55296 && r <= 56319 && e + 1 < t.length) {
      let i = t.charCodeAt(e + 1);
      if (i >= 56320 && i <= 57343) e++;
    }
    n++;
  }
  return n;
}
function Xa(t, n) {
  if (t.length <= n) return t;
  let e = [];
  for (let r of t) {
    if (e.length >= n) break;
    e.push(r);
  }
  return e.join("");
}
function ne(t, n) {
  if (n <= 0) return "";
  if (t.length <= n) return t;
  let e = t.slice(0, n),
    r = e.charCodeAt(n - 1);
  return OE(r >= 55296 && r <= 56319 ? e.slice(0, -1) : e);
}
function Sl(t, n) {
  if (n <= 0) return "";
  if (t.length <= n) return t;
  let e = t.slice(-n),
    r = e.charCodeAt(0);
  return OE(r >= 56320 && r <= 57343 ? e.slice(1) : e);
}
function SF(t, n, e, r) {
  if (t.length <= n + e) return t;
  let i = n > 0 ? ne(t, n) : "",
    o = e > 0 ? Sl(t, e) : "";
  return `${i}${r(t.length - i.length - o.length)}${o}`;
}
function OE(t) {
  if (typeof Buffer < "u") return Buffer.from(t, "utf16le").toString("utf16le");
  return E(t);
}
function E(t) {
  let e = [];
  for (let r = 0; r < t.length; r += 8192) {
    let i = Math.min(r + 8192, t.length),
      o = new Uint16Array(i - r);
    for (let u = r; u < i; u++) o[u - r] = t.charCodeAt(u);
    e.push(String.fromCharCode(...o));
  }
  return e.join("");
}
var y = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/,
  p = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g,
  f =
    typeof String.prototype.isWellFormed === "function"
      ? Function.prototype.call.bind(String.prototype.isWellFormed)
      : void 0,
  g =
    typeof String.prototype.toWellFormed === "function"
      ? Function.prototype.call.bind(String.prototype.toWellFormed)
      : void 0;
function Hf(t) {
  if (f) return f(t);
  return !y.test(t);
}
function Wl(t) {
  if (g) return g(t);
  return t.replace(p, "\uFFFD");
}
function Dw(t) {
  if (f && f(t)) return t;
  return t.replace(p, "");
}
function u$n(t) {
  return d(t, !1);
}
function Tln(t, n) {
  return d(t, !0, n);
}
function d(t, n, e) {
  let r = !1,
    i = [t];
  while (i.length > 0) {
    let o = i.pop();
    if (e !== void 0 && o !== null && typeof o === "object") {
      if (e.has(o)) continue;
      e.add(o);
    }
    if (Array.isArray(o))
      for (let u = 0; u < o.length; u++) {
        let s = o[u];
        if (typeof s === "string") {
          if (!Hf(s)) (o[u] = Wl(s)), (r = !0);
        } else if (s !== null && typeof s === "object") i.push(s);
      }
    else if (o !== null && typeof o === "object") {
      let u = o,
        s = Object.keys(u);
      for (let c of s) {
        let l = u[c];
        if (typeof l === "string") {
          if (!Hf(l)) (u[c] = Wl(l)), (r = !0);
        } else if (l !== null && typeof l === "object") i.push(l);
      }
      if (
        n &&
        !s.every(Hf) &&
        Object.isExtensible(u) &&
        s.every((c) => Object.getOwnPropertyDescriptor(u, c)?.configurable)
      ) {
        let c = Object.entries(u);
        for (let l of s) delete u[l];
        for (let [l, m] of c)
          Object.defineProperty(u, Wl(l), {
            value: m,
            writable: !0,
            enumerable: !0,
            configurable: !0,
          });
        r = !0;
      }
    }
  }
  return r;
}
function EGt(t, n) {
  let e = [t];
  while (e.length > 0) {
    let r = e.pop();
    if (Array.isArray(r))
      for (let i = 0; i < r.length; i++) {
        let o = r[i];
        if (typeof o === "string") {
          if (!Hf(o)) return !0;
        } else if (o !== null && typeof o === "object") e.push(o);
      }
    else if (r !== null && typeof r === "object") {
      let i = r;
      for (let o of Object.keys(i)) {
        if (!Hf(o)) return !0;
        let u = i[o];
        if (typeof u === "string") {
          if (!Hf(u)) return !0;
        } else if (u !== null && typeof u === "object" && n?.has(u) !== !0) e.push(u);
      }
    }
  }
  return !1;
}
function qe(t, n) {
  let e = t.indexOf(n);
  return e === -1 ? t : t.slice(0, e);
}
function W_e(t, n) {
  if (n.length === 0) return 0;
  let e = 0,
    r = t.indexOf(n);
  while (r !== -1) e++, (r = t.indexOf(n, r + n.length));
  return e;
}
function Cp(t, n) {
  let e = t.length;
  while (e > 0 && n.includes(t[e - 1])) e--;
  return t.slice(0, e);
}
function f$n(t) {
  let n = Math.max(
      t.lastIndexOf(`
`),
      t.lastIndexOf("\r"),
      t.lastIndexOf("\u2028"),
      t.lastIndexOf("\u2029"),
    ),
    e = t.indexOf(":", n + 1);
  return e === -1 ? t : t.slice(0, e);
}
function kT(t, n) {
  return t.startsWith(n) ? t.slice(n.length) : t;
}
function _h(t, n) {
  return t.endsWith(n) ? t.slice(0, t.length - n.length) : t;
}
var a = /^[\x00-\x7f]*$/;
function MCt(t, n) {
  let e = a.test(t);
  if (e !== a.test(n)) return e ? -1 : 1;
  if (e) return t.localeCompare(n);
  if (t === n) return 0;
  return t < n ? -1 : 1;
}
function dmo(t) {
  let n = t.search(/[.!?] |\n/);
  if (n === -1) return [t, ""];
  return t[n] ===
    `
`
    ? [t.slice(0, n), t.slice(n + 1)]
    : [t.slice(0, n + 1), t.slice(n + 1).trimStart()];
}
function Co(t) {
  return qe(
    t,
    `
`,
  );
}
function It(t, n, e = 0) {
  let r = 0,
    i = t.indexOf(n, e);
  while (i !== -1) r++, (i = t.indexOf(n, i + 1));
  return r;
}
function N6(t) {
  return t.replace(/[\uFF10-\uFF19]/g, (n) => String.fromCharCode(n.charCodeAt(0) - 65248));
}
function Jae(t) {
  return t.replaceAll("\u3000", " ");
}
var h = 33554432;
function _fi(t, n = ",", e = h) {
  let i = "";
  for (let o of t) {
    let u = i ? n : "",
      s = u + o;
    if (i.length + s.length <= e) i += s;
    else {
      let c = e - i.length - u.length - 14;
      if (c > 0) i += u + o.slice(0, c) + "...[truncated]";
      else i += "...[truncated]";
      return i;
    }
  }
  return i;
}
class ktr {
  maxSize;
  content = "";
  isTruncated = !1;
  totalBytesReceived = 0;
  constructor(t = h) {
    this.maxSize = t;
  }
  append(t) {
    let n = typeof t === "string" ? t : t.toString();
    if (
      ((this.totalBytesReceived += n.length),
      this.isTruncated && this.content.length >= this.maxSize)
    )
      return;
    if (this.content.length + n.length > this.maxSize) {
      let e = this.maxSize - this.content.length;
      if (e > 0) this.content += n.slice(0, e);
      this.isTruncated = !0;
    } else this.content += n;
  }
  toString() {
    if (!this.isTruncated) return this.content;
    let t = this.totalBytesReceived - this.maxSize,
      n = Math.round(t / 1024);
    return (
      this.content +
      `
... [output truncated - ${n}KB removed]`
    );
  }
  clear() {
    (this.content = ""), (this.isTruncated = !1), (this.totalBytesReceived = 0);
  }
  get length() {
    return this.content.length;
  }
  get truncated() {
    return this.isTruncated;
  }
  get totalBytes() {
    return this.totalBytesReceived;
  }
}
function Aln(t, n) {
  let e = t.split(`
`);
  if (e.length <= n) return t;
  return (
    e.slice(0, n).join(`
`) + "\u2026"
  );
}
function Cc(t, n) {
  if (t.length <= n) return t;
  let e = ne(t, n);
  return `${e}\u2026 [+${t.length - e.length} chars]`;
}
function SU(t, n) {
  if (t.length <= n) return t;
  let e = ne(t, n - 1),
    r = e.search(/\s\S*$/),
    i = r === -1 ? "" : e.slice(0, r).trimEnd();
  return `${i.length > n / 2 ? i : e.trimEnd()}\u2026`;
}
var F6 = /[\x00-\x08\x0E-\x1F\x7F-\x9F]/g,
  zW = /[\x00-\x1F\x7F-\x9F]/,
  p$n = /^(con|prn|aux|nul|com[0-9\u00B9\u00B2\u00B3]|lpt[0-9\u00B9\u00B2\u00B3])$/;
function mr(t) {
  return t.replace(F6, "").replace(/\s+/g, " ").trim();
}
var x = /[\t\n\v\f\r\u2028\u2029]/g,
  F = new RegExp(`${F6.source}|${x.source}`);
function TGt(t) {
  if (!F.test(t)) return t;
  return t.replace(F6, "").replace(x, " ");
}
function cA(t) {
  return t.replace(/[\p{Cc}\p{Cf}\p{Cs}\p{Default_Ignorable_Code_Point}\u2028\u2029]/gu, "");
}
var b =
  /[\u001B\u009B][[\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\d/#&.:=?%@~_]+)*|[a-zA-Z\d]+(?:;[-a-zA-Z\d/#&.:=?%@~_]*)*)?(?:\u0007|\u001B\u005C|\u009C))|(?:(?:\d{1,4}(?:;\d{0,4})*)?[\dA-PR-TZcf-nq-uy=><~]))/g;
function GS(t) {
  return Dw(t)
    .replace(b, "")
    .replace(/[\p{Cc}\p{Cf}\u2028\u2029]/gu, "");
}
function KW(t) {
  if (!/[\p{Cc}\p{Cf}\p{Default_Ignorable_Code_Point}\u2028\u2029]/gu.test(t)) return t;
  let e =
      /(^\u{1F3F4}\u{E0067}\u{E0062}(?:\u{E0065}\u{E006E}\u{E0067}|\u{E0073}\u{E0063}\u{E0074}|\u{E0077}\u{E006C}\u{E0073})\u{E007F}$|\p{Extended_Pictographic}(?:\uFE0E|[\uFE0F\u{1F3FB}-\u{1F3FF}]?(?:\u200D(?=\p{Extended_Pictographic}))?)|^[#*0-9]\uFE0F(?=\u20E3$))|[\p{Cc}\p{Cf}\p{Default_Ignorable_Code_Point}\u2028\u2029]/gu,
    r = "";
  for (let { segment: i } of new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(t))
    r += i.replace(e, (o, u) => {
      if (
        u !== void 0 ||
        o ===
          `
` ||
        o === "\t"
      )
        return o;
      let s = o.codePointAt(0) ?? 0;
      if (s === 27) return "\u241B";
      if (s < 32) return String.fromCodePoint(9216 + s);
      if (s === 127) return "\u2421";
      return `\\u{${s.toString(16).toUpperCase()}}`;
    });
  return r;
}
function Rp(t) {
  return KW(t).replace(/\n/g, "\u2424").replace(/\t/g, "\u2409");
}
function n8(t) {
  let n = GS(Co(t));
  return n.length > 200 ? `${ne(n, 200)}\u2026` : n;
}
function wU(t, n) {
  return ne(ul(t), n);
}
function ul(t) {
  return cA(mr(t.replace(b, ""))).trim();
}
var S = 8;
function EKa(t, n = 0) {
  if (typeof t === "string") return t;
  if (typeof t === "number" || typeof t === "boolean") return String(t);
  if (Array.isArray(t)) {
    if (n >= S) return;
    let e = [];
    for (let r of t) {
      let i = r === null || r === void 0 ? "" : EKa(r, n + 1);
      if (i === void 0) return;
      e.push(i);
    }
    return e.join(",");
  }
  return typeof t === "object" &&
    t !== null &&
    Object.getPrototypeOf(t) === Object.prototype &&
    !Object.hasOwn(t, "toString")
    ? "[object Object]"
    : void 0;
}
var Pis = 500;
function see(t, n) {
  if (t.length * 3 <= n) return t;
  let e = new TextEncoder(),
    r = new Uint8Array(Math.max(0, Math.min(n, 4194304))),
    i = 0,
    o = 0;
  while (o < t.length) {
    let u = n - i;
    if (u <= 0) break;
    let s = u < r.length ? r.subarray(0, u) : r,
      { read: c, written: l } = e.encodeInto(t.slice(o), s);
    if (c === 0) break;
    (o += c), (i += l);
  }
  return o >= t.length ? t : t.slice(0, o);
}
function DCt(t, n = "") {
  let e = (t.match(/`+/g) ?? []).reduce((i, o) => Math.max(i, o.length), 0),
    r = "`".repeat(Math.max(3, e + 1));
  return `${r}${n.replace(/[`\s].*$/s, "")}
${t}
${r}`;
}
var Cln = /(\u2026|\.\.\.)$/;
export {
  Ac,
  Wo,
  Ns,
  P,
  TM,
  Xa,
  ne,
  Sl,
  SF,
  OE,
  Hf,
  Wl,
  Dw,
  u$n,
  Tln,
  EGt,
  qe,
  W_e,
  Cp,
  f$n,
  kT,
  _h,
  MCt,
  dmo,
  Co,
  It,
  N6,
  Jae,
  _fi,
  ktr,
  Aln,
  Cc,
  SU,
  F6,
  zW,
  p$n,
  mr,
  TGt,
  cA,
  GS,
  KW,
  Rp,
  n8,
  wU,
  ul,
  EKa,
  Pis,
  see,
  DCt,
  Cln,
};
