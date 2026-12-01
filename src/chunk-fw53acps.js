// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { rn, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { UKe, yco, Jn, ve, Ls } from "/$bunfs/root/chunk-b6qnje9k.js";
import {
  TUt,
  iOe,
  Cv,
  svt,
  Yfd,
  iRa,
  rQs,
  nz,
  cio,
  F8r,
  Kat,
  $8r,
  Xtn,
  ipd,
  uQs,
  pio,
  R5o,
  apd,
  lpd,
  dpd,
  p2e,
  XI,
  Vat,
  hio,
  Jtn,
  mQs,
  D4,
  zf,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import {
  hMt,
  Tje,
  RCe,
  $6e,
  eMs,
  Aje,
  Ftt,
  JVi,
  _Sn,
  rMs,
  QVi,
  aIl,
  ZVi,
  sMs,
  eqi,
  lIl,
  dIl,
  tqi,
  SSn,
  bgt,
  cIl,
  zIo,
  hxr,
  gxr,
  nqi,
  yxr,
  kgt,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Kd, Up, y_e, Qw } from "/$bunfs/root/chunk-km97xqf9.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { teo, neo, hZl, FJt, H4s, N4s, UGo, BGo } from "/$bunfs/root/chunk-9p3r48qb.js";
import { Xp } from "/$bunfs/root/chunk-kfr5ym5a.js";
import { yur, $hs, wfn, tTi, sbo, _ur, Sur, ibo } from "/$bunfs/root/chunk-gme7j7qk.js";
import { hAl } from "/$bunfs/root/chunk-kdps2zc2.js";
import { Lbe, PXt, yK, CN } from "/$bunfs/root/chunk-zfrrc5rt.js";
async function E(e) {
  if (e.trust.kind === "untrusted") return;
  let o = await rMs(e.cacheKey);
  if (o === void 0) return;
  let n = await oe(o, e);
  if (!n.ok) {
    if (n.reason === "unknown_key" && e.kind !== "hosted" && neo()) {
      t(
        "[publishedCatalog] cached document names a key this session does not hold while server-managed settings are unconfirmed; not using it this session, keeping the file",
      ),
        aIl(e.cacheKey);
      return;
    }
    t(`[publishedCatalog] cached document not re-established (${n.reason}); discarding`),
      await QVi(e.cacheKey);
    return;
  }
  let r = n.entry;
  return (await sMs(e.cacheKey, r, { verified: !0 }), r);
}
async function oe(e, o) {
  let n = o.trust;
  if (n.kind === "untrusted") return { ok: !1, reason: "untrusted_source" };
  let r = ae(e.documentBytes);
  if (r === void 0) return { ok: !1, reason: "undecodable_bytes" };
  let d = await BGo({ documentBytes: r, sidecar: e.sidecar, roots: n.roots });
  if (!d.ok) return { ok: !1, reason: d.reason };
  let s = re(r);
  if (s === void 0) return { ok: !1, reason: "unparseable_document" };
  let l = await I(s, o, void 0, d.rootId);
  if (l !== void 0) return { ok: !1, reason: l };
  return (
    await UGo(o.cacheKey, s),
    { ok: !0, entry: { ...e, document: s, rootId: d.rootId, source: o.kind } }
  );
}
function ae(e) {
  let o = Buffer.from(e, "base64");
  if (o.toString("base64") !== e) return;
  return o.length > 0 && o.length <= Kat ? new Uint8Array(o) : void 0;
}
function re(e) {
  let o = tt(Buffer.from(e).toString("utf8"), !1);
  if (uQs(o) !== F8r) return;
  let n = Xtn().safeParse(o);
  return n.success ? n.data : void 0;
}
function ne(e, o, n) {
  let r = e.kind === "hosted" || teo(n) === "compiled_roots";
  return Math.max(o?.document.version ?? 0, r ? apd() : 0);
}
async function I(e, o, n, r) {
  if (e.version < ne(o, n, r)) return "replayed_version";
  if (e.version < (await N4s(o.cacheKey))) return "catalog_version_rollback";
  return;
}
function Dhs({ allowNetwork: e }) {
  let o = Sur();
  if (!sbo())
    return Promise.resolve({
      mode: o,
      source: void 0,
      fetchStatus: "off",
      expired: !1,
      entry: void 0,
    });
  let n = FJt();
  if (!n.ok)
    return Promise.resolve({
      mode: o,
      source: void 0,
      fetchStatus: "invalid_url",
      expired: !1,
      entry: void 0,
    });
  let { source: r } = n,
    d = Jn().publishedCatalogRefreshes,
    s = d.get(r.cacheKey);
  if (s) return s;
  let l = ie({ mode: o, source: r, allowNetwork: e }).finally(() => {
    d.delete(r.cacheKey);
  });
  return (d.set(r.cacheKey, l), l);
}
async function ie({ mode: e, source: o, allowNetwork: n }) {
  let r,
    d = () => ({ mode: e, source: o, ...(r !== void 0 && { fetchMs: r }) }),
    s,
    l = (h) => h !== void 0 && tqi(h.document);
  try {
    if (o.trust.kind === "untrusted")
      return (
        t(`[publishedCatalog] ${o.kind} source skipped: ${o.trust.reason}`),
        { ...d(), fetchStatus: "skipped", fetchReason: o.trust.reason, expired: !1, entry: void 0 }
      );
    if (((s = await E(o)), s && !SSn(s)))
      return { ...d(), fetchStatus: "cache_fresh", expired: !1, entry: s };
    if (s && l(s)) t("[publishedCatalog] cached document is past its expires_at; refreshing");
    if (!n && o.kind !== "file")
      return { ...d(), fetchStatus: "cache_only", expired: l(s), entry: s };
    let h = performance.now(),
      u = await H4s(o, { etag: s?.etag });
    if (o.kind !== "file") r = Math.round(performance.now() - h);
    switch (u.status) {
      case "not_modified": {
        let f = s ? dIl(s) : void 0;
        if (f) await ZVi(o.cacheKey, f);
        return {
          ...d(),
          fetchStatus: "not_modified",
          httpStatus: u.httpStatus,
          expired: l(f),
          entry: f,
        };
      }
      case "error":
        return {
          ...d(),
          fetchStatus: "error",
          fetchReason: u.reason,
          httpStatus: u.httpStatus,
          expired: l(s),
          entry: s,
        };
      case "ok": {
        let f = await se({ source: o, cached: s, result: u });
        if (!f.ok)
          return (
            t(
              `[publishedCatalog] document rejected: ${f.reason}; keeping ${s ? "last good document" : "nothing"}`,
            ),
            {
              ...d(),
              fetchStatus: "rejected",
              fetchReason: f.reason,
              httpStatus: u.httpStatus,
              expired: l(s),
              entry: s,
            }
          );
        let _ = lIl({
          document: f.document,
          documentBytes: u.documentBytes,
          sidecar: u.sidecar,
          etag: u.etag,
          source: o.kind,
          rootId: f.rootId,
        });
        await ZVi(o.cacheKey, _);
        let P = l(_);
        return (
          t(
            `[publishedCatalog] accepted ${o.kind} document v${f.document.version} (verified by ${f.rootId})${P ? ", past its expires_at" : ""}`,
          ),
          { ...d(), fetchStatus: "ok", httpStatus: u.httpStatus, expired: P, entry: _ }
        );
      }
    }
  } catch (h) {
    return (
      i(h), { ...d(), fetchStatus: "error", fetchReason: "exception", expired: l(s), entry: s }
    );
  }
}
async function se({ source: e, cached: o, result: n }) {
  let r = e.trust;
  if (r.kind === "untrusted") return { ok: !1, reason: "unsigned" };
  if (!n.hasSidecar) return { ok: !1, reason: "unsigned" };
  let d = await BGo({ documentBytes: n.documentBytes, sidecar: n.sidecar, roots: r.roots });
  if (!d.ok) return { ok: !1, reason: d.reason };
  let s = tt(Buffer.from(n.documentBytes).toString("utf8"), !1),
    l = uQs(s);
  if (l === void 0) return { ok: !1, reason: "parse_failed" };
  if (l !== F8r) return { ok: !1, reason: "unsupported_schema" };
  let h = Xtn().safeParse(s);
  if (!h.success) return { ok: !1, reason: "parse_failed" };
  let u = h.data,
    f = await I(u, e, o, d.rootId);
  if (f !== void 0) return (await eqi(u), { ok: !1, reason: f });
  return (await UGo(e.cacheKey, u), { ok: !0, document: u, rootId: d.rootId });
}
var de = 1750,
  le = 1500,
  ce = 4500;
function fe(e) {
  if (CN() === "ccr") return ce;
  return e ? le : de;
}
var he = 2000;
async function N({ headless: e }) {
  if (Jn().servedCatalogActive !== void 0) return;
  try {
    if (Lbe() !== "primary" || ge()) {
      pe(e);
      return;
    }
    let o = yK();
    if (o === null) {
      O("no_scope", "no cache scope");
      return;
    }
    let n = CN(),
      r = await eMs(o, n),
      d = "cache",
      s,
      l = {},
      h,
      u = !1,
      f;
    if (r === void 0) {
      let m = e ? $6e(o, n) : null;
      if (m !== null && !(await bgt(m))) u = !0;
      else {
        let g = kgt({ allowNetwork: !0 });
        if (m !== null) g = g.then(async (R) => (await hxr(m, R), R));
        let v = await j(g, { wait: "first_fetch", headless: e, budgetMs: fe(e), scope: o });
        (h = v.timing),
          (f = v.outcome),
          (r = v.outcome?.entry),
          (s = v.outcome === void 0 ? "timeout" : v.outcome.fetchStatus),
          (l = V(v.outcome)),
          (d = `fetch:${s}`);
      }
    } else if (!e && Aje(r)) {
      let m = await j(kgt({ allowNetwork: !0 }), {
        wait: "stale_refresh",
        headless: e,
        budgetMs: he,
        scope: o,
      });
      if (
        ((h = m.timing),
        (f = m.outcome),
        (s = m.outcome === void 0 ? "timeout" : m.outcome.fetchStatus),
        m.outcome?.fetchReason === "lane_unavailable")
      )
        r = void 0;
      else
        (r = m.outcome?.entry ?? r),
          (d = `stale cache: waited ${h.wait_ms}ms for refresh \u2192 ${Aje(r) ? "kept stale" : "refreshed"} (fetch:${s})`);
    }
    if (Jn().servedCatalogActive !== void 0 || !RCe(yK(), o)) return;
    let _ = r?.catalog ?? null,
      P = r?.resolution ?? f?.resolution,
      b = G(o, P);
    if (_ === null) {
      if (r !== void 0)
        O("surface_not_served", "server serves this surface no rows", { ...b, ...h }, o);
      else if (u)
        O(
          "headless_held_off",
          "nothing cached, and a recent headless request failed, so this run does not ask again",
          b,
          o,
        );
      else if (f !== void 0 && Ce(f)) we(f, { headless: e, timing: h, lane: b, scope: o });
      else
        O(
          `${e ? "headless_" : ""}fetch_${s ?? "none"}`,
          `nothing cached, ${d} produced no rows`,
          { ...b, ...l, ...h },
          o,
        );
      return;
    }
    if (Vat(_).length === 0) {
      O(
        svt(_).length === 0 ? "no_selectable_rows" : "no_offered_rows",
        `served rows hold no model this build offers (${Cv(_).length} rows via ${d})`,
        { ...b, ...h },
        o,
      );
      return;
    }
    let M = r !== void 0 && Aje(r);
    Yfd(_, r?.fetchedAt, M, {
      route: hMt(o),
      credential: Tje(o),
      organizationUuid: r?.organizationUuid,
      resolution: r?.resolution,
      scope: o,
    }),
      c("model_catalog_primary", { decision: p("served"), ...b, ...h }),
      t(
        `[servedCatalog] primary: using served rows (${Cv(_).length} rows via ${d} over the ${hMt(o)} route${Se(Tje(o))}, fetched ${Math.max(0, Math.round((Date.now() - (r?.fetchedAt ?? Date.now())) / 1000))}s ago${M ? ", stale" : ""}); the served list replaces the compiled picker for this session`,
      );
  } catch (o) {
    if ((i(o), Jn().servedCatalogActive === void 0 && Lbe() === "primary"))
      O("exception", "exception");
  }
}
async function Hnl() {}
function ge() {
  return !1;
}
function pe(e) {}
function V(e) {
  let o = me(e?.fetchReason),
    n = e?.httpStatus;
  return { ...(o !== void 0 && { fetch_reason: o }), ...(n !== void 0 && { http_status: n }) };
}
function G(e, o) {
  let n = hMt(e);
  return {
    route: p(n),
    credential: p(Tje(e)),
    auth_kind: p(PXt()),
    ...(n === "orgless" && { resolution: p(o ?? "unknown") }),
  };
}
function Se(e) {
  switch (e) {
    case "oauth":
      return "";
    case "api_key":
      return " with the API key";
    case "profile":
      return " with the Console profile";
    case "federation":
      return " with the federation credential";
  }
}
function q(e) {
  return { route: hMt(e), credential: Tje(e) };
}
async function j(e, o) {
  let { budgetMs: n } = o,
    r = performance.now(),
    d = await rn(e, n, `served catalog ${o.wait}`).catch(() => {
      return;
    });
  if (d === void 0) e.then((l) => be(l, o)).catch((l) => i(l));
  let s = d?.fetchMs;
  return (
    J(d === void 0 ? "warn" : "info", "model_catalog_refresh_wait", {
      budget_ms: n,
      waited_ms: Math.round(performance.now() - r),
      timed_out: d === void 0,
      first_fetch: o.wait === "first_fetch",
    }),
    {
      outcome: d,
      timing: {
        wait_ms: Math.round(performance.now() - r),
        wait_budget_ms: n,
        wait_timed_out: d === void 0,
        ...(s !== void 0 && { fetch_ms: s }),
        startup_ms: Math.round(r),
      },
    }
  );
}
function be(e, { wait: o, headless: n, budgetMs: r, scope: d }) {
  let s = e.fetchStatus === "error" || e.fetchStatus === "skipped",
    l = {
      wait: p(o),
      headless: n,
      wait_budget_ms: r,
      ...G(d, e.resolution),
      ...(e.fetchMs !== void 0 && { fetch_ms: e.fetchMs }),
      fetch_status: p(e.fetchStatus),
      ...V(e),
      cache_written:
        !s &&
        e.fetchStatus !== "cache_fresh" &&
        e.fetchStatus !== "cache_only" &&
        e.entry !== void 0,
    };
  if (s) a("model_catalog_late_fetch", `fetch_${e.fetchStatus}`, l);
  else c("model_catalog_late_fetch", l);
  t(
    `[servedCatalog] ${o} settled after its ${r}ms wait: fetch:${e.fetchStatus}, request took ${e.fetchMs ?? "?"}ms`,
  );
}
function Ce(e) {
  return Ftt(e.fetchReason);
}
var _e = {
  not_permitted: "credential_scope",
  ip_restricted: "ip_restricted",
  lane_unavailable: "lane_unavailable",
};
function we(e, { headless: o, timing: n, lane: r, scope: d }) {
  let s = _e[e.fetchReason];
  iRa(s, q(d)),
    c("model_catalog_primary", {
      decision: p("off"),
      off_reason: p(s),
      ...Y(s),
      headless: o,
      ...r,
      ...(e.httpStatus !== void 0 && { http_status: e.httpStatus }),
      ...(e.errorCode !== void 0 && { refusal_code: p(e.errorCode) }),
      ...n,
    });
  let l = `${e.httpStatus ?? "?"}${e.errorCode !== void 0 ? ` ${e.errorCode}` : ""}`;
  t(
    `[servedCatalog] primary: served rows unavailable (${JVi(e.fetchReason)}: ${l}); using compiled behavior`,
  );
}
function O(e, o, n, r, d) {
  iRa(e, { ...(r !== void 0 && q(r)), ...(d !== void 0 && { organizationUuid: d }) }),
    a("model_catalog_primary", e, { ...Y(e), ...n }),
    t(`[servedCatalog] primary: served rows unavailable (${o}); using compiled behavior`);
}
function Y(e) {
  return {};
}
var B = 2000,
  ye = 1500;
async function Q({ headless: e }) {
  let o = {};
  try {
    let n = nz();
    if (n !== void 0 && !$hs(n)) return;
    let r = !e || _ur(),
      d = r && Ls(),
      s = cio() && neo(),
      l = !(d || s) ? 0 : e ? ye : B,
      h = Date.now() + l,
      u = Oe(s) && (s || Sur() === "primary") && (await Fe(h)),
      f = yur();
    if (f !== null) {
      if (u && (f === "essential_traffic" || tTi(f)))
        a("model_catalog_published", f, C(e, o, u)),
          t(
            `[publishedCatalog] primary: off (${f}) and the server-managed catalog source is not yet confirmed by the server; published path off this session`,
          );
      return;
    }
    let _ = ibo(),
      P = FJt();
    if (!P.ok) {
      if (_ === "primary") w(P.reason, "configured catalog URL is unusable", C(e, o, u));
      return;
    }
    let { source: b } = P;
    if (b.trust.kind === "untrusted") {
      if (_ === "primary")
        w(b.trust.reason, `custom source is untrusted (${b.trust.reason})`, C(e, o, u));
      return;
    }
    if (_ !== "primary") {
      await rMs(b.cacheKey);
      return;
    }
    let M = CN(),
      m = wfn(),
      g = await E(b),
      v = g === void 0 ? "nothing cached, no request" : "cache",
      R,
      L = !1,
      T = d || b.kind === "file",
      D = (e || !d) && b.kind === "file",
      ee = () => (D ? B : Math.max(0, h - Date.now())),
      te = D ? B : l,
      F = d && b.kind !== "file" ? _Sn(b.cacheKey) : null,
      x = g === void 0 ? T : SSn(g) && (e ? D : T),
      W = async (S) => {
        let k = z(F, r),
          H = await Pe(k.refresh, { waitMs: ee(), budgetMs: te, label: S });
        if (H.outcome === void 0) await k.countSpentWait();
        return H;
      };
    if (x && F !== null && (e ? !(await bgt(F)) : await cIl(F))) {
      if (((L = !0), (o = { held_off: !0 }), !e)) z(F, r).refresh.catch((S) => i(S));
      v = `${g === void 0 ? "nothing cached" : "stale cache"}, ${e ? "no request: a recent headless request failed and its hold-off has not passed" : "not waiting: the last request timed out or failed recently, so this one runs in the background"}`;
    } else if (x && g === void 0) {
      let S = await W("published catalog first fetch");
      (g = S.outcome?.entry),
        (R = S.fetchStatus),
        (o = S.fields),
        (v = `fetch:${R} after ${S.waitMs}ms`);
    } else if (x && g !== void 0) {
      let S = await W("published catalog stale refresh");
      (R = S.fetchStatus),
        (o = S.fields),
        (g = S.outcome?.entry ?? g),
        (v = `stale cache: waited ${S.waitMs}ms for refresh \u2192 ${SSn(g) ? "kept stale" : "refreshed"} (fetch:${R})`);
    }
    if (nz() !== n) return;
    let U = g?.document ?? (m ? null : R5o());
    if (U !== null && ipd(U, iOe(ve()))) {
      w("publisher_hold", "the publisher holds this backend on compiled behavior", C(e, o, u));
      return;
    }
    let { catalog: y, kind: A } = ke(g, M, m);
    if (y === null) {
      if (g !== void 0) w("surface_not_served", "document serves this surface no rows", C(e, o, u));
      else if (L) w(e ? "headless_held_off" : "held_off", `no seed, ${v}`, C(e, o, u));
      else if (T)
        w(
          `${e && F !== null ? "headless_" : ""}fetch_${R ?? "none"}`,
          `nothing cached and no seed, ${v} produced no rows`,
          C(e, o, u),
        );
      else
        w(
          r ? "deferred_no_cache" : "headless_no_cache",
          `nothing cached, ${r ? "a third-party launch does not wait for the fetch" : "this headless launch may not fetch"}, no seed`,
          C(e, o, u),
        );
      return;
    }
    if (A === "seed") {
      let S = dpd(y);
      if (S !== null) {
        w(
          "seed_stale",
          `${v}; compiled seed resolves ${S.family} to ${S.seed}, this build to ${S.compiled}`,
          C(e, o, u),
        );
        return;
      }
      let k = Ls() ? null : Re(y);
      if (k !== null) {
        w(
          "seed_moves_model",
          `compiled seed would move ${k.what} to ${k.seed}${k.compiled === void 0 ? "" : `, this build's table says ${k.compiled}`}`,
          C(e, o, u),
        );
        return;
      }
    }
    if (!m && Vat(y).length === 0) {
      w(
        svt(y).length === 0 ? "no_selectable_rows" : "no_offered_rows",
        `published rows hold no model this build offers (${Cv(y).length} rows via ${A})`,
        C(e, o, u),
      );
      return;
    }
    let K = g !== void 0 && SSn(g);
    if (teo(g?.rootId) === "compiled_roots" && Date.now() < ($8r(g?.document.expires_at) ?? 0))
      hAl(y);
    if ((rQs(y, g?.fetchedAt, K, m), A === "seed"))
      a("model_catalog_published", "seed", C(e, o, u));
    else if (u) a("model_catalog_published", "remote_settings_unconfirmed", C(e, o, !1));
    else c("model_catalog_published", C(e, o, !1));
    t(
      `[publishedCatalog] primary: using ${A} rows${m ? " for per-model facts only" : ""} (${Cv(y).length} rows via ${v}${K ? ", stale" : ""})`,
    );
  } catch (n) {
    i(n);
    let r = nz();
    if ((r === void 0 || $hs(r)) && ibo() === "primary") w("exception", "exception", C(e, o, !1));
  }
}
function z(e, o) {
  let n = Dhs({ allowNetwork: o });
  if (e === null) return { refresh: n, countSpentWait: () => Promise.resolve() };
  let r = Promise.resolve(),
    d = !1,
    s = !1;
  return {
    refresh: n.then(async (u) => {
      d = !0;
      let f = nqi(u);
      return (
        (r = r.then(async () => {
          if (!s || u.fetchStatus === "ok" || u.fetchStatus === "not_modified") await gxr(e, u, f);
        })),
        await r,
        u
      );
    }),
    countSpentWait: () => (
      (r = r.then(async () => {
        if (!d) (s = !0), await zIo(e, "back_off", Date.now(), !0);
      })),
      r
    ),
  };
}
async function Pe(e, { waitMs: o, budgetMs: n, label: r }) {
  let d = performance.now(),
    s = await rn(e, o, r).catch(() => {
      return;
    }),
    l = s === void 0 ? "timeout" : s.fetchStatus,
    h = Math.round(performance.now() - d);
  return {
    outcome: s,
    fetchStatus: l,
    waitMs: h,
    fields: {
      fetch_status: p(l),
      ...(s?.fetchReason !== void 0 && { fetch_reason: p(s.fetchReason) }),
      ...(s?.httpStatus !== void 0 && { http_status: s.httpStatus }),
      ...(s?.fetchMs !== void 0 && { fetch_ms: s.fetchMs }),
      wait_ms: h,
      wait_budget_ms: n,
      wait_timed_out: s === void 0,
    },
  };
}
async function Z() {
  try {
    if (yur() === "policy") return;
    let { hasManagedModelDenies: e } = await import("/$bunfs/root/chunk-ptszfggf.js");
    if (!e()) return;
    let o = new Set(),
      n = [];
    for (let d of [FJt({ ignoreEnvUrl: !0 }), FJt()]) {
      if (!d.ok || o.has(d.source.cacheKey)) continue;
      o.add(d.source.cacheKey);
      let s = await E(d.source);
      if (s !== void 0) n.push(s.document);
    }
    let r = Jn();
    (r.publishedDenyDocuments = n), (r.publishedRowNames = void 0);
  } catch (e) {
    i(e);
  }
}
function Re(e) {
  let o = ve();
  for (let d of [...TUt, "fable"]) {
    let s = mQs(e, d);
    if (s === void 0) continue;
    let l = UKe(d, iOe(o));
    if (l === void 0 || p2e(s) !== p2e(l) || X(s) !== X(l))
      return { what: `the ${d} alias`, seed: s, compiled: l };
  }
  let n = Jtn() ? hio(e, "default") : {},
    r = n.perProvider ?? n.everywhere ?? (o === "firstParty" ? e.state?.model : void 0);
  return r === void 0 ? null : { what: "the Default", seed: r, compiled: void 0 };
}
function X(e) {
  return /\[1m\]/i.test(e);
}
function ke(e, o, n) {
  if (e !== void 0) return { catalog: pio(e.document, o), kind: e.source };
  return { catalog: n ? null : lpd(o), kind: "seed" };
}
async function Fe(e) {
  if (Ee()) {
    let o = e - Date.now();
    if (o > 0)
      t(`[publishedCatalog] waiting up to ${o}ms for server-managed settings to be confirmed`),
        await Me(o);
  }
  if (!neo()) return !1;
  return (
    t(
      "[publishedCatalog] server-managed settings name managed model-catalog source settings the server has not confirmed; deciding this session without them",
    ),
    !0
  );
}
function Oe(e) {
  let o = yur();
  return o === null || (o === "essential_traffic" && (hZl() || Qw() === null)) || (e && tTi(o));
}
function Ee() {
  if (!Xp() || Kd() || Up() !== void 0) return !1;
  return neo() || Qw() === null;
}
async function Me(e) {
  let o = () => {},
    n = new Promise((r) => {
      if (
        ((o = y_e((d) => {
          if (d !== void 0) r();
        })),
        Up() !== void 0)
      )
        r();
    });
  try {
    await ue(n, e);
  } finally {
    o();
  }
}
function C(e, o, n) {
  return {
    auth_kind: p(PXt()),
    headless: e,
    ...o,
    ...(wfn() && { facts_only: !0 }),
    ...(n && { remote_settings_unconfirmed: !0 }),
  };
}
function w(e, o, n) {
  rQs(null),
    a("model_catalog_published", e, n),
    t(`[publishedCatalog] primary: published rows unavailable (${o}); using compiled behavior`);
}
function iur({ headless: e }) {
  let o = Jn();
  if (o.catalogDecision === void 0) o.catalogDecision = Ae(e).catch((n) => i(n));
  return o.catalogDecision;
}
async function Ae(e) {
  let o = e ? void 0 : yxr();
  await N({ headless: e }),
    await o,
    await Q({ headless: e }),
    await Z(),
    yco((n) => XI(n, zf(n)) || D4(zf(n)) !== void 0);
}
export { Dhs, Hnl, iur };
