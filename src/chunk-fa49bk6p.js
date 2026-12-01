// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Mn } from "/$bunfs/root/chunk-1fvrae1a.js";
import { nM, Y$, DLn } from "/$bunfs/root/chunk-mhm9rzvq.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
function d3a(n) {
  return n.replace(/^sk-ant-[a-z]+-/, "");
}
function eQe(n) {
  return Y$(n.replace(/^sk-ant-[a-z]+-/, ""));
}
function rls(n) {
  let e = n.replace(/^sk-ant-[a-z]+-/, ""),
    r = nM(e);
  if (!De(r)) return null;
  let t = r.act;
  if (!De(t)) return null;
  let o = t.email;
  return typeof o === "string" ? o : null;
}
function Dmi(n) {
  let e = n.replace(/^sk-ant-[a-z]+-/, ""),
    r = nM(e);
  if (!De(r)) return null;
  let t = r["ccr:spawn_session_id"];
  return typeof t === "string" && t.length > 0 ? t : null;
}
function c3a(n) {
  let e = nM(n.replace(/^sk-ant-[a-z]+-/, ""));
  return e === null || typeof e !== "object" || "ccr:spawn_session_id" in e;
}
function ddn(n) {
  return aUn(n) === "pool_spawn";
}
function aUn(n) {
  let e = nM(n.replace(/^sk-ant-[a-z]+-/, ""));
  return e !== null && typeof e === "object" && "ccr:role" in e ? e["ccr:role"] : void 0;
}
function u3a(n) {
  let e = ddn(n) ? nM(n.replace(/^sk-ant-[a-z]+-/, "")) : null;
  return e !== null && typeof e === "object" && "iat" in e && typeof e.iat === "number"
    ? e.iat
    : null;
}
async function f3a({ tokenState: n, refreshToken: e, adopt: r }) {
  throw Error("not available in this build");
}
function sls({ getAccessToken: n, onRefresh: e, label: r }) {
  return DLn({
    getAccessToken: n,
    onRefresh: e,
    label: r,
    maxFailures: 1 / 0,
    adaptiveBuffer: !0,
    rescheduleFromNewToken: !0,
    decodeExpiry: eQe,
    formatDelay: Mn,
  });
}
export { d3a, eQe, rls, Dmi, c3a, ddn, aUn, u3a, f3a, sls };
