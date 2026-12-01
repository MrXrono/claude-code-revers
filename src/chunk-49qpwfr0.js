// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { g0, JY, mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Kct, oFn, qfo, mGa, hM } from "/$bunfs/root/chunk-km97xqf9.js";
import { Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { Eve, nye, YA, $b, y7, ARa, Zj } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Z9o } from "/$bunfs/root/chunk-mhm9rzvq.js";
import { wLa } from "/$bunfs/root/chunk-vpxm6kbh.js";
import { Gwa } from "/$bunfs/root/chunk-xf8ts0s7.js";
import { R9e, Okt } from "/$bunfs/root/chunk-10rnh9g8.js";
import { Jon } from "/$bunfs/root/chunk-erkwxczw.js";
var vxs = "org:desktop_config",
  T = [JY, vxs];
function Dqn() {
  let e;
  try {
    e = mn();
  } catch (n) {
    t(`hybridSettingsGrantOption: the OAuth configuration could not be read: ${d(n)}`, {
      level: "error",
    });
    return;
  }
  if (!e.HYBRID_SETTINGS_SCOPE_REGISTERED) return;
  return { scope: vxs, successRedirectUrl: e.CLAUDEAI_SUCCESS_URL };
}
function Exs(e) {
  return Array.isArray(e) && e.includes(vxs) && e.every((n) => T.includes(n));
}
var g = {
  signIn(e, ...n) {
    return e.startOAuthFlow(...n);
  },
  profile(e) {
    return Eve(e);
  },
  refresh(e, n) {
    return nye(e, n);
  },
  revoke(e, n) {
    return YA(e, n);
  },
  settings(e, n, h) {
    return h(`${mn().BASE_API_URL}/v1/desktop/orgs/${e}/claude_code/bootstrap`, `Bearer ${n}`);
  },
};
function mKd(e, ...[n, h]) {
  let s = mn();
  return g.signIn(e, n, {
    ...h,
    oauthClient: { clientId: s.CLIENT_ID, scopes: T },
    skipProfileFetch: !0,
    successRedirectUrl: s.CLAUDEAI_SUCCESS_URL,
  });
}
var z = 2000,
  I = 500,
  A = { ok: !1, reason: "interrupted", message: "Sign-in was interrupted." };
