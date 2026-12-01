// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Cmo } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ph, tS } from "/$bunfs/root/chunk-16659z4r.js";
import { dae, GEt, Hdt, oM, wY } from "/$bunfs/root/chunk-3qwvswtn.js";
import { vc } from "/$bunfs/root/chunk-b6qnje9k.js";
import { pNa } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Wb } from "/$bunfs/root/chunk-qgt4bfek.js";
var i = null;
function Hud(n) {
  i = n;
}
function x6o() {
  return i?.credential() ?? null;
}
function Nud() {
  return i?.road() ?? "none_at_claim";
}
function Fud(n, e) {
  if (e === null) return "none_at_claim";
  let r = e.kind === "bearer",
    o = r ? "CLAUDE_CODE_OAUTH_TOKEN" : "ANTHROPIC_API_KEY",
    u = r ? "CLAUDE_CODE_OAUTH_TOKEN_FILE_DESCRIPTOR" : "CLAUDE_CODE_API_KEY_FILE_DESCRIPTOR";
  return t(n[o]) === void 0 ? (Cmo(u) ?? "none") : "env_var";
}
function $ud(n) {
  if (l(n)) {
    let a = t(Hdt(dae, "OAuth token")),
      s = t(Hdt(GEt, "API key"));
    if (a !== void 0 && s !== void 0) return null;
    return a === void 0 ? _(s) : { kind: "bearer", token: a };
  }
  let e = d(n, "CLAUDE_CODE_OAUTH_TOKEN_FILE_DESCRIPTOR"),
    r = d(n, "CLAUDE_CODE_API_KEY_FILE_DESCRIPTOR"),
    o = t(n.CLAUDE_CODE_OAUTH_TOKEN) ?? (e ? t(oM()) : void 0),
    u = t(n.ANTHROPIC_API_KEY) ?? (r ? t(wY()) : void 0);
  if (o !== void 0) return { kind: "bearer", token: o };
  if (u !== void 0) return { kind: "key", key: u };
  if (e || r) return null;
  let c = t(oM());
  if (c !== void 0) return { kind: "bearer", token: c };
  return _(t(wY()));
}
function zAa() {
  let n = i?.env();
  if (n === void 0) return "no_auth";
  if ([...Wb, "CLAUDE_CODE_USE_GATEWAY"].some((o) => Le(n[o]))) return "third_party_provider";
  let r = t(n.ANTHROPIC_BASE_URL);
  if (r !== void 0 && !vc(r)) return "custom_base_url";
  return x6o() === null ? "no_auth" : null;
}
function EIn() {
  let n = i?.env() ?? {};
  return pNa.some((e) => process.env[e] !== n[e]);
}
function Uud() {
  let n = i?.env();
  return n === void 0 || l(n) ? void 0 : t(n.CLAUDE_CODE_SUBSCRIPTION_TYPE);
}
function LYr() {
  let n = i?.env();
  return n === void 0 || l(n) ? void 0 : t(n.CLAUDE_CODE_ORGANIZATION_UUID);
}
function l(n) {
  return Ph() || tS() || d(n, "CLAUDE_CODE_CHILD_SESSION") || d(n, "CLAUDECODE");
}
function d(n, e) {
  return t(n[e]) !== void 0;
}
function _(n) {
  return n === void 0 ? null : { kind: "key", key: n };
}
function t(n) {
  let e = n?.trim() ?? "";
  return e === "" ? void 0 : e;
}
export { Hud, x6o, Nud, Fud, $ud, zAa, EIn, Uud, LYr };
