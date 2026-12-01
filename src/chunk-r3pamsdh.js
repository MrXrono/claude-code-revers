// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { Bfe } from "/$bunfs/root/chunk-j1694q4f.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { RE, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne, GS } from "/$bunfs/root/chunk-09sg9z2y.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { $r } from "/$bunfs/root/chunk-146dcaqz.js";
import { Tio } from "/$bunfs/root/chunk-jcvt2azr.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { _9 } from "/$bunfs/root/chunk-hahse2p4.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { e6t } from "/$bunfs/root/chunk-y6pskg5r.js";
import { xKo, qxn, Ske, SB, Yto, wB, Hh } from "/$bunfs/root/chunk-vwzz30b6.js";
import { Lh } from "/$bunfs/root/chunk-51cgqxjk.js";
import { hgl, ggl, Cmt, ygl, Npe, MSr } from "/$bunfs/root/chunk-xktkx50m.js";
import { E0i, Whl, Ghl, T0i, A0i, mSr } from "/$bunfs/root/chunk-gqvdekk2.js";
import { xP } from "/$bunfs/root/chunk-e0n1bdaq.js";
import { fze } from "/$bunfs/root/chunk-vdhp21md.js";
function S() {
  return le().durable.rows;
}
async function x(e, n) {
  let r = le().durable.slugOps,
    l = (r.get(e) ?? Promise.resolve()).then(n, n),
    u = l.then(
      () => {
        return;
      },
      () => {
        return;
      },
    );
  r.set(e, u);
  try {
    return await l;
  } finally {
    if (r.get(e) === u) r.delete(e);
  }
}
function aSr() {
  return [...S().values()];
}
function x4e(e) {
  return S().get(e);
}
var Ee = [30000, 120000, 600000];
function Fhl(e, n) {
  if (!s.CLAUDE_CODE_REMOTE || e === null) return;
  if (e.readFailed) {
    if ((a("artifact_durable_subscribe", "registry_unread"), n.reread !== void 0)) Me(n.reread, n);
    return;
  }
  ie(e, n);
}
async function Me(e, n, r = Ee) {
  for (let o of r) {
    if ((await G(o, void 0, { unref: !0 }), le().durable.registrySink !== null)) return !0;
    let l;
    try {
      l = await e();
    } catch (u) {
      t(`[artifact] worker-state re-read threw: ${String(u)}`);
      continue;
    }
    if (l === null || l.readFailed) continue;
    try {
      ie(l, n);
    } catch (u) {
      return (i(u), !1);
    }
    return (c("artifact_durable_subscribe", { registry_reread: !0 }), !0);
  }
  return (a("artifact_durable_subscribe", "registry_reread_failed"), !1);
}
function ie(e, n) {
  let r = ygl(e.internal?.artifact_durable_watches),
    { durable: o } = le();
  for (let l of r?.orphans ?? []) o.orphanTriggers.add(l);
  for (let l of r?.rows ?? []) {
    if (o.unwatchedSlugs.has(l.slug) && !o.rows.has(l.slug)) {
      Y(l);
      continue;
    }
    if (o.slugOps.has(l.slug)) {
      o.pendingRestoredRows.set(l.slug, l),
        N(
          x(l.slug, async () => {
            o.pendingRestoredRows.delete(l.slug), Y(l), Cmt();
          }),
        );
      continue;
    }
    Y(l);
  }
  MSr(r?.stopped ?? new Map(), n);
  for (let l of new Set([...o.rows.keys(), ...o.pendingRestoredRows.keys(), ...o.slugOps.keys()]))
    if (o.stopLatches.isStopped(l)) We(l);
  if ((hgl(n.sink), r !== null)) ggl();
  if ((Cmt(), r !== null && r.rows.length + r.stopped.size > 0))
    c("artifact_durable_subscribe", {
      restored_rows: r.rows.length,
      restored_stops: r.stopped.size,
    }),
      t(
        `[artifact] restored ${r.rows.length} durable watch row(s) and ${r.stopped.size} stop(s) from prior worker epoch`,
      );
}
function We(e) {
  let { durable: n } = le(),
    r = () => {
      let o = n.rows.get(e);
      if (o === void 0 || !n.stopLatches.isStopped(e)) return;
      n.rows.delete(e), n.unwatchedSlugs.add(e);
      for (let l of [o.triggerId, ...(o.unreleased ?? [])]) n.orphanTriggers.add(l);
      a("artifact_durable_subscribe", "restored_stop_retired_row");
    };
  if (n.slugOps.has(e)) {
    N(
      x(e, async () => {
        r(), Cmt();
      }),
    );
    return;
  }
  r();
}
function Y(e) {
  let { durable: n } = le();
  if (e.claudeDoc) mSr(e.slug);
  let r = n.rows.get(e.slug);
  if (r !== void 0 || n.unwatchedSlugs.has(e.slug) || n.stopLatches.isStopped(e.slug)) {
    for (let o of [e.triggerId, ...(e.unreleased ?? [])])
      if (o !== r?.triggerId) n.orphanTriggers.add(o);
    if (r !== void 0 && e.claudeDoc) n.rows.set(e.slug, { ...r, claudeDoc: !0 });
    return;
  }
  n.rows.set(e.slug, { ...e, restored: !0 });
}
function de(e) {
  let n = e6t(e);
  if (!n) return null;
  let r = Bfe();
  if (!r) return null;
  return { found: n, dial: r };
}
function $hl(e) {
  return de(e) !== null;
}
async function ce(e, n, r) {
  let o = de(e);
  if (!o) return null;
  try {
    return await o.dial(o.found, r?.detachedFromUser ? { timeoutMs: 15000 } : { signal: n });
  } catch {
    return null;
  }
}
var ke = "com.anthropic/watch-url",
  Ae = "/integrations/v1/code/webhook-triggers/",
  Pe = "/fire",
  Te = ["published", "comment"],
  re = ["published"];
