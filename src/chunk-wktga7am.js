// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { dl } from "/$bunfs/root/chunk-z5temhpa.js";
import { Ur, en, ti } from "/$bunfs/root/chunk-a897rq0n.js";
import { ve, _l } from "/$bunfs/root/chunk-b6qnje9k.js";
import { OZo, wV, Up, y_e, Qw } from "/$bunfs/root/chunk-km97xqf9.js";
import {
  jat,
  W8r,
  ya,
  Qm,
  fl,
  cy,
  mm,
  HFe,
  jMn,
  kn,
  $h,
  JZs,
  EOe,
  cH,
  ys,
  ZP,
  N$,
  QPa,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { HXs, vud, x$, Aud, GXs, tUt, Jp, wtn } from "/$bunfs/root/chunk-s0722ngg.js";
import { fVo, xrd } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { CJ } from "/$bunfs/root/chunk-j78hbbk5.js";
import { fIt } from "/$bunfs/root/chunk-qaek8bv7.js";
import { wyn, Xh, Hht } from "/$bunfs/root/chunk-5pwjqrpx.js";
import { hVt, qRi, YRi } from "/$bunfs/root/chunk-npmkbmgk.js";
import { MG } from "/$bunfs/root/chunk-0n058epa.js";
import { hDn, qYo } from "/$bunfs/root/chunk-5e0we5q3.js";
import { As } from "/$bunfs/root/chunk-apg6jyjw.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
function K(e, n) {
  let r = JZs(n.tier, n.tierVerifiedAtMs, e.graceTtlHours, n.nowMs ?? Date.now());
  if (r !== null || n.tier === null) return { tier: r, credentialShape: n.credentialShape };
  return {
    tier: null,
    credentialShape: n.credentialShape === "stored_login" ? "untiered_login" : n.credentialShape,
  };
}
function Qqe(e, n) {
  if (n.provider !== "firstParty") return { candidate: !1, exclusion: "provider" };
  if (!n.firstPartyBaseUrl) return { candidate: !1, exclusion: "base_url" };
  if (n.authRecoveryCommand) return { candidate: !1, exclusion: "auth_command" };
  let r = K(e, n);
  switch (r.credentialShape) {
    case "stored_login":
    case "untiered_login":
      break;
    case "api_key":
    case "env_token_only":
    case "key_helper_only":
    case "none":
      return { candidate: !1, exclusion: "credential_shape" };
  }
  let o =
    hDn(r.tier) || r.credentialShape !== "untiered_login" || n.storedLoginOrigin !== !0
      ? r.tier
      : (e.plans[0] ?? "team");
  if (!hDn(o)) return { candidate: !1, exclusion: "tier_unknown" };
  if (!e.enabled) return { candidate: !1, exclusion: "flag_off" };
  if (!e.plans.includes(o)) return { candidate: !1, exclusion: "tier_not_in_plans" };
  if (n.hostToken === !0 && !e.hostTokens) return { candidate: !1, exclusion: "host_token" };
  if (!YRi(e, n.bucket)) return { candidate: !1, exclusion: "rollout_percent" };
  return { candidate: !0, tier: o };
}
var Y = 3600000;
function Lhs(e, n) {
  if (e.exemptReasons.includes(n)) return !0;
  return n === "refused_not_entitled" && !e.refuseNotEntitled;
}
function J(e, n) {
  if (qYo(e.reason) === "fetched") return "fetched";
  if (!e.hasAdmittedCache) return "no";
  if (e.admittedCacheAgeMs === void 0 || e.admittedCacheAgeMs < 0) return "no";
  return e.admittedCacheAgeMs <= n * Y ? "cached" : "no";
}
function DKt(e) {
  let { flag: n, candidacy: r, surface: o } = e,
    a = e.blockedMs ?? 0;
  if (!n.enabled || !r.candidate) return { verdict: "pass", blockedMs: a, surface: o };
  let c = [
      ["policy", e.policy],
      ["settings", e.settings],
    ],
    u = !1;
  for (let [f, l] of c) {
    if (qYo(l.reason) !== "refused") continue;
    if (Lhs(n, l.reason)) {
      u = !0;
      continue;
    }
    return { verdict: "refused", reason: l.reason, resource: f, blockedMs: a, surface: o };
  }
  let d = !1,
    g;
  for (let [f, l] of c) {
    let h = J(l, n.graceTtlHours);
    if (h === "fetched") continue;
    if (h === "cached") {
      d = !0;
      continue;
    }
    if (Lhs(n, l.reason)) {
      u = !0;
      continue;
    }
    if (
      g === void 0 ||
      (g[1].reason === "unavailable_pending" && l.reason !== "unavailable_pending")
    )
      g = [f, l];
  }
  if (g !== void 0)
    return { verdict: "blocked", reason: g[1].reason, resource: g[0], blockedMs: a, surface: o };
  return { verdict: u ? "pass_exempt" : d ? "pass_cached" : "pass", blockedMs: a, surface: o };
}
function Q(e) {
  if (e.hasOAuthToken && e.oauthEffective)
    return e.subscriptionType === null ? "untiered_login" : "stored_login";
  if (e.apiKeyEnv) return "api_key";
  if (e.envToken) return "env_token_only";
  if (e.keyHelper) return "key_helper_only";
  return "none";
}
function y() {
  try {
    switch (fl().source) {
      case "claude.ai":
        return ya();
      case "CCR_OAUTH_TOKEN_FILE":
      case "CLAUDE_CODE_OAUTH_TOKEN_FILE_DESCRIPTOR":
        return ya() && $h();
      default:
        return !1;
    }
  } catch {
    return !0;
  }
}
function X() {
  try {
    return ya();
  } catch {
    return !1;
  }
}
function F() {
  let e = mm();
  return Q({
    hasOAuthToken: e,
    oauthEffective: e && X(),
    subscriptionType: HFe(),
    apiKeyEnv: !!s.ANTHROPIC_API_KEY,
    envToken: Qm() !== void 0,
    keyHelper: cy() !== void 0,
  });
}
function gfn(e) {
  let n = F(),
    r = y();
  return {
    provider: ve(),
    firstPartyBaseUrl: _l(),
    authRecoveryCommand: e.authRecoveryCommand,
    tier: HFe(),
    credentialShape: n,
    storedLoginOrigin: r,
    hostToken: n === "stored_login" && !r,
    tierVerifiedAtMs: jMn(),
    nowMs: Date.now(),
    bucket: qRi(N$()),
  };
}
function _(e, n) {
  let r = it(e, n);
  return typeof r === "string" ? r : void 0;
}
function M(e, n) {
  let r = it(e, n);
  return typeof r === "number" ? r : void 0;
}
function Z(e, n) {
  let r = M(n, "policy_cache_age_ms"),
    o = e?.hadCache === !0 || e?.source === "cache",
    a = { hasAdmittedCache: o, admittedCacheAgeMs: o ? r : void 0 };
  if (_(n, "policy_ineligible_reason") !== void 0 || e?.source === "ineligible")
    return { ...a, reason: "not_attempted" };
  let c = _(n, "policy_load_state");
  if (c === "succeeded" || n?.policy_live_verdict === !0 || e?.source === "fetch")
    return { ...a, reason: "ok" };
  if (e?.source === "none") return { ...a, reason: "none_configured" };
  if (c === "in_flight" || c === "not_started" || (c === void 0 && e === void 0))
    return { ...a, reason: "unavailable_pending" };
  let u = _(n, "policy_server_error_code"),
    d = _(n, "policy_server_auth_denial"),
    g = M(n, "policy_http_status");
  return {
    ...a,
    reason: S(
      _(n, "policy_error_code"),
      _(n, "policy_credential_state"),
      g,
      _(n, "policy_server_error_type"),
      HXs.find((f) => f === u),
      vud.find((f) => f === d),
    ),
    httpStatus: g,
  };
}
function cur(e) {
  return e === 429 || e === 408 || e === 409 || e === 425;
}
function uur(e) {
  return e === "other" ? void 0 : e;
}
function H(e, n, r) {
  return e === "dead" && QPa(n, r) !== "organization";
}
function Hhs(e, n, r, o) {
  if (uur(n) === void 0) return;
  let a = QPa(r, o);
  if (a === "organization") return "refused_not_entitled";
  if (a === "credential") return "refused_credential";
  if (e === 404) return "none_configured";
  if (e === 401 || e === void 0) return;
  if (e === 403) return "refused_not_entitled";
  if (cur(e) || e >= 500) return;
  return "unavailable_server";
}
function S(e, n, r, o, a, c) {
  if (H(n, a, c)) return "refused_credential";
  let u = uur(o),
    d = Hhs(r, u, a, c);
  if (d !== void 0 && (e === "auth_failed" || e === "request_failed")) return d;
  switch (e) {
    case "auth_failed":
      if (n === "dead") return "refused_credential";
      if (r === 401) return "unavailable_credential_refresh";
      if (r === 403) return "blocked_by_intermediary";
      if (r === void 0 && u === void 0)
        return n === void 0 ? "client_no_credentials" : "unavailable_credential_refresh";
      return "refused_not_entitled";
    case "timeout":
      return "unavailable_timeout";
    case "network_error":
      return "unavailable_connect";
    case "request_failed":
      if (cur(r)) return "unavailable_rate_limited";
      if (r === 304 || r === 404) return "blocked_by_intermediary";
      return r === void 0 ? "unavailable_connect" : "unavailable_server";
    case "spurious_304":
    case "stale_tunnel_credential":
      return "unavailable_server";
    case "parse_failed":
      return "blocked_by_intermediary";
    case "session_changed":
    case void 0:
      return "unavailable_pending";
    default:
      return "client_error";
  }
}
function w() {
  let e = !1;
  try {
    e = Qw() !== null;
  } catch {
    e = !1;
  }
  let n;
  try {
    n = e ? xrd() : void 0;
  } catch {
    n = void 0;
  }
  return { present: e, ageMs: n };
}
var ee = new Set(["sandboxed_entrypoint", "claude_tag", "hermetic_remote_session"]);
function R(e, n, r, o = { present: !1, ageMs: void 0 }, a = !1) {
  let c = o.present || e?.hadCache === !0 || e?.source === "cache" || n?.state === "stale_cache",
    u = { hasAdmittedCache: c, admittedCacheAgeMs: c ? o.ageMs : void 0 },
    d = r ?? (n?.state === "ineligible" ? n.reason : void 0);
  if (d !== void 0 || e?.source === "ineligible")
    return { ...u, reason: d !== void 0 && ee.has(d) && !a ? "not_required" : "not_attempted" };
  if (n?.state === "ok") return { ...u, reason: n.hasSettings ? "ok" : "none_configured" };
  if (e?.source === "fetch") return { ...u, reason: "ok" };
  if (e?.source === "none") return { ...u, reason: "none_configured" };
  if (n?.state === "failed" || n?.state === "stale_cache")
    return {
      ...u,
      reason: te(
        n.failure.errorKind,
        n.failure.httpStatus,
        n.failure.serverErrorType,
        n.failure.credentialState,
        n.failure.serverErrorCode,
        n.failure.serverAuthDenial,
        n.failure.noResponse,
      ),
      httpStatus: n.failure.httpStatus,
    };
  if (e?.source === "error" || e?.source === "rejected") return { ...u, reason: "client_error" };
  return { ...u, reason: "unavailable_pending" };
}
function te(e, n, r, o, a, c, u) {
  if (H(o, a, c)) return "refused_credential";
  let d = uur(r),
    f = Hhs(n ?? (e === "http_401" ? 401 : e === "http_403" ? 403 : void 0), d, a, c);
  if (f !== void 0 && (e === "http_401" || e === "http_403" || e === "http_4xx")) return f;
  switch (e) {
    case "http_401":
      return o === "dead" ? "refused_credential" : "unavailable_credential_refresh";
    case "profile_credential_error":
      return "refused_credential";
    case "http_403":
      return o === "dead" ? "refused_credential" : "blocked_by_intermediary";
    case "parse_error":
      return "blocked_by_intermediary";
    case "http_4xx":
      if (cur(n)) return "unavailable_rate_limited";
      return "blocked_by_intermediary";
    case "ruled_empty":
    case "sign_in_off":
      return "unavailable_settings_unusable";
    case "http_5xx":
      return "unavailable_server";
    case "timeout":
      return "unavailable_timeout";
    case "network_error":
      return "unavailable_connect";
    case "no_auth_available":
    case "api_key_not_sent":
      return "client_no_credentials";
    case "unknown_error":
      if (n === 304) return "blocked_by_intermediary";
      return u === !0 ? "unavailable_connect" : "client_error";
    default:
      return "client_error";
  }
}
function ne() {
  return ye() ? "noninteractive" : "startup";
}
function re(e, n, r, o, a, c = "fallback", u = { present: !1, ageMs: void 0 }, d = !1, g) {
  let f = Qqe(e, n),
    l = Qqe({ ...e, enabled: !0, plans: ["team", "enterprise"], percent: 100 }, n),
    h = Z(r.policy, r.policyGateFields),
    b = R(r.settings, o, a, u, d),
    P = {
      flag: { ...e, enabled: !0, plans: ["team", "enterprise"], percent: 100 },
      candidacy: l,
      policy: h,
      settings: b,
      surface: ne(),
    },
    k = DKt(P);
  return {
    decision: p(k.verdict),
    decision_reason: me(k.reason),
    decision_resource: me(k.resource),
    surface: p(k.surface),
    blocked_ms: 0,
    candidate_if_armed: l.candidate,
    exclusion_if_armed: me(l.candidate ? void 0 : l.exclusion),
    candidate_now: f.candidate,
    exclusion_now: me(f.candidate ? void 0 : f.exclusion),
    flag_enabled: e.enabled,
    flag_source: p(c),
    flag_percent: e.percent,
    grace_ttl_hours: e.graceTtlHours,
    tier: me(ce(n.tier)),
    credential_shape: p(n.credentialShape),
    policy_reason: p(h.reason),
    policy_has_cache: h.hasAdmittedCache,
    policy_cache_age_ms: h.admittedCacheAgeMs,
    settings_reason: p(b.reason),
    settings_has_cache: b.hasAdmittedCache,
    settings_cache_age_ms: b.admittedCacheAgeMs,
    ...ie(P, g),
  };
}
function ie(e, n) {
  if (n === void 0) return {};
  try {
    let r = n();
    return {
      settings_stored_copy: p(r.settings.storedCopy),
      policy_stored_copy: p(r.policy.storedCopy),
      settings_live_signed: p(r.settings.liveSigned),
      policy_live_signed: p(r.policy.liveSigned),
      decision_if_strict: p(oe(e, r)),
    };
  } catch (r) {
    return (
      i(
        new A(
          `org-config gate: the signature facts threw (${x$(r)})`,
          "org-config gate: the signature facts threw",
        ),
      ),
      {}
    );
  }
}
function oe(e, n) {
  let r = D(e, n, !0),
    o = D(e, n, !1);
  return r === o ? r : "pending";
}
function D(e, n, r) {
  return DKt({ ...e, policy: L(e.policy, n.policy, r), settings: L(e.settings, n.settings, r) })
    .verdict;
}
function L(e, { storedCopy: n }, r) {
  return n === "trusted" || n === "not_read" || (n === "pending" && r)
    ? e
    : { ...e, hasAdmittedCache: !1, admittedCacheAgeMs: void 0 };
}
function Fnl(e) {
  Aud(
    (n) => {
      let { flag: r, source: o } = hVt();
      return re(r, gfn(e), n, Up(), wV(), o, w(), y(), e.readSignatureFacts);
    },
    e.settle === void 0 ? void 0 : de(e.settle, ae),
  );
}
var ae = 35000;
function de(e, n) {
  return () => Promise.race([e().catch(() => {}), G(n, void 0, { unref: !0 })]);
}
function ce(e) {
  switch (e) {
    case "max":
    case "pro":
    case "team":
    case "enterprise":
      return e;
    default:
      return;
  }
}
function ge(e) {
  let n = { hasAdmittedCache: e.hasCache, admittedCacheAgeMs: e.hasCache ? e.cacheAgeMs : void 0 };
  if (!e.eligible) return { ...n, reason: "not_attempted" };
  let r = !e.loadFromEarlierGeneration;
  if (e.liveVerdict || (r && e.loadState === "succeeded")) return { ...n, reason: "ok" };
  let o = e.latestLoad;
  if (o !== void 0)
    return o.succeeded
      ? { ...n, reason: "ok" }
      : {
          ...n,
          reason: S(
            o.errorCode,
            o.credentialState,
            o.httpStatus,
            o.serverErrorType,
            o.serverErrorCode,
            o.serverAuthDenial,
          ),
          httpStatus: o.httpStatus,
        };
  if (!r) return { ...n, reason: "unavailable_pending" };
  if (e.loadState === "not_started" || e.loadState === "in_flight") {
    let a = e.loadLastAttempt;
    return a === void 0
      ? { ...n, reason: "unavailable_pending" }
      : {
          ...n,
          reason: S(
            a.errorCode,
            "unknown",
            a.httpStatus,
            a.serverErrorType,
            a.serverErrorCode,
            a.serverAuthDenial,
          ),
          httpStatus: a.httpStatus,
        };
  }
  return {
    ...n,
    reason: S(
      e.loadErrorCode,
      e.loadCredentialState,
      e.loadHttpStatus,
      e.loadServerErrorType,
      e.loadServerErrorCode,
      e.loadServerAuthDenial,
    ),
    httpStatus: e.loadHttpStatus,
  };
}
function WEi() {
  return ge(GXs());
}
function GEi() {
  return R(void 0, Up(), wV(), w(), y());
}
function W() {
  return { policy: WEi(), settings: GEi() };
}
function z(e, n) {
  let r = n === void 0 ? void 0 : e[n].httpStatus,
    o = kn()?.organizationName;
  return { organizationName: o === void 0 || o === null ? void 0 : As(o), httpStatus: r };
}
var N =
  "api.anthropic.com/api/claude_code/policy_limits and api.anthropic.com/api/claude_code/settings";
function m(e) {
  let n = e.organizationName !== void 0 ? As(e.organizationName).trim() : "";
  return n !== "" ? n : "Your organization";
}
function C(e) {
  return e.requestId !== void 0 ? ` Request id: ${As(e.requestId)}.` : "";
}
function Nhs(e, n = {}) {
  if (e.verdict === "pass" || e.verdict === "pass_cached" || e.verdict === "pass_exempt") return;
  switch (e.reason) {
    case "refused_credential":
      return "Your Claude session has expired. Sign in again to continue (claude auth login).";
    case "refused_not_entitled":
      return `${m(n)} doesn't allow Claude Code for this account. Ask an admin of your organization, or sign in with a different account (claude auth login).${C(n)}`;
    case "refused_other":
      return `${m(n)} refused this session's organization settings${n.httpStatus !== void 0 ? ` (HTTP ${n.httpStatus})` : ""}. Sign in again, or ask an admin of your organization.${C(n)}`;
    case "blocked_by_intermediary":
      return `Claude Code couldn't load your organization's settings: the reply came from a network proxy, not Anthropic${n.httpStatus !== void 0 ? ` (HTTP ${n.httpStatus}, no request id)` : ""}. ${m(n)} requires these settings before a session can start. Ask IT to allow HTTPS to ${N}, then retry.`;
    case "unavailable_timeout":
      return `Claude Code couldn't load your organization's settings (timed out). ${m(n)} requires them before a session can start. ${v(e)} check https://status.anthropic.com if this persists.${C(n)}${wyn()}`;
    case "unavailable_connect":
      return `Claude Code couldn't reach Anthropic to load your organization's settings (could not connect). ${m(n)} requires them before a session can start. Check your network connection and retry; if you are on a corporate network, ask IT to allow HTTPS to ${N}.${wyn()}`;
    case "unavailable_server":
      return `Claude Code couldn't load your organization's settings: Anthropic returned an error${n.httpStatus !== void 0 ? ` (HTTP ${n.httpStatus})` : ""}. ${m(n)} requires them before a session can start. ${v(e)} check https://status.anthropic.com if this persists.${C(n)}`;
    case "unavailable_rate_limited":
      return `Claude Code couldn't load your organization's settings: Anthropic asked it to retry shortly${n.httpStatus !== void 0 ? ` (HTTP ${n.httpStatus})` : ""}. ${m(n)} requires them before a session can start. ${v(e)} check https://status.anthropic.com if this persists.${C(n)}`;
    case "unavailable_credential_refresh":
      return e.surface === "noninteractive"
        ? `Claude Code couldn't verify your sign-in with Anthropic yet (its sign-in token was still being refreshed, often by another Claude Code process), so it couldn't load your organization's settings. ${m(n)} requires them before a session can start. ${v(e)} if this persists, sign in again (claude auth login).${C(n)}`
        : `Claude Code couldn't verify your sign-in with Anthropic yet, so it couldn't load your organization's settings. ${m(n)} requires them before a session can start. ${v(e)} if this persists, sign in again (claude auth login).${C(n)}`;
    case "unavailable_pending":
      return `Claude Code is still loading your organization's settings. ${m(n)} requires them before a session can start; this usually takes a few seconds.`;
    case "unavailable_settings_unusable":
      return `Claude Code couldn't apply your organization's managed settings: none of the settings the server returned could be applied as written. ${m(n)} requires them before a session can start. Ask your administrator to fix the published settings, then retry.${C(n)}`;
    case "client_no_credentials":
    case "client_error":
      return `Claude Code couldn't load your organization's settings because of an internal error. ${m(n)} requires them before a session can start. Retry, and if this persists report it with /bug.${C(n)}`;
    case "not_attempted":
      return `Claude Code does not load your organization's settings in the mode this session was launched in, and ${m(n)} requires them before a session can start. If CLAUDE_CODE_ENTRYPOINT or a remote-session variable is set in your environment, unset it and start Claude Code again; otherwise sign in again (claude auth login).`;
    case "ok":
    case "none_configured":
    case "not_required":
    case void 0:
      return;
  }
}
function v(e) {
  switch (e.surface) {
    case "startup":
      return "Retrying;";
    case "noninteractive":
      return "Try again;";
    case "login":
      return "Retry shortly;";
  }
}
function RAe(e) {
  return e.verdict === "blocked" || e.verdict === "refused";
}
function fur(e) {
  return e.verdict === "refused" ? "org_config_refused" : "org_config_required_unavailable";
}
function zEi(e) {
  return (
    e.verdict === "refused" ||
    e.reason === "not_attempted" ||
    e.reason === "client_no_credentials" ||
    e.reason === "unavailable_credential_refresh"
  );
}
function fe() {
  let e = () => {};
  return {
    recorded: new Promise((r) => {
      e = y_e(() => {
        e(), r();
      });
    }),
    dispose: e,
  };
}
var le = {
  kickPolicy: tUt,
  kickSettings: _e,
  policySettled: Jp,
  settingsSettled: Xh,
  planReverified: () => W8r() ?? Promise.resolve(),
  pendingConsentDialog: fIt,
  nextSettingsOutcome: fe,
  now: () => performance.now(),
};
async function pe(e, n = le) {
  let r = n.now();
  try {
    n.kickPolicy();
  } catch (a) {
    i(
      new A(
        `org-config gate: the policy kick threw (${x$(a)})`,
        "org-config gate: the policy kick threw",
      ),
    );
  }
  try {
    n.kickSettings();
  } catch (a) {
    i(
      new A(
        `org-config gate: the settings kick threw (${x$(a)})`,
        "org-config gate: the settings kick threw",
      ),
    );
  }
  await ue(
    Promise.all([
      n.policySettled().catch(() => {}),
      n.settingsSettled().catch(() => {}),
      n.planReverified?.().catch(() => {}),
    ]),
    e,
  );
  let o = n.pendingConsentDialog();
  if (o !== null) {
    let a = n.nextSettingsOutcome();
    try {
      await o.catch(() => {}),
        await ue(Promise.all([n.settingsSettled().catch(() => {}), a.recorded]), e);
    } finally {
      a.dispose();
    }
  }
  return Math.max(0, Math.round(n.now() - r));
}
var Ce = new Set(["no_auth", "unsupported_subscription"]);
function he(e, n) {
  if (n.storedLoginOrigin !== !0) return !1;
  if (n.credentialShape !== "stored_login" && n.credentialShape !== "untiered_login") return !1;
  switch (e) {
    case "no_auth":
      return !0;
    case "unsupported_subscription":
      return n.credentialShape === "untiered_login" || n.tier === null || hDn(n.tier);
    default:
      return !1;
  }
}
var j = {
    memoizedReason: wV,
    inputs: () => ({ credentialShape: F(), storedLoginOrigin: y(), tier: HFe() }),
    reset: OZo,
  },
  q = se({ seen: new Set() }, (e) => {
    e.seen = new Set();
  });
function B(e = j) {
  let n = e.memoizedReason();
  if (!Ce.has(n ?? "")) return !1;
  let r = e.inputs();
  if (!he(n, r)) return !1;
  let o = `${n}|${r.credentialShape}|${r.tier}`;
  if (q.seen.has(o)) return !1;
  return (
    q.seen.add(o),
    e.reset(),
    t(`org-config gate: settings eligibility (${n}) predates the stored login; re-evaluating`),
    !0
  );
}
function _e(e = j, n = () => Hht()) {
  if (!B(e)) return;
  n().catch((r) =>
    i(
      new A(
        `org-config gate: the settings load threw (${x$(r)})`,
        "org-config gate: the settings load threw",
      ),
    ),
  );
}
function E(e) {
  if (e.readFlag !== void 0)
    return { flag: e.readFlag(), source: e.readFlagSource?.() ?? "override" };
  return hVt();
}
function O(e, n, r, o) {
  return {
    decision: { verdict: "pass", blockedMs: 0, surface: o },
    message: void 0,
    flag: e,
    flagSource: n,
    candidacy: r,
    armed: !1,
    context: {},
    attempt: 0,
    decidedWithoutWaiting: !0,
    outcomes: void 0,
  };
}
var x = { candidate: !1, exclusion: "flag_off" };
function KEi(e, n, r) {
  return e !== "fallback" || !r() || n();
}
function tbo(e) {
  let { flag: n, source: r } = E(e);
  if (!n.enabled && KEi(r, e.isFlagFetchHeld ?? mWn, e.isFlagCacheEmpty ?? cH))
    return O(n, r, x, e.surface);
  let o = Qqe(n, (e.readCandidateInputs ?? gfn)({ authRecoveryCommand: e.authRecoveryCommand }));
  if (!n.enabled || !o.candidate) return O(n, r, o, e.surface);
  return I(e, n, r, o, 0, 0, { report: !1, decidedWithoutWaiting: !0 });
}
async function $nl(e) {
  let n = e.isFlagFetchHeld ?? mWn,
    r = e.isFlagCacheEmpty ?? cH;
  if (e.afterSignIn === !0) await Ge(e);
  let o = tbo(e);
  if (obo(o, n, r)) await YEi(e.fetchFlag), (o = tbo(e));
  if (!o.armed || o.outcomes === void 0) return o;
  if (
    ((o = await VEi(o, () => tbo(e), e.primeSettingsCacheAge)), !o.armed || o.outcomes === void 0)
  )
    return o;
  if (!RAe(o.decision)) return (await (e.report ?? Kxt)(o, o.outcomes), o);
  let { flag: a, flagSource: c } = o,
    [u] = await Promise.all([
      (e.settle ?? pe)(a.budgetMs),
      nbo(c, n, r) ? mur(a.budgetMs, e.fetchFlag) : void 0,
    ]),
    d = E(e);
  if (!d.flag.enabled) return O(d.flag, d.source, x, e.surface);
  let g = Qqe(
    d.flag,
    (e.readCandidateInputs ?? gfn)({ authRecoveryCommand: e.authRecoveryCommand }),
  );
  if (!g.candidate) return O(d.flag, d.source, g, e.surface);
  return I(e, d.flag, d.source, g, u, 0, { report: !0, decidedWithoutWaiting: !1 });
}
async function VEi(e, n, r = Se) {
  if (!e.armed || e.outcomes === void 0 || !RAe(e.decision) || !Oe(e.outcomes)) return e;
  return (await r(), n());
}
function Oe(e) {
  return e.settings.hasAdmittedCache && e.settings.admittedCacheAgeMs === void 0;
}
async function Se() {
  await fVo().then(
    () => {
      return;
    },
    () => {
      return;
    },
  );
}
function qEi(e, n, r = 1) {
  let { flag: o, source: a } = E(e);
  if (!o.enabled) return O(o, a, x, e.surface);
  let c = Qqe(o, (e.readCandidateInputs ?? gfn)({ authRecoveryCommand: e.authRecoveryCommand }));
  if (!c.candidate) return O(o, a, c, e.surface);
  return I(e, o, a, c, n, r, { report: !0, decidedWithoutWaiting: !1 });
}
function I(e, n, r, o, a, c, u) {
  let d = (e.readOutcomes ?? W)(),
    g = DKt({
      flag: n,
      candidacy: o,
      policy: d.policy,
      settings: d.settings,
      surface: e.surface,
      blockedMs: a,
    }),
    f = (e.readContext ?? z)(d, g.resource),
    l = {
      decision: g,
      message: Nhs(g, f),
      flag: n,
      flagSource: r,
      candidacy: o,
      armed: !0,
      context: f,
      attempt: c,
      decidedWithoutWaiting: u.decidedWithoutWaiting,
      outcomes: d,
    };
  if (u.report) (e.report ?? Kxt)(l, d);
  return l;
}
function Kxt(e, n, r) {
  let { decision: o, flag: a, candidacy: c } = e,
    u = dl("tengu_org_config_gate", {
      decision: p(o.verdict),
      decision_reason: me(o.reason),
      decision_resource: me(o.resource),
      surface: p(o.surface),
      blocked_ms: o.blockedMs,
      attempt: e.attempt,
      decided_without_waiting: e.decidedWithoutWaiting,
      final_outcome: me(r?.outcome),
      recovered_after_ms: r?.recoveredAfterMs,
      tier: me(c.candidate ? c.tier : void 0),
      flag_source: p(e.flagSource),
      flag_percent: a.percent,
      grace_ttl_hours: a.graceTtlHours,
      budget_ms: a.budgetMs,
      policy_reason: me(n?.policy.reason),
      policy_has_cache: n?.policy.hasAdmittedCache,
      policy_cache_age_ms: n?.policy.admittedCacheAgeMs,
      settings_reason: me(n?.settings.reason),
      settings_has_cache: n?.settings.hasAdmittedCache,
      settings_cache_age_ms: n?.settings.admittedCacheAgeMs,
      http_status: e.context.httpStatus,
    }).catch(() => {}),
    d = !U.done && (r !== void 0 || (e.attempt === 0 && !RAe(o)));
  if (d) U.done = !0;
  let g = !d
      ? void 0
      : o.verdict === "pass"
        ? Ur("org_config_gate")
        : o.verdict === "pass_cached" || o.verdict === "pass_exempt"
          ? ti("org_config_gate", o.verdict)
          : en("org_config_gate", o.reason ?? o.verdict),
    f = Promise.all([u, g]).then(() => {
      return;
    });
  return (
    T.set.add(f),
    f.finally(() => T.set.delete(f)),
    t(
      `org-config gate: ${o.verdict}${o.reason ? ` (${o.resource} ${o.reason})` : ""} on ${o.surface} after ${o.blockedMs}ms`,
    ),
    f
  );
}
var U = se({ done: !1 }, (e) => {
    e.done = !1;
  }),
  T = se({ set: new Set() }, (e) => {
    e.set = new Set();
  });
async function pur() {
  await Promise.allSettled([...T.set]);
}
async function Fhs(e = B) {
  try {
    e();
  } catch (n) {
    i(
      new A(
        `org-config gate: the settings re-evaluation threw (${x$(n)})`,
        "org-config gate: the settings re-evaluation threw",
      ),
    );
  }
  await Promise.all([
    wtn({ singleAttempt: !0 }).catch((n) =>
      i(
        new A(
          `org-config gate: the policy retry threw (${x$(n)})`,
          "org-config gate: the policy retry threw",
        ),
      ),
    ),
    Hht(void 0, void 0, { singleAttempt: !0 }).catch(
      (n) => (
        i(
          new A(
            `org-config gate: the settings retry threw (${x$(n)})`,
            "org-config gate: the settings retry threw",
          ),
        ),
        !1
      ),
    ),
    ue(
      ZP().catch((n) =>
        i(
          new A(
            `org-config gate: the flag refresh threw (${x$(n)})`,
            "org-config gate: the flag refresh threw",
          ),
        ),
      ),
      be,
    ),
  ]);
}
var be = 3000;
function nbo(e, n = mWn, r = cH) {
  if (e === "disk") return !n();
  return e === "fallback" && r() && !n();
}
function obo(e, n = mWn, r = cH) {
  return (
    !e.armed &&
    e.flagSource === "fallback" &&
    !e.candidacy.candidate &&
    e.candidacy.exclusion === "flag_off" &&
    r() &&
    !n()
  );
}
function mWn() {
  return jat(CJ()) || !EOe();
}
function Unl() {
  return jat(CJ());
}
async function mur(e, n = ys) {
  await ue(
    n().then(
      () => {
        return;
      },
      () => {
        return;
      },
    ),
    e,
  );
}
async function Ge(e) {
  let { source: n } = E(e);
  if (n !== "disk" && n !== "fallback") return;
  if ((e.isFlagFetchHeld ?? mWn)()) return;
  await mur(MG, e.fetchFlag);
}
var V = se({ byFetcher: new WeakMap() }, (e) => {
  e.byFetcher = new WeakMap();
});
function YEi(e = ys) {
  let n = V.byFetcher.get(e);
  if (n === void 0) (n = mur(MG, e)), V.byFetcher.set(e, n);
  return n;
}
var ke = [15000, 15000, 30000, 60000, 180000, 600000],
  Ee = 0.3;
function XEi(e, n = Math.random) {
  let r = ke[e];
  if (r === void 0) return;
  let o = (n() * 2 - 1) * Ee;
  return Math.max(1000, Math.round(r * (1 + o)));
}
export {
  Qqe,
  Lhs,
  DKt,
  gfn,
  cur,
  uur,
  Hhs,
  Fnl,
  WEi,
  GEi,
  Nhs,
  RAe,
  fur,
  zEi,
  KEi,
  tbo,
  $nl,
  VEi,
  qEi,
  Kxt,
  pur,
  Fhs,
  nbo,
  obo,
  mWn,
  Unl,
  mur,
  YEi,
  XEi,
};
