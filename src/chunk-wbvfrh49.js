// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, ce, x, I, Te, u, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { sue } from "/$bunfs/root/chunk-jcvt2azr.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zv } from "/$bunfs/root/chunk-ttrycs6v.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { fb } from "/$bunfs/root/chunk-89b871z3.js";
import { y5o } from "/$bunfs/root/chunk-wmezjsmf.js";
import { qi } from "/$bunfs/root/chunk-q2btnq5p.js";
import { Vd } from "/$bunfs/root/chunk-jwfhjdz9.js";
var s = {
  non_exclusive_heartbeat_interval_ms: 0,
  multisession_poll_interval_ms_not_at_capacity: 2000,
  multisession_poll_interval_ms_partial_capacity: 2000,
  multisession_poll_interval_ms_at_capacity: 600000,
  reclaim_older_than_ms: 5000,
  session_keepalive_interval_v2_ms: 120000,
  sse_connect_timeout_ms: 30000,
  watch_sessions: !1,
  watch_connected_poll_interval_ms: 60000,
  watch_fallback_poll_interval_ms: 30000,
  watch_session_end_window_ms: 600000,
  forced_stops_per_hour: 3,
};
var c = { message: "must be 0 (disabled) or \u2265100ms" },
  a = f(() => T().int().min(0).max(60).default(s.forced_stops_per_hour).catch(0)),
  m = f(() =>
    u({
      non_exclusive_heartbeat_interval_ms: T().int().min(0).default(0),
      multisession_poll_interval_ms_not_at_capacity: T()
        .int()
        .min(100)
        .default(s.multisession_poll_interval_ms_not_at_capacity),
      multisession_poll_interval_ms_partial_capacity: T()
        .int()
        .min(100)
        .default(s.multisession_poll_interval_ms_partial_capacity),
      multisession_poll_interval_ms_at_capacity: T()
        .int()
        .refine((e) => e === 0 || e >= 100, c)
        .default(s.multisession_poll_interval_ms_at_capacity),
      reclaim_older_than_ms: T().int().min(1).default(5000),
      session_keepalive_interval_v2_ms: T().int().min(0).default(120000),
      sse_connect_timeout_ms: T()
        .int()
        .max(Vd)
        .refine((e) => e === 0 || e >= 20000, { message: "must be 0 (disabled) or \u226520000ms" })
        .default(s.sse_connect_timeout_ms),
      watch_sessions: M().catch(s.watch_sessions),
      watch_connected_poll_interval_ms: T()
        .int()
        .min(15000)
        .max(96000)
        .catch(s.watch_connected_poll_interval_ms),
      watch_fallback_poll_interval_ms: T()
        .int()
        .min(15000)
        .max(96000)
        .catch(s.watch_fallback_poll_interval_ms),
      watch_session_end_window_ms: T()
        .int()
        .min(0)
        .max(3600000)
        .catch(s.watch_session_end_window_ms),
      forced_stops_per_hour: a(),
    }).refine(
      (e) =>
        e.non_exclusive_heartbeat_interval_ms > 0 ||
        e.multisession_poll_interval_ms_at_capacity > 0,
      {
        message:
          "at-capacity liveness requires non_exclusive_heartbeat_interval_ms > 0 or multisession_poll_interval_ms_at_capacity > 0",
      },
    ),
  );
function kSe() {
  let e = sue("tengu_bridge_poll_interval_config", s, 300000),
    t = m().safeParse(e);
  if (t.success) return t.data;
  return {
    ...s,
    forced_stops_per_hour: a().parse(
      typeof e === "object" && e !== null && "forced_stops_per_hour" in e
        ? e.forced_stops_per_hour
        : void 0,
    ),
  };
}
var cAi = "subdirectory",
  p = f(() =>
    Fn({
      version: x(1),
      session_ingress_token: o().min(1),
      api_base_url: o(),
      claude_code_args: Te(o(), o())
        .optional()
        .catch(void 0),
      mcp_config: Fn({ content: o(), path: o().optional(), mode: T().optional() })
        .optional()
        .catch(void 0),
      auto_mode_environment: I(o())
        .optional()
        .catch(void 0),
      worktree: M()
        .optional()
        .catch(void 0),
      [cAi]: ce().optional(),
    }),
  ),
  d = {
    secret_did_not_decode: "Work secret is not valid JSON",
    unsupported_version: "Unsupported work secret version",
    missing_session_ingress_token: "Invalid work secret: missing or empty session_ingress_token",
    missing_api_base_url: "Invalid work secret: missing api_base_url",
  };
class ePt extends Error {
  verdict;
  constructor(e) {
    super(d[e]);
    this.verdict = e;
    this.name = "WorkSecretShapeError";
  }
}
function e4e(e) {
  let t;
  try {
    t = te(Buffer.from(e, "base64url").toString("utf-8"));
  } catch {
    throw new ePt("secret_did_not_decode");
  }
  let n = p().safeParse(t);
  if (n.success) return n.data;
  let _ = new Set(n.error.issues.map((r) => r.path[0]));
  if (_.has(void 0) || _.has("version")) throw new ePt("unsupported_version");
  if (_.has("session_ingress_token")) throw new ePt("missing_session_ingress_token");
  throw new ePt("missing_api_base_url");
}
function tPt(e, t) {
  if (e === t) return !0;
  let n = e.slice(e.lastIndexOf("_") + 1),
    _ = t.slice(t.lastIndexOf("_") + 1);
  return n.length >= 4 && n === _;
}
function nPt(e, t) {
  return (zv(t, "sessionId"), `${e.replace(/\/+$/, "")}/v1/code/sessions/${t}`);
}
async function Ifn(e, t) {
  let n = await fb.post(
      `${e}/worker/register`,
      {},
      {
        headers: {
          Authorization: `Bearer ${t}`,
          "Content-Type": "application/json",
          "anthropic-version": "2023-06-01",
          "User-Agent": qi(),
        },
        timeout: 1e4,
      },
    ),
    _ = n.data?.worker_epoch,
    r = typeof _ === "string" ? Number(_) : _;
  if (typeof r !== "number" || !Number.isFinite(r) || !Number.isSafeInteger(r)) {
    let i = y5o(`${y(n.data)}`, "register_worker_response");
    throw Error(
      `registerWorker: invalid worker_epoch in response${i === void 0 ? " (the response is not quoted: it is too long or is not one plain line)" : `: ${i}`}`,
    );
  }
  return r;
}
export { kSe, cAi, ePt, e4e, tPt, nPt, Ifn };
