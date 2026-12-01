// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { $H } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Bt, st } from "/$bunfs/root/chunk-1qref4py.js";
import { o, T, M, ce, x, j, I, Te, u, Fn, pt, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { vQ, Rld, Hoo, iOn, akt } from "/$bunfs/root/chunk-razd1qav.js";
import { Rm } from "/$bunfs/root/chunk-jtwnzrr9.js";
import { M3, PPe } from "/$bunfs/root/chunk-tga6cksw.js";
import { F3 } from "/$bunfs/root/chunk-tnxbyfgh.js";
import { Z3r } from "/$bunfs/root/chunk-npy2k0zt.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { o_e } from "/$bunfs/root/chunk-hftd0jk1.js";
import { kk } from "/$bunfs/root/chunk-pdch4ewv.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { qn, xk } from "/$bunfs/root/chunk-c2tms4qc.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var Xe = 2,
  tld = '{"type":"hb"}',
  dva = 15000,
  We = 1000,
  Ge = 30000,
  nld = 100,
  old = 1e4,
  rld = 4000,
  ie = 5000,
  Ye = 20000,
  $e = 300000,
  ae = 0.2,
  Qe = "device",
  B6r = { tools_settled: 250, tools_changed: 5000, connected_stale: 250 },
  cva = { hbIntervalMs: 1e4, stalenessMs: 25000, rpcTimeoutMs: 60000 },
  de = {
    hbIntervalMs: { min: 2000, max: 120000 },
    stalenessMs: { min: 5000, max: 600000 },
    rpcTimeoutMs: { min: 5000, max: 600000 },
  },
  Ze = 6000,
  Je = 1000,
  en = Object.freeze([
    "no_credential",
    "user_mismatch",
    "upstream_401",
    "upstream_403",
    "upstream_4xx",
    "upstream_529",
    "upstream_error",
    "network_error",
    "malformed_response",
    "duplicate_device_id",
    "device_name_in_use",
    "device_session_limit",
  ]);
function nn(e) {
  if (typeof e !== "string" || e.length === 0) return;
  return en.includes(e) ? e : "unknown";
}
function sld(e) {
  return e === "duplicate_device_id" || e === "device_name_in_use" || e === "device_session_limit";
}
var kne = {
  searchHint: "anthropic/searchHint",
  alwaysLoad: "anthropic/alwaysLoad",
  maxResultSizeChars: "anthropic/maxResultSizeChars",
  requiresUserInteraction: "anthropic/requiresUserInteraction",
  reportsUploads: "anthropic/reportsUploads",
};
function ild(e) {
  let n = e.deviceId !== void 0 && e.deviceId !== "";
  return {
    type: "connect",
    oauth_token: e.oauthToken,
    tools: e.tools,
    rtb_protocol_version: Xe,
    hb_capable: !0,
    cancel_capable: !0,
    ...(n && { device_id: e.deviceId }),
    ...(n && e.sessionId !== void 0 && e.sessionId !== "" && { session_id: e.sessionId }),
  };
}
var on = 64,
  tn = 1024,
  rn = f(() => Fn({ type: o().optional() })),
  sn = f(() =>
    u({
      rtb_protocol_version: ce().optional(),
      hb_supported: ce().optional(),
      timings: ce().optional(),
    }).transform((e) => ({
      protocolVersion: dn(e.rtb_protocol_version, e.hb_supported),
      timings: ln(e.timings),
    })),
  ),
  an = f(() =>
    u({
      reason: o()
        .optional()
        .catch(void 0),
      status: T()
        .optional()
        .catch(void 0),
      error: o()
        .optional()
        .catch(void 0),
    }),
  );
function ald(e) {
  let n;
  try {
    n = te(e);
  } catch {
    return { kind: "ignored" };
  }
  if (typeof n === "object" && n !== null) {
    if (Object.prototype.hasOwnProperty.call(n, "__proto__")) delete n.__proto__;
  }
  let r = rn().safeParse(n);
  if (!r.success) return { kind: "ignored" };
  let a = r.data,
    i = a.type;
  if (i === void 0) return { kind: "rpc", message: a };
  if (typeof i !== "string") return { kind: "ignored" };
  switch (i) {
    case "connected":
      return { kind: "connected", ...sn().parse(a) };
    case "hb_ack":
      return { kind: "hb_ack" };
    case "error": {
      let d = an().parse(a);
      return {
        kind: "error",
        reason: nn(d.reason),
        status: d.status,
        detail: d.error === void 0 ? void 0 : ne(d.error, tn),
      };
    }
    default:
      return { kind: "unknown", frameType: ne(i, on) };
  }
}
function dn(e, n) {
  let r = typeof e === "number" && Number.isInteger(e) && e >= 0 ? e : 0;
  return Math.max(r, n === !0 ? 1 : 0);
}
function ln(e) {
  let n = k(e) ? e : {};
  return {
    hbIntervalMs: U(n.hb_interval_ms, "hbIntervalMs"),
    stalenessMs: U(n.staleness_ms, "stalenessMs"),
    rpcTimeoutMs: U(n.rpc_timeout_ms, "rpcTimeoutMs"),
  };
}
function U(e, n) {
  if (typeof e !== "number" || !Number.isFinite(e) || e <= 0) return cva[n];
  let { min: r, max: a } = de[n];
  return Math.round(Math.min(Math.max(e, r), a));
}
function uva(e) {
  let n = Math.min(e.hbIntervalMs, Math.max(Math.floor(e.stalenessMs / 2), de.hbIntervalMs.min));
  return {
    keepaliveIntervalMs: n,
    pongTimeoutMs: Math.max(2 * n + Ze, e.stalenessMs + Je),
    rotateDrainMaxMs: e.rpcTimeoutMs,
    slotContentionFastAttempts: Math.ceil((e.stalenessMs + Ye) / ie),
  };
}
function A9s(e, n, r, a = Math.random) {
  if (n > 0) {
    let i = n <= r ? ie : $e,
      d = 1 - ae + a() * (2 * ae);
    return Math.round(i * d);
  }
  return Math.round(Math.min(We * 1.5 ** e, Ge) * (0.5 + a() * 0.5));
}
function j6r(e, n) {
  return e
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+/, "")
    .slice(0, n)
    .replace(/-+$/, "");
}
function nOn(e, n = 48) {
  return j6r(e, n) || Qe;
}
var _r = "_host",
  C9s = "_host_context",
  ue = new WeakMap();
function lld(e, n) {
  return (ue.set(e, n), e);
}
function tkt(e) {
  let n = ue.get(e);
  return n === void 0 ? {} : { [C9s]: n };
}
var jNe = "device",
  cn = ["container", "this-machine"],
  aen = /^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/,
  fva = 40;
