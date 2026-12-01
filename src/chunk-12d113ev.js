// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
class o {
  wait = null;
  beginLockHold = null;
}
var t = new o();
class u {
  ownDeadlineMs = void 0;
  untilDeadline = null;
  exitBeganAtMs = null;
}
var n = se(new u(), (e) => {
  (e.ownDeadlineMs = void 0), (e.untilDeadline = null), (e.exitBeganAtMs = null);
});
function lZ(e = !0, i) {
  (n.ownDeadlineMs = i), (n.untilDeadline = e && n.untilDeadline !== !1);
}
function dLa() {
  return n.ownDeadlineMs;
}
function boi() {
  return n.untilDeadline === !0;
}
function Yon() {
  let e = boi();
  if (e) n.exitBeganAtMs ??= Date.now();
  return e;
}
function cLa() {
  let { exitBeganAtMs: e } = n;
  return e === null ? 0 : Date.now() - e;
}
function uLa(e, i) {
  let l = t.wait;
  return ((t.wait = e), (t.beginLockHold ??= i ?? null), l);
}
function fLa() {
  return t.beginLockHold?.() ?? (() => {});
}
async function E1t(e) {
  try {
    await t.wait?.(e);
  } catch {}
}
export { lZ, dLa, boi, Yon, cLa, uLa, fLa, E1t };