async function DAl(e) {
  try {
    return (await Vo().readAsync(e))?.hybridOauth ?? null;
  } catch (n) {
    return (t(`Failed to read organization sign-in tokens: ${d(n)}`, { level: "error" }), null);
  }
}
async function hKd() {
  let e = await DAl();
  return e?.accessToken && Hzi(e).ok ? e.organizationUuid : null;
}
async function Lzi({
  tokens: e,
  allowedOrganizationUuids: n,
  getSettingsDocument: h,
  signal: s,
  whyNoNewProcess: o,
}) {
  if (!Zj(!0).valid)
    return Tyn(e, {
      ok: !1,
      reason: "login_method_not_allowed",
      message:
        "This computer's settings require a different sign-in method (forceLoginMethod), so it can't sign in to your organization.",
    });
  if (n?.length === 0)
    return Tyn(e, {
      ok: !1,
      reason: "organization_not_allowed",
      message:
        "This computer's managed settings allow no organization to sign in. Ask your administrator to check forceLoginOrgUUID.",
    });
  let l = { clientId: mn().CLIENT_ID, oauthEnvironment: g0() },
    { clientId: u } = l,
    r = await E(e, l, n, (S, H) => h(S, H, s));
  if (!r.ok) {
    if (e.refreshToken) await g.revoke(e.refreshToken, u);
    if (s?.aborted) return (a("auth_hybrid_sign_in", "interrupted"), A);
    if (r.reason === "not_turned_on") a("auth_hybrid_sign_in", r.reason);
    else m("auth_hybrid_sign_in", r.reason);
    return r;
  }
  if (s?.aborted)
    return (await g.revoke(r.slot.refreshToken, u), a("auth_hybrid_sign_in", "interrupted"), A);
  let k = !Kct(),
    f = k ? o?.() : void 0;
  if (f !== void 0)
    return (
      await g.revoke(r.slot.refreshToken, u),
      m("auth_hybrid_sign_in", "no_new_process"),
      {
        ok: !1,
        reason: "no_new_process",
        message: `This sign-in wasn't saved. Claude Code needs to restart to use it, but ${f.why}. This session and the agents that it started continue as before. ${f.inThisSession === void 0 ? "To sign in, open" : `${f.inThisSession} Or open`} a new terminal, then run ${hM()}.`,
      }
    );
  if (k) mGa();
  let y = await v(r.slot);
  if (!y.success)
    return (
      await g.revoke(r.slot.refreshToken, u),
      await O((S) => S.refreshToken === r.slot.refreshToken),
      m("auth_hybrid_sign_in", "save_failed"),
      {
        ok: !1,
        reason: "save_failed",
        message: k
          ? "Couldn't save the sign-in to secure storage. Try signing in again. Until Claude Code starts again, this session doesn't send requests."
          : "Couldn't save the sign-in to secure storage. Try signing in again.",
      }
    );
  let w = y.replaced;
  if (w && w.refreshToken !== r.slot.refreshToken && Jon(w))
    await g.revoke(w.refreshToken, w.clientId);
  return (c("auth_hybrid_sign_in"), { ok: !0, organizationUuid: r.slot.organizationUuid });
}
async function Tyn(e, n) {
  if (e.refreshToken) await g.revoke(e.refreshToken, mn().CLIENT_ID);
  return (m("auth_hybrid_sign_in", n.reason), n);
}
async function gKd(e) {
  if (!Jon(e)) {
    t("Removed an organization sign-in from another OAuth environment without a revoke.");
    return;
  }
  await g.revoke(e.refreshToken, e.clientId);
}
function yKd(e, n, h) {
  return g.settings(e, n, h);
}
async function _Kd(e) {
  let n = await DAl();
  if (!n?.accessToken || !Jon(n) || !b(n.scopes)) return { ok: !1, reason: "needs_sign_in" };
  let h = p(n, e);
  if (h) return h;
  try {
    return await Okt(Gwa, async (s) => {
      let o = await _();
      if (!o?.accessToken || !Jon(o)) return { ok: !1, reason: "needs_sign_in" };
      let l = p(o, e);
      if (l) return l;
      let u = o.refreshToken;
      if (!u) return (await O((r) => r.refreshToken === u), { ok: !1, reason: "needs_sign_in" });
      if (s.isCompromised())
        return (
          a("oauth_token_refresh", "hybrid_oauth_refresh_lock_compromised"),
          {
            ok: !1,
            reason: "refresh_failed",
            detail: "another process is refreshing the organization sign-in's token",
          }
        );
      try {
        let r = await g.refresh(u, { scopes: [...T], clientId: o.clientId, skipProfileFetch: !0 });
        if (!r.refreshToken || !r.expiresAt) {
          if (r.refreshToken && r.refreshToken !== u) await g.revoke(r.refreshToken, o.clientId);
          return {
            ok: !1,
            reason: "refresh_failed",
            detail: "refresh response missing refresh_token or expiry",
          };
        }
        if (!b(r.scopes))
          return (
            await g.revoke(r.refreshToken, o.clientId),
            await O((y) => y.refreshToken === u),
            {
              ok: !1,
              reason: "needs_sign_in",
              detail: "refresh response missing a scope of the organization sign-in",
            }
          );
        let k = {
            ...o,
            accessToken: r.accessToken,
            refreshToken: r.refreshToken,
            expiresAt: r.expiresAt,
            scopes: [...T],
            emailAddress: r.tokenAccount?.emailAddress ?? o.emailAddress,
          },
          f = await v(k, { onlyIf: (y) => y?.refreshToken === u });
        if (f.raced) {
          await g.revoke(r.refreshToken, o.clientId);
          let y = await _();
          return p(y, e) ?? { ok: !1, reason: "needs_sign_in" };
        }
        if (!f.success)
          t(
            "Organization sign-in refresh succeeded but persist failed; continuing with in-memory token.",
            { level: "error" },
          );
        return Hzi(k);
      } catch (r) {
        if (s.isCompromised()) {
          let k = await _(),
            f = p(k, e);
          if (f) return f;
          return {
            ok: !1,
            reason: "refresh_failed",
            detail: "another process is refreshing the organization sign-in's token",
          };
        }
        if (y7(r)) {
          let k = await _();
          for (let y = 0; k?.refreshToken === u && y < z; y += I) await G(I), (k = await _());
          let f = p(k, e);
          if (f?.ok) return (a("oauth_token_refresh", "hybrid_oauth_refresh_race_recovered"), f);
          return (
            await O((y) => y.refreshToken === u),
            { ok: !1, reason: "needs_sign_in", detail: "organization sign-in expired" }
          );
        }
        return { ok: !1, reason: ARa(r) ? "refresh_refused" : "refresh_failed", detail: d(r) };
      }
    });
  } catch (s) {
    if (s instanceof R9e) {
      a("oauth_token_refresh", "hybrid_oauth_refresh_lock_contention");
      let o = e === void 0 ? null : await _().catch(() => null),
        l = p(o, e);
      if (l) return l;
    } else i(s), m("oauth_token_refresh", "hybrid_oauth_refresh_lock_error");
    return { ok: !1, reason: "refresh_failed", detail: d(s) };
  }
}
async function E(e, n, h, s) {
  if (Array.isArray(e.scopes) && e.scopes.includes(vxs) && !e.scopes.includes(JY))
    return {
      ok: !1,
      reason: "invalid",
      message:
        "The sign-in didn't grant reading your profile, so the organization could not be confirmed and the sign-in was not saved. Try signing in again.",
    };
  if (b(e.scopes) && !Exs(e.scopes))
    return {
      ok: !1,
      reason: "invalid",
      message:
        "This sign-in gave Claude Code more access than it asked for. Claude Code didn't save it. Sign in again and choose the organization that's set up to use Claude through another provider (Amazon Bedrock, Google Vertex AI, Microsoft Foundry or a gateway).",
    };
  if (!e.refreshToken || !e.expiresAt || !b(e.scopes))
    return {
      ok: !1,
      reason: "invalid",
      message:
        "This sign-in didn't let Claude Code read your organization's settings. Claude Code didn't save it. You need this sign-in only if your administrators manage Claude Code in Anthropic's Enterprise Admin Console. If they do, try again, or ask them to check the organization's setup.",
    };
  let o = await g.profile(e.accessToken);
  if (!o)
    return {
      ok: !1,
      reason: "unverified",
      message: "Couldn't confirm which organization you signed in to. Try signing in again.",
    };
  let l = o.organization.uuid.toLowerCase();
  if (o.organization.hybrid !== !0)
    return {
      ok: !1,
      reason: "not_hybrid",
      message:
        "The organization you chose isn't set up to use Claude through another provider (Amazon Bedrock, Google Vertex AI, Microsoft Foundry or a gateway). If your company has such an organization, sign in again and choose it. If not, you don't need this sign-in.",
    };
  if (h !== null && !h.some((r) => r.toLowerCase() === l))
    return {
      ok: !1,
      reason: "organization_not_allowed",
      message:
        "You signed in to an organization that this computer's managed settings don't allow. Sign in again and choose the organization that those settings name (forceLoginOrgUUID). If you don't know which one that is, ask your administrator.",
    };
  let u;
  try {
    u = await wLa(await g.settings(l, e.accessToken, s), l);
  } catch (r) {
    t(`Organization sign-in: no settings document to read the switch from: ${d(r)}`);
  }
  if (u === void 0)
    return {
      ok: !1,
      reason: "settings_unreadable",
      message:
        "Claude Code could not read the settings of the organization that you chose. This sign-in was not saved. If that organization allows access only from its own network, connect to that network. If this version of Claude Code is out of date, run `claude update`. Then sign in again.",
    };
  if (!u)
    return {
      ok: !1,
      reason: "not_turned_on",
      message:
        "This sign-in wasn't saved. You chose an organization that is managed in Anthropic's Enterprise Admin Console. It has not turned on Claude Code sign-in for you. If you wanted to use your Claude subscription (individual, Team, or Enterprise), sign in again and choose the account or organization that has it. If you wanted to use this organization, ask one of its owners to turn on Claude Code sign-in in the admin console. Then sign in again.",
    };
  return {
    ok: !0,
    slot: {
      accessToken: e.accessToken,
      refreshToken: e.refreshToken,
      expiresAt: e.expiresAt,
      scopes: [...T],
      ...n,
      organizationUuid: l,
      accountUuid: o.account.uuid.toLowerCase(),
      emailAddress: o.account.email,
    },
  };
}
async function v(e, n) {
  try {
    let h = !1,
      s,
      o,
      l = await Vo().mutate((u) => {
        if (n?.onlyIf && !n.onlyIf(u.hybridOauth)) return ((h = !0), u);
        s = u.hybridOauth;
        let r = { ...u, hybridOauth: e };
        if (s?.organizationUuid !== e.organizationUuid || s.accountUuid !== e.accountUuid)
          (o = { stored: u.hybridGatewayAuth }),
            delete r.hybridGatewayAuth,
            delete r.hybridGatewayIdp;
        return r;
      });
    if (o !== void 0) oFn();
    if (l.success) await C(o);
    return { success: l.success, raced: h, replaced: s };
  } catch (h) {
    return (
      t(`Failed to save organization sign-in tokens: ${d(h)}`, { level: "error" }), { success: !1 }
    );
  }
}
async function O(e) {
  try {
    let n,
      h = await Vo().mutate((s) => {
        if (!s.hybridOauth || !e(s.hybridOauth)) return s;
        n = { stored: s.hybridGatewayAuth };
        let o = { ...s };
        return (delete o.hybridOauth, delete o.hybridGatewayAuth, delete o.hybridGatewayIdp, o);
      });
    if (n !== void 0) oFn();
    if (h.success) await C(n);
  } catch (n) {
    t(`Failed to clear organization sign-in tokens: ${d(n)}`, { level: "error" });
  }
}
async function C(e) {
  if (e === void 0) return;
  if ((qfo(null), e.stored)) await Z9o(e.stored, void 0, !1);
}
async function _() {
  let e = Vo();
  return (e.invalidateCache?.(), (await e.readAsync())?.hybridOauth ?? null);
}
function b(e) {
  return Array.isArray(e) && T.every((n) => e.includes(n));
}
function p(e, n) {
  return e?.accessToken && !$b(e.expiresAt) && e.accessToken !== n ? Hzi(e) : null;
}
function Hzi(e) {
  if (!Jon(e) || !b(e.scopes)) return { ok: !1, reason: "needs_sign_in" };
  return {
    ok: !0,
    accessToken: e.accessToken,
    organizationUuid: e.organizationUuid,
    scopes: e.scopes,
  };
}
export { vxs, Dqn, Exs, mKd, DAl, hKd, Lzi, Tyn, gKd, yKd, _Kd, Hzi };
