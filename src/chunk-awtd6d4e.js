// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { fl, Dp, NZs, kn, V_, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { hH } from "/$bunfs/root/chunk-k7e28v9r.js";
var o = "tengu_toasty_zephyr";
function Aft() {
  if (
    ve() !== "firstParty" ||
    gt() ||
    hH() ||
    !V_() ||
    fl().source !== "claude.ai" ||
    !Dp() ||
    !NZs()
  )
    return null;
  let e = kn(),
    n = ct(e?.accountUuid),
    t = ct(e?.organizationUuid);
  return n === null || t === null
    ? null
    : { key: `${n}/${t}`, accountUuid: n, organizationUuid: t };
}
function pyo() {
  return (
    fl().source === "claude.ai" &&
    !gt() &&
    !hH() &&
    !NZs() &&
    mn().PRIVACY_CONSENTS_SCOPE_REGISTERED
  );
}
function aBe() {
  if (!S(o, !1)) return "accountSettings";
  return Aft() === null ? "claudeAi" : "consentService";
}
export { Aft, pyo, aBe };
