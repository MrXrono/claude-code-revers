// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pl } from "/$bunfs/root/chunk-2tdrdvt9.js";
import { lVe, DTt } from "/$bunfs/root/chunk-h95cnm7g.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function eg(r) {
  if (!k(r)) return !1;
  let e = Object.getPrototypeOf(r);
  return e === null || e === Object.prototype || (!Pl(e) && Object.getPrototypeOf(e) === null);
}
function p(r, e, t) {
  if (typeof r !== "object" || !r || e.has(r)) return t;
  if (Pl(r)) return t;
  let o = (t?.depth ?? 0) + 1;
  if (o > lVe) throw RangeError(DTt);
  e.add(r);
  let n = Array.isArray(r);
  return n || eg(r) ? { node: r, keys: n ? [] : Object.keys(r), at: 0, depth: o, below: t } : t;
}
function dBa(r, e) {
  let t = p(r, e, void 0);
  while (t !== void 0) {
    let { node: o, keys: n, at: f } = t,
      i = Array.isArray(o);
    if (f < (i ? o : n).length) (t.at = f + 1), (t = p(i ? o[f] : o[n[f] ?? ""], e, t));
    else Object.freeze(o), (t = t.below);
  }
}
function q$e(r) {
  return (dBa(r, new Set()), r);
}
var Zts = /^\^?(?:\((?:\?:)?)?\^?\w+\$?(?:\|\^?\w+\$?)*\)?\$?$/;
export { eg, dBa, q$e, Zts };
