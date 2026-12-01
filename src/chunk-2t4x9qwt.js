// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Zk, _Fe } from "/$bunfs/root/chunk-jq8mffvc.js";
import { B, at, Pm } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Er, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ut, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { ex } from "/$bunfs/root/chunk-km97xqf9.js";
import { sA } from "/$bunfs/root/chunk-dbp7h2th.js";
import { udi } from "/$bunfs/root/chunk-92yg74mg.js";
import { ge, _m } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ro } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { jf, J3e } from "/$bunfs/root/chunk-2bmszkt7.js";
import { __ } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { yl } from "/$bunfs/root/chunk-59ea3dz5.js";
import { M$s } from "/$bunfs/root/chunk-80fdvzwc.js";
import { So } from "/$bunfs/root/chunk-canq8wx5.js";
import { oT } from "/$bunfs/root/chunk-bky4p69x.js";
import { $3 } from "/$bunfs/root/chunk-g094wmcq.js";
function Yzn() {
  return S("tengu_harbor_kite_mode_emit", !0);
}
var L = 300,
  W = 120000;
function Vpl(e, n) {
  let { servedDelivery: o } = So().inbound;
  o.set(e, {
    at: Date.now(),
    word: o.has(e)
      ? void 0
      : n === "PEER_DELIVERY_OWN_SESSION"
        ? "own-session"
        : n === "PEER_DELIVERY_OWN_SESSION_ALLOWED"
          ? "own-session-allowed"
          : void 0,
  });
  let [s] = o.keys();
  if (o.size > L && s !== void 0) o.delete(s);
}
function A(e) {
  if (e === void 0) return;
  let { servedDelivery: n } = So().inbound,
    o = n.get(e);
  return (n.delete(e), o?.word && Math.abs(Date.now() - o.at) >= W ? "own-session" : o?.word);
}
function q() {
  switch (tks().decidedBy) {
    case "policySettings":
      return "managed-setting";
    case "repoSettings":
      return "repo-setting";
    case "invalidSetting":
      return "invalid-setting";
    case "flagSettings":
    case "userSettings":
    case void 0:
      return "explicit-setting";
  }
}
var m = { accept: 0, hold: 1, refuse: 2 },
  E = 100,
  K = 1e4,
  R = new Set(sA);