function bQ(e) {
  return !O3(e) && aen.test(e);
}
var le = " (offline)";
function pe(e) {
  return /^[\x20-\x7e]+$/.test(e);
}
function W6r(e) {
  let n = e.trim();
  if (!pe(n)) return;
  let r = n.toLowerCase().endsWith(le) ? n.slice(0, -le.length) : n,
    a = j6r(qe(r, "."), fva);
  return a === "" ? void 0 : a;
}
function WNe(e, n) {
  let r = e.trim();
  if (!pe(r)) return !1;
  let a = r.toLowerCase();
  if (O3(a)) return !1;
  if (a === n) return !0;
  if (bQ(a)) return !1;
  let i = W6r(r);
  return i !== void 0 && !O3(i) && i === W6r(n);
}
function nkt(e) {
  let n = W6r(e);
  return O3(e.trim().toLowerCase()) || (n !== void 0 && O3(n));
}
function kQ() {
  return s.CLAUDE_CODE_REMOTE ? "container" : "this-machine";
}
function O3(e) {
  return cn.some((n) => n === e);
}
function Rge() {
  return F3()
    ? {
        [_r]: o()
          .optional()
          .describe(
            "Optional. Name of an attached machine to run this tool call on; omit it to run in this session's own environment (the default). Use only a name this session listed as attached; the result says where it ran. Choose per call by which machine the command or file path concerns; the attached-machines note says what lives where and which are reachable now.",
          ),
      }
    : {};
}
var un = 40;
function I3(e) {
  let { [_r]: n, ...r } = e;
  if (typeof n !== "string") return { requested: void 0, input: e };
  let a = n.trim();
  return { requested: a === "" || O3(a) ? void 0 : a, input: r };
}
function G6r(e) {
  let n = I3(e).requested;
  return { requestedMachine: n, runsOnMachine: F3() && n !== void 0 && bQ(n) ? n : void 0 };
}
function BN(e) {
  return ne(M3(e), un);
}
function APe() {
  return `This call named a machine ("${_r}") but was not forwarded to it; omit the field to run here.`;
}
function z6r() {
  return `Running tool calls on an attached machine is not enabled in this session; omit "${_r}" to run here.`;
}
function Jc(e) {
  return _e(e) !== void 0;
}
function Pqo(e) {
  let n = _e(e);
  return n === void 0 ? void 0 : BN(n) || void 0;
}
function _e(e) {
  if (typeof e !== "object" || e === null || !(_r in e)) return;
  let n = e[_r];
  if (typeof n !== "string") return;
  let r = n.trim();
  return r === "" || O3(r) ? void 0 : r;
}
function R9s(e) {
  if (e === void 0) return { kind: "none" };
  let n = iOn(e);
  return n === void 0 ? { kind: "unreadable" } : { kind: "stated", range: n };
}
var pn = { version: 1, min_version: 1 };
function K6r(e, n) {
  return akt(e, n.kind === "stated" ? n.range : pn);
}
function len(e) {
  return e === "self_too_old" ? "computer_too_old" : "session_too_old";
}
function xoo(e) {
  return e.kind === "agreed" ? void 0 : e.kind;
}
function V6r(e, n) {
  return {
    session_interface: p(e.kind),
    ...(e.kind === "stated" && {
      session_interface_version: e.range.version,
      session_interface_min_version: e.range.min_version,
    }),
    interface_fit: p(n.kind),
    ...(n.kind === "agreed" && { interface_agreed_version: n.version }),
  };
}
var zg = 1,
  den = [1],
  Oqo = 1,
  q6r = "spilledOutputBytes";
function dld(e) {
  return `
(output truncated on ${e})`;
}
var pva = /\n\(output truncated on [^\n()]*\)$/,
  cen = 2147483647,
  okt = {
    progress_interval_ms: 20000,
    progress_misses: 2,
    max_ask_ms: 120000,
    reconcile_ms: 30000,
  },
  Iqo = {
    caller_sessions_max: { min: 1, max: 256 },
    pending_asks_max: { min: 1, max: 64 },
    progress_interval_ms: { min: 1000, max: 120000 },
    progress_misses: { min: 1, max: 10 },
    reconcile_ms: { min: 5000, max: 120000 },
    max_queue_ms: { min: 0, max: cen },
    queue_depth: { min: 0, max: 256 },
    max_ask_ms: { min: 1e4, max: cen },
  };
var cld = "mcp_tasks",
  Y6r = "sleeping",
  X6r = "says_still_here",
  J6r = "still_here",
  q = { idle: "left_idle", released: "left_released" },
  Q6r = "released";
function Mqo(e) {
  return q[e];
}
function uld(e) {
  if (e === void 0) return;
  if (e.includes(q.idle)) return "idle";
  if (e.includes(q.released)) return "released";
  return;
}
var Z6r = "still_here",
  fld = "upload_reports",
  e5r = 1e4,
  t5r = 2000,
  me = /^[a-z][a-z0-9_]{0,47}$/,
  ye = 32;
function pld(e, n) {
  if (n === void 0) return;
  let { min: r, max: a } = Iqo[e];
  return Math.min(Math.max(n, r), a);
}
var x9s = /^[a-z0-9][a-z0-9+._-]{0,31}(@[0-9][0-9A-Za-z.+_-]{0,23})?$/,
  P9s = 96,
  O9s = 1e6,
  I9s = 2048;
function Poo(e) {
  switch (e) {
    case void 0:
    case "darwin":
    case "linux":
    case "win32":
      return e;
    default:
      return "other";
  }
}
var CPe = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/,
  F = /^[A-Za-z0-9][A-Za-z0-9._[\]-]{0,63}$/,
  M9s = ["default", "acceptEdits", "plan", "auto", "bypassPermissions", "dontAsk"];
var D9s = [
    "invalid_request",
    "unsupported_protocol",
    "not_served",
    "no_session",
    "unbound",
    "session_mismatch",
    "too_many_in_flight",
    "refused_field",
    "sandbox_unavailable",
    "unknown_call",
    "no_approval",
    "stale",
    "unattested_request",
    "queue_full",
    "rate_limited",
    "duplicate_call",
    "withdrawn",
    "result_lost",
    "tool_host_no_live_grant",
    "policy_refused",
    "serving_disabled",
    "unrecognized",
  ],
  n5r = [
    "evicted",
    "tool_withdrawn",
    "host_unbound",
    "host_stopped",
    "stale_answer",
    "record_evicted",
    "replaced_by_retry",
    "unrecognized",
  ],
  _n = ["no_answer", "host_withdrawn", "superseded"],
  mn = [...n5r, ..._n];
function Ooo(e) {
  return (
    (e === "displaced" ? "superseded" : e === "withdrawn" ? "host_withdrawn" : void 0) ??
    mn.find((r) => r === e) ??
    "unrecognized"
  );
}
var fe = ["in_flight", "queue", "sessions", "unrecognized"],
  L9s = ["tool_error", "internal_error", "cancelled", "timed_out", "unrecognized"];
