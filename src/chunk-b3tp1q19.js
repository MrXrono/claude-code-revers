// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { p, me, Pi, xMe } from "/$bunfs/root/chunk-8q86f8bc.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { g0 } from "/$bunfs/root/chunk-mf6byc4a.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { Er } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Nr } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ut, t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Xu, Bn } from "/$bunfs/root/chunk-ttrycs6v.js";
import { o, T, lC, x, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Joi } from "/$bunfs/root/chunk-pxm1nak9.js";
import { n1, yW } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { OD } from "/$bunfs/root/chunk-we8hdwty.js";
import { bEt } from "/$bunfs/root/chunk-tpyp1wbj.js";
import { yJs } from "/$bunfs/root/chunk-pwjrdk19.js";
import { Bxt, Ivi } from "/$bunfs/root/chunk-ze726svc.js";
import {
  tld,
  dva,
  nld,
  old,
  rld,
  B6r,
  cva,
  sld,
  kne,
  ild,
  ald,
  uva,
  A9s,
  j6r,
  nOn,
  zg,
  t7,
  u5r,
} from "/$bunfs/root/chunk-xzkd689e.js";
import { vYe, vst, XJ, _Nt, Khe } from "/$bunfs/root/chunk-h4ftnyhr.js";
import { fet, yCo } from "/$bunfs/root/chunk-jte905bz.js";
import { Ljn } from "/$bunfs/root/chunk-8z7nt6p6.js";
import { acr, lcr, Tms, Hjn, vKt } from "/$bunfs/root/chunk-0v828eb8.js";
import { nfn } from "/$bunfs/root/chunk-20wt40bc.js";
import { kpe } from "/$bunfs/root/chunk-0yf94mrh.js";
import { mq } from "/$bunfs/root/chunk-hmbsxxpm.js";
import { Jet } from "/$bunfs/root/chunk-5wfv927c.js";
import { fd } from "/$bunfs/root/chunk-jgkena3t.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { OH } from "/$bunfs/root/chunk-5pa5wwth.js";
import { y0 } from "/$bunfs/root/chunk-z59grn2w.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { hostname as Fe } from "os";
class Z {
  transport;
  announced;
  now;
  random;
  onEvent;
  onTransportEvent;
  started = !1;
  stopping = !1;
  timers = uva(cva);
  lastAckAt = 0;
  reconnectAttempts = 0;
  consecutiveSlotContention = 0;
  lastFailureWasContention = !1;
  contentionBackoffNotified = !1;
  consecutivePongTimeouts = 0;
  keepaliveTimer;
  reconnectTimer;
  stableTimer;
  reannounce = { phase: "idle" };
  constructor(e) {
    (this.transport = e.transport),
      (this.announced = e.announced),
      (this.onEvent = e.onEvent),
      (this.onTransportEvent = e.onTransportEvent),
      (this.now = e.now ?? Date.now),
      (this.random = e.random ?? Math.random),
      (this.transport.onevent = this.handleTransportEvent);
  }
  start() {
    if (this.started) return;
    (this.started = !0), this.openConnection();
  }
  async stop() {
    (this.stopping = !0),
      this.clearReconnectTimer(),
      this.clearConnectionTimers(),
      this.cancelReannounce(),
      await this.transport.close();
  }
  requestReannounce(e) {
    if (!this.started || this.stopping) return;
    let n = B6r[e];
    switch (this.reannounce.phase) {
      case "draining":
      case "rotating":
        return;
      case "coalescing":
        if (this.reannounce.fireAt <= this.now() + n) return;
        clearTimeout(this.reannounce.timer);
        break;
      case "idle":
        break;
    }
    this.reannounce = {
      phase: "coalescing",
      reason: e,
      fireAt: this.now() + n,
      timer: setTimeout(this.beginReannounce, n),
    };
  }
  getReconnectAttempts() {
    return this.reconnectAttempts;
  }
  getConsecutiveSlotContention() {
    return this.consecutiveSlotContention;
  }
  getConsecutivePongTimeouts() {
    return this.consecutivePongTimeouts;
  }
  handleTransportEvent = (e) => {
    switch ((this.notifyTransportListener(e), e.kind)) {
      case "authenticated":
        this.handleAuthenticated(e.protocolVersion, e.timings);
        return;
      case "hb_ack":
        this.handleAck();
        return;
      case "rejected": {
        let n = this.endRotation(),
          r = n !== void 0 && e.reason === "duplicate_device_id";
        if (r) this.emit({ kind: "reannounce_contended", reason: n });
        else if (e.slotContention) this.lastFailureWasContention = !0;
        this.cancelDrain(), this.clearConnectionTimers(), this.scheduleReconnect(r);
        return;
      }
      case "closed":
        if (e.superseded) this.lastFailureWasContention = !0;
        this.endRotation(),
          this.cancelDrain(),
          this.clearConnectionTimers(),
          this.scheduleReconnect();
        return;
      case "handshake_timeout":
      case "dial_failed":
      case "token_unavailable":
        this.endRotation(),
          this.cancelDrain(),
          this.clearConnectionTimers(),
          this.scheduleReconnect();
        return;
      case "transport_closed":
        (this.stopping = !0),
          this.clearReconnectTimer(),
          this.clearConnectionTimers(),
          this.cancelReannounce();
        return;
      case "connecting":
      case "socket_error":
      case "inbound_unknown":
      case "inbound_invalid":
      case "outbound_dropped":
        return;
    }
  };
  async openConnection() {
    if (this.stopping) return;
    try {
      await this.transport.openConnection();
    } catch (e) {
      t(`[deviceBridge] open connection failed: ${H(e).message}`),
        this.endRotation(),
        this.scheduleReconnect();
    }
  }
  handleAuthenticated(e, n) {
    if (this.stopping) return;
    if (
      ((this.timers = uva(n)),
      (this.lastAckAt = this.now()),
      this.clearKeepaliveTimer(),
      this.endRotation() === void 0 || this.stableTimer === void 0)
    )
      this.clearStableTimer(), (this.stableTimer = setTimeout(this.markStable, old));
    if (this.announced.hasUnservedChange()) this.requestReannounce("connected_stale");
    if (e < 1) {
      (this.consecutivePongTimeouts = 0),
        this.emit({ kind: "heartbeat_unsupported", protocolVersion: e });
      return;
    }
    (this.keepaliveTimer = setInterval(this.keepaliveTick, this.timers.keepaliveIntervalMs)),
      this.sendHeartbeat();
  }
  handleAck() {
    if (((this.lastAckAt = this.now()), this.consecutivePongTimeouts > 0))
      (this.consecutivePongTimeouts = 0), (this.reconnectAttempts = 0);
  }
  keepaliveTick = () => {
    if (!this.transport.isAuthenticated()) return;
    if (this.now() - this.lastAckAt > this.timers.pongTimeoutMs) {
      this.consecutivePongTimeouts++,
        this.emit({ kind: "pong_timeout", consecutive: this.consecutivePongTimeouts }),
        this.cancelDrain(),
        this.clearConnectionTimers(),
        this.transport.disconnect(),
        this.scheduleReconnect();
      return;
    }
    this.sendHeartbeat();
  };
  sendHeartbeat() {
    this.transport.sendRaw(tld);
  }
  markStable = () => {
    if (
      ((this.stableTimer = void 0),
      (this.consecutiveSlotContention = 0),
      (this.contentionBackoffNotified = !1),
      this.consecutivePongTimeouts === 0)
    )
      this.reconnectAttempts = 0;
    this.emit({ kind: "stabilized" });
  };
  scheduleReconnect(e = !1) {
    if (this.stopping || !this.started || this.reconnectTimer !== void 0) return;
    let n = this.nextDelayMs(e);
    if (this.stopping) return;
    (this.reconnectTimer = setTimeout(this.reconnect, n)),
      this.emit({
        kind: "reconnect_scheduled",
        delayMs: n,
        attempt: this.reconnectAttempts,
        slotContention: this.consecutiveSlotContention > 0,
      });
  }
  nextDelayMs(e) {
    let n = this.lastFailureWasContention;
    if (((this.lastFailureWasContention = !1), e))
      return A9s(0, 1, this.timers.slotContentionFastAttempts, this.random);
    if (n) {
      if (
        (this.consecutiveSlotContention++,
        this.consecutiveSlotContention > this.timers.slotContentionFastAttempts &&
          !this.contentionBackoffNotified)
      )
        (this.contentionBackoffNotified = !0),
          this.emit({
            kind: "slot_contention_backoff",
            consecutive: this.consecutiveSlotContention,
          });
      return A9s(
        0,
        this.consecutiveSlotContention,
        this.timers.slotContentionFastAttempts,
        this.random,
      );
    }
    if (
      ((this.consecutiveSlotContention = 0),
      (this.contentionBackoffNotified = !1),
      this.reconnectAttempts >= nld)
    ) {
      (this.reconnectAttempts = 0), this.emit({ kind: "reconnect_exhausted" });
      try {
        this.transport.onerror?.(Error("Bridge unreachable"));
      } catch (s) {
        t(`[deviceBridge] transport onerror listener threw: ${H(s).message}`);
      }
    }
    let r = A9s(this.reconnectAttempts, 0, this.timers.slotContentionFastAttempts, this.random);
    return (this.reconnectAttempts++, r);
  }
  reconnect = () => {
    (this.reconnectTimer = void 0), this.openConnection();
  };
  beginReannounce = () => {
    if (this.reannounce.phase !== "coalescing") return;
    let { reason: e } = this.reannounce;
    if (((this.reannounce = { phase: "idle" }), this.stopping)) return;
    let n = this.announced.inFlightCalls(),
      r = this.reannounceSkipOutcome();
    if (r !== void 0) {
      this.emit({
        kind: "reannounce",
        reason: e,
        outcome: r,
        inFlightAtStart: n,
        drainedMs: 0,
        drainTimedOut: !1,
      });
      return;
    }
    let s = {
      phase: "draining",
      reason: e,
      startedAt: this.now(),
      inFlightAtStart: n,
      timer: setTimeout(this.handleDrainTimeout, this.timers.rotateDrainMaxMs),
    };
    (this.reannounce = s),
      this.announced.whenIdle().then(
        () => this.rotate(s, !1),
        () => this.rotate(s, !1),
      );
  };
  handleDrainTimeout = () => {
    if (this.reannounce.phase === "draining") this.rotate(this.reannounce, !0);
  };
  rotate(e, n) {
    if (this.reannounce !== e) return;
    if ((clearTimeout(e.timer), (this.reannounce = { phase: "idle" }), this.stopping)) return;
    let r = this.reannounceSkipOutcome() ?? "rotated";
    if (r === "rotated") this.reannounce = { phase: "rotating", reason: e.reason };
    if (
      (this.emit({
        kind: "reannounce",
        reason: e.reason,
        outcome: r,
        inFlightAtStart: e.inFlightAtStart,
        drainedMs: this.now() - e.startedAt,
        drainTimedOut: n,
      }),
      this.reannounce.phase !== "rotating" || this.stopping)
    )
      return;
    this.clearKeepaliveTimer(), this.transport.disconnect(), this.openConnection();
  }
  reannounceSkipOutcome() {
    if (!this.announced.hasUnservedChange()) return "already_served";
    if (!this.transport.isAuthenticated()) return "not_connected";
    return;
  }
  endRotation() {
    if (this.reannounce.phase !== "rotating") return;
    let { reason: e } = this.reannounce;
    return ((this.reannounce = { phase: "idle" }), e);
  }
  cancelDrain() {
    if (this.reannounce.phase !== "draining") return;
    let e = this.reannounce;
    clearTimeout(e.timer),
      (this.reannounce = { phase: "idle" }),
      this.emit({
        kind: "reannounce",
        reason: e.reason,
        outcome: "not_connected",
        inFlightAtStart: e.inFlightAtStart,
        drainedMs: this.now() - e.startedAt,
        drainTimedOut: !1,
      });
  }
  cancelReannounce() {
    switch (this.reannounce.phase) {
      case "coalescing":
      case "draining":
        clearTimeout(this.reannounce.timer);
        break;
      case "rotating":
      case "idle":
        break;
    }
    this.reannounce = { phase: "idle" };
  }
  emit(e) {
    try {
      this.onEvent?.(e);
    } catch (n) {
      t(`[deviceBridge] liveness event listener threw: ${H(n).message}`);
    }
  }
  notifyTransportListener(e) {
    try {
      this.onTransportEvent?.(e);
    } catch (n) {
      t(`[deviceBridge] transport event listener threw: ${H(n).message}`);
    }
  }
  clearReconnectTimer() {
    if (this.reconnectTimer === void 0) return;
    clearTimeout(this.reconnectTimer), (this.reconnectTimer = void 0);
  }
  clearConnectionTimers() {
    this.clearKeepaliveTimer(), this.clearStableTimer();
  }
  clearKeepaliveTimer() {
    if (this.keepaliveTimer !== void 0)
      clearInterval(this.keepaliveTimer), (this.keepaliveTimer = void 0);
  }
  clearStableTimer() {
    if (this.stableTimer !== void 0) clearTimeout(this.stableTimer), (this.stableTimer = void 0);
  }
}
function ae() {
  let e = new Map(),
    n = ze(),
    r = se(e),
    s;
  return {
    get: (a) => r.byName.get(a),
    setGroup(a, h, k = "tools_changed") {
      e.set(a, [...h]);
      let b = se(e),
        A = r;
      if (((r = b), b.dropped.length > 0 && y(b.dropped) !== y(A.dropped)))
        t(`[deviceBridge] duplicate device tool names not announced: ${y(b.dropped)}`);
      if (b.hash === A.hash) return;
      try {
        n.emit(k);
      } catch (v) {
        for (let R of v instanceof AggregateError ? v.errors : [v]) i(R);
      }
    },
    definitions: () => r.definitions,
    definitionsOf: (a) =>
      (e.get(a) ?? []).flatMap((h) =>
        r.byName.get(h.definition.name) === h ? [h.definition] : [],
      ),
    serve() {
      return ((s = r.hash), r.definitions);
    },
    hasUnservedChange: () => s !== r.hash,
    subscribe: n.subscribe,
  };
}
function se(e) {
  let { byName: n, dropped: r } = [...e.values()].flat().reduce(
      (a, h) => {
        let k = h.definition.name;
        if (a.byName.has(k)) a.dropped.push(k);
        else a.byName.set(k, h);
        return a;
      },
      { byName: new Map(), dropped: [] },
    ),
    s = [...n.values()].map((a) => a.definition);
  return { byName: n, definitions: s, dropped: r, hash: y0(y(s)) };
}
var Ce = 0,
  z = 1,
  Ae = -32603,
  de = Symbol("device-bridge-token-deadline"),
  ce = "__synthetic_init__",
  K = 33554432;
