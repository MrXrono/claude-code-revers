// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { $S } from "/$bunfs/root/chunk-km97xqf9.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Sd } from "/$bunfs/root/chunk-3az1ma9k.js";
import { Un } from "/$bunfs/root/chunk-b6qnje9k.js";
import { iO } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { fo, rp, bc, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { iEl, aEl, rIt, Fet, lEl, dEl } from "/$bunfs/root/chunk-qe8mtpkz.js";
import { zmt, GFi } from "/$bunfs/root/chunk-qsq1rme6.js";
import { mEl, gEl, yEl } from "/$bunfs/root/chunk-9gf9mra9.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
var f = ["agent_design_projects"];
function ACo(e) {
  return typeof e === "string" && f.includes(e);
}
function TOt(e) {
  switch (e) {
    case "agent_design_projects":
      return "Connect to Claude Design? Claude can read and edit your Design projects from this tool. Change anytime at claude.ai/design/settings or with /design revoke.";
  }
}
function OSl(e) {
  (e.consentCache = null), (e.consentFetch = null), e.consentCacheGeneration++;
}
async function u(e) {
  await bc({ credentials: e });
  let n;
  if (ae() && e !== void 0) n = await rp(e);
  else n = fo();
  let o = n?.refreshToken && n.scopes?.includes("user:design:read") ? n.accessToken : null;
  if (!o) {
    let r = await GFi(e);
    o = r.ok ? r.accessToken : (n?.accessToken ?? null);
  }
  return {
    auth: "none",
    proxyOptionsFor: iO,
    ...(o && { headers: { Authorization: `Bearer ${o}` } }),
  };
}
async function y(e) {
  try {
    let n = await Qt.get("/v1/design/consent", { ...(await u(e)), validateStatus: (r) => r < 500 });
    if (!n.ok || n.status !== 200) return {};
    let o = {};
    for (let r of f) {
      let s = n.data?.[r];
      if (typeof s === "boolean") o[r] = s;
    }
    return o;
  } catch (n) {
    return (
      t(`Design consent pre-flight GET failed (${d(n)}); falling back to 403-seeded cache.`), {}
    );
  }
}
function k1e(e, n, o) {
  if (n === "agent_design_projects" && o === !1) aEl(e), lEl(e), iEl(e);
  e.consentCache = { ...(e.consentCache ?? {}), [n]: o };
}
async function ISl(e) {
  return !!(await zmt(e))?.accessToken;
}
async function h(e) {
  if (!Un()) return { ok: !1, reason: "wrong_provider" };
  if ($S()) return { ok: !1, reason: "wrong_provider" };
  if (gt()) return { ok: !1, reason: "essential_traffic_only" };
  await bc({ credentials: e });
  let n;
  if (ae() && e !== void 0) n = await rp(e);
  else n = fo();
  if (n?.accessToken && n.refreshToken && n.scopes?.includes("user:design:read"))
    return { ok: !0, accessToken: n.accessToken, bearer: "design_scoped_login" };
  let o = await GFi(e);
  if (o.ok) return { ok: !0, accessToken: o.accessToken, bearer: "design_credential" };
  if (n?.accessToken)
    return {
      ok: !0,
      accessToken: n.accessToken,
      bearer: n.scopes?.includes("user:design:read") ? "design_scoped_login" : "login",
    };
  return { ok: !1, reason: o.reason, detail: o.detail };
}
async function gKn(e) {
  return h(e);
}
async function CCo(e, n) {
  if (!Un() || gt()) return null;
  if (e.consentCache === null) {
    let o = (e.consentFetch ??= y(n)),
      r = e.consentCacheGeneration,
      s = await o;
    if (e.consentCache === null && e.consentCacheGeneration === r) {
      e.consentCache = {};
      for (let i of f) {
        let l = s[i];
        if (typeof l === "boolean") k1e(e, i, l);
      }
    }
    if (e.consentFetch === o) e.consentFetch = null;
  }
  return e.consentCache?.agent_design_projects === !1 ? "agent_design_projects" : null;
}
async function WFi(e) {
  if (!Un() || gt()) return !1;
  let n;
  if (ae() && e !== void 0) n = (await rp(e))?.accessToken;
  else n = fo()?.accessToken;
  if (n) return !1;
  return !(await zmt(e))?.accessToken;
}
async function AOt(e, n, o) {
  try {
    let r = await Qt.post(
      "/v1/design/consent",
      { consent: n },
      { ...(await u(o)), validateStatus: (s) => s < 300 },
    );
    if (!r.ok)
      throw new A(
        `Couldn't record Design consent (${r.reason === "no-auth" ? r.detail : r.reason}).`,
        "design consent POST blocked by policy gate",
      );
  } catch (r) {
    throw (m("design_consent", "post_failed"), r);
  }
  k1e(e, n, !0), c("design_consent");
}
async function MSl(e, n, o) {
  try {
    let r = await Qt.delete(
      "/v1/design/consent",
      { consent: n },
      { ...(await u(o)), validateStatus: (s) => s < 300 },
    );
    if (!r.ok)
      throw new A(
        `Couldn't revoke Design consent (${r.reason === "no-auth" ? r.detail : r.reason}).`,
        "design consent DELETE blocked by policy gate",
      );
  } catch (r) {
    if (Sd(r) && r.response?.status === 404) k1e(e, n, !1);
    throw (m("design_consent", "delete_failed"), r);
  }
  k1e(e, n, !1), c("design_consent");
}
async function _(e) {
  try {
    let n = await Qt.get("/v1/design/grants", { ...(await u(e)), validateStatus: (s) => s < 500 });
    if (!n.ok || n.status !== 200) {
      let s = n.ok ? n.status : 0;
      return (
        a("design_project_grant", s === 404 ? "probe_404_old_server" : "probe_http_error", {
          status: s,
        }),
        null
      );
    }
    let o = n.data?.grants;
    if (!Array.isArray(o)) return (a("design_project_grant", "probe_shape"), null);
    let r = new Set();
    for (let s of o) {
      let i = s?.project_id;
      if (typeof i === "string" && i.length > 0) r.add(i);
    }
    return r;
  } catch (n) {
    return (
      t(`Design project-grant probe failed (${d(n)}); falling back to the per-batch plan flow.`),
      a("design_project_grant", "probe_network"),
      null
    );
  }
}
async function xbr(e, n, o) {
  let r = (e.grantsFetch ??= _(o));
  try {
    let s = await r;
    if (s === null) return "unavailable";
    return s.has(n) ? "granted" : "notGranted";
  } finally {
    if (e.grantsFetch === r) e.grantsFetch = null;
  }
}
async function DSl(e, n, o) {
  let r;
  try {
    let s = await Qt.post(
      "/v1/design/grants",
      { project_id: n },
      { ...(await u(o)), validateStatus: (i) => i < 300 || i === 404 },
    );
    if (!s.ok)
      throw new A(
        `Couldn't record the Design project write grant (${s.reason === "no-auth" ? s.detail : s.reason}).`,
        "design project grant POST blocked by policy gate",
      );
    r = s.status;
  } catch (s) {
    throw (m("design_project_grant", "post_failed"), s);
  }
  if (r === 404)
    throw (
      dEl(e, n),
      m("design_project_grant", "mint_refused_404"),
      new A(
        "This project cannot hold a durable write grant for this account (it may be shared from another organization, or not viewable) \u2014 use finalize_plan with writes/deletes and pass the returned plan_token for writes to this project.",
        "design project grant mint refused for this project",
      )
    );
  rIt(e, n), c("design_project_grant");
}
function LSl(e, n, o) {
  let r = null;
  async function s() {
    let i;
    try {
      let l = await Qt.get("/v1/design/grants", {
        ...(await u(o)),
        validateStatus: (g) => g < 500,
      });
      if (!l.ok || l.status !== 200) return null;
      i = l.data?.grants;
    } catch (l) {
      return (t(`Server-approval watcher poll failed (${d(l)}); will poll again.`), null);
    }
    if (!Array.isArray(i)) return null;
    for (let l of i) {
      let g = l;
      if (g?.project_id !== n) continue;
      let p = typeof g.created_at === "string" ? Date.parse(g.created_at) : NaN;
      if (Number.isNaN(p)) return null;
      return { present: !0, createdAtMs: p };
    }
    return { present: !1 };
  }
  return {
    async poll() {
      let i = await s();
      if (i === null) return !1;
      if (r === null) return ((r = { createdAtMs: i.present ? i.createdAtMs : null }), !1);
      if (!i.present) return !1;
      if (!(r.createdAtMs === null || i.createdAtMs > r.createdAtMs)) return !1;
      if (Fet(e, n)) return !1;
      return (rIt(e, n), !0);
    },
  };
}
mEl(h);
gEl(async (e) => !!(await zmt(e)));
yEl({
  wouldNeedDesignConsent: CCo,
  consentPromptFor: TOt,
  postDesignConsent: AOt,
  seedDesignConsentBit: k1e,
  isConsentBit: ACo,
});
export { ACo, TOt, OSl, k1e, ISl, gKn, CCo, WFi, AOt, MSl, xbr, DSl, LSl };
