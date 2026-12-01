// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, dee } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { KB } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { v$e } from "/$bunfs/root/chunk-xs6bnakv.js";
import {
  Wat,
  ya,
  Hm,
  cy,
  Rt,
  Dp,
  kn,
  Ov,
  Z3,
  QI,
  Ve,
  _e,
  hb,
  gye,
  Qt,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { q$ } from "/$bunfs/root/chunk-tpyp1wbj.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var w = 3600000,
  h = 86400000,
  b = "/api/claude_code/organizations/metrics_enabled";
class u extends Error {}
async function S() {
  let e = Wat(await Z3(), `${mn().BASE_API_URL}${b}`);
  if (e.error) throw new u("Auth error: no credential usable for the metrics opt-out check");
  let n = await KB(5000, ({ timeout: r, signal: o }) =>
    Qt.get(b, {
      auth: "none",
      headers: e.headers,
      timeout: r,
      signal: o,
      bypassEssentialTrafficOnly: !0,
      maxRedirects: 0,
    }),
  );
  if (!n.ok) throw new u(`metrics_enabled unavailable: ${n.reason}`);
  if (typeof n.data?.metrics_logging_enabled !== "boolean")
    throw Error("metrics_enabled response missing metrics_logging_enabled");
  return n.data;
}
async function M(e) {
  try {
    let n = await QI(S, {
      also403Revoked: !0,
      gateToSessionOAuthCredential: !0,
      oauthRefreshLatch: e,
    });
    return (
      (e.attempted = !1),
      t(`${gye} Metrics opt-out API response: enabled=${n.metrics_logging_enabled}`),
      c("api_metrics_opt_out_check"),
      { enabled: n.metrics_logging_enabled, hasError: !1 }
    );
  } catch (n) {
    return (
      t(
        `${gye} Failed to check metrics opt-out status: ${d(n)}`,
        n instanceof u ? { level: "error" } : void 0,
      ),
      m("api_metrics_opt_out_check", "request_failed"),
      { enabled: !1, hasError: !0 }
    );
  }
}
var E = new W(() => {
    let e = { attempted: !1 };
    return { memo: v$e(() => M(e), w), oauthRefreshLatch: e };
  }),
  A = new W(() => ({ identity: void 0 }));
function p() {
  let { key: e, source: n } = Hm();
  if (e === null) return null;
  if (n === "apiKeyHelper") {
    let r = cy();
    return r ? `key:helper:${Qe(r).slice(0, 16)}` : null;
  }
  return `key:${Qe(e).slice(0, 16)}`;
}
function f(e) {
  let n = Ov();
  if (n !== void 0)
    return n.organizationUuid !== void 0 ? `acct:${n.accountUuid}/${n.organizationUuid}` : null;
  if (!e?.accountUuid || !e.organizationUuid) return null;
  return s.CLAUDE_CODE_OAUTH_TOKEN || dee() || q$() !== null
    ? null
    : `acct:${e.accountUuid}/${e.organizationUuid}`;
}
function a() {
  let e = kn();
  if (e !== void 0) return f(e);
  return ya() ? null : p();
}
async function _(e) {
  let n = kn();
  if (n === void 0) return ya() ? null : p();
  if (Ov() !== void 0) return f(n);
  return f(await hb(e));
}
function P() {
  let e = kn();
  if (e !== void 0 || ya()) {
    let n = Ov();
    if (n !== void 0) return `acct:${n.accountUuid}/${n.organizationUuid ?? "?"}`;
    if (e !== void 0) return `acct:${e.accountUuid ?? "?"}/${e.organizationUuid ?? "?"}`;
    return "oauth:no-record";
  }
  return p() ?? "none";
}
function I() {
  let e = F().host,
    n = E.of(e),
    r = A.of(e),
    o = P();
  if (r.identity !== void 0 && r.identity !== o)
    n.memo.cache.clear(), (n.oauthRefreshLatch.attempted = !1);
  return ((r.identity = o), n.memo());
}
function RSl() {
  let e = F().host,
    n = E.of(e);
  n.memo.cache.clear(), (n.oauthRefreshLatch.attempted = !1), (A.of(e).identity = void 0);
}
async function y(e) {
  let n = a() === null ? null : await _(e),
    r = await I();
  if (r.hasError) return r;
  if (n === null) return r;
  if ((await _(e)) !== n)
    return (
      m("api_metrics_opt_out_check", "principal_changed_mid_flight"), { enabled: !1, hasError: !0 }
    );
  if (a() !== n) return r;
  let o = l(n);
  if (o !== void 0 && o.enabled === r.enabled && Date.now() - o.timestamp < h) return r;
  return (await Ve((C) => O(C, n, r.enabled), e), r);
}
function O(e, n, r) {
  if (a() !== n || (n.startsWith("acct:") && e.oauthAccount === void 0)) return e;
  return {
    ...e,
    metricsStatusCache: void 0,
    metricsStatusCacheByPrincipal: R({
      ...e.metricsStatusCacheByPrincipal,
      [n]: { enabled: r, timestamp: Date.now() },
    }),
  };
}
var T = 8;
function R(e) {
  let r = Object.entries(e)
    .filter(([, o]) => k(o))
    .sort(([, o], [, g]) => g.timestamp - o.timestamp)
    .slice(0, T);
  return Object.fromEntries(r);
}
function k(e) {
  return (
    typeof e?.enabled === "boolean" && Number.isFinite(e.timestamp) && e.timestamp <= Date.now()
  );
}
function l(e) {
  let n = _e().metricsStatusCacheByPrincipal?.[e];
  return n !== void 0 && k(n) ? n : void 0;
}
async function xSl(e) {
  if (Rt() && !Dp()) return { enabled: !1, hasError: !1 };
  let n = a(),
    r = n === null ? void 0 : l(n);
  if (r !== void 0) {
    if (Date.now() - r.timestamp > h) y(e).catch(i);
    return { enabled: r.enabled, hasError: !1 };
  }
  return y(e);
}
function vbr() {
  if (Rt() && !Dp()) return !1;
  let e = a(),
    n = e === null ? void 0 : l(e);
  return n?.enabled === !0 && Date.now() - n.timestamp <= h;
}
function PSl() {
  let e = a();
  return e !== null && l(e)?.enabled === !1;
}
export { RSl, xSl, vbr, PSl };
