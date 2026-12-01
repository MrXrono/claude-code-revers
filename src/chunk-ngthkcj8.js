// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, x, j, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { LZo, bV, oFn, IWt } from "/$bunfs/root/chunk-km97xqf9.js";
import { _i, Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { nM } from "/$bunfs/root/chunk-mhm9rzvq.js";
import { kCo } from "/$bunfs/root/chunk-wbra3se6.js";
import { R9e, Okt } from "/$bunfs/root/chunk-10rnh9g8.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var J = ".hybrid_gateway_idp_refresh.lock",
  V = 120000,
  D = 1e4,
  X = 131072,
  O = "Run /login in Claude Code, or run claude auth login --organization-gateway in a terminal.",
  M = /^[\p{L}\p{N}.!#$%&'*+/=?^_`{|}~@-]{1,254}$/u,
  Q = f(() => {
    let n = T().max(8640000000000000);
    return u({
      binding: u({
        organizationUuid: o(),
        gatewayUrl: o(),
        issuer: o().optional(),
        authorizationUrl: o().optional(),
        tokenUrl: o().optional(),
        clientId: o(),
        resource: o().optional(),
        scopes: o(),
        bearerTokenType: j(["id_token", "access_token"]),
      }),
      accountUuid: o(),
      tokenEndpoint: o(),
      bearer: o(),
      bearerExpiresAt: n,
      receivedAt: n,
      signedInAt: n,
      settingsFetchedAt: n,
      refreshToken: o().optional(),
      grantedScopes: I(o()).optional(),
      renewable: x(!1).optional(),
      signedInAs: o()
        .regex(M)
        .optional()
        .catch(void 0),
    });
  });
function F(n) {
  let e = Q().safeParse(n?.hybridGatewayIdp);
  return e.success &&
    n?.hybridOauth?.organizationUuid === e.data.binding.organizationUuid &&
    n.hybridOauth.accountUuid === e.data.accountUuid
    ? e.data
    : void 0;
}
function sSl(n) {
  let { oidc: e } = n;
  return {
    organizationUuid: n.organizationUuid,
    gatewayUrl: n.gatewayUrl,
    ...(e.issuer
      ? { issuer: e.issuer }
      : {
          ...(e.authorizationUrl !== void 0 && { authorizationUrl: e.authorizationUrl }),
          ...(e.tokenUrl !== void 0 && { tokenUrl: e.tokenUrl }),
        }),
    clientId: e.clientId,
    ...(e.resource !== void 0 && { resource: e.resource }),
    scopes: e.scopes ?? "",
    bearerTokenType: e.bearerTokenType ?? "id_token",
  };
}
async function SFi(n) {
  let e = Vo();
  e.invalidateCache?.();
  let r = await e.readAsync(),
    s = F(r);
  if (s !== void 0 && Y(n, s)) {
    let { GatewayIdpError: i } = await import("/$bunfs/root/chunk-kw53cy9t.js");
    throw new i("settings_changed", aSl("settings_changed"));
  }
  if (r?.hybridOauth?.organizationUuid !== n.organizationUuid) {
    let { GatewayIdpError: i } = await import("/$bunfs/root/chunk-kw53cy9t.js");
    throw new i(
      "sign_in_ended",
      "Claude Code could not find the organization sign-in in secure storage. Run /login in Claude Code and choose the organization that your administrators manage in Anthropic's Enterprise Admin Console. Then sign in to its gateway.",
    );
  }
  return r.hybridOauth.accountUuid;
}
async function wFi(n, e, r, s, i) {
  let {
      GatewayIdpError: p,
      gatewayIdpBearer: g,
      HEADER_SAFE: G,
    } = await import("/$bunfs/root/chunk-kw53cy9t.js"),
    h = g(n.oidc, r, s);
  if (h === void 0) {
    let l = n.oidc.bearerTokenType === "access_token" ? r.accessToken : r.idToken;
    throw l === void 0
      ? new p(
          "no_bearer",
          "Your organization's identity provider did not send an ID token. Ask your administrator to check that its app registration issues ID tokens.",
        )
      : G.test(l)
        ? new p(
            "no_expiry",
            "Your organization's identity provider sent a token with no expiry time and no way to renew it. Ask your administrator.",
          )
        : new p(
            "no_bearer",
            "Your organization's identity provider sent a token that Claude Code cannot send to the gateway. Ask your administrator.",
          );
  }
  let A = r.idToken === void 0 ? null : nM(r.idToken),
    w = k(A)
      ? [A.email, A.preferred_username, A.upn, A.unique_name].find(
          (l) => typeof l === "string" && M.test(l),
        )
      : void 0,
    b = {
      binding: sSl(n),
      accountUuid: i,
      tokenEndpoint: e.tokenEndpoint,
      bearer: h.bearer,
      bearerExpiresAt: h.expiresAt,
      receivedAt: s,
      signedInAt: s,
      settingsFetchedAt: n.fetchedAt,
      ...(r.refreshToken !== void 0 && { refreshToken: r.refreshToken }),
      ...(r.grantedScopes !== void 0 && { grantedScopes: r.grantedScopes }),
      ...(w !== void 0 && { signedInAs: w }),
    };
  if (!W(b))
    throw new p(
      "stale_bearer",
      "By this computer's clock, the token from your organization's identity provider has expired or is about to expire. Check the date and time on this computer. Then sign in again.",
    );
  if (q(b))
    throw new p(
      "too_large",
      "Your sign-in is too large for Claude Code to save in secure storage. Ask your administrator to check your organization's identity provider and sign-in settings.",
    );
  let E = !1,
    _ = !1,
    R = !1;
  try {
    E = (
      await Vo().mutate((l) => {
        if (
          l.hybridOauth?.organizationUuid !== n.organizationUuid ||
          l.hybridOauth.accountUuid !== i
        )
          return ((_ = !0), l);
        let S = F(l);
        if (S !== void 0 && Y(n, S)) return ((R = !0), l);
        return { ...l, hybridGatewayIdp: b };
      })
    ).success;
  } catch (l) {
    t(`[gateway-idp] failed to save the grant: ${d(l)}`, { level: "error" });
  }
  if (_)
    throw new p(
      "sign_in_ended",
      "The organization sign-in changed while you were signing in to the gateway. Run /login in Claude Code and choose the organization that your administrators manage in Anthropic's Enterprise Admin Console. Then sign in to its gateway.",
    );
  if (R) throw new p("settings_changed", aSl("settings_changed"));
  if (!E)
    throw new p(
      "save_failed",
      "Claude Code could not save your sign-in to secure storage. Try again.",
    );
  return (oFn(b), b);
}
async function iSl(n, e = {}) {
  let r = e.now ?? Date.now,
    s = await v(!1),
    i = U(n, s);
  if (i !== void 0) return i;
  if (s !== void 0 && s.bearer !== e.refused && P(s, r()))
    return { ok: !0, bearer: s.bearer, expiresAt: s.bearerExpiresAt };
  if (K()) return (a("hybrid_gateway_idp_refresh", "diskless"), z(s, e.refused, r()));
  try {
    return await Okt(J, async (p) => {
      let g = await v(!0),
        G = U(n, g);
      if (G !== void 0 || g === void 0) return G ?? { ok: !1, reason: "not_signed_in" };
      if (g.bearer !== e.refused && P(g, r()))
        return { ok: !0, bearer: g.bearer, expiresAt: g.bearerExpiresAt };
      if (g.refreshToken === void 0 || g.renewable === !1) {
        let h = z(g, void 0, r());
        return !h.ok
          ? { ok: !1, reason: "sign_in_again" }
          : g.bearer === e.refused
            ? { ok: !1, reason: "refused" }
            : h;
      }
      if (p.isCompromised())
        return (a("hybrid_gateway_idp_refresh", "lock_compromised"), z(g, e.refused, r()));
      if (C().readFailed && C().spent === void 0) {
        let h = z(g, e.refused, r());
        return h.ok ? h : { ok: !1, reason: "could_not_read" };
      }
      return await Z(n, g, g.refreshToken, e.refused, r, p.isCompromised);
    });
  } catch (p) {
    if (p instanceof R9e) {
      a("hybrid_gateway_idp_refresh", "lock_contention");
      let g = await v(!0);
      return U(n, g) ?? z(g, e.refused, r());
    }
    return (
      t(`[gateway-idp] refresh lock failed: ${d(p)}`, { level: "error" }),
      m("hybrid_gateway_idp_refresh", "lock_error"),
      { ok: !1, reason: "refresh_failed" }
    );
  }
}
async function mzd(n, e) {
  let r = await v(!0);
  if (r !== void 0 && r.receivedAt > e) return iSl(n);
  return iSl(n, { ...(r !== void 0 && { refused: r.bearer }) });
}
function aSl(n) {
  switch (n) {
    case "not_signed_in":
      return `You are not signed in to your organization's gateway. ${O}`;
    case "could_not_read":
      return "Claude Code could not read your saved sign-in to your organization's gateway. Try again in a moment.";
    case "settings_changed":
      return "Your organization changed its gateway sign-in settings. Start Claude Code again.";
    case "sign_in_again":
      return `Your sign-in to your organization's gateway has ended. ${O}`;
    case "renewal_refused":
      return `The request to renew your sign-in to your organization's gateway was refused. ${O} If the sign-in fails too, ask your administrator.`;
    case "refused":
      return `Your organization's gateway did not accept your sign-in. Claude Code cannot renew it. ${O}`;
    case "refresh_failed":
      return `Claude Code could not renew your sign-in to your organization's gateway. Check your network. If this continues, sign in again. ${O}`;
  }
}
function hzd(n, e) {
  if (IWt()?.areOffLimits() !== !1) return n === void 0 ? void 0 : "this process may not use it";
  let r = n === void 0 || C().readFailed ? void 0 : C().held,
    s = r === void 0 ? Vo().read() : void 0,
    i = r ?? F(s),
    p = n === void 0 ? void 0 : U(n, i),
    g =
      n !== void 0 && LZo(n.organizationUuid)
        ? "you can't sign in now; the Managed settings (remote) row shows why"
        : "run /login, or claude auth login --organization-gateway";
  if (p !== void 0 && !p.ok)
    return p.reason === "settings_changed"
      ? "your organization changed the sign-in settings \xB7 start Claude Code again"
      : p.reason === "could_not_read" && !s?.hybridOauth
        ? "the saved sign-in could not be read \xB7 try again in a moment"
        : `not signed in \xB7 ${g}`;
  if (i === void 0) return;
  let G = i.refreshToken !== void 0 && i.renewable !== !1;
  if (!G && i.bearerExpiresAt - e <= D) return `sign-in ended \xB7 ${g}`;
  let h = i.binding.issuer ?? i.binding.authorizationUrl ?? i.tokenEndpoint,
    A = URL.canParse(h) ? ` through ${new URL(h).host}` : "",
    w =
      n === void 0 && URL.canParse(i.binding.gatewayUrl)
        ? ` to ${new URL(i.binding.gatewayUrl).host}`
        : "",
    b = i.signedInAs === void 0 ? "" : ` as ${i.signedInAs}`;
  return G
    ? `signed in${w}${b}${A}`
    : `signed in${w}${b}${A} until ${kCo(new Date(i.bearerExpiresAt).toISOString())}`;
}
async function Z(n, e, r, s, i, p) {
  let g = C(),
    {
      GatewayIdpError: G,
      gatewayIdpBearer: h,
      refreshGatewayIdpTokens: A,
    } = await import("/$bunfs/root/chunk-kw53cy9t.js"),
    w;
  try {
    w = await A(n.oidc, e.tokenEndpoint, r, e.grantedScopes);
  } catch (l) {
    if (p()) {
      let H = await v(!0);
      return U(n, H) ?? z(H, s, i());
    }
    if (l instanceof G && l.failure === "invalid_grant")
      return (
        await ee(L(e, g.spent)),
        oFn(),
        m("hybrid_gateway_idp_refresh", "invalid_grant"),
        { ok: !1, reason: "sign_in_again" }
      );
    let S = l instanceof G ? l.failure : "unknown";
    m("hybrid_gateway_idp_refresh", S);
    let B = z(e, s, i());
    return !B.ok && S === "renewal_refused" ? { ok: !1, reason: S } : B;
  }
  let b = i(),
    E = h(n.oidc, w, b),
    _ =
      E === void 0
        ? void 0
        : {
            ...e,
            bearer: E.bearer,
            bearerExpiresAt: E.expiresAt,
            receivedAt: b,
            ...(w.refreshToken !== void 0 && { refreshToken: w.refreshToken }),
            ...(w.grantedScopes !== void 0 && { grantedScopes: w.grantedScopes }),
          };
  if (_ !== void 0 && q(_)) return (m("hybrid_gateway_idp_refresh", "too_large"), z(e, s, i()));
  if (_ === void 0 || !W(_)) {
    await N({ ...e, renewable: !1 }, L(e, g.spent)),
      m("hybrid_gateway_idp_refresh", "no_fresh_bearer");
    let l = z(e, s, i());
    return l.ok ? l : { ok: !1, reason: "sign_in_again" };
  }
  let R = await N(_, L(e, g.spent));
  if (R === "raced") {
    let l = await v(!0);
    return (
      U(n, l) ??
      (l !== void 0 && P(l, i())
        ? { ok: !0, bearer: l.bearer, expiresAt: l.bearerExpiresAt }
        : { ok: !1, reason: "not_signed_in" })
    );
  }
  if (((g.held = _), R === "failed"))
    (g.spent ??= r), a("hybrid_gateway_idp_refresh", "save_failed");
  else (g.spent = void 0), c("hybrid_gateway_idp_refresh");
  return { ok: !0, bearer: _.bearer, expiresAt: _.bearerExpiresAt };
}
function z(n, e, r) {
  return n !== void 0 && n.bearer !== e && n.bearerExpiresAt - r > D
    ? { ok: !0, bearer: n.bearer, expiresAt: n.bearerExpiresAt }
    : { ok: !1, reason: "refresh_failed" };
}
function bFi(n) {
  let { held: e } = C(),
    r = U(n, e) ?? z(e, void 0, Date.now());
  return r.ok ? r.bearer : void 0;
}
function U(n, e) {
  if (e === void 0) return { ok: !1, reason: C().readFailed ? "could_not_read" : "not_signed_in" };
  let r = sSl(n),
    s = {
      organizationUuid: e.binding.organizationUuid === r.organizationUuid,
      gatewayUrl: e.binding.gatewayUrl === r.gatewayUrl,
      issuer: e.binding.issuer === r.issuer,
      authorizationUrl: e.binding.authorizationUrl === r.authorizationUrl,
      tokenUrl: e.binding.tokenUrl === r.tokenUrl,
      clientId: e.binding.clientId === r.clientId,
      resource: e.binding.resource === r.resource,
      scopes: e.binding.scopes === r.scopes,
      bearerTokenType: e.binding.bearerTokenType === r.bearerTokenType,
    },
    i = r.tokenUrl === void 0 || e.tokenEndpoint === r.tokenUrl;
  if (Object.values(s).every(Boolean) && i) return;
  return {
    ok: !1,
    reason:
      e.binding.organizationUuid === n.organizationUuid && e.settingsFetchedAt > n.fetchedAt
        ? "settings_changed"
        : "not_signed_in",
  };
}
function Y(n, e) {
  let r = U(n, e);
  return r !== void 0 && !r.ok && r.reason === "settings_changed";
}
function W(n) {
  return n.bearerExpiresAt - n.receivedAt > D;
}
function q(n) {
  return Buffer.byteLength(y(n)) > X;
}
function P(n, e) {
  let r = n.bearerExpiresAt - n.receivedAt;
  return n.bearerExpiresAt - e > Math.min(V, r / 2);
}
function C() {
  return bV().identityProviderGrant;
}
async function v(n) {
  let e = Vo();
  if (n) e.invalidateCache?.({ keepForFailedRead: !0 });
  let r = C(),
    s = n || r.spent !== void 0 ? void 0 : await e.readAsync(),
    i =
      F(s) !== void 0
        ? s
        : await (e.readAsyncStrict?.(void 0, { inaccessibleAs: "failureIfTransient" }) ??
            e.readAsync());
  if (C() !== r) return C().held;
  if (((r.readFailed = i === _i), i === _i))
    return (a("hybrid_gateway_idp_refresh", "read_failed"), r.held);
  let p = F(i);
  if (r.spent !== void 0 && p?.refreshToken === r.spent && p.signedInAt === r.held?.signedInAt)
    return r.held;
  return ((r.spent = void 0), (r.held = p), p);
}
function L(n, e) {
  return (r) =>
    r.signedInAt === n.signedInAt &&
    (r.refreshToken === n.refreshToken || (e !== void 0 && r.refreshToken === e));
}
async function N(n, e) {
  let r = !1;
  try {
    let s = await Vo().mutate((i) => {
      if (i.hybridGatewayIdp === void 0 || !e(i.hybridGatewayIdp)) return ((r = !0), i);
      return { ...i, hybridGatewayIdp: n };
    });
    return r ? "raced" : s.success ? "saved" : "failed";
  } catch (s) {
    return (t(`[gateway-idp] failed to save the grant: ${d(s)}`, { level: "error" }), "failed");
  }
}
async function ee(n) {
  try {
    await Vo().mutate((e) => {
      if (e.hybridGatewayIdp === void 0 || !n(e.hybridGatewayIdp)) return e;
      let r = { ...e };
      return (delete r.hybridGatewayIdp, r);
    });
  } catch (e) {
    t(`[gateway-idp] failed to clear the grant: ${d(e)}`, { level: "error" });
  }
}
export { sSl, SFi, wFi, iSl, mzd, aSl, hzd, bFi };
