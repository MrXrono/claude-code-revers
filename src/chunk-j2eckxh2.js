// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Iw } from "/$bunfs/root/chunk-2f28sjd2.js";
import { g5o } from "/$bunfs/root/chunk-wmezjsmf.js";
import { Bn } from "/$bunfs/root/chunk-ttrycs6v.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { mge } from "/$bunfs/root/chunk-59ea3dz5.js";
import { w_t, n7n, M8t } from "/$bunfs/root/chunk-x1s1f3cm.js";
import { GCn } from "/$bunfs/root/chunk-217f8hwb.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var $1s = "Remote Control";
function NQi(e) {
  return w_t(e) ? "cloud" : $1s;
}
var M = 300000,
  oNr = 5000;
class E {
  listed = void 0;
  inFlight = void 0;
  record(e, n, r) {
    this.listed = { at: Date.now(), listed: e, identityKey: n, truncated: r };
  }
  forget() {
    this.listed = void 0;
  }
  begin(e) {
    this.inFlight = e;
  }
  settle(e) {
    if (this.inFlight === e) this.inFlight = void 0;
  }
}
var D = new Ue(() => new E());
async function pvn(e = { refresh: !0 }) {
  {
    let { primePeerIdentityOwner: n } = import.meta.require("/$bunfs/root/chunk-8er4vqft.js");
    await n(e);
  }
}
function C() {
  let { getPeerBridgeIdentity: e } = import.meta.require("/$bunfs/root/chunk-8er4vqft.js"),
    n = e();
  return n?.live ? n.key : null;
}
async function SFo(e, n) {
  {
    let r = C();
    if (!r) return { rows: [], failed: !1, identityKey: null };
    let i = D.of(e),
      l = i.inFlight;
    if (l !== void 0 && l.identityKey === r) return l.promise;
    let { listBridgePeerSessions: o } = import.meta.require("/$bunfs/root/chunk-9mn4fav1.js"),
      u = { record: void 0 },
      p = Date.now(),
      g = (async () => {
        try {
          let y = { failed: !1, truncated: !1 },
            h;
          try {
            h = await o(y, n);
          } catch (_) {
            return (
              t(`[bridge:population] fetch threw: ${d(_)} \u2014 treated as failed`, {
                level: "warn",
              }),
              { rows: [], failed: !0, identityKey: r }
            );
          }
          return (
            t(
              `[bridge:population] fetched ${h.length} rows in ${Date.now() - p}ms${y.failed ? " (FAILED \u2014 not recordable)" : ""}${y.truncated ? " (truncated at page budget)" : ""}`,
            ),
            { rows: h, failed: y.failed, ...(y.truncated && { truncated: !0 }), identityKey: r }
          );
        } finally {
          i.settle(u.record);
        }
      })();
    return ((u.record = { identityKey: r, promise: g }), i.begin(u.record), g);
  }
  return { rows: [], failed: !1, identityKey: null };
}
function rNr(e) {
  {
    let n = C();
    return n !== null && e.identityKey === n;
  }
  return !1;
}
function Z9n(e, n, r) {
  {
    let i = C();
    if (!i) return;
    if (n.identityKey !== i) {
      t(
        "[bridge:population] walk ran under a previous identity \u2014 ignoring its outcome for the current one",
      );
      return;
    }
    let l = D.of(e);
    if (n.failed) {
      let o = l.listed;
      if (o !== void 0 && o.identityKey === i)
        l.forget(),
          t(
            "[bridge:population] failed walk \u2014 cleared the printed set (going cold, never sticky)",
          );
      return;
    }
    l.record(r, i, n.truncated === !0),
      t(`[bridge:population] recorded ${r.length} bridge rows (cloud-deduped)`);
  }
}
function sNr(e, n) {
  {
    let r = C();
    if (!r || n.identityKey !== r) return;
    let i = D.of(e),
      l = i.listed;
    if (l !== void 0 && l.identityKey === r)
      i.forget(),
        t("[bridge:population] forgot the recorded set (an unrecordable listing superseded it)");
  }
}
function wFo(e) {
  return FQi(e)?.rows;
}
function FQi(e) {
  {
    let n = C(),
      r = D.of(e).listed;
    if (!n || r === void 0 || r.identityKey !== n) return;
    let i = Date.now() - r.at;
    if (i >= 0 && i < M)
      return (
        t(`[bridge:population] warm recorded set: ${r.listed.length} rows (age ${i}ms)`),
        { rows: r.listed, truncated: r.truncated, recent: i < oNr }
      );
  }
  return;
}
function $Qi(e, n, r) {
  let i = n7n(n),
    l = new Set(r.filter((o) => !M8t(n, o.id)).map((o) => Bn(o.id)));
  return e.filter((o) => {
    let u = Bn(o.id);
    return !i.has(u) && !l.has(u);
  });
}
function e7n(e, n) {
  return $Qi(e, [], s.CLAUDE_CODE_REMOTE === !0 ? n : n.filter((r) => !r.remoteControl));
}
function mvn(e) {
  return e === "timeout" || e === "fetch_failed";
}
var k = 30000,
  R = 5000,
  U = 1000,
  x = 3600000,
  L = 10,
  N = 120000,
  A = 5000,
  q = 60000,
  K = 600000;
