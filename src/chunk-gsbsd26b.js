// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { bW } from "/$bunfs/root/chunk-fpen4vnx.js";
import { F, DJe, Iln, NV, HUe, FGt, $Gt } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, d, b, HE } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import {
  Xfd,
  yQs,
  q8r,
  xUt,
  YA,
  Yat,
  phd,
  J3,
  Mie,
  K3o,
  rue,
  ed,
  Cd,
  p7r,
  b7,
  lz,
  MS,
  Aao,
  Cao,
  hye,
  k7,
  Pao,
  zao,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { lln } from "/$bunfs/root/chunk-mf6byc4a.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Jn, ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { jlt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { _i, krn, oZr, vKe, Vo, xri } from "/$bunfs/root/chunk-26kyw2j4.js";
import { evd } from "/$bunfs/root/chunk-pjr6yk99.js";
import { _j, K8l, KJ } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { Z9o } from "/$bunfs/root/chunk-mhm9rzvq.js";
import { O4 } from "/$bunfs/root/chunk-pwjrdk19.js";
import { RSl } from "/$bunfs/root/chunk-np1fe358.js";
import { Lle, jFi } from "/$bunfs/root/chunk-tw12450s.js";
import { IP } from "/$bunfs/root/chunk-80fdvzwc.js";
import { RNe, psd } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { OQ, i6o } from "/$bunfs/root/chunk-abj28dzx.js";
import { kjl } from "/$bunfs/root/chunk-nmxv13n0.js";
import { krd } from "/$bunfs/root/chunk-jzqawf6h.js";
import { n2e } from "/$bunfs/root/chunk-yhn4vepf.js";
import { Vzs } from "/$bunfs/root/chunk-ny8905g4.js";
import { Zxn, oo } from "/$bunfs/root/chunk-0m0jz756.js";
import { OLr, h$l, g$l } from "/$bunfs/root/chunk-nabj303b.js";
import { NAa } from "/$bunfs/root/chunk-s0722ngg.js";
import { Z7t } from "/$bunfs/root/chunk-aamye81m.js";
import { drd } from "/$bunfs/root/chunk-xzdcfcp4.js";
import { A8, Dle } from "/$bunfs/root/chunk-te0m7wzd.js";
import { bbr } from "/$bunfs/root/chunk-43srg78m.js";
import { mnd } from "/$bunfs/root/chunk-dy3jp6b1.js";
import { hSl } from "/$bunfs/root/chunk-kea9kwcq.js";
import { k5 } from "/$bunfs/root/chunk-m1cbc0k6.js";
import { EAr, TPo } from "/$bunfs/root/chunk-5pwjqrpx.js";
import { VAe } from "/$bunfs/root/chunk-swgybkkn.js";
import { ECo } from "/$bunfs/root/chunk-p3j2b19r.js";
import { Fzs } from "/$bunfs/root/chunk-rhesfy3k.js";
import { Uoi, Y7e } from "/$bunfs/root/chunk-a75vhypm.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
var B = null;
function gbr(e) {
  return (
    (e.oauthAccount = void 0),
    (e.connectorFileSendsAllowedV1 = void 0),
    (e.managedSettingsNoticeSeenOrg = void 0),
    (e.trainingConsentSettledAt = void 0),
    (e.firstWeek = void 0),
    (e.additionalModelOptionsCache = void 0),
    (e.additionalModelOptionsAnsweredAt = void 0),
    (e.additionalModelCostsCache = void 0),
    (e.modelAccessCache = void 0),
    (e.orgModelDefaultCache = void 0),
    (e.codeReviewOffOrgUuid = void 0),
    (e.cachedArtifactRoster = void 0),
    (e.artifactRosterDenied = void 0),
    (e.lastSeenOrgDefaultUpdatedAt = void 0),
    (e.clientDataCache = void 0),
    (e.clientDataCacheSlots = void 0),
    (e.autoCompactWindowsCache = void 0),
    (e.cachedUsageUtilization = void 0),
    (e.metricsStatusCache = void 0),
    (e.metricsStatusCacheByPrincipal = void 0),
    (e.githubWebConnectionStatusCache = void 0),
    (e.unusedLimitResetStatusCache = void 0),
    (e.promoCreditCheck = void 0),
    (e.startupPrefetchedAt = void 0),
    e
  );
}
async function TFi(e) {
  let o = await MS((f) => gbr({ ...f }), e);
  return (DJe(void 0), o || (await Aao(e)) === void 0);
}
function ybr(e) {
  let o = { ...e };
  return (
    delete o.claudeAiOauth,
    delete o.organizationUuid,
    delete o.trustedDeviceToken,
    delete o.trustedDeviceEnrolledAfterRefusalAtMs,
    delete o.enterpriseGateway,
    delete o.designOauth,
    delete o.chatHistoryOauth,
    delete o.cloudSessionsOauth,
    delete o.cloudSessionsSignInEnded,
    delete o.hybridOauth,
    delete o.hybridGatewayAuth,
    delete o.hybridGatewayIdp,
    o
  );
}
async function x(e) {
  let o = e?.chatHistoryOauth;
  if (o?.accessToken) await xUt(o.accessToken, o.clientId, "access_token");
}
async function j(e, o, f) {
  let m = Date.now() + 5000;
  for (let k = o(); k && Date.now() < m; k = o())
    await ue(
      k.catch(() => {}),
      m - Date.now(),
    );
  let p = Vo();
  p.invalidateCache?.();
  let u = (await p.readAsync(f))?.[e];
  if (u) await Z9o(u, f, e === "enterpriseGateway");
}
async function q(e) {
  await krn(async () => {
    let o = !1;
    if (
      (await e.mutate((f) => {
        let m = ybr(f),
          p = Object.keys(m).length;
        return (
          (o = p === 0 && Object.keys(f).length > 0), p === Object.keys(f).length || o ? f : m
        );
      }),
      o)
    )
      await e.delete();
  });
}
var Ohn = "Your account or API key may still be in the config file. Run claude auth logout.";
function fKn() {
  return `Logged out on this computer, but Anthropic didn't confirm the login was revoked. It may still work until you revoke it at ${lln()}`;
}
var V = 500;
async function jmt({
  clearOnboarding: e = !1,
  preserveInProcessTokens: o = !1,
  preserveNonAnthropicAuth: f = !1,
  keepStoredLogin: m = !1,
  keepManagedSettingsCopy: p = !1,
  storageV5: u,
  preserveQuotaAutoResume: k = !1,
  artifactAccount: S = "signed_out",
  incomingIdentity: M,
  credentials: y,
}) {
  let { flushTelemetry: U } = await import("/$bunfs/root/chunk-w6vb66mr.js");
  await U();
  let O,
    _,
    R = !o && ve() === "firstParty",
    D = Cd(),
    N = R && (Yat(D?.organizationType ?? void 0) !== null || p7r.has(D?.billingType ?? "none")),
    Y = performance.now(),
    L = !1,
    G = !1;
  if (R) {
    let r = Vo();
    r.invalidateCache?.();
    let n = await r.readAsync(y),
      l = n?.claudeAiOauth;
    if (((L = l !== void 0), l?.refreshToken))
      (O = l),
        (_ = { refreshToken: l.refreshToken, result: await q8r(l.refreshToken, l.clientId) });
    let g = n?.designOauth;
    if (g?.refreshToken) await YA(g.refreshToken, g.clientId);
    await x(n);
    let h = n?.cloudSessionsOauth;
    if (h?.refreshToken) await YA(h.refreshToken, h.clientId);
  }
  if (ve() === "gateway") await j("enterpriseGateway", $Gt, y);
  {
    let { getHybridHelperRuns: r } = await import("/$bunfs/root/chunk-sqjcphr3.js");
    await j("hybridGatewayAuth", () => r().gatewaySignIn.refreshInFlight, y);
  }
  if (!o) s.unset("CLAUDE_CODE_OAUTH_TOKEN"), NV(null);
  await K3o(u),
    await hSl({
      revoke: !o && ve() === "firstParty" ? ({ refreshToken: r, clientId: n }) => YA(r, n) : void 0,
    }),
    zao();
  let w = Vo(),
    T,
    E = !1;
  if (f) {
    if (ve() === "firstParty") {
      w.invalidateCache?.();
      let r = await w.readAsync(y),
        n = r?.designOauth;
      if (n?.refreshToken) await YA(n.refreshToken, n.clientId);
      await x(r);
    }
    E = await krn(async () => {
      let r = m;
      if (m) {
        let l = await ue(
            hye(u).catch(() => {
              return;
            }),
            V,
          ),
          g = Cd();
        if (((r = (g === void 0 || ed(g, M)) && (l === void 0 || ed(Cao(l), M))), !r))
          t(
            "[performLogout] re-login: the account entry no longer names the account the sign-in judged it by; removing the stored login",
          );
      }
      return (
        await w.mutate((l) => {
          T = l.hybridOauth;
          let g = ybr(l);
          if (!r || !l.claudeAiOauth) return g;
          let h = { ...g, claudeAiOauth: l.claudeAiOauth };
          return Object.keys(h).length === Object.keys(l).length ? l : h;
        }, y)
      ).success
        ? r
        : m;
    }).catch((r) => {
      let n = b(r);
      if (n === "EPERM" || n === "ENOENT" || HE(r))
        t(`[performLogout] re-login secure-storage prune failed (${n}): ${d(r)}`, {
          level: "error",
        });
      else i(r);
      return m;
    });
    for (let r of xri())
      await q(r).catch((n) => {
        t(`[performLogout] re-login prune of ${r.name} failed: ${d(n)}`, { level: "error" });
      });
  } else {
    let r = !1,
      n = async () => {
        r = !0;
        let l = await J(w, y),
          g = l?.coworkRemoteDevice;
        if (l?.claudeAiOauth?.refreshToken) O = l.claudeAiOauth;
        let h = N && !L && l?.claudeAiOauth === void 0,
          W = h
            ? await Y7e(Uoi(w).at(-1) ?? w, (C) => Boolean(C.claudeAiOauth?.refreshToken), y)
            : [];
        (T = l?.hybridOauth), await w.delete(y);
        let P = evd(h && l === void 0 ? 1 / 0 : Y);
        if (
          ((G =
            (N && P === "removed") ||
            W.some((C) => C.value !== !1) ||
            (h && (P === void 0 ? l === void 0 : P === "left"))),
          g && Object.keys(g).length > 0)
        )
          await Q(w, g, y);
        for (let C of xri()) await C.delete();
      };
    await krn(n).catch((l) => {
      if (r) throw l;
      return (i(l), oZr(n));
    });
  }
  if ((zao(), await EAr(), T?.refreshToken)) {
    let { revokeHybridSignIn: r } = await import("/$bunfs/root/chunk-znr3sgeb.js");
    await r(T);
  }
  {
    let { rereadSignIn: r } = await import("/$bunfs/root/chunk-7vpgmbc8.js");
    await psd(u, async () => (await r()) === null);
  }
  HUe(null);
  {
    let { resetIdentityProviderGrant: r, holdHybridGatewayAuth: n } = await import(
      "/$bunfs/root/chunk-sqjcphr3.js"
    );
    n(null), r();
  }
  FGt(null),
    jlt(null),
    await _br(u, {
      preserveQuotaAutoResume: k,
      artifactAccount: S,
      incomingIdentity: M,
      keepStoredLogin: E,
      keepManagedSettingsCopy: p && (E || !m),
      credentials: y,
    });
  let K = await MS((r) => {
    let n = { ...r };
    if (((n.primaryApiKey = void 0), e)) {
      if (
        ((n.hasCompletedOnboarding = !1),
        (n.subscriptionNoticeCount = 0),
        (n.hasAvailableSubscription = !1),
        n.customApiKeyResponses !== void 0)
      )
        n.customApiKeyResponses = { approved: [], rejected: k7(n).rejected };
      let l = ECo;
      if (n.seenNotifications?.[l] !== void 0) {
        let { [l]: g, ...h } = n.seenNotifications;
        n.seenNotifications = h;
      }
    }
    if ((gbr(n), ed(r.oauthAccount, M))) n.firstWeek = r.firstWeek;
    return n;
  }, u);
  await z(), await jFi(u), DJe(void 0);
  let I = !1;
  if (R && !f && O?.refreshToken) {
    let { refreshToken: r, clientId: n } = O;
    I =
      (r === _?.refreshToken && _.result !== "retryable" ? _.result : await q8r(r, n)) !==
      "acknowledged";
  }
  let H = K ? void 0 : await Aao(u);
  if (H !== void 0)
    return (a("oauth_logout", "config_not_saved"), H === "key" ? "key_on_file" : "account_on_file");
  if (I || G)
    return (a("oauth_logout", I ? "revoke_unconfirmed" : "login_unreadable"), "revoke_unconfirmed");
  c("oauth_logout");
  return;
}
async function z() {}
async function _br(
  e,
  {
    preserveQuotaAutoResume: o = !1,
    artifactAccount: f = "signed_out",
    incomingIdentity: m,
    keepStoredLogin: p = !1,
    keepManagedSettingsCopy: u = !1,
    credentials: k,
  } = {},
) {
  if (_j()) Iln(!1);
  if ((rue(), ae() && k === void 0)) vKe();
  if (
    (O4(),
    Pao(),
    Jn().providerCache.clientDataFetches.clear(),
    (Jn().providerCache.servedMixRecipe = void 0),
    (Jn().fetchedModelCosts = void 0),
    OQ()?.source === "served")
  )
    i6o();
  J3(),
    Jn().providerCache.modelConfigs.clear(),
    Jn().providerCache.validatedModels.clear(),
    phd(),
    Xfd(),
    Mie(),
    yQs(),
    Lle(F().host),
    Zxn(oo().gzipRequestBody.blockStore),
    RNe();
  let S = F();
  if (
    (kjl(S.host),
    B?.forgetClaudeCodeKeyHeard(),
    B?.recordServerAccountMemoryWord(void 0),
    mnd(S.host),
    krd(f, m),
    f !== "same_account")
  )
    drd(S), Fzs("account_change"), Vzs("account_change");
  if ((Z7t.of(S).clear(), VAe.of(S.host).clear(), b7(), IP(S, "account_change"), !p)) lz();
  if (
    (Dle.cache?.clear?.(),
    A8.cache?.clear?.(),
    bbr(),
    await TPo(e, { keepManagedSettingsCopy: u }),
    await NAa(),
    RSl(),
    h$l(),
    g$l(),
    !o)
  )
    k5("account_switch"), KJ("account_switch"), K8l();
  OLr();
}
async function gzd({ exit: e, setError: o, setInfo: f, storageV5: m, credentials: p }) {
  f("Signing out\u2026"), n2e({ action: "logout", success: !0, authMethod: "oauth" });
  try {
    let u = await jmt({ clearOnboarding: !0, storageV5: m, credentials: p });
    if (u === "key_on_file" || u === "account_on_file")
      throw new A(Ohn, "logout could not save the config file");
    if (u === "revoke_unconfirmed")
      bW(
        () =>
          void process.stderr.write(`${fKn()}
`),
      );
    e();
  } catch (u) {
    i(u), o(`Couldn't sign out \u2014 ${u instanceof Error ? u.message : String(u)}`);
  }
}
async function Q(e, o, f) {
  let m;
  for (let p = 0; p < 2; p++)
    try {
      let u = await e.mutate(() => ({ coworkRemoteDevice: o }), f);
      if (u.success) return;
      if (
        ((m = Error(
          "logout: the device identity could not be written back after the credential wipe",
        )),
        !u.transient)
      )
        break;
    } catch (u) {
      m = u;
    }
  i(m);
}
async function J(e, o) {
  for (let f = 0; f < 2; f++) {
    let m = await (e.readAsyncStrict?.(o) ?? e.readAsync(o));
    if (m !== _i) return m;
  }
  i(
    Error(
      "logout: secure storage could not be read, so the device identity is not carried across the wipe",
    ),
  );
  return;
}
export { gbr, TFi, ybr, Ohn, fKn, jmt, _br, gzd };
