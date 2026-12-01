// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ye, om } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie, A, Ze, H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { o, ce, x, I, Te, u, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Z1e, Gje, zje, JYn } from "/$bunfs/root/chunk-80fdvzwc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { vD, jnn, iDn, Nao, cOa, $vt, mOa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { xw, Que, koe, Lf, CW, din, cin } from "/$bunfs/root/chunk-dp4gr656.js";
import { mXr, tO } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { hd } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { H9s } from "/$bunfs/root/chunk-xzkd689e.js";
import { bie, Vge } from "/$bunfs/root/chunk-qq7bzm8v.js";
import { Tv, s2e, O4, hve, Dso } from "/$bunfs/root/chunk-pwjrdk19.js";
import { DMe, yir, j7a, _ir, fBn, Sir } from "/$bunfs/root/chunk-wac1ye0s.js";
import { FNt, zxe, fce } from "/$bunfs/root/chunk-x3pc8vx6.js";
import { w3e } from "/$bunfs/root/chunk-nmxv13n0.js";
import { uge, Qxn } from "/$bunfs/root/chunk-sdefdqdr.js";
import { Qso, Kw } from "/$bunfs/root/chunk-bnbk8hg2.js";
import { vSt, use } from "/$bunfs/root/chunk-jgkena3t.js";
import { Xce, GQ, Zkt, tvt } from "/$bunfs/root/chunk-7fpnmqhs.js";
import { c_i, cle } from "/$bunfs/root/chunk-jnrftexj.js";
import { Eir } from "/$bunfs/root/chunk-jmm0dygt.js";
import { Mir } from "/$bunfs/root/chunk-f1sz8drx.js";
import { Xzt } from "/$bunfs/root/chunk-bberqj3m.js";
import { Aqe } from "/$bunfs/root/chunk-123bzdsd.js";
import { Nlr } from "/$bunfs/root/chunk-ykj0w2mt.js";
import { Iel } from "/$bunfs/root/chunk-q9yh0c5d.js";
import { Uxt } from "/$bunfs/root/chunk-nky7p683.js";
import { bSe } from "/$bunfs/root/chunk-8dbfmcjp.js";
import { fZe } from "/$bunfs/root/chunk-qwq2xyse.js";
import { jDe } from "/$bunfs/root/chunk-hwn3r7w0.js";
import { BCs, Gkl } from "/$bunfs/root/chunk-mphdh0cv.js";
import { mq } from "/$bunfs/root/chunk-hmbsxxpm.js";
import { SG, W5e, $yt, $Yt, iUl } from "/$bunfs/root/chunk-hewyrh8x.js";
import { wz } from "/$bunfs/root/chunk-8kv6a4h2.js";
import { qi, E_ } from "/$bunfs/root/chunk-q2btnq5p.js";
import { k, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { Rl } from "/$bunfs/root/chunk-c966y96e.js";
import { randomUUID as Ne } from "crypto";
import { isDeepStrictEqual as Pt } from "util";
import { appendFile as Je } from "fs/promises";
function D(e, s, n) {
  return;
}
var _e = ["can_use_tool", "request_user_dialog", "hook_callback", ...fZe],
  we = [
    "elicitation",
    "mcp_message",
    "oauth_token_refresh",
    "host_auth_token_refresh",
    "remote_control_work_secret",
  ];
import { randomUUID as Q } from "crypto";
var et = new RegExp(`<${koe}[\\s>]`, "i"),
  tt = new RegExp(`</${koe}>`, "i");
function st(e) {
  return et.test(e) && tt.test(e);
}
var Pcs = new Set(["user", "env_manager_log"]),
  nt = new Map([
    ["thinking_tokens", ["estimated_tokens", "estimated_tokens_delta", "user_message_uuid"]],
    ["post_turn_summary", ["summarizes_uuid", "status_category", "status_detail", "needs_action"]],
    ["task_summary", ["detail"]],
    ["commands_changed", ["commands"]],
  ]);
function ke(e) {
  let s = e.subtype;
  if (e.type !== "system" || typeof s !== "string") return null;
  let n = nt.get(s);
  if (!n) return null;
  let r = { type: "system", subtype: s, uuid: e.uuid, session_id: e.session_id };
  for (let h of n) if (h in e) r[h] = e[h];
  return r;
}
var be = 500;
function Re(e) {
  if (
    e.startsWith("<bash-stdout") ||
    e.startsWith("<bash-stderr") ||
    e.startsWith("<local-command-stdout") ||
    e.startsWith("<local-command-stderr") ||
    e.startsWith(din) ||
    e.startsWith(`<${CW} `) ||
    e.startsWith(`<${CW}>`)
  )
    return !0;
  if (fce(e)) return !0;
  if (
    (e.startsWith(Z1e) || e.startsWith(FNt)) &&
    e.startsWith(
      "<",
      e.indexOf(`
`) + 1,
    )
  )
    return !0;
  let s = zxe.find((n) => e.startsWith(n));
  if (s !== void 0 && e.startsWith("<", s.length)) return !0;
  if (st(e)) return !0;
  return (
    e.includes("<bash-input>") ||
    e.includes(`<${xw}>`) ||
    e.includes("<user-memory-input>") ||
    e.includes(`<${Lf}`) ||
    e.includes("<mcp-resource-update") ||
    e.includes("<mcp-polling-update") ||
    e.includes(`<${cin}>`) ||
    e.includes(`<${Que}>`)
  );
}
function LRt(e) {
  if (e.tool_use_result !== void 0 || e.plugin_prompt !== void 0) return !0;
  let s = e.message?.content;
  if (typeof s === "string") return Re(s);
  return (
    Array.isArray(s) &&
    s.some(
      (n) =>
        typeof n === "object" &&
        n !== null &&
        "type" in n &&
        (n.type === "tool_result" ||
          (n.type === "text" && "text" in n && typeof n.text === "string" && Re(n.text))),
    )
  );
}
function dBn(e) {
  let s = e.message?.content;
  return (
    Array.isArray(s) &&
    !s.every(
      (n) =>
        typeof n === "object" && n !== null && (n.type !== "text" || typeof n.text === "string"),
    )
  );
}
function i_i(e) {
  return LRt(e) || dBn(e);
}
function a_i(e) {
  if (i_i(e)) return !0;
  let s = e.message?.content;
  return (
    typeof s === "string"
      ? [s]
      : Array.isArray(s)
        ? s.flatMap((r) =>
            typeof r === "object" && r !== null && r.type === "text" && typeof r.text === "string"
              ? [r.text]
              : [],
          )
        : []
  ).some(ot);
}
function ot(e) {
  let s = e.indexOf(`
`);
  return (
    (s === -1 || s === e.length - 1) &&
    (e.startsWith(Z1e) || e.startsWith(FNt) || zxe.some((n) => e.startsWith(n.trimEnd())))
  );
}
var rt = 3000,
  at = 50000;
async function Ce(e, s, n, r) {
  while (!0) {
    if ((await G(rt, r), r.aborted || Date.now() - e > at)) return;
    if (!n()) continue;
    let h = await s();
    if (
      h.outcome !== "failed" ||
      h.cause === "closed" ||
      (h.cause === "http" && h.status < 500 && h.status !== 408 && h.status !== 429)
    )
      return;
  }
}
var Pe = null,
  lt = 30000,
  ut = 300000,
  W = 5,
  J = 5000,
  ct = 30000,
  Ae = 30000,
  qe = 30000,
  ht = 1e4,
  pt = new Set([401, 403, 404]),
  mt = 4096,
  ft = {
    verified: "verified",
    verified_by_gate: "verified",
    verified_keyless_device: "verified",
    service_vouched: "verified",
    absent: "unverified",
    invalid: "unverified",
  };
function K(e) {
  return String(e)
    .slice(0, 64)
    .replace(/[^\x20-\x7e]/g, "?");
}
function gt(e) {
  if (typeof e !== "string") return "unknown";
  let s = e.startsWith("DEVICE_ATTESTATION_STATUS_") ? e.slice(26).toLowerCase() : e;
  return ft[s] ?? "unknown";
}
var St = 2000;
function Me(e, s, n) {
  let r = typeof e.created_at === "string" ? Date.parse(e.created_at) : NaN;
  if (Number.isNaN(r)) return { replayed: !0 };
  return { sentAt: r, replayed: r < s + St, ...(n !== void 0 && { ageMs: Ue(n, r) - r }) };
}
function vt(e) {
  let s = e.payload.type === "control_request" ? e.payload.request : void 0,
    n = typeof s === "object" && s !== null && "subtype" in s ? s.subtype : void 0,
    r = e.device_attestation_status;
  if (!(n === "hook_callback" || fZe.some((S) => S === n))) return {};
  let g = Object.hasOwn(e.payload, "remote_tool_gate") ? e.payload.remote_tool_gate : void 0,
    v =
      g === void 0 || g === null
        ? void 0
        : g === "caller_reauthored"
          ? "present"
          : g === jDe
            ? jDe
            : "other";
  return {
    ...(r !== void 0 &&
      r !== null && { attestationStatus: Vge(typeof r === "string" ? r.toUpperCase() : r) }),
    ...(v !== void 0 && { modeStamp: v }),
  };
}
function Ue(e, s) {
  let n = Date.now(),
    r = performance.now(),
    h = e.serviceMs + Math.max(n - e.wallMs, r - e.monotonicMs);
  if (s > h) return ((e.serviceMs = s), (e.wallMs = n), (e.monotonicMs = r), s);
  return h;
}
var _t = Qxn("ccr_worker", void 0),
  wt = "remote_tool_result_too_large",
  Rt = f(() => u({ error: u({ type: x("session_not_active") }) })),
  yt = f(() => u({ error: u({ resource: x("device_check_unavailable") }) })),
  kt = "tool_host_ended";
function le(e) {
  return typeof e === "object" && e !== null && "type" in e && typeof e.type === "string";
}
class he {
  sessionId;
  orgUuid;
  getAccessToken;
  callbacks;
  onAuth401;
  state = "idle";
  abortController = null;
  reconnectAttempts = 0;
  reconnectTimer = null;
  livenessTimer = null;
  driftTimer = null;
  closedCause = null;
  lastDriftCheck = 0;
  lastHealthyAt;
  downSince;
  driftRedial = !1;
  dialsSinceUp = 0;
  lastSequenceNum = 0;
  issuedRequestIds = new Set();
  liveOnlyRequestIds = new Set();
  ownRequestUuids = new Map();
  answeredToolUseIds = new bie(1000);
  trustedDeviceToken;
  trackedSends;
  servesSession;
  rediallingPastBudget = !1;
  failedRefreshes = 0;
  deviceCheckDownDials = 0;
  connectedSince = 0;
  resumed = !1;
  serviceClock = void 0;
  eventSigner;
  controlOnly;
  admitProjectPersonMessages;
  withholdTrustedDeviceToken;
  refusedFreshDeviceToken;
  constructor(
    e,
    s,
    n,
    r,
    h,
    g,
    {
      trackSends: v = !1,
      keepRedialling: S,
      eventSigner: w,
      controlOnly: R = !1,
      admitProjectPersonMessages: _ = !1,
      withholdTrustedDeviceToken: b = !1,
    } = {},
  ) {
    this.sessionId = e;
    this.orgUuid = s;
    this.getAccessToken = n;
    this.callbacks = r;
    this.onAuth401 = h;
    if (g !== void 0 && g > 0) this.lastSequenceNum = g;
    (this.trackedSends = v ? new Set() : null),
      (this.servesSession = S ?? (() => !1)),
      (this.eventSigner = w),
      (this.controlOnly = R),
      (this.admitProjectPersonMessages = _),
      (this.withholdTrustedDeviceToken = b);
  }
  get keepRedialling() {
    try {
      return this.servesSession();
    } catch {
      return !1;
    }
  }
  serviceTimeMs() {
    return this.serviceClock === void 0 ? void 0 : Ue(this.serviceClock, 0);
  }
  newestSequenceNum() {
    return this.lastSequenceNum;
  }
  sendsInFlight() {
    let e = [...(this.trackedSends ?? [])];
    return { count: e.length, settled: Promise.allSettled(e).then(() => {}) };
  }
  async flushSends(e) {
    let { count: s, settled: n } = this.sendsInFlight();
    if (s > 0) await ue(n, e);
  }
  async connect() {
    if (this.state === "connecting" || this.state === "connected") {
      t("[SessionsV2Client] Already connecting/connected");
      return;
    }
    if (this.closedCause === "deliberate") {
      t("[SessionsV2Client] Ignoring connect() \u2014 deliberately closed");
      return;
    }
    (this.state = "connecting"),
      (this.closedCause = null),
      this.dialsSinceUp++,
      (this.connectedSince = Date.now()),
      (this.resumed = this.lastSequenceNum > 0);
    let e = new URL(`${mn().BASE_API_URL}/v1/code/sessions/${this.sessionId}/events/stream`);
    if (this.lastSequenceNum > 0)
      e.searchParams.set("from_sequence_num", String(this.lastSequenceNum));
    if (this.controlOnly) e.searchParams.set("control_only", "1");
    let s = new AbortController();
    this.abortController = s;
    let n;
    try {
      n = await this.authHeaders();
    } catch (h) {
      if (this.abortController !== s) return;
      t(`[SessionsV2Client] Could not build the stream's credentials: ${d(h)}`, { level: "error" }),
        (this.abortController = null),
        this.handleStreamEnd();
      return;
    }
    let r = { ...n.headers, Accept: "text/event-stream" };
    if (s.signal.aborted || this.abortController !== s) return;
    if (this.lastSequenceNum > 0) r["Last-Event-ID"] = String(this.lastSequenceNum);
    t(`[SessionsV2Client] Connecting to ${e.href} (from_sequence_num=${this.lastSequenceNum})`),
      this.readStream(e, r, s, n.bearer, n.withheld);
  }
  loadTrustedDeviceToken() {
    if (this.withholdTrustedDeviceToken) return Promise.resolve("");
    let e = void 0,
      s = () => {
        if (this.trustedDeviceToken === e) this.trustedDeviceToken = void 0;
      },
      n = (async () => {
        try {
          let r = (await Tv()) ?? "";
          if (!r) s();
          return r;
        } catch (r) {
          return (
            s(),
            t(
              `[SessionsV2Client] trusted-device token unavailable, sending no td-v1 header: ${d(r)}`,
            ),
            ""
          );
        }
      })();
    return ((e = n), n);
  }
  rereadTrustedDeviceToken() {
    if (((this.trustedDeviceToken = void 0), Kw())) O4();
  }
  async recoverTrustedDeviceToken(e, s) {
    try {
      if (this.withholdTrustedDeviceToken) return !1;
      if (!(await Qso())) return !1;
      if (!Zkt(e)) return (s2e("[SessionsV2Client]", e), this.rereadTrustedDeviceToken(), !1);
      let n = await hve(s || void 0);
      if (!n) return !1;
      return ((this.trustedDeviceToken = Promise.resolve(n)), !0);
    } catch (n) {
      return (t(`[SessionsV2Client] trusted-device re-enrollment failed: ${d(n)}`), !1);
    }
  }
  async postEvents(e, s, n, { timeoutMs: r = qe, signal: h }) {
    let g = await _t(
      e,
      {
        method: "POST",
        headers: n,
        body: y(s),
        signal: h ? AbortSignal.any([h, AbortSignal.timeout(r)]) : AbortSignal.timeout(r),
        ...hd({ url: e }),
      },
      (R) => BCs(e, R),
    );
    if (g.ok) {
      let _ = (await g.json()).results?.[0],
        b = _ ? parseInt(String(_.sequence_num), 10) : NaN;
      return { ok: !0, sequence_num: isNaN(b) ? 0 : b };
    }
    let v,
      S = !1,
      w = g.status === 413;
    if (g.status === 403) {
      let R = await Z(g);
      v = Kw() || tvt(R)?.subReason !== void 0 ? GQ(R) : void 0;
    } else if (g.status === 409) S = await Tt(g);
    else if (g.status === 400) w = Et(await Z(g));
    else await wz(g);
    return {
      ok: !1,
      status: g.status,
      refusal: v,
      inactive: S,
      tooLarge: w,
      sentDeviceToken: n["X-Trusted-Device-Token"],
    };
  }
  async readStream(e, s, n, r, h) {
    let g,
      v = !1,
      S = setTimeout(() => {
        (v = !0), n.abort();
      }, Ae);
    try {
      g = await BCs(e.href, {
        method: "GET",
        headers: s,
        signal: n.signal,
        ...hd({ url: e.href }),
      });
    } catch (C) {
      if ((clearTimeout(S), this.abortController !== n)) return;
      if (v) {
        t(`[SessionsV2Client] Connect timed out after ${Ae}ms, reconnecting`, { level: "error" }),
          a("remote_connect", "remote_connect_timeout"),
          this.handleStreamEnd();
        return;
      }
      if (n.signal.aborted) return;
      if (
        (t(`[SessionsV2Client] Connect error: ${d(C)}`, { level: "error" }),
        a("remote_connect", "remote_connect_request_failed"),
        this.callbacks.onError?.(H(C)),
        this.abortController !== n)
      )
        return;
      this.handleStreamEnd();
      return;
    }
    if (!g.ok || !g.body) {
      t(`[SessionsV2Client] HTTP ${g.status} on SSE connect`, { level: "error" });
      let C = g.status === 403 ? await Ct(g) : void 0;
      if (C === void 0) await wz(g);
      if ((clearTimeout(S), this.abortController !== n)) return;
      if (g.status === 401 && (h || this.onAuth401)) {
        t(
          h
            ? "[SessionsV2Client] 401 on SSE connect that carried no credential \u2014 asking the holder again"
            : "[SessionsV2Client] 401 on SSE connect \u2014 refreshing",
        ),
          m("remote_connect", "remote_connect_auth_401");
        let P = h
          ? await tO(r, "withheld").then(
              () => this.nextDialCarriesCredential(),
              () => this.nextDialCarriesCredential(),
            )
          : await (this.onAuth401?.(r) ?? Promise.resolve(!1)).catch(() => !1);
        if (this.abortController !== n) return;
        if (
          ((this.failedRefreshes = P ? 0 : this.failedRefreshes + 1),
          this.failedRefreshes >= (h ? 1 : W) && this.reconnectAttempts >= W && this.keepRedialling)
        ) {
          m("remote_connect", "remote_connect_reconnect_exhausted"),
            (this.state = "closed"),
            (this.closedCause = "exhausted"),
            this.callbacks.onClose?.();
          return;
        }
        this.handleStreamEnd();
        return;
      }
      if (C?.reason === "untrusted_device") {
        let P = await this.recoverTrustedDeviceToken(C.about, s["X-Trusted-Device-Token"]);
        if (this.abortController !== n) return;
        if (P) {
          t("[SessionsV2Client] untrusted_device on SSE connect \u2014 re-enrolled, reconnecting"),
            a("remote_connect", "remote_connect_untrusted_device"),
            this.handleStreamEnd();
          return;
        }
      }
      if (C?.reason === "device_check_unavailable") {
        t("[SessionsV2Client] trusted-device check is down, reconnecting"),
          a("remote_connect", "remote_connect_device_check_down"),
          this.deviceCheckDownDials++,
          this.handleStreamEnd("device_check_down");
        return;
      }
      if (pt.has(g.status)) {
        m(
          "remote_connect",
          C?.reason === "untrusted_device" && C.about.kind === "unrecognized"
            ? "remote_connect_unknown_sub_reason"
            : "remote_connect_permanent_failure",
          De(s),
        ),
          (this.state = "closed"),
          (this.closedCause = "permanentHttp"),
          this.callbacks.onClose?.(C?.reason);
        return;
      }
      a("remote_connect", "remote_connect_http_error"), this.handleStreamEnd();
      return;
    }
    if ((clearTimeout(S), this.abortController !== n)) {
      g.body.cancel().catch(() => {});
      return;
    }
    let w = Date.parse(g.headers.get("date") ?? "");
    if (Number.isNaN(w))
      (this.serviceClock = void 0),
        t(
          "[SessionsV2Client] The stream answered without a Date header: frames on it cannot be dated against the service clock",
          { level: "warn" },
        );
    else
      (this.connectedSince = w),
        (this.serviceClock = { serviceMs: w, wallMs: Date.now(), monotonicMs: performance.now() });
    (this.state = "connected"),
      (this.reconnectAttempts = 0),
      (this.rediallingPastBudget = !1),
      (this.failedRefreshes = 0),
      (this.deviceCheckDownDials = 0);
    let R = {
      gapMs: this.downSince === void 0 ? 0 : Date.now() - this.downSince,
      driftRedial: this.driftRedial,
    };
    if (this.downSince !== void 0)
      l("tengu_remote_stream_regained", {
        gap_ms: R.gapMs,
        attempts: this.dialsSinceUp,
        drift_redial: R.driftRedial,
        keeps_redialling: this.keepRedialling,
      });
    (this.downSince = void 0),
      (this.driftRedial = !1),
      (this.dialsSinceUp = 0),
      this.resetLivenessTimer(),
      this.startDriftWatch(),
      t("[SessionsV2Client] Connected"),
      c("remote_connect", De(s)),
      this.callbacks.onConnected?.(R);
    let _ = g.body.getReader(),
      b;
    try {
      while (!0) {
        let { done: C, value: P } = await _.read();
        if (this.abortController !== n) return;
        if (C) break;
        let O = w3e(b, P);
        b = O.state;
        for (let M of O.events) {
          if (this.abortController !== n) return;
          if (M.kind === "event" && !M.data) continue;
          if ((this.resetLivenessTimer(), M.kind === "event" && M.event && M.data)) {
            this.handleFrame(M.event, M.id, M.data);
            let F = this.callbacks.holdsStream?.();
            if (F !== void 0) await F;
          }
        }
      }
    } catch (C) {
      if (n.signal.aborted) return;
      t(`[SessionsV2Client] Stream read error: ${d(C)}`, { level: "error" }),
        a("remote_connect", "remote_connect_stream_error");
    } finally {
      _.releaseLock();
    }
    if (!n.signal.aborted) t("[SessionsV2Client] Stream ended"), this.handleStreamEnd();
  }
  handleFrame(e, s, n) {
    let r;
    try {
      r = te(n);
    } catch (h) {
      i(
        Ze(
          Error(`[SessionsV2Client] Failed to parse ${e} frame: ${d(h)}`),
          "SessionsV2Client: failed to parse event frame",
        ),
      ),
        a("remote_connect", "remote_connect_frame_parse_failed");
      return;
    }
    switch (e) {
      case "client_event": {
        let h = r,
          g = parseInt(s ?? String(h.sequence_num), 10);
        if (!isNaN(g) && g > this.lastSequenceNum) this.lastSequenceNum = g;
        if (!le(h.payload)) {
          t(
            `[SessionsV2Client] Dropping client_event with no payload.type (event_type=${h.event_type})`,
          );
          return;
        }
        if (h.payload.type === "control_response") {
          let { response: S } = h.payload;
          if (!S || typeof S !== "object" || typeof S.request_id !== "string") {
            t(`[SessionsV2Client] Dropping malformed control_response from source=${h.source}`, {
              level: "warn",
            });
            return;
          }
        }
        let v = fBn(h.payload);
        if (v !== void 0) {
          iDn(
            (S) =>
              this.callbacks.onDeviceAskFrame?.({
                askId: v,
                payload: S,
                source: h.source,
                senderAccountId: _ir(h.sent_by_account_id),
              }),
            h.payload,
            "SessionsV2Client",
          );
          return;
        }
        if (h.payload.type === "user") {
          if (
            h.source !== "worker" &&
            LRt(h.payload) &&
            !(
              this.admitProjectPersonMessages &&
              Pe !== null &&
              Pe.isProjectPersonEvent(h.payload, h.source)
            )
          ) {
            t(
              `[SessionsV2Client] Dropping worker-output-shaped user frame from source=${h.source} \u2014 only the worker produces tool results and execution output`,
              { level: "warn" },
            );
            return;
          }
          if (dBn(h.payload)) {
            t(
              `[SessionsV2Client] Dropping user frame with malformed content from source=${h.source}`,
              { level: "warn" },
            );
            return;
          }
          let S = h.payload.message?.content;
          if (!h.payload.parent_tool_use_id && Array.isArray(S)) {
            for (let w of S)
              if (w.type === "tool_result") this.answeredToolUseIds.add(w.tool_use_id);
          }
        }
        if (h.payload.type === "control_request" || h.payload.type === "control_response")
          this.callbacks.onStoredControlFrame?.({
            payload: h.payload,
            source: h.source,
            sequenceNum: isNaN(g) ? void 0 : g,
          });
        if (h.source !== "worker") {
          if (h.payload.type === "control_request" && h.payload.request?.subtype === "set_model")
            this.callbacks.onModelSwitchRequested?.(h.payload.request_id);
          if (h.payload.type === "control_response") {
            if (this.issuedRequestIds.has(h.payload.response.request_id)) {
              t(
                `[SessionsV2Client] Dropping control_response for this client's request_id from source=${h.source} \u2014 only the worker may answer our RPCs`,
                { level: "warn" },
              );
              return;
            }
            if (
              h.payload.response.pending_user_dialog_requests ||
              h.payload.response.pending_permission_requests ||
              h.payload.response.pending_elicitation_requests ||
              "error_code" in h.payload.response
            ) {
              t(
                `[SessionsV2Client] Stripping worker-only fields from control_response with source=${h.source}`,
              );
              let {
                pending_user_dialog_requests: S,
                pending_permission_requests: w,
                pending_elicitation_requests: R,
                ..._
              } = h.payload.response;
              if ("error_code" in _) delete _.error_code;
              this.deliver(
                { ...h.payload, response: _ },
                {
                  source: h.source,
                  ...(!isNaN(g) && { sequenceNum: g }),
                  ...Me(h, this.connectedSince, this.serviceClock),
                  ...(this.resumed && { resumed: !0 }),
                },
              );
              return;
            }
          } else if (!Pcs.has(h.payload.type)) {
            if (
              h.payload.type === "control_request" &&
              typeof h.payload.request_id === "string" &&
              this.issuedRequestIds.has(h.payload.request_id)
            ) {
              let S = "uuid" in h.payload ? h.payload.uuid : void 0;
              if (typeof S !== "string" || S !== this.ownRequestUuids.get(h.payload.request_id)) {
                t(
                  `[SessionsV2Client] A copy of own request ${K(h.payload.request_id)} from source=${K(h.source)} under another event uuid \u2014 ignored`,
                );
                return;
              }
              let w = gt(h.device_attestation_status);
              if (
                (t(
                  `[SessionsV2Client] Own request ${K(h.payload.request_id)} echoed from source=${K(h.source)}: device proof ${K(h.device_attestation_status)} (${w})`,
                ),
                w === "unverified")
              )
                this.rereadTrustedDeviceToken();
              this.callbacks.onOwnRequestEchoed?.(h.payload.request_id, w);
              return;
            }
            t(`[SessionsV2Client] Dropping ${h.payload.type} from source=${h.source}`);
            return;
          }
        } else if (h.payload.type === "control_response")
          this.issuedRequestIds.delete(h.payload.response.request_id),
            this.liveOnlyRequestIds.delete(h.payload.response.request_id),
            this.ownRequestUuids.delete(h.payload.response.request_id);
        this.deliver(h.payload, {
          source: h.source,
          ...(!isNaN(g) && { sequenceNum: g }),
          ...Me(h, this.connectedSince, this.serviceClock),
          ...(this.resumed && { resumed: !0 }),
          ...(h.source === "worker" && vt(h)),
        });
        return;
      }
      case "ephemeral_event": {
        let h = r;
        if (h?.event_type === kt) {
          let v = typeof h.payload === "object" && h.payload !== null ? h.payload : {},
            { work_id: S, reason: w } = v;
          try {
            this.callbacks.onToolHostEnded?.({
              workId: typeof S === "string" ? S : void 0,
              reason: typeof w === "string" ? w : void 0,
            });
          } catch (R) {
            t(`[SessionsV2Client] tool_host_ended handler threw: ${d(R)}`, { level: "error" });
          }
          return;
        }
        let g = h.payload;
        if (le(h.payload)) {
          if (
            h.payload.type === "control_response" &&
            typeof h.payload.response?.request_id === "string" &&
            this.liveOnlyRequestIds.delete(h.payload.response.request_id)
          ) {
            this.issuedRequestIds.delete(h.payload.response.request_id),
              this.ownRequestUuids.delete(h.payload.response.request_id);
            let {
              pending_user_dialog_requests: S,
              pending_permission_requests: w,
              pending_elicitation_requests: R,
              ..._
            } = h.payload.response;
            this.deliver({ ...h.payload, response: _ }, { source: "worker" });
            return;
          }
          let v = ke(g);
          if (v && le(v)) {
            this.deliver(v, {});
            return;
          }
          if (
            h.payload.type === "tool_progress" &&
            h.payload.heartbeat === !0 &&
            typeof h.payload.parent_tool_use_id === "string" &&
            !this.answeredToolUseIds.has(h.payload.parent_tool_use_id) &&
            !(
              typeof h.payload.tool_use_id === "string" && h.payload.tool_use_id.startsWith("hook-")
            )
          ) {
            this.deliver(h.payload, {});
            return;
          }
          if (h.payload.type !== "stream_event") {
            t(`[SessionsV2Client] Dropping ${h.payload.type} on ephemeral channel`);
            return;
          }
          if (!c_i(h.payload.event)) {
            t("[SessionsV2Client] Dropping malformed stream_event on ephemeral channel", {
              level: "warn",
            });
            return;
          }
          this.deliver(h.payload, {});
        }
        return;
      }
      case "catch_up_truncated":
        t("[SessionsV2Client] catch_up_truncated \u2014 transcript gap"),
          a("remote_connect", "remote_catch_up_truncated"),
          this.callbacks.onCatchUpTruncated?.();
        return;
      case "session_update": {
        let h = it(r, "connection_status");
        if (typeof h === "string")
          try {
            this.callbacks.onWorkerConnectionStatus?.(h);
          } catch (g) {
            t(`[SessionsV2Client] worker connection status handler threw: ${d(g)}`, {
              level: "error",
            });
          }
        else t("[SessionsV2Client] Ignoring session_update frame");
        return;
      }
      case "security_update": {
        let h = it(r, "security_tier");
        if (
          (t(`[SessionsV2Client] security_update: tier ${typeof h === "string" ? K(h) : typeof h}`),
          h === "elevated")
        )
          try {
            this.callbacks.onSecurityTierRaised?.();
          } catch (g) {
            t(`[SessionsV2Client] security tier handler threw: ${d(g)}`, { level: "error" });
          }
        return;
      }
      case "delivery_update": {
        let h = k(r) ? r : {},
          { event_id: g, status: v } = h;
        if (typeof g !== "string" || typeof v !== "string") {
          t("[SessionsV2Client] Ignoring delivery_update frame");
          return;
        }
        try {
          this.callbacks.onDeliveryUpdate?.({ eventId: g, status: v });
        } catch (S) {
          i(
            new A(
              `[SessionsV2Client] delivery update handler threw: ${d(S)}`,
              "SessionsV2Client: delivery update handler threw",
            ),
          );
        }
        return;
      }
      default:
        t(`[SessionsV2Client] Unknown SSE event type '${e}'`, { level: "warn" });
        return;
    }
  }
  deliver(e, s) {
    if (!iDn((n) => this.callbacks.onMessage(n, s), e, "SessionsV2Client"))
      a("remote_connect", "remote_connect_frame_handler_threw");
  }
  handleStreamEnd(e) {
    if (
      (this.markDown(), this.clearLivenessTimer(), this.clearDriftWatch(), this.state === "closed")
    )
      return;
    this.abortController = null;
    let s = this.reconnectAttempts >= W;
    if (s && !this.keepRedialling) {
      t(`[SessionsV2Client] Reconnect budget exhausted (${W}), closing`),
        m("remote_connect", "remote_connect_reconnect_exhausted"),
        (this.state = "closed"),
        (this.closedCause = "exhausted"),
        this.callbacks.onClose?.();
      return;
    }
    if (!s) this.reconnectAttempts++;
    else if (!this.rediallingPastBudget)
      (this.rediallingPastBudget = !0),
        a("remote_connect", "remote_connect_redialling_past_budget");
    this.state = "idle";
    let n = Rl({
      baseMs: Mir,
      ...(e === "device_check_down"
        ? { attempt: this.deviceCheckDownDials, capMs: ut }
        : { attempt: s ? 1 / 0 : this.reconnectAttempts, capMs: lt }),
    });
    if (
      (t(
        `[SessionsV2Client] Reconnecting in ${Math.round(n)}ms (attempt ${this.reconnectAttempts}/${this.keepRedialling ? "\u221E" : W}, from_sequence_num=${this.lastSequenceNum})`,
      ),
      (this.reconnectTimer = setTimeout(() => {
        if (((this.reconnectTimer = null), this.state === "closed")) return;
        this.connect();
      }, n)),
      !s)
    )
      this.callbacks.onReconnecting?.();
  }
  onLivenessTimeout = () => {
    (this.livenessTimer = null),
      t("[SessionsV2Client] Liveness timeout, reconnecting", { level: "warn" });
    try {
      let e = Date.now();
      this.callbacks.onStreamSilent?.({
        suspended: e - this.lastDriftCheck > J * 2 || e - (this.lastHealthyAt ?? e) > Xzt + J * 2,
      });
    } catch (e) {
      let s = e instanceof Error ? e : Error("not an Error");
      i(s);
    }
    this.abortController?.abort(), (this.abortController = null), this.handleStreamEnd();
  };
  markDown() {
    Gkl();
    let e = Date.now();
    this.downSince ??=
      this.lastHealthyAt !== void 0 && e - this.lastHealthyAt >= ct ? this.lastHealthyAt : e;
  }
  resetLivenessTimer() {
    (this.lastHealthyAt = Date.now()),
      this.clearLivenessTimer(),
      (this.livenessTimer = setTimeout(this.onLivenessTimeout, Xzt));
  }
  clearLivenessTimer() {
    if (this.livenessTimer) clearTimeout(this.livenessTimer), (this.livenessTimer = null);
  }
  startDriftWatch() {
    this.clearDriftWatch(),
      (this.lastDriftCheck = Date.now()),
      (this.driftTimer = setInterval(() => {
        let e = Date.now(),
          s = e - this.lastDriftCheck;
        if (((this.lastDriftCheck = e), s > J * 2 && this.state === "connected"))
          t(`[SessionsV2Client] Wall-clock drift ${s}ms \u2014 reconnecting after suspend`),
            this.reconnectAfterSuspend();
      }, J)),
      this.driftTimer.unref?.();
  }
  clearDriftWatch() {
    if (this.driftTimer) clearInterval(this.driftTimer), (this.driftTimer = null);
  }
  sendEvent(e) {
    return this.trackSend(
      this.postEvent(e).then((s) =>
        s.outcome === "accepted" ? { sequence_num: s.sequence_num } : null,
      ),
    );
  }
  trackSend(e) {
    if (this.trackedSends !== null) {
      let s = this.trackedSends;
      s.add(e);
      let n = () => {
        s.delete(e);
      };
      e.then(n, n);
    }
    return e;
  }
  async postEvent(e, s = {}) {
    if (this.state === "closed")
      return (
        t("[SessionsV2Client] Cannot send: closed", { level: "warn" }),
        m("remote_send_event", "remote_send_event_closed"),
        { outcome: "failed", cause: "closed" }
      );
    let n = `${mn().BASE_API_URL}/v1/code/sessions/${this.sessionId}/events`;
    try {
      let r = performance.now(),
        h = await jnn(this.eventSigner, this.sessionId, e),
        g = performance.now(),
        v = { session_id: this.sessionId, events: [h] },
        { headers: S, bearer: w, withheld: R } = await this.authHeaders(),
        _ = await this.postEvents(n, v, S, s);
      if (!_.ok && _.status === 401 && R)
        t(
          "[SessionsV2Client] 401 on a POST that carried no credential \u2014 asking the holder again + one resend",
        ),
          await tO(w, "withheld").catch(() => {}),
          (_ = await this.postEvents(n, v, (await this.authHeaders()).headers, s));
      else if (!_.ok && _.status === 401 && this.onAuth401) {
        if (
          (t("[SessionsV2Client] 401 on POST \u2014 refreshing + retry"), await this.onAuth401(w))
        )
          _ = await this.postEvents(n, v, (await this.authHeaders()).headers, s);
      }
      let b = !1;
      if (
        !_.ok &&
        _.refusal !== void 0 &&
        Kw() &&
        (await this.recoverTrustedDeviceToken(_.refusal, _.sentDeviceToken))
      ) {
        t("[SessionsV2Client] untrusted_device on POST \u2014 re-enrolled, retrying");
        let C = (await this.authHeaders()).headers;
        if (
          ((_ = await this.postEvents(n, v, C, s)), (b = !0), !_.ok && _.refusal && Zkt(_.refusal))
        )
          this.refusedFreshDeviceToken = _.sentDeviceToken;
      }
      if (!_.ok) {
        if (
          (t(
            `[SessionsV2Client] POST /events returned ${_.status}${_.inactive ? " (session not active)" : ""}${_.tooLarge ? " (too large)" : ""}`,
            { level: "warn" },
          ),
          _.inactive)
        )
          return (
            a("remote_send_event", "remote_send_event_session_inactive"),
            { outcome: "session_inactive" }
          );
        let C = _.refusal && Zkt(_.refusal) ? "untrusted_device" : "unknown";
        return (
          m(
            "remote_send_event",
            _.tooLarge
              ? "remote_send_event_too_large"
              : _.refusal?.kind === "signature_wanted"
                ? "remote_send_event_signature_wanted"
                : _.refusal?.kind === "unrecognized"
                  ? "remote_send_event_unknown_sub_reason"
                  : "remote_send_event_http_error",
            _.status === 403 ? { reason: p(C) } : void 0,
          ),
          {
            outcome: "failed",
            cause: "http",
            status: _.status,
            ...(_.tooLarge && { tooLarge: !0 }),
            ...(_.status === 403 && {
              refusal: {
                code: C,
                signInMayCure:
                  !this.withholdTrustedDeviceToken &&
                  (!_.sentDeviceToken ||
                    (Kw() && _.sentDeviceToken !== this.refusedFreshDeviceToken)),
              },
            }),
          }
        );
      }
      if (b) a("remote_send_event", "remote_send_event_untrusted_device");
      else c("remote_send_event");
      return {
        outcome: "accepted",
        sequence_num: _.sequence_num,
        signMs: Math.round(g - r),
        postMs: Math.round(performance.now() - g),
      };
    } catch (r) {
      if (
        (t(`[SessionsV2Client] POST /events failed: ${d(r)}`, { level: "warn" }),
        !s.signal?.aborted)
      )
        m("remote_send_event", "remote_send_event_request_failed");
      return { outcome: "failed", cause: Oe(r) ? "timeout" : "network" };
    }
  }
  async ping(e) {
    if (this.state === "closed") return { outcome: "failed", cause: "closed" };
    try {
      let s = await this.postPing(e),
        n =
          s.status === 401 && !s.withheld && (await this.onAuth401?.(s.bearer))
            ? await this.postPing(e)
            : s;
      if (n.ok) return { outcome: "accepted" };
      return (
        t(`[SessionsV2Client] POST /ping returned ${n.status}`, { level: "warn" }),
        { outcome: "failed", cause: "http" }
      );
    } catch (s) {
      let n = Oe(s) ? "timeout" : "network";
      return (
        t(`[SessionsV2Client] POST /ping failed: ${n}`, { level: "warn" }),
        { outcome: "failed", cause: n }
      );
    }
  }
  async postPing(e) {
    let s = `${mn().BASE_API_URL}/v1/code/sessions/${this.sessionId}/ping`,
      { headers: n, bearer: r, withheld: h } = await this.authHeaders(),
      g = await BCs(s, {
        method: "POST",
        headers: n,
        body: y({ cause: e }),
        signal: AbortSignal.timeout(qe),
        ...hd({ url: s }),
      });
    return (await wz(g), { ok: g.ok, status: g.status, bearer: r, withheld: h });
  }
  sendControlResponse(e, s = Q(), n = {}) {
    return (
      t("[SessionsV2Client] Sending control_response"),
      this.trackSend(this.postEvent({ ...e, uuid: s }, n))
    );
  }
  sendControlRequest(e, s) {
    return this.postControlRequest(e, s)?.requestId ?? null;
  }
  postControlRequest(e, s, n) {
    if (this.state === "closed")
      return (t("[SessionsV2Client] Cannot send control_request: closed", { level: "warn" }), null);
    let r = Q();
    if (
      (this.issuedRequestIds.add(r),
      (e.subtype === "mcp_authenticate" ||
        e.subtype === "mcp_status" ||
        e.subtype === "read_file" ||
        e.subtype === "ui_render") &&
        e.liveReply === !0)
    )
      this.liveOnlyRequestIds.add(r);
    if (this.issuedRequestIds.size > be) {
      t(
        "[SessionsV2Client] issuedRequestIds overflow \u2014 evicting oldest unanswered request_id",
        { level: "warn" },
      );
      let S = this.issuedRequestIds.values().next().value;
      if (S !== void 0)
        this.issuedRequestIds.delete(S),
          this.liveOnlyRequestIds.delete(S),
          this.ownRequestUuids.delete(S);
    }
    let h = { type: "control_request", request_id: r, request: e, uuid: Q() };
    this.ownRequestUuids.set(r, h.uuid),
      t(`[SessionsV2Client] Sending control_request: ${e.subtype}`);
    let g = Date.now(),
      v = this.trackSend(
        this.postEvent(h).then((S) => {
          if (S.outcome === "session_inactive" || (S.outcome === "failed" && S.cause === "http"))
            s?.(r);
          else if (S.outcome === "failed" && n)
            Ce(
              g,
              () => (
                t(`[SessionsV2Client] Sending control_request ${r} (${e.subtype}) again`),
                this.trackSend(this.postEvent(h, { timeoutMs: ht, signal: n }))
              ),
              () => this.isConnected(),
              n,
            ).catch(i);
          return S;
        }),
      );
    return { requestId: r, posted: v };
  }
  sendControlCancelRequest(e) {
    if (this.state === "closed") return;
    t(`[SessionsV2Client] Sending control_cancel_request: ${e}`),
      this.sendEvent({ type: "control_cancel_request", request_id: e, uuid: Q() });
  }
  isConnected() {
    return this.state === "connected";
  }
  close() {
    if (
      (t("[SessionsV2Client] Closing"),
      (this.state = "closed"),
      (this.closedCause = "deliberate"),
      this.clearLivenessTimer(),
      this.clearDriftWatch(),
      this.reconnectTimer)
    )
      clearTimeout(this.reconnectTimer), (this.reconnectTimer = null);
    this.abortController?.abort(), (this.abortController = null);
  }
  reconnect() {
    if (this.closedCause === "deliberate") {
      t("[SessionsV2Client] Ignoring reconnect() \u2014 deliberately closed");
      return;
    }
    if (
      (t("[SessionsV2Client] Force reconnect"),
      this.markDown(),
      (this.reconnectAttempts = 0),
      (this.failedRefreshes = 0),
      (this.deviceCheckDownDials = 0),
      this.clearLivenessTimer(),
      this.clearDriftWatch(),
      this.reconnectTimer)
    )
      clearTimeout(this.reconnectTimer), (this.reconnectTimer = null);
    this.abortController?.abort(),
      (this.abortController = null),
      (this.state = "idle"),
      this.connect();
  }
  reconnectAfterSuspend() {
    if (this.state === "closed" || (this.driftRedial && this.state === "connecting")) return;
    (this.driftRedial = !0), this.reconnect();
  }
  isRevivable() {
    return this.closedCause === "exhausted";
  }
  reviveAfterExhaustion() {
    if (
      !(
        this.keepRedialling &&
        this.state === "idle" &&
        this.reconnectAttempts >= W &&
        this.reconnectTimer !== null
      ) &&
      this.closedCause !== "exhausted"
    )
      return !1;
    return (a("remote_connect", "remote_connect_revived_by_user_send"), this.reconnect(), !0);
  }
  nextDialCarriesCredential() {
    try {
      return mXr(this.getAccessToken()) !== null;
    } catch {
      return !1;
    }
  }
  async authHeaders() {
    let e = await (this.trustedDeviceToken ??= this.loadTrustedDeviceToken()),
      s = this.getAccessToken(),
      n = mXr(s);
    return {
      headers: {
        ...(n !== null && { Authorization: `${bt}${n}` }),
        "Content-Type": "application/json",
        "anthropic-version": "2023-06-01",
        "anthropic-client-platform": E_(),
        "x-organization-uuid": this.orgUuid,
        "User-Agent": qi(),
        ...(e && { "X-Trusted-Device-Token": e }),
      },
      bearer: n ?? s,
      withheld: n === null,
    };
  }
}
var bt = "Bearer ";
function De(e) {
  return {
    trusted_device_token_sent: e["X-Trusted-Device-Token"] !== void 0,
    device_identity_flag_on: Kw(),
  };
}
async function Ct(e) {
  let s = await Z(e);
  if (yt().safeParse(s).success) return { reason: "device_check_unavailable" };
  let n = GQ(s);
  return n !== void 0
    ? { reason: "untrusted_device", about: n }
    : { reason: Xce(s) === "session_stale_relogin" ? "session_stale_relogin" : void 0 };
}
function Et(e) {
  return e !== void 0 && y(e).includes(wt);
}
async function Tt(e) {
  return Rt().safeParse(await Z(e)).success;
}
async function Z(e) {
  try {
    let s = await uge(e.body, mt);
    return te(new TextDecoder().decode(s));
  } catch {
    return;
  }
}
function Oe(e) {
  return e instanceof Error && e.name === "TimeoutError";
}
var je = 1000,
  At = 8,
  gir = 200,
  qt = 64,
  Mt = 128,
  It = {
    can_use_tool: f(() =>
      u({
        request_id: o(),
        request: Fn({
          subtype: x("can_use_tool"),
          tool_name: o(),
          input: Te(o(), ce()),
          tool_use_id: o(),
        }),
      }),
    ),
    request_user_dialog: f(() =>
      u({
        request_id: o(),
        request: Fn({
          subtype: x("request_user_dialog"),
          dialog_kind: o(),
          payload: Te(o(), ce()),
        }),
      }),
    ),
  };
function Ocs(e, s) {
  let n = It[s]().safeParse(e);
  if (!n.success) return null;
  return { type: "control_request", request_id: n.data.request_id, request: n.data.request };
}
var Dt = f(() => u({ subtype: x("success"), response: u({ toolName: o() }) }));
function Ge(e) {
  return Dt().safeParse(e).data?.response.toolName;
}
function Ygo(e, s) {
  return typeof s === "string" && zje(Ge(e), s);
}
function Fe(e, s) {
  try {
    return Pt(e, s);
  } catch {
    return !1;
  }
}
function N(e, s) {
  if ((e.add(s), e.size > je)) {
    let n = e.values().next().value;
    if (n !== void 0) e.delete(n);
  }
}
function pe(e, s, n, r = gir) {
  if ((e.set(s, n), e.size > r)) {
    let h = e.keys().next().value;
    if (h !== void 0) e.delete(h);
  }
}
var l_i = ["can_use_tool", "request_user_dialog"],
  Ot = 30000,
  Ut = 16;
function JD(e) {
  return e.length > 80
    ? `${e.slice(0, 80).replace(/[^\x20-\x7e]/g, "?")}\u2026(+${e.length - 80})`
    : e.replace(/[^\x20-\x7e]/g, "?");
}
var B = 256,
  Nt = 3,
  Ft = 750,
  Lt = 35000;
function Y(e) {
  if (e.withheld) return "withheld";
  if (e.status === 429) return "http_429";
  if (e.status !== void 0) return "http_4xx";
  return e.cause ?? "unknown";
}
function Ht(e) {
  return e === "http_429" || e === "server" || e === "timeout" || e === "network";
}
var Ye = { timeout: "the service took too long to answer", network: "the connection failed" };
function L1d(e) {
  let s = Y(e);
  return s === "timeout" || s === "network" ? Ye[s] : void 0;
}
var Xgo = "cancelled",
  cBn = "withdrawn",
  Le = { outcome: "failed", cause: "closed" },
  Wt = 3,
  $t = new Set([
    "get_binary_version",
    "get_claude_code_memory",
    "get_context_usage",
    "get_plan",
    "get_session_cost",
    "get_settings",
    "get_workspace_diff",
    "list_models",
    "mcp_status",
    "reload_plugins",
    "side_question",
  ]);
function V(e) {
  return e.background !== !0 && e.answerExpected !== !1 && $t.has(e.subtype);
}
function xt(e) {
  return (
    e.type === "control_response" ||
    e.type === "assistant" ||
    e.type === "result" ||
    (e.type === "system" && e.subtype === "init")
  );
}
var Kt = f(() => u({ request: u({ subtype: o() }) })),
  Vt = f(() =>
    u({
      response: u({
        response: u({
          updatedPermissions: I(u({ type: ce() })).refine((e) =>
            e.some(({ type: s }) => s === "setMode"),
          ),
        }),
      }),
    }),
  ),
  He = 1500,
  Xe = [1000, 5000, 15000, 45000],
  We = Xe.length,
  Bt = 120000;
function d_i(e, s, n) {
  let r = n?.code === "untrusted_device",
    h =
      r &&
      n.signInMayCure &&
      !ye() &&
      !om() &&
      !vD() &&
      Dso() === "enrolls" &&
      Gje().kind !== "refused";
  switch (e) {
    case "permission":
      return `A permission answer you gave could not be delivered to the cloud session, which may still be waiting for it.${r ? " The service did not accept this computer as a trusted device." : ""}${h ? " To register it, run /login." : ""} If the session looks stuck, interrupt it and retry.`;
    case "dialog":
      return "A dialog answer you gave could not be delivered to the cloud session, which may still be waiting for it. If the session looks stuck, interrupt it and retry.";
    case "hook":
      return s === "overtaken"
        ? "A hook's decision from this machine did not reach the cloud session before it stopped waiting for it: if the hook's deadline passed the tool call it was judging may have run without it; if the turn was interrupted, nothing ran."
        : "A hook's decision from this machine could not be delivered to the cloud session, which waits for it until the hook's deadline and then proceeds without it. Interrupt the session if that tool call must not run.";
    case "tool":
      return s === "overtaken"
        ? "The result of work this machine did for the cloud session (such as a command it ran) did not reach the session before it stopped waiting for it."
        : "The result of work this machine did for the cloud session (such as a command it ran) could not be delivered; the session waits for it until its deadline and then carries on without it.";
  }
}
function $e({ response: e }) {
  return e.subtype === "success" && e.response?.behavior === "allow";
}
class uBn {
  config;
  callbacks;
  client = null;
  pendingPermissionRequests = new Map();
  undeliveredResponses = new Map();
  undeliveredHookIds = new Set();
  hookGiveUpsTold = new Set();
  pendingDialogRequests = new Set();
  pendingForwardedHooks = new Set();
  settledForwardedHookIds = new Set();
  workerSeenThisConnection = !1;
  selfHostedPoolNamed = void 0;
  replayedRefusalsAnswered = 0;
  seedRequestsArmed = !1;
  securityTierRaiseSeen = !1;
  pendingServedRequests = new Map();
  settledServedRequestIds = new Set();
  errorShapedControlResponseIds = new Set();
  seenControlResponseIds = new Set();
  seenSuccessToolNames = new Map();
  retiredPermissionRequestIds = new Set();
  reinstatablePermissionRequests = new Map();
  reinstatableDialogIds = new Set();
  pendingControlRequests = new Map();
  isAsleep = !1;
  wake = void 0;
  reposting = new Map();
  workerStarting = null;
  attachWaitsLeft = Wt;
  pendingModelSwitchIds = new Set();
  modelSwitchIds = new Set();
  sendGates = new Set();
  heldSends = new Set();
  withholdableHeldTold = !1;
  bashCommandHeldTold = !1;
  chainedSends = 0;
  lifetime = new AbortController();
  streamUp = new AbortController();
  bashOutputAwaited = new AbortController();
  bashOutputWaits = 0;
  sendJoined = Promise.withResolvers();
  serving = !1;
  firstSendReleased = !1;
  exitFlushRequested = !1;
  withheldPromptInFlight = null;
  sentAMessage = !1;
  sendsNow;
  movesBash;
  connections = 0;
  newestOwnMessageSequence = null;
  ownMessageUuids = new Set();
  anotherClientSent = ze();
  streamHold;
  askHistoryReadOn = 0;
  lastHeld = { issued: Promise.resolve(), posted: Promise.resolve() };
  pendingInterrupt = null;
  deviceAsks = null;
  constructor(e, s) {
    this.config = e;
    this.callbacks = s;
    if (e.consoleProfileBearer === !0) cOa(e.sessionId, e.orgUuid);
    if (
      ((this.sendsNow = e.seedWorkerSendsNow),
      (this.movesBash = e.seedWorkerMovesBash),
      e.onSelfHostedPool?.then((n) => {
        this.selfHostedPoolNamed = n;
      }),
      e.homeSeed !== void 0 && e.homeSeedHoldsFirstSend !== !1)
    )
      this.gateSendsOnSettings(e.homeSeed);
    if (e.withheldInitialPrompt !== void 0) {
      let n = e.withheldInitialPrompt;
      queueMicrotask(() => void this.sendWithheldInitialPrompt(n));
    }
  }
  connect() {
    t(`[RemoteSessionManager] Connecting to session ${this.config.sessionId}`);
    let e = {
      onMessage: (s, n) => this.handleMessage(s, n),
      onConnected: (s) => {
        t("[RemoteSessionManager] Connected"), (this.replayedRefusalsAnswered = 0);
        for (let n of this.undeliveredResponses.values())
          if (((n.failures = 0), n.giveUpOnSettle === "undelivered")) n.giveUpOnSettle = null;
        if (
          (this.resendUndeliveredResponses(),
          this.deviceAsks?.noteConnected(),
          (this.workerSeenThisConnection = !1),
          this.noteStreamLost(),
          this.securityTierRaiseSeen)
        )
          try {
            this.config.rebindEventSigner?.();
          } catch (n) {
            t(`[RemoteSessionManager] rebindEventSigner threw: ${d(n)}`, { level: "error" });
          }
        if (
          (this.callbacks.onConnected?.(s),
          !this.seedRequestsArmed && !this.lifetime.signal.aborted)
        ) {
          this.seedRequestsArmed = !0;
          let n = this.pendingPermissionRequests.size,
            r = [
              ...(this.config.seedSubagentRequests ?? []),
              ...(this.config.waitingPermissionRequests ?? []),
            ].map((g) =>
              iDn((v) => this.handleControlRequest(v, {}), g, "RemoteSessionManager, attach seed"),
            );
          if (r.length > 0 && !r.includes(!0))
            m("remote_permission_seed_adoption", "handler_threw");
          else if (r.includes(!1)) a("remote_permission_seed_adoption", "handler_threw");
          else if (r.length > 0) c("remote_permission_seed_adoption");
          let h = this.pendingPermissionRequests.size - n;
          if (h > 0 && this.config.seedSubagentRequests !== void 0)
            l("tengu_remote_subagent_requests_adopted", {
              count: h,
              subagents_asking_at_a_turn_end: this.config.seedAskersPastATurn?.length ?? 0,
            });
        }
      },
      onClose: (s) => {
        if (
          (t("[RemoteSessionManager] Disconnected"),
          this.noteStreamLost(),
          this.client?.isRevivable())
        )
          this.giveUpUndeliveredResponses();
        else this.dropUndeliveredResponses();
        this.endWorkerStart(), this.callbacks.onDisconnected?.(s);
      },
      onReconnecting: () => {
        (this.workerSeenThisConnection = !1),
          this.noteStreamLost(),
          t("[RemoteSessionManager] Reconnecting"),
          this.callbacks.onReconnecting?.();
      },
      onStreamSilent: (s) => this.callbacks.onStreamSilent?.(s),
      onDeliveryUpdate: ({ eventId: s, status: n }) => {
        if (/PROCESS(ING|ED)$/i.test(n)) {
          if (/PROCESSED$/i.test(n) && this.callbacks.onLineSettled?.(s)) return;
          this.callbacks.onLineTaken?.(s);
        }
      },
      onOwnRequestEchoed: (s, n) => {
        let r = this.pendingControlRequests.get(s);
        if (r?.onEchoed)
          this.pendingControlRequests.set(s, { ...r, onEchoed: void 0 }), r.onEchoed(n);
      },
      onStoredControlFrame: (s) => {
        if (s.source !== "worker") this.stopRepostsOvertakenBy(s.payload);
        this.callbacks.onStoredControlFrame?.(s);
      },
      onDeviceAskFrame: (s) => {
        D("in", s.payload, { source: s.source }), this.deviceAsks?.noteFrame(s);
      },
      onModelSwitchRequested: (s) => N(this.modelSwitchIds, s),
      onWorkerConnectionStatus: (s) => {
        if (
          (t(
            `[RemoteSessionManager] The service reports the worker ${s === "connected" || s === "disconnected" ? s : "in an unknown state"}`,
          ),
          s === "connected")
        )
          this.noteWorkerLive(), this.callbacks.onWorkerConnectionStatus?.(s);
        else if (s === "disconnected") {
          if (this.workerSeenThisConnection && this.workerStarting === "create")
            this.endWorkerStart();
          (this.workerSeenThisConnection = !1),
            this.callbacks.onWorkerGone?.(),
            this.callbacks.onWorkerConnectionStatus?.(s);
        }
      },
      onSecurityTierRaised: () => {
        this.securityTierRaiseSeen = !0;
      },
      onToolHostEnded: (s) => {
        t(
          "[RemoteSessionManager] The service ended this session's connection to a computer serving its tools",
        ),
          this.callbacks.onToolHostEnded?.(s);
      },
      ...{},
      onCatchUpTruncated: () => {
        t("[RemoteSessionManager] Catch-up truncated"),
          (this.askHistoryReadOn = this.connections),
          (this.streamHold = this.deviceAsks?.noteCatchUpTruncated((s) => this.readAskHistory(s))),
          this.callbacks.onCatchUpTruncated?.();
      },
      holdsStream: () => {
        let { streamHold: s } = this;
        return ((this.streamHold = void 0), s);
      },
      onError: (s) => {
        t(`[RemoteSessionManager] Stream error: ${s.message}`, { level: "error" }),
          this.callbacks.onError?.(s);
      },
    };
    (this.client = new he(
      this.config.sessionId,
      this.config.orgUuid,
      this.config.getAccessToken,
      e,
      this.config.onAuth401,
      this.config.initialSequenceNum,
      {
        trackSends: this.config.trackSendsInFlight === !0,
        controlOnly: this.config.controlOnly === !0,
        admitProjectPersonMessages: this.config.admitProjectPersonMessages === !0,
        keepRedialling: () =>
          this.config.keepStreamRedialling === !0 ||
          this.serving ||
          this.deviceAsks?.needsStream() === !0 ||
          this.syncsFromHere(),
        withholdTrustedDeviceToken: this.config.consoleProfileBearer === !0,
        ...this.signedOpts({}),
      },
    )),
      this.client.connect();
  }
  syncsFromHere() {
    return (void 0)?.native !== void 0 && (void 0).state().state !== "stopped";
  }
  handleMessage(e, s = {}) {
    if ((D("in", e, s), s.source === "worker" && s.replayed !== !0 && Nlr(e))) {
      if ((this.noteWorkerLive(), xt(e))) this.noteAwake();
    }
    if (s.source === "worker" && e.type === "system" && e.subtype === "init")
      (this.sendsNow = Sir(e)), (this.movesBash = Eir(e));
    if (e.type === "control_request") {
      this.handleControlRequest(e, s);
      return;
    }
    if (e.type === "control_cancel_request") {
      let { request_id: r } = e;
      this.reinstatablePermissionRequests.delete(r), this.reinstatableDialogIds.delete(r);
      let h = this.undeliveredResponses.get(r);
      if (h?.kind === "hook" || h?.kind === "tool") this.giveUp(h, "overtaken");
      else if (h) this.dropKept(h);
      else if (
        this.config.keepUndeliveredResponses === !0 &&
        this.settledForwardedHookIds.has(r) &&
        !this.hookGiveUpsTold.has(r)
      )
        N(this.hookGiveUpsTold, r),
          m("remote_control_response", "overtaken"),
          this.callbacks.onResponseUndelivered?.(r, "hook", "overtaken");
      if (this.pendingForwardedHooks.delete(r)) {
        t(`[RemoteSessionManager] Forwarded hook request cancelled by the worker: ${JD(r)}`),
          this.callbacks.onForwardedHookCancelled?.(r, "worker");
        return;
      }
      if (this.retireServedRequest(r, "worker")) return;
      if (this.pendingDialogRequests.delete(r)) {
        t(`[RemoteSessionManager] User dialog request cancelled: ${r}`),
          this.callbacks.onUserDialogCancelled?.(r);
        return;
      }
      let g = this.pendingPermissionRequests.get(r);
      if (!g) {
        t(
          `[RemoteSessionManager] control_cancel_request for unknown request ${r} \u2014 nothing pending, ignoring`,
        );
        return;
      }
      t(`[RemoteSessionManager] Permission request cancelled: ${r}`),
        this.retirePermissionRequest(r),
        this.callbacks.onPermissionCancelled?.(r, g.tool_use_id);
      return;
    }
    if (e.type === "system" && e.subtype === "control_request_progress") {
      if (this.pendingControlRequests.has(e.request_id)) this.endWorkerStart();
      let r = this.pendingControlRequests.get(e.request_id);
      if (!r) {
        t(
          `[RemoteSessionManager] control_request_progress for unknown request ${e.request_id} \u2014 ignoring`,
        );
        return;
      }
      this.pendingControlRequests.set(e.request_id, {
        ...r,
        timer: this.restartControlRequestTimer(e.request_id, r, r.timeoutMs),
        mayAwaitWorker: void 0,
      }),
        r.onProgress?.(e);
      return;
    }
    if (e.type === "control_response") {
      let { request_id: r } = e.response,
        h = this.config.ignoreErrorShapedDialogReplies === !0 && e.response.subtype === "error",
        g = Ge(e.response),
        v = this.seenSuccessToolNames.get(r) ?? [],
        S = this.pendingPermissionRequests.get(r),
        w = S !== void 0 && zje(g, S.tool_name);
      if (h) N(this.errorShapedControlResponseIds, r);
      else if (g !== void 0 && v.length < At && !w) pe(this.seenSuccessToolNames, r, [...v, g], je);
      else if (!w) this.recordSeenControlResponseId(r);
      let R = this.undeliveredResponses.get(r);
      if (R !== void 0 && "uuid" in e && e.uuid === R.uuid && R.giveUpOnSettle !== "overtaken")
        if ((this.dropKept(R), R.failures > 0)) a("remote_control_response", "recovered");
        else c("remote_control_response");
      if (
        (this.pendingModelSwitchIds.delete(r), s.source === "worker" && this.modelSwitchIds.has(r))
      )
        this.callbacks.onModelSwitchAnswered?.(
          e.response.subtype === "success" ? e.response.response?.model : e.response.model,
        );
      let _ = this.pendingControlRequests.get(r);
      if (_)
        if (
          (this.pendingControlRequests.delete(r),
          clearTimeout(_.timer),
          _.removeAbortListener?.(),
          this.endWorkerStart(),
          e.response.subtype === "success")
        )
          _.resolve(e.response.response);
        else {
          let b = iUl(e.response);
          _.reject(b);
          let C = _.stored?.isTold && _.stored.onRefused?.(b.message);
          if (C) this.callbacks.onStoredSettingRefused?.(C);
        }
      else {
        let b = this.pendingPermissionRequests.get(r);
        if (b) {
          if (w) {
            t(
              `[RemoteSessionManager] Permission response ${r} has mismatched toolName \u2014 worker will drop it, keeping prompt`,
            );
            return;
          }
          this.retirePermissionRequest(r),
            t(
              `[RemoteSessionManager] Permission request ${r} answered elsewhere \u2014 dismissing`,
            ),
            this.callbacks.onPermissionCancelled?.(r, b.tool_use_id);
        } else if (this.pendingDialogRequests.has(r))
          if (h)
            t(
              `[RemoteSessionManager] User dialog request ${r} got an error-shaped reply elsewhere \u2014 worker still waiting, keeping it`,
            );
          else
            this.pendingDialogRequests.delete(r),
              t(
                `[RemoteSessionManager] User dialog request ${r} answered elsewhere \u2014 dismissing`,
              ),
              this.callbacks.onUserDialogCancelled?.(r);
        else if (this.pendingForwardedHooks.has(r))
          t(
            `[RemoteSessionManager] Ignoring a peer control_response (${e.response.subtype}) for forwarded hook request ${JD(r)} \u2014 still answering it here`,
          );
        else if (!this.settledServedRequestIds.has(r))
          t(
            `[RemoteSessionManager] Unmatched control_response ${r} (${e.response.subtype})${e.response.subtype === "error" ? `: ${e.response.error}` : ""}`,
          );
      }
      if (this.config.rearmRedeliveredPermissionRequests === !0)
        this.rearmRedelivered(
          e.response.pending_permission_requests,
          "can_use_tool",
          this.pendingPermissionRequests,
        );
      this.rearmRedelivered(
        e.response.pending_user_dialog_requests,
        "request_user_dialog",
        this.pendingDialogRequests,
      );
      return;
    }
    if (
      this.config.keepOwnModelSwitchBreadcrumb !== !0 &&
      this.pendingModelSwitchIds.size > 0 &&
      e.type === "user" &&
      "isReplay" in e &&
      e.isReplay === !0 &&
      typeof e.message?.content === "string" &&
      e.message.content.startsWith(JYn)
    ) {
      let [r] = this.pendingModelSwitchIds;
      this.pendingModelSwitchIds.delete(r),
        t("[RemoteSessionManager] Dropped own set_model breadcrumb echo");
      return;
    }
    let { handoffUuid: n } = this.config;
    if (e.type === "result" && n !== void 0 && jt(e)?.join() === n) return;
    if (e.type === "result") {
      if (
        this.sentAMessage ||
        this.config.homeSeedHoldsFirstSend !== !1 ||
        this.config.initialPromptUuid !== void 0
      )
        this.config.homeSeed?.afterFirstReply(this.lifetime.signal);
      let r = [...this.pendingPermissionRequests],
        g = this.config.subagentRequestsOutliveTheTurn === !0 ? r.filter(([, v]) => !cle(v)) : r;
      for (let [v, S] of g)
        t(
          `[RemoteSessionManager] Turn ended with permission request ${v} unresolved \u2014 dismissing`,
        ),
          this.callbacks.onPermissionCancelled?.(v, S.tool_use_id),
          this.retirePermissionRequest(v),
          pe(this.reinstatablePermissionRequests, v, S);
      if (r.length > 0 && s.replayed !== !0) {
        let v = U(r, ([, S]) => cle(S));
        l("tengu_remote_turn_ended_with_open_permission_requests", {
          from_main_thread: r.length - v,
          from_subagents: v,
          kept_open: r.length - g.length,
        });
      }
      for (let v of this.pendingDialogRequests)
        t(
          `[RemoteSessionManager] Turn ended with user dialog request ${v} unresolved \u2014 dismissing`,
        ),
          this.callbacks.onUserDialogCancelled?.(v),
          N(this.reinstatableDialogIds, v);
      this.pendingDialogRequests.clear();
    }
    this.callbacks.onMessage(e, s);
  }
  retirePermissionRequest(e) {
    this.pendingPermissionRequests.delete(e), this.retiredPermissionRequestIds.add(e);
  }
  rearmRedelivered(e, s, n) {
    if (!Array.isArray(e)) return;
    e.slice(0, gir).forEach((r) => {
      let h = Ocs(r, s);
      if (h === null) return;
      let g = this.seenSuccessToolNames.get(h.request_id),
        { request: v } = h;
      if (
        this.seenControlResponseIds.has(h.request_id) ||
        (s === "can_use_tool" && this.errorShapedControlResponseIds.has(h.request_id)) ||
        (g !== void 0 && !(v.subtype === "can_use_tool" && g.every((R) => zje(R, v.tool_name))))
      ) {
        t(
          `[RemoteSessionManager] Redelivered ${s} ${JD(h.request_id)} already answered \u2014 skipping`,
        );
        return;
      }
      let S = !1;
      if (s === "can_use_tool" && this.retiredPermissionRequestIds.has(h.request_id)) {
        let R = this.reinstatablePermissionRequests.get(h.request_id);
        if (R === void 0) {
          t(
            `[RemoteSessionManager] Redelivered can_use_tool ${JD(h.request_id)} already retired here \u2014 skipping`,
          );
          return;
        }
        if ((this.reinstatablePermissionRequests.delete(h.request_id), !Fe(R, h.request))) {
          m("remote_permission_request", "redelivered_mismatch"),
            t(
              `[RemoteSessionManager] Redelivered can_use_tool ${JD(h.request_id)} differs from the request first shown under that id \u2014 not arming it`,
              { level: "warn" },
            );
          return;
        }
        this.retiredPermissionRequestIds.delete(h.request_id), (S = !0);
      } else if (s === "request_user_dialog") S = this.reinstatableDialogIds.has(h.request_id);
      let w = n.has(h.request_id);
      if ((this.handleControlRequest(h, {}, { reinstated: S }), !w && n.has(h.request_id)))
        this.reinstatableDialogIds.delete(h.request_id),
          c(s === "can_use_tool" ? "remote_permission_redelivery" : "remote_dialog_redelivery");
    });
  }
  recordSeenControlResponseId(e) {
    N(this.seenControlResponseIds, e);
  }
  recordSettledForwardedHookId(e) {
    N(this.settledForwardedHookIds, e);
  }
  handleControlRequest(e, { ageMs: s, attestationStatus: n, modeStamp: r, replayed: h }, g) {
    if (fBn(e) !== void 0) return;
    let { request_id: v, request: S } = e,
      w = { replayed: h, ageMs: s },
      R = typeof S === "object" && S !== null && Object.hasOwn(S, "subtype") ? S.subtype : void 0,
      _ = H9s(R, _e);
    if (_ !== void 0) {
      let b = we.find((C) => C === R);
      if (
        (this.refuseControlRequest(
          v,
          b !== void 0
            ? `${b}, which another client answers,`
            : `a control request of a kind no client of this build handles (${_.length} characters, sha12 ${_.hash}${_.variantOfListed ? ", a variant of a listed kind" : ""})`,
          w,
        ),
        b === void 0)
      )
        this.callbacks.onControlRequestRefused?.(_);
      return;
    }
    if (typeof v !== "string") {
      this.refuseControlRequest(v, `${S.subtype} with an id that is not a string`, w);
      return;
    }
    if (S.subtype === "can_use_tool") {
      t(`[RemoteSessionManager] Permission request for tool: ${S.tool_name}`);
      let b = this.pendingPermissionRequests.get(v);
      if (b !== void 0) {
        if (Fe(b, S))
          t(
            `[RemoteSessionManager] Duplicate permission request ${JD(String(v))} \u2014 already pending, skipping`,
          );
        else
          m("remote_permission_request", "redelivered_mismatch"),
            t(
              `[RemoteSessionManager] Permission request ${JD(String(v))} redelivered with a different body (${JD(String(S.tool_name))}) \u2014 keeping the one first shown (${JD(b.tool_name)})`,
              { level: "warn" },
            );
        return;
      }
      if (this.retiredPermissionRequestIds.has(v)) {
        if (
          ![
            ...(this.config.seedSubagentRequests ?? []),
            ...(this.config.waitingPermissionRequests ?? []),
          ].some((O) => O.request_id === v)
        )
          m("remote_permission_request", "retired_id_rearmed");
        t(
          `[RemoteSessionManager] Permission request ${JD(String(v))} arrived again after it was retired here \u2014 not arming it`,
          { level: "warn" },
        );
        return;
      }
      let C = S;
      try {
        C = structuredClone(S);
      } catch {
        C = S;
      }
      this.pendingPermissionRequests.set(v, C),
        this.callbacks.onPermissionRequest(S, v, g, h === !0);
      return;
    }
    if (S.subtype === "request_user_dialog") {
      if (this.pendingDialogRequests.has(v)) {
        t(
          `[RemoteSessionManager] Duplicate user dialog request ${v} \u2014 already pending, skipping`,
        );
        return;
      }
      t(`[RemoteSessionManager] User dialog request: ${S.dialog_kind}`),
        this.pendingDialogRequests.add(v),
        this.callbacks.onUserDialogRequest(S, v, g);
      return;
    }
    if (S.subtype === "hook_callback" && Gt(S)) {
      let b = this.callbacks.onForwardedHookCallback;
      if (!b) {
        t(
          `[RemoteSessionManager] Forwarded hook_callback ${JD(v)} \u2014 not serving device hooks here, leaving it unanswered`,
        );
        return;
      }
      if (v.length > B || S.callback_id.length > B) {
        t(
          `[RemoteSessionManager] Forwarded hook_callback ${JD(v)} \u2014 an id longer than ${B} characters, leaving it unanswered`,
        );
        return;
      }
      let C = {
          requestId: v,
          callbackId: S.callback_id,
          input: S.input,
          ...(typeof S.issued_at === "number" && { issuedAt: S.issued_at }),
          ...(typeof S.deadline_ms === "number" && { deadlineMs: S.deadline_ms }),
          ageMs: s,
          ...(n !== void 0 && { attestationStatus: n }),
        },
        P = this.callbacks.onUndeliveredHookReplayed;
      if (P && this.undeliveredHookIds.delete(v)) {
        this.hookGiveUpsTold.delete(v), this.pendingForwardedHooks.add(v), P(C);
        return;
      }
      if (this.settledForwardedHookIds.has(v) || this.pendingForwardedHooks.has(v)) {
        t(
          `[RemoteSessionManager] Forwarded hook_callback ${JD(v)} already answered or in hand \u2014 skipping`,
        );
        return;
      }
      this.pendingForwardedHooks.add(v), b(C);
      return;
    }
    if (Yt(S)) {
      let b = this.callbacks.onServedChannelRequest;
      if (!b) {
        t(
          `[RemoteSessionManager] ${S.subtype} ${JD(v)} \u2014 not serving tools here, leaving it unanswered`,
        );
        return;
      }
      if (v.length > B) {
        t(
          `[RemoteSessionManager] ${S.subtype} ${JD(v)} \u2014 an id longer than ${B} characters, leaving it unanswered`,
        );
        return;
      }
      if (this.settledServedRequestIds.has(v) || this.pendingServedRequests.has(v)) {
        t(
          `[RemoteSessionManager] ${S.subtype} ${JD(v)} already answered or in hand \u2014 skipping`,
        );
        return;
      }
      let C = new AbortController();
      this.pendingServedRequests.set(v, { abort: C, subtype: S.subtype }),
        b({
          requestId: v,
          subtype: S.subtype,
          request: S,
          signal: C.signal,
          ageMs: s,
          ...(n !== void 0 && { attestationStatus: n }),
          ...(r !== void 0 && { modeStamp: r }),
        });
      return;
    }
    this.refuseControlRequest(v, `${S.subtype} in a shape this client has no handler for`, w);
  }
  refuseControlRequest(e, s, { replayed: n, ageMs: r }) {
    let h = n === !0 && (r === void 0 || r > Ot || this.replayedRefusalsAnswered >= Ut);
    if (this.config.controlOnly === !0 || typeof e !== "string" || h) {
      t(
        `[RemoteSessionManager] ${s}${typeof e === "string" ? ` ${JD(e)}` : ""} \u2014 leaving it unanswered`,
      );
      return;
    }
    if (n === !0) this.replayedRefusalsAnswered++;
    t(`[RemoteSessionManager] ${s} ${JD(e)} \u2014 answering that it is not supported`),
      this.sendResponse(
        {
          type: "control_response",
          response: {
            subtype: "error",
            request_id: e,
            error: bSe,
            error_code: "unsupported_request",
          },
        },
        null,
      );
  }
  signedOpts(e) {
    return {
      ...(e ?? {}),
      ...(this.config.eventSigner && { eventSigner: this.config.eventSigner }),
      ...{},
    };
  }
  async sendMessage(e, s, n) {
    return this.send(e, s, (r, h) => $vt(this.config.sessionId, r, this.signedOpts(h)), !1, n);
  }
  async sendMessageVia(e, s, n) {
    return this.send(e, s, n, !0);
  }
  async send(e, s, n, r, h) {
    t(`[RemoteSessionManager] Sending message to session ${this.config.sessionId}`),
      this.reviveStreamForUserSend(),
      D("out", { kind: "sendMessage", content: e, opts: s });
    let g = this.currentSendGates(),
      v = !r && g.length === 0 && this.chainedSends === 0,
      S = null,
      w = n,
      R;
    try {
      R = await (v ? w(e, s) : this.sendBehindGates(g, e, s, w, h));
    } catch (_) {
      throw (
        t(`[RemoteSessionManager] Send to session ${this.config.sessionId} threw: ${d(_)}`, {
          level: "error",
        }),
        m("remote_send_message", "remote_send_message_threw"),
        _
      );
    }
    if (!R.ok && R.withheld)
      t(`[RemoteSessionManager] Message withheld by a send gate: ${R.reason}`),
        a(
          "remote_send_message",
          R.reason === Xgo
            ? "remote_send_message_cancelled"
            : R.reason === cBn
              ? "remote_send_message_withdrawn"
              : "remote_send_message_withheld",
        );
    else if (!R.ok)
      t(
        `[RemoteSessionManager] Failed to send message to session ${this.config.sessionId}: ${R.reason}`,
        { level: "error" },
      ),
        m("remote_send_message", "remote_send_message_failed");
    else c("remote_send_message"), (this.sentAMessage = !0);
    return R;
  }
  addSendGate(e, s = {}) {
    let n = {
      gate: e,
      onRelease: s.onRelease ?? "send",
      onExit: s.onExit ?? "as_release",
      afterOtherGates: s.afterOtherGates === !0,
    };
    return (
      this.sendGates.add(n),
      () => {
        this.sendGates.delete(n);
      }
    );
  }
  gateSendsOnSettings(e) {
    let s = () => {},
      n = j7a(e, {
        retire: () => s(),
        noticeAfterMs: this.config.homeSeedWaitNoticeMs,
        typedAheadGraceMs: this.config.homeSeedTypedAheadGraceMs,
      });
    if (n === null) return;
    s = this.addSendGate(
      (r) => (
        r.released.then(() => {
          if (!r.exiting()) this.firstSendReleased = !0;
        }),
        n(r)
      ),
      { onRelease: "withhold", onExit: "await" },
    );
  }
  async sendWithheldInitialPrompt(e) {
    if (e.sent) return;
    e.sent = !0;
    let s = Date.now(),
      n = this.config.withheldPromptBackoffMs ?? Ft,
      r = 0,
      h,
      g = (P, O) => $vt(this.config.sessionId, P, this.signedOpts(O)),
      v = async (P, O) => {
        (r += 1), (h ??= Date.now());
        let M = await g(P, O);
        if (
          M.ok ||
          r >= Nt ||
          !Ht(Y(M)) ||
          this.firstSendReleased ||
          Date.now() - h > (this.config.withheldPromptRetryWindowMs ?? Lt)
        )
          return M;
        if (
          (await G(n * r, this.lifetime.signal), this.exitFlushRequested && !this.firstSendReleased)
        )
          return ((r += 1), g(P, O));
        return this.lifetime.signal.aborted || this.firstSendReleased ? M : v(P, O);
      },
      S = this.send(e.content, { uuid: e.uuid }, v, !0, 0).catch((P) => ({ ok: !1, reason: d(P) }));
    this.withheldPromptInFlight = S.then(
      () => {
        return;
      },
      () => {
        return;
      },
    );
    let w = await S;
    this.withheldPromptInFlight = null;
    let R = this.lifetime.signal.aborted && !w.ok;
    if (
      (l("tengu_home_seed_prompt_resequenced", {
        success: w.ok,
        withheld_for: p(
          e.followsPermissionMode
            ? "signed_send"
            : e.heldOnlyForToolsCheck
              ? "tools_check"
              : this.config.homeSeed !== void 0
                ? "home_seed"
                : "other",
        ),
        attempts: r,
        reason: p(w.ok ? "ok" : R ? "aborted" : Y(w)),
        duration_ms: Date.now() - s,
      }),
      w.ok)
    )
      (e.sent = !0), this.callbacks.onWithheldPromptSent?.();
    if (R || w.ok) return;
    let _ = Y(w),
      b = _ === "timeout" || _ === "network" || _ === "unknown",
      C;
    switch (_) {
      case "withheld":
      case "not_first_party":
        C = w.reason;
        break;
      case "http_429":
        C = "the service is busy";
        break;
      case "http_4xx":
        C = w.advice ?? `the service refused it, HTTP ${String(w.status)}`;
        break;
      case "server":
        C = "the service had an error";
        break;
      case "timeout":
      case "network":
        C = Ye[_];
        break;
      case "unknown":
        C = w.advice ?? "";
        break;
    }
    if (this.callbacks.onWithheldPromptFailed) this.callbacks.onWithheldPromptFailed(C, b);
    else {
      let P = C === "" ? "" : `: ${C.replace(/\.+$/, "")}`;
      this.config.homeSeed?.status.publish(
        b
          ? `Your first message may not have reached the cloud session${P}. If Claude doesn't respond to it soon, send it again`
          : `Couldn't send your first message${P}`,
        "warning",
      );
    }
  }
  currentSendGates(e) {
    return [...[], ...this.sendGates];
  }
  async sendBehindGates(e, s, n, r, h) {
    this.chainedSends++;
    let g = !1,
      v = !1,
      S = !1,
      w = () => {},
      R = new Promise((E) => {
        w = E;
      }),
      _ = (E, q) => {
        (g = E), (v = q), (S = !0), w(), this.tellWithholdableHeld();
      },
      b = () => {},
      C = new Promise((E) => {
        b = E;
      }),
      P = () => {},
      O = new Promise((E) => {
        P = E;
      }),
      M = {
        messageUuid: n?.uuid,
        ...(h !== void 0 && { submittedAtMs: h }),
        released: R,
        withdrawn: C,
        exiting: () => g,
        final: () => v,
        decided: O,
      },
      F = () => {},
      me = new Promise((E) => {
        F = E;
      }),
      fe = this.lastHeld,
      ee = () => {},
      se = !1,
      ge = !1,
      ne = e.map(() => {
        return;
      }),
      oe = new Set(e),
      ie = (E, q) =>
        Xt(E.gate, M).then((L) => ((ne[q] = L), oe.delete(E), this.tellWithholdableHeld(), L)),
      re = e.map((E, q) => (E.afterOtherGates ? void 0 : ie(E, q))),
      Se = re.some((E) => E !== void 0)
        ? Promise.all(re).then((E) => j(E) === void 0 && !S && !se)
        : void 0,
      ae = e.map(
        (E, q) => re[q] ?? (Se === void 0 ? ie(E, q) : Se.then((L) => (L ? ie(E, q) : void 0))),
      ),
      Qe = new Promise((E) => {
        for (let q of ae)
          q.then((L) => {
            if (L !== void 0) E(L);
          });
      }),
      de = Promise.race([
        Promise.all(ae).then(j),
        Qe,
        R.then(
          () =>
            j(ne) ??
            Be(oe, g) ??
            Promise.all(ae.filter((E, q) => g && e[q]?.onExit === "await")).then(j),
        ),
        C.then(() => Ve(!0)),
      ]),
      ve = () => {
        (S = !0), P(), this.tellWithholdableHeld();
      };
    de.then(ve, ve);
    let z = de
        .then((E) => Promise.race([fe.posted, R.then(() => fe.issued)]).then(() => E))
        .then((E) => {
          let q = E ?? Ve(se);
          if ((ee(), (ge = !0), F(), q !== void 0)) return Ke(q);
          return (this.reviveStreamForUserSend(), r(s, n));
        }),
      X = {
        messageUuid: n?.uuid,
        release: _,
        issuedYet: () => ge,
        settledYet: () => S,
        withheldOnRelease: () => j(ne) !== void 0 || Be(oe, !1) !== void 0,
        withdraw: () => {
          (se = !0), ee(), b();
        },
        issued: me,
        posted: z,
      };
    return (
      (this.lastHeld = {
        issued: me,
        posted: z.then(
          () => {
            return;
          },
          () => {
            return;
          },
        ),
      }),
      this.heldSends.add(X),
      this.sendJoined.resolve(),
      (this.sendJoined = Promise.withResolvers()),
      (ee = () => {
        this.heldSends.delete(X), this.tellWithholdableHeld();
      }),
      G(0, this.lifetime.signal).then(() => this.tellWithholdableHeld()),
      z.then(
        () => this.leaveChain(X, F),
        () => this.leaveChain(X, F),
      ),
      de.then((E) => (E === void 0 ? z : Ke(E)))
    );
  }
  withdrawHeldSend(e) {
    let s = [...this.heldSends].filter((n) => n.messageUuid === e && !n.issuedYet());
    return (s.forEach((n) => n.withdraw()), s.length > 0);
  }
  heldSendUuids() {
    return [...this.heldSends].flatMap((e) =>
      e.messageUuid !== void 0 && !e.issuedYet() ? [e.messageUuid] : [],
    );
  }
  leaveChain(e, s) {
    this.chainedSends--, this.heldSends.delete(e), this.tellWithholdableHeld(), s();
  }
  hasWithholdableHeldSend() {
    return this.withholdableHeldSends().length > 0;
  }
  countWithholdableHeldSends() {
    return this.withholdableHeldSends().length;
  }
  countWithholdableHeldMessages() {
    return U(this.withholdableHeldSends(), (e) => e.messageUuid !== void 0);
  }
  holdsBashCommand() {
    return this.withholdableHeldSends().some((e) => e.messageUuid === void 0);
  }
  countMessagesAwaitingBashOutput() {
    return this.bashOutputWaits > 0 ? this.heldSendUuids().length : void 0;
  }
  sendMessagesAwaitingBashOutput() {
    return (this.endWaitForBashOutput(), ue(this.lastHeld.posted, He));
  }
  endWaitForBashOutput() {
    this.bashOutputAwaited.abort(), (this.bashOutputAwaited = new AbortController());
  }
  cancelHeldSends() {
    let e = this.withholdableHeldSends();
    return (e.forEach((s) => s.release(!1, !1)), e.length);
  }
  withholdableHeldSends() {
    return [...this.heldSends].filter(
      (e) => !e.issuedYet() && !e.settledYet() && e.withheldOnRelease(),
    );
  }
  tellWithholdableHeld() {
    let e = this.hasWithholdableHeldSend(),
      s = !1;
    if (e === this.withholdableHeldTold && this.bashCommandHeldTold === !1) return;
    (this.withholdableHeldTold = e), (this.bashCommandHeldTold = !1);
    try {
      this.callbacks.onWithholdableHeldChanged?.(e);
    } catch (n) {
      i(Error(`[RemoteSessionManager] onWithholdableHeldChanged listener failed: ${d(n)}`));
    }
  }
  async releaseHeldSends(e = He, { exiting: s = !1, final: n = !1, keepWithheld: r = !1 } = {}) {
    if (s) this.exitFlushRequested = !0;
    let h = [...this.heldSends].filter((w) => !(r && w.withheldOnRelease()));
    h.forEach((w) => w.release(s, n));
    let g = h.map(() => ({ kind: "waiting" }));
    await ue(
      Promise.allSettled([
        ...h.map((w, R) =>
          w.posted.then(
            (_) => {
              g[R] = Jt(_);
            },
            () => {
              g[R] = { kind: "unconfirmed" };
            },
          ),
        ),
        ...(this.withheldPromptInFlight ? [this.withheldPromptInFlight] : []),
      ]),
      e,
    ),
      h.forEach((w, R) => {
        if (g[R]?.kind !== "waiting") return;
        if (w.issuedYet()) g[R] = { kind: "unconfirmed" };
        else if (n) w.withdraw(), (g[R] = { kind: "unsent" });
      });
    let v = h.filter((w, R) => g[R]?.kind === "unsent"),
      S = 0;
    return {
      unsent: v.length - S,
      ...(S > 0 && { unsentCommands: S }),
      refused: g.flatMap((w) => (w.kind === "refused" ? [w.reason] : [])),
      unconfirmed: U(g, (w) => w.kind === "unconfirmed"),
      stillHeld: U(g, (w) => w.kind === "waiting"),
    };
  }
  async sendBashCommand(e, s) {
    t(`[RemoteSessionManager] Sending bash_command to session ${this.config.sessionId}`),
      this.reviveStreamForUserSend();
    let n = s?.wait,
      r = this.streamUp.signal,
      h = new Set(this.heldSendUuids()),
      g,
      v;
    return (async () => {
      let w = this.bashOutputAwaited.signal,
        R = await mOa(
          this.config.sessionId,
          e,
          this.signedOpts(v === void 0 ? s : { ...s, uuid: v.uuid }),
        );
      if (!R.ok)
        t(
          `[RemoteSessionManager] Failed to send bash_command to session ${this.config.sessionId}: ${R.reason}`,
          { level: "error" },
        ),
          m("remote_send_bash", "remote_send_bash_failed");
      else c("remote_send_bash");
      return R;
    })();
  }
  reviveStreamForUserSend() {
    if (this.client?.reviveAfterExhaustion()) return (this.callbacks.onReconnecting?.(), !0);
    return !1;
  }
  sendResponse(e, s, n, r, h = !1) {
    this.postResponse(e, s, n, r);
  }
  postResponse(e, s, n, r) {
    let h = this.client;
    if (!h) return;
    let g = performance.now(),
      v =
        r === void 0
          ? void 0
          : (_) => {
              try {
                r(_, Math.round(performance.now() - g));
              } catch (b) {
                t(
                  `[RemoteSessionManager] An answer's post listener threw; the answer's fate is unchanged: ${d(b)}`,
                  { level: "warn" },
                );
              }
              return _;
            };
    if (s === null || this.config.keepUndeliveredResponses !== !0) {
      let _ = h.sendControlResponse(e, void 0, xe(s));
      if ((v === void 0 || _.then(v), $e(e)))
        _.then((b) => {
          if ("refusal" in b && b.refusal && this.client === h)
            this.callbacks.onResponseUndelivered?.(
              e.response.request_id,
              "permission",
              "undelivered",
              b.refusal,
            );
        }).catch(i);
      return;
    }
    let S = e.response.request_id,
      R = this.undeliveredResponses.get(S) ?? {
        response: e,
        kind: s,
        uuid: Ne(),
        failures: 0,
        inFlight: !1,
        giveUpOnSettle: null,
        timer: null,
        told: !1,
      };
    if (((R.response = e), n !== void 0)) R.request = n;
    this.undeliveredResponses.set(S, R), this.postKeptResponse(h, R, v);
  }
  postKeptResponse(e, s, n) {
    s.inFlight = !0;
    let r = e.sendControlResponse(s.response, s.uuid, xe(s.kind));
    (n === void 0 ? r : r.then(n)).then(
      (h) => this.settleResponsePost(s, h),
      (h) => {
        t(`[RemoteSessionManager] Posting an answer threw: ${d(h)}`, { level: "warn" }),
          this.settleResponsePost(s, { outcome: "failed", cause: "network" });
      },
    );
  }
  settleResponsePost(e, s) {
    e.inFlight = !1;
    let n = e.response.response.request_id;
    if (this.undeliveredResponses.get(n) !== e) return;
    if (s.outcome === "accepted") {
      if (e.giveUpOnSettle === "overtaken") {
        this.giveUp(e, "overtaken");
        return;
      }
      if ((this.dropKept(e), e.standIn)) return;
      if (e.failures > 0 || e.giveUpOnSettle !== null) a("remote_control_response", "recovered");
      else c("remote_control_response");
      return;
    }
    if (e.giveUpOnSettle !== null) {
      this.giveUp(e, e.giveUpOnSettle, void 0, "refusal" in s ? s.refusal : void 0);
      return;
    }
    if (
      s.outcome === "session_inactive" ||
      (s.outcome === "failed" && s.cause === "http" && s.status === 404)
    ) {
      this.dropKept(e),
        t(
          `[RemoteSessionManager] Answer for ${JD(n)} has no session to go to (${s.outcome === "failed" && s.cause === "http" ? `http ${s.status}` : "session not active"}); dropped`,
        ),
        a("remote_control_response", "session_gone");
      return;
    }
    if (s.outcome === "failed" && s.cause === "closed") {
      if (!this.client?.isRevivable()) this.giveUp(e);
      return;
    }
    if (
      s.outcome === "failed" &&
      s.cause === "http" &&
      s.status < 500 &&
      s.status !== 408 &&
      s.status !== 429
    ) {
      if (this.postRefusalStandIn(e, s)) return;
      t(
        `[RemoteSessionManager] Answer for ${JD(n)} was refused by the service (http ${s.status}); not re-sending`,
        { level: "warn" },
      ),
        this.giveUp(e, "undelivered", "refused", s.refusal);
      return;
    }
    if (!this.client?.isConnected()) {
      t(
        `[RemoteSessionManager] Answer for ${JD(n)} did not reach the session while the stream is down; it goes again at reconnect`,
      );
      return;
    }
    if (((e.failures += 1), e.failures > We)) {
      t(
        `[RemoteSessionManager] Answer for ${JD(n)} could not be delivered after ${e.failures} attempts; giving up`,
        { level: "warn" },
      ),
        this.giveUp(e);
      return;
    }
    if (e.failures === 1) a("remote_control_response", "resend");
    this.scheduleResponseResend(e);
  }
  postRefusalStandIn(e, s) {
    let n = this.client,
      r = e.response.response;
    if (
      e.kind !== "tool" ||
      e.standIn ||
      n === null ||
      r.subtype !== "success" ||
      s.status === 401 ||
      s.status === 403
    )
      return !1;
    let h = Buffer.byteLength(y(r.response), "utf8");
    return (
      t(
        `[RemoteSessionManager] Answer for ${JD(r.request_id)} was refused by the service (http ${s.status}${s.tooLarge ? `, too large: this machine's configured limit is ${Uxt()} bytes, so the service's is lower` : ""}, ${h} bytes); sending an error in its place`,
        { level: "warn" },
      ),
      a("remote_control_response", s.tooLarge ? "refused_too_large" : "refused_stand_in"),
      (e.response = {
        type: "control_response",
        response: {
          subtype: "success",
          request_id: r.request_id,
          response: {
            result: Iel({
              answer: r.response,
              bytes: h,
              status: s.status,
              tooLarge: s.tooLarge === !0,
            }),
          },
        },
      }),
      (e.uuid = Ne()),
      (e.standIn = !0),
      (e.failures = 0),
      D("out", e.response),
      this.postKeptResponse(n, e),
      !0
    );
  }
  dropKept(e) {
    this.clearResendTimer(e), this.undeliveredResponses.delete(e.response.response.request_id);
  }
  giveUp(e, s = "undelivered", n = s, r) {
    let h = e.response.response.request_id;
    if (e.inFlight) {
      if (e.giveUpOnSettle !== "overtaken") e.giveUpOnSettle = s;
      return;
    }
    if ((this.dropKept(e), e.kind === "hook")) N(this.hookGiveUpsTold, h);
    if (s === "undelivered" && (e.kind === "dialog" || e.kind === "permission"))
      if ((this.seenControlResponseIds.delete(h), e.kind === "permission")) {
        if (e.request !== void 0) pe(this.reinstatablePermissionRequests, h, e.request);
      } else N(this.reinstatableDialogIds, h);
    if (s === "undelivered" && e.kind === "hook" && n !== "refused") N(this.undeliveredHookIds, h);
    if ((m("remote_control_response", n), e.told)) return;
    (e.told = !0),
      this.callbacks.onResponseUndelivered?.(h, e.kind, s, $e(e.response) ? r : void 0);
  }
  scheduleResponseResend(e) {
    this.clearResendTimer(e);
    let s = Xe[Math.min(e.failures, We) - 1] ?? 45000;
    e.timer = setTimeout(this.resendOnTimer, s, e.response.response.request_id);
  }
  resendOnTimer = (e) => {
    let s = this.undeliveredResponses.get(e),
      n = this.client;
    if (!s || !n) return;
    if (((s.timer = null), !s.inFlight)) D("out", s.response), this.postKeptResponse(n, s);
  };
  clearResendTimer(e) {
    if (e.timer !== null) clearTimeout(e.timer), (e.timer = null);
  }
  resendUndeliveredResponses() {
    let e = this.client;
    if (!e) return;
    for (let s of this.undeliveredResponses.values())
      if ((this.clearResendTimer(s), !s.inFlight))
        D("out", s.response), this.postKeptResponse(e, s);
  }
  giveUpUndeliveredResponses() {
    for (let e of [...this.undeliveredResponses.values()]) this.giveUp(e);
  }
  giveUpKeptServedResults() {
    for (let e of [...this.undeliveredResponses.values()])
      if (e.kind === "tool") (e.inFlight = !1), this.giveUp(e, e.giveUpOnSettle ?? "undelivered");
  }
  dropUndeliveredResponses() {
    for (let e of [...this.undeliveredResponses.values()]) {
      if (e.giveUpOnSettle === "overtaken") {
        (e.inFlight = !1), this.giveUp(e, "overtaken");
        continue;
      }
      this.dropKept(e), a("remote_control_response", "session_gone");
    }
  }
  respondToPermissionRequest(e, s, n = !1) {
    let r = this.pendingPermissionRequests.get(e);
    if (!r) {
      i(Error(`[RemoteSessionManager] No pending permission request with ID: ${e}`)),
        m("remote_permission_respond", "remote_permission_respond_no_pending");
      return;
    }
    this.retirePermissionRequest(e),
      this.recordSeenControlResponseId(e),
      this.reviveStreamForUserSend();
    let h = this.config.nameRepositoryTrustAnswers === !0 && vSt(r.tool_name),
      g = !1,
      v = this.config.pinComputerFolderAllow?.() === !0 && use(r.tool_name),
      S =
        (h || v) && s.behavior === "allow"
          ? {
              behavior: "allow",
              updatedInput: r.input,
              ...(s.toolUseID !== void 0 && { toolUseID: s.toolUseID }),
            }
          : s,
      w = Nao(
        e,
        S,
        this.config.nameToolOnPermissionAllow === !0 || h || g ? r.tool_name : void 0,
        h && s.behavior === "deny" && s.decisionClassification === "user_reject",
      );
    t(`[RemoteSessionManager] Sending permission response: ${s.behavior}`),
      D("out", w),
      this.stopRepostsOvertakenBy(w),
      this.sendResponse(w, "permission", r, void 0, n),
      c("remote_permission_respond");
  }
  respondToUserDialogRequest(e, s) {
    if (!this.pendingDialogRequests.delete(e)) {
      i(Error(`[RemoteSessionManager] No pending user dialog request with ID: ${e}`)),
        m("remote_dialog_respond", "remote_dialog_respond_no_pending");
      return;
    }
    this.recordSeenControlResponseId(e), this.reviveStreamForUserSend();
    let n = {
      type: "control_response",
      response: { subtype: "success", request_id: e, response: s },
    };
    t(`[RemoteSessionManager] Sending user dialog response: ${s.behavior}`),
      D("out", n),
      this.sendResponse(n, "dialog", void 0, void 0, s.behavior === "completed"),
      c("remote_dialog_respond");
  }
  releaseForwardedHook(e) {
    if ((this.pendingForwardedHooks.delete(e), this.settledForwardedHookIds.has(e)))
      N(this.hookGiveUpsTold, e);
  }
  respondToForwardedHook(e, s) {
    if (!this.pendingForwardedHooks.delete(e))
      return (
        t(
          `[RemoteSessionManager] Forwarded hook request ${JD(e)} is no longer pending \u2014 answer not sent`,
        ),
        !1
      );
    if (!this.client) return !1;
    this.recordSeenControlResponseId(e),
      this.recordSettledForwardedHookId(e),
      this.reviveStreamForUserSend();
    let r = {
      type: "control_response",
      response: { subtype: "success", request_id: e, response: s },
    };
    return (D("out", r), this.sendResponse(r, "hook"), !0);
  }
  respondToServedChannelRequest(e, s, n) {
    let r = this.pendingServedRequests.get(e);
    if (!r)
      return (
        t(
          `[RemoteSessionManager] served request ${JD(e)} is no longer pending \u2014 result not sent`,
        ),
        !1
      );
    if ((this.pendingServedRequests.delete(e), !this.client)) return !1;
    this.recordSeenControlResponseId(e),
      N(this.settledServedRequestIds, e),
      this.reviveStreamForUserSend();
    let g = {
      type: "control_response",
      response: { subtype: "success", request_id: e, response: zt(s) },
    };
    return (
      D("out", g),
      this.sendResponse(g, r.subtype === "remote_tools_probe" ? null : "tool", void 0, n),
      !0
    );
  }
  releaseServedChannelRequest(e) {
    this.pendingServedRequests.delete(e);
  }
  countServedToolCallsInHand() {
    return U(
      [...this.pendingServedRequests.values()],
      ({ subtype: e }) => e === "remote_tool_call",
    );
  }
  retireServedRequest(e, s) {
    let n = this.pendingServedRequests.get(e);
    if (!n) return !1;
    return (
      this.pendingServedRequests.delete(e),
      t(
        `[RemoteSessionManager] served request ${JD(e)} ${s === "worker" ? "cancelled by the worker" : "dropped with the stream"}`,
      ),
      n.abort.abort(),
      this.callbacks.onServedChannelRequestCancelled?.(e, s),
      !0
    );
  }
  isConnected() {
    return this.client?.isConnected() ?? !1;
  }
  noteWorkerLive() {
    if (this.workerSeenThisConnection) return;
    (this.workerSeenThisConnection = !0), this.callbacks.onWorkerLive?.();
  }
  noteStreamLost() {
    this.streamUp.abort(), (this.streamUp = new AbortController());
  }
  async askFromDevice(e, s) {
    if (this.deviceAsks === null) return { kind: "refused" };
    let n = await mq();
    return n.status === "resolved"
      ? this.deviceAsks.ask(e, n.accountUuid, AbortSignal.any([s, this.lifetime.signal]))
      : { kind: "refused" };
  }
  hearAnotherClient(e) {
    let s =
      e && this.askHistoryReadOn !== this.connections
        ? this.deviceAsks?.findReplies((n) => this.readAskHistory(n))
        : void 0;
    if (s === void 0) {
      this.anotherClientSent.emit(e);
      return;
    }
    (this.askHistoryReadOn = this.connections),
      (this.streamHold = s.then(() => this.anotherClientSent.emit(e)).catch(i));
  }
  async readAskHistory(e) {}
  newestSequenceNum() {
    return this.client?.newestSequenceNum() ?? 0;
  }
  async withdrawDeviceAsksLeftUp() {}
  onMessageFromAnotherClient(e) {
    return this.anotherClientSent.subscribe(e);
  }
  markServing(e) {
    this.serving = e;
  }
  workerLive() {
    return this.isConnected() && this.workerSeenThisConnection;
  }
  isOnSelfHostedPool() {
    return this.selfHostedPoolNamed;
  }
  sendsInFlight() {
    return this.client?.sendsInFlight() ?? { count: 0, settled: Promise.resolve() };
  }
  flushSends(e) {
    return this.client?.flushSends(e) ?? Promise.resolve();
  }
  cancelSession(e) {
    t("[RemoteSessionManager] Sending interrupt signal");
    let s = e?.spareBackgroundTasks === !0;
    if (
      ((this.firstSendReleased = !0), this.reviveStreamForUserSend(), this.heldSends.size === 0)
    ) {
      this.postInterrupt(s);
      return;
    }
    let n = () => {
      if (this.pendingInterrupt === n) (this.pendingInterrupt = null), this.postInterrupt(s);
    };
    (this.pendingInterrupt = n), this.releaseHeldSends().then(n, n);
  }
  postInterrupt(e) {
    let s = e && { spare_background_tasks: !0 };
    D("out", { kind: "control_request", subtype: "interrupt", ...s }),
      this.client?.sendControlRequest({ subtype: "interrupt", ...s });
  }
  sendControlRequest(e, s) {
    return this.postControlRequest(e, s).response;
  }
  postControlRequest(e, s) {
    let { promise: n, resolve: r } = Promise.withResolvers(),
      h = s?.repostAfterDrop ? new AbortController() : void 0,
      g = async () => {
        let S = null;
        try {
          if (s?.signal?.aborted) throw new Ie();
          if (this.wake === "none" && V({ ...s, ...e })) throw new $yt(e.subtype);
          if (!s?.background) this.reviveStreamForUserSend();
          if (
            (D("out", { kind: "control_request", ...e }),
            (S =
              this.client?.postControlRequest(e, this.onControlRequestPostFailed, h?.signal) ??
              null),
            S === null)
          )
            throw Error("[RemoteSessionManager] Cannot send: not connected");
        } finally {
          if (S === null) r(Le);
        }
        S.posted.then(r, () => r(Le));
        let { requestId: w } = S,
          R = s?.whileAsleep;
        if (R !== void 0)
          n.then(({ outcome: _ }) => {
            let b = this.pendingControlRequests.get(w);
            if (_ === "accepted" && b !== void 0)
              (b.stored = { ...R, isTold: !1 }), this.tellStored();
          });
        if (h === void 0) return this.awaitControlResponse(S.requestId, e, s);
        this.reposting.set(h, e.subtype);
        try {
          return await this.awaitControlResponse(S.requestId, e, s);
        } finally {
          h.abort(), this.reposting.delete(h);
        }
      },
      v = s?.answerExpected === !1 ? g() : $Yt("remote_control_rpc", g);
    return { posted: n, response: v };
  }
  async pingSession(e) {
    if (!e.background) this.reviveStreamForUserSend();
    return (await this.client?.ping(e.cause)) ?? { outcome: "failed", cause: "closed" };
  }
  awaitControlResponse(e, s, n) {
    if (s.subtype === "set_model") this.pendingModelSwitchIds.add(e);
    let r = yir(s.subtype, n?.timeoutMs),
      h = this.workerStarting ? n?.awaitWorkerStart : void 0,
      g = h || (this.wake === "underWay" && V({ ...n, ...s })) ? Math.max(DMe, r) : r;
    return new Promise((v, S) => {
      let w = setTimeout(this.onControlRequestTimeout, g, e, s.subtype, g),
        R = n?.signal,
        _ = R ? () => this.cancelControlRequest(e) : void 0;
      if (R && _) R.addEventListener("abort", _, { once: !0 });
      if (
        (this.pendingControlRequests.set(e, {
          resolve: (b) => v(b),
          reject: S,
          timer: w,
          timeoutMs: r,
          subtype: s.subtype,
          onProgress: n?.onProgress,
          removeAbortListener: R && _ ? () => R.removeEventListener("abort", _) : void 0,
          ...(n?.background && { background: !0 }),
          answerExpected: n?.answerExpected,
          ...(n?.onEchoed && { onEchoed: n.onEchoed }),
          ...(h
            ? { awaitingWorker: h }
            : n?.awaitWorkerStart && !n.background && { mayAwaitWorker: n.awaitWorkerStart }),
        }),
        h)
      )
        t(
          `[RemoteSessionManager] control_request ${e} (${s.subtype}) waits for the worker; its ${r / 1000}s limit starts when that wait ends`,
        ),
          this.tellAwaitingWorker(h, !0);
    });
  }
  workerSendsNow() {
    return this.sendsNow;
  }
  workerMovesBash() {
    return this.movesBash === !0;
  }
  serviceTimeMs() {
    return this.client?.serviceTimeMs();
  }
  hasPostedMessage() {
    return this.sentAMessage;
  }
  isOnFirstConnection() {
    return this.connections === 1;
  }
  beginWorkerStart(e = "create") {
    if (this.workerStarting !== null) return;
    if (e === "attach") {
      if (this.attachWaitsLeft === 0) return;
      this.attachWaitsLeft--;
    }
    this.workerStarting = e;
    let s = [];
    for (let [n, r] of this.pendingControlRequests) {
      if (r.mayAwaitWorker === void 0) continue;
      this.pendingControlRequests.set(n, {
        ...r,
        timer: this.restartControlRequestTimer(n, r, Math.max(DMe, r.timeoutMs)),
        awaitingWorker: r.mayAwaitWorker,
        mayAwaitWorker: void 0,
      }),
        s.push(r.mayAwaitWorker);
    }
    t(
      `[RemoteSessionManager] A worker is starting; ${s.length} pending control request(s) wait for it`,
    );
    for (let n of s) this.tellAwaitingWorker(n, !0);
  }
  endWorkerStart() {
    if (this.workerStarting === null) return;
    this.workerStarting = null;
    let e = [];
    for (let [s, n] of this.pendingControlRequests) {
      if (n.awaitingWorker === void 0) continue;
      this.pendingControlRequests.set(s, {
        ...n,
        timer: this.restartControlRequestTimer(s, n, n.timeoutMs),
        awaitingWorker: void 0,
      }),
        e.push(n.awaitingWorker);
    }
    t(
      `[RemoteSessionManager] The wait for the worker ended; ${e.length} waiting control request(s) start their own limit`,
    );
    for (let s of e) this.tellAwaitingWorker(s, !1);
  }
  noteAsleep() {
    (this.isAsleep = !0), this.tellStored();
  }
  notePaused() {
    this.noteAsleep(), (this.wake = "none"), setTimeout(this.failReadsIfPaused, 0);
  }
  failReadsIfPaused = () => {
    for (let [e, s] of [...this.pendingControlRequests])
      if (this.wake === "none" && V(s)) this.cancelControlRequest(e, new $yt(s.subtype));
  };
  noteWaking() {
    if (this.isAsleep && this.wake !== "underWay")
      (this.wake = "underWay"), this.restartLimits(V, DMe);
  }
  restartLimits(e, s = 0) {
    for (let [n, r] of this.pendingControlRequests)
      if (e(r)) r.timer = this.restartControlRequestTimer(n, r, Math.max(s, r.timeoutMs));
  }
  tellStored() {
    if (!this.isAsleep) return;
    for (let { stored: e } of [...this.pendingControlRequests.values()])
      if (e?.isTold === !1) {
        e.isTold = !0;
        try {
          e.onStored?.();
        } catch (s) {
          i(s);
        }
      }
  }
  noteAwake() {
    if (!this.isAsleep) return;
    (this.isAsleep = !1),
      (this.wake = void 0),
      this.restartLimits((e) => e.stored !== void 0 || V(e));
  }
  restartControlRequestTimer(e, s, n) {
    return (clearTimeout(s.timer), setTimeout(this.onControlRequestTimeout, n, e, s.subtype, n));
  }
  tellAwaitingWorker(e, s) {
    try {
      e.onChange(s);
    } catch (n) {
      i(n);
    }
  }
  stopRepostsOvertakenBy(e) {
    if (this.reposting.size === 0) return;
    let s = Vt().safeParse(e).success
      ? "set_permission_mode"
      : Kt().safeParse(e).data?.request.subtype;
    for (let [n, r] of this.reposting) if (r === s) n.abort();
  }
  onControlRequestPostFailed = (e) => {
    this.pendingModelSwitchIds.delete(e);
    let s = this.pendingControlRequests.get(e);
    if (!s) return;
    this.pendingControlRequests.delete(e),
      clearTimeout(s.timer),
      s.removeAbortListener?.(),
      t(
        `[RemoteSessionManager] control_request ${e} (${s.subtype}) was not delivered \u2014 failing it`,
        { level: "warn" },
      ),
      s.reject(new W5e(s.subtype));
  };
  onControlRequestTimeout = (e, s, n) => {
    let r = this.pendingControlRequests.get(e);
    if (this.isAsleep && r?.stored !== void 0) {
      if (r.awaitingWorker !== void 0) this.endWorkerStart();
      return;
    }
    if ((this.pendingModelSwitchIds.delete(e), !r)) return;
    if (
      (this.pendingControlRequests.delete(e),
      r.removeAbortListener?.(),
      r.awaitingWorker !== void 0)
    )
      this.endWorkerStart();
    if (this.isAsleep && V(r)) this.client?.sendControlCancelRequest(e);
    r.reject(new SG(s, n));
  };
  cancelControlRequest(e, s = new Ie()) {
    let n = this.pendingControlRequests.get(e);
    if (!n) return;
    if (!n.background) this.reviveStreamForUserSend();
    this.pendingControlRequests.delete(e),
      this.pendingModelSwitchIds.delete(e),
      clearTimeout(n.timer),
      t(`[RemoteSessionManager] Cancelling control request ${e} (${n.subtype})`),
      D("out", { kind: "control_cancel_request", requestId: e }),
      this.client?.sendControlCancelRequest(e),
      n.reject(s);
  }
  getSessionId() {
    return this.config.sessionId;
  }
  disconnect() {
    t("[RemoteSessionManager] Disconnecting");
    let e = this.config.withheldInitialPrompt;
    if (e !== void 0 && this.withheldPromptInFlight !== null && !this.firstSendReleased)
      e.sent = !1;
    this.lifetime.abort(),
      this.noteStreamLost(),
      this.pendingInterrupt?.(),
      this.client?.close(),
      (this.client = null);
    for (let s of [...this.undeliveredResponses.values()])
      if ((this.clearResendTimer(s), s.giveUpOnSettle !== null))
        (s.inFlight = !1), this.giveUp(s, s.giveUpOnSettle);
    this.undeliveredResponses.clear(),
      this.undeliveredHookIds.clear(),
      this.hookGiveUpsTold.clear(),
      this.pendingPermissionRequests.clear(),
      this.pendingDialogRequests.clear();
    for (let s of this.pendingForwardedHooks)
      this.callbacks.onForwardedHookCancelled?.(s, "disconnected");
    this.pendingForwardedHooks.clear();
    for (let s of [...this.pendingServedRequests.keys()])
      this.retireServedRequest(s, "disconnected");
    (this.workerSeenThisConnection = !1), (this.workerStarting = null);
    for (let s of this.pendingControlRequests.values())
      clearTimeout(s.timer),
        s.removeAbortListener?.(),
        s.reject(Error("[RemoteSessionManager] Disconnected"));
    this.pendingControlRequests.clear(), this.pendingModelSwitchIds.clear();
  }
  reconnect() {
    t("[RemoteSessionManager] Reconnecting SSE stream"), this.client?.reconnect();
  }
  reconnectAfterSuspend() {
    this.client?.reconnectAfterSuspend();
  }
}
function jt(e) {
  let s = "user_message_uuids" in e ? e.user_message_uuids : void 0,
    n = (g) => typeof g === "string" && g.length > 0 && g.length <= Mt,
    r = Array.isArray(s) ? s.filter(n).slice(0, qt) : [];
  if (r.length > 0) return r;
  let h = "user_message_uuid" in e ? e.user_message_uuid : void 0;
  return n(h) ? [h] : void 0;
}
function Gt(e) {
  return (
    typeof e.callback_id === "string" &&
    (typeof e.issued_at === "number" ||
      typeof e.deadline_ms === "number" ||
      Aqe(e.callback_id) !== null)
  );
}
function Yt(e) {
  return fZe.includes(e.subtype);
}
function xe(e) {
  return e === "tool" ? { timeoutMs: Bt } : {};
}
function zt(e) {
  let s = Buffer.byteLength(y(e), "utf8"),
    n = Uxt();
  if (s <= n) return e;
  return {
    result: {
      content: [
        {
          type: "text",
          text: `(the result was too large to return: ${s} bytes, over the ${n}-byte limit)`,
        },
      ],
      isError: !0,
    },
  };
}
function Xt(e, s) {
  let n = (r) => {
    t(`[RemoteSessionManager] send gate failed, message goes anyway: ${d(r)}`, { level: "warn" });
    return;
  };
  try {
    return e(s).then((r) => (Qt(r) ? r : void 0), n);
  } catch (r) {
    return Promise.resolve(n(r));
  }
}
function Qt(e) {
  return typeof e === "object" && e !== null && e.go === !1 && typeof e.reason === "string";
}
function j(e) {
  return e.find((s) => s !== void 0);
}
function Ke(e) {
  return { ok: !1, reason: e.reason, withheld: !0 };
}
function Jt(e) {
  if (e.ok) return { kind: "sent" };
  switch (Y(e)) {
    case "withheld":
      return e.reason === Xgo || e.reason === cBn
        ? { kind: "unsent" }
        : { kind: "refused", reason: e.reason };
    case "http_4xx":
    case "http_429":
    case "not_first_party":
      return { kind: "refused", reason: e.reason };
    case "server":
    case "timeout":
    case "network":
    case "unknown":
      return { kind: "unconfirmed" };
  }
}
function Ve(e) {
  return e ? { go: !1, reason: cBn } : void 0;
}
function Be(e, s) {
  return [...e].some(({ onRelease: n, onExit: r }) => n === "withhold" && !(s && r === "await"))
    ? { go: !1, reason: Xgo }
    : void 0;
}
export { Pcs, LRt, dBn, i_i, a_i, gir, Ocs, Ygo, l_i, JD, L1d, Xgo, cBn, d_i, uBn };
