// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { iw } from "/$bunfs/root/chunk-jcvt2azr.js";
import { le, Wwa } from "/$bunfs/root/chunk-jzqawf6h.js";
import { Rqr, WSa } from "/$bunfs/root/chunk-vwzz30b6.js";
import { Zqr } from "/$bunfs/root/chunk-rn28h404.js";
var tYs = /^u_[A-Za-z0-9_]{1,62}$/,
  Eqr = /^[a-z_]{0,32}$/;
function Tqr(n, e) {
  return !(n === void 0 || n === null || n === "" || (n === "agent" && e === "assistant"));
}
function ane(n, e) {
  if (e.tokens.has(n)) return !0;
  return e.account !== void 0 && n.toLowerCase() === e.account;
}
async function p8e(n) {
  let { info: e } = Zqr(),
    r = (await iw(n)) === "store" ? e?.accountUuid?.toLowerCase() : void 0;
  return { account: r === "" ? void 0 : r, tokens: AFt() };
}
function Ait(n, e) {
  let r = e.account !== void 0 || e.tokens.size > 0,
    i = !1;
  for (let t of n)
    if (
      t.account === "unknown" ||
      t.role === "degraded" ||
      t.postedByArtifact === !0 ||
      !r ||
      (tYs.test(t.account) && e.tokens.size === 0)
    )
      i = !0;
    else if (!ane(t.account, e)) return "other";
  return i ? "unknown" : "own";
}
function c() {
  return Zqr().info?.accountUuid?.toLowerCase() ?? null;
}
var u = new Set();
function AFt() {
  let n = le(),
    e = n.ownPrincipalTokens;
  if (e.size === 0) return u;
  if (n.ownPrincipalTokenAccount !== c()) return (Wwa(n), u);
  let r = Rqr();
  for (let [i, t] of e) if (t !== d && t !== r) e.delete(i);
  return new Set(e.keys());
}
var d = "relay",
  l = f(() => o().regex(tYs));
async function Aod(n) {
  return (await WSa(n), AFt(), { epoch: le().ownPrincipalTokenEpoch, account: c(), bearer: Rqr() });
}
function Cod(n, e, r, i) {
  let t = le();
  if (t.ownPrincipalTokenEpoch !== e.epoch || c() !== e.account) return;
  let a =
    i === "relay"
      ? d
      : e.bearer !== null && Rqr() === e.bearer && r === e.bearer
        ? e.bearer
        : void 0;
  if (a === void 0) return;
  let s = l().safeParse(n);
  if (s.success) {
    if (t.ownPrincipalTokenAccount !== e.account)
      t.ownPrincipalTokens.clear(), (t.ownPrincipalTokenAccount = e.account);
    t.ownPrincipalTokens.set(s.data, a);
  }
}
export { tYs, Eqr, Tqr, ane, p8e, Ait, AFt, Aod, Cod };
