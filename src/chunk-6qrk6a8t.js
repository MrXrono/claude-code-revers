// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import {
  OUt,
  ht,
  lH,
  mlt,
  fl,
  l7e,
  L$,
  cy,
  fo,
  Rt,
  Dp,
  j4,
  $Fe,
  $s,
  Rd,
  cYo,
  In,
  S,
  Fx,
  lz,
  T7r,
  _e,
  yBt,
  jPa,
  Oao,
  Iao,
  SBt,
  tW,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { vU, jJe, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { rn, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Zn, Xz } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { EM } from "/$bunfs/root/chunk-mf6byc4a.js";
import { Rfe, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { but, Ypo, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { MW } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Xr } from "/$bunfs/root/chunk-ttrycs6v.js";
import { fIe } from "/$bunfs/root/chunk-fpen4vnx.js";
import { bb } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { y_e, FWa } from "/$bunfs/root/chunk-km97xqf9.js";
import { zs } from "/$bunfs/root/chunk-at5h8wd2.js";
import { Jn, iI, moe, ve, Un, Bue, _l } from "/$bunfs/root/chunk-b6qnje9k.js";
import { sO, t6 } from "/$bunfs/root/chunk-we8hdwty.js";
import { ID } from "/$bunfs/root/chunk-tgngjq0q.js";
import { Eo } from "/$bunfs/root/chunk-f5webssj.js";
import {
  wso,
  jj,
  M6o,
  W_,
  cT,
  XPe,
  Pn,
  Ev,
  x4,
  L9e,
  dh,
  wCa,
  tl,
  zYr,
  RIn,
  kCa,
  Lx,
  JPe,
} from "/$bunfs/root/chunk-9pjxn5gm.js";
import { Fga } from "/$bunfs/root/chunk-drmxz6gj.js";
import { qhe, n4s, lpa } from "/$bunfs/root/chunk-a8gvj3v1.js";
import { oPn } from "/$bunfs/root/chunk-8g4z3891.js";
import { Bkt } from "/$bunfs/root/chunk-pf5z4qa4.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { lLn, ldt, aKe, Bon } from "/$bunfs/root/chunk-n0k9zr9k.js";
import { a$e } from "/$bunfs/root/chunk-8y769kdp.js";
var J = "tengu_reflective_wolf";
function wZn() {
  let e = Eo();
  return (
    (e.attributionAnnouncementEnabled ??= s.CLAUDE_CODE_ATTRIBUTION_ANNOUNCEMENT ?? S(J, !0)),
    e.attributionAnnouncementEnabled
  );
}
function bzr(e) {
  let n = wZn() ? Oao() : void 0,
    o = ht();
  if ((e(), n === void 0 || ht() === o)) return;
  return (jPa(n, { forContextWindow: !0 }), n);
}
function w(e, n, o) {
  let r = import("/$bunfs/root/chunk-xr6pme25.js")
    .then(({ refreshBootstrapData: a }) => a(e, n, { renderedClientData: o }))
    .then(
      () => {},
      (a) => i(a),
    );
  return (pJt(ht(), r), r);
}
function kzr(e, n, o) {
  return w(e, n, o);
}
function pJl(e) {
  Jn().fetchesClientData = e;
}
function vzr() {
  return Jn().fetchesClientData && ve() === "firstParty";
}
function pJt(e, n, { replacesEntry: o = !1 } = {}) {
  let r = Iao(e),
    {
      clientDataFetches: a,
      clientDataReplacements: u,
      clientDataFetchesRunning: f,
    } = Jn().providerCache;
  if (
    (f.add(n),
    Promise.allSettled([n]).then(() => f.delete(n)),
    r !== void 0 && (o || !(a.get(r) instanceof Promise)))
  ) {
    let p = vU();
    if ((a.set(r, n), o)) u.add(n);
    n.finally(() => {
      if (a.get(r) === n)
        if (vU() === p) a.set(r, "over");
        else a.delete(r);
    });
  }
}
function k() {
  return [...Jn().providerCache.clientDataFetches.values()].filter((e) => e !== "over");
}
function mJl(e) {
  let n = Jn().providerCache.clientDataFetches;
  for (let [o, r] of n) if (r === e) n.set(o, "over");
}
function tGo(e) {
  let n = Iao(e);
  if (n === void 0 || !vzr()) return !0;
  let { clientDataFetches: o, clientDataReplacements: r } = Jn().providerCache,
    a = o.get(n);
  if (a instanceof Promise && r.has(a)) return !1;
  return SBt(e) || a === "over";
}
function hJl(e, n, o) {
  let r = Iao(e);
  if (r === void 0 || !vzr()) return;
  let a = Jn().providerCache.clientDataFetches;
  if (!a.has(r) && !T7r(_e().clientDataCacheSlots, r))
    pJt(
      e,
      import("/$bunfs/root/chunk-xr6pme25.js").then(
        ({ fetchClientDataEntry: f }) => f(e, n, o),
        (f) => i(f),
      ),
    );
  let u = a.get(r);
  return u === "over" || tGo(e) ? void 0 : u;
}
function Ezr(e, n) {
  try {
    let o = ht(),
      r = Iao(o);
    if (r !== void 0 && vzr() && !SBt(o) && !Jn().providerCache.clientDataFetches.has(r))
      w(e, n, Oao());
  } catch (o) {
    i(o);
  }
}
function PN() {
  if (!Un()) return !1;
  if (jj() !== void 0) return !0;
  if (s.ANTHROPIC_UNIX_SOCKET) return !1;
  return _l();
}
function VCn() {
  return PN() && _() && (S("tengu_ccr_bridge", !1) || R());
}
function R() {
  if (!A() || !PN() || ce()) return !1;
  let e = F();
  if (e !== null) return x.includes(e) && ((e !== "team" && e !== "enterprise") || W_());
  if (!h() || !C()?.organizationUuid) return !1;
  try {
    let n = fo(),
      o = n?.refreshToken ? (n.subscriptionType ?? null) : null;
    return o !== null && x.includes(o);
  } catch {
    return !1;
  }
}
function A() {
  return !Rd() && Xz() === null && but() === "no-telemetry" && !tW();
}
function F() {
  let e = jJe(),
    n = e?.named;
  if (!n || e?.bearerSha256 !== O()) return null;
  return (s.CLAUDE_CODE_ORGANIZATION_UUID || C()?.organizationUuid)?.toLowerCase() ===
    n.organizationUuid.toLowerCase()
    ? n.subscriptionType
    : null;
}
function U() {
  let e = jJe();
  return (
    e !== null && e.bearerSha256 === O() && (e.named !== null || Date.now() - e.answeredAtMs < K)
  );
}
function H() {
  return A() && F() !== null;
}
function O() {
  try {
    let e = fo();
    return e && !e.refreshToken && e.accessToken !== fIe ? j4() : null;
  } catch {
    return null;
  }
}
var Q = 6000,
  K = 60000;
async function G(e) {
  if (O() === null || !A() || U()) return;
  await ue(
    Promise.allSettled(k()).then(async () => {
      if (e !== void 0) await M(e), await M(e);
    }),
    Q,
  );
}
function M({ storageV5: e, credentials: n }) {
  let o = O();
  if (o === null || U()) return;
  let r = Xr();
  if (r.bearerPlanFetch?.bearerSha256 !== o || Date.now() - r.bearerPlanFetch.startedAtMs >= K)
    r.bearerPlanFetch = {
      bearerSha256: o,
      startedAtMs: Date.now(),
      answered: import("/$bunfs/root/chunk-xr6pme25.js")
        .then(({ refreshBootstrapData: a }) => a(e, n, { keepRenderCaches: !0 }))
        .then(
          () => {},
          (a) => i(a),
        ),
    };
  return r.bearerPlanFetch.answered;
}
var x = ["pro", "max", "team", "enterprise"];
function nGo() {
  if (VCn()) return null;
  if (!m()) return "not_signed_in";
  if (!_()) return "api_key_auth";
  if (!h()) return "no_profile_scope";
  return "not_in_rollout";
}
function g() {
  return !1;
}
function o4() {
  return MW()?.settings.disableRemoteControl === !0;
}
function mB() {
  if (OYe()) return !1;
  if (g()) return !0;
  if (zs()) return !1;
  return B();
}
function B() {
  if (o4()) return !1;
  return !r4() && VCn();
}
function oGo() {
  return zs() && !OYe() && !g() && B() && Awt() === "allowed";
}
function Nfa() {
  {
    let e = oPn();
    return (e === "earlier_sign_in" || e === "connection") && B();
  }
  return !1;
}
function Ffa() {
  if (g()) return !0;
  return !o4() && !r4() && PN();
}
async function Wqs(e) {
  if (OYe()) return "not_signed_in";
  if (g()) return null;
  if (zs()) return "repl_mode";
  if (o4()) return "managed_disabled";
  if (!PN()) return "not_first_party";
  if (r4()) return "cloud_session";
  if (!_()) return m() ? "not_subscription_auth" : "not_signed_in";
  if ((await G(e), R() || (await Fx("tengu_ccr_bridge")))) return null;
  if (!Rd()) return "flags_disabled";
  return $s() ? "gate_off" : "flags_unreachable";
}
var Y =
    "Remote Control is disabled by your organization's policy. Contact your organization admin for access.",
  Z = 86400000,
  ee = 2147483647;
function z() {
  return JPe();
}
function Tzr() {
  let { featureLabel: e, verb: n } = XPe("allow_remote_control");
  return lLn(e, n, sO(), Y);
}
function Est(e) {
  {
    let o = oPn();
    if (o !== void 0)
      return {
        policy: "allow_remote_control",
        kind: "hybrid_organization",
        detail: {
          sign_in:
            "Remote Control was turned off because this session now uses an organization sign-in (not a claude.ai login).",
          connection:
            "Remote Control was turned off because this session still uses a connection from an organization.",
          earlier_sign_in:
            "Remote Control was turned off because this session used an organization sign-in.",
        }[o],
      };
  }
  let n = e ? ["allow_remote_control", "allow_remote_sessions"] : ["allow_remote_control"];
  try {
    for (let o of n) {
      let r = tl(o);
      switch (r) {
        case null:
        case "cache_miss":
        case "route_missing":
          continue;
        case "latched": {
          if (!x4() && !L()) continue;
          let { featureLabel: a, verb: u } = XPe(o);
          return { policy: o, kind: r, detail: ldt(a, u) };
        }
        case "org_denied":
          if (Lx()?.restrictions[o]?.allowed !== !1 && !x4() && !L()) continue;
          return {
            policy: o,
            kind: r,
            detail:
              o === "allow_remote_control"
                ? lpa
                : "Session mirroring was turned off by your organization's policy (allow_remote_sessions).",
          };
        default:
          return { policy: o, kind: "org_denied", detail: lpa };
      }
    }
    return null;
  } catch {
    return null;
  }
}
function L() {
  let e = cT();
  return e !== void 0 && M6o.has(e);
}
var l = (e, n) => ({ reason: n, code: e, orgPolicyDenied: !1 });
async function bZn() {
  let e = kZn();
  if (e !== void 0) return l("not_signed_in", e);
  if (g()) return null;
  if (zs()) return l("repl_mode", `Remote Control isn't available in ${bb} yet. ${Fga()}`);
  if (!PN()) return l("not_first_party", le());
  if (r4()) return l("cloud_session", "Remote Control is not available inside a cloud session.");
  if (o4()) return l("managed_disabled", qhe);
  let n = tFd();
  if (n !== void 0) return l("not_signed_in", n);
  if (!m())
    return l(
      "not_signed_in",
      "Remote Control requires a claude.ai subscription. Run `claude auth login` to sign in with your claude.ai account.",
    );
  if (!_())
    return l(
      "not_subscription_auth",
      kNt({
        prefix: "Remote Control requires claude.ai subscription auth.",
        suffix: "to use Remote Control.",
      }),
    );
  await G(void 0);
  let o = H();
  if (!o && !h())
    return l(
      "token_scope_limited",
      Bkt() ??
        "Remote Control requires a full-scope login token. Long-lived tokens (from `claude setup-token` or CLAUDE_CODE_OAUTH_TOKEN) are limited to inference-only for security reasons. Run `claude auth login` to use Remote Control.",
    );
  if (!o && !C()?.organizationUuid)
    return l(
      "no_organization",
      "Unable to determine your organization for Remote Control eligibility. Run `claude auth login` to refresh your account information.",
    );
  await Vbe();
  let r = Awt();
  if (r === "unavailable") return l("policy_unverified", n4s);
  if (r === "denied") return { reason: V(), code: "org_policy_denied", orgPolicyDenied: !0 };
  if (R()) return null;
  if (!Rd()) {
    let a = Ypo() ?? Xz();
    if (a)
      return l(
        "flags_disabled",
        `Remote Control requires feature-flag evaluation, which is disabled because ${a} is set. Unset it (or run in a shell without it) to use Remote Control.`,
      );
    return l(
      "flags_disabled",
      "Remote Control requires feature-flag evaluation, which is unavailable in this environment.",
    );
  }
  if (!(await Fx("tengu_ccr_bridge"))) {
    if (!$s()) {
      if ((lz(), await Fx("tengu_ccr_bridge"))) return null;
      if (!$s())
        return l(
          "flags_unreachable",
          "Couldn't verify Remote Control eligibility \u2014 the feature-flag service was unreachable (offline or blocked). Retry, or run with `--debug` / `claude doctor` for details.",
        );
    }
    return l(
      "gate_off",
      "Remote Control isn't enabled for this account. If you recently changed plans, run `claude auth logout` then `claude auth login` to refresh your entitlements, or `claude doctor` for details.",
    );
  }
  return null;
}
function OYe() {
  return oPn() !== void 0;
}
function $fa(e) {
  {
    let n = () => {
      try {
        let a = Est(!1);
        if (a?.kind === "hybrid_organization") e(a);
      } catch (a) {
        t(`[bridge] The watch for an organization sign-in threw: ${d(a)}`, { level: "error" }),
          i(a);
      }
    };
    n();
    let o = () => queueMicrotask(n),
      r = [FWa(o), y_e(o)];
    return () => {
      for (let a of r) a();
    };
  }
  return () => {};
}
function kZn() {
  {
    let e = oPn();
    if (e === "sign_in")
      return "Remote Control needs a claude.ai login. It is not available under an organization sign-in.";
    if (e === "connection")
      return "Remote Control is not available until you restart Claude Code because this session still uses an organization's connection.";
    if (e === "earlier_sign_in")
      return "Remote Control is not available until you restart Claude Code because this session used an organization sign-in.";
  }
  return;
}
function tFd() {
  let e = lH();
  return e === void 0
    ? void 0
    : OUt(e, "remote control can't start", { needs: "Remote control needs", toUse: "To use it" });
}
async function te() {
  return (await bZn())?.reason ?? null;
}
function V() {
  try {
    if (L9e()) return Bon("Remote Control");
    if (zYr("allow_remote_control")) return ldt("Remote Control", "is");
    if (!z()) return aKe("Remote Control");
    if (!wCa()) return Y;
    return Tzr();
  } catch {
    return n4s;
  }
}
var ne = "set by your organization's configuration, not an admin setting";
function oe({ policyVerdict: e, policyDenialIsAuthoritative: n, currentTaints: o }) {
  if (e !== "denied" || !n) return !1;
  try {
    return !L9e() && !zYr("allow_remote_control") && a$e(o).length > 0;
  } catch {
    return !1;
  }
}
function qCn() {
  if (g()) return null;
  if (o4()) return qhe;
  let e = Xr(),
    n = wso(),
    o = e.remoteControlLockReason;
  if (o !== void 0 && o.policyCacheRevision === n) return o.reason;
  let r = re();
  return ((e.remoteControlLockReason = { policyCacheRevision: n, reason: r }), r);
}
function re() {
  let e = Awt();
  if (e === "allowed") return null;
  if (e === "unavailable") return n4s;
  return V();
}
function Ufa() {
  return dh(
    "allow_remote_control",
    "Remote Control",
    "is",
    "Remote Control is disabled by your organization's policy.",
  );
}
function WVd() {
  if (!Rfe()) return "";
  let e = (n) => (n ? "set" : "unset");
  try {
    let n = fo(),
      o = Object.values(moe).filter((r) => Le(process.env[r]));
    return [
      "",
      "[debug] Remote Control auth state:",
      `  isBareMode=${Zn()}`,
      `  hasOAuthAccessToken=${!!n?.accessToken}`,
      `  oauthScopes=${n?.scopes?.join(",") ?? "none"}`,
      `  hasClaudeAIInferenceScope=${m()}`,
      `  isClaudeAISubscriber=${_()}`,
      `  hasProfileScope=${h()}`,
      `  oauthAccount.organizationUuid=${C()?.organizationUuid ? "set" : "unset"}`,
      `  ANTHROPIC_API_KEY=${e(process.env.ANTHROPIC_API_KEY)}`,
      `  ANTHROPIC_AUTH_TOKEN=${e(process.env.ANTHROPIC_AUTH_TOKEN)}`,
      `  apiKeyHelper=${cy() ? "set" : "unset"}`,
      `  CLAUDE_CODE_API_KEY_FILE_DESCRIPTOR=${e(process.env.CLAUDE_CODE_API_KEY_FILE_DESCRIPTOR)}`,
      `  CLAUDE_CODE_OAUTH_TOKEN=${e(process.env.CLAUDE_CODE_OAUTH_TOKEN)}`,
      `  ANTHROPIC_UNIX_SOCKET=${e(process.env.ANTHROPIC_UNIX_SOCKET)}`,
      `  3P env=${o.length ? o.join(",") : "none"}`,
      ...ie(),
    ].join(`
`);
  } catch (n) {
    return `
[debug] failed to collect auth state: ${n}`;
  }
}
function ie() {
  let e = $Fe(),
    n = ae();
  return [
    `  featureFlagsEnabled=${Rd()}`,
    `  telemetryDisabledBy=${Ypo() ?? "none"}`,
    `  featureFlagsDisabledBy=${Xz() ?? "none"}`,
    `  featureFlagsFresh=${$s()}`,
    `  featureFlagCount=${Object.keys(e).length}`,
    `  featureFlagsLastFetched=${$s() ? "by this process" : n ? `${se(Date.now() - n)} ago` : "never"}`,
    `  tengu_ccr_bridge=${String(e.tengu_ccr_bridge ?? "unset")}`,
  ];
}
async function Bfa() {
  if (r4() && !g()) return { disabledReason: null, inRemoteSession: !0, checks: [] };
  lz(), await Vbe();
  let e = await te(),
    n = Ypo() ?? Xz(),
    o = PN(),
    r = !o4(),
    a = m(),
    u = _(),
    f = H(),
    p = f || h(),
    D = f || !!C()?.organizationUuid,
    b = Awt(),
    P = z(),
    W = oe({ policyVerdict: b, policyDenialIsAuthoritative: P, currentTaints: t6() }),
    v = Rd(),
    y = R(),
    I = y || (await Fx("tengu_ccr_bridge")),
    T = $s(),
    q = [
      {
        label: o
          ? "Connected to the Anthropic API (api.anthropic.com)"
          : "Not connected to the Anthropic API (api.anthropic.com)",
        ok: o,
      },
      {
        label: r
          ? "Not disabled by org policy (disableRemoteControl)"
          : "Disabled by org policy (disableRemoteControl)",
        ok: r,
      },
      { label: a ? "Signed in to claude.ai" : "Not signed in to claude.ai", ok: a },
      {
        label: u ? "claude.ai subscription active" : "claude.ai subscription auth not active",
        ok: u,
      },
      {
        label: p
          ? "Sign-in includes the user:profile scope"
          : "Sign-in is missing the user:profile scope",
        ok: p,
      },
      { label: D ? "Organization found" : "Organization not found", ok: D },
      {
        label:
          b === "allowed"
            ? "Org policy allows Remote Control (allow_remote_control)"
            : b === "unavailable"
              ? "Org policy could not be verified (allow_remote_control)"
              : !P
                ? "Org policy not loaded, see the Organization policy line above (allow_remote_control)"
                : "Org policy does not allow Remote Control (allow_remote_control)",
        ok: b === "allowed",
        detail: W ? ne : void 0,
      },
      {
        label: v ? "Feature-flag evaluation enabled" : "Feature-flag evaluation disabled",
        ok: v || y,
        detail: n
          ? y
            ? `disabled by ${n}; Remote Control does not need it on a paid plan`
            : `disabled by ${n}`
          : void 0,
      },
      {
        label: I
          ? "Remote Control enabled for this account"
          : T
            ? "Remote Control not enabled for this account"
            : "Remote Control availability could not be verified",
        ok: I,
        detail: y
          ? "decided from your plan, feature flags are off"
          : T
            ? void 0
            : "no server response this session",
      },
    ];
  return {
    disabledReason:
      e !== null && o && r && a && u && p && D && b === "denied" && !P
        ? "Remote Control needs your organization's policy, which isn't loaded \u2014 see the Organization policy line above."
        : e,
    inRemoteSession: !1,
    checks: q,
  };
}
function ae() {
  try {
    let e = _e();
    return e.cachedGrowthBookFeatures != null
      ? e.cachedGrowthBookFeaturesAt
      : e.cachedFeatureFlagsAt;
  } catch {
    return;
  }
}
function se(e) {
  let n = Math.round(e / 1000);
  if (n < 120) return `${n}s`;
  let o = Math.round(n / 60);
  if (o < 120) return `${o}m`;
  let r = Math.round(o / 60);
  if (r < 48) return `${r}h`;
  return `${Math.round(r / 24)}d`;
}
function kNt({ prefix: e, suffix: n }) {
  try {
    if (s.ANTHROPIC_UNIX_SOCKET && !s.CLAUDE_CODE_OAUTH_TOKEN)
      return `${e} ANTHROPIC_UNIX_SOCKET is set without CLAUDE_CODE_OAUTH_TOKEN, so requests on the socket carry no claude.ai login (on a claude ssh remote: the local machine is API-key-authed).`;
    let { key: o, source: r } = L$({ skipRetrievingKeyFromApiKeyHelper: !0 });
    if (r === "ANTHROPIC_API_KEY") {
      if (o !== s.ANTHROPIC_API_KEY)
        return `${e} The program that started this session passed it an API key, so this session uses API-key auth \u2014 start the session without that key ${n}`;
      return `${e} ANTHROPIC_API_KEY is set, so this session is using API-key auth \u2014 unset it (or run in a shell without it) ${n}`;
    }
    if (r === "apiKeyHelper")
      return `${e} apiKeyHelper is configured, so this session is using API-key auth \u2014 unset it ${n}`;
    if (process.env.ANTHROPIC_AUTH_TOKEN)
      return `${e} ANTHROPIC_AUTH_TOKEN is set, so this session is using API-key auth \u2014 unset it (or run in a shell without it) ${n}`;
    let { source: a } = fl();
    if (a === "profile" && ID()) return `${e} Run \`claude auth login\` ${n}`;
    let u = mlt(a);
    if (a !== "none" && !l7e(a) && u) return `${e} This session is using ${a} auth \u2014 ${u}`;
  } catch {}
  return `${e} Unset ANTHROPIC_API_KEY / apiKeyHelper / ANTHROPIC_AUTH_TOKEN ${n}`;
}
var E = "Remote Control is only available when using Claude via api.anthropic.com.",
  N = "unset it (or run in a shell without it) to use Remote Control.";
function Gqs({ prefix: e, feature: n }) {
  let o = ve();
  if (o === "firstParty") return null;
  if (o === "gateway")
    return `${e} This session uses a ${iI.gateway}, which does not support ${n}.`;
  if (o === "bedrock" && Bue() === "mantle")
    return `${e} ${moe.bedrock} and ${moe.mantle} are set, so this session is using ${iI.bedrock} + ${iI.mantle} \u2014 unset them (or run in a shell without them) to use ${n}.`;
  return `${e} ${moe[o]} is set, so this session is using ${iI[o]} \u2014 unset it (or run in a shell without it) to use ${n}.`;
}
function le() {
  let e = Gqs({ prefix: E, feature: "Remote Control" });
  if (e !== null) return e;
  if (!_l()) {
    let n = s._CLAUDE_CODE_ASSUME_FIRST_PARTY_BASE_URL
      ? " (_CLAUDE_CODE_ASSUME_FIRST_PARTY_BASE_URL does not apply to Remote Control.)"
      : "";
    return `${E} ANTHROPIC_BASE_URL is set and does not point at api.anthropic.com, so this session is using a custom endpoint \u2014 ${N}${n}`;
  }
  if (s.ANTHROPIC_UNIX_SOCKET)
    return `${E} ANTHROPIC_UNIX_SOCKET is set, so this session sends requests through a local socket rather than to api.anthropic.com \u2014 ${N}`;
  return E;
}
function m() {
  try {
    return Boolean(fo()?.scopes?.includes(EM));
  } catch {
    return !1;
  }
}
function _() {
  try {
    return Rt();
  } catch {
    return !1;
  }
}
function h() {
  try {
    return Dp();
  } catch {
    return !1;
  }
}
function C() {
  try {
    return _e().oauthAccount;
  } catch {
    return;
  }
}
function ce() {
  try {
    return RIn("require_trusted_devices") || Ev();
  } catch {
    return !0;
  }
}
async function Vbe() {
  try {
    await de();
  } catch (e) {
    t(
      `[bridge] policy-limits hydrate for the Remote Control diagnostic failed: ${e instanceof Error ? e.message : String(e)}`,
    );
  }
}
async function de() {
  try {
    if (Lx() !== null) return;
  } catch {}
  let e = await import("/$bunfs/root/chunk-grbsdza2.js");
  e.initializePolicyLimitsLoadingPromise();
  let n = Xr();
  if (n.diagnosticPolicyKick === void 0) {
    let o = e.loadPolicyLimits();
    o
      .catch(() => {})
      .finally(() => {
        n.diagnosticPolicyKick = void 0;
      }),
      (n.diagnosticPolicyKick = rn(
        o,
        e.POLICY_LIMITS_COLD_AWAIT_MS,
        "bridge_diagnostic_policy_limits",
      ).catch(() => {}));
  }
  await n.diagnosticPolicyKick;
}
function Awt() {
  try {
    return Pn("allow_remote_control") ? "allowed" : "denied";
  } catch {
    return "unavailable";
  }
}
function Vte() {
  return mB() && Awt() === "allowed";
}
function r4() {
  return s.CLAUDE_CODE_REMOTE || jn();
}
function jfa() {
  return S("tengu_bridge_repl_v2_cse_shim_enabled", !0);
}
function Tst() {
  return S("tengu_luminous_seal", !0);
}
function rGo() {
  return S("tengu_bridge_partial_messages", !1);
}
function zqs() {
  return S("tengu_nifty_canyon", !0);
}
function vZn() {
  return S("tengu_wobbly_pinwheel", !0);
}
function Azr() {
  return S("tengu_copper_kestrel", !0);
}
function YCn() {
  return S("tengu_bridge_auth_revive", !0);
}
function Kqs() {
  return S("tengu_ethereal_mist", !0);
}
function Wfa() {
  return S("tengu_wild_gosling", !1);
}
function sGo() {
  return S("tengu_cuddly_cascade", !1);
}
function mJt() {
  return S("tengu_humble_petal", !0);
}
function Gfa() {
  return S("tengu_abundant_thunder", !0);
}
function hJt() {
  return !S("tengu_bridge_leave_silent_pool_off", !1) && "after_no_answer";
}
function zfa() {
  return S("tengu_parallel_llama", !0);
}
function Kfa() {
  return S("tengu_moonlit_lagoon", !0);
}
function Vfa() {
  return S("tengu_bridge_resume_respects_local_owner", !0);
}
function qfa() {
  return S("tengu_sequential_puffin", !0);
}
function Ast() {
  return S("tengu_bridge_owner_pinned_end", !0);
}
function Vqs() {
  return S("tengu_bridge_owner_check_attribution", !0);
}
function Czr() {
  return S("tengu_glimmering_glade", !0);
}
function Yfa() {
  return S("tengu_lucky_quill", !0);
}
function Xfa() {
  return S("tengu_keen_lantern", !0);
}
function qqs() {
  return S("tengu_bridge_host_declined_end", !0);
}
function Jfa() {
  return S("tengu_bridge_signed_out_neutral", !0);
}
function iGo() {
  return S("tengu_ccr_v2_send_events_cli", !0);
}
function Qfa() {
  return S("tengu_steady_kitten", !0);
}
function JJ() {
  return S("tengu_ccr_v2_session_crud_cli", !1);
}
function GVd() {
  return S("tengu_ccr_v2_bridge_create_cli", !1);
}
function EZn() {
  return S("tengu_composed_quail", !0);
}
function Zfa() {
  return S("tengu_woolly_emerson", !0);
}
function epa() {
  return S("tengu_gravel_chorus", !0);
}
function XCn() {
  return Yqs().value;
}
function Yqs() {
  if (r4()) return { value: !1, source: "remote_env" };
  let e = kCa("remote_control_at_startup");
  if (A()) return { value: !1, source: e === !1 ? "org_policy" : "growthbook" };
  if (Cwt()) return { value: !0, source: "persistent_remote_session" };
  if (e !== void 0) return { value: e, source: "org_policy" };
  return { value: S("tengu_cobalt_harbor", !1), source: "growthbook" };
}
function qbe() {
  let e = yBt();
  return e !== void 0 ? e : XCn();
}
function Cwt() {
  return !1;
}
function zVd() {
  return !1;
}
function aGo() {
  return S("tengu_amber_relay", !1);
}
async function KVd() {
  return !1;
}
function VVd() {
  return "not_fetched";
}
function Cst() {
  {
    let { value: e, source: n } = In("tengu_bridge_apply_server_session_config", !0);
    if (e !== !1) return !0;
    if (n === "override") return !1;
    return !(n === "payload" && cYo().organizationUUID);
  }
  return !1;
}
function Xqs() {
  return S("tengu_bridge_child_auto_mode", !0);
}
function tpa() {
  return S("tengu_bridge_child_auto_over_settings", !0);
}
function Jqs() {
  return S("tengu_bridge_rc_child_artifact", !0);
}
function JCn() {
  return S("tengu_bridge_rc_projects_hint", !0);
}
function j() {
  return !0;
}
function npa() {
  return j() && S("tengu_twinkling_crown", !1);
}
function opa() {
  return j() && S("tengu_foamy_treehouse", !1);
}
function Qqs() {
  return S("tengu_bridge_child_machine_settings", !0);
}
function Zqs() {
  return S("tengu_bridge_rc_child_auto_compact", !0);
}
function e4s() {
  return X("tengu_gentle_grove", { safe: !1 });
}
function rpa() {
  return X("tengu_velvety_hare", { safe: !1 });
}
function TZn() {
  return S("tengu_gentle_orchard", !0);
}
function Rzr() {
  return S("tengu_sprightly_thimble", !1);
}
function spa() {
  return rGo() && S("tengu_eager_eagle", !0);
}
function ipa() {
  let e = S("tengu_bridge_rc_child_idle_exit_ms", Z);
  if (typeof e !== "number" || !Number.isFinite(e) || e < 1) return 0;
  return Math.min(Math.floor(e), ee);
}
function lGo() {
  return S("tengu_bridge_rc_child_restart_resume", !0);
}
function vNt() {
  return S("tengu_hazy_origami", !0);
}
function t4s() {
  return S("tengu_eager_reef", !1);
}
function gJt() {
  return {
    enabled: S("tengu_bridge_subagent_frames", !0),
    forwardText: S("tengu_bridge_subagent_text", !1),
  };
}
function apa(e, n) {
  if (e.replBridgeOutboundOnly && !n)
    return e.replBridgeSessionGroupingId !== void 0
      ? { ...e, replBridgeSessionGroupingId: void 0 }
      : e;
  if (e.replBridgeEnabled === n && !e.replBridgeOutboundOnly)
    return !n && e.replBridgeSessionGroupingId !== void 0
      ? { ...e, replBridgeSessionGroupingId: void 0 }
      : e;
  return {
    ...e,
    replBridgeEnabled: n,
    replBridgeOutboundOnly: !1,
    ...(!n && { replBridgeSessionGroupingId: void 0 }),
  };
}
export {
  wZn,
  bzr,
  kzr,
  pJl,
  vzr,
  pJt,
  mJl,
  tGo,
  hJl,
  Ezr,
  PN,
  VCn,
  nGo,
  o4,
  mB,
  oGo,
  Nfa,
  Ffa,
  Wqs,
  Tzr,
  Est,
  bZn,
  OYe,
  $fa,
  kZn,
  tFd,
  qCn,
  Ufa,
  WVd,
  Bfa,
  kNt,
  Gqs,
  Vbe,
  Awt,
  Vte,
  r4,
  jfa,
  Tst,
  rGo,
  zqs,
  vZn,
  Azr,
  YCn,
  Kqs,
  Wfa,
  sGo,
  mJt,
  Gfa,
  hJt,
  zfa,
  Kfa,
  Vfa,
  qfa,
  Ast,
  Vqs,
  Czr,
  Yfa,
  Xfa,
  qqs,
  Jfa,
  iGo,
  Qfa,
  JJ,
  GVd,
  EZn,
  Zfa,
  epa,
  XCn,
  Yqs,
  qbe,
  Cwt,
  zVd,
  aGo,
  KVd,
  VVd,
  Cst,
  Xqs,
  tpa,
  Jqs,
  JCn,
  npa,
  opa,
  Qqs,
  Zqs,
  e4s,
  rpa,
  TZn,
  Rzr,
  spa,
  ipa,
  lGo,
  vNt,
  t4s,
  gJt,
  apa,
};
