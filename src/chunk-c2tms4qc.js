// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pss, lMe } from "/$bunfs/root/chunk-7q9m1w1j.js";
function qn(n, r) {
  let e = Object(n),
    t = {};
  for (let o of Object.keys(e)) lMe(t, o, r(e[o], o, e));
  return t;
}
function xk(n, r) {
  let e = Object(n),
    t = {};
  for (let o of Object.keys(e)) {
    let i = e[o];
    lMe(t, r(i, o, e), i);
  }
  return t;
}
function io(n, r) {
  let e = Object(n),
    t = {};
  for (let o of Pss(n)) {
    let i = e[o];
    if (r(i, o) && !i2a(o)) t[o] = i;
  }
  return t;
}
function Hs(n, r) {
  return io(n, (e, t) => !r(e, t));
}
function Lxd(n, r) {
  return Object.fromEntries(n.map((e, t) => [e, r[t]]));
}
function i2a(n) {
  return n === "__proto__" || n === "constructor" || n === "prototype";
}
export { qn, xk, io, Hs, Lxd, i2a };
