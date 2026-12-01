// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Re, la, bf, ms, qt } from "/$bunfs/root/chunk-262h6c8g.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Rt, kn, _o, V_, eW, Ve, _e, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { rk } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var v = "tengu_lilac_loom",
  y = "feature_of_the_week",
  _ = 86400000,
  b = () =>
    Re().refine(
      (e) => !Number.isNaN(Date.parse(e)) && /(z|[+-]\d{2}:?\d{2})$/i.test(e),
      "must be ISO 8601 with timezone, e.g. 2026-06-04T16:00:00Z",
    ),
  g = () =>
    Re()
      .optional()
      .transform((e) => (e === "" ? void 0 : e)),
  x = f(() =>
    qt({
      feature: Re().min(1),
      command: Re()
        .optional()
        .transform((e) => (e === "" ? void 0 : e)),
      startsAt: b(),
      endsAt: b(),
      hideCommandChip: la().optional(),
      creditless: la().optional(),
      titleLabel: g(),
      commandBlurb: g(),
      tipBlurb: g(),
      isTopPriorityAnnouncement: la().optional(),
      announcementLines: ms(qt({ text: Re(), style: bf(["bold", "dim"]).optional() }))
        .optional()
        .transform((e) => {
          let n = e?.filter((i) => i.text !== "");
          return n?.length ? n : void 0;
        })
        .catch(void 0),
      tips: ms(Re())
        .optional()
        .transform((e) => {
          let n = e?.filter(Boolean);
          return n?.length ? n : void 0;
        })
        .catch(void 0),
      redeemBy: g(),
    }),
  );
