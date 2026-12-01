// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K_e } from "/$bunfs/root/chunk-6w9kfknr.js";
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { UN } from "/$bunfs/root/chunk-rcesre88.js";
import { Snn, clt, ri } from "/$bunfs/root/chunk-jcvt2azr.js";
import { jz } from "/$bunfs/root/chunk-16659z4r.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { ge, vd } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Lue, qL, YL, D7o, Fv } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { nIe } from "/$bunfs/root/chunk-aaeye8h9.js";
import { Whs } from "/$bunfs/root/chunk-d3yvr7v4.js";
import { C0r } from "/$bunfs/root/chunk-tqkpv8ja.js";
import { UEo } from "/$bunfs/root/chunk-e8hbtb7t.js";
import { smn } from "/$bunfs/root/chunk-f3j5yb6n.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var _Ti = {};
yo(_Ti, {
  default: () => _Ti,
  earlyCredentialsOf: () => pTi,
  hostProxyAuthConfigured: () => hTi,
  personProxyAuthHelper: () => mTi,
  proxyAgentsInstalled: () => gTi,
  sessionFactsRestored: () => kfn,
  signInRestored: () => yTi,
});
function pTi(e) {
  return e?.backend !== void 0 && K_e(e.configHome) ? UN(e?.backend) : void 0;
}
function mTi() {
  let e = ge("policySettings")?.proxyAuthHelper,
    t = Yt("userSettings") ? ge("userSettings")?.proxyAuthHelper : void 0;
  return {
    helper: e ?? t,
    fromProjectOrLocal:
      e === void 0 &&
      t !== void 0 &&
      (vd("projectSettings")?.proxyAuthHelper === t || vd("localSettings")?.proxyAuthHelper === t),
    trustAccepted: ri,
    sources: "personAndPolicy",
    startHelper: clt,
    readAsHelperStarts: Snn,
  };
}
var s = `a proxy helper set by this project is not run by this command
`;
function hTi() {
  let e = jz(),
    r =
      e &&
      Boolean(process.stderr.isTTY) &&
      (ge("projectSettings")?.proxyAuthHelper !== void 0 ||
        ge("localSettings")?.proxyAuthHelper !== void 0);
  if (e) D7o(mTi());
  if (r) process.stderr.write(s);
}
var p = "Error: the proxy setting named above is refused.";
function gTi() {
  let e = qL(),
    r = e !== void 0 && !YL(e.value);
  return (Fv(), r ? { reason: p, kind: "lasting" } : null);
}
function yTi(e) {
  let r = Boolean(process.stderr.isTTY) || !ye();
  return UEo(pTi(e), () => r);
}
async function kfn(e) {
  let r = await Promise.resolve()
      .then(smn)
      .then(() => Promise.all([nIe(), Lue()]))
      .then(C0r)
      .then(hTi)
      .then(() => yTi(e))
      .then(() => null, Whs),
    t = await Promise.resolve().then(gTi).catch(Whs);
  return r ?? t;
}
export { pTi, mTi, hTi, gTi, yTi, kfn, _Ti };
