// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ff } from "/$bunfs/root/chunk-2k2hej3w.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Ru } from "/$bunfs/root/chunk-16659z4r.js";
import { nd } from "/$bunfs/root/chunk-km97xqf9.js";
import { zx } from "/$bunfs/root/chunk-3az1ma9k.js";
import { Zjo } from "/$bunfs/root/chunk-nb5tkh7r.js";
import {
  mwt,
  hwt,
  A7l,
  C7l,
  XHt,
  GXt,
  xGr,
  Qca,
  x7l,
  O7l,
  zXt,
} from "/$bunfs/root/chunk-5x3sy33y.js";
import { mla, kGe, sXt } from "/$bunfs/root/chunk-6h1wc1zb.js";
import { fB } from "/$bunfs/root/chunk-ffap63rg.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { R_ } from "/$bunfs/root/chunk-5pa5wwth.js";
import { k, De } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { inspect as q } from "util";
var M = "tengu_rustling_juggling_acorn";
function mAn() {
  return X(M, { safe: !1 });
}
function xjr(e) {
  if (
    e.type !== "http" ||
    nd(e) ||
    fB() ||
    !(e.scope === "local" || e.scope === "user") ||
    !URL.canParse(e.url)
  )
    return;
  let n = new URL(e.url);
  return (n.protocol === "https:" || (n.protocol === "http:" && R_(n.hostname))) &&
    n.username === "" &&
    n.password === "" &&
    !zx(n.href)
    ? n
    : void 0;
}
var H = new W(() => new Map());
function fla() {
  return H.of(F().host);
}
function oYl(e, n) {
  let r = xjr(n)?.href;
  if (r === void 0) return e;
  return async (t, o) => {
    let i = await (e ?? fetch)(t, o);
    if (o?.method === "POST" && String(t) === r && mAn()) {
      let d = fla();
      if (i.redirected) d.set(r, i.url);
      else d.delete(r);
    }
    return i;
  };
}
import { inspect as j } from "util";
class b {
  withCredential;
  underServer;
  #e;
  #n;
  constructor(e, n, r, t) {
    this.withCredential = r;
    this.underServer = t;
    (this.#e = e), (this.#n = n);
  }
  reveal() {
    return { url: this.#e, headers: this.#n };
  }
  isIn(e) {
    return [this.#e, ...Object.values(this.#n)].some((n) => n !== "" && e.includes(n));
  }
  toString() {
    return "[file link hidden]";
  }
  toJSON() {
    return "[file link hidden]";
  }
  [j.custom]() {
    return "[file link hidden]";
  }
}
var I = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/,
  G = /^(?:[\x21-\x7e\x80-\xff](?:[\t\x20-\x7e\x80-\xff]*[\x21-\x7e\x80-\xff])?)?$/,
  B = /^(?:\/(?!\.{1,2}(?:\/|$))[A-Za-z0-9._~-]+)+$/,
  P = /^https:\/\/[^\s\\/?#@]+(?:[/?#][^\s\\]*)?$/i,
  z = new Set([
    "accept-charset",
    "accept-encoding",
    "access-control-request-headers",
    "access-control-request-method",
    "access-control-request-private-network",
    "authorization",
    "connection",
    "content-length",
    "cookie",
    "cookie2",
    "date",
    "dnt",
    "expect",
    "host",
    "keep-alive",
    "origin",
    "referer",
    "set-cookie",
    "te",
    "trailer",
    "transfer-encoding",
    "upgrade",
    "via",
  ]),
  K = /^x-(?:http-)?method(?:-override)?$/,
  V = /\b(?:connect|trace|track)\b/i,
  Z =
    /^(?:forwarded|x-original-url|x-rewrite-url|x-http-method|x-http-method-override|x-method-override|x-forwarded-.*)$/;
function E(e, n, r = n) {
  let t = URL.parse(n)?.origin,
    o = URL.parse(r);
  if (t === void 0 || o === null) return;
  let i,
    d = typeof e.path === "string";
  if (typeof e.path === "string") {
    if (
      !B.test(e.path) ||
      o.username !== "" ||
      o.password !== "" ||
      (o.protocol !== "https:" && !R_(o.hostname))
    )
      return;
    let u = `${o.pathname.replace(/\/+$/, "")}${e.path}`;
    if (((i = new URL(o.href)), (i.pathname = u), (i.hash = ""), i.pathname !== u)) return;
  } else if (
    ((i = typeof e.url === "string" && P.test(e.url) ? URL.parse(e.url) : null), i === null)
  )
    return;
  let f = i.origin === t;
  if (e.credentials === "include" && !d && !f) return;
  let l = e.credentials === "include" && f;
  if (e.headers !== void 0 && !k(e.headers)) return;
  let s = {};
  for (let [u, a] of Object.entries(e.headers ?? {})) {
    if (a === null) continue;
    let c = u.toLowerCase();
    if (
      typeof a !== "string" ||
      (K.test(c) && V.test(a)) ||
      !I.test(u) ||
      !G.test(a) ||
      z.has(c) ||
      c.startsWith("proxy-") ||
      c.startsWith("sec-") ||
      ((d || l) && Z.test(c)) ||
      Object.hasOwn(s, c)
    )
      return;
    s[c] = a;
  }
  return new b(i.href, s, l, d && f);
}
class R {
  #e;
  constructor(e) {
    this.#e = e;
  }
  reveal() {
    return this.#e;
  }
  isIn(e) {
    return e.includes(this.#e);
  }
  toString() {
    return "[download token hidden]";
  }
  toJSON() {
    return "[download token hidden]";
  }
  [q.custom]() {
    return "[download token hidden]";
  }
}
function rYl(e, n) {
  let r = k(e) ? e[mwt] : void 0,
    t = k(r) ? r.downloads : void 0;
  if (!Array.isArray(t)) return [];
  let o = n.via === "direct" || n.via === "ccr-save" || x7l(n.connectorId) !== void 0,
    i = n.via === "ccr-save" ? Qca : xGr,
    d = [];
  for (let [f, l] of t.entries()) {
    if (d.length > i) break;
    if (!k(l)) continue;
    let s = w(l),
      u = s.size,
      a = {
        position: d.length + 1,
        name:
          typeof s.name !== "string"
            ? ""
            : t.length > Qca + 1
              ? s.name.slice(-te).replace(/^[\uDC00-\uDFFF]/, "")
              : s.name,
        title: void 0,
        mimeType: typeof s.mimeType === "string" ? s.mimeType : void 0,
        size: typeof u === "number" ? u : void 0,
        refusal: void 0,
        token: void 0,
        sha256Hex: void 0,
        ...(n.via === "ccr-save" && { saveRoute: n.mcpUrl }),
      },
      c = k(s.digest) ? w(s.digest) : s.digest,
      O =
        k(c) &&
        c.algorithm === "sha-256" &&
        typeof c.value === "string" &&
        /^[A-Za-z0-9_-]{43}$/.test(c.value)
          ? Buffer.from(c.value, "base64url").toString("hex")
          : void 0,
      p = typeof s.expiresAt === "string" ? Zjo(s.expiresAt) : void 0,
      h = k(s.headers) ? Object.entries(w(s.headers)) : [],
      [C, m] = h.length === 1 && h[0] !== void 0 ? h[0] : ["", void 0],
      g = C.toLowerCase() === hwt && typeof m === "string" && C7l.test(m) ? m : void 0,
      _ = n.via === "direct" ? E(s, n.mcpUrl, n.redirectedTo) : void 0;
    if (a.position > i) (a.refusal = "over_result_cap"), (a.standsFor = U(t.slice(f), k));
    else if (
      Q(s, c) ||
      (s.mimeType !== void 0 && typeof s.mimeType !== "string") ||
      (s.name !== void 0 && typeof s.name !== "string") ||
      (s.url === void 0) === (s.path === void 0) ||
      (s.url !== void 0 && typeof s.url !== "string") ||
      (s.path !== void 0 && typeof s.path !== "string") ||
      (s.credentials !== "omit" && s.credentials !== "include") ||
      typeof u !== "number" ||
      !Number.isSafeInteger(u) ||
      u < 0 ||
      (c !== void 0 && O === void 0) ||
      (s.expiresAt !== void 0 && typeof s.expiresAt !== "string")
    )
      a.refusal = "target_unreadable";
    else if (u > (n.via === "claude-ai" || n.via === "desktop" ? XHt : GXt))
      a.refusal = "too_large";
    else if (p !== void 0 && p <= Date.now()) a.refusal = "expired";
    else if (
      n.via === "direct"
        ? _ === void 0
        : !o || s.path !== A7l || s.url !== void 0 || s.credentials !== "include" || g === void 0
    )
      a.refusal = n.via === "direct" ? "link_not_usable" : "not_the_relay_address";
    else if (s.mimeType === void 0) a.refusal = "no_file_type";
    else {
      if (_ !== void 0) a.direct = _;
      else if (g !== void 0) a.token = new R(g);
      if (((a.sha256Hex = O), p !== void 0)) a.expiresAt = p;
    }
    d.push(a);
  }
  return d;
}
var J = new Set([
    "name",
    "mimeType",
    "size",
    "digest",
    "url",
    "path",
    "headers",
    "credentials",
    "expiresAt",
    "_meta",
  ]),
  Y = new Set(["algorithm", "value", "_meta"]);
function Q(e, n) {
  return Object.keys(e).some((r) => !J.has(r)) || (k(n) && Object.keys(n).some((r) => !Y.has(r)));
}
function w(e) {
  let n = Object.create(null);
  for (let r of Object.keys(e)) if (e[r] !== null) n[r] = e[r];
  return n;
}
var SHt = /[\p{Cc}\p{Cf}\p{Co}\p{Cn}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}\p{Cs}]/gu,
  y = 80,
  A = 4096;
function sYl(e) {
  return e.replace(/\[([^[\]]*)\](?!\()|[[\]]/g, (n, r) => (r === void 0 ? "_" : n));
}
function Ebe(e) {
  let n = e;
  if (e.length > A) {
    let o = e.charCodeAt(A - 1),
      i = o >= 55296 && o <= 56319;
    n = e.slice(0, A - (i ? 1 : 0));
  }
  let r = n.replace(SHt, "").trim(),
    t = Array.from(r);
  return t.length > y || n.length < e.length ? `${t.slice(0, y).join("")}\u2026` : r;
}
var T = "/\\\\\u2215\u2216\u2571\u29F5\u29F8\u29F9\uFE68\uFF0F\uFF3C",
  ee = new RegExp(`[${T}\u2044]`),
  ne = new RegExp(`[${T}]`),
  wHt = 4096,
  te = 256,
  re = 128 * wHt,
  oe = 64 * wHt,
  ie = new RegExp(SHt.source, "u");
function hAn(e) {
  let n = e.length > wHt ? e.slice(-wHt).replace(/^[\uDC00-\uDFFF]/, "") : e,
    r =
      Ff(n.replace(SHt, "").split(ee).at(-1) ?? "")
        .split(ne)
        .at(-1) ?? "";
  return Ebe(r.replace(/^(?:[A-Za-z]:|[\s.\p{M}\u2800])+/u, ""));
}
function bHt(e) {
  let n = re,
    r = [e],
    t = new Set();
  for (let o = 0; o < r.length; o++) {
    let i = r[o];
    if (!De(i) || t.has(i)) continue;
    if ((t.add(i), !Array.isArray(i) && k(i._meta) && mwt in i._meta)) {
      if (typeof i.name === "string")
        (n -= Math.min(i.name.length, wHt)),
          (i.name = n < 0 ? "(name not read)" : hAn(i.name) || "(no name)");
      if (typeof i.title === "string") {
        n -= Math.min(i.title.length, wHt);
        let d = n < 0 ? "" : hAn(i.title);
        if (d) i.title = d;
        else delete i.title;
      }
    }
    for (let d of Array.isArray(i) ? i : Object.values(i)) r.push(d);
  }
}
function iYl(e) {
  if (e === void 0 || !(mwt in e)) return e;
  let n = {};
  for (let [r, t] of Object.entries(e)) if (r !== mwt) n[r] = t;
  return Object.keys(n).length === 0 ? void 0 : n;
}
function x(e) {
  let n = [e],
    r = new Set();
  while (n.length > 0) {
    let t = n.pop();
    if (typeof t !== "object" || t === null || r.has(t)) continue;
    if ((r.add(t), kGe(t))) {
      if (v(sXt(t) ?? "").length > 0) return !0;
      continue;
    }
    if (!Array.isArray(t) && Object.hasOwn(t, mwt)) {
      let o = k(t) ? t[mwt] : void 0;
      if (
        [o, ...(k(o) && Array.isArray(o.downloads) ? o.downloads : [])].some(
          (d) =>
            k(d) && k(d.headers) && Object.keys(d.headers).some((f) => f.toLowerCase() === hwt),
        )
      )
        return !0;
    }
    for (let o of Array.isArray(t) ? t : Object.values(t)) n.push(o);
  }
  return !1;
}
function pla(e) {
  return zXt() || x(e);
}
function Ote(e, n) {
  return (
    O7l(e) ||
    (e.type === "claudeai-proxy" && pla(n)) ||
    (e.type === "sdk" && Ru() && x(n)) ||
    (xjr(e) !== void 0 && mAn())
  );
}
function gAn(e, n) {
  if (Ote(e, n)) {
    let r = oe;
    for (let t of n)
      if (k(t) && k(t._meta) && mwt in t._meta)
        for (let o of ["name", "title"]) {
          let i = t[o];
          if (typeof i !== "string" || !ie.test(i)) continue;
          let d = new RegExp(SHt),
            f = 0;
          while (f <= r && d.exec(i) !== null) f++;
          r -= f;
          let l = r >= 0 ? i.replace(SHt, "") : void 0;
          if (l !== void 0 && l !== "") t[o] = l;
          else if (o === "name") t[o] = l === void 0 ? "(name not read)" : "(no name)";
          else delete t[o];
        }
    l3(n);
  }
}
function l3(e) {
  let n = [e],
    r = new Set();
  while (n.length > 0) {
    let t = n.pop();
    if (!De(t) || r.has(t)) continue;
    if ((r.add(t), Array.isArray(t))) {
      for (let i of t) n.push(i);
      continue;
    }
    delete t[mwt];
    let o = t._meta;
    if (k(o)) {
      let i = Object.keys(o);
      if (i.length === 1 && i[0] === mwt) delete o[mwt], delete t._meta;
    }
    if (kGe(t)) {
      let i = sXt(t),
        d = i === void 0 ? void 0 : le(i);
      if (d !== void 0) Object.assign(t, mla(d));
      continue;
    }
    for (let i of Object.values(t)) n.push(i);
  }
}
function Pjr(e) {
  return typeof e === "string" ? qe(e, ";").trim().toLowerCase() : "";
}
var D = '"[download token hidden]"',
  se = 34,
  de = 92,
  ae = 58;
function N(e, n) {
  let r = e.charCodeAt(n);
  return (
    r === 32 ||
    (r >= 9 && r <= 13) ||
    r === 160 ||
    r === 5760 ||
    (r >= 8192 && r <= 8202) ||
    r === 8232 ||
    r === 8233 ||
    r === 8239 ||
    r === 8287 ||
    r === 12288 ||
    r === 65279
  );
}
function S(e, n) {
  while (n < e.length && N(e, n)) n++;
  return n;
}
function L(e, n) {
  let r = e.indexOf('"', n + 1);
  while (r !== -1) {
    let t = 0;
    while (e.charCodeAt(r - 1 - t) === de) t++;
    if (t % 2 === 0) return r + 1;
    r = e.indexOf('"', r + 1);
  }
  return e.length;
}
var ce = {
  '"': '"',
  "\\": "\\",
  "/": "/",
  b: "\b",
  f: "\f",
  n: `
`,
  r: "\r",
  t: "\t",
};
function ue(e, n, r) {
  if (r - n < hwt.length) return !1;
  if (r - n === hwt.length) return e.slice(n, r).toLowerCase() === hwt;
  let t = "";
  for (let o = n; o < r; o++) {
    if (t.length > hwt.length) return !1;
    let i = e[o];
    if (i !== "\\") t += i;
    else if (e[o + 1] === "u" && /^[0-9A-Fa-f]{4}$/.test(e.slice(o + 2, o + 6)))
      (t += String.fromCharCode(parseInt(e.slice(o + 2, o + 6), 16))), (o += 5);
    else (t += ce[e[o + 1] ?? ""] ?? e[o + 1] ?? ""), (o += 1);
  }
  return t.toLowerCase() === hwt;
}
function fe(e, n) {
  let r = 0,
    t = n;
  while (t < e.length) {
    let o = e.charAt(t);
    if (o === '"') {
      t = L(e, t);
      continue;
    }
    if (o === "{" || o === "[") r++;
    else if (o === "}" || o === "]") {
      if (r === 0) break;
      r--;
    } else if (o === "," && r === 0) break;
    t++;
  }
  while (t > n && N(e, t - 1)) t--;
  return t;
}
function v(e) {
  let n = [],
    r = e.indexOf('"');
  while (r !== -1) {
    let t = L(e, r),
      o = t,
      i = S(e, t);
    if (e.charCodeAt(i) === ae && e.charCodeAt(t - 1) === se && t - 1 > r && ue(e, r + 1, t - 1)) {
      let d = S(e, i + 1);
      if (((o = fe(e, d)), o > d && e.slice(d, o) !== D)) n.push([d, o]);
    }
    r = o < e.length ? e.indexOf('"', o) : -1;
  }
  return n;
}
function le(e) {
  let n = v(e);
  if (n.length === 0) return;
  let r = [],
    t = 0;
  for (let [o, i] of n) r.push(e.slice(t, o), D), (t = i);
  return (r.push(e.slice(t)), r.join(""));
}
export { mAn, xjr, fla, oYl, rYl, SHt, sYl, Ebe, wHt, hAn, bHt, iYl, pla, Ote, gAn, l3, Pjr };