class F {
  memo = void 0;
  inFlight = void 0;
  refused = void 0;
  rereadAfterMiss = { at: 0, wait: 0 };
  requests = [];
  lastReadRequests = 1;
  failed = void 0;
  record(e, n, r) {
    if (r !== P()) return;
    this.memo = { at: Date.now(), sessions: e, truncated: n, credential: r };
  }
  requestsLeft() {
    return (
      (this.requests = this.requests.filter((e) => Math.abs(Date.now() - e) < 60000)),
      L - this.requests.length
    );
  }
  begin(e, n) {
    this.inFlight = { promise: e, credential: n };
  }
  settle(e) {
    if (this.inFlight?.promise === e) this.inFlight = void 0;
  }
  warm(e) {
    let n = this.memo;
    if (n === void 0 || n.credential !== e) return;
    let r = Date.now() - n.at;
    return r >= 0 && r < k ? n : void 0;
  }
}
function P() {
  let { walkCredentialKey: e } = import.meta.require("/$bunfs/root/chunk-8er4vqft.js");
  return e();
}
var iNr = new Ue(() => new F());
async function qLt(e, n, r) {
  let i = await H(e, n, r),
    l = j(i.sessions);
  if (l.length === i.sessions.length) return i;
  let o = new Set(l),
    u = i.sessions.filter((p) => !o.has(p));
  return { ...i, sessions: l, withheldIds: u.map((p) => p.id) };
}
function j(e) {
  {
    if (s.CLAUDE_CODE_REMOTE === !0) return e;
    let { getPeerBridgeIdentity: n, isOwnMirror: r } = import.meta.require(
        "/$bunfs/root/chunk-8er4vqft.js",
      ),
      { mayListRemoteControlPeers: i } = import.meta.require("/$bunfs/root/chunk-vw83e3p5.js"),
      l = e.some((o) => o.remoteControl) && !n()?.live && i();
    return e.filter((o) => !o.remoteControl || (l && !r(o)));
  }
  return e;
}
async function H(e, n, r) {
  {
    let { hasCloudPeerAccess: i } = import.meta.require("/$bunfs/root/chunk-vw83e3p5.js");
    if (!i()) return { sessions: [], unavailable: "gate_off" };
    let { walkCcrSessionList: l } = import.meta.require("/$bunfs/root/chunk-cxpy733t.js"),
      o = iNr.of(e),
      u = P(),
      p = o.warm(u),
      g = p && { sessions: p.sessions, unavailable: void 0, ...(p.truncated && { truncated: !0 }) };
    if (g && !(r === "recent" && UQi(e))) return g;
    let { memo: y, refused: h, failed: _ } = o;
    if (h?.credential === u && Math.abs(Date.now() - h.at) < K)
      return g ?? { sessions: [], unavailable: "gate_off" };
    let { getPeerBridgeIdentity: B } = import.meta.require("/$bunfs/root/chunk-8er4vqft.js"),
      f =
        y?.credential === u
          ? { sessions: y.sessions, unavailable: void 0, ...(y.truncated && { truncated: !0 }) }
          : void 0,
      S = f ?? { sessions: [], unavailable: "gate_off" },
      b = g;
    if ((r === "first-send" || r === "repeat-send" || r === "no-fetch") && !B()?.live) {
      if (r === "repeat-send") return S;
      if (((b = { ...S, truncated: !0 }), r === "no-fetch")) return f ? b : S;
    }
    if (_?.credential === u && mge() && Math.abs(Date.now() - _.at) < _.wait)
      return b ?? { sessions: [], unavailable: "fetch_failed" };
    let v = o.inFlight;
    if (v?.credential !== u && o.requestsLeft() < o.lastReadRequests)
      return (
        b ??
        (f && y && !_ && Math.abs(Date.now() - y.at) < N
          ? { ...f, truncated: !0 }
          : { sessions: [], unavailable: "fetch_failed" })
      );
    let O = v !== void 0 && v.credential === u ? v.promise : W(o, l, u, n),
      I = await ue(O, b ? U : R);
    if (b && (!I || I.unavailable !== void 0) && u === P()) return b;
    if (I === void 0)
      return (
        t(
          `[agents:cloud] session list not ready within ${R}ms \u2014 not searched this call, disclosing`,
          { level: "warn" },
        ),
        { sessions: [], unavailable: "timeout" }
      );
    if (u !== P())
      return (
        t(
          "[agents:cloud] session list walk ran under a superseded credential \u2014 not served, disclosing",
          { level: "warn" },
        ),
        { sessions: [], unavailable: "fetch_failed" }
      );
    return I;
  }
  return { sessions: [], unavailable: void 0 };
}
function W(e, n, r, i) {
  let l = s.CLAUDE_CODE_REMOTE === !0,
    o = l ? Bn(s.CLAUDE_CODE_REMOTE_SESSION_ID ?? "") : "";
  if (o === "") {
    let { getPeerBridgeIdentity: p } = import.meta.require("/$bunfs/root/chunk-8er4vqft.js"),
      g = p()?.bridgeSessionId;
    o = typeof g === "string" ? Bn(g) : "";
  }
  let u = (async () => {
    let p,
      g = { truncated: !1, pages: 0 },
      y = Date.now();
    try {
      p = await n({
        status: g,
        throwOnError: !0,
        exhaustive: !0,
        includeBridgeKind: !0,
        keepUntitledSince: mge() ? Date.now() - x : void 0,
        statuses: ["active", "paused"],
        pageSize: 200,
        takeRequest: () => e.requestsLeft() > 0 && e.requests.push(Date.now()) > 0,
        requestReason: "agent_resolver",
        credentials: i,
      });
    } catch (f) {
      t(
        `[agents:cloud] session list threw: ${f instanceof TypeError ? "malformed session-list response \u2014 " : ""}${g5o(f)}`,
        { level: "error" },
      );
      let S = { duration_ms: Date.now() - y };
      if (!l && g5o(f).endsWith("OAuth token lacks a scope this endpoint accepts"))
        return (
          (e.refused = { credential: r, at: Date.now() }),
          a("send_message_cloud_list", "scope_refused", S),
          { sessions: [], unavailable: "gate_off" }
        );
      m("send_message_cloud_list", "fetch_failed", S);
      let b = e.failed;
      return (
        (e.failed = {
          credential: r,
          at: Date.now(),
          wait: b?.credential === r ? Math.min(2 * b.wait || A, q) : 0,
        }),
        { sessions: [], unavailable: "fetch_failed" }
      );
    }
    (e.failed = void 0),
      (e.lastReadRequests = g.truncated ? L : g.pages),
      c("send_message_cloud_list", {
        duration_ms: Date.now() - y,
        page_count: g.pages,
        search_truncated: g.truncated,
      });
    let h = !1;
    if (l) {
      let { isRemoteControlPeerUnreachableFromHere: f } = import.meta.require(
        "/$bunfs/root/chunk-8vyq22aw.js",
      );
      h = f();
    }
    let B = (o === "" ? p : p.filter((f) => Bn(f.id) !== o)).map((f) => {
      let S = Date.parse(f.last_event_at ?? f.created_at ?? "");
      return {
        id: f.id,
        title: f.title ?? null,
        lastActive: Number.isNaN(S) ? void 0 : S,
        workerStatus:
          f.worker_status === "running" ||
          f.worker_status === "idle" ||
          f.worker_status === "requires_action"
            ? f.worker_status
            : void 0,
        remoteControl: f.environment_kind === "bridge",
        unreachableFromHere: h && f.environment_kind === "bridge",
        ...GCn(f.external_metadata),
        ...(f.environment_kind === "bridge" &&
          f.connection_status === "disconnected" && { offline: !0 }),
      };
    });
    return (
      e.record(B, g.truncated, r),
      { sessions: B, unavailable: void 0, ...(g.truncated && { truncated: !0 }) }
    );
  })();
  return (e.begin(u, r), u.finally(() => e.settle(u)), u);
}
function UQi(e) {
  let n = iNr.of(e).memo?.at;
  return d3e(e) !== void 0 && n !== void 0 && Date.now() - n >= oNr;
}
function d3e(e) {
  {
    let { hasCloudPeerAccess: n } = import.meta.require("/$bunfs/root/chunk-vw83e3p5.js");
    if (!n()) return;
    let r = iNr.of(e).warm(P());
    return r && j(r.sessions);
  }
  return;
}
function bFo(e, n, r, i) {
  try {
    let l = d3e(e)?.find((p) => Bn(p.id) === Bn(n));
    if (!l?.unreachableFromHere) return;
    let { formatUnreachableElevatedRefusal: o } = import.meta.require(
        "/$bunfs/root/chunk-8vyq22aw.js",
      ),
      u;
    try {
      u = l.acceptsPeerMessages === !1 ? void 0 : i?.();
    } catch {
      u = void 0;
    }
    return o(r, u === void 0 ? void 0 : { sendTool: u, sessionId: l.id });
  } catch (l) {
    t(
      `[agents:cloud] warm unreachable lookup failed (${Iw(d(l))}) \u2014 treating as not known unreachable`,
      { level: "warn" },
    );
    return;
  }
}
var kFo = "can't receive cross-session messages (off in that session)";
function k1l(e, n, r) {
  try {
    let i = Bn(n);
    if (
      !(
        d3e(e)?.some((o) => Bn(o.id) === i && o.acceptsPeerMessages === !1) === !0 ||
        wFo(e)?.some((o) => Bn(o.id) === i && o.acceptsPeerMessages === !1) === !0
      )
    )
      return;
    return `Not sent: '${r}' ${kFo} \u2014 its Claude would never see the message. That session is set not to accept cross-session messages (the feature is off on its platform, or a setting or policy there refuses them); reach that machine another way, or ask its user to enable it (listings refresh within a few minutes \u2014 re-run ListAgents after they do).`;
  } catch (i) {
    t(`[agents:cloud] warm cannot-receive lookup failed (${Iw(d(i))}) \u2014 treating as unknown`, {
      level: "warn",
    });
    return;
  }
}
function v1l(e, n) {
  try {
    let r = Bn(n);
    return (
      d3e(e)?.some((i) => Bn(i.id) === r && i.remoteControl) === !0 ||
      wFo(e)?.some((i) => Bn(i.id) === r && !w_t(i)) === !0
    );
  } catch {
    return !1;
  }
}
function aNr(e, n) {
  try {
    let r = Bn(n),
      i = d3e(e)?.find((o) => Bn(o.id) === r),
      l = wFo(e)?.find((o) => Bn(o.id) === r);
    if ((i !== void 0 && !i.remoteControl) || (l !== void 0 && w_t(l))) return !1;
    if (l?.inboundReportUnavailable && i?.acceptsPeerMessages === void 0) return !1;
    return !(i?.acceptsPeerMessages === !0 || l?.acceptsPeerMessages === !0);
  } catch (r) {
    return (
      t(
        `[agents:cloud] warm inbound-report lookup failed (${Iw(d(r))}) \u2014 treating as unreported`,
        { level: "warn" },
      ),
      !0
    );
  }
}
export {
  $1s,
  NQi,
  oNr,
  pvn,
  SFo,
  rNr,
  Z9n,
  sNr,
  wFo,
  FQi,
  $Qi,
  e7n,
  mvn,
  iNr,
  qLt,
  UQi,
  d3e,
  bFo,
  kFo,
  k1l,
  v1l,
  aNr,
};
