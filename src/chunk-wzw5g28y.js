// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Wz } from "/$bunfs/root/chunk-16659z4r.js";
import { yi, Jt } from "/$bunfs/root/chunk-146dcaqz.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { UB } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ske, V9 } from "/$bunfs/root/chunk-vwzz30b6.js";
import { Kn } from "/$bunfs/root/chunk-tv3459zj.js";
function C3s(e) {
  return `This cloud session's network access follows the "Allow network egress" setting for Cowork in claude.ai, not an environment allowlist. To allow direct artifact reads here, an organization admin (or the user, on an individual plan) can turn that setting on and either allow all domains or add ${e} to its additional allowed domains.`;
}
class n {
  availability = () => !1;
  register(e) {
    this.availability = e;
  }
  isAvailable() {
    return this.availability();
  }
}
var R3s = new n();
function Dnd(e) {
  R3s.register(e);
}
function Z_a() {
  return R3s.isAvailable() ? `read it with the ${Jt} tool (action: "read", url)` : `${Kn} the url`;
}
function gNe() {
  let e = Z_a(),
    o = yi(),
    i = le().contentHostEgressDenied.has(o) && !(Ske() && !V9(UB)),
    t = o === "staging" ? "*.frame.staging.claudeusercontent.com" : "*.frame.claudeusercontent.com";
  return {
    readRemedy: e,
    forceAdvisory:
      " force:true discards that newer version \u2014 someone's save from the page itself, or another session's publish \u2014 so use it only when the user explicitly asks to overwrite.",
    contentReadsBlocked: i
      ? Wz()
        ? `The artifact content host is blocked from this session, so the live version can be neither read nor handed over here. ${C3s(t)} Tell the user, and publish again only once you can build on the live version.`
        : `This environment's network allowlist blocks the artifact content host, so the live version can be neither read nor handed over here until ${t} is added at environment settings \u2192 Code \u2192 Network access \u2192 Custom \u2192 Allowed domains. An admin can add the same entry to a shared environment from admin settings \u2192 Cloud environments; sessions that run in that environment get the access. Tell the user, and publish again only once you can build on the live version.`
      : null,
  };
}
export { C3s, R3s, Dnd, Z_a, gNe };