function sTo(e) {
  if (e !== null) (So().inbound.shuttingDown = !1), H(), (So().inbound.modeAtUnwire = void 0);
  else {
    let n = So().inbound.getCurrentMode;
    if (n !== null)
      try {
        So().inbound.modeAtUnwire = n();
      } catch {
        So().inbound.modeAtUnwire = void 0;
      }
  }
  if (((So().inbound.getCurrentMode = e), e !== null)) jAe("mode-changed");
}
function iTo(e) {
  So().inbound.onPeerHeld = e;
}
function uDi(e) {
  So().inbound.sendPeerReceipt = e;
}
function qpl(e, n) {
  So().inbound.sendPeerReceipt?.({ mode: "prompt", agentId: at(), value: "", origin: e }, n);
}
function VPt(e) {
  let n = So().inbound;
  if (
    ((n.publishAvailability = e),
    n.unsubscribeAvailabilityRefresh?.(),
    (n.unsubscribeAvailabilityRefresh = null),
    e)
  )
    qPt(), (n.unsubscribeAvailabilityRefresh = Er(qPt));
}
function qPt() {
  So().inbound.publishAvailability?.(k4e() === void 0);
}
function fDi(e) {
  So().inbound.recordCorrespondent = e;
}
var U = 750;
function H() {
  if (So().inbound.shutdownSettleHandle === null) So().inbound.shutdownSettleHandle = Ut(aTo);
}
async function aTo() {
  let e = So().inbound;
  if (
    (e.shutdownSettleHandle?.(),
    (e.shutdownSettleHandle = null),
    (e.shuttingDown = !0),
    e.held.length === 0)
  )
    return;
  let n = e.held.splice(0, e.held.length);
  t(`[cross-session-inbound] shutdown: settling ${n.length} still-held peer message(s) as expired`);
  let o = [];
  for (let s of n)
    a("peer_inbound_gate", "session_ended"),
      o.push(e.sendPeerReceipt?.(s, "expired")),
      e.onPeerHoldDropped?.(s, "expired");
  await Promise.race([Promise.allSettled(o), G(U, void 0, { unref: !0 })]);
}
function lTo(e) {
  let { inbound: n } = So();
  return n.held.includes(e) ? n.announced.get(e) : void 0;
}
function dTo(e) {
  So().inbound.onPeerHoldDropped = e;
}
function cTo(e) {
  So().inbound.onPeerHoldReleased = e;
}
function jX() {
  return tks().value;
}
function tks() {
  let e, n;
  for (let o of ["policySettings", "flagSettings", "userSettings"]) {
    if (!Yt(o)) continue;
    let s = ge(o)?.crossSessionInbound;
    if (s !== void 0) {
      (e = s), (n = o);
      break;
    }
  }
  for (let o of ["localSettings", "projectSettings"]) {
    if (!Yt(o)) continue;
    let s = ge(o)?.crossSessionInbound;
    if (s === void 0) continue;
    if (m[s] > m[e ?? "accept"]) (e = s), (n = "repoSettings");
    else if (s !== "accept" && e !== void 0 && m[s] === m[e] && n !== "policySettings")
      n = "repoSettings";
  }
  if (m[e ?? "accept"] < m.hold && V()) (e = "hold"), (n = "invalidSetting");
  return { value: e, decidedBy: n };
}
function V() {
  return _m().errors.some((e) => e.path === udi && e.severity === "warning" && !e.statusOnly);
}
function g(e) {
  switch (e) {
    case "accept":
      return { policy: "accept" };
    case "hold":
      return { policy: "hold", holdCause: q() };
    case "refuse":
      return { policy: "refuse", refuseCause: "opt-out" };
  }
}
function k() {
  return yl("receive") ? void 0 : { policy: "refuse", refuseCause: "kill-switch" };
}
function O() {
  let e = k();
  if (e) return e;
  let n = jX();
  if (n !== void 0) return g(n);
  let o = h();
  if (o === null) return { policy: "hold", holdCause: "mode-unknown" };
  if (!R.has(o.mode))
    return (
      t(
        `[cross-session-inbound] unrecognized permission mode '${o.mode}' (fail-closed \u2192 hold)`,
      ),
      { policy: "hold", holdCause: "mode-unknown" }
    );
  return v(o) ? { policy: "hold", holdCause: "bypass-default" } : { policy: "accept" };
}
function P(e) {
  let n = k();
  if (n) return n;
  return Q(e, !1);
}
function F(e) {
  return Q(e, !0);
}
function Q(e, n) {
  let o = jX();
  if (o !== void 0) return g(o);
  if (e?.selfSent) return { policy: "accept" };
  let s = h();
  if (s === null || !R.has(s.mode)) {
    if (s !== null)
      t(
        `[cross-session-inbound] unrecognized permission mode '${s.mode}' (fail-closed \u2192 hold)`,
      );
    return { policy: "hold", holdCause: "mode-unknown" };
  }
  let r = _mn(s),
    u = n || Yzn() ? e?.fromMode : void 0;
  if (u !== void 0) return u === r ? { policy: "accept" } : M("mode-mismatch", e);
  return r === "bypass" ? M("no-mode-asserted", e) : { policy: "accept" };
}
function gmn() {
  return S("tengu_crystalline_phoenix", !0);
}
function M(e, n) {
  if (n?.allowedByService) return { policy: "accept" };
  if (!gmn()) return { policy: "hold", holdCause: e };
  let o = dqt();
  return (o === "anyone" && n?.sender !== void 0) ||
    ((o === "mine" || So().inbound.accountAlwaysDelivers) && n?.sender === "mine")
    ? { policy: "accept" }
    : { policy: "hold", holdCause: e };
}
function dqt() {
  let e = So().inbound.alwaysDeliver;
  return e?.madeIn === "prompting" && a1e() === "bypass" ? "paused" : e?.scope;
}
function ymn(e) {
  let { inbound: n } = So();
  n.endAlwaysDeliver();
  let o = B();
  (n.alwaysDeliver = e && {
    ...e,
    stopWatching: Pm((s) => {
      if (s !== o) n.endAlwaysDeliver();
    }),
  }),
    jAe("always-deliver");
}
function Ypl(e) {
  (So().inbound.accountAlwaysDelivers = e), jAe("always-deliver");
}
function Yyr(e) {
  let n = _(e);
  return n && (n === "mine" ? "mine" : "anyone");
}
function uTo(e) {
  return e === "mode-mismatch" || e === "no-mode-asserted";
}
function a1e() {
  let e = h();
  return e === null ? "bypass" : _mn(e);
}
function _(e) {
  return gmn() ? So().inbound.senders.get(e) : void 0;
}
function Xpl(e) {
  return So().inbound.held.filter((n) => {
    let o = lTo(n),
      s = _(n);
    return (
      o !== "repo-setting" &&
      o !== "managed-setting" &&
      (e === "accept" ||
        (o !== "explicit-setting" &&
          o !== "invalid-setting" &&
          (e === "mine" ? s === "mine" : s !== void 0)))
    );
  });
}
function v(e) {
  return e.mode === "bypassPermissions" || ex(e.mode, e.isBypassPermissionsModeAvailable);
}
function _mn(e) {
  return v(e) ? "bypass" : "prompting";
}
function YPt() {
  return O().policy;
}
function pDi(e) {
  return P(e).policy;
}
function h() {
  let e = So().inbound.getCurrentMode;
  if (e === null)
    return (
      t("[cross-session-inbound] permission-mode getter not wired (fail-closed \u2192 hold)"), null
    );
  try {
    return e();
  } catch (n) {
    return (
      t(`[cross-session-inbound] mode getter threw (${d(n)}; fail-closed \u2192 hold)`), null
    );
  }
}
function mDi() {
  if (jX() !== void 0) return !1;
  let e = h();
  if (e === null || !R.has(e.mode)) return !1;
  return v(e);
}
function Xyr(e, n) {
  if (n !== void 0) So().inbound.senders.set(e, n);
  return C(e, P(y(e)));
}
function Y() {
  return S("tengu_crystalline_phoenix", !0);
}
function hDi(e) {
  let n = A(e.uuid),
    o = Y() ? n : void 0;
  return (
    So().inbound.senders.set(e, o ? "mine-elsewhere" : "other"),
    C(e, P({ ...y(e), allowedByService: o === "own-session-allowed" }))
  );
}
function y(e) {
  let n = e.origin;
  if (!n || n.kind !== "peer") return;
  return {
    fromMode: e.markedNotification !== void 0 && a1e() === "bypass" ? void 0 : n.fromMode,
    selfSent: n.selfSent,
    sender: _(e),
  };
}
function N(e, n = "caller") {
  let o;
  if (e.priority === "later" && !$3(e)) {
    let { priority: s, ...r } = e;
    o = M$s(r, { receipt: n });
  } else o = M$s(e, { receipt: n });
  if (!o.admitted) {
    if (n === "caller-retries" && (o.reason === "rate-limited" || o.reason === "queue-full"))
      return "no-room-yet";
    return (
      a("peer_inbound_gate", "dropped_on_release"),
      So().inbound.sendPeerReceipt?.(e, "dropped", { dropReason: o.reason, droppedMsgIds: [] }),
      !1
    );
  }
  return (So().inbound.recordCorrespondent?.(e), !0);
}
function Jpl() {
  let e = h();
  return e !== null && ro(e.mode) && !v(e) && __() ? e.mode : void 0;
}
function C(e, n) {
  let o = So().inbound;
  switch ((qPt(), n.policy)) {
    case "accept":
      return (x("policy-accepts"), c("peer_inbound_gate"), "accept");
    case "refuse":
      return (
        mmt(
          n.refuseCause === "kill-switch" ? b(e) : `crossSessionInbound=refuse: ${b(e)}`,
          n.refuseCause,
        ),
        o.sendPeerReceipt?.(e, "refused"),
        "refused"
      );
    case "hold": {
      let { holdCause: s } = n;
      if (o.held.length < E) J3e(e.origin, { isHeld: !0 });
      else jf([null], []);
      if (o.shuttingDown)
        return (
          t(
            `[cross-session-inbound] shutdown: not parking a late peer message \u2014 settled as expired: ${b(e)}`,
          ),
          o.sendPeerReceipt?.(e, "expired"),
          a("peer_inbound_gate", "shutdown_expired"),
          "refused"
        );
      if (o.held.length >= E) {
        let r = o.held.shift();
        if (r)
          t(`[cross-session-inbound] hold buffer full \u2014 evicted oldest as expired: ${b(r)}`),
            a("peer_inbound_gate", "evicted"),
            o.sendPeerReceipt?.(r, "expired"),
            o.onPeerHoldDropped?.(r, "expired");
      }
      if (
        (o.held.push(e),
        H(),
        t(
          `[cross-session-inbound] held inbound peer message (${o.held.length} held, cause=${s}): ${b(e)}`,
        ),
        a(
          "peer_inbound_gate",
          s === "mode-mismatch"
            ? `held_${y(e)?.fromMode}_sender`
            : `held_${s.replaceAll("-", "_")}`,
        ),
        o.onPeerHeld)
      )
        o.onPeerHeld(e, o.held.length, s), o.announced.set(e, s);
      return (o.sendPeerReceipt?.(e, "held"), "held");
    }
  }
}
function fTo(e) {
  if (!e) return "ungated";
  if (e.kind === "peer")
    return "hostInjected" in e && e.hostInjected === !0 ? "host-injected" : "peer";
  if (e.kind === "task-notification" && "subkind" in e && e.subkind === "peer-send-message")
    return "coordinator";
  return "ungated";
}
function Smn({ ingressOrigin: e, inboundOrigin: n, envelopePeer: o = !1 }) {
  return o || (fTo(e) !== "ungated" && !z(e)) || n === Zk;
}
function z(e) {
  return (
    !!e &&
    e.kind === "peer" &&
    !("hostInjected" in e && e.hostInjected === !0) &&
    "inbound_origin" in e &&
    e.inbound_origin === _Fe
  );
}
function Xzn(e, n) {
  switch (fTo(e)) {
    case "peer":
      return hDi(n);
    case "host-injected":
      return gDi(n);
    case "coordinator":
      return J(n);
    case "ungated":
      return "accept";
  }
}
function wmn(e) {
  switch (fTo(e)) {
    case "peer":
      return k4e();
    case "coordinator":
    case "host-injected":
      return jX() === "refuse" ? "opt-out" : void 0;
    case "ungated":
      return;
  }
}
function k4e() {
  let e = O();
  if (e.policy !== "refuse") return;
  return e.refuseCause;
}
function X() {
  let e = jX();
  return e !== void 0 ? g(e) : { policy: "accept" };
}
function J(e) {
  let n = jX();
  if (n === void 0) return "accept";
  return C(e, g(n));
}
function gDi(e, n) {
  if (n !== void 0) So().inbound.senders.set(e, n);
  return C(e, F(y(e)));
}
function mmt(e, n) {
  if ((qPt(), jf([null], []), n === "kill-switch")) {
    t(
      `[cross-session-inbound] refused inbound peer message \u2014 cross-session messaging disabled (kill switch) (${e})`,
    ),
      a("peer_inbound_gate", "kill_switch");
    return;
  }
  if (n === "declared-peer-deny-list") {
    t(
      `[cross-session-inbound] refused host-declared peer message \u2014 its frame states disallowed_tools, which a peer's turn cannot hold (${e})`,
      { level: "error" },
    ),
      a("peer_inbound_gate", "declared_peer_deny_list");
    return;
  }
  t(`[cross-session-inbound] refused inbound peer message (${e})`),
    a("peer_inbound_gate", "refused");
}
function jAe(e) {
  if ((jX() ?? "accept") !== "accept") So().inbound.endAlwaysDeliver();
  return (qPt(), So().inbound.markedMessages?.settleWaiting(), x(e));
}
function T(e) {
  switch (fTo(e.origin)) {
    case "coordinator":
      return X();
    case "host-injected":
      return F(y(e));
    case "peer":
    case "ungated":
      return P(y(e));
  }
}
function x(e) {
  let n = So().inbound,
    o = n.held;
  if (o.length === 0) return 0;
  let s = [],
    r = [],
    u = [],
    p = 0,
    w = 0;
  for (let i of o) {
    let l = T(i);
    if (l.policy === "accept") r.push(i);
    else if (l.policy === "refuse") {
      if (((p += 1), l.refuseCause === "kill-switch")) w += 1;
      a("peer_inbound_gate", "refused_after_hold"),
        n.sendPeerReceipt?.(i, "refused"),
        n.onPeerHoldDropped?.(i, "refused");
    } else if ((s.push(i), n.waitedForRoom.delete(i), n.announced.get(i) !== l.holdCause))
      u.push([i, l.holdCause]);
  }
  (o.length = 0), o.push(...s);
  for (let [i, l] of u) n.announced.set(i, l), n.onPeerHeld?.(i, o.length, l);
  if (p > 0)
    t(
      w === p
        ? `[cross-session-inbound] gate off \u2014 dropped ${p} parked peer message(s) (cross-session messaging disabled)`
        : `[cross-session-inbound] dropped ${p} held peer message(s) \u2014 policy is now refuse`,
    );
  if (r.length === 0) return 0;
  let f = [],
    I = [],
    D = !1;
  for (let i of r) {
    let l = N(i, gmn() ? "caller-retries" : "caller");
    if (l === "no-room-yet")
      o.push(i),
        I.push(i),
        n.announced.delete(i),
        (D ||= !n.waitedForRoom.has(i)),
        n.waitedForRoom.add(i),
        (n.retryRelease ??= setTimeout(
          (j) => {
            (j.retryRelease = void 0), x("queue-has-room");
          },
          K,
          n,
        ).unref());
    else if (l) f.push(i), c("peer_inbound_gate");
    else n.onPeerHoldDropped?.(i, "dropped");
  }
  if (
    (t(
      `[cross-session-inbound] released ${r.length} held peer message(s) (${e}) \u2014 ${f.length} admitted by the ingress guard; ${o.length} still held`,
    ),
    f.length > 0 || D)
  )
    n.onPeerHoldReleased?.(f, f.every((i) => n.waitedForRoom.has(i)) ? "queue-has-room" : e, I);
  for (let i of f) n.sendPeerReceipt?.(i, "delivered");
  return r.length;
}
function cqt(e, n) {
  let o = So().inbound,
    s = o.held.indexOf(e);
  if (s === -1) return "gone";
  let r = n === "approve" ? T(e) : void 0;
  if (r?.policy === "hold" && !uTo(r.holdCause)) return "not-decidable";
  if (r?.policy === "accept" && o.waitedForRoom.has(e)) return "waiting";
  let [u] = o.held.splice(s, 1);
  if (!u) return "gone";
  if (r !== void 0) {
    if (r.policy === "refuse") {
      let f = r.refuseCause === "kill-switch";
      return (
        t(
          `[cross-session-inbound] held peer message approved but policy is now refuse (${f ? "kill switch" : "opt-out"}) \u2014 dropped`,
        ),
        a("peer_inbound_gate", "refused_after_hold"),
        o.sendPeerReceipt?.(u, "refused"),
        o.onPeerHoldDropped?.(u, "refused"),
        "dropped"
      );
    }
    if (u.markedNotification !== void 0) u.approvedFromHoldIn = a1e();
    if (!N(u))
      return (
        t(
          "[cross-session-inbound] held peer message approved but DROPPED by the ingress guard on release",
        ),
        o.onPeerHoldDropped?.(u, "dropped"),
        "dropped-by-guard"
      );
    return (
      t("[cross-session-inbound] held peer message APPROVED \u2014 released to queue"),
      c("peer_inbound_gate"),
      o.onPeerHoldReleased?.([u], "approved", []),
      o.sendPeerReceipt?.(u, "delivered"),
      "delivered"
    );
  }
  t(
    `[cross-session-inbound] held peer message ${n === "deny" ? "DENIED" : "EXPIRED/CANCELLED"} \u2014 dropped with denial receipt`,
  );
  let p = n === "deny" ? "denied" : "expired";
  return (a("peer_inbound_gate", p), o.sendPeerReceipt?.(u, p), "dropped");
}
function nks() {
  return So().inbound.held;
}
function Jzn() {
  return So().inbound.held.length;
}
function yDi() {
  return So().inbound.shuttingDown;
}
function b(e) {
  let n =
      e.origin?.kind === "peer" && typeof e.origin.from === "string" ? e.origin.from : "unknown",
    o = typeof e.value === "string" ? e.value : "[blocks]";
  return `from=${oT(n)} "${oT(o, 60)}"`;
}
export {
  Yzn,
  Vpl,
  sTo,
  iTo,
  uDi,
  qpl,
  VPt,
  qPt,
  fDi,
  aTo,
  lTo,
  dTo,
  cTo,
  jX,
  tks,
  gmn,
  dqt,
  ymn,
  Ypl,
  Yyr,
  uTo,
  a1e,
  Xpl,
  _mn,
  YPt,
  pDi,
  mDi,
  Xyr,
  hDi,
  Jpl,
  fTo,
  Smn,
  Xzn,
  wmn,
  k4e,
  gDi,
  mmt,
  jAe,
  cqt,
  nks,
  Jzn,
  yDi,
};