function Lj(e) {
  switch (e) {
    case void 0:
    case "ran":
    case "approved_by_session":
      return !0;
    case "duplicate_call":
    case "hook_blocked":
    case "denied_by_rule":
    case "denied_by_user":
    case "ask_refused_no_surface":
    case "validation_failed":
    case "asked_in_session":
    case "denied_by_session":
    case "ask_expired":
    case "unrecognized":
      return !1;
  }
}
var uen = {
    ran: {
      kind: "completed",
      wire: { completed: ["ran"] },
      bucket: "ok",
      sessionDenial: !1,
      phase: "call",
    },
    approved_by_session: {
      kind: "completed",
      wire: { completed: ["approved_by_session"] },
      bucket: "ok",
      sessionDenial: !1,
      phase: "call",
    },
    denied_by_rule: {
      kind: "completed",
      wire: { completed: ["denied_by_rule"] },
      bucket: "sad",
      denialKind: "permission-rule",
      sessionDenial: !1,
      phase: "call",
    },
    hook_blocked: {
      kind: "completed",
      wire: { completed: ["hook_blocked"] },
      bucket: "sad",
      denialKind: "permission-rule",
      sessionDenial: !1,
      phase: "call",
    },
    denied_by_user: {
      kind: "completed",
      wire: { completed: ["denied_by_user"] },
      bucket: "sad",
      denialKind: "user-rejected",
      sessionDenial: !1,
      phase: "call",
    },
    ask_refused_no_surface: {
      kind: "completed",
      wire: { completed: ["ask_refused_no_surface"] },
      bucket: "sad",
      denialKind: "user-rejected",
      sessionDenial: !1,
      phase: "call",
    },
    denied_by_session: {
      kind: "completed",
      wire: { completed: ["denied_by_session"] },
      bucket: "sad",
      denialKind: "user-rejected",
      sessionDenial: !1,
      phase: "call",
    },
    ask_expired: {
      kind: "completed",
      wire: { completed: ["ask_expired"] },
      bucket: "sad",
      sessionDenial: !0,
      phase: "call",
    },
    validation_failed: {
      kind: "completed",
      wire: { completed: ["validation_failed"] },
      bucket: "sad",
      sessionDenial: !1,
      phase: "call",
    },
    duplicate_call: {
      kind: "completed",
      wire: { completed: ["duplicate_call"] },
      bucket: "sad",
      sessionDenial: !1,
      phase: "call",
    },
    asked_in_session: {
      kind: "completed",
      wire: { completed: ["asked_in_session"] },
      bucket: "sad",
      sessionDenial: !1,
      phase: "call",
    },
    unknown_host: { kind: "route", bucket: "sad", sessionDenial: !1, phase: "route" },
    host_offline: { kind: "route", bucket: "bad", sessionDenial: !1, phase: "route" },
    gate_off: { kind: "route", bucket: "none", sessionDenial: !1, phase: "route" },
    incompatible: { kind: "route", bucket: "sad", sessionDenial: !1, phase: "route" },
    invalid_input: { kind: "error", bucket: "sad", sessionDenial: !1, phase: "route" },
    declined_spelling: { kind: "error", bucket: "sad", sessionDenial: !1, phase: "route" },
    declined_magic_link: { kind: "error", bucket: "sad", sessionDenial: !1, phase: "route" },
    not_served: { kind: "error", bucket: "sad", sessionDenial: !1, phase: "route" },
    denied_by_session_rule: {
      kind: "error",
      bucket: "sad",
      denialKind: "permission-rule",
      sessionDenial: !0,
      phase: "route",
    },
    denied_by_session_read_deny: {
      kind: "error",
      bucket: "sad",
      denialKind: "permission-rule",
      sessionDenial: !0,
      phase: "route",
    },
    approval_no_longer_covers: { kind: "error", bucket: "sad", sessionDenial: !0, phase: "route" },
    request_too_large: { kind: "error", bucket: "sad", sessionDenial: !1, phase: "route" },
    sync_failed: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "route" },
    stalled: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "route" },
    stalled_unsent: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "route" },
    unreachable: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "route" },
    cancelled: {
      kind: "error",
      bucket: "none",
      denialKind: "cancelled",
      sessionDenial: !1,
      phase: "route",
    },
    refused_by_host: {
      kind: "error",
      wire: {
        refused: [
          "invalid_request",
          "unsupported_protocol",
          "not_served",
          "no_session",
          "unbound",
          "session_mismatch",
          "too_many_in_flight",
          "queue_full",
          "rate_limited",
          "refused_field",
          "sandbox_unavailable",
          "unknown_call",
          "duplicate_call",
          "result_lost",
          "unattested_request",
          "tool_host_no_live_grant",
          "policy_refused",
          "serving_disabled",
        ],
      },
      bucket: "sad",
      sessionDenial: !1,
      phase: "call",
    },
    stale: {
      kind: "error",
      wire: { refused: ["stale"] },
      bucket: "sad",
      sessionDenial: !1,
      phase: "call",
    },
    approval_unverified: {
      kind: "error",
      wire: { refused: ["no_approval"] },
      bucket: "bad",
      sessionDenial: !1,
      phase: "call",
    },
    withdrawn: {
      kind: "error",
      wire: { refused: ["withdrawn"] },
      bucket: "sad",
      sessionDenial: !0,
      phase: "call",
    },
    no_answer: { kind: "error", bucket: "sad", sessionDenial: !0, phase: "call" },
    failed_on_host: {
      kind: "error",
      wire: { failed: ["tool_error", "internal_error", "cancelled", "timed_out"] },
      bucket: "bad",
      sessionDenial: !1,
      phase: "call",
    },
    timed_out: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "call" },
    dropped: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "call" },
    host_gone: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "call" },
    host_withdrawn: { kind: "error", bucket: "sad", sessionDenial: !1, phase: "call" },
    host_unresponsive: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "call" },
    still_running: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "call" },
    host_restarted: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "call" },
    not_received: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "call" },
    approval_not_received: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "call" },
    transport_error: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "call" },
    interrupted: {
      kind: "error",
      bucket: "none",
      denialKind: "interrupted",
      sessionDenial: !1,
      phase: "call",
    },
    rejected_in_session: {
      kind: "error",
      bucket: "none",
      denialKind: "user-rejected",
      sessionDenial: !0,
      phase: "call",
    },
    prompt_failed: { kind: "error", bucket: "bad", sessionDenial: !1, phase: "call" },
  },
  Ioo = Object.freeze({ kind: "not_admitted" });
function fen(e) {
  return e.kind === "dropped" && e.why === "unverified_refusal";
}
var Moo = [
  "ran",
  "denied_by_rule",
  "denied_by_user",
  "ask_refused_no_surface",
  "hook_blocked",
  "validation_failed",
  "duplicate_call",
  "asked_in_session",
  "approved_by_session",
  "denied_by_session",
  "ask_expired",
  "unrecognized",
];
function H9s(e, n) {
  let r = typeof e === "string" ? e : "";
  if (typeof e === "string" && n.includes(e)) return;
  return { length: r.length, hash: po(r), variantOfListed: n.includes(r.trim().toLowerCase()) };
}
var Dqo = "server_verdict",
  yn = f(() =>
    u({
      v: x(1),
      status: j(["matched", "mismatch", "by_id", "id_split", "none"]),
      outcome: j(["flagged", "not_flagged", "unavailable"]).optional(),
      by: x("input").optional(),
      context: x("container_supplied").optional(),
      age_ms: T().optional(),
    }),
  );