class w {
  parsedCampaign = null;
  inFlightEligibilityRefresh = null;
}
var S = new W(() => new w());
function C() {
  return S.of(F().host);
}
function c1e() {
  let e = eW(v, null);
  if (e === null || e === void 0) return null;
  let n = C();
  if (n.parsedCampaign === null || n.parsedCampaign.raw !== e) {
    let o = x().safeParse(e);
    if (!o.success)
      t(`Promo campaign payload failed validation: ${o.error.message}`, { level: "warn" });
    n.parsedCampaign = o.success
      ? {
          raw: e,
          campaign: o.data,
          startsAtMs: Date.parse(o.data.startsAt),
          endsAtMs: Date.parse(o.data.endsAt),
        }
      : { raw: e, campaign: null, startsAtMs: 0, endsAtMs: 0 };
  }
  if (n.parsedCampaign.campaign === null) return null;
  let i = Date.now();
  if (i < n.parsedCampaign.startsAtMs) return null;
  if (i > n.parsedCampaign.endsAtMs) return null;
  return n.parsedCampaign.campaign;
}
function _ks() {
  return c1e()?.command ?? null;
}
function z(e) {
  if (!Rt()) return "excluded";
  let n = _o();
  if (!n) return "excluded";
  if (e.creditless) return "viewer";
  if (V_()) return "claimant";
  if (n === "team") {
    if (!kn()?.organizationRole) return "excluded";
    return rk() ? "claimant" : "viewer";
  }
  return "excluded";
}
function s() {
  let e = c1e();
  if (!e) return null;
  let n = kn()?.organizationUuid;
  if (!n) return null;
  let i = z(e);
  if (i === "excluded") return null;
  if (i === "claimant" && I(n, e.feature)) return null;
  return { campaign: e, orgId: n, audience: i };
}
function Sks(e) {
  let n = _ks();
  return n !== null && e === n;
}
function wks(e) {
  return Sks(e) && rOt();
}
function rOt() {
  let e = s();
  if (!e || e.audience !== "claimant") return !1;
  if (!e.campaign.command) return !1;
  let n = p(e.orgId, e.campaign.feature);
  return n !== null && n.eligible && n.available;
}
function Mmn() {
  let e = s();
  if (!e || e.audience !== "viewer") return !1;
  if (!e.campaign.command) return !1;
  return !P(e.orgId, e.campaign.feature);
}
function qZe() {
  let e = c1e(),
    n = kn()?.organizationUuid;
  if (!e || !n) return null;
  let i = p(n, e.feature);
  if (!i || i.amount_minor_units === null || !i.currency) return null;
  return { amountMinorUnits: i.amount_minor_units, currency: i.currency };
}
function j_r(e) {
  let n = C();
  return (
    (n.inFlightEligibilityRefresh ??= E(e)
      .catch((i) => (t(`FotW eligibility refresh failed: ${i}`, { level: "warn" }), null))
      .finally(() => {
        n.inFlightEligibilityRefresh = null;
      })),
    n.inFlightEligibilityRefresh
  );
}
async function E(e) {
  let n = s();
  if (!n || n.audience !== "claimant") return null;
  let { campaign: i, orgId: o } = n;
  if (p(o, i.feature) !== null) return null;
  let r;
  try {
    r = await Qt.get(`/api/oauth/organizations/:orgUUID/overage_credit_grant?campaign=${y}`, {
      auth: "teleport-org",
      timeout: 1e4,
      validateStatus: (l) => l < 500,
      credentials: e,
    });
  } catch (l) {
    return (
      a("api_fotw_eligibility_fetch", "request_failed"),
      t(`FotW eligibility fetch failed: ${l}`, { level: "warn" }),
      null
    );
  }
  if (!r.ok || r.status >= 400) return (a("api_fotw_eligibility_fetch", "unavailable"), null);
  if ((c("api_fotw_eligibility_fetch"), r.data.granted)) h(o, i.feature);
  if (r.data.eligible && r.data.needs_payment_setup === !0) {
    if (r.data.amount_minor_units == null || !r.data.currency) return null;
    return { amountMinorUnits: r.data.amount_minor_units, currency: r.data.currency };
  }
  if (p(o, i.feature) !== null) return null;
  return (
    A(
      o,
      i.feature,
      {
        available: r.data.available,
        eligible: r.data.eligible,
        granted: r.data.granted,
        amount_minor_units: r.data.amount_minor_units ?? null,
        currency: r.data.currency ?? null,
      },
      { onlyIfAbsent: !0 },
    ),
    null
  );
}
function p(e, n) {
  let o = _e().fotwEligibilityCache?.[e]?.[n];
  if (!o) return null;
  if (Date.now() - o.timestamp > _) return null;
  return o.info;
}
async function Gml(e, n) {
  if (!wks(e)) return { outcome: "skipped" };
  let i = s();
  if (!i) return { outcome: "skipped" };
  let { campaign: o, orgId: r } = i,
    l = qZe(),
    u;
  try {
    u = await Qt.post(
      "/api/oauth/organizations/:orgUUID/overage_credit_grant",
      { campaign: y, feature: o.feature, enable_overages: !0 },
      { auth: "teleport-org", timeout: 60000, validateStatus: (d) => d < 500, credentials: n },
    );
  } catch (d) {
    return (
      m("api_fotw_claim", "request_failed"),
      t(`FotW claim failed: ${d}`, { level: "warn" }),
      { outcome: "failed" }
    );
  }
  if (!u.ok) return { outcome: "failed" };
  if (u.status >= 400) {
    if (U(u.data) === "Failed to grant credit")
      return (m("api_fotw_claim", "grant_failed"), { outcome: "failed" });
    return (
      a("api_fotw_claim", "not_available"),
      A(r, o.feature, {
        available: !1,
        eligible: !1,
        granted: !1,
        amount_minor_units: null,
        currency: null,
      }),
      { outcome: "not_available" }
    );
  }
  if (!u.data.success) return (m("api_fotw_claim", "grant_failed"), { outcome: "failed" });
  return (
    c("api_fotw_claim"),
    h(r, o.feature),
    {
      outcome: "granted",
      amountMinorUnits: u.data.amount_minor_units ?? l?.amountMinorUnits ?? 0,
      currency: u.data.currency ?? l?.currency ?? "USD",
      expiresAt: u.data.expires_at ?? null,
    }
  );
}
var M = f(() => qt({ error: qt({ message: Re() }) }));
function U(e) {
  let n = M().safeParse(e);
  return n.success ? n.data.error.message : void 0;
}
function I(e, n) {
  let i = _e().fotwClaimedFeatures;
  return Boolean(i?.[e]?.includes(n));
}
function h(e, n) {
  Ve((i) => {
    let o = i.fotwClaimedFeatures?.[e] ?? [];
    if (o.includes(n)) return i;
    return { ...i, fotwClaimedFeatures: { ...i.fotwClaimedFeatures, [e]: [...o, n] } };
  });
}
function P(e, n) {
  let i = _e().fotwUpsellFulfilled;
  return Boolean(i?.[e]?.includes(n));
}
function zml(e) {
  let n = s();
  if (!n || n.audience !== "viewer" || !Sks(e)) return;
  let { orgId: i, campaign: o } = n;
  Ve((r) => {
    let l = r.fotwUpsellFulfilled?.[i] ?? [];
    if (l.includes(o.feature)) return r;
    return { ...r, fotwUpsellFulfilled: { ...r.fotwUpsellFulfilled, [i]: [...l, o.feature] } };
  });
}
function A(e, n, i, { onlyIfAbsent: o = !1 } = {}) {
  Ve((r) => {
    let l = r.fotwEligibilityCache?.[e]?.[n],
      u = l && Date.now() - l.timestamp <= _;
    if (o && u) return r;
    if (
      l &&
      l.info.available === i.available &&
      l.info.eligible === i.eligible &&
      l.info.granted === i.granted &&
      l.info.amount_minor_units === i.amount_minor_units &&
      l.info.currency === i.currency &&
      u
    )
      return r;
    return {
      ...r,
      fotwEligibilityCache: {
        ...r.fotwEligibilityCache,
        [e]: { ...r.fotwEligibilityCache?.[e], [n]: { info: i, timestamp: Date.now() } },
      },
    };
  });
}
export { c1e, _ks, Sks, wks, rOt, Mmn, qZe, j_r, Gml, zml };
