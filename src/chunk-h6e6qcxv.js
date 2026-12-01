// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { oy } from "/$bunfs/root/chunk-6w9kfknr.js";
var a = 120000,
  s = 600000;
function t3(n = process.env) {
  let e = n.BASH_DEFAULT_TIMEOUT_MS;
  if (e) {
    let t = oy(e);
    if (!isNaN(t) && t > 0) return t;
  }
  return a;
}
function _he(n = process.env) {
  let e = n.BASH_MAX_TIMEOUT_MS;
  if (e) {
    let t = oy(e);
    if (!isNaN(t) && t > 0) return Math.max(t, t3(n));
  }
  return Math.max(s, t3(n));
}
var ZKl = 1800000,
  cGs = 7200000;
function eVl(n) {
  return Math.min(Math.max(n, _he()), 2147483647);
}
function tVl(n, e) {
  return Math.max(n, t3(e));
}
function D9t(n, e) {
  return n !== void 0 && n > 0 ? e : void 0;
}
var i = 2000;
function xEn({
  requestedTimeoutMs: n,
  isMainAgent: e,
  canAutoBackground: t,
  subagentCapMs: o = 0,
  env: u = process.env,
}) {
  if (!t) return n;
  let r = e ? oy(u.CLAUDE_CODE_AUTO_BACKGROUND_TIMEOUT_MS) : o;
  if (isNaN(r) || r <= 0) return n;
  return Math.min(n, Math.max(r, i));
}
export { t3, _he, ZKl, cGs, eVl, tVl, D9t, xEn };