function ge(e) {
  let n = yn().safeParse(e);
  if (!n.success || be(n.data) === void 0) return { kind: "unreadable" };
  return { kind: "stamp", stamp: n.data };
}
function mld(e) {
  switch (e.kind) {
    case "absent":
    case "unmarked":
    case "unreadable":
      return e.kind;
    case "stamp":
      return be(e.stamp) ?? "unreadable";
  }
}
function be({ status: e, outcome: n }) {
  if (e === "none" || e === "id_split") return n === void 0 ? e : void 0;
  if (n === void 0) return e === "mismatch" ? "mismatch" : void 0;
  return `${e}_${n}`;
}
var N9s = ["anyOf", "oneOf", "allOf"];
function F9s(e, n) {
  let r = e.$ref;
  if (typeof r !== "string") return e;
  let a = /^#\/(\$defs|definitions)\/([^/]+)$/.exec(r);
  if (a?.[1] === void 0 || a[2] === void 0) return e;
  let i = n[a[1]];
  if (!k(i)) return e;
  let d = i[a[2]];
  return k(d) ? d : e;
}
function $9s(e, n) {
  return n
    ? `${e}

${n}`
    : e;
}
var rkt = "__remote_tool_call",
  Doo = "2.1",
  mva = ["session_id", "trigger_id", "ccr_card_approval"],
  Lqo = [...mva, "device", _r, rkt],
  Hqo = [_r, rkt, "ccr_card_approval"],
  t7 = "anthropic/remoteToolExecution",
  hld = "claudecode/remoteToolCall",
  oOn = "claudecode/toolUseId",
  fn = 8192,
  gn = 6,
  tie = 8192,
  U9s = 32,
  hva = 8192,
  Oe = 4,
  bn = 1024,
  pen = "sender_below_floor";
function Nqo(e) {
  return N(e) && e[pen] === !0;
}
var o5r = "service_wrote";
function B9s(e) {
  return N(e) && Object.hasOwn(e, o5r) && e[o5r] === !0;
}
var Loo = 300,
  gva = 64,
  Q = 16,
  j9s = 200,
  rOn = 4063232,
  skt = "mcp_result_meta",
  r5r = "uploaded_files",
  RPe = "mcp_task",
  GNe = "mcp_task",
  gld = "mcp_task_now";
function s5r(e) {
  return (
    e.kind === "result" &&
    e.envelope?.outcome === "completed" &&
    kk(e.envelope.output, RPe) !== void 0
  );
}
var yld = "mcp_structured_content",
  i5r = new Map([
    [Ee, new Set(["stdout", "stderr", "interrupted", "timedOutAfterMs", "noOutputExpected"])],
    [kt, new Set(["stdout", "stderr", "interrupted", "timedOutAfterMs"])],
    [st, new Set(["structuredPatch", "staged", "stagedWording"])],
    [Bt, new Set(["type", "structuredPatch", "staged", "stagedWording"])],
  ]),
  W9s = 32,
  Se = 16,
  Ae = 256;
function um(e, n = tie) {
  let r = PPe(e);
  return r.length <= n ? r : `${ne(r, n - 1)}\u2026`;
}
var O = 64,
  ze = 1024,
  hn = /^[A-Za-z0-9_-]{8,64}$/,
  J = 128;
function En(e) {
  return { name: um(e.name, O), working_dir: um(e.working_dir, ze) };
}
var a5r = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,255}$/,
  R = f(() => o().regex(a5r)),
  K = f(() =>
    o()
      .regex(CPe)
      .optional()
      .catch(void 0),
  ),
  Tn = f(() =>
    u({
      v: x(zg),
      op: x("call").optional(),
      call_id: R(),
      caller: u({
        kind: j(["ccr_container", "local_process"]),
        permission_mode: j(M9s).optional(),
        is_bypass_available: M().optional(),
        instance_id: K(),
        model: o()
          .regex(F)
          .optional()
          .catch(void 0),
        conversation_id: K(),
        compaction_id: K(),
        tool_host_interface: Hoo()
          .optional()
          .catch(void 0),
      }).transform(H),
      expires_in_ms: T().int().positive(),
      approval: u({
        ask_id: P(),
        decision: j(["allow", "deny"]),
        updated_input: Te(o(), ce()).optional(),
        feedback: o().max(tie).optional(),
        permission_updates: I(ce()).max(W9s).optional(),
        attested: M().optional(),
      }).optional(),
      read_baseline: u({
        sha256: o().regex(/^[0-9a-f]{64}$/),
        bytes: T().int().nonnegative().max(1073741824),
      })
        .optional()
        .catch(void 0),
    }),
  ),
  P = f(() => o().regex(a5r)),
  L = f(() => o().regex(a5r)),
  D = 8640000000000000,
  B = () => ({ replayed: M().optional(), served_at: T().int().nonnegative().max(D).optional() }),
  Rn = f(() => u({ v: x(zg), op: x("outcome_of"), call_id: R() }));
function S(e = 1) {
  return ce()
    .transform((n) =>
      typeof n === "number" && Number.isInteger(n) && n >= e && n <= cen ? n : void 0,
    )
    .optional();
}
var xn = f(() =>
  u({
    max_call_ms: T().int().positive(),
    max_command_ms: S(),
    max_request_bytes: T().int().positive(),
    max_in_flight: T().int().positive(),
    caller_sessions_max: S(),
    pending_asks_max: S(),
    progress_interval_ms: S(),
    progress_misses: S(),
    reconcile_ms: S(),
    max_queue_ms: S(Iqo.max_queue_ms.min),
    queue_depth: S(Iqo.queue_depth.min),
    max_ask_ms: S(),
  }).transform(H),
);
function H(e) {
  let n = { ...e };
  for (let r of Object.keys(n)) if (n[r] === void 0) delete n[r];
  return n;
}
var kn = f(() =>
    o()
      .regex(aen)
      .refine((e) => !O3(e)),
  ),
  v = f(() => u({ name: o().min(1).max(O), working_dir: o().max(ze) }));
