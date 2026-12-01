// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { Bp, vM } from "/$bunfs/root/chunk-16659z4r.js";
import { ASa, u8e, ine, zxn } from "/$bunfs/root/chunk-51cgqxjk.js";
function Nto() {
  let n = Bp();
  return n ? { entrypoint: n.toLowerCase().slice(0, 64) } : {};
}
function x3s() {
  let n = ASa();
  return n && !vM() ? { session_id: n } : {};
}
var eSa = 3600000;
function KVr() {
  let n = le().sessionHintsRefusedAt;
  if (n !== void 0 && Date.now() - n < eSa) return {};
  return { ...Nto(), ...x3s() };
}
function VVr() {
  le().sessionHintsRefusedAt = Date.now();
}
var P3s = ["entrypoint", "session_id", "request_id"],
  u = new Set(P3s);
function qVr(n, s, i) {
  let o = P3s.filter((t) => i[t] !== void 0);
  if (n !== 400 || o.length === 0) return [];
  let e = ine(s);
  if (!u8e.test(e)) return [];
  let r = o.filter((t) => zxn(e, t));
  if (r.length > 0) return r;
  return Object.keys(i).some((t) => !u.has(t) && zxn(e, t)) ? [] : o;
}
function lKo(n) {
  return n.includes("entrypoint") || n.includes("session_id");
}
function Lnd(n) {
  let { entrypoint: s, session_id: i, request_id: o, ...e } = n;
  return e;
}
export { Nto, x3s, eSa, KVr, VVr, P3s, qVr, lKo, Lnd };
