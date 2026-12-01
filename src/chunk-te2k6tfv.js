// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { hh } from "/$bunfs/root/chunk-nygg6d2r.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Mc } from "/$bunfs/root/chunk-3az1ma9k.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { u1t, nf } from "/$bunfs/root/chunk-146dcaqz.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { lVo, le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { Use, _ke, SB, cge, wB, Hh } from "/$bunfs/root/chunk-vwzz30b6.js";
import { Lh } from "/$bunfs/root/chunk-51cgqxjk.js";
import { kze } from "/$bunfs/root/chunk-xqza341a.js";
import { yxn } from "/$bunfs/root/chunk-9zcckg9a.js";
import { gge } from "/$bunfs/root/chunk-6n4d71ge.js";
import { P0i } from "/$bunfs/root/chunk-gqvdekk2.js";
import { n_l } from "/$bunfs/root/chunk-wjwxgqt1.js";
import { x4e, lSr } from "/$bunfs/root/chunk-r3pamsdh.js";
import { Dee } from "/$bunfs/root/chunk-mfkm79kr.js";
import { BT } from "/$bunfs/root/chunk-rn28h404.js";
function Gks() {
  return gge()
    ? `Deleting Artifacts isn't available in this cloud session right now, so nothing was deleted; do not retry here. If the Artifact is the user's own, ${yxn(!0)}`
    : "Deleting Artifacts isn't available in this cloud session right now, so nothing was deleted; do not retry here. If the Artifact is the user's own, they can delete it themselves on claude.ai from the Artifact's own menu, or with `/artifacts` in Claude Code on their own machine (press d on the selected one).";
}
function h0i() {
  return Tn() && !SB();
}
var b = { ok: !1, reason: "relay-unavailable", status: 0, route: "relay", fromFrame: !1 };
function y(t) {
  return `Couldn't confirm the delete (the cloud relay failed: ${t}) \u2014 it may have gone through; check with action "list" before telling the user or trying again.`;
}
var A = 65536,
  R = 1000,
  S = 1e4;