function X() {
  return T().int().nonnegative().max(O9s).optional();
}
var On = f(() =>
    u({
      tools: I(o().regex(x9s)).max(P9s),
      incomplete: M().optional(),
      cpus: X(),
      memory_gb: X(),
      disk_free_gb: X(),
    }).refine((e) => y(e).length <= I9s),
  ),
  ve = f(() =>
    u({
      name: kn(),
      kind: j(["personal_machine", "sandbox"]),
      platform: o().max(64),
      os_version: o().max(64).optional(),
      arch: o().max(64).optional(),
      shell: o().max(gva).optional(),
      home_dir: o().max(1024).optional(),
      working_dir: o().max(1024),
      project_sync: j(["two_way", "upload_only", "off", "unknown"]).optional(),
      sync_root: o().max(1024).optional(),
      folder_relation: ce()
        .transform((e) => (e === "separate_copy" ? e : void 0))
        .optional(),
      copy_of: u({ platform: o().max(64), dir: o().max(1024), home_dir: o().max(1024).optional() })
        .optional()
        .catch({ platform: "", dir: "" }),
      limits: xn(),
      claude_code_version: o().max(64).optional(),
      tool_host_interface: Hoo()
        .optional()
        .catch(void 0),
      notes: o().max(Loo).optional(),
      epoch: L().optional(),
      device_id: ce()
        .transform((e) => (typeof e === "string" && hn.test(e) ? e : void 0))
        .optional(),
      inventory: On()
        .optional()
        .catch(void 0),
      capabilities: ce()
        .transform((e) =>
          Array.isArray(e)
            ? C(e.filter((n) => typeof n === "string" && me.test(n))).slice(0, ye)
            : void 0,
        )
        .optional(),
    }),
  ),
  Me = f(() => ve().transform(H)),
  Sn = f(() =>
    u({
      v: x(Oqo),
      tool: o().min(1).max(128),
      refused_input_fields: I(o().max(64)).max(32),
      target: Me(),
      protocol_versions: ce()
        .transform((e) => (e === void 0 ? void 0 : ee(e)))
        .optional(),
    }),
  ),
  w = f(() => I(o().min(1).max(j9s)).max(Q).optional()),
  An = f(() => u({ allow: w(), soft_deny: w(), hard_deny: w(), environment: w() })),
  zn = f(() =>
    u({
      mode: x("form").optional(),
      message: o().max(tie),
      requestedSchema: u({
        type: x("object"),
        properties: u({
          decision: u({
            type: x("string"),
            enum: I(o().max(64)).max(8),
            description: o().max(256).optional(),
          }),
          feedback: u({ type: x("string"), description: o().max(256).optional() }),
        }),
        required: I(o().max(64)).max(8).optional(),
      }),
      _meta: u({
        [t7]: u({
          ask_id: P(),
          call_id: R().optional(),
          input_fingerprint: o().regex(/^[a-f0-9]{64}$/),
          classifier_eligible: M().optional(),
          prior_answer_ok: M().optional(),
        }),
      }),
    }),
  ),
  Ne = ["image/jpeg", "image/png", "image/gif", "image/webp"],
  yva = 4,
  he = 255,
  l5r = "(a PDF read on ",
  vn = ["application/pdf"],
  Mn = f(() =>
    u({
      at: T().int().nonnegative(),
      media_type: j(vn),
      data: o().regex(/^[A-Za-z0-9+/]+={0,2}$/),
    }),
  ),
  wn = f(() =>
    ce().transform((e) =>
      Array.isArray(e)
        ? e.slice(0, yva).flatMap((n) => {
            let r = Mn().safeParse(n);
            return r.success ? [r.data] : [];
          })
        : [],
    ),
  ),
  In = f(() =>
    u({
      at: T().int().nonnegative(),
      block: pt([
        u({ type: j(["audio", "image"]), data: o(), mimeType: o().max(he) }),
        u({ type: x("resource"), resource: u({ uri: o().max(tie), text: o() }) }),
        u({
          type: x("resource"),
          resource: u({ uri: o().max(tie), mimeType: o().max(he).optional(), blob: o() }),
        }),
        u({
          type: x("resource_link"),
          name: o().max(tie),
          uri: o().max(tie),
          description: o().max(tie).optional(),
          title: ce().optional(),
          mimeType: ce().optional(),
          size: ce().optional(),
          annotations: ce().optional(),
        }),
      ]),
    }),
  ),
  Cn = f(() =>
    ce().transform((e) =>
      Array.isArray(e)
        ? e.flatMap((n) => {
            let r = In().safeParse(n);
            return r.success ? [r.data] : [];
          })
        : [],
    ),
  ),
  Re = f(() =>
    pt([
      o(),
      I(
        pt([
          u({ type: x("text"), text: o() }),
          u({ type: x("image"), source: u({ type: x("base64"), media_type: j(Ne), data: o() }) }),
        ]),
      ),
    ]),
  );
function we(e) {
  return ce()
    .transform((n) =>
      Array.isArray(n) ? n.filter((r) => typeof r === "string").slice(0, e) : void 0,
    )
    .optional();
}
var W = f(() => we(U9s)),
  Pn = f(() => we(Oe));
