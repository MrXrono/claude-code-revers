// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { i2a } from "/$bunfs/root/chunk-c2tms4qc.js";
import { cut, bUe, $an, Pss, lMe, l2a } from "/$bunfs/root/chunk-7q9m1w1j.js";
var c = /\[(-?\d+\.\d+)\]/y,
  p = `
\r\u2028\u2029`;
function kk(n, t) {
  return bUe(n) ? void 0 : l(n, s(t, n));
}
function Z1a(n, t, e) {
  let o = $an(n) ? s(t, n) : [],
    r = Object(n);
  for (let u = 0; u < o.length && !bUe(r); u++) {
    let i = o[u];
    if (i2a(i)) break;
    if (u + 1 === o.length) l2a(r, i, e);
    else l2a(r, i, y(r[i], o[u + 1])), (r = Object(r)[i]);
  }
  return n;
}
function FQo(n, t) {
  if (bUe(n)) return !0;
  let e = [...s(t, n)],
    o = e.pop();
  if (o === void 0) return !0;
  if (
    e.includes("constructor") ||
    e.includes("prototype") ||
    ((o === "__proto__" || e.includes("__proto__")) && !Object.hasOwn(n, "__proto__"))
  )
    return !1;
  let r = n;
  for (let u of e) {
    if (bUe(r)) return !0;
    if (u === "__proto__" && !Object.hasOwn(r, u)) return !1;
    r = Object(r)[u];
  }
  return bUe(r) || delete Object(r)[o];
}
function ql(n, ...t) {
  let e = {};
  for (let o of bUe(n) ? [] : t.flat()) k(n, e, s(o, n));
  return e;
}
function hn(n, ...t) {
  if (bUe(n)) return {};
  let e = t.flat().map((r) => s(r, n)),
    o = a(Object(n));
  if (e.some((r) => r.length > 1)) o = d(o, new Map());
  for (let r of e.reverse()) FQo(o, r);
  return o;
}
function eja(n) {
  if (n && !/[[\]]/.test(n)) return n.split(".");
  let t = n.startsWith(".") ? [""] : [],
    e = 0;
  while (e < n.length) {
    let o = e;
    while (o < n.length && !h(n.charCodeAt(o))) o++;
    if (o > e) {
      t.push(n.slice(e, o)), (e = o);
      continue;
    }
    c.lastIndex = e;
    let r = n[e] === "[" && c.exec(n),
      u = O(n, e);
    if (r) t.push(r[1]), (e += r[0].length);
    else if (u >= 0) t.push(n.slice(e + 2, u).replace(/\\(.)/g, "$1")), (e = u + 2);
    else {
      let i = e + f(n, e);
      if (i > e && (i === n.length || f(n, i))) t.push("");
      e++;
    }
  }
  return t;
}
function y(n, t) {
  let e = /^(?:0|[1-9]\d*)$/.test(String(t)) && Number(t) < Number.MAX_SAFE_INTEGER;
  return $an(n) ? n : e ? [] : {};
}
function k(n, t, e) {
  let o = l(n, e);
  if (b(n, e)) Z1a(t, e, o);
}
function h(n) {
  return n === 46 || n === 91 || n === 93;
}
function f(n, t) {
  return n[t] === "." ? 1 : n.startsWith("[]", t) ? 2 : 0;
}
function O(n, t) {
  let e = n[t + 1];
  if (n[t] !== "[" || (e !== '"' && e !== "'")) return -1;
  let o = t + 2;
  while (o < n.length && n[o] !== e) {
    if (n[o] === "\\" && p.includes(n[++o] ?? "")) return -1;
    o++;
  }
  return n[o + 1] === "]" ? o : -1;
}
function s(n, t) {
  if (typeof n === "object" && n !== null)
    return n.map((e) => (typeof e === "object" ? String(e) : e));
  return typeof n !== "string" || !(n.includes(".") || /\[[^[\]]*\]/.test(n)) || n in Object(t)
    ? [n]
    : eja(n);
}
function l(n, t) {
  let e = t.length > 0 ? n : void 0;
  for (let o of t) {
    if (bUe(e)) return;
    e = Object(e)[o];
  }
  return e;
}
function b(n, t) {
  let e = n;
  for (let o of t) {
    if (bUe(e) || !(o in Object(e))) return !1;
    e = Object(e)[o];
  }
  return t.length > 0;
}
function a(n, t) {
  let e = {};
  t?.set(n, e);
  for (let o of Pss(n)) lMe(e, o, t ? d(n[o], t) : n[o]);
  return e;
}
function d(n, t) {
  return cut(n) ? (t.get(n) ?? a(Object(n), t)) : n;
}
export { kk, Z1a, FQo, ql, hn, eja };
