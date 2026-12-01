// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Cf } from "/$bunfs/root/chunk-j1694q4f.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Mz } from "/$bunfs/root/chunk-dj981q8k.js";
import { EQ } from "/$bunfs/root/chunk-s65x7fs6.js";
import { _qs, M9 } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { Mi } from "/$bunfs/root/chunk-va6jkwmn.js";
function RS() {
  try {
    let o = Z(),
      r = o.organizationAsk,
      e =
        o.hookRegistrationsInFlight.size > 0 ||
        o.hookModulesAwaitTrust ||
        r.isHeld ||
        r.isCommandHeld ||
        r.isMarketplaceHeld ||
        r.heldReresolve !== null;
    return M9() || o.hooksRespawns.size > 0 || (e && EQ() && _qs());
  } catch (o) {
    return (i(H(o)), !0);
  }
}
function e6l() {
  let o = Z(),
    r = o.hookRegistrationsInFlight.size + o.hooksRespawns.size;
  return (o.hookRegistrationOwed || r > 0) && RS();
}
var GRe = (o, r, e) => {
  try {
    return r === void 0 || Mi(o, r, e) || Cf() !== void 0 || Mz() || RS();
  } catch {
    return !0;
  }
};
var sK = (o, r, e) => Mi(o, void 0, e) && GRe(o, r, e);
export { RS, e6l, GRe, sK };