function xe(e) {
  return o()
    .max(64)
    .transform((n) => (e.includes(n) ? n : "unrecognized"));
}
function G(e, n = "dropped") {
  return ce()
    .transform((r) =>
      typeof r === "string"
        ? e.includes(r)
          ? r
          : "unrecognized"
        : n === "unrecognized" && r !== void 0
          ? "unrecognized"
          : void 0,
    )
    .optional();
}
var Ln = f(() =>
  jo("outcome", [
    u({
      v: x(zg),
      outcome: x("completed"),
      call_id: R().optional(),
      target: v(),
      is_error: M(),
      content: Re(),
      documents: wn().optional(),
      attachments: Cn().optional(),
      output: ce().optional(),
      truncated: M().optional(),
      disposition: G(Moo, "unrecognized"),
      notes: W(),
      ...B(),
    }),
    u({
      v: x(zg),
      outcome: x("refused"),
      call_id: R().optional(),
      target: v(),
      code: xe(D9s),
      reason: G(n5r),
      limit: G(fe),
      message: o().max(tie),
      host_epoch: L().optional(),
      notes: W(),
      ...B(),
    }),
    u({
      v: x(zg),
      outcome: x("failed"),
      call_id: R().optional(),
      target: v(),
      code: xe(L9s),
      message: o().max(tie),
      content: Re().optional(),
      output: ce().optional(),
      truncated: M().optional(),
      notes: W(),
      ...B(),
    }),
    u({
      v: x(zg),
      outcome: x("in_progress"),
      call_id: R().optional(),
      target: v(),
      state: j(["admitting", "running", "awaiting_approval"]),
      since_ms: T().int().nonnegative().max(D),
      host_epoch: L().optional(),
      output_tail: u({
        text: o().refine((e) => Buffer.byteLength(e) <= hva),
        truncated_head: M(),
        total_bytes: T().int().nonnegative(),
      })
        .optional()
        .catch(void 0),
    }),
    u({
      v: x(zg),
      outcome: x("needs_approval"),
      call_id: R().optional(),
      target: v(),
      ask_id: P(),
      tool: o().min(1).max(J),
      input: Te(o(), ce()),
      message: o().max(tie),
      decision_reason: o().max(tie).optional(),
      suggestions: I(o().max(Ae)).max(Se).optional(),
      classifier_eligible: M().optional(),
      prior_answer_ok: M().optional(),
      unreadable_line_only: M().optional(),
      auto_mode: An()
        .optional()
        .catch(() => {
          t(
            "[remote-tools] dropped an unreadable auto_mode block from a needs_approval answer; the ask is judged without it",
          );
          return;
        }),
      elicitation: zn()
        .optional()
        .catch(() => {
          t(
            "[remote-tools] dropped an unreadable elicitation block from a needs_approval answer; its own fields stand",
          );
          return;
        }),
      notes: Pn(),
    }),
    u({ v: x(zg), outcome: x("acknowledged"), call_id: R().optional(), target: v(), ask_id: P() }),
  ]),
);
function _va({
  callId: e,
  expiresInMs: n,
  permissionMode: r,
  isBypassAvailable: a,
  callerInstanceId: i,
  model: d,
  conversationId: _,
  compactionId: m,
  detachedAgent: b,
  approval: c,
  readBaseline: l,
  followsMcpTasks: E,
}) {
  return {
    v: zg,
    call_id: e,
    caller: {
      kind: s.CLAUDE_CODE_REMOTE ? "ccr_container" : "local_process",
      tool_host_interface: E === !0 ? vQ : Rld,
      ...(r !== void 0 && { permission_mode: r }),
      ...(a !== void 0 && { is_bypass_available: a }),
      ...(i !== void 0 && { instance_id: i }),
      ...Sva(d),
      ...(_ !== void 0 && { conversation_id: _ }),
      ...(m !== void 0 && { compaction_id: m }),
      ...(b === !0 && { detached_agent: !0 }),
    },
    expires_in_ms: nie(n),
    ...(c !== void 0 && { approval: Dn(c) }),
    ...(l !== void 0 && c === void 0 && { read_baseline: l }),
  };
}
function Sva(e) {
  if (e === void 0) return {};
  if (F.test(e)) return { model: e };
  return (
    t(
      `remote tools: this session's model id is not one the call envelope can carry; the serving machine will not key its model safeguards on it (length ${e.length})`,
    ),
    {}
  );
}
function Dn(e) {
  let { attested: n, feedback: r, permission_updates: a, ...i } = e;
  return {
    ...i,
    ...(r !== void 0 && { feedback: um(r) }),
    ...(a !== void 0 && { permission_updates: a.slice(0, W9s) }),
  };
}
function men(e) {
  switch (e) {
    case "bubble":
      return "default";
    case "bypassPermissions":
      return "auto";
    default:
      return e;
  }
}
var Hn = ["call", "outcome_of"];
function Fqo(e) {
  let n = h(e)?.op;
  if (n !== "outcome_of") {
    let a = Vn(e);
    if (a.ok) return { ...a, kind: "call" };
    let i = a.why === "malformed" && n !== void 0 ? H9s(n, Hn) : void 0;
    return i === void 0 ? a : { ...a, unlistedOp: i };
  }
  if (Fe(e)) return { ok: !1, why: "unsupported_protocol" };
  let r = Rn().safeParse(e);
  return r.success
    ? {
        ok: !0,
        kind: "outcome_query",
        value: { v: r.data.v, op: "outcome_of", call_id: r.data.call_id },
        ...Ie(e),
      }
    : { ok: !1, why: "malformed" };
}
function Ie(e) {
  let n = R9s(h(h(e)?.caller)?.tool_host_interface);
  return n.kind === "none" ? {} : { sessionInterface: n };
}
function X8e(e) {
  return { v: zg, op: "outcome_of", call_id: e, caller: { tool_host_interface: vQ } };
}
var Un = 1;
function d5r(e) {
  if (e === void 0) return { kind: "compatible", version: Un };
  let n = e.filter((r) => den.includes(r));
  return n.length > 0
    ? { kind: "compatible", version: Math.max(...n) }
    : { kind: "incompatible", announced: [...e] };
}
function _ld(e) {
  let n =
    "approval" in e && e.approval !== void 0 ? { ...e, elicit_result: jn(e.approval) } : { ...e };
  return ikt(n, gn) && Xk(n) <= fn ? n : void 0;
}
var sOn = "withdrawn";
function jn(e) {
  let n = { [t7]: { ask_id: e.ask_id } };
  return e.decision === "deny" && e.feedback === sOn
    ? { action: "cancel", _meta: n }
    : {
        action: "accept",
        content: { decision: e.decision, ...(e.feedback !== void 0 && { feedback: e.feedback }) },
        _meta: n,
      };
}
function ikt(e, n) {
  let r = Array.isArray(e) ? e : N(e) ? Object.values(e) : void 0;
  if (r === void 0) return !0;
  return n >= 1 && r.every((a) => ikt(a, n - 1));
}
function Vn(e) {
  if (e === void 0 || e === null) return { ok: !1, why: "missing" };
  if (Fe(e)) return { ok: !1, why: "unsupported_protocol" };
  let n = Tn().safeParse(e);
  if (!n.success) return { ok: !1, why: "malformed" };
  let { approval: r } = n.data,
    a = h(h(e)?.caller);
  return {
    ok: !0,
    value:
      r?.feedback === void 0 ? n.data : { ...n.data, approval: { ...r, feedback: um(r.feedback) } },
    ...(a !== void 0 && Object.hasOwn(a, Dqo) && { serverVerdict: ge(a[Dqo]) }),
    ...Ie(e),
  };
}
function Kn(e) {
  let n = wva(e);
  return n === void 0 ? {} : { auto_mode: n };
}
function wva(e) {
  if (e === void 0) return;
  let n = (_, m) => {
      let b = (_ ?? [])
          .flatMap((l) => l.split(/\r?\n/))
          .map((l) => um(l.replace(/\s+/g, " "), j9s).trim())
          .filter((l) => l.length > 0 && l !== Rm),
        c = m === "last" ? b.slice(-Q) : b.slice(0, Q);
      return c.length > 0 ? c : void 0;
    },
    r = n(e.allow, "first"),
    a = n(e.soft_deny, "last"),
    i = n(e.hard_deny, "last"),
    d = n(e.environment, "first");
  return [r, a, i, d].some((_) => _ !== void 0)
    ? {
        ...(r && { allow: r }),
        ...(a && { soft_deny: a }),
        ...(i && { hard_deny: i }),
        ...(d && { environment: d }),
      }
    : void 0;
}
function bva(e) {
  let n = L().safeParse(e);
  return n.success ? n.data : void 0;
}
function c5r(e) {
  let n = Me().safeParse(e);
  return n.success ? g(n.data) : void 0;
}
function ee(e) {
  return Array.isArray(e) && e.length <= 64 && e.every((n) => Number.isInteger(n)) ? e : [];
}
function Sld(e) {
  if (e === void 0) return;
  let n = h(e);
  if (n === void 0) return [];
  if (n.v === Oqo) return;
  return "protocol_versions" in n ? ee(n.protocol_versions) : [];
}
function wld(e) {
  let n = h(e);
  return n !== void 0 && n.v === Oqo && "protocol_versions" in n ? ee(n.protocol_versions) : void 0;
}
function u5r(e) {
  let n = Sn().safeParse(e);
  return n.success ? g(n.data) : void 0;
}
function g(e) {
  if (typeof e === "string") return M3(e);
  if (Array.isArray(e)) return e.map(g);
  if (e !== null && typeof e === "object")
    return qn(
      xk(e, (n, r) => g(r)),
      g,
    );
  return e;
}
function Bn(e) {
  let n = Ln().safeParse(e);
  return n.success ? Ve(n.data) : void 0;
}
function bld(e) {
  let { [rkt]: n, ...r } = e;
  return { request: Fqo(n), toolInput: r };
}
var Ce = 16,
  G9s = 256,
  Pe = 4 * G9s,
  kva = 107,
  f5r = 1048576,
  Le = 2048,
  p5r = 4096,
  De = Z3r + 1,
  Z = 256,
  Xn = 65536,
  m5r = 16,
  He = f(() => Te(o(), ce()).refine((e) => ikt(e, m5r) && Xk(e) <= Xn)),
  Wn = f(() =>
    u({
      name: o().min(1).max(J),
      refused_input_fields: I(o().max(64)).max(32),
      protocol_versions: I(T().int().positive()).max(16),
      description: o().max(Le).optional(),
      input_schema: He().optional(),
    }),
  ),
  Ue = 512,
  je = 256,
  Y = f(() =>
    o()
      .min(1)
      .max(256)
      .optional()
      .catch(void 0),
  ),
  Gn = f(() =>
    u({
      name: o().min(1).max(Z),
      local_name: o().min(1).max(Z),
      description: o().max(De).optional(),
      input_schema: He(),
      annotations: u({
        title: o()
          .max(4 * je)
          .optional(),
        readOnlyHint: M().optional(),
        destructiveHint: M().optional(),
        openWorldHint: M().optional(),
      }).optional(),
      hints: u({
        search_hint: o()
          .max(4 * Ue)
          .optional(),
        always_load: M().optional(),
        max_result_size_chars: T().positive().optional(),
        requires_user_interaction: M().optional(),
        reports_uploads: M().optional(),
        kind: Y(),
        server_id: Y(),
        origin: Y(),
      }).optional(),
    }),
  ),
  Yn = f(() =>
    ve()
      .extend({ kind: j(["personal_machine", "sandbox", "desktop_app"]) })
      .required({ epoch: !0 })
      .transform(H),
  ),
  $n = f(() =>
    u({
      host: Yn(),
      tools: I(ce()).max(Ce),
      passthrough: I(ce()).max(Pe),
      plumbing: I(o().min(1).max(64)).max(8),
    }),
  );
