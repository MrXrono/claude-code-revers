// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { dee, NV, Tmo, mnr, FGt } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, Go, d, b, zH, _n, AF, YD, zS } from "/$bunfs/root/chunk-xjthbgqx.js";
import {
  Eve,
  K8r,
  M4,
  xUt,
  N5o,
  vRa,
  F5o,
  EQs,
  Tve,
  K3o,
  RZs,
  IZs,
  u7e,
  oBt,
  rue,
  iw,
  gE,
  JC,
  rp,
  ed,
  mm,
  $Zs,
  kn,
  Ov,
  Cd,
  aYo,
  Ve,
  MS,
  Aao,
  _e,
  hb,
  k7,
  Qt,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { jlt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { _i, oZr, Rri, Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { yZ } from "/$bunfs/root/chunk-pjr6yk99.js";
import { h7o, V0a } from "/$bunfs/root/chunk-tgngjq0q.js";
import { n2e } from "/$bunfs/root/chunk-yhn4vepf.js";
import { Rwt, bJl, Ozr } from "/$bunfs/root/chunk-c4k5fp14.js";
import { gbr, TFi, ybr, jmt, _br } from "/$bunfs/root/chunk-gsbsd26b.js";
import { qet } from "/$bunfs/root/chunk-g4tkt5za.js";
import { ldo, Y7e } from "/$bunfs/root/chunk-a75vhypm.js";
import { Dl } from "/$bunfs/root/chunk-sd318h3n.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
async function K(e, o) {
  try {
    if (_e().claudeCodeFirstTokenDate !== void 0) {
      c("api_first_token_date_fetch");
      return;
    }
    let u = await Qt.get("/api/organization/claude_code_first_token_date", {
      auth: "async",
      timeout: 1e4,
      credentials: o,
    });
    if (!u.ok) {
      if (u.reason === "no-auth")
        t(`Failed to get auth headers for first-token-date fetch: ${u.detail}`, { level: "error" }),
          m("api_first_token_date_fetch", "request_failed");
      return;
    }
    let g = u.data?.first_token_date ?? null;
    if (g !== null) {
      let n = new Date(g).getTime();
      if (isNaN(n)) {
        i(Error(`Received invalid first_token_date from API: ${g}`)),
          m("api_first_token_date_fetch", "invalid_date");
        return;
      }
    }
    await Ve((n) => ({ ...n, claudeCodeFirstTokenDate: g }), e), c("api_first_token_date_fetch");
  } catch (r) {
    if (zS(r)) t(`Failed to fetch first token date: ${d(r)}`, { level: "error" });
    else i(r);
    m("api_first_token_date_fetch", "request_failed");
  }
}
var H = "Couldn't save your login. Try logging in again.",
  j = "Couldn't save your login. If your Mac's keychain is locked, unlock it and log in again.",
  W =
    "Couldn't save your login. Some saved sign-ins can't be read from your Mac's keychain. Unlock it if it's locked, then try again. If it keeps failing, run /logout or claude auth logout, then log in again. Logging out also signs you out of MCP servers and plugins.",
  Qwi =
    "Couldn't remove your expired login, so you're not signed in. Try again. If that fails, unlock your keychain or make your credentials file writable, then restart Claude Code.",
  q = "tengu_jazzy_pebble",
  Q = 1000,
  PQe = "Sign in again to take your previous account or API key off the config file.";
async function N2t(e, { storageV5: o, credentials: r } = {}) {
  let { departingLoginMayRemain: u, ...g } = await Zwi(e, {
      storageV5: o,
      credentials: r,
      keepStoredLogin: M4(e.scopes) && Boolean(e.refreshToken && e.expiresAt),
    }),
    n = await IZs({ ...e, ...g.incomingIdentity }, r, "sign_in", ybr);
  if (
    (gE({ ownWriteLanded: n.success && n.backendName !== void 0 }),
    process.env.CLAUDE_CODE_OAUTH_TOKEN)
  )
    if (n.success) s.unset("CLAUDE_CODE_OAUTH_TOKEN");
    else s.set("CLAUDE_CODE_OAUTH_TOKEN", e.accessToken);
  if (dee()) NV(n.success ? null : e.accessToken), Tmo(!1);
  if (
    (mnr(n.success ? null : e.accessToken),
    "transient" in n && n.transient === !0 && !s.CLAUDE_CODE_OAUTH_TOKEN && !dee())
  ) {
    let { slotInUse: _, overflow: O, reportedLostKey: R } = yZ(),
      h = _.key !== void 0 && _.key !== O?.pointer.key && _.key !== R;
    throw new Go(E() !== "macos" ? H : h ? W : j);
  }
  if (ae() && r !== void 0) await G(r);
  let { warning: T } = n;
  if (T) l("tengu_oauth_storage_warning", { warning: T === Rri || T === RZs ? p(T) : w("other") });
  await N5o(e.accessToken, o).catch((_) => t(String(_), { level: "error" }));
  let y;
  if (M4(e.scopes)) await K(o, r).catch((_) => t(String(_), { level: "error" }));
  else {
    let _ = await vRa(e.accessToken, o);
    if (!_)
      throw Error(
        "Unable to create API key. The server accepted the request but did not return a key.",
      );
    y = Tve(_);
  }
  if (Rwt())
    Ozr({
      isInForce: M4(e.scopes) ? $Zs(e.accessToken) : !mm(),
      isOutranked: bJl,
      replacesAnyProfile: !M4(e.scopes),
    });
  return (
    await ebi({ storageV5: o, credentials: r, ...g }),
    {
      ...(u && { departingLoginMayRemain: u }),
      isManagedSettingsSwitchOn: g.isManagedSettingsSwitchOn,
      storage: {
        success: n.success,
        backendName: n.backendName,
        transient: n.transient,
        fallbackWritten: n.fallbackWritten,
        fault: n.fault,
        ...(y !== void 0 && { mintedApiKeyTail: y }),
        landedToken: {
          accessToken: e.accessToken,
          refreshToken: e.refreshToken,
          clientId: e.clientId,
        },
        sessionAuth: n.success || $Zs(e.accessToken) ? "fresh" : mm() ? "previous" : "none",
      },
    }
  );
}
function P(e) {
  return ldo(
    Vo(),
    (o) => {
      let { claudeAiOauth: r, ...u } = o;
      return r?.refreshToken === "" ? u : o;
    },
    e,
  );
}
async function Zwi(e, { storageV5: o, credentials: r, keepStoredLogin: u = !1 }) {
  let g = oBt();
  if (((JC().wasStoppedBeforeSignIn = g), !u && g)) {
    let C = u7e(),
      L = await P(r).catch((v) => (b(v) === "ELOCKED" ? void 0 : oZr(() => P(r)))),
      N = await Y7e(Vo(), (v) => v.claudeAiOauth?.refreshToken === "", r);
    if (
      N.some((v, z) => {
        let U = L?.[z];
        return v.value === !0 || (v.value === _i && !(U && "result" in U && U.result.success));
      }) ||
      (C && N.every((v) => v.value === _i))
    )
      throw (a("auth_ended_login_kept_place", "not_removed"), new Go(Qwi));
  }
  let n = {
      accountUuid: e.profile?.account?.uuid ?? e.tokenAccount?.uuid,
      organizationUuid: e.profile?.organization?.uuid ?? e.tokenAccount?.organizationUuid,
    },
    T = Dl(async () => {
      let C = await aYo(
        q,
        !0,
        e.accessToken,
        { accountUuid: n.accountUuid, organizationUuid: n.organizationUuid, email: void 0 },
        Q,
      );
      return !(C.served && C.value === !1);
    }),
    y = Boolean(n.organizationUuid) && ed(Cd(), n) && !(await T()),
    _ = kn();
  h7o(!1);
  let O = ed(_, n),
    R = ed(Ov(), n),
    h = await iw(r),
    S =
      R && (h === "env" || h === "fd" || (h === "store" && O)) ? "same_account" : "account_switch",
    k = ed(Cd(), n),
    D = Boolean(n.organizationUuid) && k && ed(await hb(o), n),
    F = u && D,
    M = D && !y,
    x = await jmt({
      clearOnboarding: !1,
      preserveInProcessTokens: !0,
      preserveNonAnthropicAuth: !0,
      keepStoredLogin: F,
      keepManagedSettingsCopy: M,
      storageV5: o,
      preserveQuotaAutoResume: O,
      artifactAccount: S,
      incomingIdentity: n,
      credentials: r,
    }),
    B = !1;
  if (x !== void 0) {
    if (
      !(await MS((L) => {
        let N = { ...L };
        return ((N.primaryApiKey = void 0), gbr(N));
      }, o)) &&
      (await Aao(o)) !== void 0
    )
      t("A sign-in could not take the last account or API key off the config file.", {
        level: "error",
      }),
        (B = !0);
  }
  FGt(null), jlt(null);
  let f = e.profile ?? (await Eve(e.accessToken));
  if (f?.account && f.organization)
    F5o(
      {
        accountUuid: f.account.uuid,
        emailAddress: f.account.email,
        organizationUuid: f.organization.uuid,
        displayName: f.account.display_name || void 0,
        fullName: f.account.full_name || void 0,
        hasExtraUsageEnabled: f.organization.has_extra_usage_enabled ?? void 0,
        billingType: f.organization.billing_type ?? void 0,
        subscriptionCreatedAt: f.organization.subscription_created_at ?? void 0,
        accountCreatedAt: f.account.created_at,
        ccOnboardingFlags: f.organization.cc_onboarding_flags ?? {},
        claudeCodeTrialEndsAt: f.organization.claude_code_trial_ends_at ?? null,
        claudeCodeTrialDurationDays: f.organization.claude_code_trial_duration_days ?? null,
        seatTier: f.organization.seat_tier ?? null,
        singleSeatTeam: f.organization.single_seat_team ?? void 0,
        planDisplayName: K8r(f),
        profileFetchedAt: Date.now(),
      },
      o,
      { isSameAccountSignIn: k },
    );
  else if (e.tokenAccount)
    F5o(
      {
        accountUuid: e.tokenAccount.uuid,
        emailAddress: e.tokenAccount.emailAddress,
        organizationUuid: e.tokenAccount.organizationUuid,
      },
      o,
      { isSameAccountSignIn: k },
    );
  return (
    n2e({ action: "login", success: !0, authMethod: "oauth" }),
    {
      preserveQuotaAutoResume: O,
      artifactAccount: S,
      incomingIdentity: n,
      departingLoginMayRemain: B,
      keepManagedSettingsCopy: M,
      isManagedSettingsSwitchOn: T,
    }
  );
}
async function ebi({
  storageV5: e,
  credentials: o,
  preserveQuotaAutoResume: r = !1,
  incomingIdentity: u,
  keepManagedSettingsCopy: g = !1,
}) {
  if (
    ((JC().wasStoppedByEndedLogin = !1),
    await _br(e, {
      preserveQuotaAutoResume: r,
      artifactAccount: "same_account",
      incomingIdentity: u,
      keepManagedSettingsCopy: g,
    }),
    ae() && o !== void 0)
  )
    await G(o);
  await qet(e, o);
}
async function G(e) {
  rue(), await rp(e);
}
var V =
    "The refused sign-in could not be fully undone: this machine's previous sign-in state could not be confirmed restored, and the refused sign-in was revoked. Sign in again (claude auth login, or /login).",
  X =
    "The refused sign-in could not be fully undone: this machine's previous sign-in state could not be confirmed restored, and the refused sign-in may still be valid. Sign in again (claude auth login, or /login), and ask your admin to revoke it if this device is shared.";
function W_o(e) {
  return e.revoked ? V : X;
}
function J(e) {
  return b(e) === "ELOCKED" || _n(e) || AF(YD(e));
}
function F2t(e) {
  return zH(e instanceof Error ? e.name : void 0) ?? (e === null ? "null" : typeof e);
}
function wlr(e, o) {
  if (J(e)) {
    t(`Rolling back a refused sign-in failed (${o}; ${F2t(e)}: ${b(e) ?? YD(e) ?? "no errno"})`, {
      level: "error",
    });
    return;
  }
  i(
    new A(
      `Rolling back a refused sign-in threw (${o}: ${F2t(e)})`,
      "Rolling back a refused sign-in threw",
    ),
  );
}
async function tbi(e, { storageV5: o, credentials: r }) {
  V0a();
  let u = e?.mintedApiKeyTail,
    g = !1,
    n = JC();
  (n.wasStoppedByEndedLogin = n.wasStoppedBeforeSignIn), (n.isRollingBackSignIn = !0);
  using T = { [Symbol.dispose]: () => void (n.isRollingBackSignIn = !1) };
  if (u !== void 0) {
    for (let h of [EQs, () => K3o(o)])
      try {
        await h();
      } catch (I) {
        wlr(I, "credential store"), (g = !0);
      }
    await MS((h) => {
      let { approved: I, rejected: S } = k7(h);
      return { ...h, customApiKeyResponses: { approved: I.filter((k) => k !== u), rejected: S } };
    }, o);
  }
  if (e === void 0 || e.success) {
    let h = await jmt({
      clearOnboarding: !1,
      preserveNonAnthropicAuth: !0,
      storageV5: o,
      credentials: r,
    });
    return { restored: h === void 0 && !g, revoked: h !== "key_on_file" && u === void 0 };
  }
  s.unset("CLAUDE_CODE_OAUTH_TOKEN"), NV(null), FGt(null), gE();
  let y = e.landedToken,
    _ = !0,
    O = !1;
  if (y !== void 0) {
    let h = y.refreshToken !== null && ve() === "firstParty" ? y.refreshToken : null,
      I = Vo();
    try {
      await ldo(
        I,
        (k) => {
          if (k.claudeAiOauth?.accessToken !== y.accessToken) return k;
          let { claudeAiOauth: D, ...F } = k;
          return F;
        },
        r,
      ),
        (_ = !(await Y7e(I, (k) => k.claudeAiOauth?.accessToken, r)).some(
          (k) => k.value === _i || k.value === y.accessToken,
        ));
    } catch (S) {
      wlr(S, "credential store"), (_ = !1);
    } finally {
      if (h !== null)
        try {
          O = await xUt(h, y.clientId);
        } catch (S) {
          i(
            new A(
              `Revoking a refused sign-in's token threw (${F2t(S)})`,
              "Revoking a refused sign-in's token threw",
            ),
          );
        }
    }
  }
  await _br(o, { artifactAccount: mm() ? "account_switch" : "signed_out", credentials: r });
  let R = await TFi(o);
  return { restored: _ && R, revoked: O };
}
async function G_o(e, o, r) {
  switch (e.reason) {
    case "org_pin_mismatch":
    case "org_verify_failed":
    case "managed_settings_invalid":
      break;
    case "org_pin_api_key_conflict":
    case "provider_not_allowed":
      if (o?.mintedApiKeyTail === void 0) return;
  }
  try {
    return await tbi(o, r);
  } catch (u) {
    return (wlr(u, "sign-out"), { restored: !1, revoked: !1 });
  }
}
export { Qwi, PQe, N2t, Zwi, ebi, W_o, F2t, wlr, tbi, G_o };
