// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { Un } from "/$bunfs/root/chunk-b6qnje9k.js";
import { aon, uz, tO } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { fo, rp, Rt, sBt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Oye } from "/$bunfs/root/chunk-z2nt9qcx.js";
import { Cue } from "/$bunfs/root/chunk-tpyp1wbj.js";
import { vL } from "/$bunfs/root/chunk-c4k5fp14.js";
import { IHe } from "/$bunfs/root/chunk-2ebcsb2r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { hostname as i } from "os";
function HI() {
  return;
}
function h7t(e = Oye(), n) {
  if (HI() !== void 0) return !1;
  return IHe(e) || (n !== void 0 && n !== fo()?.accessToken && IHe(e, !0));
}
function u9() {
  let e = HI();
  if (e !== void 0) return e;
  if (!Un() || !Rt() || vL()) return;
  return Cue(fo())?.accessToken;
}
async function bN(e) {
  if (!(ae() && e !== void 0)) return u9();
  let n = HI();
  if (n !== void 0) return n;
  if (!Un() || !(await sBt(e)) || vL()) return;
  return Cue(await rp(e))?.accessToken;
}
function prt() {
  let e = u9();
  if (e === void 0 || HI() !== void 0) return e;
  return aon() ?? e;
}
async function mrt(e) {
  let n = await bN(e);
  if (n === void 0 || HI() !== void 0) return n;
  return (await uz()) ?? n;
}
async function fzs() {
  if (HI() !== void 0) return;
  if ((await uz()) === null) await uz();
}
async function kBo(e, n, r = !1) {
  if ((await tO(e, r ? "withheld" : "refused")) === "not_held") return;
  return mrt(n);
}
function oK() {
  return Oye() ?? mn().BASE_API_URL;
}
function g7t() {
  let e = process.env.CLAUDE_REMOTE_CONTROL_SESSION_NAME_PREFIX || i();
  return t(e) || "remote-control";
}
function t(e) {
  return e
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
export { HI, h7t, u9, bN, prt, mrt, fzs, kBo, oK, g7t };
