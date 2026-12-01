// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { H, zS } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { o, T, M, ce, j, I, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ve, Ls } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Bp, Ts } from "/$bunfs/root/chunk-16659z4r.js";
import { Sd } from "/$bunfs/root/chunk-3az1ma9k.js";
import { fl, Rt, Dp, kn, QI, Ve, _e, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { OXt } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { g8n, Obn, uUs, y8n, _8n, L5e, MI, N_ } from "/$bunfs/root/chunk-nabj303b.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { TC } from "/$bunfs/root/chunk-80fdvzwc.js";
import { OSe, WZe } from "/$bunfs/root/chunk-wxkgxt0j.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var G = "starry_waterfall",
  x = [
    "org_not_eligible",
    "no_program_running",
    "holdout",
    "mobile",
    "surface",
    "cli_version",
    "app_version",
    "auto_reload",
    "auto_reload_unknown",
    "segment_unknown",
    "not_assigned",
    "arm_unknown",
    "unavailable",
    "unknown",
  ],
  q = [
    "cli_menu",
    "cli_credits_required",
    "ide_banner",
    "alert_band",
    "overage_band",
    "code_usage_band",
    "credits_required",
    "code_credits_required",
    "unknown",
  ],
  w = f(() =>
    o()
      .regex(/^[A-Za-z0-9_-]{1,64}$/)
      .nullable()
      .optional()
      .catch(null),
  ),
  Q = f(() =>
    u({
      offer_eligible: M().nullable().optional().catch(null),
      offer_reason: j(x).catch("unknown").nullable().optional(),
      offer_arm: w(),
      offer_kind: j(["none", "pct_off", "extra_credit", "unknown"])
        .catch("unknown")
        .nullable()
        .optional(),
      offer_menu: j(["base", "plus40", "unknown"]).catch("unknown").nullable().optional(),
      offer_segment: j(["never", "lapsed", "recent", "unknown"])
        .catch("unknown")
        .nullable()
        .optional(),
      offer_days_left: T().int().nullable().optional().catch(null),
      offer_surface: j(q).catch("unknown").nullable().optional(),
    }),
  ),
  V = f(() =>
    u({
      eligible: M(),
      ineligible_reason: j(x).catch("unknown").nullable().optional(),
      active: M().optional().catch(!1),
      arm_id: w(),
      kind: j(["none", "pct_off", "extra_credit"]).nullable().optional().catch(null),
      headline_pct: T().int().min(0).max(300).optional().catch(0),
      menu: j(["base", "plus40", "unknown"]).catch("unknown").nullable().optional(),
      default_bundle_id: w(),
      segment: j(["never", "lapsed", "recent", "unknown"]).catch("unknown").nullable().optional(),
      first_offered_at: o().nullable().optional().catch(null),
      expires_at: o().nullable().optional().catch(null),
      days_left: T().int().min(0).nullable().optional().catch(null),
      redeemed: M().optional().catch(!1),
      event_props: Q().nullable().optional().catch(null),
    }),
  );
function Y(e) {
  if (e === void 0 || e === null) return null;
  let n = V().safeParse(e);
  if (!n.success)
    return (t(`[usage-credit-offer] ignoring a malformed status block: ${n.error.message}`), null);
  let r = n.data,
    a = r.kind ?? null,
    s = r.event_props;
  return {
    eligible: r.eligible,
    ineligibleReason: r.ineligible_reason ?? null,
    active: (r.active ?? !1) && a !== null,
    armId: r.arm_id ?? null,
    kind: a,
    headlinePct: r.headline_pct ?? 0,
    menu: r.menu ?? null,
    defaultBundleId: r.default_bundle_id ?? null,
    segment: r.segment ?? null,
    firstOfferedAt: r.first_offered_at ?? null,
    expiresAt: r.expires_at ?? null,
    daysLeft: r.days_left ?? null,
    redeemed: r.redeemed ?? !1,
    eventProps: s
      ? {
          offerEligible: s.offer_eligible ?? null,
          offerReason: s.offer_reason ?? null,
          offerArm: s.offer_arm ?? null,
          offerKind: s.offer_kind ?? null,
          offerMenu: s.offer_menu ?? null,
          offerSegment: s.offer_segment ?? null,
          offerDaysLeft: s.offer_days_left ?? null,
          offerSurface: s.offer_surface ?? null,
        }
      : null,
  };
}
function A(e) {
  return (
    e !== void 0 &&
    e !== null &&
    e.active &&
    !e.redeemed &&
    (e.kind === "pct_off" || e.kind === "extra_credit") &&
    e.headlinePct > 0 &&
    e.daysLeft !== null &&
    e.daysLeft > 0
  );
}
async function z(e, n) {
  try {
    if (!Dp()) return { kind: "no_profile_scope" };
    let r = await MI(e, { read: "starry_waterfall", surface: n });
    if (!L5e(r))
      return (
        t(
          "[usage-credit-offer] status fetch returned a fieldless or non-object body (in-band error)",
          { level: "warn" },
        ),
        { kind: "failed" }
      );
    return { kind: "answered", status: Y(r?.[G]) };
  } catch (r) {
    if ((t(`[usage-credit-offer] status fetch failed: ${H(r).message}`, { level: "warn" }), g8n(r)))
      return { kind: "answered", status: null, notAuthorized: !0 };
    return { kind: "failed" };
  }
}
function Z() {
  return { state: { phase: "idle" }, shown: new Set(), pendingAsk: null, changed: ze() };
}
var X = new W(Z);
function h() {
  return X.of(F().host);
}
function rxt() {
  return h().state;
}
function g(e) {
  let n = h();
  (n.state = e), n.changed.emit();
}
function NMe(e) {
  return h().changed.subscribe(e);
}
var P = 3,
  J = 12000,
  ee = 600000,
  ne = "credits_required";
function E(e) {
  return TC(e) && e.rateLimitType !== void 0 ? `${e.rateLimitType}:${e.resetsAt}` : null;
}
function D(e) {
  return { key: e, accountEpoch: N_() };
}
function R(e, n) {
  return e.key === n.key && e.accountEpoch === n.accountEpoch;
}
function te() {
  return Rt() && kn()?.billingType !== "usage_based" && Ls();
}
function O() {
  let e = rxt();
  if (e.phase === "idle" || e.wall.accountEpoch !== N_()) return;
  switch (e.phase) {
    case "answered":
      return e.status;
    case "asking":
      return e.standing;
    case "failed":
      return;
  }
}
function y() {
  let e = O();
  return A(e) && Obn() ? e : void 0;
}
function A2t() {
  let e = y();
  if (e === void 0) return;
  let n = y8n();
  return _8n(e.kind === "pct_off" ? n.menuSuffixPctOff : n.menuSuffixExtraCredit, {
    pct: e.headlinePct,
    daysLeft: e.daysLeft,
  });
}
function ywi() {
  let e = y();
  if (e === void 0) return;
  let n = y8n();
  return _8n(e.kind === "pct_off" ? n.hintPctOff : n.hintExtraCredit, {
    pct: e.headlinePct,
    daysLeft: e.daysLeft,
  });
}
function re() {
  let e = y();
  if (e === void 0) return;
  let n = y8n();
  return _8n(e.kind === "pct_off" ? n.bannerPillPctOff : n.bannerPillExtraCredit, {
    pct: e.headlinePct,
    daysLeft: e.daysLeft,
  });
}
function _wi() {
  let e = y(),
    n = re();
  if (e === void 0 || n === void 0) return;
  return { kind: e.kind, headlinePct: e.headlinePct, daysLeft: e.daysLeft, label: n };
}
function C2t() {
  let e = O();
  if (e === void 0 || e === null) return {};
  let n = e.eventProps;
  return {
    offer_eligible: n?.offerEligible ?? e.eligible,
    offer_reason: me(n?.offerReason ?? e.ineligibleReason) ?? void 0,
    offer_arm: Ce(n?.offerArm ?? e.armId),
    offer_kind: me(n?.offerKind ?? e.kind) ?? void 0,
    offer_menu: me(n?.offerMenu ?? e.menu) ?? void 0,
    offer_segment: me(n?.offerSegment ?? e.segment) ?? void 0,
    offer_days_left: n?.offerDaysLeft ?? e.daysLeft ?? void 0,
    offer_active: e.active,
    offer_redeemed: e.redeemed,
    offer_surface: me(n?.offerSurface) ?? void 0,
  };
}
function UJa(e, n) {
  let r = E(e);
  if (!Obn() || !OSe() || r === null) return;
  k(r, "cli_menu", n);
}
function BJa(e) {
  if (!Obn() || !OSe()) return;
  k(ne, "cli_credits_required", e);
}
function jJa(e) {
  let n = E(e);
  if (!Obn() || !Ts() || !te() || n === null) return;
  k(n, "ide_banner", void 0);
}
function Swi(e, n) {
  let r = E(e);
  if (!Obn() || !OSe() || r === null) return !1;
  let a = rxt();
  if (a.phase === "failed" && R(a.wall, D(r)) && a.failures < P) return (k(r, "cli_menu", n), !0);
  return !1;
}
function k(e, n, r, a = Date.now()) {
  let s = D(e),
    d = h(),
    c = d.state,
    m = 0;
  if (c.phase !== "idle" && R(c.wall, s))
    switch (c.phase) {
      case "answered":
        if (a - c.answeredAt < ee) return Promise.resolve();
        break;
      case "asking":
        return d.pendingAsk ?? Promise.resolve();
      case "failed":
        if (c.failures >= P) return Promise.resolve();
        m = c.failures;
    }
  else if (c.phase === "asking") {
    if (c.wall.accountEpoch === s.accountEpoch) return d.pendingAsk ?? Promise.resolve();
  }
  g({ phase: "asking", wall: s, standing: O() });
  let b = ue(z(r, n), J)
    .then((C) => {
      L({ wall: s, surface: n, failures: m, result: C ?? { kind: "failed" } });
    })
    .catch((C) => {
      i(H(C));
      try {
        L({ wall: s, surface: n, failures: m, result: { kind: "failed" } });
      } catch (B) {
        i(H(B));
      }
    })
    .finally(() => {
      if (d.pendingAsk === b) d.pendingAsk = null;
    });
  return ((d.pendingAsk = b), b);
}
function L({ wall: e, surface: n, failures: r, result: a }) {
  let s = rxt();
  if (s.phase !== "asking" || !R(s.wall, e)) return;
  let d = a.kind === "answered" ? a.status : null;
  if (a.kind === "failed") {
    let c = s.standing;
    if (c !== void 0) g({ phase: "answered", wall: e, status: c, answeredAt: Date.now() });
    else g({ phase: "failed", wall: e, failures: r + 1 });
  } else g({ phase: "answered", wall: e, status: d, answeredAt: Date.now() });
  if (
    (l("tengu_starry_waterfall_asked", {
      outcome: p(
        a.kind === "answered"
          ? d === null
            ? a.notAuthorized
              ? "not_authorized"
              : "absent"
            : "block"
          : a.kind,
      ),
      attempt: r + 1,
      surface: p(n),
      eligible: d?.eligible ?? !1,
      ineligible_reason: me(d?.ineligibleReason) ?? void 0,
      config_version: uUs(),
    }),
    d === null || !d.eligible)
  )
    return;
  l("tengu_starry_waterfall_wall", {
    ...C2t(),
    surface: p(n),
    tier: p(WZe()),
    config_version: uUs(),
  });
}
function pBe(e, n = {}) {
  let r = h(),
    a = r.state,
    d = `${a.phase === "idle" ? "none" : a.wall.key}:${e}`;
  if (r.shown.has(d)) return;
  r.shown.add(d),
    l("tengu_starry_waterfall_shown", { ...C2t(), ...n, surface: p(e), config_version: uUs() });
}
function wwi({ usedOffer: e }) {
  let n = rxt(),
    r = (a) => (e && a.active ? { ...a, active: !1, redeemed: !0 } : a);
  if (n.phase === "answered" && n.status !== null) g({ ...n, answeredAt: 0, status: r(n.status) });
  else if (n.phase === "asking" && n.standing) g({ ...n, standing: r(n.standing) });
}
var fBe = "allow_promo_offers";
function $cn() {
  return !OXt() && ve() === "firstParty" && Rt() && Pn(fBe);
}
var ae = "cedar_ember",
  ie = 25000,
  v = /^[a-z0-9_-]{1,40}$/,
  oe = /^[A-Za-z0-9_-]{1,64}$/,
  Kus = [
    "five_hour",
    "seven_day",
    "seven_day_overage_included",
    "seven_day_opus",
    "seven_day_sonnet",
    "seven_day_cowork",
    "seven_day_omelette",
    "seven_day_oauth_apps",
  ],
  N = [
    "config_off",
    "tier",
    "seat",
    "mobile",
    "surface",
    "cli_version",
    "no_grant",
    "tenure",
    "other_experiment",
    "unavailable",
    "unknown",
  ],
  le = [
    "cooldown",
    "blocked_five_hour",
    "blocked_seven_day",
    "blocked_opus",
    "blocked_sonnet",
    "blocked_other",
    "cannot_clear",
    "needs_limit",
    "unavailable",
  ],
  se = [
    ...N,
    "paused",
    "expired",
    "unknown_grant",
    "not_next_grant",
    "grant_id_required",
    "not_limited",
    "already_used",
    "cooldown",
    "stamp_indeterminate",
    "reset_unconfirmed",
  ],
  de = f(() =>
    u({
      surface: j(["claude_ai", "claude_code_cli", "unknown"]).catch("unknown"),
      tier: j(["claude_pro", "claude_max_5x", "claude_max_20x", "claude_team", "unknown"]).catch(
        "unknown",
      ),
      tenure_bucket: j(["under_14", "14-29", "30-89", "90-364", "365+", "unknown"]).catch(
        "unknown",
      ),
      billing_path: j(["stripe", "apple", "google_play", "other", "unknown"]).catch("unknown"),
      billing_period: j(["monthly", "annual", "unknown"]).catch("unknown"),
      extra_usage_state: j(["not_configured", "disabled", "enabled", "unknown"]).catch("unknown"),
    }),
  ),
  S = f(() =>
    I(ce())
      .catch([])
      .transform((e) => e.filter((n) => Kus.some((r) => r === n))),
  ),
  fe = f(() =>
    u({
      id: o().regex(v),
      label: o().catch(""),
      resets_total: T().int().min(0).catch(0),
      resets_left: T().int().min(0),
      starts_at: o().nullable().optional().catch(null),
      ends_at: o().nullable().optional().catch(null),
      clears: S(),
      paused: M().catch(!1),
      usable_now: M().catch(!1),
      use_requires_limit: M().catch(!0),
      percent_used: Te(o(), ce()).catch({}),
      blocking: S(),
      type: j(["session", "weekly", "full"])
        .optional()
        .catch(void 0),
      gives_back_weekly: M().catch(!1),
      unavailable_reason: j(le).nullable().optional().catch(null),
    }),
  );
function pe(e) {
  let n = {};
  for (let r of Kus) {
    let a = e[r];
    if (typeof a === "number" && Number.isInteger(a) && a >= 0 && a <= 100) n[r] = a;
  }
  return n;
}
var ge = f(() =>
    u({
      eligible: M(),
      ineligible_reason: j(N).catch("unknown").nullable().optional(),
      at_limit: M()
        .optional()
        .catch(void 0),
      exhausted: S().optional(),
      grants: I(ce())
        .optional()
        .catch(void 0),
      next_grant_id: o().regex(v).nullable().optional().catch(null),
      weekly_resets_at: o().nullable().optional().catch(null),
      cooldown_until: o().nullable().optional().catch(null),
      event_props: de().nullable().optional().catch(null),
    }),
  ),
  be = f(() =>
    u({
      result: j([
        "reset",
        "already_used",
        "not_limited",
        "cooldown",
        "ineligible",
        "unavailable",
      ]).catch("unavailable"),
      reason: j(se).catch("unknown").nullable().optional(),
      resets_left: T().int().min(0).nullable().optional().catch(null),
      cleared: S().optional(),
      weekly_resets_at: o().nullable().optional().catch(null),
      cooldown_until: o().nullable().optional().catch(null),
    }),
  );
function he(e) {
  let n = fe().safeParse(e);
  if (!n.success) return (t(`[cedar-ember] ignoring a malformed grant: ${n.error.message}`), null);
  let r = n.data;
  return {
    id: r.id,
    label: r.label,
    resetsTotal: r.resets_total,
    resetsLeft: r.resets_left,
    startsAt: r.starts_at ?? null,
    endsAt: r.ends_at ?? null,
    clears: r.clears,
    paused: r.paused,
    usableNow: r.usable_now,
    useRequiresLimit: r.use_requires_limit,
    percentUsed: pe(r.percent_used),
    blocking: r.blocking,
    type: r.type ?? null,
    givesBackWeekly: r.gives_back_weekly,
    unavailableReason: r.unavailable_reason ?? null,
  };
}
function ye(e) {
  if (e === void 0 || e === null) return null;
  let n = ge().safeParse(e);
  if (!n.success)
    return (t(`[cedar-ember] ignoring a malformed status block: ${n.error.message}`), null);
  let r = n.data,
    a = (r.grants ?? []).map(he).filter((c) => c !== null),
    s =
      r.next_grant_id !== void 0 &&
      r.next_grant_id !== null &&
      a.some((c) => c.id === r.next_grant_id)
        ? r.next_grant_id
        : null,
    d = r.event_props;
  return {
    eligible: r.eligible,
    ineligibleReason: r.ineligible_reason ?? null,
    atLimit: r.at_limit ?? !1,
    exhausted: r.exhausted ?? [],
    grants: a,
    nextGrantId: s,
    weeklyResetsAt: r.weekly_resets_at ?? null,
    cooldownUntil: r.cooldown_until ?? null,
    eventProps: d
      ? {
          surface: d.surface,
          tier: d.tier,
          tenureBucket: d.tenure_bucket,
          billingPath: d.billing_path,
          billingPeriod: d.billing_period,
          extraUsageState: d.extra_usage_state,
        }
      : null,
  };
}
function Vus(e, n) {
  if (e === void 0 || e === null || !e.eligible) return;
  let r = e.grants
    .filter((a) => a.resetsLeft > 0 && !a.paused)
    .map((a) => _1n(a.endsAt) ?? 1 / 0)
    .filter((a) => a > n);
  return r.length === 0 ? void 0 : Math.max(...r);
}
async function Jar(e, { read: n = "at_wall", surface: r } = {}) {
  try {
    if (!Dp()) return { kind: "no_profile_scope" };
    let a = await MI(e, n === "at_wall" ? { read: n, surface: r } : { read: n });
    if (!L5e(a))
      return (
        t("[cedar-ember] status fetch returned a fieldless or non-object body (in-band error)", {
          level: "warn",
        }),
        { kind: "failed" }
      );
    return { kind: "answered", status: ye(a?.cedar_ember) };
  } catch (a) {
    if ((t(`[cedar-ember] status fetch failed: ${H(a).message}`, { level: "warn" }), g8n(a)))
      return { kind: "not_authorized" };
    return { kind: "failed" };
  }
}
var _ = { reason: null, resetsLeft: null, cleared: [], weeklyResetsAt: null };
async function mwi(e, n, r) {
  let a = kn()?.organizationUuid;
  if (!a)
    return (t("[cedar-ember] no OAuth organization; cannot claim"), { result: "auth_error", ..._ });
  if (!v.test(n) || !oe.test(r))
    return (
      i(Error("[cedar-ember] refusing to claim with a malformed grant or request id")),
      { result: "error", ..._ }
    );
  try {
    let s = await QI(
      () =>
        Qt.post(
          `/api/organizations/${a}/reset_rate_limits`,
          { program: ae, grant_id: n, request_id: r },
          {
            auth: "async",
            headers: { "Content-Type": "application/json" },
            timeout: ie,
            refreshOAuth: !0,
            credentials: e,
          },
        ),
      { credentials: e },
    );
    if (!s.ok)
      return (
        t(`[cedar-ember] claim not sent: ${s.reason === "no-auth" ? s.detail : s.reason}`, {
          level: "warn",
        }),
        { result: s.reason === "no-auth" ? "auth_error" : "error", ..._ }
      );
    let d = be().safeParse(s.data);
    if (!d.success)
      return (
        t(`[cedar-ember] unreadable claim response: ${d.error.message}`, { level: "error" }),
        i(Error("[cedar-ember] unreadable claim response")),
        { result: "error", ..._ }
      );
    return {
      result: d.data.result,
      reason: d.data.reason ?? null,
      resetsLeft: d.data.resets_left ?? null,
      cleared: d.data.cleared ?? [],
      weeklyResetsAt: d.data.weekly_resets_at ?? null,
    };
  } catch (s) {
    if (zS(s)) t(`[cedar-ember] claim failed: ${H(s).message}`, { level: "warn" });
    else i(H(s));
    if (Sd(s))
      switch (s.response?.status) {
        case 429:
          return { result: "rate_limited", ..._ };
        case 401:
        case 403:
          return { result: "auth_error", ..._ };
        default:
          break;
      }
    return { result: "error", ..._ };
  }
}
function _1n(e) {
  if (e === null) return;
  let n = Date.parse(e);
  return Number.isFinite(n) ? n : void 0;
}
function ke() {
  return {
    state: { phase: "idle" },
    shownOfferKey: null,
    wallRecordKey: null,
    pendingAsk: null,
    pendingUnusedResetRead: null,
    unusedResetAnsweredFor: null,
    unusedResetDrops: 0,
    claiming: !1,
    continuableWallResetsAt: null,
    unsettledClaimGrantId: null,
    unsettledClaimEpoch: null,
    unsettledClaimRequestId: null,
    unsettledClaimAtMs: null,
    wallSurface: null,
    sessionSwitchSubscribed: !1,
    changed: ze(),
    events: ze(),
  };
}
var Se = new W(ke);
function Koe() {
  return Se.of(F().host);
}
function iSe() {
  return Koe().state;
}
function S1n(e) {
  let n = Koe();
  (n.state = e), n.changed.emit();
}
function aSe(e) {
  return Koe().changed.subscribe(e);
}
function hwi(e) {
  return Koe().events.subscribe(e);
}
var K = 259200000,
  we = 12000,
  Ee = f(() =>
    u({ accountUuid: o().min(1), holdsUnusedReset: M(), checkedAt: T(), validUntil: T() }),
  );
function FJa(e = Date.now()) {
  try {
    let n = kn()?.accountUuid,
      r = Ee().safeParse(_e().unusedLimitResetStatusCache).data;
    return (
      Bp() === "cli" &&
      !!n &&
      r?.accountUuid === n &&
      r.holdsUnusedReset &&
      r.checkedAt <= e &&
      e - r.checkedAt < K &&
      e < r.validUntil &&
      fl().source === "claude.ai" &&
      $cn()
    );
  } catch (n) {
    return (i(H(n)), !1);
  }
}
function $Ja(e, n) {
  let r = Koe();
  return (
    (r.pendingUnusedResetRead ??= Re(e, n)
      .catch((a) => i(H(a)))
      .finally(() => {
        r.pendingUnusedResetRead = null;
      })),
    r.pendingUnusedResetRead
  );
}
function gwi() {
  let e = Koe();
  (e.unusedResetAnsweredFor = null),
    e.unusedResetDrops++,
    Ve((n) =>
      n.unusedLimitResetStatusCache === void 0 ? n : { ...n, unusedLimitResetStatusCache: void 0 },
    );
}
async function Re(e, n) {
  let r = Koe(),
    a = kn()?.accountUuid;
  if (!a) return;
  let s = `${N_()}:${a}`;
  if (
    r.unusedResetAnsweredFor === s ||
    Bp() !== "cli" ||
    fl().source !== "claude.ai" ||
    !OSe() ||
    !$cn()
  )
    return;
  let d = r.unusedResetDrops,
    c = await ue(Jar(e, { read: "cedar_ember" }), we);
  if (kn()?.accountUuid !== a || r.unusedResetDrops !== d || fl().source !== "claude.ai" || !$cn())
    return;
  switch (c?.kind) {
    case "not_authorized":
    case "no_profile_scope":
      r.unusedResetAnsweredFor = s;
      return;
    case "answered":
      break;
    case "failed":
    case void 0:
      return;
  }
  if (c.status?.ineligibleReason === "unavailable") return;
  r.unusedResetAnsweredFor = s;
  let m = Date.now(),
    b = Vus(c.status, m);
  await Ve(
    (C) => ({
      ...C,
      unusedLimitResetStatusCache: {
        accountUuid: a,
        holdsUnusedReset: b !== void 0,
        checkedAt: m,
        validUntil: Math.min(m + K, b ?? 1 / 0),
      },
    }),
    n,
  );
}
var R2t = "tengu_wise_bear_copy";
function bwi(e) {
  switch (e) {
    case "five_hour":
      return "session";
    case "seven_day":
      return "weekly";
    case "seven_day_opus":
    case "seven_day_sonnet":
    case "seven_day_overage_included":
      return "model";
    default:
      return;
  }
}
function kwi(e) {
  return typeof e === "object" && e !== null && Reflect.get(e, "only_if_unused_reset") === !0;
}
function WJa(e, n, r, a) {
  if (typeof e !== "object" || e === null) return;
  if (kwi(e) && a !== !0) return;
  let s = Reflect.get(e, `note_${n}`);
  if (typeof s !== "string") return;
  let d = r(s);
  return d && !(d.endsWith("\u2026") && !s.trimEnd().endsWith("\u2026")) ? d : void 0;
}
export {
  fBe,
  $cn,
  Kus,
  Vus,
  Jar,
  mwi,
  _1n,
  Koe,
  iSe,
  S1n,
  aSe,
  hwi,
  FJa,
  $Ja,
  gwi,
  rxt,
  NMe,
  A2t,
  ywi,
  _wi,
  C2t,
  UJa,
  BJa,
  jJa,
  Swi,
  pBe,
  wwi,
  R2t,
  bwi,
  kwi,
  WJa,
};
