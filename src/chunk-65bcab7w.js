// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pk, r8, IJe, cqe, uqe, YW } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, zS } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Rt, Dp, kn, _o } from "/$bunfs/root/chunk-jcvt2azr.js";
import { N7e } from "/$bunfs/root/chunk-1fvrae1a.js";
import {
  FFl,
  L5e,
  jnt,
  w7i,
  kHo,
  UFl,
  S8n,
  MI,
  BFl,
  YFl,
  mUs,
  XFl,
  bJ,
  EHo,
} from "/$bunfs/root/chunk-nabj303b.js";
import { uet } from "/$bunfs/root/chunk-bqee7q45.js";
import { Qqt, Zqt, sCo, t4t } from "/$bunfs/root/chunk-0f04m3hr.js";
function rCo(e) {
  let r = bJ();
  if (!r.five_hour && !r.seven_day) {
    let o = mUs(e);
    return o
      ? { utilization: o.utilization, source: "persisted", fetchedAtMs: o.fetchedAtMs }
      : null;
  }
  let s = (o) =>
      o
        ? { utilization: N7e(o.utilization), resets_at: new Date(o.resets_at * 1000).toISOString() }
        : void 0,
    n = z(EHo().seven_day_overage_included, e);
  return {
    utilization: {
      five_hour: s(r.five_hour),
      seven_day: s(r.seven_day),
      ...(n && { limits: [n] }),
    },
    source: "headers",
  };
}
function z(e, r) {
  if (!e) return;
  let s = jnt();
  if (!s[0]) return;
  let n = S8n(mUs(r)?.utilization.limits, s),
    o = n.length === 1 && n[0] !== void 0 ? n[0].displayName : s[0];
  return {
    kind: "weekly_scoped",
    group: "weekly",
    percent: N7e(e.utilization),
    resets_at: new Date(e.resets_at * 1000).toISOString(),
    scope: { model: { display_name: o } },
  };
}
function _(e, r, s) {
  return {
    status: "seeded",
    utilization: e.utilization,
    rateLimitedVia: r,
    seedSource: e.source,
    seedFetchedAtMs: e.fetchedAtMs,
    heldUntilMs: s,
  };
}
var g = 200;
function h(e) {
  if (e.length <= g) return e;
  return `${e.slice(0, g).replace(/[\uD800-\uDBFF]$/, "")}\u2026`;
}
async function tKn(e, r) {
  let s = await R(e, r);
  if (s.status !== "ok" && s.status !== "seeded" && s.status !== "no_profile_scope") return s;
  if (s.status === "no_profile_scope" || (s.status === "seeded" && s.seedSource === "headers")) {
    let n = EHo().seven_day_overage_included;
    if (n) {
      await w7i();
      let o = z(n, e),
        { limits: c, ...a } = s.utilization;
      return { ...s, utilization: o ? { ...a, limits: [o] } : a };
    }
  }
  if (kHo(s.utilization.limits)) await w7i();
  return s;
}
async function R(e, r) {
  let s = kn()?.accountUuid;
  if (Rt() && Dp()) {
    let n = XFl(e);
    if (n)
      return (
        t(
          `Usage read answered from a snapshot ${Math.round(n.ageMs / 1000)}s old; endpoint not asked`,
        ),
        { status: "ok", utilization: n.utilization }
      );
  }
  try {
    let n = await MI(r);
    if (!n) return { status: "empty_response" };
    let o = Rt() && Dp(),
      c = FFl(n),
      a = L5e(n);
    if (!c || (o && !a)) {
      t("Usage fetch returned a fieldless or non-object body (in-band error)", { level: "error" });
      let u = c && "error" in n ? n.error : void 0,
        p =
          typeof u === "object" && u !== null && "type" in u && u.type === "rate_limit_error"
            ? "envelope"
            : null,
        m = rCo(e);
      if (m) return _(m, p);
      return { status: "unavailable", rateLimitedVia: p, responseBody: h(y(n)) };
    }
    if (!a) {
      let u = rCo(e);
      return {
        status: "no_profile_scope",
        utilization: u?.source === "headers" ? u.utilization : n,
      };
    }
    return (YFl(n, s, e), { status: "ok", utilization: n });
  } catch (n) {
    if (zS(n)) t(`Failed to load usage data: ${d(n)}`, { level: "error" });
    else i(n);
    let o = n,
      c = o.response?.status === 429 ? "http_429" : null,
      a =
        c === null
          ? void 0
          : await BFl(r).catch((p) => {
              i(p);
              return;
            }),
      u = rCo(e);
    if (u) return _(u, c, a);
    return {
      status: "unavailable",
      rateLimitedVia: c,
      heldUntilMs: a,
      responseBody: o.response?.data ? h(y(o.response.data)) : void 0,
    };
  }
}
function v(e, r, s) {
  let n = t4t(e, r, s);
  return {
    recommendations: n.map(({ key: o, pct: c, title: a, detail: u }) => ({
      key: o,
      pct: c,
      title: a,
      detail: u,
    })),
    fix: s && sCo(n),
    request_count: e.requestCount,
    session_count: e.sessionCount,
    behaviors: e.behaviors
      .filter((o) => e.totalCost > 0 && (o.cost / e.totalCost) * 100 >= Zqt)
      .map((o) => ({ key: o.key, pct: Math.round((o.cost / e.totalCost) * 100), count: o.count })),
    agents: e.agents,
    skills: e.skills,
    plugins: e.plugins,
    mcp_servers: e.mcpServers,
  };
}
async function Xwr({ includeBehaviors: e = !0, storageV5: r, credentials: s, live: n }) {
  let o = Rt(),
    c = o && Dp(),
    [a, u] = await Promise.all([
      c ? tKn(r, s) : Promise.resolve(null),
      e && o && uet().allowed
        ? Qqt(r).then(
            (l) => ({ day: v(l.day, l.evidence.day, n), week: v(l.week, l.evidence.week, n) }),
            (l) => (i(l), null),
          )
        : Promise.resolve(null),
    ]),
    p = a?.status === "ok" || a?.status === "seeded" ? a.utilization : null,
    m;
  if (p !== null)
    try {
      m = S8n(p.limits, jnt()).map((l) => ({
        display_name: l.displayName,
        utilization: l.limit.utilization ?? null,
        resets_at:
          typeof l.limit.resets_at === "number"
            ? new Date(l.limit.resets_at * 1000).toISOString()
            : (l.limit.resets_at ?? null),
      }));
    } catch (l) {
      t(`model_scoped projection failed: ${d(l)}`, { level: "error" });
    }
  let f = p;
  if (p !== null && a?.status === "seeded") {
    let { limits: l, ...U } = p;
    f = U;
  }
  let S =
    m !== void 0 &&
    a?.status === "ok" &&
    (a.utilization.five_hour != null || a.utilization.seven_day != null) &&
    Array.isArray(a.utilization.limits) &&
    !UFl(a.utilization.limits);
  return {
    session: {
      total_cost_usd: Pk(),
      total_api_duration_ms: r8(),
      total_duration_ms: IJe(),
      total_lines_added: cqe(),
      total_lines_removed: uqe(),
      model_usage: YW(),
    },
    subscription_type: _o(),
    rate_limits_available: c,
    rate_limits:
      p === null
        ? null
        : m !== void 0 && m.length > 0
          ? { ...f, model_scoped: m }
          : S
            ? { ...f, model_scoped: [] }
            : f,
    behaviors: u,
  };
}
export { rCo, tKn, Xwr };
