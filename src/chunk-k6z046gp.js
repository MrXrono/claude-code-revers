// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { CW, IZ, RW, FXe, Rct, Zue } from "/$bunfs/root/chunk-dp4gr656.js";
import { HD, xBa, xAd, LIe, zuo } from "/$bunfs/root/chunk-bsm28qf6.js";
import { na } from "/$bunfs/root/chunk-afn48vcm.js";
var _ = [RW, CW, FXe],
  m = "cited",
  k = [...Rct, "system-reminder", m],
  l = !1;
var g = new Map();
function b(e, s) {
  let n = `${e} ${l}`,
    r = g.get(n);
  if (r === void 0) (r = LIe(s(), l ? xAd : "ungated")), g.set(n, r);
  return r;
}
var p;
function d() {
  return b("peer", () => [{ tags: _ }]);
}
function T() {
  return ((p ??= LIe([{ tags: [m] }])), p);
}
function cQo(e) {
  return d().neutralize(e);
}
function uQo(e) {
  return d().openerOffsets(e);
}
function _Ba(e) {
  return T().neutralize(e);
}
function Mli(e) {
  return T().openerOffsets(e);
}
function Qsn(e) {
  return _Ba(cQo(e));
}
function E() {
  return b("signal", () => [
    { tags: Zue.filter((e) => e !== IZ) },
    { tags: [IZ], tail: xBa },
    { tags: ["antml"], tail: ({ colon: e }) => `[${e}]` },
  ]);
}
function My(e) {
  return E().neutralize(e);
}
function JTd(e) {
  return E().openerOffsets(e);
}
var G = new RegExp(`[${HD.open}]`, "u");
function A(e) {
  return G.test(e) || e.includes("\\u");
}
var h = /^\s*(?:\{\s*["}]|\[\s*(?:["{[\]\d-]|true\b|false\b|null\b))/,
  N = new Map([
    ['"', '"'],
    ["\\", "\\"],
    ["/", "/"],
    ["b", "\b"],
    ["f", "\f"],
    [
      "n",
      `
`,
    ],
    ["r", "\r"],
    ["t", "\t"],
  ]);
function O(e, s) {
  let n = s,
    r = 1;
  while (r % 2 === 1) {
    if (((n = e.indexOf('"', n + 1)), n === -1)) return -1;
    r = 0;
    while (e.charCodeAt(n - r - 1) === 92) r++;
  }
  return n;
}
function F(e) {
  let s = [],
    n = e.indexOf('"');
  while (n !== -1) {
    let r = O(e, n);
    if (r === -1) {
      s.push([n + 1, e.length]);
      break;
    }
    s.push([n + 1, r]), (n = e.indexOf('"', r + 1));
  }
  return s;
}
function R(e) {
  if (h.test(e)) return !0;
  let s = e.search(/\S/),
    n = e[s] === '"' ? O(e, s) : -1;
  return n !== -1 && e.slice(n + 1).trim() === "";
}
function v(e, s, n) {
  let r = "",
    o = [],
    i = [];
  for (let t = s; t < n; ) {
    let c = e[t],
      a = 1;
    if (c === "\\" && t + 1 < n) {
      let u = N.get(e[t + 1]),
        f = e.slice(t + 2, t + 6);
      if (u !== void 0) (c = u), (a = 2);
      else if (e[t + 1] === "u" && t + 6 <= n && /^[0-9a-fA-F]{4}$/.test(f))
        (c = String.fromCharCode(parseInt(f, 16))), (a = 6);
    }
    (r += c), o.push(t), i.push(t + a), (t += a);
  }
  return { value: r, starts: o, ends: i };
}
function S(e) {
  return [...uQo(e), ...Mli(e)];
}
function M(e) {
  let s = new Map();
  for (let o of S(e)) s.set(o, { end: o + zuo(e, o), keepsOpener: e[o] === "<" });
  for (let [o, i] of F(e)) {
    if (!A(e.slice(o, i))) continue;
    let { value: t, starts: c, ends: a } = v(e, o, i);
    for (let u of S(t)) s.set(c[u], { end: a[u + zuo(t, u) - 1], keepsOpener: t[u] === "<" });
  }
  let n = "",
    r = 0;
  for (let o of [...s.keys()].sort((i, t) => i - t)) {
    let { end: i, keepsOpener: t } = na(s, o);
    (n += e.slice(r, t ? i : o) + (t ? "\\\\" : "<\\\\")), (r = i);
  }
  return n + e.slice(r);
}
function Zsn(e) {
  if (!A(e)) return e;
  return R(e) ? M(e) : Qsn(e);
}
export { cQo, uQo, _Ba, Mli, Qsn, My, JTd, Zsn };