function kld(e, n) {
  let r = $n().safeParse(e);
  if (!r.success) return;
  let a = [],
    i = new Set(),
    d = (b, c, l, E) =>
      c.reduce((A, oe, Ke) => {
        let z = A.length < l ? E(oe) : void 0,
          re = z?.name ?? h(oe)?.name,
          se = typeof re === "string" ? um(g(re), O) : "",
          Be = se !== "" ? se : `${b}[${Ke}]`;
        if (z === void 0 || z.name === "" || i.has(z.name)) return (a.push(Be), A);
        return (i.add(z.name), A.push(z), A);
      }, []),
    _ = d("tools", r.data.tools, Ce, (b) => {
      let c = Wn().safeParse(b);
      return c.success ? Jn(c.data) : void 0;
    }),
    m = d("passthrough", r.data.passthrough, r.data.host.kind === "desktop_app" ? Pe : G9s, (b) => {
      let c = Gn().safeParse(b);
      return c.success &&
        (c.data.description?.length ?? 0) <= (r.data.host.kind === "desktop_app" ? De : p5r) &&
        Qn(c.data.name, r.data.host.kind, n)
        ? Zn(eo(c.data, r.data.host.kind), r.data.host.kind, n)
        : void 0;
    });
  return {
    host: g(r.data.host),
    tools: _,
    passthrough: m,
    plumbing: C(g(r.data.plumbing)).filter((b) => b !== ""),
    ignored: a,
  };
}
function Qn(e, n, r) {
  let a = e.indexOf("__");
  return (
    Nn(e) === e &&
    e.length <= kva &&
    (n === "desktop_app" || (a > 0 && a + 2 < e.length)) &&
    r.admitsName(e, n)
  );
}
function Zn(e, n, r) {
  let a = { ...e, input_schema: $H(e.input_schema) };
  if (a.input_schema.type !== "object") return;
  let i = r.judgeSchema(a.input_schema);
  if (i.verdict === "drop") return;
  let d = i.normalized?.schema ?? a.input_schema,
    _ = so(a.input_schema);
  if (_ === void 0) return;
  let m = [...Object.keys(h(d.properties) ?? {}), ..._],
    b = i.normalized?.note ?? "";
  if ((n === "desktop_app" ? Hqo : Lqo).some((l) => m.includes(l) || ao(b, l))) return;
  return i.normalized === void 0
    ? a
    : {
        ...a,
        input_schema: i.normalized.schema,
        description: $9s(i.normalized.note, a.description),
      };
}
function Jn(e) {
  return {
    name: g(e.name),
    refused_input_fields: g(e.refused_input_fields),
    protocol_versions: e.protocol_versions,
    ...(e.description !== void 0 && { description: um(e.description, Le) }),
    ...(e.input_schema !== void 0 && { input_schema: g(e.input_schema) }),
  };
}
function eo(e, n) {
  let r = n === "desktop_app",
    a = e.annotations?.title !== void 0 ? um(g(e.annotations.title), je) : void 0,
    i = e.annotations === void 0 ? void 0 : { ...e.annotations, ...(a !== void 0 && { title: a }) },
    d = e.hints?.search_hint !== void 0 ? um(g(e.hints.search_hint), Ue) : void 0,
    _ =
      e.hints?.max_result_size_chars !== void 0
        ? Math.min(Math.max(1, Math.floor(e.hints.max_result_size_chars)), o_e)
        : void 0,
    m =
      e.hints === void 0
        ? void 0
        : {
            ...e.hints,
            ...(d !== void 0 && { search_hint: d }),
            ...(_ !== void 0 && { max_result_size_chars: _ }),
          };
  return {
    name: g(e.name),
    local_name: g(e.local_name),
    ...(e.description !== void 0 && { description: r ? e.description : um(e.description, p5r) }),
    input_schema: r ? e.input_schema : g(e.input_schema),
    ...(i !== void 0 && { annotations: i }),
    ...(m !== void 0 && { hints: m }),
  };
}
var no = f(() =>
  u({
    instance_id: o().regex(CPe),
    host: o().max(O),
    name: o().min(1).max(Z),
    input: Te(o(), ce()),
    envelope: ce().optional(),
    tool_use_id: R(),
    issued_at: T().int().nonnegative().max(D),
    deadline_ms: T().int().positive().max(cen),
  }),
);
function z9s(e, n = Fqo) {
  let r = no().safeParse(e);
  if (!r.success) return;
  let { envelope: a, input: i, host: d, name: _, ...m } = r.data,
    { [rkt]: b, ...c } = i,
    l = g(_);
  if (l === "") return;
  let E = n(a, { ...m, name: l });
  return {
    ...m,
    host: um(d, O),
    name: l,
    input: c,
    request: E.ok && E.value.call_id !== m.tool_use_id ? { ok: !1, why: "malformed" } : E,
  };
}
function vld({
  instanceId: e,
  host: n,
  name: r,
  input: a,
  envelope: i,
  toolUseId: d,
  issuedAt: _,
  deadlineMs: m,
}) {
  let { [rkt]: b, ...c } = a,
    l = i;
  if (!("op" in i) && "caller" in i) {
    let { [Dqo]: E, ...A } = i.caller;
    l = { ...i, caller: A };
  }
  return {
    instance_id: e,
    host: um(n, O),
    name: r,
    input: c,
    envelope: l,
    tool_use_id: d,
    issued_at: Math.max(0, Math.trunc(_)),
    deadline_ms: nie(m),
  };
}
var oo = f(() =>
  u({
    instance_id: o().regex(CPe),
    host: o().max(O),
    name: o().min(1).max(64),
    args: Te(o(), ce()),
    issued_at: T().int().nonnegative().max(D),
    deadline_ms: T().int().positive().max(cen),
  }),
);
function Eld(e) {
  let n = oo().safeParse(e),
    r = n.success ? g(n.data.name) : "";
  return n.success && r !== "" ? { ...n.data, host: um(n.data.host, O), name: r } : void 0;
}
function Tld({ instanceId: e, host: n, name: r, args: a, issuedAt: i, deadlineMs: d }) {
  return {
    instance_id: e,
    host: um(n, O),
    name: r,
    args: a,
    issued_at: Math.max(0, Math.trunc(i)),
    deadline_ms: nie(d),
  };
}
function vne(e) {
  let n = h(e);
  if (!n) return { content: [], isError: !0, envelope: { status: "malformed" } };
  return {
    content: co(n.content),
    isError: n.isError === !0,
    envelope: to(ke(n.structuredContent) ?? ke(n._meta)),
  };
}
function ke(e) {
  let n = h(e);
  return n && t7 in n ? n : void 0;
}
function to(e) {
  if (!e) return { status: "absent" };
  let n = Bn(e[t7]);
  return n ? { status: "present", envelope: n } : { status: "malformed" };
}
function $qo(e) {
  if (typeof e === "string") return e;
  return e.map((n) => {
    switch (n.type) {
      case "text":
        return { type: "text", text: n.text };
      case "image":
        return n.source.type === "base64"
          ? {
              type: "image",
              source: { type: "base64", media_type: n.source.media_type, data: n.source.data },
            }
          : { type: "text", text: y(n) };
      default:
        return { type: "text", text: y(n) };
    }
  });
}
function n7({ envelope: e, content: n }) {
  let r =
      e.outcome === "refused" ||
      e.outcome === "failed" ||
      (e.outcome === "completed" && e.is_error),
    a = Ve(e);
  return {
    content: uo($qo(n)),
    structuredContent: { [t7]: a },
    isError: r,
    ...(r && { _meta: { [t7]: a } }),
  };
}
function Ve(e) {
  let n = En(e.target),
    r = "notes" in e && e.notes !== void 0 && { notes: e.notes.slice(0, U9s).map((a) => um(a)) };
  switch (e.outcome) {
    case "completed":
      return { ...e, target: n, ...r };
    case "refused":
    case "failed":
      return { ...e, target: n, message: um(e.message), ...r };
    case "needs_approval": {
      let { auto_mode: a, ...i } = e;
      return {
        ...i,
        target: n,
        tool: um(e.tool, J),
        message: um(e.message),
        ...(e.decision_reason !== void 0 && { decision_reason: um(e.decision_reason) }),
        ...(e.suggestions !== void 0 && {
          suggestions: e.suggestions.slice(0, Se).map((d) => um(d, Ae)),
        }),
        ...Kn(a),
        ...(e.elicitation !== void 0 && {
          elicitation: g({ ...e.elicitation, message: um(e.elicitation.message) }),
        }),
        ...(e.notes !== void 0 && { notes: e.notes.slice(0, Oe).map((d) => um(d, bn)) }),
      };
    }
    case "acknowledged":
    case "in_progress":
      return { ...e, target: n };
  }
}
function nie(e) {
  if (Number.isNaN(e) || e < 1) return 1;
  return Math.min(Math.floor(e), cen);
}
function Xk(e) {
  return Buffer.byteLength(y(e), "utf8");
}
function Fe(e) {
  let n = h(e)?.v;
  return typeof n === "number" && n !== zg;
}
function N(e) {
  return typeof e === "object" && e !== null && !Array.isArray(e);
}
function h(e) {
  return N(e) ? e : void 0;
}
var ro = 2048;
function so(e) {
  let n = new Set(),
    r = (i) => (Array.isArray(i) ? i.filter((d) => typeof d === "string") : []),
    a = (i, d) => {
      if (n.has(i)) return [];
      if (d > m5r || n.size >= ro) return;
      n.add(i);
      let _ = F9s(i, e),
        m = [i.dependentRequired, i.dependentSchemas, i.dependencies]
          .filter(N)
          .flatMap((l) => Object.values(l)),
        c = [
          ...(_ !== i ? [_] : []),
          ...N9s.flatMap((l) => {
            let E = i[l];
            return Array.isArray(E) ? E : [];
          }),
          i.if,
          i.then,
          i.else,
          ...m,
        ]
          .filter(N)
          .map((l) => a(l, d + 1));
      return c.some((l) => l === void 0)
        ? void 0
        : [...r(i.required), ...m.flatMap(r), ...c.flatMap((l) => l ?? [])];
    };
  return a(e, 0);
}
function ao(e, n) {
  return e.split(/[^A-Za-z0-9_.-]+/).includes(n);
}
var io = f(() => u({ type: x("text"), text: o() })),
  lo = f(() => u({ type: x("image"), data: o(), mimeType: j(Ne) }));