function Uhl() {
  return s.CLAUDE_CODE_REMOTE ? null : "not_remote";
}
function y0i() {
  let e = le().durable,
    n = e.subscribeForbidden;
  if (n)
    if (!n.relayActive && SB(xKo)) X();
    else return { reason: "subscribe_forbidden", serverMessage: n.serverMessage };
  let r = e.subscribeUnrelayed;
  return r ? { reason: "relay_unavailable", ...r } : null;
}
function X() {
  let e = le().durable;
  if (e.subscribeForbidden === null) return;
  (e.subscribeForbidden = null), T0i("subscribe_forbidden");
}
function fe() {
  let e = le().durable;
  if (e.subscribeUnrelayed === null) return;
  (e.subscribeUnrelayed = null), T0i("relay_unavailable");
}
var be = "watch_url",
  Fe = "anthropic/ccr.error";
function Ie(e, n) {
  let r = !1;
  for (let o of e) {
    if (o.mcpInfo?.serverName !== n) continue;
    if (o.mcpInfo.toolName === be) return !0;
    r = !0;
  }
  return r ? !1 : null;
}
function _0i() {
  return Tn() && Ske() && !SB(xKo) && !Tio();
}
function S0i(e) {
  if (!s.CLAUDE_CODE_REMOTE) return null;
  let { watchUrlWithheld: n, watchUrlGranted: r } = le().durable;
  if (n) return n;
  if (r) return null;
  let o = e6t(e.clients);
  return (o?.type === "connected" || (o?.type === "cached" && o.listedByHost === !0)) &&
    Ie(e.tools, o.name) === !1
    ? "tool_not_offered"
    : null;
}
function Le(e, n) {
  if (ct(n) === null) return !1;
  let r;
  try {
    r = new URL(e);
  } catch {
    return !1;
  }
  return (
    r.protocol === "https:" &&
    r.username === "" &&
    r.password === "" &&
    r.search === "" &&
    r.hash === "" &&
    r.pathname === Ae + n + Pe
  );
}
var Ue = "url_webhook_trigger_limit",
  xe = "no_originator",
  Ne = ["tool_not_offered", "org_not_enabled", "session_device_bound"],
  He = ["session_not_found", "unavailable_in_deployment"],
  te = 160,
  $e = /^[('\[]?[A-Za-z_]+(?:[-'][A-Za-z_]+)?[\])'.,;:!?]*$/,
  Be = 40,
  Ge = /^[(']?\d{1,5}[)'.,;:!?%]*$/,
  ge = /^[-\u2013\u2014.,;:!?()]{1,3}$/,
  je =
    /(?!\u0020)\p{Zs}|[\p{M}\p{Default_Ignorable_Code_Point}\u2800\u{1D159}\u{13441}\u{13442}\uFFFC]/gu,
  _e = /\r\n|[\n\v\f\r\u0085\u2028\u2029]/,
  T = "[redacted]",
  L = "[url]",
  ze = 2048;
function me(e) {
  return e.length <= Be && $e.test(e);
}
function ae(e) {
  return e === void 0 || (e !== L && e !== T && me(e));
}
function Ve(e, n, r) {
  return me(e) || ge.test(e) || (Ge.test(e) && ae(n) && ae(r));
}
function oe(e) {
  let n = ne(e, ze),
    r = n.split(_e).map((d) => GS(d.replaceAll("\t", " ")).replace(je, "")),
    o = r.findIndex((d) => d.trim() !== "");
  if (o === -1) return;
  let l = r[o] ?? "",
    u = o === r.length - 1 && n.length < e.length,
    b = l
      .replace(/["`]/g, "'")
      .replace(/[a-z][a-z0-9+.-]*:\/\/\S+/gi, ` ${L} `)
      .split(/\s+/)
      .filter((d) => d !== "");
  if (u && b.length > 0) b[b.length - 1] = T;
  let _ = b
    .map((d, g) => (d === L || Ve(d, b[g - 1], b[g + 1]) ? d : T))
    .filter((d, g, v) => d !== T || v[g - 1] !== T);
  if (!_.some((d) => d !== T && d !== L && !ge.test(d))) return;
  let p = _.join(" ");
  return p.length > te ? `${ne(p, te - 3)}...` : p;
}
function Ke(e) {
  let n = "content" in e ? e.content : void 0;
  if (!Array.isArray(n)) return "";
  let r = [];
  for (let o of n)
    if (
      typeof o === "object" &&
      o !== null &&
      "type" in o &&
      o.type === "text" &&
      "text" in o &&
      typeof o.text === "string"
    )
      r.push(o.text);
  return r.join(`
`);
}
async function pe(e, n, r) {
  try {
    let o = await _9(e, { name: n, arguments: r }, { timeout: 15000 }),
      l = o._meta?.[Fe];
    return {
      isError: "isError" in o && o.isError === !0,
      text: Ke(o),
      errorCode:
        typeof l === "object" && l !== null && "code" in l && typeof l.code === "string"
          ? l.code
          : void 0,
      watchUrlFields: o._meta?.[ke],
    };
  } catch {
    return null;
  }
}
async function O(e, n) {
  let r = await pe(e, "unwatch_url", { trigger_id: n });
  return r !== null && !r.isError;
}
async function he(e) {
  let { durable: n } = le(),
    r = [...n.orphanTriggers];
  if (r.length === 0) return;
  let o = await Promise.all(r.map((u) => O(e, u))),
    l = 0;
  if (
    (r.forEach((u, b) => {
      if (o[b]) n.orphanTriggers.delete(u);
      else l++;
    }),
    l > 0)
  )
    a("artifact_durable_subscribe", "orphan_trigger_release_failed");
  Cmt();
}
async function ye(e, n, r, o) {
  try {
    let l = await Hh.postRelayBound(e, n, {
      headers: Lh(),
      timeout: 15000,
      refreshOAuth: !0,
      credentials: o,
      ...(r && { signal: r }),
    });
    return { res: l, relayed: l.route === "relay" };
  } catch (l) {
    return { res: void 0, relayed: wB(l) };
  }
}
function we(e) {
  return e.relayed ? { relayed: !0 } : {};
}
function U(e) {
  return e.relayed ? [{ relay: !0 }] : [];
}
async function zks(e) {
  let { slug: n, context: r, detachedFromUser: o } = e;
  Whl(n);
  let l;
  try {
    let u = Xe(n, r, o);
    return (N(u), (l = await u), Ze(l, le().durable.claudeDocSlugs.has(n) || void 0), l);
  } finally {
    let u = Ghl(n, l);
    try {
      e.onSettled?.(u);
    } catch (b) {
      i(b);
    }
  }
}
function N(e) {
  let { pendingOps: n } = le().durable;
  n.add(e);
  let r = () => void n.delete(e);
  e.then(r, r), RE(Ye);
}
async function Ye() {
  await ue(Promise.allSettled([...le().durable.pendingOps]), 1e4);
}
async function Xe(e, n, r) {
  return x(e, async () => {
    let o = S().get(e);
    if (o?.restored && !r) {
      let l = await se(e, n, !1, o);
      if (l.outcome === "subscribed") return l;
      let u =
        l.outcome === "already_watching"
          ? l.outcome
          : l.outcome === "failed" && l.kept
            ? "outcome_unknown"
            : l.reason;
      return (
        a("artifact_durable_subscribe", `refresh_${u}`),
        t(`[artifact] restored durable watch not refreshed: reason=${u}`),
        Re(S().get(e) ?? o)
      );
    }
    return se(e, n, r);
  });
}
function Ze(e, n) {
  switch (e.outcome) {
    case "subscribed":
      if (e.downgraded) {
        a("artifact_durable_subscribe", "comment_events_unsupported", ...U(e));
        break;
      }
      c("artifact_durable_subscribe", ...U(e));
      break;
    case "already_watching":
      c("artifact_durable_subscribe", {
        already_watching: !0,
        ...(e.restored && { restored: !0 }),
      });
      break;
    case "skipped":
      a("artifact_durable_subscribe", e.reason);
      break;
    case "failed": {
      let r = qe(e, n),
        [o] = U(e),
        l = {
          ...(e.status !== void 0 && { status: e.status }),
          ...(e.gatewayDeclined !== void 0 && { gateway_declined: e.gatewayDeclined }),
          ...o,
        },
        u = Object.keys(l).length > 0 ? [l] : [];
      if (r !== void 0) a("artifact_durable_subscribe", r, ...u);
      else m("artifact_durable_subscribe", e.reason, u[0]);
      let b = e.status !== void 0 ? ` status=${e.status}` : "",
        _ = e.serverMessage !== void 0 ? ` server="${e.serverMessage}"` : "";
      t(`[artifact] durable watch failed: reason=${e.reason}${b}${_}`, {
        level: r !== void 0 ? "debug" : "warn",
      });
      break;
    }
  }
}
function qe(e, n) {
  switch (e.reason) {
    case "aborted":
      return "aborted";
    case "no_originator":
      return e.latched ? "no_originator_latched" : void 0;
    case "subscribe_forbidden":
      return e.latched ? "subscribe_forbidden_latched" : "subscribe_forbidden";
    case "relay_unavailable":
      return e.latched ? "relay_unavailable_latched" : "relay_unavailable";
    case "subscribe_failed":
      return n && E0i(e) ? "claude_doc_not_admitted" : void 0;
    default:
      return;
  }
}
function Re(e) {
  return {
    outcome: "already_watching",
    triggerId: e.triggerId,
    since: e.since,
    events: e.events,
    ...(e.restored && { restored: !0 }),
  };
}
async function se(e, n, r, o) {
  if (!$r.test(e)) return { outcome: "failed", reason: "invalid_slug" };
  let l = S().get(e);
  if (l && l !== o) return Re(l);
  if ((Npe({ storageV5: n.storageV5 }), le().durable.stopLatches.isStopped(e)))
    return { outcome: "skipped", reason: "stop_latched" };
  if (gt() || ve() !== "firstParty") return { outcome: "failed", reason: "client_policy" };
  if (_0i()) return { outcome: "skipped", reason: "relay_not_served" };
  if (r && le().durable.originatorRefused)
    return { outcome: "failed", reason: "no_originator", latched: !0 };
  let u = y0i();
  if (r && u)
    return u.reason === "subscribe_forbidden"
      ? {
          outcome: "failed",
          reason: "subscribe_forbidden",
          latched: !0,
          serverMessage: u.serverMessage,
        }
      : {
          outcome: "failed",
          reason: "relay_unavailable",
          latched: !0,
          status: u.status,
          relayed: !0,
          fromGateway: !0,
        };
  let b = r ? S0i(n.getMcp()) : null;
  if (b) return { outcome: "skipped", reason: b };
  let _ = await ce(
    n.getMcp().clients,
    n.abortController.signal,
    r ? { detachedFromUser: r } : void 0,
  );
  if (!_) {
    if (!r && n.abortController.signal.aborted) return { outcome: "failed", reason: "aborted" };
    return { outcome: "skipped", reason: "no_wake_minter" };
  }
  await he(_);
  let p = await pe(_, be, {});
  if (!p || p.isError) {
    let h = p?.errorCode !== void 0 ? oe(p.text) : void 0,
      C = h !== void 0 ? { serverMessage: h } : {},
      W = p?.errorCode;
    if (W === Ue) return { outcome: "failed", reason: "trigger_limit", ...C };
    if (W === xe) {
      let R = le().durable,
        K = R.originatorRefused;
      return (
        (R.originatorRefused = !0),
        K
          ? { outcome: "failed", reason: "no_originator", latched: !0, ...C }
          : { outcome: "failed", reason: "no_originator", ...C }
      );
    }
    let P = Ne.find((R) => R === W);
    if (P) return ((le().durable.watchUrlWithheld = P), { outcome: "skipped", reason: P });
    return {
      outcome: "failed",
      reason: He.find((R) => R === W) ?? (p ? "mint_refused" : "mint_failed"),
      ...C,
    };
  }
  let d = le().durable;
  (d.originatorRefused = !1), (d.watchUrlWithheld = null), (d.watchUrlGranted = !0);
  let g = Oe(p.watchUrlFields) ? p.watchUrlFields : {},
    { url: v, trigger_id: y, sealed_secret: D } = g;
  if (typeof y !== "string" || y === "") return { outcome: "failed", reason: "mint_unreadable" };
  if (typeof v !== "string" || typeof D !== "string" || D === "" || !Le(v, y))
    return (await O(_, y), { outcome: "failed", reason: "mint_unreadable" });
  let w = { url: v, triggerId: y, sealedSecret: D };
  if (!r && n.abortController.signal.aborted)
    return {
      outcome: "failed",
      reason: (await O(_, w.triggerId)) ? "aborted" : "watch_trigger_release_failed",
    };
  let E,
    M = !1,
    k = {},
    Z = !1,
    H = !1,
    B,
    j = !1,
    F = xP() ? Te : re,
    q = !1,
    J = `/api/frame/subscribe/${e}`,
    z = Ske() ? qxn("POST", J) : null,
    Se = SB(z),
    Ce = z !== null && Yto(z),
    Q = () =>
      ye(
        J,
        { url: w.url, sealed_secret: w.sealedSecret, events: F },
        r ? void 0 : n.abortController.signal,
        n.credentials,
      ),
    A = await Q();
  if (A.res?.ok && A.res.fromFrame && A.res.status === 400 && F.includes("comment"))
    (F = re), (q = !0), (A = await Q());
  let I = we(A),
    { res: f } = A;
  if (!f) j = !r && n.abortController.signal.aborted;
  else if (f.ok) {
    if (((E = f.status), (M = f.status >= 200 && f.status < 300), !M)) {
      let h = typeof f.data === "string" ? f.data.trim() : void 0,
        C = f.response?.headers?.["content-type"],
        W =
          h !== void 0 &&
          h !== "" &&
          !_e.test(h) &&
          !/[<>]/.test(h) &&
          typeof C === "string" &&
          C.toLowerCase().startsWith("text/plain"),
        P = fze(f.data),
        V = f.fromFrame && (P !== null || W),
        R = V ? oe(P?.error ?? h ?? "") : void 0;
      k = {
        ...(!f.fromFrame && { fromGateway: !0 }),
        ...(f.gatewayDeclined !== void 0 && { gatewayDeclined: f.gatewayDeclined }),
        ...(R !== void 0 && { serverMessage: R }),
      };
      let K = f.route === "relay" || !(Ce || f.gatewayDeclined === 0);
      if (f.status === 403 && W && R !== void 0 && K && o === void 0)
        (Z = !0),
          (H = d.subscribeForbidden !== null),
          (d.subscribeForbidden = { serverMessage: R, relayActive: Se });
      else if (V && f.status >= 400 && f.status < 500 && f.status !== 401 && f.status !== 403) X();
    } else if (f.fromFrame) X();
    if (f.fromFrame) fe();
  } else if (f.reason === "relay-unavailable" || f.reason === "relay-not-served") {
    if (f.status !== 0) {
      if (((B = "relay_unavailable"), (E = f.status), (k = { fromGateway: !0 }), o === void 0))
        (H = d.subscribeUnrelayed !== null), (d.subscribeUnrelayed = { status: E });
    }
  } else B = f.reason === "no-auth" ? "no_auth" : "client_policy";
  if (!M) {
    let h = !f || (f.ok && (!f.fromFrame || f.status >= 500));
    if (o !== void 0 && h)
      return (
        S().set(e, { ...o, unreleased: [...(o.unreleased ?? []), w.triggerId] }),
        Cmt(),
        t(
          `[artifact] refresh subscribe outcome unknown; keeping trigger ${w.triggerId} beside ${o.triggerId}`,
        ),
        {
          outcome: "failed",
          reason: j ? "aborted" : "subscribe_failed",
          status: E,
          kept: !0,
          ...I,
          ...k,
        }
      );
    let C = await O(_, w.triggerId);
    if (j)
      return { outcome: "failed", reason: C ? "aborted" : "watch_trigger_release_failed", ...I };
    return {
      outcome: "failed",
      reason: B ?? (Z ? "subscribe_forbidden" : "subscribe_failed"),
      status: E,
      ...I,
      ...k,
      ...(H && { latched: !0 }),
    };
  }
  let ee = new Date().toISOString();
  S().set(e, {
    slug: e,
    triggerId: w.triggerId,
    since: ee,
    events: F,
    ...((d.claudeDocSlugs.has(e) || o?.claudeDoc) && { claudeDoc: !0 }),
  }),
    Cmt();
  let De = o ? [o.triggerId, ...(o.unreleased ?? [])].filter((h) => h !== w.triggerId) : [];
  if ((await Promise.all(De.map((h) => O(_, h)))).includes(!1))
    a("artifact_durable_subscribe", "superseded_trigger_release_failed");
  return {
    outcome: "subscribed",
    triggerId: w.triggerId,
    since: ee,
    events: F,
    ...(q && { downgraded: !0 }),
    ...I,
  };
}
async function lSr(e) {
  let { slug: n, context: r } = e;
  if ((A0i(n), !S().has(n) && !s.CLAUDE_CODE_REMOTE))
    return { wasWatching: !1, teardown: "unsent" };
  if (!$r.test(n)) return { wasWatching: !1, teardown: "unsent" };
  let o = x(n, () => Je(n, r));
  return (N(o), o);
}
async function Je(e, n) {
  let r = S().get(e);
  le().durable.unwatchedSlugs.add(e);
  let o = !1,
    l = "dispatched",
    u = !1,
    b,
    _ = !1,
    p = await ye(`/api/frame/unsubscribe/${e}`, {}, n.abortController.signal, n.credentials),
    d = U(we(p)),
    { res: g } = p;
  if (!g) u = n.abortController.signal.aborted;
  else if (g.ok) {
    if (((o = g.status >= 200 && g.status < 300), g.fromFrame)) fe();
  } else if (((l = "refused"), g.reason === "relay-unavailable" || g.reason === "relay-not-served"))
    if (g.status !== 0) b = g.status;
    else _ = !0;
  let v = !0;
  if (r || le().durable.orphanTriggers.size > 0) {
    let y = await ce(n.getMcp().clients, n.abortController.signal, { detachedFromUser: !0 });
    if (r) {
      let D = [r.triggerId, ...(r.unreleased ?? [])],
        w = y === null ? D.map(() => !1) : await Promise.all(D.map((M) => O(y, M)));
      v = !w.includes(!1);
      let { durable: E } = le();
      D.forEach((M, k) => {
        if (!w[k]) E.orphanTriggers.add(M);
      }),
        S().delete(e),
        Cmt();
    }
    if (y !== null) await he(y);
  }
  if (o && v) c("artifact_durable_subscribe", { unwatch: !0, ...d[0] });
  else if (u && v) a("artifact_durable_subscribe", "unwatch_aborted", ...d);
  else if (b !== void 0 && v)
    a("artifact_durable_subscribe", "unwatch_relay_unavailable", { status: b, ...d[0] });
  else {
    let y =
      g?.ok && !o
        ? { status: g.status, ...d[0] }
        : b !== void 0
          ? { status: b, ...d[0], trigger_release_failed: !0 }
          : d[0];
    m(
      "artifact_durable_subscribe",
      o
        ? "unwatch_trigger_release_failed"
        : b !== void 0
          ? "unwatch_relay_unavailable"
          : l === "refused" && !_
            ? "unwatch_client_policy"
            : "unwatch_failed",
      ...(y ? [y] : []),
    );
  }
  return { wasWatching: r !== void 0, teardown: l };
}
export { aSr, x4e, Fhl, $hl, Uhl, y0i, _0i, S0i, zks, lSr };
