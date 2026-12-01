// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { rl } from "/$bunfs/root/chunk-16659z4r.js";
import { Rl } from "/$bunfs/root/chunk-c966y96e.js";
import { AsyncLocalStorage as C } from "async_hooks";
var u = String.raw`(\d\d:\d\d)(:\d\d)?(?:\.\d{1,9})?`,
  E = String.raw`(?:GMT|UTC?|Z|(?:GMT|UTC)?([+-][01]\d):?([0-5]\d))`,
  R = new RegExp(
    String.raw`^${"(?:[a-z]{3,9},? *)?"}(\d\d?)[ -]([a-z]{3})[a-z]{0,6}[ -](\d\d(?:\d\d)?) +${u} +${E}$`,
    "i",
  ),
  _ = new RegExp(
    String.raw`^${"(?:[a-z]{3,9},? *)?"}([a-z]{3}) (\d\d?) (\d{4}) ${u} ${E}(?: \(.*\))?$`,
    "i",
  ),
  A = /^[a-z]{3,9} ([a-z]{3} +\d\d?) (\d\d:\d\d:\d\d)(?: GMT| UTC)? (\d{4})(?: GMT)?$/i,
  N = /^(\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d{1,9})?)?)(?:Z|([+-][01]\d):?([0-5]\d))$/i;
function p(e) {
  let t = R.exec(e) ?? _.exec(e);
  if (t) {
    let [, d, i, s, a, f, T, l] = t;
    return Date.parse(`${d} ${i} ${s} ${a}${f ?? ":00"} GMT${T ?? "+00"}${l ?? "00"}`);
  }
  let n = N.exec(e);
  if (n) return Date.parse(`${n[1]?.toUpperCase()}${n[2] ?? "+00"}:${n[3] ?? "00"}`);
  let r = A.exec(e);
  return r ? Date.parse(`${r[1]} ${r[3]} ${r[2]} GMT`) : NaN;
}
function T7o(e) {
  return typeof e === "string" && e.length <= 100 && /^[ \t]*\d+(\.\d+)?[ \t]*$/.test(e)
    ? Number(e) * 1000
    : void 0;
}
function hh(e, t = Date.now()) {
  if (typeof e !== "string" || e.length > 100) return;
  let n = p(e.replace(/^[ \t]+|[ \t]+$/g, ""));
  return n > t ? n - t : T7o(e);
}
function oXe(e) {
  let t = parseInt(e ?? "", 10);
  return Number.isNaN(t) ? void 0 : t * 1000;
}
var S = 500,
  z1t = 0.25,
  o = new C();
function Gkd(e, t = {}) {
  return o.run(t, e);
}
function lEe(e, ...t) {
  return o.exit(e, ...t);
}
function zkd(e, ...t) {
  return e(...t);
}
function Uye() {
  return o.getStore() !== void 0;
}
function Kkd() {
  let e = o.getStore();
  if (e !== void 0) e.modelCallRefused = !0;
}
function y0n() {
  let e = o.getStore();
  if (e !== void 0) e.modelCallHeldBack = !0;
}
function Vkd() {
  let e = o.getStore();
  if (e !== void 0) e.heldBackByOwnerCheck = !0;
}
function pH(e, t, n = 32000, r = Math.random, d = S) {
  let i = Math.round(
      Rl({
        attempt: e,
        baseMs: d,
        capMs: n,
        jitter: { kind: "proportional", ratio: z1t },
        random: r,
      }),
    ),
    s = oXe(t);
  if (s === void 0) return i;
  let a = Uye() ? 0 : r() * z1t;
  return Math.max(Math.round(s * (1 + a)), i);
}
var c = [
    ["refused", ["ECONNREFUSED", "ConnectionRefused"]],
    ["unresolved", ["ENOTFOUND", "EAI_AGAIN"]],
    ["unreachable", ["ENETUNREACH", "ENETDOWN", "EHOSTUNREACH", "EHOSTDOWN", "FailedToOpenSocket"]],
    ["proxyRefused", ["ERR_PROXY_TUNNEL"]],
    [
      "closed",
      [
        "ECONNRESET",
        "EPIPE",
        "ConnectionClosed",
        "ERR_SOCKET_CLOSED",
        "UND_ERR_SOCKET",
        "Malformed_HTTP_Response",
      ],
    ],
    ["timeout", ["ETIMEDOUT", "ECONNABORTED"]],
    ["aborted", ["ABORT_ERR", "ERR_CANCELED"]],
    [
      "certificate",
      [
        "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
        "UNABLE_TO_GET_ISSUER_CERT",
        "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
        "CERT_SIGNATURE_FAILURE",
        "CERT_NOT_YET_VALID",
        "CERT_HAS_EXPIRED",
        "CERT_REVOKED",
        "CERT_REJECTED",
        "CERT_UNTRUSTED",
        "DEPTH_ZERO_SELF_SIGNED_CERT",
        "SELF_SIGNED_CERT_IN_CHAIN",
        "CERT_CHAIN_TOO_LONG",
        "PATH_LENGTH_EXCEEDED",
        "ERR_TLS_CERT_ALTNAME_INVALID",
        "HOSTNAME_MISMATCH",
        "PERMITTED_VIOLATION",
        "EXCLUDED_VIOLATION",
        "NAME_CONSTRAINTS_WITHOUT_SANS",
        "UNSUPPORTED_CONSTRAINT_TYPE",
      ],
    ],
  ],
  O = new Map(c.flatMap(([e, t]) => t.map((n) => [n, e])));
function gZ(e) {
  if (typeof e !== "string") return "other";
  let t = O.get(e);
  if (t !== void 0) return t;
  if (/^(ERR_TLS_|ERR_SSL_|EPROTO$)/.test(e)) return "tls";
  return e.startsWith("HPE_") ? "protocol" : "other";
}
function Cri(e) {
  return c.flatMap(([t, n]) => (e.includes(t) ? n : []));
}
function nZr(e) {
  return gZ(e) === "closed";
}
function dEe(e) {
  return gZ(e) === "timeout";
}
function qkd(e) {
  return gZ(e) === "certificate";
}
function wrn(e, t = []) {
  let n = gZ(e);
  return (
    n === "refused" ||
    n === "closed" ||
    n === "timeout" ||
    e === "EAI_AGAIN" ||
    t.some((r) => r === n)
  );
}
function _0n(e, t) {
  return e === "CERT_SIGNATURE_FAILURE" || /certificate signature failure/i.test(t);
}
function brn() {
  return `After a CA renewal, this can mean that this computer trusts two CA certificates with the same name but different keys, and the server's certificates don't say which key signed them. ${rl() ? "Ask your IT team to re-issue the certificates with authority key identifiers, or, if only one of the two CAs still signs your servers' certificates, to trust only that one in this computer's certificate store and the CA file that your organization configured." : "Have the certificates re-issued with authority key identifiers, or, if only one of the two CAs still signs your servers' certificates, trust only that one in the system certificate store and the NODE_EXTRA_CA_CERTS file."} If no CA was renewed, don't work around this error, because it can also mean that something on the network changed the connection.`;
}
export {
  T7o,
  hh,
  oXe,
  z1t,
  Gkd,
  lEe,
  zkd,
  Uye,
  Kkd,
  y0n,
  Vkd,
  pH,
  gZ,
  Cri,
  nZr,
  dEe,
  qkd,
  wrn,
  _0n,
  brn,
};