function F(t) {
  return typeof t === "string" ? t.trim() : "";
}
function g(t, o, n) {
  return {
    source: t.source === "tool" ? w("tool") : w("dialog"),
    route: n === "relay" ? w("relay") : w("direct"),
    ...(t.sessionMinted !== void 0 && { session_minted: t.sessionMinted }),
    ...(t.ageSeconds !== void 0 && { age_s: t.ageSeconds }),
    ...(t.sinceUpdateSeconds !== void 0 && { since_update_s: t.sinceUpdateSeconds }),
    ...(o && { retried: !0 }),
  };
}
async function iSr(t, o, n) {
  let h = () =>
      h0i()
        ? Promise.resolve(b)
        : Hh.deleteRelayOnly(`/api/frame/${encodeURIComponent(t)}`, {
            refreshOAuth: !0,
            headers: Lh(),
            timeout: 15000,
            maxContentLength: A,
            signal: n.signal,
            credentials: o,
          }),
    e,
    u = !1;
  try {
    if (
      ((e = await h()),
      e.ok && e.fromFrame && (e.status === 409 || e.status === 429 || e.status === 503))
    ) {
      let l = Math.min(hh(e.response.headers?.["retry-after"]) ?? R, S);
      await G(l, n.signal, { abortError: () => new Ie() }), (u = !0), (e = await h());
    }
  } catch (l) {
    if (Mc(l) || l instanceof Ie || n.signal?.aborted) throw l;
    let f = wB(l);
    return (
      m("artifact_delete", "request_error", g(n, u, f ? "relay" : "direct")),
      {
        err: f ? y("no answer") : "Couldn't delete the Artifact (network error)",
        reason: "request_error",
      }
    );
  }
  let r = g(n, u, e.route);
  if (!e.ok) {
    if (e.reason === "relay-unavailable" || e.reason === "relay-not-served")
      return (
        m("artifact_delete", e.reason.replace(/-/g, "_"), { ...r, status: e.status }),
        { err: Gks(), reason: "unavailable" }
      );
    return (
      m("artifact_delete", e.reason, r),
      {
        err: e.reason === "no-auth" ? BT(e.detail) : `Artifact delete unavailable: ${e.reason}`,
        reason: "unavailable",
      }
    );
  }
  if (!e.fromFrame && (e.status < 200 || e.status >= 300))
    return (
      m("artifact_delete", "relay_error", { ...r, status: e.status }),
      { err: y(`HTTP ${e.status}`), reason: "http_failed", status: e.status }
    );
  if (e.status === 404) {
    if (!_ke(e.data))
      return (
        m("artifact_delete", "not_found_foreign", { ...r, status: 404 }),
        {
          err: `Couldn't confirm the delete: the "not found" answer did not come from the Artifact service (a proxy or network edge may have answered), so the Artifact may still be online \u2014 check the Artifacts list again before treating it as deleted.`,
          reason: "http_failed",
          status: 404,
        }
      );
    return (a("artifact_delete", "not_found", r), { err: null, alreadyGone: !0 });
  }
  if (e.status === 403) {
    let l = F(e.data);
    if (/^not owner\b/.test(l))
      return (
        a("artifact_delete", "not_owner", r),
        { err: "Only the Artifact's owner can delete it.", reason: "not_owner", status: 403 }
      );
    if (l.startsWith(Use))
      return (
        m("artifact_delete", "ccr_credential_refused", r),
        { err: Gks(), reason: "unavailable", status: 403 }
      );
  }
  if (e.status < 200 || e.status >= 300)
    return (
      m("artifact_delete", "http_failed", { ...r, status: e.status }),
      {
        err:
          e.status >= 500
            ? `Couldn't confirm the delete (HTTP ${e.status}) \u2014 the Artifact may already be unreachable; retry once.`
            : `Couldn't delete the Artifact (HTTP ${e.status})`,
        reason: "http_failed",
        status: e.status,
      }
    );
  if ((e.status !== 204 && e.status !== 202) || (e.route === "relay" && !cge(e)))
    return (
      m("artifact_delete", "ok_foreign", { ...r, status: e.status }),
      {
        err: `Couldn't confirm the delete: the answer (HTTP ${e.status}) was not the Artifact service's own, so the Artifact may still be online \u2014 check the Artifacts list again before treating it as deleted.`,
        reason: "http_failed",
        status: e.status,
      }
    );
  return (
    c("artifact_delete", r),
    { err: null, alreadyGone: !1, ...(e.status === 202 && { erasing: !0 }) }
  );
}
function C(t, o) {
  let n = Object.keys(t.frameUrls),
    h = n.filter((p) => nf(t.frameUrls[p].url) !== o),
    e = t.artifactRefs?.filter((p) => p.slug !== o),
    u = (e?.length ?? 0) !== (t.artifactRefs?.length ?? 0),
    r = t.artifactReadVersions !== void 0 && o in t.artifactReadVersions,
    l = t.artifactReadObservers !== void 0 && o in t.artifactReadObservers;
  if (h.length === n.length && !u && !r && !l) return t;
  let { [o]: f, ...d } = t.artifactReadVersions ?? {},
    { [o]: E, ..._ } = t.artifactReadObservers ?? {};
  return {
    ...t,
    frameUrls: Object.fromEntries(h.map((p) => [p, t.frameUrls[p]])),
    ...(u && { artifactRefs: e }),
    ...(r && { artifactReadVersions: d }),
    ...(l && { artifactReadObservers: _ }),
  };
}
function sOt(t, o) {
  let n;
  if (
    (o.updateAppState((f) => {
      let d = C(f, t);
      return ((n = d === f ? void 0 : d.frameUrls), d);
    }),
    n !== void 0)
  )
    Dee(n);
  let {
    shareStatus: h,
    createdFromType: e,
    deferredSurface: u,
    remoteControlSkippedSlugs: r,
    coordinatorEditors: l,
  } = le();
  for (let [f, d] of h.filePathToSlug) if (d === t) kze(f);
  for (let [f, d] of e) if (d.slug === t) e.delete(f);
  if (
    (u.delete(t),
    r.delete(t),
    lVo(t, "page_gone"),
    l.delete(t),
    P0i(t, o.context),
    n_l(t),
    s.CLAUDE_CODE_REMOTE || x4e(t) !== void 0)
  )
    lSr({ slug: t, context: o.context }).catch(i);
}
function g0i(t) {
  return `<${u1t} url="${t}"/> The user deleted this Artifact from /artifacts: its link no longer works for anyone, it cannot be restored, and it cannot be published to again \u2014 publishing the same file creates a new Artifact at a new URL. Do not use this url again.`;
}
export { Gks, h0i, iSr, sOt, g0i };