function co(e) {
  if (typeof e === "string") return e;
  if (!Array.isArray(e)) return [];
  return e.map((n) => {
    let r = io().safeParse(n);
    if (r.success) return { type: "text", text: r.data.text };
    let a = lo().safeParse(n);
    if (a.success)
      return {
        type: "image",
        source: { type: "base64", media_type: a.data.mimeType, data: a.data.data },
      };
    let i = h(n)?.type;
    return {
      type: "text",
      text: `[${typeof i === "string" ? um(g(i), O) : i === void 0 ? "unknown" : typeof i} content omitted]`,
    };
  });
}
function uo(e) {
  if (typeof e === "string") return [{ type: "text", text: e }];
  return e.map((n) =>
    n.type === "text"
      ? { type: "text", text: n.text }
      : { type: "image", data: n.source.data, mimeType: n.source.media_type },
  );
}
export {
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
  _r,
  C9s,
  lld,
  tkt,
  jNe,
  aen,
  fva,
  bQ,
  W6r,
  WNe,
  nkt,
  kQ,
  O3,
  Rge,
  I3,
  G6r,
  BN,
  APe,
  z6r,
  Jc,
  Pqo,
  R9s,
  K6r,
  len,
  xoo,
  V6r,
  zg,
  den,
  Oqo,
  q6r,
  dld,
  pva,
  cen,
  okt,
  Iqo,
  cld,
  Y6r,
  X6r,
  J6r,
  Q6r,
  Mqo,
  uld,
  Z6r,
  fld,
  e5r,
  t5r,
  pld,
  x9s,
  P9s,
  O9s,
  I9s,
  Poo,
  CPe,
  M9s,
  D9s,
  n5r,
  Ooo,
  L9s,
  Lj,
  uen,
  Ioo,
  fen,
  Moo,
  H9s,
  Dqo,
  mld,
  N9s,
  F9s,
  $9s,
  rkt,
  Doo,
  mva,
  Lqo,
  Hqo,
  t7,
  hld,
  oOn,
  tie,
  U9s,
  hva,
  pen,
  Nqo,
  o5r,
  B9s,
  Loo,
  gva,
  j9s,
  rOn,
  skt,
  r5r,
  RPe,
  GNe,
  gld,
  s5r,
  yld,
  i5r,
  W9s,
  um,
  a5r,
  yva,
  l5r,
  _va,
  Sva,
  men,
  Fqo,
  X8e,
  d5r,
  _ld,
  sOn,
  ikt,
  wva,
  bva,
  c5r,
  Sld,
  wld,
  u5r,
  bld,
  G9s,
  kva,
  f5r,
  p5r,
  m5r,
  kld,
  z9s,
  vld,
  Eld,
  Tld,
  vne,
  $qo,
  n7,
  nie,
  Xk,
};
