// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye, yX, i8, Kr, hP } from "/$bunfs/root/chunk-j1694q4f.js";
import { Up, li, rTe, OWt, LZo, Vct, _Ga, hM, sX } from "/$bunfs/root/chunk-km97xqf9.js";
import { rsi, Gye, ge, vd, Mg, wZ, iF, xt, sIe } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Vie } from "/$bunfs/root/chunk-zym88kdd.js";
import { wHa, Bdo, g0n, aae } from "/$bunfs/root/chunk-nkhw0hes.js";
import { t1 } from "/$bunfs/root/chunk-crexascc.js";
function g(e) {
  return e?.forceLoginMethod === "gateway" ? e.forceLoginGatewayUrl : void 0;
}
function f() {
  return Mg() !== null || iF() || l();
}
function l() {
  return yX()?.forceLoginOrgUUID !== void 0 || i8();
}
function Qve() {
  {
    let e = g(ge("userSettings"));
    if (!e || f()) return;
    if (aae("gateway") !== void 0) return;
    return e;
  }
  return;
}
function tLn() {
  {
    let e = li(),
      n = y(e);
    if (e !== null && n !== void 0)
      return d(e, n) === void 0
        ? {
            url: n.url,
            organizationUuid: e,
            namedBy: "organization",
            keepsOrganizationSettings: !0,
          }
        : void 0;
    let i = e === null || sX() ? void 0 : OWt(e),
      t = Kr(),
      o = import.meta.require("/$bunfs/root/chunk-7vpgmbc8.js"),
      a =
        i !== void 0
          ? i === null || e === null
            ? void 0
            : { url: i, organizationUuid: e }
          : t?.organizationUuid !== void 0 &&
              o.readSignedInOrganizationUuid() === t.organizationUuid
            ? { url: t.url, organizationUuid: t.organizationUuid, fromSavedSignIn: !0 }
            : void 0,
      u = xt().forceLoginMethod;
    if (
      a === void 0 ||
      u === "claudeai" ||
      u === "console" ||
      t1() ||
      Q8o(a.url) ||
      s(Mg()) ||
      aae("gateway") !== void 0
    )
      return;
    return { ...a, namedBy: "organization" };
  }
  return;
}
function Rni() {
  {
    let e = `you are not signed in to your organization \xB7 Run ${hM()}`,
      n = li();
    if (n === null || sX()) return e;
    let i = rTe(n);
    if (i === void 0) {
      let o = Up();
      if (
        (o?.state === "failed" || o?.state === "stale_cache") &&
        o.failure.errorKind === "sign_in_off"
      )
        return Vie("sign_in_off");
      return "Claude Code could not get your organization's settings \xB7 Check your network and try again, or run /status in Claude Code for details";
    }
    if (i === null || !("identityProviderSignIn" in i))
      return "there is no sign-in through an identity provider that Claude Code can use on this computer \xB7 For details, start `claude` and run /status";
    let t = import.meta.require("/$bunfs/root/chunk-t9pqj9gr.js");
    return d(n, i) ?? t.gatewayIdpConnectionOf(i) ?? e;
  }
  return "";
}
function Hlo() {
  let e = Rni();
  return typeof e === "string" ? void 0 : e;
}
function y(e) {
  let n = e === null ? void 0 : rTe(e);
  return n && "gatewaySignIn" in n ? n : void 0;
}
function d(e, n) {
  let i = import.meta.require("/$bunfs/root/chunk-t9pqj9gr.js");
  if (i.activeHybridHelper("firstParty") !== n)
    return "this computer's settings send Claude Code's requests elsewhere \xB7 Run /status in Claude Code for details";
  if (sX()) return `your sign-in to your organization has ended \xB7 Run ${hM()}`;
  if (LZo(e))
    return "Claude Code could not use your organization's latest settings \xB7 Run /status in Claude Code for details";
  if (xt().forceLoginMethod === "console")
    return "a setting requires an Anthropic Console sign-in (forceLoginMethod) \xB7 Remove it, or ask your administrator";
  if (t1())
    return "this computer's managed settings require a sign-in at another gateway \xB7 Ask your IT administrator";
  if (s(Mg())) return "this computer's policy helper has not run yet \xB7 Start Claude Code again";
  return aae("firstParty") === void 0
    ? void 0
    : "this computer's managed settings don't allow the gateway's address (allowedProviders) \xB7 Ask your IT administrator";
}
var c =
    "Claude Code did not send this request. Your organization sends Claude Code's requests through its gateway, which you haven't signed in to \xB7 Run /login to sign in to it, or /status for details",
  h =
    "Claude Code did not send this request. Your organization sends Claude Code's requests through its gateway, which you haven't signed in to. That sign-in needs an interactive session: start `claude` in a terminal, run /login and sign in to the gateway. Then start Claude Code again.",
  p = `Claude Code did not send this request. Your organization sends Claude Code's requests through its gateway, but this computer's managed settings do not name that gateway, so Claude Code does not sign in to it here. ${Vct}. Ask your IT administrator to name the gateway in this computer's managed settings (forceLoginGatewayUrl), then start Claude Code again.`;
function C$d() {
  {
    if (tLn() !== void 0) return ye() ? h : c;
    let e = li(),
      n = y(e);
    if (e !== null && n !== void 0) {
      let t = import.meta.require("/$bunfs/root/chunk-qdfgnf15.js");
      return t.gatewaySignInNotOffered(d(e, n));
    }
    let i = e === null ? void 0 : OWt(e);
    if (i && Q8o(i)) return p;
  }
  return;
}
wHa(C$d);
_Ga(Q8o);
function cEt(e, n) {
  if (t1()) {
    let { forceLoginGatewayUrl: t, gatewayInternalNetworks: o } = sIe();
    return t === void 0 ? { url: t } : { url: t, namedBy: "administrator", internalNetworks: o };
  }
  let i = xt().forceLoginMethod;
  if (i === "console" || (i === "claudeai" && !n?.keepsOrganizationSettings)) return;
  return n ?? (e === void 0 ? void 0 : { url: e, namedBy: "developer" });
}
function Q8o(e) {
  {
    let n = Mg(),
      i = s(n),
      t = n?.forceLoginGatewayUrl === void 0 && n?.forceLoginMethod === "gateway";
    return (
      (i || t ? l() || g0n(g(vd("userSettings")), e) : f()) &&
      !Bdo(e) &&
      !g0n(wZ()?.forceLoginGatewayUrl, e)
    );
  }
  return !1;
}
function Nlo(e) {
  {
    let n = Kr();
    if (!hP(n) || t1()) return;
    let i = import.meta.require("/$bunfs/root/chunk-7vpgmbc8.js"),
      t = e ?? i.readSignedInOrganizationUuid();
    return t === void 0 || n.organizationUuid?.toLowerCase() === t.toLowerCase() ? void 0 : n.url;
  }
  return;
}
function s(e) {
  return e?.forceLoginGatewayUrl === void 0 && !Gye() && (e?.policyHelper != null || rsi(e));
}
export { Qve, tLn, Rni, Hlo, C$d, cEt, Q8o, Nlo };
