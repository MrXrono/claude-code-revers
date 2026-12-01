// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, oa } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { gCt, Wp, mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { xUt, kn, cH } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { ZTa } from "/$bunfs/root/chunk-kfr5ym5a.js";
import { M9e, Z$t, Dat, BXs, A6o } from "/$bunfs/root/chunk-s0722ngg.js";
import { wyn, dzi } from "/$bunfs/root/chunk-5pwjqrpx.js";
import { hVt, VRi } from "/$bunfs/root/chunk-npmkbmgk.js";
import {
  Qqe,
  Lhs,
  DKt,
  gfn,
  cur,
  Hhs,
  Nhs,
  RAe,
  KEi,
  Kxt,
  nbo,
  obo,
  Unl,
} from "/$bunfs/root/chunk-wktga7am.js";
import { F2t } from "/$bunfs/root/chunk-253bfj6z.js";
import { MG } from "/$bunfs/root/chunk-0n058epa.js";
import { qYo } from "/$bunfs/root/chunk-5e0we5q3.js";
import { As } from "/$bunfs/root/chunk-apg6jyjw.js";
import { De, it } from "/$bunfs/root/chunk-grpz3ary.js";
function V(e) {
  let o = De(e) && e.isAxiosError === !0 ? e.response : void 0;
  if (o === void 0) return { hasSchema: !1, requestIdPresent: !1, htmlPage: !1 };
  let r = M9e(it(o, "headers") ?? {}),
    u = Z$t(e),
    n = Dat({ serverErrorType: u.serverErrorType, serverErrorStamped: !0 });
  return {
    hasSchema: n !== void 0,
    requestIdPresent: r.requestIdPresent === !0,
    htmlPage: r.responseContentType === "html",
    errorType: n,
    errorCode: u.serverErrorCode,
  };
}
function M(e) {
  let { kind: o, status: r } = oa(e),
    u = V(e),
    n =
      u.hasSchema && u.requestIdPresent
        ? Hhs(r, u.errorType, u.errorCode, Z$t(e).serverAuthDenial)
        : void 0;
  switch (o) {
    case "auth":
      if (n !== void 0) return { reason: n, httpStatus: r };
      if (!u.hasSchema || !u.requestIdPresent || u.htmlPage)
        return { reason: "blocked_by_intermediary", httpStatus: r };
      if (r === 401) return { reason: "unavailable_credential_refresh", httpStatus: r };
      return { reason: "refused_not_entitled", httpStatus: r };
    case "timeout":
      return { reason: "unavailable_timeout" };
    case "network":
      return { reason: "unavailable_connect" };
    case "http":
      if (r === void 0) return { reason: "unavailable_connect" };
      if (r >= 500) return { reason: "unavailable_server", httpStatus: r };
      if (r >= 300 && r < 400) return { reason: "blocked_by_intermediary", httpStatus: r };
      if (cur(r)) return { reason: "unavailable_rate_limited", httpStatus: r };
      if (r === 407 || n === void 0) return { reason: "blocked_by_intermediary", httpStatus: r };
      return { reason: n, httpStatus: r };
    case "other":
      return { reason: "client_error" };
  }
}
function U(e, o) {
  if (e !== "client_error") return;
  i(
    new A(
      `org-config login probe threw before reaching the transport (${F2t(o)})`,
      "org-config login probe threw before reaching the transport",
    ),
  );
}
async function D(e, o, r = {}) {
  let u = r.baseApiUrl ?? mn().BASE_API_URL,
    n = { Authorization: `Bearer ${e}`, "anthropic-beta": Wp },
    c = { hasAdmittedCache: !1 },
    l = (async () => {
      try {
        let a = await (r.requestPolicy ?? A6o)({
          endpoint: BXs(u),
          authHeaders: n,
          timeoutMs: o,
          signal: AbortSignal.timeout(o),
          acceptAny2xx: !0,
        });
        if (a.kind === "not_modified" || !a.contentType.includes("json") || !a.requestIdPresent)
          return { outcome: { ...c, reason: "blocked_by_intermediary" } };
        return { outcome: { ...c, reason: "ok" } };
      } catch (a) {
        let { reason: m, httpStatus: p } = M(a);
        return (
          U(m, a),
          { outcome: { ...c, reason: m, ...(p !== void 0 && { httpStatus: p }) }, httpStatus: p }
        );
      }
    })(),
    h = (async () => {
      try {
        let {
          status: a,
          contentType: m,
          requestIdPresent: p,
        } = await (r.requestSettings ?? dzi)(e, { timeoutMs: o });
        if (!p || a === 304 || (a === 200 && !m.includes("json")))
          return {
            outcome: { ...c, reason: "blocked_by_intermediary", httpStatus: a },
            httpStatus: a,
          };
        return { outcome: { ...c, reason: a === 404 || a === 204 ? "none_configured" : "ok" } };
      } catch (a) {
        let { reason: m, httpStatus: p } = M(a);
        return (
          U(m, a),
          { outcome: { ...c, reason: m, ...(p !== void 0 && { httpStatus: p }) }, httpStatus: p }
        );
      }
    })(),
    [w, y] = await Promise.all([l, h]);
  return { policy: w.outcome, settings: y.outcome, httpStatus: w.httpStatus ?? y.httpStatus };
}
function H(e) {
  return {
    accountUuid: e.profile?.account?.uuid ?? e.tokenAccount?.uuid,
    organizationUuid: e.profile?.organization?.uuid ?? e.tokenAccount?.organizationUuid,
    email: e.profile?.account?.email ?? e.tokenAccount?.emailAddress,
  };
}
function WRt(e) {
  return (
    gCt(e.scopes) &&
    (e.profile === void 0 ||
      e.subscriptionType === null ||
      (e.subscriptionTypeSource === "profile" && e.subscriptionTypeVerifiedAt === void 0))
  );
}
function L(e, o) {
  let { reason: r } = e.settings;
  if (qYo(r) === "refused" && !Lhs(o, r)) return e;
  return { ...e, settings: { hasAdmittedCache: !1, reason: "not_attempted" } };
}
async function GRt(e) {
  let o = () =>
      e.readFlag !== void 0
        ? { flag: e.readFlag(), source: e.readFlagSource?.() ?? "override" }
        : hVt(),
    r = e.startupGateFollows === !0,
    u = !r || e.untieredLogin === !0,
    { flag: n, source: c } = o(),
    l = e.isFlagFetchHeld ?? Unl,
    h = e.isFlagCacheEmpty ?? cH;
  if (!n.enabled && KEi(c, l, h) && r) return { ok: !0 };
  let y = (e.readCandidateInputs ?? gfn)({ authRecoveryCommand: !1 }),
    a = e.newLogin,
    m =
      e.untieredLogin === !0
        ? {
            ...y,
            hostToken: !1,
            tier: null,
            credentialShape: "untiered_login",
            storedLoginOrigin: !0,
            tierVerifiedAtMs: void 0,
          }
        : a !== void 0
          ? {
              ...y,
              hostToken: !1,
              tier: a.subscriptionType,
              credentialShape: !gCt(a.scopes)
                ? "api_key"
                : a.subscriptionType === null
                  ? "untiered_login"
                  : "stored_login",
              storedLoginOrigin: !0,
              tierVerifiedAtMs:
                a.subscriptionTypeSource === "profile"
                  ? (a.subscriptionTypeVerifiedAt ?? null)
                  : void 0,
            }
          : { ...y, hostToken: !1 },
    p = e.untieredLogin === !0,
    C = (s) =>
      p
        ? {
            ...m,
            tier: s.plans[0] ?? "team",
            credentialShape: "stored_login",
            tierVerifiedAtMs: void 0,
          }
        : m,
    S = (s) => {
      let v = e.newLogin === void 0 ? kn() : void 0,
        P =
          e.newLogin !== void 0
            ? H(e.newLogin)
            : {
                accountUuid: v?.accountUuid,
                organizationUuid: v?.organizationUuid,
                email: v?.emailAddress,
              },
        q = P.accountUuid === void 0 && P.organizationUuid === void 0;
      return ue(
        (e.fetchServedFlag ?? VRi)(e.accessToken, P, s).catch(() => {
          return;
        }),
        s,
      ).then((k) =>
        k !== void 0 && q && !(k.flag.enabled && Qqe(k.flag, C(k.flag)).candidate) ? void 0 : k,
      );
    },
    g = Qqe(n, C(n)),
    O = "no";
  if (obo({ armed: n.enabled && g.candidate, flagSource: c, candidacy: g }, l, h)) {
    let s = await S(Math.min(n.budgetMs, MG));
    (O = s !== void 0 ? "served" : "nothing_in_time"),
      ({ flag: n, source: c } = s ?? o()),
      (g = Qqe(n, C(n)));
  }
  let G = !r && c !== "override" && c !== "disabled" && !l();
  if (G && O === "no" && !g.candidate && K(g.exclusion)) {
    let s = await S(Math.min(n.budgetMs, MG));
    if (((O = s !== void 0 ? "served" : "nothing_in_time"), s !== void 0))
      ({ flag: n, source: c } = s), (g = Qqe(n, C(n)));
  }
  if (!n.enabled || !g.candidate) return { ok: !0 };
  let _ = performance.now(),
    I = O !== "served" && (G || nbo(c, l, h)) ? S(n.budgetMs) : void 0,
    T = e.tokenUsedElsewhere !== !0 && ZTa(),
    E = await (e.probe ?? D)(e.accessToken, n.budgetMs),
    d = T ? L(E, n) : E,
    f = DKt({
      flag: n,
      candidacy: g,
      policy: d.policy,
      settings: d.settings,
      surface: "login",
      blockedMs: Math.max(0, Math.round(performance.now() - _)),
    });
  if (f.verdict !== "pass" && I !== void 0) {
    let s = (await I) ?? { flag: n, source: c },
      v = Qqe(s.flag, C(s.flag));
    if (!s.flag.enabled || !v.candidate)
      return (
        t(
          `org-config gate (login): policy=${d.policy.reason} settings=${d.settings.reason} \u2192 released by the served flag`,
        ),
        { ok: !0 }
      );
    if (((n = s.flag), (c = s.source), (g = v), T)) d = L(E, n);
    f = DKt({
      flag: n,
      candidacy: g,
      policy: d.policy,
      settings: d.settings,
      surface: "login",
      blockedMs: Math.max(0, Math.round(performance.now() - _)),
    });
  }
  if (u && f.verdict === "blocked" && J(f.reason)) {
    let s = n.budgetMs - Math.max(0, Math.round(performance.now() - _));
    if (s > 0) {
      if (((d = await (e.probe ?? D)(e.accessToken, s)), T)) d = L(d, n);
      f = DKt({
        flag: n,
        candidacy: g,
        policy: d.policy,
        settings: d.settings,
        surface: "login",
        blockedMs: Math.max(0, Math.round(performance.now() - _)),
      });
    }
  }
  let F = e.organizationName ?? (a !== void 0 ? void 0 : kn()?.organizationName),
    R = { policy: d.policy, settings: d.settings },
    x = {
      organizationName: F === void 0 || F === null ? void 0 : As(F),
      httpStatus: f.resource === void 0 ? void 0 : (R[f.resource].httpStatus ?? d.httpStatus),
    },
    b = {
      decision: f,
      message: Nhs(f, x),
      flag: n,
      flagSource: c,
      candidacy: g,
      armed: !0,
      context: x,
      attempt: 0,
      decidedWithoutWaiting: !1,
      outcomes: R,
    };
  if (
    (await (e.report ?? ((s) => Kxt(s, s.outcomes)))(b),
    t(
      `org-config gate (login): policy=${d.policy.reason} settings=${d.settings.reason} \u2192 ${f.verdict}`,
    ),
    !RAe(f))
  )
    return { ok: !0, evaluation: b };
  if (f.verdict === "blocked" && !u) return { ok: !0, evaluation: b, warning: dSi(b) };
  return {
    ok: !1,
    evaluation: b,
    message:
      b.message ??
      "Claude Code couldn't load your organization's settings, which it requires before this sign-in can be used.",
  };
}
function dSi(e) {
  let { reason: o } = e.decision;
  return `Signed in. Claude Code couldn't verify your organization's settings yet${o !== void 0 ? ` (${N(o)})` : ""}; it will check again when you start a session.`;
}
async function bar(e) {
  let { minted: o, ...r } = e,
    u = e.readCandidateInputs ?? gfn,
    n = await GRt({
      ...r,
      newLogin: o,
      untieredLogin: WRt(o),
      startupGateFollows: !1,
      tokenUsedElsewhere: !0,
      organizationName:
        e.organizationName ?? o.profile?.organization?.name ?? o.tokenAccount?.organizationName,
      readCandidateInputs: (h) => ({ ...u(h), provider: "firstParty", firstPartyBaseUrl: !0 }),
    });
  if (n.ok) return n;
  let c = await hus({ accessToken: e.accessToken, ...o }, "withheld mint", e.revoke);
  if (n.evaluation.decision.verdict === "refused")
    return { ok: !1, evaluation: n.evaluation, message: `${n.message} ${z(c)}` };
  let { reason: l } = n.evaluation.decision;
  return {
    ok: !1,
    evaluation: n.evaluation,
    message: `Couldn't verify your organization's settings${l !== void 0 ? ` (${N(l)})` : ""}. ${j(l)}. ${z(c)}${l === "unavailable_connect" || l === "unavailable_timeout" ? wyn() : ""}`,
  };
}
var B = "Anthropic reported the token revoked; it was not shown.",
  W =
    "The token could not be confirmed revoked and was not shown \u2014 ask your admin to revoke it in Console.";
