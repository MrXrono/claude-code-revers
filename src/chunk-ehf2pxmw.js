// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { H, d, zS } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Kj, nvt } from "/$bunfs/root/chunk-wmezjsmf.js";
import { c, m, ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { I4, H$, NFe, _o, S, Qt, Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { rk, a$, M8l, _j } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { ELr, cUs, Unt, Bnt, MI, Dbn, $i, aLt } from "/$bunfs/root/chunk-nabj303b.js";
import { ma } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Mee } from "/$bunfs/root/chunk-m1cbc0k6.js";
import { GC } from "/$bunfs/root/chunk-y600pnpd.js";
import { kd } from "/$bunfs/root/chunk-dv2ayfr5.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
async function E(e, r) {
  return ps("api_admin_request_create", async () => {
    let a = await Qt.post("/api/oauth/organizations/:orgUUID/admin_requests", e, {
      auth: "teleport-org",
      credentials: r,
    });
    if (!a.ok) throw Error(a.reason === "no-auth" ? a.detail : `admin_requests: ${a.reason}`);
    return { request: a.data, created: a.status === 201, status: a.status };
  });
}
async function h(e, r, a) {
  return ps("api_admin_request_list", async () => {
    let f = new URLSearchParams({ request_type: e });
    for (let o of r) f.append("statuses", o);
    let s = await Qt.get(`/api/oauth/organizations/:orgUUID/admin_requests/me?${f}`, {
      auth: "teleport-org",
      credentials: a,
    });
    if (!s.ok) throw Error(s.reason === "no-auth" ? s.detail : `admin_requests/me: ${s.reason}`);
    return s.data;
  });
}
async function R(e, r) {
  return ps("api_admin_request_eligibility", async () => {
    let a = await Qt.get(
      `/api/oauth/organizations/:orgUUID/admin_requests/eligibility?request_type=${e}`,
      { auth: "teleport-org", credentials: r },
    );
    if (!a.ok)
      throw Error(a.reason === "no-auth" ? a.detail : `admin_requests/eligibility: ${a.reason}`);
    return a.data;
  });
}
function C_r() {
  let e = { ...$i(), isUsingOverage: !0 };
  if ((delete e.overageDisabledReason, delete e.memberSpendLimit, e.status === "rejected"))
    e.status = "allowed";
  if (e.overageStatus === "rejected") e.overageStatus = "allowed";
  aLt(e);
}
function b(e) {
  if (!On.isAxiosError(e)) return null;
  let r = e.response?.status;
  if (typeof r !== "number" || r >= 500) return null;
  let a = e.response?.data;
  if (!De(a)) return null;
  let f = a.error;
  if (De(f)) {
    let s = f.message;
    if (typeof s === "string" && s.length > 0) return s;
  }
  for (let s of ["message", "detail"]) {
    let o = a[s];
    if (typeof o === "string" && o.length > 0) return o;
  }
  return null;
}
var Cmn =
    "Requesting usage credits notifies your organization admins. To review and send the request, run /usage-credits in an interactive Claude Code session.",
  A4e = `raise your ${Dbn}`,
  C = `Request sent to your admin to ${A4e}.`,
  v = `Couldn't send your request to ${A4e}. Ask your admin directly.`,
  w = `Couldn't send your request to ${A4e}. Try again later.`,
  L = `Your admin raised your ${Dbn} a few minutes ago. Send a message to try again. If you're still blocked, ask your admin directly.`,
  T =
    "Your admin approved your request a few minutes ago. Send a message to try again. If you're still blocked, ask your admin directly.",
  x = "Couldn't send your request. Try again later.",
  U = { type: "message", value: Unt },
  ZDi = 2000,
  k = new Set([
    "org_spend_cap_reached",
    "member_zero_credit_limit",
    "group_zero_credit_limit",
    "seat_tier_zero_credit_limit",
  ]);
function D(e) {
  if (e == null || typeof e !== "object" || e.request_type !== "limit_increase") return null;
  let r = e.details;
  if (
    e.status !== "approved" ||
    r?.approval_type !== "pre_approved" ||
    typeof r.granted_limit !== "number" ||
    !Number.isSafeInteger(r.granted_limit) ||
    r.granted_limit <= 0 ||
    typeof r.currency !== "string" ||
    !/^[A-Za-z]{3}$/.test(r.currency)
  )
    return null;
  let a =
      r.period == null || r.period === "monthly"
        ? "monthly"
        : r.period === "weekly"
          ? "weekly"
          : "other",
    f = a$() ? cUs : ELr,
    s = ma(r.granted_limit, r.currency, "fit"),
    o = typeof r.expires_at === "string" ? Date.parse(r.expires_at) : NaN,
    g = Number.isFinite(o) && o > Date.now() ? GC(o / 1000, !0, !0, !0) : void 0;
  return {
    line: g === void 0 ? `Your ${f} is now ${s}` : `Your ${f} is now ${s} until ${g}`,
    shortLine: `Your ${f} is now ${s}`,
    fresh: e.approved_now === !0,
    period: a,
    hasExpiry: g !== void 0,
  };
}
async function C4e(e, r, a, f) {
  let s;
  try {
    s = await E(
      { request_type: "limit_increase", details: null, ...(r !== null && { group_uuid: r }) },
      a,
    );
  } catch (n) {
    let _ = b(n);
    if (zS(n, (u) => b(u) !== null)) t(`Admin request rejected: ${_ ?? d(n)}`, { level: "error" });
    else i(n);
    if (r !== null)
      return (
        m("admin_pool_budget_request", "failed"),
        { type: "message", filed: !1, outcome: "failed", value: w }
      );
    if (_)
      return {
        type: "message",
        value: _,
        filed: !1,
        outcome: On.isAxiosError(n) && n.response !== void 0 ? y(n.response.status) : "failed",
      };
    return { type: "message", filed: !1, outcome: "failed", value: x };
  }
  if (s.status < 200 || s.status >= 300) {
    t(`Admin request rejected: HTTP ${s.status}`, { level: "error" });
    let n = { type: "message", filed: !1, outcome: y(s.status) };
    if (r !== null) m("admin_pool_budget_request", n.outcome);
    if (nvt(s.request) === "admin_request_admin_can_act") {
      let u = Bnt()
        ? "Manage usage credits in admin settings on the web."
        : `Visit ${NFe()} to manage usage credits for your organization.`;
      return { ...n, value: `No request sent, because you have billing access. ${u}` };
    }
    if (r !== null) return { ...n, value: n.outcome === "failed" ? w : v };
    let _ = s.status < 500 ? Kj(s.request) : void 0;
    return { ...n, value: _ ?? x };
  }
  if (r !== null) {
    let n = s.request;
    if (
      n?.request_type !== "limit_increase" ||
      n.details?.scope !== "group_pool" ||
      n.details.group_uuid !== r ||
      (n.status !== "pending" && n.status !== "approved")
    )
      return (
        m("admin_pool_budget_request", "refused"),
        { type: "message", filed: !1, outcome: "refused", value: v }
      );
    if ((c("admin_pool_budget_request"), n.status === "approved"))
      return { type: "message", filed: !0, outcome: y(s.status), value: L };
  }
  let o = null;
  try {
    o = D(s.request);
  } catch (n) {
    i(H(n));
  }
  if (o === null)
    return {
      type: "message",
      filed: !0,
      outcome: s.created ? "filed" : y(s.status),
      value:
        r !== null
          ? C
          : !s.created && s.request?.status === "approved"
            ? T
            : e == null
              ? "Request sent to your admin for usage credits."
              : e.is_enabled
                ? "Request sent to your admin to increase your usage credit limit."
                : "Request sent to your admin to turn on usage credits.",
    };
  try {
    f?.(`${o.shortLine}.`);
  } catch (n) {
    i(H(n));
  }
  try {
    if (o.fresh) {
      if (
        (l("tengu_usage_credits_admin_request_granted", {
          period: p(o.period),
          has_expiry: o.hasExpiry,
        }),
        $i().status === "rejected")
      )
        await G(ZDi);
      let n = $i();
      if (
        n.status === "rejected" &&
        n.isUsingOverage !== !0 &&
        n.overageScope === void 0 &&
        n.overageDisabledReason !== void 0 &&
        k.has(n.overageDisabledReason)
      )
        C_r();
    }
  } catch (n) {
    i(H(n));
  }
  let g = !1;
  try {
    g = Mee();
  } catch (n) {
    i(H(n));
  }
  return {
    type: "message",
    filed: !0,
    outcome: "granted",
    grantLine: `${o.line}.`,
    value: g ? `${o.line}.` : `${o.line} \xB7 send a message to continue`,
  };
}
function LTo() {
  if (Zt()) return !1;
  let e = _o(),
    r = I4() !== null,
    a = S("tengu_ember_latch", !1) || r,
    f = H$() && (r || ((e === "pro" || e === "max") && !gt()));
  return a && f;
}
async function WAe(e, r) {
  let a = _o(),
    f = a === "team" || a === "enterprise",
    s = rk();
  if ($i().dailyCapPaused === !0) return U;
  if (!s && f) {
    let g = $i().overageGroupUuid ?? null,
      n,
      _ = !0;
    try {
      (n = (await MI(r))?.extra_usage), (_ &&= n !== void 0);
    } catch (u) {
      (_ = !1),
        t(`extra-usage: fetchUtilization failed, falling through to ask user: ${u}`, {
          level: "error",
        });
    }
    if (n?.daily_cap_notice) return U;
    switch (n?.disabled_reason) {
      case "out_of_credits":
        return {
          type: "message",
          value: "Your organization is out of usage credits. Contact your admin to add more.",
          reason: "out_of_credits",
        };
      case "org_level_disabled_until":
      case "org_spend_cap_reached":
        if (n.disabled_reason === "org_level_disabled_until" && n.spend_limit_reached === !1) break;
        return {
          type: "message",
          value:
            "Your organization's usage credit cap is reached for this period. Contact your admin to raise it.",
          reason: "org_cap_reached",
        };
      default:
    }
    if (g === null && n?.is_enabled && n.monthly_limit === null)
      return {
        type: "message",
        value: "Your organization already has unlimited usage credits. No request needed.",
        reason: "unlimited",
      };
    try {
      let u = await R("limit_increase", r);
      if (u?.is_allowed === !1)
        return {
          type: "message",
          value: "Usage credit requests are turned off for your organization.",
          reason: "requests_off",
        };
      _ &&= u?.is_allowed === !0;
    } catch (u) {
      (_ = !1), t(`Extra usage eligibility check failed: ${u}`, { level: "error" });
    }
    try {
      let u = await h("limit_increase", ["pending"], r),
        q =
          g === null
            ? u
            : u?.filter(
                (A) =>
                  A.request_type === "limit_increase" &&
                  A.details?.scope === "group_pool" &&
                  A.details.group_uuid === g,
              );
      if (q && q.length > 0)
        return {
          type: "message",
          value:
            g === null
              ? "You've already sent a usage credit request to your admin."
              : `You've already asked your admin to ${A4e}.`,
          reason: "pending",
        };
      _ &&= u !== null;
    } catch (u) {
      (_ = !1), t(`Failed to fetch pending admin requests: ${u}`, { level: "error" });
    }
    return { type: "confirm-admin-request", extraUsage: n, checked: _, poolGroupUuid: g };
  }
  let o = NFe();
  if (!e.openInBrowser || Zt()) return { type: "browser-opened", url: o, opened: !1 };
  try {
    let g = await kd(o);
    return { type: "browser-opened", url: o, opened: g };
  } catch (g) {
    return (
      t(`Failed to open browser for ${o}: ${g}`, { level: "error" }),
      { type: "message", value: `Couldn't open your browser. Visit ${o} to manage usage credits.` }
    );
  }
}
function y(e) {
  if (e === 201) return "filed";
  if (e === 200) return "already_filed";
  if (e === 401 || e === 408 || e === 429 || e >= 500) return "failed";
  if (e >= 400) return "refused";
  return e >= 200 && e < 300 ? "filed" : "failed";
}
async function R_r(e) {
  if (
    !M8l() ||
    !_j() ||
    rk() ||
    _o() !== "team" ||
    Zt() ||
    gt() ||
    $i().overageScope === "group_pool"
  )
    return null;
  let r = await rn(WAe({ openInBrowser: !1 }, e), P, "admin request checks").catch(() => null);
  if (r?.type === "message") return { row: "sentence", text: r.value };
  return r?.type === "confirm-admin-request" && r.checked
    ? { row: "live", extraUsage: r.extraUsage }
    : { row: "unknown" };
}
var P = 3000;
export { C_r, Cmn, A4e, ZDi, C4e, LTo, WAe, R_r };
