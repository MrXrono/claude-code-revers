// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { HGt, $Je } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { k$e, zri, Kri } from "/$bunfs/root/chunk-3qwvswtn.js";
function t() {
  return zri({
    envVar: "CLAUDE_CODE_WEBSOCKET_AUTH_FILE_DESCRIPTOR",
    wellKnownPath: k$e,
    readPath: process.env.CLAUDE_SESSION_INGRESS_TOKEN_FILE ?? k$e,
    label: "token",
    fileLabel: "session ingress token",
    getCached: HGt,
    setCached: $Je,
    skipInReviewOrigin: !0,
  });
}
async function avd(e) {
  if (process.env.CLAUDE_CODE_SESSION_ACCESS_TOKEN) return;
  await Kri({
    envVar: "CLAUDE_CODE_WEBSOCKET_AUTH_FILE_DESCRIPTOR",
    wellKnownPath: k$e,
    readPath: process.env.CLAUDE_SESSION_INGRESS_TOKEN_FILE ?? k$e,
    label: "token",
    fileLabel: "session ingress token",
    getCached: HGt,
    setCached: $Je,
    credentials: e,
    skipInReviewOrigin: !0,
  });
}
function Df() {
  let e = process.env.CLAUDE_CODE_SESSION_ACCESS_TOKEN;
  if (e) return e;
  return t();
}
function hH() {
  return Df() !== null;
}
function foe() {
  let e = Df();
  if (!e) return {};
  if (e.startsWith("sk-ant-sid")) {
    let n = { Cookie: `sessionKey=${e}` },
      r = process.env.CLAUDE_CODE_ORGANIZATION_UUID;
    if (r) n["X-Organization-Uuid"] = r;
    return n;
  }
  return b$e(e);
}
function b$e(e) {
  return e ? { Authorization: `Bearer ${e}`, ...ZHa() } : {};
}
var uZr = "x-ccr-affinity-key";
function ZHa() {
  let e = s.CLAUDE_CODE_CCR_AFFINITY_KEY;
  return e ? { [uZr]: e } : {};
}
function fZr(e) {
  e.delete(uZr);
  let n = s.CLAUDE_CODE_CCR_AFFINITY_KEY;
  if (n) e.set(uZr, n);
}
function pZr(e) {
  s.set("CLAUDE_CODE_SESSION_ACCESS_TOKEN", e);
}
export { avd, Df, hH, foe, b$e, uZr, ZHa, fZr, pZr };