function z(e) {
  return e ? B : W;
}
function j(e) {
  switch (e) {
    case "unavailable_connect":
    case "unavailable_timeout":
      return "Retry when the network is available";
    case "blocked_by_intermediary":
      return "A network proxy or gateway answered instead of Anthropic \u2014 retry from a network that reaches it directly";
    case "unavailable_settings_unusable":
      return "Ask an admin to fix the organization's managed settings, then retry";
    case "unavailable_server":
    case "unavailable_rate_limited":
    case "unavailable_credential_refresh":
    case "unavailable_pending":
    default:
      return "Retry shortly";
  }
}
async function tpe(e) {
  return (await hus(e, "refused sign-in"))
    ? "Anthropic reported the new sign-in revoked; your previous login is unchanged."
    : "The new sign-in could not be confirmed revoked \u2014 ask your admin to revoke it if this device is shared; your previous login is unchanged.";
}
async function hus(e, o, r = xUt) {
  if (o !== "withheld mint" && ve() !== "firstParty") return !1;
  let u = e.refreshToken ?? null;
  try {
    return await r(u ?? e.accessToken, e.clientId, u !== null ? "refresh_token" : "access_token");
  } catch (n) {
    return (
      i(new A(`Revoking a ${o}'s grant threw (${F2t(n)})`, "Revoking an uninstalled grant threw")),
      !1
    );
  }
}
function K(e) {
  switch (e) {
    case "flag_off":
    case "tier_not_in_plans":
    case "rollout_percent":
      return !0;
    default:
      return !1;
  }
}
function J(e) {
  switch (e) {
    case "unavailable_timeout":
    case "unavailable_connect":
    case "unavailable_server":
    case "unavailable_rate_limited":
    case "unavailable_credential_refresh":
    case "unavailable_pending":
      return !0;
    default:
      return !1;
  }
}
function N(e) {
  switch (e) {
    case "unavailable_timeout":
      return "timed out";
    case "unavailable_connect":
      return "could not connect";
    case "unavailable_server":
      return "Anthropic returned an error";
    case "unavailable_rate_limited":
      return "asked to retry shortly";
    case "unavailable_credential_refresh":
      return "sign-in not yet accepted";
    case "blocked_by_intermediary":
      return "a network proxy answered instead of Anthropic";
    case "unavailable_pending":
      return "still loading";
    case "unavailable_settings_unusable":
      return "the published settings could not be applied";
    case "not_attempted":
      return "not loaded in the mode this process was launched in";
    default:
      return "not yet available";
  }
}
function Nyo(e) {
  let { verdict: o, reason: r } = e.decision;
  return o === "refused"
    ? "refused"
    : r === "not_attempted"
      ? "not_loaded_in_launch_mode"
      : "unavailable";
}
class Oft extends A {
  evaluation;
  constructor(e, o) {
    super(e, "OrgConfigLoginRefusedError: the org-config gate refused a completed sign-in");
    this.evaluation = o;
    this.name = "OrgConfigLoginRefusedError";
  }
}
export { WRt, GRt, dSi, bar, tpe, hus, Nyo, Oft };
