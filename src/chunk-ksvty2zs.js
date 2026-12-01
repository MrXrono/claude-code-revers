// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, ce, x, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { oa } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Nct, MNn } from "/$bunfs/root/chunk-km97xqf9.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Mpo, Gr, vfe } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { hh } from "/$bunfs/root/chunk-nygg6d2r.js";
import { F7r, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Hv, nI, g$e } from "/$bunfs/root/chunk-we8hdwty.js";
import { KA } from "/$bunfs/root/chunk-gtkb116k.js";
import { FT } from "/$bunfs/root/chunk-m71mxr1k.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var j = 25,
  O = "public",
  U = 3,
  B = 200,
  G = 8000,
  H = 3600000,
  q = 8388608,
  Y = f(() =>
    u({
      id: o().min(1),
      name: o().min(1),
      manifest_name: o()
        .max(64)
        .optional()
        .catch(void 0),
      summary: o()
        .optional()
        .catch(void 0),
      description: o()
        .optional()
        .catch(void 0),
      release: u({ version: o() })
        .optional()
        .catch(void 0),
      publisher: u({ name: o() })
        .optional()
        .catch(void 0),
      links: u({
        documentation: o()
          .optional()
          .catch(void 0),
      })
        .optional()
        .catch(void 0),
      surfaces: I(o())
        .optional()
        .catch(void 0),
      source: u({
        type: x("directory"),
        repository: u({ url: o().min(1), path: o().optional(), reviewed_commit: o().optional() }),
      }),
      checks: u({
        review: u({
          state: o(),
          by: u({ type: o() })
            .optional()
            .catch(void 0),
        }),
      }),
    }),
  );
