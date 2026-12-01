// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, B, at, $6, yy, HV, MJe, ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { J0, dVo, le, yrd, e4r, _rd, Srd } from "/$bunfs/root/chunk-jzqawf6h.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { pn } from "/$bunfs/root/chunk-bsm28qf6.js";
import { pV } from "/$bunfs/root/chunk-dp4gr656.js";
import { ca } from "/$bunfs/root/chunk-321vg657.js";
import { ed, Q3, S, hb, Yu } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y, di } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { o, T, M, ce, u } from "/$bunfs/root/chunk-43ad939j.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { EQr } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Mn } from "/$bunfs/root/chunk-1fvrae1a.js";
import { yi, rwd, swd, iwd, awd, GL, $r, vue, bo, tI, cW } from "/$bunfs/root/chunk-146dcaqz.js";
import { sn, vke, BG, wwa, _8e } from "/$bunfs/root/chunk-xqza341a.js";
import { xy, Av, z9e } from "/$bunfs/root/chunk-51v8sggp.js";
import { $5 } from "/$bunfs/root/chunk-nabj303b.js";
import {
  eDl,
  $Ds,
  sDl,
  iDl,
  p0s,
  rIr,
  m0s,
  $Ce,
  J5n,
  h0s,
  sc,
  XS,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { HLt, dHr } from "/$bunfs/root/chunk-j78hbbk5.js";
import { WKo } from "/$bunfs/root/chunk-6n4d71ge.js";
import {
  NG,
  Ato,
  Q2o,
  mNe,
  u3s,
  f3s,
  jQt,
  i8e,
  a8e,
  l8e,
  hNe,
} from "/$bunfs/root/chunk-vdhp21md.js";
import {
  nge,
  gf,
  yto,
  c_a,
  PVr,
  LVr,
  aze,
  z9,
  hFt,
  tPe,
  _to,
  HVr,
  V2o,
  Tj,
  b_a,
  one,
  k_a,
} from "/$bunfs/root/chunk-r3xes2v1.js";
import { qRn } from "/$bunfs/root/chunk-eb9c54h2.js";
import {
  jyl,
  yEs,
  Wyl,
  W2n,
  G2n,
  Cwr,
  Gyl,
  zyl,
  Kyl,
  Vyl,
  ANi,
  CNi,
  qyl,
  Yyl,
  Xyl,
  qX,
  kEs,
  ghn,
  V2n,
  Zyl,
  e_l,
  t_l,
  r_l,
  rL,
  s_l,
  Pwr,
  USe,
  i_l,
  l_l,
} from "/$bunfs/root/chunk-wjwxgqt1.js";
import { iet, aet, det } from "/$bunfs/root/chunk-bnzb6tfr.js";
import { Emt, avs, wSr, Tmt, k2n, sAo, v2n } from "/$bunfs/root/chunk-nnf14sjf.js";
import {
  T2n,
  vSr,
  eet,
  Zhl,
  tHi,
  hvs,
  tgl,
  ogl,
  Iqt,
  lgl,
  Mqt,
  k8,
  NF,
  fgl,
  PSr,
  hAo,
  dOt,
  I4e,
  mgl,
} from "/$bunfs/root/chunk-n8wm8c1e.js";
import { Ogl, Hgl } from "/$bunfs/root/chunk-nf21jp9s.js";
import { xP } from "/$bunfs/root/chunk-e0n1bdaq.js";
import { dHi, cHi, Npe, Sgl, Ymn, Dqt, uHi } from "/$bunfs/root/chunk-xktkx50m.js";
import { yAo, yvs } from "/$bunfs/root/chunk-q2w2gmyk.js";
import { _vs } from "/$bunfs/root/chunk-q5hxh6tw.js";
import {
  cet,
  _1e,
  q2n,
  BSe,
  VAo,
  Lwr,
  OT,
  IT,
  yhn,
  bC,
  h_l,
  Oee,
  Hmt,
  y5,
  __l,
  S_l,
} from "/$bunfs/root/chunk-sqdfr8gs.js";
import { ZRe, dHt } from "/$bunfs/root/chunk-px5mn7p7.js";
import { tke } from "/$bunfs/root/chunk-e61nr5tt.js";
import { HKr } from "/$bunfs/root/chunk-qbpkgq6k.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var ui = "Could not register a durable wake subscription; publishing and reading still work.",
  ci = {
    invalid_slug:
      "That address is not an artifact this session can name, so nothing was registered; retrying with the same address will not help.",
    trigger_limit:
      "This session already holds the maximum number of webhook triggers (10); unwatch an artifact to free one.",
    no_originator:
      "This session currently has no linked human originator, so it cannot hold wake subscriptions. Common causes: the session was started by a background event, or the connection between the chat platform and the Claude account needs re-linking. After the user addresses that (re-link and/or restart the session) \u2014 or if the server-side policy changes \u2014 a deliberate watch retry will re-check; automatic retries while the session stays originator-less are answered locally without contacting the server.",
    client_policy:
      "This environment's network policy disables artifact subscriptions; no request was sent, and retrying will not help while the policy is active.",
    no_auth:
      "No credential is available for the artifact service, so the subscription could not be registered; retrying will not help until the session has credentials.",
    session_not_found:
      "The server no longer has an active record of this remote session, so it cannot hold a wake subscription; retrying in this session will not help.",
    unavailable_in_deployment:
      "Wake subscriptions are not provisioned in this deployment; retrying will not help.",
    mint_unreadable:
      "The server granted a webhook in a form that this version of Claude Code cannot use, so no wake subscription was registered; retrying will not help.",
    no_wake_minter:
      "No wake-webhook minter is reachable (the session's own MCP mount was not found or did not connect), so the subscription could not be registered.",
    tool_not_offered:
      "The server does not offer wake subscriptions to this session, so none was registered; retrying will not help while that holds.",
    org_not_enabled:
      "Wake subscriptions are not enabled for the user's organization, so none was registered; retrying will not help while that holds.",
    relay_not_served:
      "This cloud session cannot register wake subscriptions, so none was registered; retrying will not help while that holds.",
    subscribe_forbidden:
      "The artifact service refuses wake subscriptions from this session, for any artifact until the session ends, so retrying will not help. Later publishes in this session are not armed; only an explicit watch re-checks with the service.",
    relay_unavailable:
      "This cloud session reaches the artifact service only through its session gateway, and the gateway refused to carry the wake subscription (commonly because wake subscriptions are not enabled there for the user's organization), so none was registered and retrying will not help while that holds. Later publishes in this session are not armed; only an explicit watch re-checks with the gateway.",
    session_device_bound:
      "This cloud session is bound to the desktop it was started from (Cowork or `claude --cloud`), and that device's trusted-device check means activity on the artifact can't wake it, so no wake subscription was registered. Publishing and reading still work; retrying won't help in this session.",
    aborted:
      "The request was cancelled before the registration finished (the turn was interrupted); nothing is wrong with the artifact or the session.",
    watch_trigger_release_failed:
      "The request was cancelled before the registration finished, and the webhook trigger minted for it could not be released \u2014 it counts against this session until the session ends.",
  },
  li = new Map(Object.entries(ci)),
  fi = "This session already holds the maximum number of webhook triggers (10).";
function pSr(e, n, r = !1) {
  let d = r && e === "trigger_limit" ? fi : (li.get(e) ?? ui);
  if (n === void 0) return d;
  let g = /[.!?]['")\]]*$/.test(n) ? "" : ".";
  return `${d} Server said: "${n}"${g}`;
}
function v0i(e) {
  if (e.status === void 0) return;
  if (e.relayed)
    return e.fromGateway
      ? `HTTP ${e.status} via the session gateway, not attributed to the artifact service`
      : `HTTP ${e.status} from the artifact service via the session gateway`;
  if (e.gatewayDeclined === void 0) return `HTTP ${e.status} from the artifact service`;
  return e.gatewayDeclined === 0
    ? `HTTP ${e.status} direct from the artifact service, after the session gateway did not answer`
    : `HTTP ${e.status} direct from the artifact service, after the session gateway declined with HTTP ${e.gatewayDeclined}`;
}
function E0i(e) {
  return e.reason === "subscribe_failed" && e.status === 404 && !e.fromGateway;
}
var pi = new Set([
  "no_originator",
  "client_policy",
  "no_auth",
  "session_not_found",
  "unavailable_in_deployment",
  "mint_unreadable",
  "tool_not_offered",
  "org_not_enabled",
  "relay_not_served",
  "subscribe_forbidden",
  "relay_unavailable",
  "session_device_bound",
  "invalid_slug",
]);
function Xks(e) {
  return pi.has(e) ? null : m0s;
}
function Whl(e) {
  let { armsInFlight: n } = le().durable;
  n.set(e, (n.get(e) ?? 0) + 1);
}
function Ghl(e, n) {
  let r = le().durable,
    d = (r.armsInFlight.get(e) ?? 1) - 1;
  if (d > 0) r.armsInFlight.set(e, d);
  else r.armsInFlight.delete(e);
  if (n?.outcome === "subscribed" || n?.outcome === "already_watching")
    return (A0i(e), { settled: "registered" });
  let g = n === void 0 ? "arm_threw" : n.reason;
  if (g === "stop_latched" || r.stopLatches.isStopped(e)) return { settled: "stopped" };
  let l = r.armOutcomes.get(e),
    h = n?.outcome === "failed" && n.latched && l?.reason === g ? l : void 0,
    b = (n?.outcome === "failed" ? v0i(n) : void 0) ?? h?.detail,
    v = (n?.outcome === "failed" ? n.serverMessage : void 0) ?? h?.serverMessage,
    _ = {
      reason: g,
      ...(b !== void 0 && { detail: b }),
      ...(v !== void 0 && { serverMessage: v }),
    };
  return (
    $Ce(r.armOutcomes, e, { ..._, at: Date.now() }, p0s),
    d > 0
      ? { settled: "pending", ..._ }
      : {
          settled: "unregistered",
          ..._,
          ...(n?.outcome === "failed" && E0i(n) && { refusedByFrame: !0 }),
        }
  );
}
function T0i(e) {
  let n = le().durable;
  for (let [r, d] of n.armOutcomes) if (d.reason === e) n.armOutcomes.delete(r);
  for (let r of n.announcedArmFailures) if (r.endsWith(`:${e}`)) n.announcedArmFailures.delete(r);
}
function A0i(e) {
  let n = le().durable;
  n.armOutcomes.delete(e), h0s(n.announcedArmFailures, e);
}
function Ot(e, n) {
  return J5n(
    le().durable.announcedArmFailures,
    `${e}:${n.startsWith("mint_") ? "mint_failed" : n}`,
    rIr,
  );
}
function mSr(e) {
  J5n(le().durable.claudeDocSlugs, e, rIr);
}
function zhl(e) {
  let n = le().durable,
    r = [],
    d = new Set();
  for (let g of n.armsInFlight.keys()) {
    if (!In(n, g, e)) continue;
    r.push({ slug: g, state: "arming" }), d.add(g);
  }
  for (let [g, l] of n.armOutcomes) {
    if (!In(n, g, e) || d.has(g)) continue;
    r.push({
      slug: g,
      state: "failed",
      reason: l.reason,
      ...(l.detail !== void 0 && { detail: l.detail }),
      ...(l.serverMessage !== void 0 && { serverMessage: l.serverMessage }),
      at: l.at,
    });
  }
  return r;
}
function In(e, n, r) {
  return (r === void 0 || n === r) && !e.rows.has(n) && !e.stopLatches.isStopped(n);
}
class On {
  working = Br({ working: !1 });
  userPrompt = Br({ waitingFor: void 0 });
}
var _e = new Ue(() => new On());
function Vmn(e, n) {
  _e.of(e).working.setState((r) => (r.working === n ? r : { working: n }));
}
function uSr(e) {
  return _e.of(e).working.getState().working;
}
function qks(e, n) {
  return _e.of(e).working.subscribe(n);
}
function fSr(e, n) {
  _e.of(e).userPrompt.setState((r) => (r.waitingFor === n ? r : { waitingFor: n }));
}
function S2n(e) {
  return k0i(e) !== void 0;
}
function k0i(e) {
  return _e.of(e).userPrompt.getState().waitingFor;
}
function jhl(e, n) {
  return _e.of(e).userPrompt.subscribe(n);
}
var Pt = 120,
  Pn = `act:${Pt}`,
  mi = "act:0";
function Dn(e) {
  if (!e.activityOkReported) (e.activityOkReported = !0), c("artifact_activity_emit");
}
function Fn(e, n, r) {
  n(r), Dn(e);
}
function Vn(e, n, r) {
  n(r), Dn(e);
}
function Mt(e, n) {
  for (let r of e.activitySenders.values()) Fn(e, r, n ? Pn : mi);
  for (let r of e.agentActivitySinks.values()) Vn(e, r, n ? Pt : 0);
}
function Nn(e) {
  return e.activitySenders.size + e.agentActivitySinks.size;
}
function Dt(e) {
  if (Nn(e) === 0) return;
  if (e.activityRefreshTimer !== void 0) return;
  (e.activityRefreshTimer = setInterval((n) => Mt(n, !0), e.activityRefreshMs, e)),
    e.activityRefreshTimer.unref?.();
}
function Un(e) {
  if (Nn(e) === 0 && e.activityRefreshTimer !== void 0)
    clearInterval(e.activityRefreshTimer), (e.activityRefreshTimer = void 0);
}
function hi(e, n) {
  if (n) {
    if (e.activityClearTimer !== void 0) {
      clearTimeout(e.activityClearTimer), (e.activityClearTimer = void 0);
      return;
    }
    (e.activityOnsetTimer ??= setTimeout(
      (r) => {
        (r.activityOnsetTimer = void 0), Mt(r, !0), Dt(r);
      },
      e.activityEdgeDebounceMs,
      e,
    )),
      e.activityOnsetTimer.unref?.();
  } else {
    if (e.activityOnsetTimer !== void 0) {
      clearTimeout(e.activityOnsetTimer), (e.activityOnsetTimer = void 0);
      return;
    }
    (e.activityClearTimer ??= setTimeout(
      (r) => {
        if (((r.activityClearTimer = void 0), r.activityRefreshTimer !== void 0))
          clearInterval(r.activityRefreshTimer), (r.activityRefreshTimer = void 0);
        Mt(r, !1);
      },
      e.activityEdgeDebounceMs,
      e,
    )),
      e.activityClearTimer.unref?.();
  }
}
function $n() {
  return F();
}
function Gn(e) {
  if (e.activityUnsubscribe !== void 0) return;
  let n = $n();
  e.activityUnsubscribe = qks(n, () => {
    try {
      hi(e, uSr(n));
    } catch (r) {
      i(r);
    }
  });
}
function Hn(e) {
  return (uSr($n()) && e.activityOnsetTimer === void 0) || e.activityClearTimer !== void 0;
}
function Bn(e, n, r) {
  if (e.disposed) return;
  if ((Gn(e), e.activitySenders.set(n, r), __l(e, n), Hn(e))) Fn(e, r, Pn), Dt(e);
}
function Kn(e, n, r) {
  if (e.activitySenders.get(n) === r) e.activitySenders.delete(n), S_l(e, n), Un(e);
}
function Qe(e, n, r) {
  if (e.disposed) return;
  if ((Gn(e), e.agentActivitySinks.set(n, r), Hn(e))) Vn(e, r, Pt), Dt(e);
}
function Ze(e, n, r) {
  if (e.agentActivitySinks.get(n) === r) e.agentActivitySinks.delete(n), Un(e);
}
var et = "frame-sync.v1";
function Me(e, n) {
  let r = new URL("/api/frame/sync", iwd());
  if ((r.searchParams.set("slug", e), n?.commentHint === !0))
    r.searchParams.set("comment_hint", "1");
  if (n?.versionNotices === !0) r.searchParams.set("vn", yto);
  return avs(r);
}
var Ft = /^(?=.{1,1024}$)[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+){5}$/;
function Se(e) {
  if (!Ft.test(e)) return !1;
  let n = e.split(".", 4)[2];
  return n !== void 0 && bi(n).role.endsWith("_agent");
}
var gi = 28;
function bi(e) {
  let n = e.length - gi;
  if (n <= 0 || e.slice(n, n + 4) !== "_id_") return { role: e };
  let r = e.slice(n + 4);
  return qRn.test(r) ? { role: e.slice(0, n), id: r } : { role: "" };
}
function nt(e) {
  let n = e.split(".", 6)[4];
  if (n === void 0 || !/^[0-9]{1,12}$/.test(n)) return;
  let r = Number(n);
  return Number.isSafeInteger(r) && r > 0 ? r : void 0;
}
var _i = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
function me(e) {
  let [n, r] = e.split(".", 3);
  if (n === void 0 || r === void 0 || r === "") return;
  let d = Buffer.from(n, "base64url").toString("utf8");
  if (!_i.test(d) || Buffer.from(d, "utf8").toString("base64url") !== n) return;
  return { accountUuid: d, organizationUuid: r };
}
var Si = 60000,
  jn = "boot_request_error",
  Vt = "TOKEN_REFRESH_DECLINED_REASON_LINEAGE_EXPIRED",
  zn = "JOIN_DENIED_REASON_DENIED",
  Yn = "JOIN_DENIED_REASON_CAP_INVALID",
  Jn = { on: "socket", detail: "4503", opened: !0, uptimeMs: 0, ageMs: 0 },
  rt = f(() =>
    u({ kind: o(), slug: o().optional(), actor: o().optional(), payload: ce().optional() }),
  ),
  Nt = f(() => u({ cap: o(), exp: T() })),
  Pe = f(() => u({ reason: o() }));
function Ut(e, n) {
  return y({ kind: "activity", slug: e, payload: { busyS: n } });
}
function Xn(e) {
  if (s.CLAUDE_CODE_REMOTE) return "remote";
  if (awd()) return "cp_override";
  if (v2n(Me(e)) !== null) return "egress_denied";
  return null;
}
async function Qn(e, n) {
  let r = e.storedCap;
  if (!e.rebootNeeded && r !== void 0 && r.exp * 1000 - Date.now() > Si) {
    let v = await hb(e.context.storageV5).catch(() => {
      return;
    });
    if (!n.isCurrent()) return { outcome: "stale" };
    if (ed(e.owner, v)) return { outcome: "token", token: r.cap };
  }
  let d,
    g = Date.now();
  try {
    d = await Tj({ slug: e.slug, env: yi() }, n.feature, e.abort.signal, {
      agentPeer: !0,
      ...(e.bootedVersion !== void 0 && {
        lean: { version: e.bootedVersion, mustCarry: (v) => "syncToken" in v },
      }),
      speculative: !0,
      credentials: e.context.credentials,
    });
  } catch {
    d = { err: "boot threw", errorCode: jn };
  }
  if (!n.isCurrent()) return { outcome: "stale" };
  if (d.err !== null) {
    if (z9(d)) return { outcome: "other_org" };
    if (aze(d)) return { outcome: "not_found" };
    return {
      outcome: "boot_failed",
      status: d.status,
      noAnswer: d.errorCode === jn,
      elapsedMs: Date.now() - g,
    };
  }
  if (d.assetToken === void 0) return { outcome: "public_outside_org" };
  let l = d.data.syncToken,
    h = typeof l === "string" && Ft.test(l) ? me(l) : void 0;
  if (e.owner !== void 0 && h !== void 0 && !ed(e.owner, h)) return { outcome: "owner_changed" };
  let b = typeof l === "string" && Se(l) ? h : void 0;
  if (typeof l !== "string" || b === void 0) return { outcome: "not_admitted" };
  return (
    (e.owner = b),
    (e.rebootNeeded = !1),
    (e.bootedVersion = d.ver),
    Zn(e, vi(l)),
    { outcome: "token", token: l }
  );
}
function vi(e) {
  return { cap: e, exp: nt(e) ?? Math.floor((Date.now() + Cwr) / 1000) };
}
function Zn(e, n) {
  let r = Date.now(),
    d = Math.min(r + Cwr, Math.max(r + Gyl, n.exp * 1000));
  (e.storedCap = { cap: n.cap, exp: Math.floor(d / 1000) }), (e.capStrikes = 0);
}
function er(e, n, r) {
  switch (n) {
    case "ctrl:token_refresh": {
      let d = Nt().safeParse(r);
      if (d.success && Se(d.data.cap) && ed(e.owner, me(d.data.cap)))
        Zn(e, { cap: d.data.cap, exp: d.data.exp });
      return !0;
    }
    case "ctrl:token_refresh_declined": {
      let d = Pe().safeParse(r);
      if (d.success && d.data.reason === Vt) (e.rebootNeeded = !0), (e.storedCap = void 0);
      return !0;
    }
    default:
      return !1;
  }
}
function wi(e, n, r) {
  if (n()) return;
  if (e.taskId !== void 0)
    try {
      rL(e.taskId, e.context.taskRegistry, { quiet: !0 });
    } catch {}
  r("error");
}
function it(e) {
  if (((e.stopped = !0), (e.storedCap = void 0), e.abort.abort(), e.reconnectTimer !== void 0))
    clearTimeout(e.reconnectTimer), (e.reconnectTimer = void 0);
  if (((e.send = void 0), (e.state = "closed"), e.taskId !== void 0)) {
    let n = e.taskId;
    e.taskId = void 0;
    try {
      rL(n, e.context.taskRegistry, { quiet: !0 });
    } catch {}
  }
}
var Ai = 404;
function Ri(e) {
  let n = Number(e);
  return n === 1008 || (n >= 4000 && n <= 4999);
}
function tr(e, n, r) {
  switch (n.on) {
    case "dial_error":
      return n.deterministic ? "refused" : "dropped";
    case "boot":
      if (one(n.status)) return "unavailable";
      if (n.noAnswer) return n.elapsedMs >= r.stallThresholdMs ? "unavailable" : "dropped";
      return "refused";
    case "socket": {
      if (n.detail === G2n) return "revoked";
      if (n.opened) {
        if (n.uptimeMs >= r.stallThresholdMs) return "dropped";
        if (n.detail === W2n && !e.rebootNeeded) return "unavailable";
        return Ri(n.detail) ? "refused" : "dropped";
      }
      let d = Tmt(n.detail);
      if (d !== null)
        return one(d.status) || d.cfMitigated || d.status === Ai ? "unavailable" : "refused";
      return n.detail === wSr || n.ageMs >= r.stallThresholdMs ? "unavailable" : "dropped";
    }
  }
}
function nr(e, n, r) {
  let d = tr(e, n, r);
  return d === "refused" || d === "revoked";
}
function rr(e, n, r) {
  let d = tr(e, r, n);
  if (d === "revoked" || d === "refused") e.storedCap = void 0;
  else if (d === "dropped" && r.on !== "boot" && e.storedCap !== void 0) {
    let l = r.on === "socket" && r.opened && r.uptimeMs >= n.minUptimeMs;
    if (((e.capStrikes = l ? 0 : e.capStrikes + 1), e.capStrikes >= zyl)) e.storedCap = void 0;
  }
  if (d === "revoked") return { next: "end", reason: "revoked" };
  if (d === "unavailable") {
    let l = e.stalledSince === void 0;
    if (l) (e.stalledSince = Date.now()), (e.stalls = 0);
    let h = Math.min(n.stallMinMs * 2 ** e.stalls, n.stallMaxMs / 2),
      b = Math.min(h * 2, n.stallMaxMs);
    return (
      e.stalls++,
      {
        next: "redial",
        delayMs: Math.round(h + Math.random() * (b - h)),
        stalled: !0,
        stallRunStarted: l,
      }
    );
  }
  if (((e.stalledSince = void 0), d === "refused")) {
    if ((e.refusals++, e.refusals > n.maxConsecutiveRefusals))
      return { next: "end", reason: "refused" };
  }
  if (r.on === "socket" && r.opened) {
    if (r.uptimeMs >= n.stallThresholdMs) e.refusals = 0;
    if (r.uptimeMs >= n.minUptimeMs) e.backoff = 0;
  }
  let g = Math.min(n.capMs, n.baseMs * 2 ** Math.min(e.backoff, 5));
  return (
    e.backoff++,
    { next: "redial", delayMs: Math.round(Math.random() * g), stalled: !1, stallRunStarted: !1 }
  );
}
function $t(e, n, r) {
  if (e.reconnectTimer !== void 0) clearTimeout(e.reconnectTimer);
  (e.state = "closed"), (e.reconnectTimer = setTimeout(ki, n, e, r)), e.reconnectTimer.unref?.();
}
function ki(e, n) {
  (e.reconnectTimer = void 0), n(e);
}
async function ir(e, n, r, d) {
  let { slug: g } = e,
    { live: l } = le(),
    h = !1,
    b = !1,
    v,
    _,
    A = () => b || !d(),
    C = Date.now(),
    D = () => (h && e.openedAt > 0 ? Date.now() - e.openedAt : 0),
    W = (R) => {
      if (A()) return;
      b = !0;
      let E = D(),
        P = Date.now() - C;
      if (e.send === v) (e.send = void 0), (e.state = "closed"), (e.openedAt = 0);
      r.onEnded(R, { opened: h, uptimeMs: E, ageMs: P });
    };
  try {
    let R = await sAo(
      {
        ws: { url: Me(g, { versionNotices: !0 }), protocols: [et, n] },
        headers: { "User-Agent": Q3() },
        description: r.description,
        timeout_ms: 0,
        persistent: !0,
        quietLifecycle: !0,
        ambient: !0,
        handshakeDeadlineMs: r.handshakeDeadlineMs,
        ...(e.taskId !== void 0 && { reuseTaskId: e.taskId }),
        transform: (E) => (r.onFrame(E), null),
        keepalive: r.keepalive,
        onSender: (E) => {
          if (A()) return;
          (v = E),
            (e.send = E),
            (e.state = "open"),
            (_ = (P) => E(Ut(g, P))),
            Qe(l, r.activitySinkKey, _);
        },
        onSenderClosed: () => {
          if (_ !== void 0) Ze(l, r.activitySinkKey, _);
          if (v !== void 0 && e.send === v) {
            if (((e.send = void 0), e.state === "open")) e.state = "closed";
          }
          if (A()) return;
          let E = e.taskId,
            P = E === void 0 ? void 0 : e.context.taskRegistry.all()[E];
          if (E !== void 0 && P?.status !== "running") {
            W("task_ended");
            return;
          }
          setTimeout(wi, 0, e, A, W).unref?.();
        },
        onLifecycle: (E, P) => {
          if (A()) return;
          if (E === "open") {
            (h = !0), (e.everOpened = !0), (e.openedAt = Date.now()), r.onOpen();
            return;
          }
          W(P);
        },
      },
      e.context,
    );
    if (((e.taskId = R.data.taskId), !d()))
      return (rL(R.data.taskId, e.context.taskRegistry, { quiet: !0 }), { outcome: "stale" });
    return { outcome: "armed" };
  } catch (R) {
    return (
      t(`[${r.label}] connect failed slug=${g}: ${R instanceof Error ? R.name : "error"}`),
      { outcome: "error", error: R }
    );
  }
}
var Ei = "tengu_slate_lantern_hush",
  Ti = [600, 86400],
  Ci = [25, 600],
  xi = 50,
  Li = f(() => {
    let e = T()
      .optional()
      .catch(void 0);
    return u({ idleAfterS: e, idleKeepaliveS: e });
  });
function or(e, [n, r]) {
  return Math.min(Math.max(Math.round(e), n), r);
}
function Wi() {
  let e = S(Ei, null);
  if (typeof e === "string") e = tt(e, !1);
  let n = Li().safeParse(e),
    r = n.success ? n.data : {},
    d = r.idleAfterS === void 0 || r.idleAfterS <= 0 ? 0 : or(r.idleAfterS, Ti) * 1000,
    g = (r.idleKeepaliveS === void 0 ? xi : or(r.idleKeepaliveS, Ci)) * 1000;
  return { idleAfterMs: d, idleKeepaliveMs: g };
}
function Ii(e, n) {
  if (HLt()) return 0;
  let r = Math.max(dHr(), yy(), $6() ?? 0, e.lastArtifactToolCallAt);
  return Math.max(0, n - r);
}
function ot(e, n, r = Date.now()) {
  let d = Wi();
  if (d.idleAfterMs <= 0) return n;
  return Ii(e, r) >= d.idleAfterMs ? Math.max(d.idleKeepaliveMs, n) : n;
}
var Gt = f(() => u({ tag: o(), ver: o(), replay: M().optional() })),
  Ht = "INVALIDATE_TAG_LIVE",
  Bt = "INVALIDATE_TAG_SHARED",
  ar = "INVALIDATE_TAG_HEAD",
  ur = f(() => u({ commentsEmpty: M(), readAtMs: T().int().positive().max(8640000000000000) }));
function Kt(e) {
  return e * 3 + 5000;
}
function Oi() {
  return s.CLAUDE_CODE_ARTIFACT_PRESENCE ?? S("tengu_brass_plover", !0);
}
function st(e) {
  if (!Oi()) return "flag_off";
  return Xn(e);
}
function we() {
  return le().presence;
}
function Fe(e) {
  return !e.stopped && we().conns.get(e.slug) === e;
}
function cr(e) {
  let { slug: n, url: r } = e;
  try {
    let d = st(n);
    if (d !== null) {
      if (d !== "flag_off") t(`[artifactPresence] not arming slug=${n}: ${d}`);
      return;
    }
    let g = we();
    if (g.declined.has(n)) return;
    let l = k2n(e.context);
    (g.dispose = Ui), (g.accountChanged = $i), (g.disposeSlug = Ni), (g.retireSlug = fr);
    let h = g.conns.get(n);
    if (h !== void 0 && !h.stopped) {
      if (((h.url = r), h.stalledSince !== void 0 && h.reconnectTimer !== void 0))
        $t(h, Math.round(Math.random() * g.timing.capMs), lr);
      return;
    }
    Mi(g, n, r, l);
  } catch (d) {
    t(`[artifactPresence] arm threw slug=${n}: ${d instanceof Error ? d.name : "error"}`);
  }
}
function Mi(e, n, r, d) {
  let g = {
    slug: n,
    url: r,
    context: d,
    send: void 0,
    state: "connecting",
    storedCap: void 0,
    capStrikes: 0,
    owner: void 0,
    rebootNeeded: !1,
    bootedVersion: void 0,
    backoff: 0,
    refusals: 0,
    stalledSince: void 0,
    stalls: 0,
    openedAt: 0,
    everOpened: !1,
    reconnectTimer: void 0,
    taskId: void 0,
    refusedAdmission: !1,
    stopped: !1,
    abort: new AbortController(),
  };
  e.conns.set(n, g),
    t_l(Pi),
    dr(g, "initial").catch((l) => {
      t(`[artifactPresence] connect threw slug=${n}: ${l instanceof Error ? l.name : "error"}`),
        ve(g, { on: "dial_error", deterministic: !1 });
    });
}
var Pi = { closeByTaskId: (e) => Di(e) };
function Di(e) {
  let n = yrd();
  if (n === void 0) return !1;
  for (let r of n.conns.values()) {
    if (r.taskId !== e) continue;
    return ((r.taskId = void 0), n.declined.add(r.slug), ne(r), !0);
  }
  return !1;
}
async function dr(e, n) {
  let r = st(e.slug);
  if (r !== null) {
    t(`[artifactPresence] closing slug=${e.slug}: ${r}`), ne(e);
    return;
  }
  e.state = "connecting";
  let d = await Qn(e, { feature: "artifact_presence", isCurrent: () => Fe(e) });
  switch (d.outcome) {
    case "stale":
      return;
    case "not_found":
      ne(e);
      return;
    case "other_org":
    case "public_outside_org":
      a("artifact_presence", d.outcome), ne(e);
      return;
    case "boot_failed": {
      let g = { on: "boot", status: d.status, noAnswer: d.noAnswer, elapsedMs: d.elapsedMs };
      if (n === "initial" && nr(e, g, we().timing))
        t(`[artifactPresence] boot failed for slug=${e.slug}; no presence connection`), ne(e);
      else ve(e, g);
      return;
    }
    case "not_admitted":
      t(`[artifactPresence] no agent token minted for slug=${e.slug}; no presence connection`),
        ne(e);
      return;
    case "owner_changed":
      a("artifact_presence", "owner_changed"), ne(e);
      return;
    case "token":
      await Fi(e, d.token);
      return;
  }
}
async function Fi(e, n) {
  let { timing: r } = we(),
    { slug: d } = e,
    g = !e.everOpened;
  e.refusedAdmission = !1;
  let l = await ir(
    e,
    n,
    {
      description: `presence on artifact ${e.url}`,
      keepalive: {
        openFrames: [],
        frame: y({ kind: "ping", slug: d }),
        intervalMs: r.keepaliveMs,
        sendEveryMs: () => ot(le().live, r.keepaliveMs),
        deadlineMs: r.keepaliveDeadlineMs ?? Kt(r.keepaliveMs),
      },
      onFrame: (b) => Vi(e, b),
      onOpen: () => {
        if (g) c("artifact_presence", { connected: !0 });
      },
      onEnded: (b, v) => {
        let _ = e.refusedAdmission;
        if (((e.refusedAdmission = !1), _ && b !== G2n)) {
          ve(e, Jn);
          return;
        }
        if (v.opened) {
          if (b !== W2n && b !== G2n) a("artifact_presence", `closed_${b ?? "unknown"}`);
        } else {
          let A = Tmt(b);
          m(
            "artifact_presence",
            "connect_failed",
            A === null ? void 0 : { http_status: A.status, cf_mitigated: A.cfMitigated },
          );
        }
        ve(e, { on: "socket", detail: b, ...v });
      },
      handshakeDeadlineMs: r.handshakeDeadlineMs,
      activitySinkKey: `presence:${d}`,
      label: "artifactPresence",
    },
    () => Fe(e),
  );
  if (l.outcome !== "error") return;
  let h = l.error instanceof Emt && !l.error.message.startsWith("could not resolve");
  if (!Fe(e)) return;
  if (g && h) {
    m("artifact_presence", "ws_open_error"), ne(e);
    return;
  }
  a("artifact_presence", "ws_open_error"),
    (e.state = "closed"),
    ve(e, { on: "dial_error", deterministic: h });
}
function ve(e, n) {
  if (!Fe(e)) return;
  let r = rr(e, we().timing, n);
  if (r.next === "end") {
    a("artifact_presence", r.reason === "revoked" ? "closed_4403" : "refused_gave_up"), ne(e);
    return;
  }
  if (r.stallRunStarted) {
    let d = n.on === "boot" ? n.status : n.on === "socket" ? Tmt(n.detail)?.status : void 0;
    a("artifact_presence", "stall_run_started", {
      boot: n.on === "boot",
      ...(d !== void 0 && { http_status: d }),
    });
  }
  $t(e, r.delayMs, lr);
}
function lr(e) {
  if (!Fe(e)) return;
  dr(e, "reconnect").catch((n) => {
    t(
      `[artifactPresence] reconnect threw slug=${e.slug}: ${n instanceof Error ? n.name : "error"}`,
    ),
      ve(e, { on: "dial_error", deterministic: !1 });
  });
}
function ne(e) {
  it(e);
  let n = we();
  if (n.conns.get(e.slug) === e) n.conns.delete(e.slug);
}
function Vi(e, n) {
  if (e.stopped || n.charCodeAt(0) !== 123) return;
  let r;
  try {
    r = di(n);
  } catch {
    return;
  }
  let d = rt().safeParse(r);
  if (!d.success) return;
  let { kind: g, slug: l, actor: h, payload: b } = d.data;
  if (h !== void 0 || (l !== void 0 && l !== e.slug)) return;
  if (er(e, g, b)) return;
  switch (g) {
    case "join_denied": {
      let v = Pe().safeParse(b).data?.reason;
      if (v === zn) {
        m("artifact_presence", "join_denied"), ne(e);
        return;
      }
      if ((a("artifact_presence", "join_denied"), v === Yn)) e.storedCap = void 0;
      if (((e.refusedAdmission = !0), e.taskId !== void 0))
        try {
          rL(e.taskId, e.context.taskRegistry, { quiet: !0 });
        } catch {}
      return;
    }
    case "ctrl:comment":
      sr(e.slug)?.comment();
      return;
    case "ctrl:invalidate": {
      let v = Gt().safeParse(b);
      if (v.success && (v.data.tag === Ht || v.data.tag === Bt))
        sr(e.slug)?.ver(v.data.ver, "sync");
      return;
    }
    default:
      return;
  }
}
function sr(e) {
  let n = le().live.supervisors.get(e);
  return n !== void 0 && !n.stopped ? n.wake : void 0;
}
function Ni(e, n) {
  e.declined.delete(n), fr(e, n);
}
function fr(e, n) {
  let r = e.conns.get(n);
  if (r !== void 0) ne(r);
}
function Ui(e) {
  e.declined.clear();
  for (let n of [...e.conns.values()]) it(n);
  e.conns.clear();
}
function $i(e, n) {
  for (let r of [...e.conns.values()]) {
    if (ed(r.owner, n)) continue;
    if ((it(r), e.conns.get(r.slug) === r)) e.conns.delete(r.slug);
  }
}
function Yks(e, n) {
  return jt(e, n) >= 0;
}
function jt(e, n) {
  return qt(e, n).at(-1) ?? -1;
}
function qt(e, n) {
  let r = n.toLowerCase(),
    d = [];
  for (let [g, l] of e.entries())
    try {
      let h = !xy(l)
        ? null
        : l.type === "user"
          ? hr(l.message?.content)
          : l.type === "attachment" && l.attachment.type === "queued_command"
            ? hr(l.attachment.prompt)
            : null;
      if (h !== null && Yi(h, r)) d.push(g);
    } catch {}
  return d;
}
var pr = /^https?:\/\//i,
  Gi = /^[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?\//i,
  gr = "\\t\\n\\v\\f\\r \\u00a0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000",
  Hi = new RegExp(`[${gr}]+`),
  Bi = /[\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/,
  br = "(<[{'\"`*_~",
  Ki = new RegExp(`^[${br}]+`),
  ji = /[.,;:!?)\]}'">`*_~\u200b]+$/,
  qi = new RegExp(`(?<=^|[${gr}])[${br}]*!?\\[[^\\][\\n]*\\]\\(([^\\s()]+)\\)`, "g"),
  zi = "artifact-files";
function Yi(e, n) {
  for (let r of e.matchAll(qi)) if (mr(r[1], n)) return !0;
  return e.split(Hi).some((r) => mr(r.replace(Ki, ""), n));
}
function mr(e, n) {
  let r = e.replace(ji, "");
  if (Bi.test(r)) return !1;
  if (pr.test(r) || Gi.test(r)) {
    let g = pr.test(r) ? r : `https://${r}`;
    return vue(g)?.slug === n;
  }
  let d = r.toLowerCase().split(/[/\\]/);
  if (d.length > 1) return d.some((g, l) => g === n && d[l - 1] === zi);
  return d[0] === n || GL(r) === n;
}
function hr(e) {
  if (typeof e === "string") return e;
  if (!Array.isArray(e)) return null;
  let n = [];
  for (let r of e)
    if (
      typeof r === "object" &&
      r !== null &&
      "type" in r &&
      r.type === "text" &&
      "text" in r &&
      typeof r.text === "string"
    )
      n.push(r.text);
  return n.length > 0
    ? n.join(`
`)
    : null;
}
var Ji = "frame-live.v1",
  Xi = { enqueuePendingNotification: (e) => sc(e) },
  Qi = 25000;
function C0i() {
  le().live.lastArtifactToolCallAt = Date.now();
}
var Zi = 90000,
  Yt =
    "To pause them again, press Ctrl+C at an idle prompt (Stop in Desktop/SDK); to stop them for good, \u2715 the watch in the tasks list or use the kill-all-agents gesture.",
  eo =
    "If this wasn't intended, kill the task again to stop them for this artifact, or use the kill-all-agents gesture to disarm auto-replies for the whole session.";
function to(e, n, r) {
  let d = e.supervisors.get(n);
  if (d !== void 0) d.explicit = !1;
  for (let g of Object.values(r.all()))
    if (qX(g) && g.status === "running" && g.frameLive?.slug === n && g.frameLive.explicit)
      r.update(g.id, (l) =>
        qX(l) && l.frameLive !== void 0
          ? {
              ...l,
              description: Jt(bo({ slug: n, env: yi() }), !1, l.frameLive.armedVia),
              frameLive: { ...l.frameLive, explicit: !1 },
            }
          : l,
      );
}
function no(e, n) {
  let r = le().live,
    d = r.supervisors.get(e)?.context.storageV5 ?? cHi();
  vSr(d);
  let g;
  if (n.taskStop) {
    if ((le().durable.stopLatches.confirmStop(e), !Oee(e)))
      Ymn(e, { storageV5: d }),
        import("/$bunfs/root/chunk-6n9m118w.js").then((h) => h.notifyTakenOverSlugStopped(e));
    let { wasWatching: l } = Ar({
      slug: e,
      taskRegistry: n.taskRegistry,
      announce: !n.running,
      killRow: (h) => {
        if (h.id !== n.taskId) rL(h.id, n.taskRegistry, { userStop: !0 });
      },
    });
    g = l;
  } else {
    if (!ro(r, e, n)) return !1;
    ee(r, e), (g = !0);
  }
  if (n.modelOrigin !== !0) yvs(e, d);
  return g;
}
function Ar(e) {
  let { slug: n, taskRegistry: r } = e,
    d = le().live,
    g = d.supervisors.get(n),
    l = (g !== void 0 && !g.stopped) || d.inFlightSubscribes.has(n);
  if (g?.autoReactWiring !== void 0) s_l(n);
  let h = Object.values(r.all()).filter(
    (b) => qX(b) && b.status === "running" && b.frameLive?.slug === n,
  );
  if (
    e.announce &&
    g !== void 0 &&
    !g.stopped &&
    h.length === 0 &&
    (g.taskId !== void 0 || g.timer !== void 0)
  )
    dt(d, g, "watching this artifact was stopped just now");
  else ee(d, n);
  for (let b of h) (l = !0), e.killRow(b);
  if (l && bC(n)) Pwr(n);
  return (tHi(n), { wasWatching: l });
}
function ro(e, n, r) {
  let d = e.supervisors.get(n);
  if (d === void 0 || d.stopped) return !1;
  if (r.running) return d.taskId === void 0 || d.taskId === r.taskId;
  if (d.taskId === void 0 || d.taskId !== r.taskId) return !1;
  return d.timer !== void 0 || e.inFlightSubscribes.has(n);
}
function ee(e, n) {
  let r = e.supervisors.get(n);
  if (r) dVo(r), e.supervisors.delete(n);
  PVr(n), e4r(n);
}
function Ae(e, n, r) {
  let d = n.title ?? e?.title,
    g = d === void 0 ? n : { ...n, title: d };
  if (r) return { ...g, humanTurnSnapshot: !0 };
  if (e === void 0) return n;
  let { humanTurnSnapshot: l, ...h } = g;
  return {
    ...h,
    context: e.context,
    publishTranscript: e.publishTranscript,
    ...(e.humanTurnSnapshot && { humanTurnSnapshot: !0 }),
  };
}
function _r(e, n, r) {
  let d = e.supervisors.get(n)?.autoReactWiring;
  return d?.humanTurnSnapshot === !0 && (r?.humanTurnSnapshot !== !0 || d.context !== r.context);
}
function Sr(e, n) {
  let r = e.supervisors.get(n.slug);
  if (r && !r.stopped) {
    if (n.carriedVer !== void 0) r.carriedVer = n.carriedVer;
    let g = r.armedVia === "mcp_write";
    if (!n.machineArm) {
      if (((r.lastActivityAt = Date.now()), r.timer !== void 0))
        clearTimeout(r.timer), (r.timer = void 0);
      if (
        ((r.stalledSince = void 0),
        (r.lastStalledAt = void 0),
        (r.stallOutAfterMs = void 0),
        r.taskId === void 0 &&
          !e.inFlightSubscribes.has(n.slug) &&
          ZZe(n.context, n.slug).length === 0)
      )
        (r.watchedSince = Date.now()), (r.armedVia = n.armedVia), hvs(n.slug);
      else if (n.armedVia === "publish") r.armedVia = "publish";
      else if (r.armedVia === "mcp_write") r.armedVia = n.armedVia;
      if (g && r.armedVia !== "mcp_write") y5(e, n.slug);
    }
    if (((r.explicit = r.explicit || n.explicit), n.autoReactWiring !== void 0)) {
      let l = r.autoReactWiring !== void 0;
      if (
        ((r.autoReactWiring = Ae(r.autoReactWiring, n.autoReactWiring, n.humanTurnWiring === !0)),
        !l)
      )
        y5(e, n.slug);
    }
    return r;
  }
  let d = {
    slug: n.slug,
    url: n.url,
    getKnownVer: n.getKnownVer,
    ownPublishes: n.ownPublishes,
    context: n.context,
    abort: new AbortController(),
    explicit: n.explicit,
    stopped: !1,
    watchedSince: Date.now(),
    lastActivityAt: Date.now(),
    armedVia: n.armedVia,
    consecutiveFailures: 0,
    ...(n.carriedVer !== void 0 && { carriedVer: n.carriedVer }),
    ...(n.autoReactWiring !== void 0 && {
      autoReactWiring: Ae(void 0, n.autoReactWiring, n.humanTurnWiring === !0),
    }),
  };
  return (e.supervisors.set(n.slug, d), hvs(n.slug, d.watchedSince), d);
}
function io(e, n, r, d) {
  if (e.supervisors.get(r) === n) n.taskId = d;
}
function oo(e, n) {
  let { rewatchTiming: r } = e;
  if (r.idleTtlMs <= 0) return !1;
  if (n.explicit || yr(e, n) || Date.now() - n.lastActivityAt < r.idleTtlMs) return !1;
  return !(n.autoReactWiring !== void 0 && NF() && (!OT(n.slug) || bC(n.slug)));
}
function yr(e, n) {
  return n.slug === e.mostRecentPublishSlug && n.armedVia !== "mcp_write";
}
function hSr(e, n) {
  return e ? "watch" : n === "watch" ? "watch_stopped" : n;
}
function Jks(e) {
  return Xyl.find((n) => n === e) ?? "publish";
}
function tAo(e) {
  switch (e) {
    case "publish":
      return {
        task: "auto-armed on publish",
        row: "armed by a publish",
        idle: "automatically when you published this artifact",
      };
    case "attach":
      return {
        task: "attached via /artifacts",
        row: "armed when the user attached it from /artifacts",
        idle: "automatically when you attached this artifact from /artifacts",
      };
    case "watch":
      return {
        task: "watch requested",
        row: "requested by you",
        idle: "when you asked to watch this artifact",
      };
    case "resume":
      return {
        task: "resume requested",
        row: "re-armed when the user asked to resume replies",
        idle: "when you asked to resume its comment auto-replies",
      };
    case "session_resume":
      return {
        task: "re-armed on session resume",
        row: "re-armed when this session was resumed",
        idle: "automatically when this session was resumed",
      };
    case "mcp_write":
      return {
        task: "presence while editing via MCP",
        row: "armed when this session edited the page through an MCP tool",
        idle: "automatically when this session edited this page through an MCP tool",
      };
    case "watch_stopped":
      return {
        task: "watch requested; auto-replies since stopped",
        row: "requested by you; its auto-replies since stopped by the user",
        idle: "when you asked to watch this artifact",
      };
  }
}
function so(e, n) {
  let r = tAo(n.armedVia).idle,
    d =
      n.armedVia === "watch"
        ? "(your watch request was later stopped; idle auto-armed watches are retired)"
        : "(idle auto-armed watches are retired)";
  return `it was armed ${r} and has seen no activity for over ${Mn(e.rewatchTiming.idleTtlMs, { hideTrailingZeros: !0 })} ${d}`;
}
function ao(e, n, r) {
  return e === wSr || n >= r.stallThresholdMs;
}
function uo(e) {
  let n = Tmt(e);
  return n !== null && (one(n.status) || n.cfMitigated);
}
function co(e) {
  return Math.max(e.stallMaxMs, e.longStallMaxMs) + 2 * HVr + e.handshakeDeadlineMs + 60000;
}
function Qt(e, n, r) {
  let { uptimeMs: d, resumeNeverOpened: g = !1, stalled: l = !1 } = r,
    { rewatchTiming: h } = e,
    b = e.supervisors.get(n);
  if (!b || b.stopped) return;
  if (le().durable.stopLatches.isStopped(n)) {
    if ((a("artifact_live_subscribe", "stop_latched"), g))
      he(
        e,
        b,
        "the resumed live watch could not connect, so the earlier stop stays in place and comment auto-replies were not resumed",
        "could not connect",
        {
          advice:
            "tell the user, and call resume_replies again only if they still want auto-replies resumed",
        },
      );
    else dt(e, b);
    return;
  }
  if (oo(e, b)) {
    c("artifact_live_subscribe", { idle_retired: !0 }),
      he(e, b, so(e, b), "idle", { advice: Fo, passive: !0 });
    return;
  }
  let v = !1,
    _ = !1;
  if (l) {
    let R = Date.now();
    if (
      b.stalledSince === void 0 ||
      b.lastStalledAt === void 0 ||
      b.stallOutAfterMs === void 0 ||
      R - b.lastStalledAt > co(h)
    ) {
      (b.stalledSince = R),
        (b.stallOutAfterMs = h.maxStallMs + Math.round(Math.random() * h.stallOutJitterMs));
      let E = r.httpStatus ?? Tmt(r.closeCode)?.status;
      a("artifact_live_subscribe", "stall_run_started", {
        boot: r.closeCode === void 0,
        ...(E !== void 0 && { http_status: E }),
      });
    } else _ = !0;
    (b.lastStalledAt = R), (v = R - b.stalledSince >= b.stallOutAfterMs);
  } else if (
    ((b.stalledSince = void 0),
    (b.lastStalledAt = void 0),
    (b.stallOutAfterMs = void 0),
    d >= h.minUptimeMs)
  )
    b.consecutiveFailures = 0;
  else if (r.reuseRefused !== !0) b.consecutiveFailures++;
  if (b.consecutiveFailures > h.maxConsecutiveFailures || v) {
    if (v) a("artifact_live_subscribe", "rewatch_gave_up", { stalled: !0 });
    else a("artifact_live_subscribe", "rewatch_gave_up");
    he(e, b, "the live connection kept failing and reconnecting has stopped", Ur, {
      advice: ft,
      passive: !0,
    });
    return;
  }
  let A = a8e(),
    C =
      l &&
      _ &&
      (Tmt(r.closeCode)?.cfMitigated === !0 ||
        !A ||
        b.lease === void 0 ||
        !CNi(b.lease, h, le().accountEpoch, Date.now() + h.stallMinMs)),
    D =
      d > 0 &&
      d >= h.minUptimeMs &&
      r.closeCode !== void 0 &&
      !(r.expired === !0 && b.transport !== "sync"),
    W = qyl({
      timing: h,
      consecutiveFailures: b.consecutiveFailures,
      leaseMode: A,
      stalled: l,
      longStall: C,
      spread: D,
    });
  if (A && D && r.expired !== !0) b.spreadReconnect = !0;
  if (b.timer !== void 0) clearTimeout(b.timer);
  (b.timer = setTimeout(Rr, W, e, n)), b.timer.unref?.(), (b.nextRewatchAt = Date.now() + W);
}
function he(
  e,
  n,
  r,
  d,
  { advice: g = "watch it again if you still need that", passive: l = !1 } = {},
) {
  if (e.supervisors.get(n.slug) === n) {
    if ((ee(e, n.slug), !le().durable.stopLatches.isStopped(n.slug))) {
      if ((Dr(e, n.slug, "ended", d), n.autoReactWiring !== void 0))
        import("/$bunfs/root/chunk-6n9m118w.js").then((v) => v.handBackTakenOverSlug(n.slug));
    }
  } else dVo(n);
  let h = n.resumeAnnounce;
  if (h !== void 0) (n.resumeAnnounce = void 0), h.onGiveUp();
  if (n.armedVia === "mcp_write") return;
  let b = dOt(() => n.autoReactWiring?.title, n.url);
  sc({
    value: ca({
      taskType: pV,
      summary: pn(sDl(b, d)),
      body: `
<event>${pn(`Watch on ${n.url} ended \u2014 ${r}. This session no longer keeps track of new versions of it; ${g}.`)}</event>`,
    }),
    mode: "task-notification",
    ...(l && { passive: !0 }),
    priority: "next",
    origin: { kind: "task-notification", source: pV, slug: n.slug, displayName: b, watchEnded: !0 },
    agentId: at(),
  });
}
function dt(e, n, r = "watching this artifact was stopped earlier in this session") {
  (n.resumeAnnounce = void 0),
    he(e, n, r, "stopped", { advice: "do not watch it again unless the user asks you to" });
}
function X(e, n, r, d, g, { unavailable: l = !1, httpStatus: h } = {}) {
  return (
    Zt(e, n, r, { unavailable: l, httpStatus: h }),
    Oo(e, n, r, d, g),
    {
      outcome: "skipped",
      reason: d,
      ...(l && { unavailable: !0 }),
      ...(l && h !== void 0 && { httpStatus: h }),
    }
  );
}
function Zt(e, n, r, { unavailable: d = !1, httpStatus: g } = {}) {
  if (r) return;
  let l = e.supervisors.get(n);
  if (l !== void 0 && !l.stopped && l.timer === void 0)
    Qt(e, n, { uptimeMs: 0, stalled: d, ...(g !== void 0 && { httpStatus: g }) });
}
async function Rr(e, n) {
  let r = e.supervisors.get(n);
  if (!r || r.stopped) return;
  if (((r.timer = void 0), le().durable.stopLatches.isStopped(n))) {
    a("artifact_live_subscribe", "stop_latched"), dt(e, r);
    return;
  }
  if (r.autoReactWiring !== void 0 && OT(n) && !bC(n)) delete r.autoReactWiring;
  c("artifact_live_subscribe", { rewatch_attempt: !0 });
  let d = await pe(e, {
    slug: r.slug,
    url: r.url,
    getKnownVer: r.getKnownVer,
    ownPublishes: r.ownPublishes,
    context: r.context,
    signal: r.abort.signal,
    machineArm: !0,
    seedKnownVerFromBoot: !0,
    ...(r.carriedVer !== void 0 && { seedSurfacedVer: r.carriedVer }),
    ...(r.autoReactWiring !== void 0 && { autoReactWiring: r.autoReactWiring }),
  });
  if (d.outcome === "skipped" && d.reason === "stop_latched") return;
  if (r.stopped || e.supervisors.get(n) !== r) {
    if (d.outcome === "skipped")
      Zt(e, n, void 0, { unavailable: d.unavailable === !0, httpStatus: d.httpStatus });
    return;
  }
  if (d.outcome === "skipped")
    if (
      d.reason === "boot_failed" ||
      d.reason === "ws_open_error" ||
      d.reason === "sync_unavailable"
    )
      (r.lastFailure = d.reason),
        Qt(e, n, {
          uptimeMs: 0,
          stalled: d.unavailable === !0,
          ...(d.httpStatus !== void 0 && { httpStatus: d.httpStatus }),
        });
    else
      a("artifact_live_subscribe", `rewatch_stopped_${d.reason}`),
        he(e, r, aOt(d.reason) ?? d.reason, nn[d.reason] ?? Hr, No(d.reason));
}
async function lo(e, n) {
  let r = e.supervisors.get(n),
    d = r?.lease;
  if (!a8e() || r === void 0 || r.stopped || d === void 0 || d.probed) return;
  d.probed = !0;
  let g;
  try {
    g = await V2o({ slug: n, env: yi() }, r.abort.signal, {
      agentPeer: ct(n),
      syncLive: ct(n),
      watchBoot: !0,
      credentials: r.context.credentials,
    });
  } catch {
    return;
  }
  if (e.supervisors.get(n) !== r || r.stopped) return;
  let l =
    g.err === null
      ? g.assetToken === void 0
        ? "public_outside_org"
        : void 0
      : g.status === 404
        ? "not_found"
        : z9(g)
          ? "other_org"
          : void 0;
  if (l !== void 0) {
    a("artifact_live_subscribe", `read_stopped_${l}`),
      he(e, r, aOt(l) ?? l, nn[l] ?? l, { advice: lOt(l) });
    for (let v of Object.values(r.context.taskRegistry.all()))
      if (qX(v) && v.status === "running" && v.frameLive?.slug === n)
        rL(v.id, r.context.taskRegistry, { quiet: !0 });
    return;
  }
  if (g.err === null && LVr(g.data) !== void 0) {
    c("artifact_live_subscribe", { read_refused_boot_ok: !0 });
    return;
  }
  let h = g.err === null ? "tokenless" : (g.status ?? g.errorCode);
  if (
    (a("artifact_live_subscribe", `read_refused_boot_${h}`),
    (h === "tokenless" || (typeof h === "number" && h < 500 && h !== 408 && h !== 429)) &&
      r.lease === d)
  )
    delete r.lease, delete r.renewable;
}
function kr(e) {
  return avs(new URL(`/edge-api/frame-live/${e}/ws`, rwd()));
}
var fo = 8;
function po(e) {
  let { slug: n, url: r, ownPublishes: d, getKnownVer: g, autoReact: l, onSurfaced: h } = e,
    b = e.surfacedVers ?? [];
  function v(R) {
    if ((b.push(R), b.length > fo)) b.shift();
  }
  if (e.seedSurfacedVer !== void 0 && !b.includes(e.seedSurfacedVer)) v(e.seedSurfacedVer);
  let _ = det(iet, aet),
    A = !1,
    C = !1;
  function D() {
    if ((Er(n), tgl(n), l && NF()))
      I4e({
        slug: n,
        url: r,
        env: l.env,
        tool: l.tool,
        context: l.context,
        ...(l.publishTranscript !== void 0 && { publishTranscript: l.publishTranscript }),
        ...(l.getWiring !== void 0 && { getWiring: l.getWiring }),
        abort: l.abort,
        notify: l.notify,
        ...(l.getTitle !== void 0 && { getTitle: l.getTitle }),
        ...(l.onReadRefused !== void 0 && { onReadRefused: l.onReadRefused }),
      });
  }
  function W(R, E) {
    if (!R || !NG.test(R)) return;
    if (e.presenceOnly?.()) return;
    if ((c_a(n, R), b.includes(R))) return;
    let P = E === "sync" && { via_sync: !0 };
    if (Q2o(d, n, R)) {
      c("artifact_live_subscribe", {
        ...(A ? { suppressed_own: !0 } : { suppressed_catch_up: !0 }),
        ...P,
      }),
        (A = !0);
      return;
    }
    if (R === g()) return;
    if (jQt(d, n)) {
      c("artifact_live_subscribe", { suppressed_in_flight: !0, ...P });
      return;
    }
    if (!_.tryConsume()) {
      if (!C) (C = !0), a("artifact_live_subscribe", "ver_rate_suppressed", { ...P });
      return;
    }
    (C = !1), v(R);
    try {
      h?.(R);
    } catch {}
    c("artifact_live_subscribe", { surfaced: !0, passive: yto === "passive", ...P });
  }
  return { comment: D, ver: W };
}
function mo(e) {
  return (n) => {
    if (!n.startsWith("{")) return null;
    let r;
    try {
      r = di(n);
    } catch {
      return null;
    }
    if (!De(r)) return null;
    if (r.kind === "comment") return (e.comment(), null);
    if (r.kind === "summon") return null;
    if (typeof r.ver === "string") e.ver(r.ver, "live");
    return null;
  };
}
var ho = /^\d{1,15}$/;
function Er(e) {
  let n = le().live,
    r = n.supervisors.get(e);
  if (r !== void 0 && !r.stopped && r.armedVia !== "mcp_write" && !n.inFlightSubscribes.has(e))
    r.lastActivityAt = Date.now();
}
function go(e, n, r) {
  return (d) => {
    if (d.charCodeAt(0) !== 123) return null;
    let g;
    try {
      g = di(d);
    } catch {
      return null;
    }
    let l = rt().safeParse(g);
    if (!l.success) return null;
    let { kind: h, actor: b, payload: v } = l.data;
    if (b !== void 0 || (l.data.slug !== void 0 && l.data.slug !== n)) return null;
    switch (h) {
      case "ctrl:comment":
        return (e.comment(), null);
      case "ctrl:invalidate": {
        let _ = Gt().safeParse(v);
        if (!_.success) return null;
        if (_.data.tag === Ht || _.data.tag === Bt) e.ver(_.data.ver, "sync");
        else if (_.data.tag === ar && ho.test(_.data.ver)) Er(n);
        return null;
      }
      case "ctrl:token_refresh": {
        let _ = Nt().safeParse(v);
        if (_.success && Se(_.data.cap)) r.onTokenRefresh(_.data.cap, _.data.exp);
        return null;
      }
      case "ctrl:token_refresh_declined": {
        let _ = Pe().safeParse(v);
        if (_.success && _.data.reason === Vt) r.onExpiryAnnounced();
        return null;
      }
      case "ctrl:comment_hint": {
        let _ = ur().safeParse(v);
        if (_.success) r.onCommentHint(_.data.commentsEmpty, _.data.readAtMs);
        return null;
      }
      default:
        return null;
    }
  };
}
function Tr(e, n, r, d, g, l) {
  if (!l(e, r)) return "dead";
  return d && (OT(n) ? g && (e.autoReactArmed !== !0 || !bC(n) || Hmt(n)) : e.autoReactArmed !== !0)
    ? "replace"
    : "keep";
}
function _o(e, n) {
  return V2n(e.id) && ghn(e, n);
}
function So(e, n, r, d) {
  let g = Date.now(),
    l = null;
  for (let h of Object.values(e.taskRegistry.all())) {
    if (!qX(h) || h.status !== "running" || h.frameLive?.slug !== n) continue;
    let b = Tr(h, n, g, r, d, ghn);
    if (b !== "dead") {
      if (b === "replace") {
        rL(h.id, e.taskRegistry, { quiet: !0 });
        continue;
      }
      l = h.id;
      continue;
    }
    rL(h.id, e.taskRegistry, { quiet: !0, connectionLost: !0 });
  }
  return l;
}
function Cr(e, n) {
  return Object.values(e.all()).some(
    (r) => qX(r) && r.status === "running" && r.frameLive?.slug === n,
  );
}
function vo(e) {
  return kEs(e, NF, { includeStopLatched: !0 });
}
function nAo(e) {
  return kEs(e, NF);
}
function QZe(e, n) {
  vSr(n?.storageV5), _1e(), q2n();
  let r = le().live,
    d = n?.durable !== !1,
    g = 0,
    l = new Set();
  for (let h of Object.values(e.all()))
    if (vo(h)) {
      let b =
        h.autoReactSlug !== void 0 &&
        OT(h.autoReactSlug) &&
        (!bC(h.autoReactSlug) || Oee(h.autoReactSlug));
      if (d) {
        if ((rL(h.id, e, { quiet: !0, userStop: !0 }), h.autoReactSlug !== void 0))
          hAo(h.autoReactSlug), l.add(h.autoReactSlug);
      } else if (h.autoReactSlug !== void 0) l.add(h.autoReactSlug);
      if (!b && !(h.autoReactSlug !== void 0 && !d && OT(h.autoReactSlug))) {
        if ((g++, !d && h.autoReactSlug !== void 0)) yhn(h.autoReactSlug), y5(r, h.autoReactSlug);
      }
    }
  for (let h of r.supervisors.values()) {
    if (h.autoReactWiring === void 0) continue;
    if (d) delete h.autoReactWiring;
    if (d && NF() && (!OT(h.slug) || l.has(h.slug)))
      if (Cr(e, h.slug) || r.inFlightSubscribes.has(h.slug)) to(r, h.slug, e);
      else ee(r, h.slug), yvs(h.slug, h.context.storageV5);
    if (!l.has(h.slug) && NF() && !OT(h.slug))
      if ((l.add(h.slug), g++, d)) hAo(h.slug), VAo(h.slug);
      else yhn(h.slug);
  }
  if (d) PSr({ storageV5: n?.storageV5 });
  else if (g > 0) eet({ flush: !0, storageV5: n?.storageV5 });
  return g;
}
function en(e, n, r, d) {
  if (!bC(n) || Hmt(n) || !NF()) return null;
  let g = xr(e, n);
  if (g === void 0) return null;
  d?.();
  let { live: l, wakes: h } = le();
  Lwr(n), h.liftedAtScanGeneration.set(n, h.scanGeneration), y5(l, n);
  let b = cet(n).lastWakeArgs;
  if (!V2n(g.id) || b === null) return "cleared";
  return (
    r?.(b),
    I4e({
      ...b,
      seed: !1,
      confirm: void 0,
      confirmBase: void 0,
      confirmAfter: void 0,
      reentry: void 0,
      idlePass: void 0,
      suppressSummonStatus: void 0,
    }),
    "lifted"
  );
}
function xr(e, n) {
  return Object.values(e.all()).find(
    (r) =>
      qX(r) && r.status === "running" && r.autoReactArmed === !0 && r.autoReactSlug === n && ghn(r),
  );
}
function wo(e, n) {
  if (n.ownWords) {
    let r = i_l((d) => fgl(d) || Ao(e, wwa(d)));
    if (r > 0) c("artifact_live_subscribe", { notice_latch_released: r });
  }
  return Ro(e);
}
function Ao(e, n) {
  if (n === void 0) return !1;
  return Object.values(e.all()).some((r) => r.startTime >= n && yo(r));
}
function yo(e) {
  let n = e.status === "running" || e.status === "pending";
  if (e.type === "local_bash" || ZRe(e)) return n;
  if (!dHt.has(e.type) || e.type === "in_process_teammate") return !1;
  let r = "resuming" in e && e.resuming === !0;
  return n || $5(e) || r;
}
function Ro(e) {
  let { wakes: n } = le();
  n.humanTurnAtScanGeneration = n.scanGeneration;
  let r = 0;
  for (let d of [...n.sweptSlugs]) if (en(e, d) !== null) r++;
  if (r > 0) c("artifact_live_subscribe", { unpaused_on_turn: r });
  return r;
}
function Qks() {
  return le().builtInArtifactHiddenForMcp ? _vs() && NF() : NF() && _vs();
}
function ZZe(e, n) {
  let r = [],
    d,
    g = () => (d ??= k8()),
    l = le(),
    h = l.autoReact.userDisarmed;
  for (let b of Object.values(e.taskRegistry.all())) {
    if (
      !qX(b) ||
      b.status !== "running" ||
      b.frameLive === void 0 ||
      (n !== void 0 && b.frameLive.slug !== n)
    )
      continue;
    let v = l.live.supervisors.get(b.frameLive.slug);
    r.push({
      slug: b.frameLive.slug,
      taskId: b.id,
      since: b.frameLive.watchedSince,
      explicit: v?.explicit ?? b.frameLive.explicit,
      connected: ghn(b),
      tokenExpiresAt:
        v?.lease?.expMs ?? b.frameLive.armedAt + (v?.transport === "sync" ? Cwr : yEs),
      armedVia: v?.armedVia ?? b.frameLive.armedVia,
      autoReply:
        b.autoReactArmed !== !0
          ? IT(b.frameLive.slug)
            ? h
              ? "disarmed"
              : g()
                ? "stopped"
                : "none"
            : "none"
          : h
            ? "disarmed"
            : !g()
              ? "none"
              : b.autoReactSlug !== void 0 && IT(b.autoReactSlug)
                ? bC(b.autoReactSlug)
                  ? Oee(b.autoReactSlug)
                    ? "yielded"
                    : "paused"
                  : "stopped"
                : ko(b.frameLive.slug),
    });
  }
  return r.sort((b, v) => b.since - v.since);
}
function ko(e) {
  let n = le().autoReact.artifacts.get(e),
    r = n?.lastProbeDeniedBy ?? null;
  if (r !== null) return r === "denied_by_auto_mode" ? "declined" : "denied";
  return n?.lastReplyDeclinedByAutoMode === !0 ? "declined" : "armed";
}
function Zks(e, n) {
  let { live: r, autoReact: d, wakes: g } = le(),
    l = [],
    h,
    b = () => (h ??= k8());
  for (let v of g.stoppedSlugs) {
    if (n !== void 0 && v !== n) continue;
    if (Cr(e.taskRegistry, v) || r.inFlightSubscribes.has(v) || (!d.userDisarmed && !b())) continue;
    let _ = r.supervisors.get(v),
      A = _ !== void 0 && !_.stopped ? _ : void 0;
    l.push({
      slug: v,
      ...(A !== void 0 && { since: A.watchedSince, explicit: A.explicit, armedVia: A.armedVia }),
      stopKind: bC(v) ? (Oee(v) ? "yielded" : "interrupt") : "user",
      autoReply: d.userDisarmed ? "disarmed" : "stopped",
    });
  }
  return l.sort(
    (v, _) => (v.since ?? Number.POSITIVE_INFINITY) - (_.since ?? Number.POSITIVE_INFINITY),
  );
}
function ut(e, n, { forPublish: r = !1 } = {}) {
  let { supervisors: d } = e,
    g = [];
  for (let l of ZZe(n)) {
    let h = d.get(l.slug),
      b = Ir(e, l, n);
    if (b === "explicit" || b === "most_recent_publish") continue;
    if (b === "auto_reply") {
      if (!r || lgl(l.slug)) continue;
      g.push({ row: l, tier: 3 });
      continue;
    }
    g.push({ row: l, tier: h === void 0 || h.stopped ? 0 : h.armedVia === "mcp_write" ? 1 : 2 });
  }
  return g
    .sort((l, h) => {
      if (l.tier !== h.tier) return l.tier - h.tier;
      let b = d.get(l.row.slug),
        v = d.get(h.row.slug),
        _ = b && !b.stopped ? b.lastActivityAt : 0,
        A = v && !v.stopped ? v.lastActivityAt : 0;
      return _ - A || l.row.since - h.row.since;
    })
    .map((l) => l.row);
}
function Lr(e, n, r, d) {
  let g = e.supervisors.get(n.slug),
    l = Ir(e, n, r) === "auto_reply";
  if ((rL(n.taskId, r.taskRegistry, { quiet: !0 }), l && !Oee(n.slug)))
    Dqt(n.slug, { storageV5: g?.context.storageV5 ?? cHi() });
  if (g !== void 0 && !g.stopped)
    he(
      e,
      g,
      d?.why ??
        `this session reached its limit of ${J0} artifact watches and made room to watch a newer one${l ? "; it was auto-replying to comments, and that stops until its next publish" : ""}`,
      d?.shortReason ?? "made room for a newer watch",
      d !== void 0
        ? { advice: ft, passive: !0 }
        : l
          ? { advice: "do not watch it again unless the user asks" }
          : void 0,
    );
  else ee(e, n.slug);
  c("artifact_live_subscribe", { evicted_least_active: !0, ...(l && { evicted_autoreply: !0 }) });
}
function Wr(e, n) {
  let r = e.supervisors.get(n);
  if (r === void 0 || r.stopped) return null;
  if (r.explicit) return "explicit";
  if (yr(e, r)) return "most_recent_publish";
  return r.autoReactWiring !== void 0 && NF() && (!OT(n) || bC(n)) ? "auto_reply" : null;
}
function vr(e, n) {
  return Wr(e, n) !== null;
}
function Ir(e, n, r) {
  let d = e.supervisors.get(n.slug);
  if (d !== void 0 && !d.stopped) return Wr(e, n.slug);
  let g = r.taskRegistry.all()[n.taskId];
  return n.explicit ? "explicit" : nAo(g) ? "auto_reply" : null;
}
function Eo(e, n) {
  let r = ut(e, n);
  if (r[0] === void 0) return !1;
  return (
    Lr(e, r[0], n, {
      why: `this session reached its limit of ${J0} artifact watches and made room for a protected watch to reconnect`,
      shortReason: tn,
    }),
    !0
  );
}
function R0i() {
  let e = le().live;
  (e.handoffGeneration += 1),
    e.bootingWiredArms.clear(),
    MJe(yAo(HV())),
    eet({ flush: !0 }),
    Zhl(),
    _1e(),
    q2n();
  for (let n of [...e.supervisors.keys()]) ee(e, n);
  e.armOutcomes.clear(), e.announcedArmFailures.clear(), l_l();
}
function To(e) {
  let n = le().live;
  (n.handoffGeneration += 1), _1e(), q2n();
  let r = 0;
  for (let l of [...n.supervisors.values()]) {
    if (!l.stopped) r++;
    if (l.autoReactWiring !== void 0) {
      let { slug: h } = l;
      import("/$bunfs/root/chunk-6n9m118w.js").then((b) => b.handBackTakenOverSlug(h));
    }
    delete l.autoReactWiring, ee(n, l.slug);
    for (let h of Object.values(l.context.taskRegistry.all())) {
      if (!qX(h) || h.status !== "running" || h.frameLive?.slug !== l.slug) continue;
      rL(h.id, l.context.taskRegistry, { quiet: !0 });
    }
  }
  if ((n.armOutcomes.clear(), n.announcedArmFailures.clear(), r === 0)) return r;
  let d = `${r} artifact ${r === 1 ? "watch" : "watches"}`,
    g =
      e === "signed_out"
        ? "Those watches were opened as the account that signed out: this session no longer keeps track of new versions of those artifacts or hears comments on them, and their comment auto-replies are off. A publish or watch of yours once someone is signed in opens a fresh watch; do not re-watch just to resume listening unless the user asks."
        : "Those watches were opened as the previous account: this session no longer keeps track of new versions of those artifacts or hears comments on them, and their comment auto-replies are off. A publish or watch of yours opens a fresh watch as the current account; do not re-watch just to resume listening unless the user asks.";
  return (
    sc({
      value: ca({
        taskType: pV,
        summary: pn(
          `Stopped watching ${d} (${e === "signed_out" ? "signed out" : "the signed-in account changed"})`,
        ),
        body: `
<event>${pn(g)}</event>`,
      }),
      mode: "task-notification",
      passive: !0,
      priority: "next",
      origin: { kind: "task-notification", source: pV },
      agentId: at(),
    }),
    r
  );
}
function x0i(e, n, r) {
  let { wasWatching: d } = Or(e, n);
  if ((le().live.nonEditorSlugs.delete(e), r !== void 0)) {
    let g = le().live.repliesConsent,
      l = g.outstanding.get(e);
    if (l !== void 0) {
      if ((g.outstanding.delete(e), l.allowed !== !0))
        g.declined.set(e, { namingMessages: l.namingMessages });
    }
    g.approved.delete(e);
  }
  return (c("artifact_live_subscribe", { unwatched: d }), { wasWatching: d });
}
function P0i(e, n) {
  yvs(e, n.storageV5);
  let { wasWatching: r } = Or(e, n);
  if (r) c("artifact_live_subscribe", { unwatched: !0, artifact_deleted: !0 });
}
function Or(e, n) {
  let r = le().live;
  vSr(n.storageV5), r.armOutcomes.delete(e), Xt(r, e), ogl(e);
  let d = r.supervisors.get(e)?.autoReactWiring !== void 0,
    { wasWatching: g } = Ar({
      slug: e,
      taskRegistry: n.taskRegistry,
      announce: !1,
      killRow: (l) => {
        let h = l.autoReactArmed === !0;
        if (
          (rL(
            l.id,
            n.taskRegistry,
            h ? { quiet: !0, userStop: !0, modelOrigin: !0 } : { quiet: !0 },
          ),
          h && l.autoReactSlug !== void 0)
        )
          hAo(l.autoReactSlug);
      },
    });
  if (d) hAo(e);
  return { wasWatching: g };
}
async function O0i(e) {
  let {
    slug: n,
    url: r,
    publishContext: d,
    getKnownVer: g,
    context: l,
    tool: h,
    commentVerbsInSchema: b,
  } = e;
  if (!tke(d)) return { outcome: "skipped", reason: "publish_context" };
  let v = le().live,
    _ = h !== void 0 && b === !0 && k8(),
    A = !_
      ? void 0
      : !z9e(l.messages)
        ? "unattended_turn"
        : !Yks(l.messages, n) || !Av(l.messages)
          ? "not_named_by_user"
          : v.repliesConsent.declined.has(n)
            ? "declined"
            : v.nonEditorSlugs.has(n)
              ? "not_editor"
              : e.repliesApproved !== !0
                ? "not_approved"
                : void 0,
    C = Mr({ tool: _ && A === void 0 ? h : void 0, commentVerbsInSchema: b, context: l }),
    D = C.autoReactWiring !== void 0,
    W = v.supervisors.get(n)?.autoReactWiring?.title,
    R = await pe(v, {
      slug: n,
      url: r,
      getKnownVer: g,
      ownPublishes: l.artifactRegistries.ownPublishes,
      ...Re(l),
      ...C,
      pickUpRecentSummons: D,
      ...(C.autoReactWiring !== void 0 && {
        autoReactWiring: { ...C.autoReactWiring, title: W },
        editorGatedWiring: !0,
      }),
    });
  if (D && R.outcome === "armed" && R.degraded === void 0 && !(OT(n) && !bC(n)) && Ve())
    lt(n, { title: v.supervisors.get(n)?.autoReactWiring?.title ?? W, storageV5: l.storageV5 });
  if (A !== void 0 && R.outcome === "armed") return { ...R, degraded: A };
  if (A !== void 0 && R.outcome === "already_watching") return { ...R, degraded: A };
  return R;
}
function I0i(e) {
  return le().live.nonEditorSlugs.has(e);
}
function M0i(e, n, r, d) {
  let g = le().live.repliesConsent,
    l = g.outstanding.get(n);
  if (e === void 0)
    return {
      declined:
        g.declined.has(n) ||
        (r !== void 0 && l !== void 0 && l.toolUseId !== r && l.allowed !== !0),
      approved: !1,
    };
  if (r !== void 0 && l !== void 0 && l.toolUseId !== r) {
    if ((g.outstanding.delete(n), l.allowed !== !0))
      g.declined.set(n, { namingMessages: l.namingMessages });
  }
  let h = g.declined.get(n),
    b = Co(d, n);
  if (h !== void 0 && b !== null && !h.namingMessages.has(b)) g.declined.delete(n);
  return { declined: g.declined.has(n), approved: g.approved.has(n) };
}
function Co(e, n) {
  let r = jt(e, n);
  return r >= 0 ? (e[r]?.uuid ?? null) : null;
}
function evs(e, n, r, d, g = !1) {
  if (e === void 0) return;
  le().live.repliesConsent.outstanding.set(n, {
    toolUseId: r,
    ...(g && { allowed: !0 }),
    namingMessages: new Set(qt(d, n).flatMap((l) => (d[l]?.uuid !== void 0 ? [d[l].uuid] : []))),
  });
}
function D0i(e, n) {
  if (e === void 0 || n === void 0) return;
  let { outstanding: r } = le().live.repliesConsent;
  for (let [d, g] of r) if (g.toolUseId === n) return (r.delete(d), { slug: d });
  return;
}
function L0i(e, n, r, d) {
  let g = le().live.repliesConsent;
  if (e === void 0) return !1;
  let l = n?.slug === r;
  if (l && d) g.approved.add(r), g.declined.delete(r);
  return l || g.approved.has(r);
}
function oAo(e) {
  return le().live.repliesConsent.declined.has(e);
}
function H0i(e) {
  let { declined: n, outstanding: r } = le().live.repliesConsent,
    d = r.get(e);
  return n.has(e) || (d !== void 0 && d.allowed !== !0);
}
function xo(e, n) {
  let r = e.mcpWriteSlugs.get(n);
  if (r === void 0) (r = { arming: !1 }), e.mcpWriteSlugs.set(n, r);
  return r;
}
var Lo = new Set([
    "not_found",
    "no_subscription_token",
    "publish_context",
    "invalid_slug",
    "remote",
  ]),
  Wo = 5000;
function wr(e, n) {
  u3s(e, n), setTimeout((r, d) => f3s(r, d), Wo, e, n).unref?.();
}
async function VGd(e, n, r) {
  try {
    if (!$r.test(e)) return;
    let d = le(),
      g = d.live;
    if (g.disposed) return;
    let l = g.supervisors.get(e),
      h = n.artifactRegistries.ownPublishes;
    if (l !== void 0 && !l.stopped) {
      if ((wr(h, e), g.inFlightSubscribes.has(e))) return;
      if (
        ((l.lastActivityAt = Date.now()),
        l.timer !== void 0 && l.consecutiveFailures === 0 && l.stalledSince === void 0)
      )
        clearTimeout(l.timer), (l.timer = void 0), (l.nextRewatchAt = void 0), Rr(g, e);
      return;
    }
    let b = xo(g, e);
    if (g.inFlightSubscribes.has(e)) {
      if (b.arming) wr(h, e);
      return;
    }
    let { publishContext: v } = l8e({
      agentId: n.agentId,
      agentType: n.agentContext?.agentType,
      isNonInteractiveSession: n.options.isNonInteractiveSession,
    });
    if (!tke(v)) return;
    if (b.declinedEpoch === d.accountEpoch) return;
    let _ = d.accountEpoch;
    (b.arming = !0),
      await pe(g, {
        slug: e,
        url: bo({ slug: e, env: yi() }),
        getKnownVer: r,
        ownPublishes: h,
        ...Re(n),
        seedKnownVerFromBoot: !0,
        mcpWrite: !0,
      }).then(
        (A) => {
          if (((b.arming = !1), A.outcome === "skipped" && Lo.has(A.reason))) b.declinedEpoch = _;
        },
        (A) => {
          (b.arming = !1), i(A);
        },
      );
  } catch (d) {
    i(d);
  }
}
async function N0i(e) {
  let { slug: n, url: r, publishContext: d, getKnownVer: g, context: l } = e;
  if (le().autoReact.userDisarmed) return { outcome: "refused", reason: "session_disarmed" };
  if (!tke(d)) return { outcome: "skipped", reason: "publish_context" };
  if (!e.commentVerbsInSchema) return { outcome: "skipped", reason: "comments_off" };
  if (!OT(n)) return { outcome: "skipped", reason: "not_stopped" };
  if (!k8()) return { outcome: "skipped", reason: "not_enabled" };
  let h = le().live;
  if (l.abortController.signal.aborted) return { outcome: "skipped", reason: "cancelled" };
  let b = xr(l.taskRegistry, n)?.id,
    v = en(
      l.taskRegistry,
      n,
      (_) => {
        BG(n),
          _.notify({
            summary: $Ds(dOt(_.getTitle, r)),
            detail: `Auto-replies on artifact ${r} were resumed by a resume_replies request \u2014 they had been paused when the user interrupted the session (Ctrl+C or Stop). ${Yt}`,
          });
      },
      () => {
        let _ = h.supervisors.get(n);
        if (_ !== void 0 && !_.stopped)
          _.autoReactWiring = Ae(
            _.autoReactWiring,
            {
              tool: e.tool,
              commentVerbsInSchema: e.commentVerbsInSchema,
              context: l,
              title: _.autoReactWiring?.title,
            },
            !0,
          );
      },
    );
  if (v !== null && b !== void 0) {
    if ((c("artifact_live_subscribe", { resumed_in_place: !0 }), v === "cleared"))
      le().wakes.pendingResumeDisclosure.add(n);
    return {
      outcome: "armed",
      taskId: b,
      inPlace: v === "lifted",
      ...(v === "cleared" && { connecting: !0 }),
    };
  }
  return pe(h, {
    slug: n,
    url: r,
    getKnownVer: g,
    ownPublishes: l.artifactRegistries.ownPublishes,
    ...Re(l),
    seedKnownVerFromBoot: !0,
    autoReactWiring: {
      tool: e.tool,
      commentVerbsInSchema: e.commentVerbsInSchema,
      context: l,
      title: h.supervisors.get(n)?.autoReactWiring?.title,
    },
    userResumeWiring: !0,
    approvedRelatchGen: e.approvedRelatchGen,
  });
}
function gSr(e, n) {
  let { live: r } = le();
  if (!r.inFlightSubscribes.has(e)) {
    n();
    return;
  }
  let d = r.armSettleWaiters.get(e) ?? [];
  d.push(n), r.armSettleWaiters.set(e, d);
}
function tvs(e) {
  let n = le().live.supervisors.get(e);
  return n !== void 0 && !n.stopped && n.autoReactWiring !== void 0;
}
async function F0i(e) {
  let { slug: n, url: r, getKnownVer: d, tool: g, commentVerbsInSchema: l, context: h } = e;
  if (g !== void 0 && Yu())
    dHi().catch(() => {
      return;
    });
  let b = le(),
    v = await pe(b.live, {
      slug: n,
      url: r,
      getKnownVer: d,
      ownPublishes: h.artifactRegistries.ownPublishes,
      ...Re(h),
      ...Mr({ tool: g, commentVerbsInSchema: l, context: h }),
    });
  if (g !== void 0 && l === !0 && v.outcome !== "skipped" && Ve())
    lt(n, { title: b.live.supervisors.get(n)?.autoReactWiring?.title, storageV5: h.storageV5 });
  return v;
}
function Mr(e) {
  let { tool: n, commentVerbsInSchema: r, context: d } = e;
  return {
    seedKnownVerFromBoot: !0,
    explicit: !0,
    pickUpRecentSummons: !0,
    ...(n !== void 0 &&
      r === !0 && { autoReactWiring: { tool: n, commentVerbsInSchema: r, context: d } }),
  };
}
async function vmt(e) {
  let {
    slug: n,
    url: r,
    version: d,
    publishContext: g,
    getKnownVer: l,
    tool: h,
    commentVerbsInSchema: b,
    title: v,
    context: _,
  } = e;
  if (h !== void 0 && Yu())
    dHi().catch(() => {
      return;
    });
  let A = _.artifactRegistries.ownPublishes,
    C = le().live;
  if (d !== void 0) {
    Ato(A, n, d, { merged: !mNe(A, n, d) });
    let E = C.supervisors.get(n);
    if (E !== void 0 && !E.stopped) E.lastActivityAt = Date.now();
    if (tke(g)) C.mostRecentPublishSlug = n;
  }
  if (!tke(g))
    return (
      a("artifact_live_subscribe", "publish_context", { publish_context: p(g) }),
      { outcome: "skipped", reason: "publish_context" }
    );
  let D = h !== void 0 && b === !0,
    W =
      e.resumedPublishConsent !== !0 &&
      e.chainPublish !== !0 &&
      e.adoptedPublish !== !0 &&
      z9e(_.messages),
    R = await pe(C, {
      slug: n,
      url: r,
      getKnownVer: l,
      ownPublishes: A,
      ...Re(_),
      ...(e.onOpen !== void 0 &&
        e.onGiveUp !== void 0 && { onOpen: e.onOpen, onGiveUp: e.onGiveUp }),
      ...(e.seedKnownVerFromBoot === !0 && { seedKnownVerFromBoot: !0 }),
      ...(e.resumedPublishConsent === !0 && { requireEditor: !0 }),
      ...(e.sessionResume === !0 && { sessionResume: !0 }),
      ...(W && d !== void 0 && { freshPublish: !0 }),
      ...(e.announceArmlessEnd === !0 && { announceArmlessEnd: !0 }),
      ...(e.resumedPublishConsent === !0 && D && { pickUpRecentSummons: !0 }),
      ...(D && {
        autoReactWiring: {
          tool: h,
          commentVerbsInSchema: b,
          context: _,
          title: v,
          ...(e.publishTranscript !== void 0 && { publishTranscript: e.publishTranscript }),
        },
        ...(W && { freshPublishWiring: !0 }),
      }),
    });
  if ((d !== void 0 || e.adoptedPublish === !0) && R.outcome !== "skipped") {
    let { autoReact: E, wakes: P } = le(),
      re = !D
        ? "bare_watch_comments_off"
        : E.userDisarmed
          ? "bare_watch_session_disarmed"
          : !Mqt()
            ? "bare_watch_autoreact_off"
            : OT(n) && !W && !(bC(n) && !Hmt(n) && P.humanTurnAtScanGeneration === P.scanGeneration)
              ? "bare_watch_slug_stopped"
              : void 0;
    if (re !== void 0) a("artifact_live_subscribe", re, { publish_context: p(g) });
  }
  if (
    D &&
    R.outcome !== "skipped" &&
    !(R.outcome === "already_watching" && e.resumedPublishConsent === !0) &&
    !(R.outcome === "armed" && R.degraded !== void 0) &&
    Ve()
  )
    lt(n, { title: C.supervisors.get(n)?.autoReactWiring?.title ?? v, storageV5: _.storageV5 });
  return R;
}
function Ve() {
  return !le().autoReact.userDisarmed && Mqt();
}
function lt(e, n) {
  if (le().builtInArtifactHiddenForMcp) {
    uHi(e, { storageV5: n.storageV5 });
    return;
  }
  Sgl(e, n);
}
function Jt(e, n, r) {
  return `live updates for artifact ${e} (${tAo(hSr(n, r)).task})`;
}
function Re(e) {
  return { context: k2n(e), signal: e.abortController.signal };
}
function w2n(e, n) {
  return () => hNe(e(), n);
}
function Pr(e) {
  if (!i8e()) return { reason: "flag_off" };
  if (s.CLAUDE_CODE_REMOTE) return { reason: "remote" };
  return Io(kr(e));
}
function ct(e) {
  return i8e() && st(e) === null && !Srd(e);
}
function Io(e) {
  if (swd()) return { reason: "cp_override" };
  let n = v2n(e);
  if (n !== null) return { reason: "egress_denied", egressKind: n.kind };
  return null;
}
function $0i(e) {
  let { context: n, slug: r, wantWiring: d, canClearLatch: g } = e,
    l = Date.now();
  for (let h of Object.values(n.taskRegistry.all()))
    if (
      qX(h) &&
      h.status === "running" &&
      h.frameLive?.slug === r &&
      Tr(h, r, l, d, g, _o) === "keep"
    )
      return !0;
  return !1;
}
function ySr(e) {
  if (le().durable.stopLatches.isStopped(e.slug)) return "stop_latched";
  if (!tke(e.publishContext)) return "publish_context";
  return Pr(e.slug)?.reason ?? null;
}
var b2n = "auto-replies armed",
  nvs =
    "auto-replies paused by the user's interrupt (Ctrl+C or Stop) \u2014 the user's next message resumes them, as does a publish of this artifact the user asks for or an asked-for resume (publishing it without being asked, while handling a notification or a wake-up, leaves them paused); comments sent to Claude meanwhile are answered then; no comment notifications arrive until then (do not republish or resume just to re-enable them)",
  ovs =
    "auto-replies handed to another session of this conversation (the user reopened the conversation there, or published there) \u2014 that session answers the comments now; a publish of this artifact the user asks for here, or resume_replies when the user asks for it, takes them back (do not republish or call resume_replies just to take them back unless the user asks \u2014 the user asking is not itself the take-back); no comment notifications arrive here meanwhile",
  rvs =
    "auto mode did not approve the last comment's auto-reply; the next comment is checked again unless repeated refusals pause the thread",
  svs =
    "a permission rule or setting blocked the last comment's auto-reply (no notice); later comments are still checked";
function zt() {
  return xP()
    ? `; a comment on it sent to Claude reaches this session while this artifact's status row says ${b2n}, and plain comments never notify \u2014 read them with ${gf('action "comments"', () => `the ${nge("comments")}`)} when asked`
    : "";
}
function aOt(e) {
  switch (e) {
    case "flag_off":
      return "live watching is switched off in this session, so this session does not keep track of new versions of this artifact published elsewhere";
    case "publish_context":
      return "only a main-loop session (interactive, SDK, or background) holds the watch, not a subagent, teammate, or print session";
    case "stop_latched":
      return "watching this artifact was stopped earlier in this session; do not retry on your own. If the user asks you to resume watching it, call the watch action (in permission modes that prompt, they confirm it there)";
    case "remote":
      return "remote sessions do not hold the watch";
    case "cp_override":
      return "the artifact control plane is overridden to a local stack, so the live edge is not reachable";
    case "egress_denied":
      return "network egress to the claude.ai edge is denied by policy, so this session does not keep track of new versions of this artifact published elsewhere";
    case "not_found":
      return "no such artifact for this account (it was deleted, or it has not been shared with the user)";
    case "other_org":
      return hFt;
    case "public_outside_org":
      return _to;
    case "not_editor":
      return "a restored publish decision does not carry for an artifact this account cannot publish to";
    case "no_subscription_token":
      return "the control plane minted no live-channel credential for this artifact";
    case "boot_failed":
      return "the artifact could not be read right now (network or auth); try again later";
    case "watch_cap":
      return `this session already holds its maximum of ${J0} artifact watches and none could make room (each is a watch you requested, the artifact you most recently published, or one auto-replying to comments: a new publish can displace an idle one, a watch request cannot; or watch slots are still connecting); unwatch one first`;
    case "watch_cap_reconnect":
      return `this session was already holding its maximum of ${J0} artifact watches when this one tried to reconnect, and none of the other watches could make room`;
    case "invalid_slug":
      return "that is not an artifact this session can name";
    case "cancelled":
      return "the request was cancelled before the connection opened";
    case "ws_open_error":
      return "the live connection could not be opened from this environment";
    case "sync_unavailable":
      return "the live channel is not available to this session right now";
    default:
      return null;
  }
}
function rAo(e) {
  switch (e) {
    case "arming":
      return `Live subscription: arming in the background \u2014 not connected yet, so this is not a watch until \`status\` shows it connected (you are told if it cannot connect, unless this turn is interrupted first). Once connected, this session keeps track of new versions of this artifact published elsewhere; a new version starts no turn and sends no notification${zt()}.`;
    case "connected":
      return `Live subscription: already connected from earlier in this session \u2014 this session keeps track of new versions of this artifact published elsewhere; a new version starts no turn and sends no notification${zt()}.`;
    case "publish_adopted":
      return `Live subscription: this agent holds no watch; the session that launched it takes over live updates for this artifact when this agent finishes normally \u2014 that session then keeps track of new versions of this artifact published elsewhere; a new version starts no turn and sends no notification${zt()}.`;
    case "publish_context":
      return "Live subscription: none \u2014 this is a print (-p), cloud, subagent, or teammate session, which does not keep track of new versions of this artifact published elsewhere (only the main conversation of a local interactive, background, or TypeScript/Python Agent SDK session does). Expected; not an error.";
    case "remote_unsupported": {
      let n = xP();
      return `Live subscription: not supported yet from remote sessions \u2014 nothing notifies this session of new versions${n ? " or of comments sent to Claude" : ""}; re-read the artifact${n ? " (and its comments)" : ""} when the user asks.`;
    }
    default: {
      let n = aOt(e);
      return n !== null
        ? `Live subscription: skipped \u2014 ${n}.`
        : `Live subscription: skipped (${cW(e, 64)}).`;
    }
  }
}
var U0i =
  "Live subscription: none in this kind of session (see the earlier publish result); not an error.";
async function ivs(e) {
  let { slug: n, url: r, getKnownVer: d, context: g } = e;
  return pe(le().live, {
    slug: n,
    url: r,
    getKnownVer: d,
    ownPublishes: g.artifactRegistries.ownPublishes,
    ...Re(g),
    seedKnownVerFromBoot: !0,
  });
}
async function pe(e, n) {
  let {
    slug: r,
    url: d,
    getKnownVer: g,
    ownPublishes: l,
    context: h,
    seedKnownVerFromBoot: b,
    seedSurfacedVer: v,
    explicit: _ = !1,
    signal: A,
  } = n;
  T2n();
  let C = e.supervisors.get(r)?.carriedVer;
  e.endAll ??= To;
  let D = n.autoReactWiring !== void 0 && n.autoReactWiring.commentVerbsInSchema,
    W =
      n.userResumeWiring === !0
        ? "resume"
        : _
          ? "watch"
          : n.sessionResume === !0
            ? "session_resume"
            : n.mcpWrite === !0
              ? "mcp_write"
              : b
                ? "attach"
                : "publish";
  if (!$r.test(r)) return { outcome: "skipped", reason: "invalid_slug" };
  e.armOutcomes.delete(r);
  let R = le().durable.stopLatches;
  Npe({ storageV5: h.storageV5 });
  let E = n.userResumeWiring === !0 ? n.approvedRelatchGen : void 0,
    P = () => R.isStopped(r) && (E === void 0 || R.latchGeneration(r) !== E);
  if (P())
    return (
      a("artifact_live_subscribe", "stop_latched"), { outcome: "skipped", reason: "stop_latched" }
    );
  let re = Pr(r);
  if (re !== null) {
    if (re.reason === "cp_override") a("artifact_live_subscribe", "cp_override_active");
    else if (re.reason === "egress_denied")
      a(
        "artifact_live_subscribe",
        `egress_denied_${re.egressKind === "sandbox-policy" ? "sandbox_policy" : re.egressKind}`,
      );
    return { outcome: "skipped", reason: re.reason };
  }
  let Kr = kr(r),
    pt = ct(r),
    ke = (n.freshPublishWiring === !0 || n.userResumeWiring === !0) && !n.signal.aborted,
    mt = e.supervisors.get(r)?.autoReactWiring,
    oe = So(h, r, D, ke);
  if (oe !== null || e.inFlightSubscribes.has(r)) {
    if (oe === null && E !== void 0 && R.isStopped(r))
      return (
        a("artifact_live_subscribe", "arm_in_flight"),
        { outcome: "skipped", reason: "arm_in_flight" }
      );
    if (!(W === "resume" && oe === null && !e.supervisors.has(r)))
      Sr(e, {
        slug: r,
        url: d,
        getKnownVer: g,
        ownPublishes: l,
        context: h,
        explicit: _,
        machineArm: n.machineArm,
        armedVia: W,
        ...(n.requireEditor !== !0 &&
          n.editorGatedWiring !== !0 && {
            autoReactWiring: n.autoReactWiring,
            humanTurnWiring: ke,
          }),
      });
    if (oe !== null) {
      let x = e.supervisors.get(r);
      if (x !== void 0) {
        let J = Jt(d, x.explicit, x.armedVia);
        h.taskRegistry.update(oe, (V) => {
          if (!qX(V) || V.frameLive === void 0) return V;
          if (
            V.description === J &&
            V.frameLive.explicit === x.explicit &&
            V.frameLive.armedVia === x.armedVia
          )
            return V;
          return {
            ...V,
            description: J,
            frameLive: { ...V.frameLive, explicit: x.explicit, armedVia: x.armedVia },
          };
        });
      }
    }
    if (oe !== null && n.freshPublishWiring === !0 && !n.signal.aborted) en(h.taskRegistry, r);
    if (
      oe === null &&
      n.autoReactWiring !== void 0 &&
      n.autoReactWiring.commentVerbsInSchema &&
      n.requireEditor !== !0 &&
      n.editorGatedWiring !== !0
    ) {
      let x = e.pendingInFlightWiring.get(r),
        J = n.freshPublishWiring === !0 && !n.signal.aborted,
        V =
          J || x === void 0
            ? { scanGeneration: le().wakes.scanGeneration, stopGeneration: BSe(r) }
            : { scanGeneration: x.scanGeneration, stopGeneration: x.stopGeneration };
      if (
        (e.pendingInFlightWiring.set(r, {
          wiring: Ae(x?.wiring, n.autoReactWiring, ke),
          freshPublishWiring: J || x?.freshPublishWiring === !0,
          ...V,
        }),
        e.inFlightWiredIntent.add(r),
        Ve())
      )
        uHi(r, { storageV5: h.storageV5 });
      if (J && Mqt())
        e.bootingWiredArms.set(r, { title: n.autoReactWiring.title, freshPublish: !0, ...V });
    }
    return { outcome: "already_watching", ...(oe !== null && { taskId: oe }) };
  }
  let Y = {
      url: d,
      announce: n.announceArmlessEnd === !0 && !n.machineArm,
      handoffGen: e.handoffGeneration,
      getTitle: () => e.supervisors.get(r)?.autoReactWiring?.title ?? n.autoReactWiring?.title,
    },
    on = ZZe(h).length + e.inFlightSubscribes.size;
  if (n.machineArm && ZZe(h).length >= J0) {
    if (!vr(e, r) || ut(e, h).length === 0)
      return (
        a("artifact_live_subscribe", "watch_cap_reconnect"),
        { outcome: "skipped", reason: "watch_cap_reconnect" }
      );
  }
  if (n.mcpWrite && on >= J0)
    return (a("artifact_live_subscribe", "watch_cap"), X(e, r, n.machineArm, "watch_cap", Y));
  let an = !n.machineArm && n.freshPublish === !0;
  if (!n.machineArm && on >= J0 && ut(e, h, { forPublish: an }).length === 0)
    return (a("artifact_live_subscribe", "watch_cap"), X(e, r, n.machineArm, "watch_cap", Y));
  let Ee = le().wakes.scanGeneration,
    Ne = BSe(r),
    un = n.machineArm ? e.supervisors.get(r)?.lastActivityAt : void 0,
    cn = e.handoffGeneration;
  if (
    (Zyl(no),
    r_l(tHi),
    e_l((x) => wo(h.taskRegistry, x)),
    e.inFlightSubscribes.add(r),
    e.inFlightGenerations.set(r, cn),
    n.autoReactWiring !== void 0)
  )
    e.inFlightWiredIntent.add(r);
  let Te,
    Ce = !1;
  try {
    if (
      n.autoReactWiring?.commentVerbsInSchema === !0 &&
      n.requireEditor !== !0 &&
      n.machineArm !== !0 &&
      n.userResumeWiring !== !0 &&
      Mqt()
    )
      e.bootingWiredArms.set(r, {
        title: n.autoReactWiring.title,
        freshPublish: n.freshPublishWiring === !0 && !n.signal.aborted,
        scanGeneration: Ee,
        stopGeneration: Ne,
      });
    let x = () => e.handoffGeneration !== cn || e.retiredInFlightArms.has(r),
      J = a8e();
    if (!J) {
      let w = e.supervisors.get(r);
      if (w !== void 0) delete w.lease, delete w.renewable;
    }
    let V = le().accountEpoch,
      $e = J && n.machineArm === !0 ? e.supervisors.get(r)?.lease : void 0,
      N =
        $e !== void 0 && ($e.transport === "live" || pt) && CNi($e, e.rewatchTiming, V)
          ? $e
          : void 0;
    if (N !== void 0 && N.transport === "sync") {
      let w = await hb(h.storageV5).catch(() => {
        return;
      });
      if (!ed(me(N.token), w)) N = void 0;
      if (A.aborted || x()) return X(e, r, n.machineArm, "cancelled", Y);
    }
    let L,
      ht = !1,
      dn = 0;
    if (N !== void 0)
      L = {
        err: null,
        token: N.token,
        transport: N.transport,
        ver: N.ver,
        editor: void 0,
        tokenExp: void 0,
        renewable: !1,
      };
    else {
      let w = J && !pt && n.machineArm === !0 && e.supervisors.get(r)?.renewable === !0;
      try {
        let j;
        if (w) {
          let ge = await k_a(r, A, h.credentials);
          if (ge.err === null) (j = ge), (ht = !0);
          else {
            a("artifact_live_subscribe", `renew_miss_${ge.status ?? "no_response"}`);
            let se = e.supervisors.get(r);
            if (se !== void 0) delete se.renewable;
            if (A.aborted || x()) return X(e, r, !0, "cancelled", Y);
          }
        }
        (dn = Date.now()),
          (L =
            j ??
            (await b_a(r, A, h.credentials, {
              syncLive: pt,
              ...(n.machineArm === !0 && { lean: e.supervisors.get(r)?.bootedVersion }),
            })));
      } catch {
        return X(e, r, n.machineArm, A.aborted || x() ? "cancelled" : "boot_failed", Y);
      }
    }
    let jr = Date.now();
    if (x()) return X(e, r, n.machineArm, "cancelled", Y);
    if (L.err !== null) {
      let w = A.aborted
          ? "cancelled"
          : L.status === 404
            ? "not_found"
            : z9(L)
              ? "other_org"
              : L.publicOutsideOrg === !0
                ? "public_outside_org"
                : "boot_failed",
        j =
          w === "boot_failed" &&
          (L.unavailable === !0 ||
            (L.noAnswer === !0 && Date.now() - dn >= e.rewatchTiming.stallThresholdMs));
      return X(e, r, n.machineArm, w, Y, { unavailable: j, httpStatus: L.status });
    }
    let Ge = n.requireEditor === !0 && !L.editor,
      ie = Ge || (n.editorGatedWiring === !0 && n.autoReactWiring !== void 0 && L.editor !== !0),
      ln = Ge ? "restored_consent_not_editor" : "watch_not_editor";
    if (L.editor === !0) e.nonEditorSlugs.delete(r);
    if (ie) {
      if (
        (e.inFlightWiredIntent.delete(r),
        e.bootingWiredArms.delete(r),
        !Ge && le().accountEpoch === V)
      )
        e.nonEditorSlugs.add(r);
    }
    let fn = sn(r),
      mn =
        L.title === void 0 ||
        L.owner !== !0 ||
        L.outsideWriter !== !1 ||
        vke(fn && { ...fn, role: "owner" })
          ? null
          : tI(L.title),
      de =
        ie || n.autoReactWiring === void 0
          ? void 0
          : mn === null
            ? n.autoReactWiring
            : { ...n.autoReactWiring, title: mn },
      gt = ie ? void 0 : n.onOpen,
      hn = ie ? void 0 : n.onGiveUp,
      K = L.transport;
    if (K === "sync" && (!ct(r) || L.token === void 0 || !Se(L.token)))
      return (
        a("artifact_live_subscribe", "sync_unavailable"),
        X(e, r, n.machineArm, "sync_unavailable", Y, { unavailable: !0 })
      );
    let xe = L.token;
    if (!xe)
      return (
        a("artifact_live_subscribe", ie ? ln : "no_subscription_token"),
        X(e, r, n.machineArm, Ge ? "not_editor" : "no_subscription_token", Y)
      );
    if (ie) a("artifact_live_subscribe", ln);
    let He = L.ver,
      qr = b ? () => g() ?? He : g,
      O =
        N ??
        (J
          ? Kyl({
              transport: K,
              token: xe,
              ver: He,
              accountEpoch: V,
              expUnixSeconds: K === "sync" ? nt(xe) : L.tokenExp,
              receivedAtMs: jr,
            })
          : void 0);
    if (A.aborted || x()) return X(e, r, n.machineArm, "cancelled", Y);
    let Be = ZZe(h).length + e.inFlightSubscribes.size - 1,
      bt = e.supervisors.get(r),
      zr =
        n.machineArm === !0 &&
        un !== void 0 &&
        bt !== void 0 &&
        !bt.stopped &&
        bt.lastActivityAt > un,
      gn = ZZe(h).length + e.pendingRegistrations;
    if (n.machineArm && !zr && Be >= J0) {
      if (gn >= J0) {
        if (!vr(e, r) || !Eo(e, h))
          return (
            a("artifact_live_subscribe", "watch_cap_reconnect"),
            { outcome: "skipped", reason: "watch_cap_reconnect" }
          );
      }
    } else if (n.mcpWrite && Be >= J0)
      return (a("artifact_live_subscribe", "watch_cap"), X(e, r, n.machineArm, "watch_cap", Y));
    else if (Be >= J0) {
      let w = Be - J0 + 1,
        j = ut(e, h, { forPublish: an });
      if (j.length < w) {
        if (n.machineArm)
          return (
            a("artifact_live_subscribe", "watch_cap_reconnect"),
            { outcome: "skipped", reason: "watch_cap_reconnect" }
          );
        return (a("artifact_live_subscribe", "watch_cap"), X(e, r, n.machineArm, "watch_cap", Y));
      }
      if (gn >= J0)
        Lr(
          e,
          j[0],
          h,
          n.machineArm
            ? {
                why: `this session reached its limit of ${J0} artifact watches and made room for an already-held watch to reconnect`,
                shortReason: tn,
              }
            : void 0,
        );
    }
    e.pendingRegistrations++, (Ce = !0);
    let q = e.supervisors.get(r),
      Yr = q !== void 0 && !q.stopped && q.explicit,
      _t = _ || Yr,
      St = q !== void 0 && !q.stopped,
      bn = St ? q.taskId : void 0,
      Jr = q === void 0,
      Xr = _ && q !== void 0 && !q.explicit,
      _n =
        !n.machineArm &&
        q !== void 0 &&
        q.armedVia === "mcp_write" &&
        W !== "publish" &&
        W !== "mcp_write",
      Sn = _n ? q.autoReactWiring : void 0,
      vn = de !== void 0 && !_r(e, r, mt),
      wn = n.userResumeWiring === !0 && vn && St && q.autoReactWiring?.humanTurnSnapshot === !0,
      vt = e.supervisors.get(r)?.carriedVer,
      wt = vt !== void 0 && vt !== C ? vt : v,
      k = Sr(e, {
        slug: r,
        url: d,
        getKnownVer: g,
        ownPublishes: l,
        context: h,
        explicit: _,
        machineArm: n.machineArm,
        armedVia: W,
        carriedVer: wt ?? L.ver,
        ...(vn && { autoReactWiring: de }),
        humanTurnWiring: ke && !wn,
      });
    if (N === void 0 && k.armedVia !== "mcp_write") c_a(r, He);
    if (N === void 0 && !ht) k.bootedVersion = He;
    let Qr = k.autoReactWiring;
    if (O !== void 0 && O.accountEpoch === le().accountEpoch) {
      if (((k.lease = O), N === void 0 && L.renewable)) k.renewable = !0;
      else if (N === void 0) delete k.renewable;
    } else delete k.lease, delete k.renewable;
    let Zr = k.lastActivityAt;
    if (gt !== void 0 && hn !== void 0)
      k.resumeAnnounce = { onOpen: gt, onGiveUp: hn, wired: de !== void 0 };
    let At =
      W === "resume" && k.armedVia !== "watch" && k.armedVia !== "resume" ? k.armedVia : void 0;
    if (At !== void 0) k.armedVia = "resume";
    k.transport = K;
    let te = !1,
      An = B(),
      yn = !1,
      yt,
      Ke,
      Rn = !1,
      Le,
      ei = new AbortController(),
      Q = ie ? void 0 : e.pendingInFlightWiring.get(r);
    if (!ie) e.pendingInFlightWiring.delete(r);
    let fe = de ?? Q?.wiring,
      ti =
        Q?.wiring.humanTurnSnapshot === !0 &&
        (mt?.humanTurnSnapshot !== !0 || Q.wiring.context !== mt.context);
    if (Q !== void 0 && (de === void 0 || ti) && Q.stopGeneration === BSe(r)) {
      let w = e.supervisors.get(r);
      if (w !== void 0 && !w.stopped)
        w.autoReactWiring = Ae(
          w.autoReactWiring,
          { ...Q.wiring, title: Q.wiring.title ?? w.autoReactWiring?.title },
          Q.wiring.humanTurnSnapshot === !0,
        );
    }
    let kn = n.freshPublishWiring === !0 || Q?.freshPublishWiring === !0;
    if (Q?.freshPublishWiring === !0) (Ee = Q.scanGeneration), (Ne = Q.stopGeneration);
    let Z = n.userResumeWiring === !0,
      ni = ke || fe?.humanTurnSnapshot === !0,
      Rt = () => e.supervisors.get(r)?.autoReactWiring?.title ?? fe?.title,
      I =
        fe === void 0 || !fe.commentVerbsInSchema
          ? void 0
          : {
              env: yi(),
              tool: fe.tool,
              context: fe.context,
              ...(fe.publishTranscript !== void 0 && { publishTranscript: fe.publishTranscript }),
              getWiring: () => {
                let w = e.supervisors.get(r)?.autoReactWiring;
                return w?.humanTurnSnapshot === !0 || !ni ? w : void 0;
              },
              abort: ei,
              getTitle: Rt,
              onReadRefused: () => {
                lo(e, r);
              },
              notify: (w) => {
                if ("coalesce" in w) {
                  jyl({
                    queue: Xi,
                    slug: r,
                    family: w.coalesce.family,
                    artifactName: w.coalesce.artifactName,
                    threadId: w.coalesce.threadId,
                    detail: w.detail,
                    mergeDetails: "append",
                    ownGesture: w.ownGesture === !0,
                  });
                  return;
                }
                sc({
                  value: ca({
                    taskType: "artifact-auto-react",
                    summary: pn(w.summary),
                    body: `
${pn(w.detail)}`,
                  }),
                  mode: "task-notification",
                  origin: {
                    kind: "task-notification",
                    source: "artifact-auto-react",
                    slug: r,
                    displayName: dOt(Rt, d),
                  },
                  uuid: HKr(w.handOff, w.ownGesture === !0 ? r : void 0),
                  ...(w.handOff !== void 0 && { artifactCommentTurn: "handoff" }),
                  agentId: at(),
                });
              },
            };
    k.surfacedVers ??= [];
    let En = k.wake,
      je = po({
        slug: r,
        url: d,
        ownPublishes: l,
        presenceOnly: () => e.supervisors.get(r)?.armedVia === "mcp_write",
        getKnownVer: qr,
        surfacedVers: k.surfacedVers,
        ...(wt !== void 0 && { seedSurfacedVer: wt }),
        onSurfaced: (w) => {
          let j = e.supervisors.get(r);
          if (j && !j.stopped) (j.carriedVer = w), (j.lastActivityAt = Date.now());
        },
        autoReact: I,
      });
    k.wake = je;
    let kt = 0,
      Et,
      ri = N?.opened === !0 ? N : void 0;
    try {
      let w = await sAo(
        {
          ws:
            K === "sync"
              ? {
                  url: Me(r, { commentHint: I !== void 0 && NF() && !OT(r), versionNotices: !0 }),
                  protocols: [et, xe],
                }
              : { url: Kr, protocols: [Ji, xe] },
          ...(K === "sync" && { headers: { "User-Agent": Q3() } }),
          description: Jt(d, _t, k.armedVia),
          timeout_ms: 0,
          persistent: !0,
          quietLifecycle: !0,
          ...(bn !== void 0 && { reuseTaskId: bn }),
          ambient: !0,
          handshakeDeadlineMs: e.rewatchTiming.handshakeDeadlineMs,
          autoReactArmed: I !== void 0,
          autoReactSlug: I !== void 0 ? r : void 0,
          frameLive: { slug: r, explicit: _t, watchedSince: k.watchedSince, armedVia: k.armedVia },
          transform:
            K === "sync"
              ? go(je, r, {
                  onTokenRefresh: (H, U) => {
                    if (O !== void 0 && ed(me(O.token), me(H)))
                      Vyl(O, { token: H, expUnixSeconds: U, receivedAtMs: Date.now() });
                  },
                  onExpiryAnnounced: () => {
                    Rn = !0;
                  },
                  onCommentHint: (H, U) => {
                    let We = Et;
                    Et = void 0;
                    let be = H && We !== void 0 && mgl(r, We, U);
                    c("artifact_live_subscribe", {
                      comment_hint: !0,
                      comments_empty: H,
                      seed_parked: We !== void 0,
                      seed_skipped: be,
                      sync_transport: !0,
                    });
                  },
                })
              : mo(je),
          keepalive:
            K === "sync"
              ? {
                  openFrames: [],
                  frame: y({ kind: "ping", slug: r }),
                  intervalMs: le().presence.timing.keepaliveMs,
                  sendEveryMs: () => ot(e, le().presence.timing.keepaliveMs),
                  deadlineMs:
                    le().presence.timing.keepaliveDeadlineMs ??
                    Kt(le().presence.timing.keepaliveMs),
                }
              : { openFrames: ["ping", "hb"], frame: "ping", intervalMs: Qi },
          onSender: (H) => {
            if (K === "sync") {
              (Ke = (U) => H(Ut(r, U))), Qe(e, `watch:${r}`, Ke);
              return;
            }
            (yt = H), Bn(e, r, H);
          },
          onSenderClosed: () => {
            if (Ke !== void 0) Ze(e, `watch:${r}`, Ke);
            if (yt !== void 0) Kn(e, r, yt);
          },
          onLifecycle: (H, U, We) => {
            if (H === "open") {
              (te = !0),
                (k.lastFailure = void 0),
                (Le = {
                  stalledSince: k.stalledSince,
                  lastStalledAt: k.lastStalledAt,
                  stallOutAfterMs: k.stallOutAfterMs,
                }),
                (k.stalledSince = void 0),
                (k.lastStalledAt = void 0),
                (k.stallOutAfterMs = void 0);
              let Ie = k.spreadReconnect === !0;
              if (((k.spreadReconnect = void 0), (kt = Date.now()), O !== void 0)) O.opened = !0;
              if (E !== void 0 && A.aborted && R.isStopped(r) && k.taskId !== void 0) {
                rL(k.taskId, h.taskRegistry, { quiet: !0 }),
                  ee(e, r),
                  a("artifact_live_subscribe", "stop_latched");
                return;
              }
              let Oe = e.supervisors.get(r);
              if (Oe !== void 0 && !Oe.stopped)
                if (K === "sync") _rd(r);
                else cr({ slug: r, url: d, context: h });
              c("artifact_live_subscribe", {
                armed: !0,
                ...(K === "sync" && { sync_transport: !0 }),
                ...(_t && { explicit: !0 }),
                ...(N !== void 0 && {
                  token_reused: !0,
                  lease_remaining_min: Math.max(0, Math.floor((N.expMs - kt) / 60000)),
                }),
                ...(ht && { token_renewed: !0 }),
              });
              let xn = I !== void 0 && le().wakes.scanGeneration !== Ee,
                oi = BSe(r) !== Ne,
                { wakes: ae } = le(),
                si =
                  ae.liftedAtScanGeneration.get(r) === ae.scanGeneration ||
                  ae.humanTurnAtScanGeneration === ae.scanGeneration;
              if (xn && !si && !OT(r) && NF())
                yhn(r),
                  USe(1, [], { catchUp: !1, nameChordGesture: !ye(), passive: !ye() }),
                  eet({ flush: !0 });
              if (E !== void 0 && !A.aborted) R.clearByApprovedRewatch(r, E);
              if (I !== void 0) cet(r).lastWakeArgs = { slug: r, url: d, ...I };
              let Ln = Z && P();
              if (Z && I !== void 0 && !A.aborted && !Ln && Ve()) {
                let G = e.supervisors.get(r)?.autoReactWiring;
                lt(r, { title: G?.title, storageV5: G?.context.storageV5 });
              }
              if (I !== void 0 && A.aborted);
              else if (I !== void 0)
                if (!Z && bC(r) && !Hmt(r) && ae.humanTurnAtScanGeneration === ae.scanGeneration)
                  Lwr(r),
                    ae.liftedAtScanGeneration.set(r, ae.scanGeneration),
                    y5(e, r),
                    I4e({ slug: r, url: d, ...I, seed: !1 });
                else if (OT(r) && (xn || oi || Ln || !(kn || Z)));
                else if (OT(r)) {
                  let G = bC(r),
                    ue = Oee(r);
                  if (NF() && (Z || !G || ue))
                    BG(r),
                      _8e(r),
                      I.notify({
                        summary: (Z ? $Ds : eDl)(dOt(I.getTitle, d)),
                        detail: `Auto-replies on artifact ${d} were ${Z ? "resumed by a resume_replies request" : "re-enabled by this publish"} \u2014 they had been ${ue ? "handed to another session of this conversation that resumed it or published there" : G ? "paused when the user interrupted the session (Ctrl+C or Stop) and the watch had since dropped" : "stopped when their live-updates task was killed"}. ${G && !ue ? Yt : eo}`,
                      });
                  if (!G || ue) hAo(r);
                  h_l(r), Hgl(r), Lwr(r), y5(e, r), I4e({ slug: r, url: d, ...I, seed: !0 });
                } else {
                  if (ae.pendingResumeDisclosure.delete(r))
                    BG(r),
                      _8e(r),
                      I.notify({
                        summary: $Ds(dOt(I.getTitle, d)),
                        detail: `Auto-replies on artifact ${d} were resumed by a resume_replies request \u2014 they had been paused when the user interrupted the session (Ctrl+C or Stop); the watch has now connected. ${Yt}`,
                      });
                  if (
                    (I4e({
                      slug: r,
                      url: d,
                      ...I,
                      seed: !0,
                      ...(n.pickUpRecentSummons === !0 &&
                        n.machineArm !== !0 && { pickUpRecentSummons: !0 }),
                      ...(n.machineArm === !0 && Ie && a8e() && { deferMs: Yyl(e.rewatchTiming) }),
                    }),
                    K === "sync")
                  ) {
                    let G = cet(r);
                    Et = { kickCount: G.kickCount, cancelGeneration: G.cancelGeneration };
                  }
                }
              let ze = e.supervisors.get(r),
                Wt = ze?.resumeAnnounce;
              if (ze !== void 0 && Wt !== void 0) {
                ze.resumeAnnounce = void 0;
                let { autoReact: G } = le(),
                  ue = I !== void 0 && !IT(r) && !G.userDisarmed && G.enabledMemo === !0;
                if (
                  !A.aborted &&
                  !ze.stopped &&
                  !R.isStopped(r) &&
                  (ue || (!Wt.wired && I === void 0))
                )
                  Wt.onOpen();
              }
              if (
                I !== void 0 &&
                (kn || Z || _) &&
                !yn &&
                !A.aborted &&
                !R.isStopped(r) &&
                !IT(r) &&
                !le().autoReact.userDisarmed &&
                le().autoReact.wakeEnabledMemo === !0
              ) {
                yn = !0;
                let G = Ogl([r], Date.now());
                (async () => {
                  let ue = await import("/$bunfs/root/chunk-y9e42xht.js"),
                    Ye = await import("/$bunfs/root/chunk-ghd84ase.js"),
                    Je = await Iqt({
                      records: await ue.listRegisteredSessionRecords(),
                      sessionId: An,
                      selfPid: process.pid,
                      isRunning: Ye.isProcessRunning,
                      isSameProcess: Ye.provenSameProcessAsync,
                    });
                  if (Je.verdict !== "live") {
                    G.end();
                    return;
                  }
                  let { requestReplyTakeover: ai } = await import("/$bunfs/root/chunk-6n9m118w.js"),
                    It = (
                      await ai({
                        holders: [Je.holder, ...Je.otherHolders],
                        holdersIncomplete: Je.unproven === !0,
                        conversationId: An,
                        slugs: [r],
                        reason: "claim",
                        alreadyReplying: !0,
                        claim: G,
                      })
                    ).yielded.has(r),
                    Wn = !It && G.lost.has(r),
                    Xe = dOt(() => Rt(), d);
                  sc({
                    value: ca({
                      taskType: pV,
                      summary: pn(
                        It
                          ? `Another session of this conversation handed its replies on ${Xe} to this one`
                          : Wn
                            ? `This session handed its replies on ${Xe} to another session of this conversation`
                            : `Another session of this conversation is open while replies are armed on ${Xe}`,
                      ),
                      body: `
<event>${pn(It ? `Another live session of this same conversation was also armed to reply to comments on ${d}; it paused its replies at this session's request, so only this session answers them now. Nothing to do; do not stop a watch on your own.` : Wn ? `Another live session of this same conversation claimed the replies to comments on ${d} a moment after this one; this session paused its own at that session's request, so only that session answers them now. Nothing to do \u2014 a publish the user asks for here takes them back; do not republish or stop a watch on your own.` : `Another live session of this same conversation is running. If it is also replying to comments on ${d}, every comment will get a reply from both sessions until one stops. Tell the user; they can end either session's live-updates task in /tasks. Do not stop a watch on your own.`)}</event>`,
                    }),
                    mode: "task-notification",
                    passive: !0,
                    priority: "next",
                    origin: { kind: "task-notification", source: pV, slug: r, displayName: Xe },
                    agentId: at(),
                  });
                })().catch(() => {
                  G.end();
                });
              }
              return;
            }
            let be = te ? Date.now() - kt : 0,
              Tt = !te && uo(U),
              Ct =
                K === "sync"
                  ? U === W2n && (Rn || (O !== void 0 && Date.now() >= O.expMs - Zi))
                  : U === Wyl,
              qe = K === "sync" && ((te && U === W2n && !Ct) || (!te && Tmt(U)?.status === 404)),
              xt = qe || (!te && (Tt || ao(U, We, e.rewatchTiming))),
              Lt = te || xt ? void 0 : ri,
              z = e.supervisors.get(r);
            if (
              qe &&
              te &&
              be < e.rewatchTiming.minUptimeMs &&
              z !== void 0 &&
              z.stalledSince === void 0 &&
              Le?.stalledSince !== void 0
            )
              (z.stalledSince = Le.stalledSince),
                (z.lastStalledAt = Le.lastStalledAt),
                (z.stallOutAfterMs = Le.stallOutAfterMs);
            if (z !== void 0 && K === "sync" && U === G2n && O !== void 0 && z.lease === O)
              delete z.lease;
            if (
              O !== void 0 &&
              z?.lease === O &&
              (!a8e() ||
                (!Tt &&
                  !qe &&
                  !ANi(O, {
                    expired: Ct,
                    refused: Lt !== void 0,
                    healthy: te && be >= e.rewatchTiming.minUptimeMs,
                  })))
            ) {
              if ((delete z.lease, !O.opened)) delete z.renewable;
            }
            if (te)
              a("artifact_live_subscribe", `socket_closed_${U ?? "unknown"}`, {
                chain_spared: le().autoReact.artifacts.get(r)?.scanning === !0,
              });
            else if (Lt !== void 0) a("artifact_live_subscribe", "reuse_connect_failed");
            else {
              let Ie = Tmt(U),
                Oe = {
                  ...(xt && { stalled: !0 }),
                  ...(Tt && { shed: !0 }),
                  ...(Ie !== null && { http_status: Ie.status, cf_mitigated: Ie.cfMitigated }),
                };
              if (Object.keys(Oe).length > 0) m("artifact_live_subscribe", "connect_failed", Oe);
              else m("artifact_live_subscribe", "connect_failed");
            }
            if (z !== void 0 && !z.stopped)
              z.lastFailure = be < e.rewatchTiming.minUptimeMs ? (U ?? "unknown") : void 0;
            Qt(e, r, {
              uptimeMs: qe ? 0 : be,
              ...(U !== void 0 && { closeCode: U }),
              resumeNeverOpened: Z && !te,
              reuseRefused: Lt !== void 0,
              stalled: xt,
              expired: Ct,
            });
          },
        },
        h,
      );
      if ((io(e, k, r, w.data.taskId), Ce)) e.pendingRegistrations--, (Ce = !1);
      let j = e.supervisors.get(r);
      if (j === void 0 || j !== k)
        return (
          rL(w.data.taskId, h.taskRegistry, { quiet: !0 }),
          Zt(e, r, n.machineArm),
          { outcome: "skipped", reason: "cancelled" }
        );
      if (x())
        return (
          rL(w.data.taskId, h.taskRegistry, { quiet: !0 }),
          ee(e, r),
          { outcome: "skipped", reason: "cancelled" }
        );
      if (P()) {
        if (
          (rL(w.data.taskId, h.taskRegistry, { quiet: !0 }),
          a("artifact_live_subscribe", "stop_latched"),
          e.armOutcomes.delete(r),
          Xt(e, r),
          St || k.lastActivityAt !== Zr)
        )
          dt(e, k);
        else ee(e, r);
        return { outcome: "skipped", reason: "stop_latched" };
      }
      let ge = Z && A.aborted;
      if (ge && E !== void 0 && R.isStopped(r))
        return (
          rL(w.data.taskId, h.taskRegistry, { quiet: !0 }),
          ee(e, r),
          { outcome: "skipped", reason: "cancelled" }
        );
      if ((e.armOutcomes.delete(r), Xt(e, r), ge))
        return { outcome: "skipped", reason: "cancelled" };
      if (Z && (le().wakes.scanGeneration !== Ee || BSe(r) !== Ne))
        return { outcome: "skipped", reason: "stopped_again" };
      if (wn && de !== void 0) {
        let H = e.supervisors.get(r);
        if (H === k && !H.stopped && !_r(e, r, Qr))
          H.autoReactWiring = Ae(
            H.autoReactWiring,
            { ...de, title: H.autoReactWiring?.title ?? de.title },
            !0,
          );
      }
      let se = ie ? void 0 : e.pendingInFlightWiring.get(r),
        Tn = OT(r),
        ii = Tn || (I !== void 0 && le().wakes.scanGeneration !== Ee),
        Cn =
          se !== void 0 &&
          se.freshPublishWiring &&
          se.scanGeneration === le().wakes.scanGeneration &&
          se.stopGeneration === BSe(r);
      if (se === void 0 || A.aborted || !(I === void 0 ? !Tn || Cn : !Z && ii && Cn))
        return { outcome: "armed", taskId: w.data.taskId, ...(ie && { degraded: "not_editor" }) };
      e.pendingInFlightWiring.delete(r),
        (Te = se),
        rL(w.data.taskId, h.taskRegistry, { quiet: !0 });
    } catch {
      let w = e.supervisors.get(r);
      if (Jr && w === k && !(w !== void 0 && w.explicit && !_)) ee(e, r);
      else if (Xr && w !== void 0 && w === q) w.explicit = !1;
      if (At !== void 0 && w === k && w.armedVia === "resume") w.armedVia = At;
      else if (_n && w === k && w.armedVia === W && !w.explicit) {
        if (((w.armedVia = "mcp_write"), Sn === void 0)) delete w.autoReactWiring;
        else w.autoReactWiring = Sn;
        y5(e, r);
      }
      if (w !== void 0 && w === k && w.wake === je)
        if (En === void 0) delete w.wake;
        else w.wake = En;
      if (w !== void 0 && gt !== void 0) w.resumeAnnounce = void 0;
      if (O !== void 0 && w?.lease === O && !ANi(O, { expired: !1, refused: !1, healthy: !1 })) {
        if ((delete w.lease, !O.opened)) delete w.renewable;
      }
      return (
        m("artifact_live_subscribe", N !== void 0 ? "reuse_ws_open_error" : "ws_open_error"),
        X(e, r, n.machineArm, "ws_open_error", Y)
      );
    }
  } finally {
    e.inFlightSubscribes.delete(r),
      e.inFlightWiredIntent.delete(r),
      e.retiredInFlightArms.delete(r),
      e.inFlightGenerations.delete(r),
      e.bootingWiredArms.delete(r);
    let x = e.armSettleWaiters.get(r) ?? [];
    e.armSettleWaiters.delete(r);
    for (let J of x)
      try {
        J();
      } catch (V) {
        i(V);
      }
    if ((e.pendingInFlightWiring.delete(r), Ce)) e.pendingRegistrations--, (Ce = !1);
  }
  if (Te === void 0) throw Error("armLiveSubscription: late-park fall-through lost its park");
  return pe(e, {
    ...n,
    machineArm: void 0,
    userResumeWiring: void 0,
    approvedRelatchGen: void 0,
    sessionResume: void 0,
    pickUpRecentSummons: void 0,
    editorGatedWiring: void 0,
    autoReactWiring: Te.wiring,
    freshPublishWiring: Te.freshPublishWiring,
    freshPublish: n.freshPublish === !0 || Te.freshPublishWiring,
  });
}
function Dr(e, n, r, d) {
  $Ce(e.armOutcomes, n, { outcome: r, reason: d, at: Date.now() }, p0s);
}
function Oo(e, n, r, d, g) {
  if (r || e.handoffGeneration !== g.handoffGen || e.retiredInFlightArms.has(n)) return;
  let l = e.supervisors.get(n);
  if (l !== void 0 && !l.stopped && l.timer !== void 0) {
    if (d !== "cancelled") l.lastFailure = d;
    return;
  }
  if (e.armOutcomes.has(n)) return;
  let h = le().durable.stopLatches.isStopped(n);
  if (!h) Dr(e, n, "failed", d);
  if (g.announce && d !== "cancelled" && !h) Uo(e, n, g, d);
}
var Fr = "artifact not found",
  Mo = "there is nothing to retry unless the artifact is shared with the user again",
  Vr = "other organization",
  Nr = "public, outside your organization",
  Po = `there is nothing to retry until ${tPe}`,
  Do = "there is nothing to retry: read it instead",
  ft =
    "it will not come back on its own \u2014 watch it again only if the user asks or your current task still depends on its republishes",
  Fo = "watch it again when you next work on this artifact",
  Vo = "there is nothing to re-watch while live updates are switched off";
function No(e) {
  switch (e) {
    case "not_found":
    case "other_org":
    case "public_outside_org":
      return { advice: lOt(e) };
    case "flag_off":
      return { advice: Vo, passive: !0 };
    default:
      return { advice: ft, passive: !0 };
  }
}
function lOt(e) {
  switch (e) {
    case "not_found":
    case Fr:
      return Mo;
    case "other_org":
    case Vr:
      return Po;
    case "public_outside_org":
    case Nr:
      return Do;
    case Ur:
    case Gr:
    case Hr:
    case tn:
      return ft;
    default:
      return;
  }
}
var Ur = "connection lost",
  Gr = "no live credential",
  Hr = "could not reconnect",
  tn = "made room for another watch",
  nn = {
    boot_failed: "could not connect",
    ws_open_error: "could not connect",
    sync_unavailable: "could not connect",
    not_found: Fr,
    other_org: Vr,
    public_outside_org: Nr,
    no_subscription_token: Gr,
    watch_cap: "watch limit reached",
  };
function Xt(e, n) {
  h0s(e.announcedArmFailures, n), _Sr(n);
}
function _Sr(e) {
  XS(
    (n) =>
      n.origin?.kind === "task-notification" &&
      n.origin.source === pV &&
      n.origin.slug === e &&
      (n.origin.armFailed === !0 || n.origin.watchEnded === !0),
  );
}
function Uo(e, n, r, d) {
  if (!J5n(e.announcedArmFailures, `${n}:${d}`, rIr)) return;
  let g = aOt(d) ?? d,
    l = lOt(d) ?? (le().builtInArtifactHiddenForMcp ? void 0 : m0s);
  rn({
    slug: n,
    artifactName: dOt(r.getTitle, r.url),
    shortReason: nn[d] ?? "not armed",
    event: `The live subscription for ${r.url} did not arm \u2014 ${g}. This session is NOT watching it and does not keep track of new versions of it; ${l === void 0 ? "do not claim to be watching it" : `${l}, and do not claim to be watching it meanwhile`}.`,
  });
}
function rn(e) {
  sc({
    value: ca({
      taskType: pV,
      summary: pn(iDl(e.artifactName, e.shortReason)),
      body: `
<event>${pn(e.event)}</event>`,
    }),
    mode: "task-notification",
    priority: "next",
    ...(e.passive && { passive: !0 }),
    origin: {
      kind: "task-notification",
      source: pV,
      slug: e.slug,
      displayName: e.artifactName,
      armFailed: !0,
    },
    agentId: at(),
  });
}
function B0i(e) {
  let { slug: n, url: r, claudeDoc: d, settlement: g } = e;
  if (g.settled === "registered") {
    if ((_Sr(n), d && le().durable.rows.get(n)?.events.includes("comment") === !1))
      SSr(n, r, "comment events unsupported");
    return;
  }
  if (g.settled !== "unregistered") return;
  let { reason: l, detail: h, serverMessage: b, refusedByFrame: v } = g,
    _ = WKo(),
    A = _ ? null : Xks(l),
    C = pSr(l, b, _);
  if (d) {
    SSr(
      n,
      r,
      h === void 0 ? l : `${l}: ${h}`,
      v ? void 0 : `${C}${A === null ? "" : ` To try again, ${A}.`}`,
    );
    return;
  }
  if (!Ot(n, l)) return;
  let D = `This session will NOT be woken when ${xP() ? "it is republished or a comment on it is sent to Claude" : "it is republished"}`;
  rn({
    slug: n,
    artifactName: dOt(e.getTitle, r),
    shortReason: "wake subscription not registered",
    event: `The durable wake subscription for ${r} was not registered (${l}${h !== void 0 ? `: ${h}` : ""}) \u2014 ${C} ${D}${A === null ? "" : `; ${A}`} \u2014 do not claim to be subscribed to it meanwhile.`,
  });
}
function SSr(e, n, r, d) {
  if (!Ot(e, "claude_doc")) return;
  rn({
    slug: e,
    artifactName: n,
    shortReason: "comment wake not registered",
    event: `No comment wake was registered for the Claude Doc ${n} (${r}).${d === void 0 ? "" : ` ${d}`} An @Claude comment sent from the pane beside this conversation can still arrive here as a message; one sent from anywhere else may go to another Claude. To see them, read the doc's comments yourself with the Claude Docs connector's \`${EQr}\`, and do not claim to be subscribed to it.`,
    passive: !0,
  });
}
function j0i(e) {
  return e.connected && !V2n(e.taskId);
}
function W0i(e, n) {
  let r = le().live,
    d = new Set();
  for (let _ of Object.values(e.taskRegistry.all()))
    if (qX(_) && _.status === "running" && _.frameLive !== void 0) d.add(_.frameLive.slug);
  let g = le().durable.stopLatches,
    l = (_) => (n === void 0 || _ === n) && !d.has(_) && !g.isStopped(_),
    h = new Set(Zks(e, n).map((_) => _.slug)),
    b = [],
    v = new Set();
  for (let _ of r.inFlightSubscribes) {
    if (
      !l(_) ||
      (r.inFlightGenerations.get(_) ?? r.handoffGeneration) !== r.handoffGeneration ||
      r.retiredInFlightArms.has(_)
    )
      continue;
    v.add(_);
    let A = r.supervisors.get(_),
      C = A !== void 0 && !A.stopped ? A : void 0;
    b.push({
      slug: _,
      state: "arming",
      reconnect: C?.taskId !== void 0,
      failures: C?.consecutiveFailures ?? 0,
      ...(C?.lastFailure !== void 0 && { lastFailure: C.lastFailure }),
    });
  }
  for (let _ of r.supervisors.values()) {
    if (!l(_.slug) || v.has(_.slug) || _.stopped || _.timer === void 0) continue;
    if ((v.add(_.slug), h.has(_.slug))) continue;
    b.push({
      slug: _.slug,
      state: "backing_off",
      failures: _.consecutiveFailures,
      maxFailures: r.rewatchTiming.maxConsecutiveFailures,
      nextAt: _.nextRewatchAt ?? Date.now(),
      ...(_.lastFailure !== void 0 && { lastFailure: _.lastFailure }),
    });
  }
  for (let [_, A] of r.armOutcomes) {
    if (!l(_) || v.has(_)) continue;
    b.push({ slug: _, state: A.outcome, reason: A.reason, at: A.at });
  }
  return b;
}
export {
  Vmn,
  uSr,
  qks,
  fSr,
  S2n,
  k0i,
  jhl,
  Yks,
  pSr,
  v0i,
  E0i,
  Xks,
  Whl,
  Ghl,
  T0i,
  A0i,
  mSr,
  zhl,
  C0i,
  hSr,
  Jks,
  tAo,
  nAo,
  QZe,
  Qks,
  ZZe,
  Zks,
  R0i,
  x0i,
  P0i,
  O0i,
  I0i,
  M0i,
  evs,
  D0i,
  L0i,
  oAo,
  H0i,
  VGd,
  N0i,
  gSr,
  tvs,
  F0i,
  vmt,
  w2n,
  $0i,
  ySr,
  b2n,
  nvs,
  ovs,
  rvs,
  svs,
  aOt,
  rAo,
  U0i,
  ivs,
  lOt,
  _Sr,
  B0i,
  SSr,
  j0i,
  W0i,
};
