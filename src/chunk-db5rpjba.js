// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Go, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { EM } from "/$bunfs/root/chunk-mf6byc4a.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { p1 } from "/$bunfs/root/chunk-92yg74mg.js";
import { xt, JL, vZ } from "/$bunfs/root/chunk-xs6bnakv.js";
import { aae } from "/$bunfs/root/chunk-nkhw0hes.js";
import { Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { Eve, YA, N5o, mm, cao, mb, mao, Zj } from "/$bunfs/root/chunk-jcvt2azr.js";
import { EOt, fSl, Sbr, pSl, pKn, mSl, wbr } from "/$bunfs/root/chunk-kea9kwcq.js";
import { Rwt, Ozr } from "/$bunfs/root/chunk-c4k5fp14.js";
import { Qwi, Zwi, ebi } from "/$bunfs/root/chunk-253bfj6z.js";
class M1n extends Error {
  fallbackCures;
  causeSummary;
  constructor(e, o) {
    super(e, { cause: o.cause });
    (this.fallbackCures = o.fallbackCures),
      (this.causeSummary = o.fallbackCures ? o.causeSummary : null);
  }
}
class k extends Go {}
class uxt extends Error {
  constructor() {
    super("The sign-in was cancelled before anything was stored.");
  }
}
function xfs(e = mb(), o = mao()) {
  return ve() === "firstParty" && !o && xt().forceLoginOrgUUID === void 0 && e !== "claudeai";
}
function Zcn({ afterInstall: e = !1 } = {}) {
  return (
    Zj(!1).valid &&
    aae("firstParty") === void 0 &&
    JL().filter(p1).every(vZ) &&
    xfs(mb(), !e && mao())
  );
}
var Xwi =
  "Login blocked: signing in to Console without an API key is not available on this machine. Choose another way to sign in.";
async function Jwi(e, o, s = {}) {
  try {
    let n = await Ofs(await Pfs(e, o, s), s);
    return (c("oauth_console_profile_login"), n);
  } catch (n) {
    if (n instanceof uxt) a("oauth_console_profile_login", "cancelled");
    else if (n instanceof M1n && n.fallbackCures)
      a("oauth_console_profile_login", "refused_fell_back");
    else if (n instanceof k) m("oauth_console_profile_login", "not_console_organization");
    else m("oauth_console_profile_login", n instanceof M1n ? "refused" : "error");
    throw n;
  }
}
async function Pfs(
  e,
  o,
  {
    loginHint: s,
    loginMethod: n,
    orgUUID: g,
    onCallbackListenerUnavailable: r,
    skipBrowserOpen: u,
  },
) {
  try {
    await pKn();
  } catch (l) {
    let f = Sbr(l);
    if (f === null) throw l;
    let p = pSl(l);
    throw new M1n(
      d(l),
      f && p !== null
        ? { fallbackCures: !0, causeSummary: p, cause: l }
        : { fallbackCures: !1, cause: l },
    );
  }
  return e.startOAuthFlow(o, {
    loginWithClaudeAi: !1,
    oauthClient: { clientId: EOt, scopes: fSl },
    loginHint: s,
    loginMethod: n,
    orgUUID: g,
    onCallbackListenerUnavailable: r,
    skipBrowserOpen: u,
  });
}
async function Ofs(e, { signal: o, onInstallStart: s, storageV5: n, credentials: g }) {
  let r = { ...e, profile: e.profile ?? (await Eve(e.accessToken)) },
    u = A(r);
  if (u instanceof Error) throw (await h(r), u);
  let l = await y();
  if (o?.aborted) throw (await h(r), new uxt());
  s?.(), await C(l);
  let { departingLoginMayRemain: f, ...p } = await Zwi(r, { storageV5: n, credentials: g }).catch(
      async (i) => {
        if (d(i) === Qwi) await h(r);
        throw i;
      },
    ),
    w;
  try {
    let i = r.tokenAccount;
    w = await mSl({
      accessToken: r.accessToken,
      refreshToken: u.refreshToken,
      expiresAtMs: u.expiresAtMs,
      scopes: r.scopes,
      organizationUuid: i?.organizationUuid ?? r.profile?.organization.uuid,
      organizationName: i?.organizationName ?? r.profile?.organization.name,
      accountEmail: i?.emailAddress ?? r.profile?.account.email,
      workspaceId: i?.workspaceId,
      workspaceName: i?.workspaceName,
    });
  } catch (i) {
    if (!(await wbr(u.refreshToken))) await h(r);
    throw i;
  }
  if ((await N5o(r.accessToken, n).catch((i) => t(String(i), { level: "error" })), Rwt()))
    Ozr({ isInForce: !mm(), isOutranked: cao, replacesAnyProfile: !0 });
  return (
    await ebi({ storageV5: n, credentials: g, ...p }),
    { ...w, ...(f && { departingLoginMayRemain: f }) }
  );
}
async function y() {
  if (ve() !== "firstParty") return null;
  let e = Vo();
  e.invalidateCache?.();
  let o = (await e.readAsync())?.claudeAiOauth;
  return o?.refreshToken ? { refreshToken: o.refreshToken, clientId: o.clientId } : null;
}
async function C(e) {
  if (e === null) return;
  await YA(e.refreshToken, e.clientId);
  try {
    await Vo().mutate((o) => ({ ...o, claudeAiOauth: void 0 }));
  } catch (o) {
    t(`Console profile login: could not clear the replaced claude.ai login record: ${d(o)}`, {
      level: "error",
    });
  }
}
function A(e) {
  let o = e.profile?.organization.organization_type;
  if (o && o !== "api_individual" && o !== "api_team") {
    let s =
      mb() === "console"
        ? "This computer's settings require a Console sign-in (forceLoginMethod). Sign in again with a Console account. To get one, go to https://platform.claude.com or ask your administrator."
        : 'To use a Claude subscription, sign in again and select "Claude account with subscription". To pay for API usage, set up a Console account at https://platform.claude.com and sign in again.';
    return new k(
      `This sign-in isn't for an Anthropic Console account, so Claude Code can't use it. Nothing on this computer changed. ${s}`,
    );
  }
  if (!e.scopes.includes(EM))
    return Error(
      "The organization didn't grant inference access to this sign-in, so Claude Code can't use it.",
    );
  if (!e.refreshToken)
    return Error(
      "The sign-in came back without a refresh token, so it would stop working within hours. Try again.",
    );
  if (e.expiresAt === null || !Number.isFinite(e.expiresAt))
    return Error(
      "The sign-in came back without the token's expiry, so it can't be refreshed on time. Try again.",
    );
  return { refreshToken: e.refreshToken, expiresAtMs: e.expiresAt };
}
async function h(e) {
  if (e.refreshToken) await YA(e.refreshToken, EOt);
}
export { M1n, uxt, xfs, Zcn, Xwi, Jwi, Pfs, Ofs };