function Oe(e) {
  let n = new globalThis.WebSocket(e, { proxy: yW(e), tls: n1(void 0) || void 0 });
  return ((n.binaryType = "arraybuffer"), n);
}
class ne {
  options;
  onclose;
  onerror;
  onmessage;
  onevent;
  started = !1;
  closing = !1;
  ws;
  pendingToken;
  authenticated = !1;
  connectGeneration = 0;
  handshakeTimer;
  negotiated;
  constructor(e) {
    this.options = e;
  }
  async start() {
    if (this.started) throw Error("DeviceBridgeTransport start can only be called once.");
    this.started = !0;
  }
  async close() {
    if (this.closing) return;
    (this.closing = !0),
      this.disconnect(),
      this.emit({ kind: "transport_closed" }),
      this.onclose?.();
  }
  async send(e) {
    if (Ie(e)) return;
    let n = this.ws;
    if (!n || !this.authenticated || n.readyState !== z) {
      this.emit({ kind: "outbound_dropped", messageType: ee(e) === void 0 ? "other" : "request" });
      return;
    }
    try {
      n.send(y(e));
    } catch (r) {
      t(`[deviceBridge] outbound send failed: ${H(r).message}`),
        this.emit({
          kind: "outbound_dropped",
          messageType: ee(e) === void 0 ? "other" : "request",
        });
    }
  }
  sendRaw(e) {
    let n = this.ws;
    if (!n || n.readyState !== z) return !1;
    try {
      n.send(e);
    } catch (r) {
      return (t(`[deviceBridge] raw send failed: ${H(r).message}`), !1);
    }
    return !0;
  }
  isAuthenticated() {
    return this.authenticated;
  }
  isConnected() {
    return this.ws !== void 0;
  }
  getNegotiated() {
    return this.negotiated;
  }
  async openConnection() {
    if (this.closing || this.ws) return;
    let e = ++this.connectGeneration,
      n = await this.resolveAccessToken();
    if (e !== this.connectGeneration || this.closing || this.ws !== void 0) return;
    if (!n) {
      this.emit({ kind: "token_unavailable" });
      return;
    }
    let r, s;
    try {
      (r = this.options.getUrl()), (s = (this.options.isAllowedUrl ?? Joi)(r));
    } catch (h) {
      this.emit({ kind: "dial_failed", error: H(h) });
      return;
    }
    if (!s) {
      t("[deviceBridge] refusing dial: bridge URL failed validation"),
        this.emit({ kind: "dial_failed", error: Error("bridge URL failed validation") });
      return;
    }
    let a;
    try {
      a = (this.options.createSocket ?? Oe)(r);
    } catch (h) {
      this.emit({ kind: "dial_failed", error: H(h) });
      return;
    }
    if (
      ((this.ws = a),
      (this.pendingToken = n),
      (this.handshakeTimer = setTimeout(this.handleHandshakeTimeout, dva)),
      a.addEventListener("open", this.handleOpen),
      a.addEventListener("message", this.handleMessage),
      a.addEventListener("close", this.handleClose),
      a.addEventListener("error", this.handleSocketError),
      this.emit({ kind: "connecting" }),
      this.closing || this.ws !== a)
    )
      return;
    if (a.readyState === z) this.handleOpen();
  }
  async resolveAccessToken() {
    let e;
    try {
      let n = await Promise.race([
        Promise.resolve(this.options.getAccessToken()),
        new Promise((r) => {
          e = setTimeout((s) => s(de), dva, r);
        }),
      ]);
      if (n === de) {
        t("[deviceBridge] access token resolution timed out");
        return;
      }
      if (n !== void 0 && bEt(n)) {
        t("[deviceBridge] the desktop app's sign-in is not sent to the bridge");
        return;
      }
      return n;
    } catch (n) {
      t(`[deviceBridge] access token resolution failed: ${H(n).message}`);
      return;
    } finally {
      if (e !== void 0) clearTimeout(e);
    }
  }
  disconnect() {
    this.connectGeneration++,
      this.clearHandshakeTimer(),
      (this.pendingToken = void 0),
      (this.authenticated = !1),
      (this.negotiated = void 0);
    let e = this.ws;
    if (!e) return;
    if (
      ((this.ws = void 0),
      e.removeEventListener("open", this.handleOpen),
      e.removeEventListener("message", this.handleMessage),
      e.removeEventListener("close", this.handleClose),
      e.removeEventListener("error", this.handleSocketError),
      e.readyState === z || e.readyState === Ce)
    )
      try {
        e.close();
      } catch (n) {
        t(`[deviceBridge] socket close failed: ${H(n).message}`);
      }
  }
  emit(e) {
    try {
      this.onevent?.(e);
    } catch (n) {
      t(`[deviceBridge] transport event listener threw: ${H(n).message}`);
    }
  }
  clearHandshakeTimer() {
    if (this.handshakeTimer === void 0) return;
    clearTimeout(this.handshakeTimer), (this.handshakeTimer = void 0);
  }
  handleHandshakeTimeout = () => {
    if (((this.handshakeTimer = void 0), !this.ws || this.authenticated)) return;
    this.disconnect(), this.emit({ kind: "handshake_timeout" });
  };
  handleOpen = () => {
    let e = this.ws,
      n = this.pendingToken;
    if (!e || n === void 0) return;
    this.pendingToken = void 0;
    try {
      e.send(
        y(
          ild({
            oauthToken: n,
            tools: this.options.getTools(),
            deviceId: this.options.getDeviceId?.(),
            sessionId: this.options.getSessionId(),
          }),
        ),
      );
    } catch (r) {
      this.disconnect(), this.emit({ kind: "dial_failed", error: H(r) });
    }
  };
  handleMessage = (e) => {
    let n = Me(e.data);
    if (n.kind === "unsupported") {
      t("[deviceBridge] dropping unsupported inbound payload type"),
        this.emit({ kind: "inbound_invalid", error: Error("unsupported inbound payload type") });
      return;
    }
    if (n.kind === "oversize") {
      t(`[deviceBridge] dropping ${n.size}-unit inbound frame (cap ${K})`),
        this.emit({
          kind: "inbound_invalid",
          error: Error("inbound frame exceeded the device bridge size cap"),
        });
      return;
    }
    let r = ald(n.text);
    switch (r.kind) {
      case "ignored":
        if (this.authenticated)
          t("[deviceBridge] dropping unparseable inbound frame"),
            this.emit({ kind: "inbound_invalid", error: Error("unparseable inbound frame") });
        return;
      case "hb_ack":
        this.emit({ kind: "hb_ack" });
        return;
      case "error":
        this.handleReject(r.reason, r.status, r.detail);
        return;
      case "connected":
        this.authenticate(r.protocolVersion, r.timings);
        return;
      case "unknown":
        this.emit({ kind: "inbound_unknown", frameType: r.frameType });
        return;
      case "rpc":
        this.deliver(r.message);
        return;
    }
  };
  authenticate(e, n) {
    if (this.authenticated) return;
    if (
      (this.clearHandshakeTimer(),
      (this.authenticated = !0),
      (this.negotiated = { protocolVersion: e, timings: n }),
      this.emit({ kind: "authenticated", protocolVersion: e, timings: n }),
      this.closing || this.ws === void 0)
    )
      return;
    this.injectSyntheticInitialize();
  }
  injectSyntheticInitialize() {
    let e;
    try {
      e = this.options.parseMessage(Pe());
    } catch (n) {
      this.emit({ kind: "inbound_invalid", error: H(n) });
      return;
    }
    try {
      this.onmessage?.(e);
    } catch (n) {
      this.emit({ kind: "inbound_invalid", error: H(n) });
    }
  }
  handleReject(e, n, r) {
    let s = !this.authenticated;
    this.disconnect(),
      this.emit({
        kind: "rejected",
        phase: s ? "pre_auth" : "post_auth",
        reason: e,
        status: n,
        detail: r,
        slotContention: s && sld(e),
      });
  }
  deliver(e) {
    if (!this.authenticated) return;
    let n;
    try {
      n = this.options.parseMessage(e);
    } catch (r) {
      this.emit({ kind: "inbound_invalid", error: H(r) }), this.replyInternalError(e);
      return;
    }
    try {
      this.onmessage?.(n);
    } catch (r) {
      this.emit({ kind: "inbound_invalid", error: H(r) }), this.replyInternalError(e);
    }
  }
  replyInternalError(e) {
    let n = ee(e);
    if (n === void 0) return;
    this.sendRaw(y({ jsonrpc: "2.0", id: n, error: { code: Ae, message: "internal error" } }));
  }
  handleClose = (e) => {
    let n = this.authenticated ? "post_auth" : "pre_auth",
      r = typeof e.code === "number" ? e.code : void 0,
      s = typeof e.reason === "string" ? e.reason : void 0;
    this.disconnect(),
      this.emit({ kind: "closed", phase: n, code: r, reason: s, superseded: r === rld });
  };
  handleSocketError = () => {
    this.emit({ kind: "socket_error" });
  };
}
function Pe() {
  return {
    jsonrpc: "2.0",
    id: ce,
    method: "initialize",
    params: {
      protocolVersion: "2024-11-05",
      capabilities: {},
      clientInfo: { name: "remote-tools-bridge", version: "1.0.0" },
    },
  };
}
function Ie(e) {
  return "id" in e && e.id === ce && ("result" in e || "error" in e);
}
var Be = f(() =>
  u({
    jsonrpc: x("2.0"),
    id: pt([o(), T()]),
    method: o(),
    result: lC().optional(),
    error: lC().optional(),
  }),
);
function ee(e) {
  let n = Be().safeParse(e);
  return n.success ? n.data.id : void 0;
}
function Me(e) {
  if (typeof e === "string")
    return e.length > K ? { kind: "oversize", size: e.length } : { kind: "text", text: e };
  if (e instanceof ArrayBuffer)
    return e.byteLength > K
      ? { kind: "oversize", size: e.byteLength }
      : { kind: "text", text: Buffer.from(e).toString("utf8") };
  if (ArrayBuffer.isView(e))
    return e.byteLength > K
      ? { kind: "oversize", size: e.byteLength }
      : { kind: "text", text: Buffer.from(e.buffer, e.byteOffset, e.byteLength).toString("utf8") };
  return { kind: "unsupported" };
}
function le(e) {
  return {
    policy: e.policy,
    get description() {
      return e.description;
    },
    onRedescribed: e.onRedescribed,
    heldServedCall: e.heldServedCall,
    mcpTaskAsk: e.mcpTaskAsk,
    ensureSettingsHeld: e.ensureSettingsHeld,
    deps: e.deps,
  };
}
function pe(e) {
  let n = () => y([e.definitionsOf(Hjn), e.definitionsOf(vKt)]);
  return {
    native: () => e.definitionsOf(Hjn).flatMap(Le),
    passthrough: () => e.definitionsOf(vKt).flatMap(ue),
    localNameFor: (r) =>
      e
        .definitionsOf(vKt)
        .filter((s) => s.name === r)
        .flatMap(ue)[0]?.local_name,
    subscribe: (r) => {
      let s = n();
      return e.subscribe((a) => {
        let h = n();
        if (h !== s) (s = h), r(a);
      });
    },
  };
}
function Le(e) {
  let n = u5r(e._meta?.[t7]);
  return n === void 0
    ? []
    : [
        {
          name: e.name,
          refused_input_fields: n.refused_input_fields,
          protocol_versions: n.protocol_versions ?? [zg],
          description: e.description,
          input_schema: e.inputSchema,
        },
      ];
}
function ue(e) {
  let n = yCo(e._meta?.[fet]);
  if (n === void 0) return [];
  let r = xe(e.annotations ?? {}),
    s = Ne(e._meta ?? {});
  return [
    {
      name: e.name,
      local_name: n.tool,
      description: e.description,
      input_schema: e.inputSchema,
      ...(r !== void 0 && { annotations: r }),
      ...(s !== void 0 && { hints: s }),
    },
  ];
}
function xe({ title: e, readOnlyHint: n, destructiveHint: r, openWorldHint: s }) {
  let a = {
    ...(e !== void 0 && { title: e }),
    ...(n !== void 0 && { readOnlyHint: n }),
    ...(r !== void 0 && { destructiveHint: r }),
    ...(s !== void 0 && { openWorldHint: s }),
  };
  return Object.keys(a).length > 0 ? a : void 0;
}
function Ne(e) {
  let n = e[kne.searchHint],
    r = e[kne.alwaysLoad],
    s = e[kne.maxResultSizeChars],
    a = e[kne.requiresUserInteraction],
    h = {
      ...(typeof n === "string" && { search_hint: n }),
      ...(r === !0 && { always_load: !0 }),
      ...(typeof s === "number" && { max_result_size_chars: s }),
      ...(a === !0 && { requires_user_interaction: !0 }),
      ...(e[kne.reportsUploads] === !0 && { reports_uploads: !0 }),
    };
  return Object.keys(h).length > 0 ? h : void 0;
}
var Ge = "wss://bridge.claudeusercontent.com",
  je = "wss://bridge-staging.claudeusercontent.com",
  he = 8,
  He = "served-bridge-trusted-devices",
  fe =
    typeof {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    } < "u"
      ? {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.VERSION
      : "unknown";
function We(e, n) {
  let r = nOn(e),
    s = j6r(Bn(n).slice(-he), he);
  return s ? `${r}-cc-${s}` : r;
}
function $e(e, n, r, s) {
  return `${e}/devices/${encodeURIComponent(n)}_${encodeURIComponent(r)}/${encodeURIComponent(s)}/bridge`;
}
function Ke(e, n) {
  let r, s;
  try {
    (r = new URL(e)), (s = new URL(n));
  } catch {
    return !1;
  }
  let a = OH(r.hostname);
  return (
    r.origin === s.origin &&
    r.username === "" &&
    r.password === "" &&
    (r.protocol === "wss:" || (r.protocol === "ws:" && a))
  );
}
function Ve() {
  if (Nr.CLAUDE_REMOTE_TOOLS_BRIDGE_URL !== void 0) return Nr.CLAUDE_REMOTE_TOOLS_BRIDGE_URL;
  switch (g0()) {
    case "":
      return Ge;
    case "-staging-oauth":
      return je;
    default:
      return;
  }
}
function zho(e) {
  let n = e.transport ?? (XJ() ? "bridge" : "auto"),
    r = !1,
    s,
    a,
    h,
    k,
    b = !1,
    A = !1,
    v = !1,
    R = new Set(),
    B = !1,
    E,
    D,
    _ = { current: void 0 },
    w,
    P = (d) => (k ??= V(d)),
    V = async (d) => {
      if (((r = !0), a?.(), (a = void 0), b)) await O.catch(() => !1);
      s?.(), (s = void 0), h?.(), (h = void 0), _.current?.kit.dispose();
      let g = w?.dispose();
      (w = void 0), await N(d), await g;
    },
    N = async (d) => {
      let g = E;
      if (g === void 0) return;
      if (((E = void 0), await g.stop(), A)) l("tengu_device_bridge_stopped", { reason: p(d) });
    },
    q = async () => {
      let d =
          e.readiness ?? (await import("/$bunfs/root/chunk-b3cd7fgd.js")).createServingReadiness(),
        g = performance.now();
      await d.whenReady();
      let J = Math.round(performance.now() - g),
        { cloudClient: G } = e,
        Q = await (e.isEnabled ?? (() => Ivi({ cloudClient: G })))();
      if (((b = !0), !Q)) return !1;
      let L = e.isEgressAllowed ?? Jet;
      if (!L())
        return (
          t(
            "[deviceBridge] skipped: non-essential egress disabled, non-first-party provider, or remote sessions policy-denied",
          ),
          !1
        );
      if (r) return !1;
      if (n === "bridge" && (e.isBridgeRefused ?? yJs)())
        return (
          t(
            "[deviceBridge] skipped: the bridge cannot check a device proof and trusted devices are required or unknown",
          ),
          (v = !0),
          m("device_bridge_register", "trusted_devices_required_or_unknown"),
          e.onNotice?.(He, fd["serving_off.bridge_trusted_devices"]),
          !1
        );
      let I = await (e.getAccount ?? mq)(),
        j = e.orgUuid;
      if (!j || I.status !== "resolved")
        return (
          l("tengu_device_bridge_skipped", {
            missing_org: j === void 0,
            missing_account: I.status === "missing",
            account_mismatch: I.status === "mismatch",
          }),
          t(`[deviceBridge] skipped: ${j ? `account ${I.status}` : "no org"}`),
          !1
        );
      let { accountUuid: ge } = I,
        _e = lcr(acr);
      if (((D = ae()), D.setGroup(Tms, []), await vYe(), r)) return !1;
      let W = Khe(void 0, { ignoringMute: !0 });
      if (W === void 0) {
        if ((await Ljn(), r)) return !1;
      }
      let te =
        W === void 0 && nfn()
          ? await import("/$bunfs/root/chunk-93r4qd1e.js")
              .then((S) => S.gatherHostInventory(ke()))
              .catch((S) => {
                i(H(S));
                return;
              })
          : void 0;
      if (r) return !1;
      let en = void 0,
        nn = void 0,
        Te = e.toolGroupProviders ?? (await Qe(W));
      if (r) return !1;
      let X = [];
      (h = Xe(Te, {
        registry: D,
        holdStartUntil: (S) => X.push(S),
        sessionId: e.sessionId,
        serving: { offReason: W },
        getDeviceId:
          e.getDeviceId ??
          (() => {
            return;
          }),
        limiter: _e,
        storageV5: e.storageV5,
        servedSettingsChanged: e.servedSettingsChanged,
        ...(e.deviceMcpQuestion && { deviceMcpQuestion: e.deviceMcpQuestion }),
        servingKit: _,
        transport: n,
        readiness: d,
        ...(te !== void 0 && { hostInventory: te }),
        ...(w !== void 0 && { execution: w.execution }),
        sandboxRequiredNow: vst,
        ...(e.dirSync !== void 0 && { dirSync: e.dirSync }),
        ...(e.folderRelation !== void 0 && { folderRelation: e.folderRelation }),
        onNotice:
          e.onNotice ??
          ((S, we) => {
            t(`[remote-tools] ${S}: ${we}`);
          }),
      })),
        t(`[deviceBridge] start-up held on ${X.length} reads of its tool groups`);
      let be = performance.now();
      await Promise.allSettled(X);
      let ie = Math.round(performance.now() - be);
      if ((t(`[deviceBridge] start-up released after ${ie} ms`), r)) return !1;
      let ye = D;
      if (n === "bridge") {
        if (
          ((E = await qe({
            options: e,
            orgUuid: j,
            accountUuid: ge,
            registry: ye,
            isEgressAllowed: L,
            isStopped: () => r,
            onLivenessEvent: F,
            onTransportEvent: M,
          })),
          E === void 0 || r)
        )
          return (await E?.stop(), (E = void 0), !1);
      }
      let re = () => {
          if (!L()) P("egress_denied");
        },
        Se = e.isStillEnabled ?? (() => Bxt({ cloudClient: G }) === void 0),
        oe = () => {
          if (!Se()) t("[deviceBridge] stopping: the gate turned off"), P("gate_off");
        },
        Re = (e.onEgressGateChange ?? OD)(re),
        De = (e.onEnabledChange ?? Er)(oe);
      if (
        ((a = () => {
          Re(), De();
        }),
        re(),
        oe(),
        r)
      )
        return !1;
      if (
        ((A = !0),
        l("tengu_device_bridge_started", {
          account_source: p(I.source),
          transport: p(n),
          redial: !1,
          readiness_wait_ms: J,
          held_ms: ie,
        }),
        n === "auto" && !v)
      )
        (v = !0), c("device_bridge_register");
      return (E?.start(), !0);
    },
    M = (d) => {
      if (d.kind === "authenticated") {
        if ((R.clear(), (B = !1), !v)) (v = !0), c("device_bridge_register");
        ve(d);
        return;
      }
      let g = Ye(d);
      if (g === void 0) return;
      if (R.has(g)) return;
      R.add(g), ve(d);
    },
    F = (d) => {
      if (d.kind === "reconnect_exhausted") {
        if (!v) (v = !0), m("device_bridge_register", "reconnect_exhausted");
        if (B) return;
        B = !0;
      }
      Je(d);
    };
  s = (e.registerExitCleanup ?? Ut)(() => P("exit"));
  let O = q().catch((d) => {
      if (
        (t(`[deviceBridge] registration failed: ${H(d).message}`),
        l("tengu_device_bridge_start_failed", {}),
        !v)
      )
        (v = !0), m("device_bridge_register", "start_failed");
      return !1;
    }),
    Y = O.then((d) =>
      d && D !== void 0 && _.current !== void 0
        ? { kit: le(_.current.kit), source: pe(D) }
        : void 0,
    );
  return (
    O.then((d) => {
      if (!d && !r)
        s?.(),
          (s = void 0),
          h?.(),
          (h = void 0),
          _.current?.kit.dispose(),
          w?.dispose(),
          (w = void 0);
    }),
    {
      started: O,
      announceSettled: (d) => {
        if (d.kind === "announced" && _.current !== void 0)
          _.current.kit.workerReads = d.workerCapabilities ?? [];
      },
      serving: Y,
      stop: () => P("attach_ended"),
      heldServedCall: (d) => (r || _.current === void 0 ? kpe : _.current.kit.heldServedCall(d)),
    }
  );
}
async function qe({
  options: e,
  orgUuid: n,
  accountUuid: r,
  registry: s,
  isEgressAllowed: a,
  isStopped: h,
  onLivenessEvent: k,
  onTransportEvent: b,
}) {
  let A = We((e.getHostname ?? Fe)(), e.sessionId),
    v = e.getBridgeBaseUrl !== void 0 || Nr.CLAUDE_REMOTE_TOOLS_BRIDGE_URL !== void 0,
    R = (e.getBridgeBaseUrl ?? Ve)();
  if (R === void 0) {
    t("[deviceBridge] skipped: no device bridge for this OAuth environment");
    return;
  }
  let B = $e(R, n, r, A),
    {
      createDeviceMcpServer: E,
      deviceInfoProbeTool: D,
      parseJsonRpcMessage: _,
    } = await import("/$bunfs/root/chunk-5y2wnp3c.js");
  if (h()) return;
  let w = { getDeviceName: () => A, version: fe },
    P = D(w),
    V = D({ ...w, idle: !0 }),
    N = (C) => {
      let Q = s.definitions().every((L) => L.name === P.definition.name);
      s.setGroup(Tms, [Q ? V : P], C);
    };
  N();
  let q = s.subscribe(N),
    M = () => {
      q(), s.setGroup(Tms, []);
    },
    F = new ne({
      getUrl: () => B,
      getAccessToken: () => e.getAccessToken(),
      getTools: () => Ze(s),
      getDeviceId: e.getDeviceId,
      getSessionId: () => Xu(e.sessionId),
      parseMessage: _,
      createSocket: e.createSocket,
      isAllowedUrl: (C) => a() && (Joi(C) || (v && Ke(C, R))),
    }),
    {
      server: O,
      inFlightCalls: Y,
      whenIdle: d,
    } = E({ registry: s, version: fe, sessionId: e.sessionId });
  try {
    await O.connect(F);
  } catch (C) {
    throw (M(), C);
  }
  if (h()) {
    M(), await O.close();
    return;
  }
  let g = new Z({
      transport: F,
      announced: { hasUnservedChange: s.hasUnservedChange, inFlightCalls: Y, whenIdle: d },
      onEvent: k,
      onTransportEvent: b,
    }),
    J = s.subscribe((C) => g.requestReannounce(C)),
    G;
  return {
    start: () => g.start(),
    stop: () =>
      (G ??= (async () => {
        J(), M(), await Promise.allSettled([g.stop(), O.close()]);
      })()),
  };
}
function Ye(e) {
  switch (e.kind) {
    case "rejected":
      return `rejected:${e.phase}:${e.reason ?? ""}:${e.status ?? ""}`;
    case "closed":
      return `closed:${e.phase}:${e.code ?? ""}:${e.superseded}`;
    case "token_unavailable":
    case "handshake_timeout":
    case "socket_error":
    case "dial_failed":
      return e.kind;
    default:
      return;
  }
}
function ve(e) {
  switch (e.kind) {
    case "authenticated":
      l("tengu_device_bridge_connected", {
        protocol_version: e.protocolVersion,
        hb_interval_ms: e.timings.hbIntervalMs,
        staleness_ms: e.timings.stalenessMs,
        rpc_timeout_ms: e.timings.rpcTimeoutMs,
      });
      return;
    case "rejected":
      l("tengu_device_bridge_rejected", {
        phase: p(e.phase),
        reason: me(e.reason),
        status: xMe(e.status),
        slot_contention: e.slotContention,
      });
      return;
    case "closed":
      l("tengu_device_bridge_closed", {
        phase: p(e.phase),
        code: xMe(e.code),
        superseded: e.superseded,
      });
      return;
    case "token_unavailable":
    case "handshake_timeout":
    case "socket_error":
      l("tengu_device_bridge_connect_failed", { cause: p(e.kind) });
      return;
    case "dial_failed":
      l("tengu_device_bridge_connect_failed", { cause: p("dial_failed") });
      return;
    default:
      return;
  }
}
function Je(e) {
  switch (e.kind) {
    case "pong_timeout":
      l("tengu_device_bridge_pong_timeout", { consecutive: e.consecutive });
      return;
    case "reconnect_exhausted":
      l("tengu_device_bridge_reconnect_exhausted", {});
      return;
    case "heartbeat_unsupported":
      l("tengu_device_bridge_heartbeat_unsupported", { protocol_version: Pi(e.protocolVersion) });
      return;
    case "reannounce":
      l("tengu_device_bridge_reannounce", {
        reason: p(e.reason),
        outcome: p(e.outcome),
        inflight_at_start: e.inFlightAtStart,
        drained_ms: e.drainedMs,
        drain_timed_out: e.drainTimedOut,
      });
      return;
    case "reannounce_contended":
      l("tengu_device_bridge_reannounce_contended", { reason: p(e.reason) });
      return;
    default:
      return;
  }
}
async function Qe(e) {
  if (e === void 0 || _Nt(e))
    try {
      let [{ remoteToolServingGroupProvider: n }, { passthroughServingGroupProvider: r }, s] =
        await Promise.all([
          import("/$bunfs/root/chunk-g7h42jb2.js"),
          import("/$bunfs/root/chunk-kcv9m9x2.js"),
          void 0,
        ]);
      return e === void 0 ? [n(), r(), ...[]] : [n()];
    } catch (n) {
      i(H(n));
    }
  return [];
}
function Xe(e, n) {
  let r = e.flatMap((s) => {
    try {
      let a = s(n);
      return a ? [a] : [];
    } catch (a) {
      return (i(H(a)), []);
    }
  });
  return () =>
    r.forEach((s) => {
      try {
        s();
      } catch (a) {
        i(H(a));
      }
    });
}
function Ze(e) {
  let n = e.hasUnservedChange(),
    r = e.serve();
  if (!n) return r;
  let s = r.map((a) => a.name);
  return (
    t(
      `[deviceBridge] connect frame announces ${r.length} tools: ${s.slice(0, 12).join(", ")}${s.length > 12 ? ", \u2026" : ""}`,
    ),
    l("tengu_device_bridge_connect_frame", {
      tool_count: r.length,
      serves_bash: s.includes(Ee),
      serves_powershell: s.includes(kt),
      mcp_tool_count: U(s, (a) => a.includes("__")),
    }),
    r
  );
}
export { zho };