function ZTr(e) {
  return Y().safeParse(A(e)).data;
}
function F(e) {
  if (Nct(e) !== null) return !0;
  if (!e.startsWith("https://") || vfe(e)) return !1;
  let n;
  try {
    n = new URL(e);
  } catch {
    return !1;
  }
  return !Gr(n.hostname) && !Mpo(n.hostname, "ssh.github.com");
}
function WRs(e) {
  let { state: n, by: h } = e.checks.review;
  if (n !== "done") return !1;
  switch (h?.type) {
    case "partner":
      return F(e.source.repository.url);
    case "anthropic":
      return MNn(e.source.repository.url);
    default:
      return !1;
  }
}
var N = f(() => u({ data: I(ce()).nullish(), next_page: o().nullish() }));
function Vet() {
  return Hv("allow_plugin_directory_search") && KA() === null;
}
function G2d() {
  let e = nI("allow_plugin_directory_search");
  return (
    (e === "cache_miss" || e === "unregistered"
      ? null
      : g$e("allow_plugin_directory_search", "it", "is")) ??
    "your organization's policy could not be checked yet; try again in a moment"
  );
}
function z2d() {
  if (Vet() || KA() !== null) return null;
  return "policy-not-known";
}
async function fGi({
  query: e,
  pageToken: n,
  signal: h,
  pageSize: D = j,
  include: E,
  keepTokenWhenEmpty: C = !1,
}) {
  let L = ne(e.trim(), B),
    d = L !== "",
    y = n !== void 0,
    _ = performance.now();
  if (!Hv("allow_plugin_directory_search")) {
    let i = nI("allow_plugin_directory_search");
    return (
      w("unavailable", _, d, y, { cause: p("policy") }),
      m(
        "plugin_directory_search",
        i === "org_denied"
          ? "policy_denied"
          : i === "unregistered"
            ? "policy_mirror_unregistered"
            : i === "route_missing"
              ? "policy_route_missing"
              : "policy_cache_miss",
      ),
      {
        ok: !1,
        reason: "unavailable",
        cause: "policy",
        message:
          (i === "cache_miss" || i === "unregistered"
            ? null
            : g$e("allow_plugin_directory_search", "it", "is")) ??
          "your organization's policy could not be checked yet; try again in a moment",
        blockedBy: i === "org_denied" || i === "latched" ? "policy_limit" : void 0,
      }
    );
  }
  let M = KA();
  if (M !== null)
    return (
      w("unavailable", _, d, y, { cause: p("policy") }),
      {
        ok: !1,
        reason: "unavailable",
        cause: "policy",
        message: "it is blocked by your organization",
        blockedBy: M,
      }
    );
  let P = [],
    v = 0,
    S = 0,
    b = n;
  try {
    do {
      let s = new URLSearchParams({ limit: String(D), visibility: O });
      if (E !== void 0) s.set("include", E);
      if (d) s.set("q", L);
      if (b !== void 0) s.set("page", b);
      let r = await Qt.get(`${F7r}?${s}`, {
        auth: "none",
        publicPluginDirectoryCatalog: !0,
        proxyOptionsFor: FT,
        timeout: G,
        maxContentLength: q,
        signal: h,
        validateStatus: () => !0,
      });
      if ((S++, !r.ok)) {
        let g = r.reason === "essential-traffic-only",
          z = g ? "essential-traffic-only" : "data-residency";
        return (
          w("unavailable", _, d, y, { cause: p(z) }),
          a("plugin_directory_search", g ? "essential_traffic_only" : "data_residency"),
          { ok: !1, reason: "unavailable", cause: z }
        );
      }
      if (r.status === 404)
        return (
          w("not_served", _, d, y, { http_status: 404 }),
          a("plugin_directory_search", "not_served"),
          { ok: !1, reason: "not-served" }
        );
      if (r.status >= 400) {
        w("failed", _, d, y, { error_kind: p("http"), http_status: r.status }),
          m("plugin_directory_search", `http_${r.status}`);
        let g;
        if (r.status === 400 && y)
          g = "it could not continue this results page; search again to start from the first page";
        else if (r.status === 429 || r.status >= 500)
          g = "it is temporarily unavailable; try again shortly";
        else g = `the request failed (HTTP ${r.status})`;
        let z =
          r.status === 429 || r.status === 503 ? hh(r.response.headers["retry-after"]) : void 0;
        return {
          ok: !1,
          reason: "failed",
          message: g,
          ...(z !== void 0 && { retryAfterMs: Math.min(z, H) }),
        };
      }
      let T = N().safeParse(r.data);
      if (!T.success)
        return (
          w("failed", _, d, y, { error_kind: p("invalid_schema") }),
          m("plugin_directory_search", "invalid_schema"),
          { ok: !1, reason: "failed", message: "it returned a response Claude Code could not read" }
        );
      for (let g of T.data.data ?? []) {
        let z = ZTr(g);
        if (z) P.push(z);
        else v++;
      }
      b = T.data.next_page || void 0;
    } while (P.length < D && b !== void 0 && S < U);
    let i = P.length === 0 && b !== void 0,
      R = i && !C;
    if (R) b = void 0;
    return (
      w("success", _, d, y, {
        result_count: P.length,
        skipped_count: v,
        request_count: S,
        has_more: b !== void 0,
        chase_exhausted: i,
      }),
      c("plugin_directory_search"),
      { ok: !0, page: { listings: P, nextPageToken: b, skippedRows: v, truncated: R || void 0 } }
    );
  } catch (i) {
    if (h?.aborted) return { ok: !1, reason: "aborted" };
    let { kind: R, status: s, message: r } = oa(i);
    return (
      t(`plugin directory search failed (${R}${s ? ` ${s}` : ""}): ${r}`),
      w("failed", _, d, y, { error_kind: p(R), ...(s !== void 0 && { http_status: s }) }),
      m("plugin_directory_search", R),
      {
        ok: !1,
        reason: "failed",
        message:
          s === void 0 && R !== "other"
            ? "it could not be reached; check your network connection"
            : "the request failed",
      }
    );
  }
}
function A(e) {
  if (Array.isArray(e)) return e.map(A);
  if (k(e)) {
    let n = {};
    for (let [h, D] of Object.entries(e)) if (D !== null) n[h] = A(D);
    return n;
  }
  return e;
}
function w(e, n, h, D, E = {}) {
  l("tengu_plugin_directory_search", {
    outcome: p(e),
    has_query: h,
    is_continuation: D,
    duration_ms: Math.round(performance.now() - n),
    ...E,
  });
}
export { ZTr, WRs, Vet, G2d, z2d, fGi };
