// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function r(n) {
  return n;
}
function w(n) {
  return r(n);
}
function p(n) {
  return r(n);
}
function me(n) {
  return n == null ? void 0 : r(n);
}
function Pi(n) {
  return r(String(n));
}
function xMe(n) {
  return n == null ? void 0 : r(String(n));
}
function wy(...n) {
  return r(n.join(""));
}
function Was(n) {
  return r(n.join(","));
}
function Gl(n) {
  return r([...n].sort().join(","));
}
function Ik(n, e) {
  return r(n.join(e ?? ","));
}
function ur(n) {
  return r(n);
}
function ZW(n, e) {
  return e ? ur(n) : void 0;
}
function $5a(n, e) {
  return n !== void 0 && e.includes(n) && /^[a-z0-9-]{1,64}$/.test(n) ? ur(n) : w("none");
}
function PMe(n, e) {
  return e ? ur(n) : w("custom");
}
function YTe(n) {
  return PMe(
    n.agentType,
    n.source === "built-in" || n.prefixedType?.endsWith(`:${n.agentType}`) === !0,
  );
}
function Gas(n, e) {
  return e ? ur(n) : w("third-party");
}
export { w, p, me, Pi, xMe, wy, Was, Gl, Ik, ur, ZW, $5a, PMe, YTe, Gas };
