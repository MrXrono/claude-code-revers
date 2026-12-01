// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { o, T, x, u } from "/$bunfs/root/chunk-43ad939j.js";
import { S, Ve, _e, yye, Zgd } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { vc } from "/$bunfs/root/chunk-b6qnje9k.js";
import { mH, _Z } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { Wc } from "/$bunfs/root/chunk-abj28dzx.js";
import { oo } from "/$bunfs/root/chunk-0m0jz756.js";
import { og } from "/$bunfs/root/chunk-4cbfq75c.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
class A {
  endpoint = void 0;
  set(e) {
    this.endpoint = e;
  }
}
var H = new W(() => new A());
function w() {
  return H.of(F().host);
}
function xqr(e) {
  w().set(e);
}
function Pod() {
  return w().endpoint;
}
async function uge(e, n, { signal: r, keepOnError: i, wholeChunks: d, onChunk: g } = {}) {
  let B = e?.getReader(),
    y = () => void B?.cancel().catch(() => {}),
    z = [],
    _ = 0;
  r?.addEventListener("abort", y, { once: !0 });
  try {
    while (B !== void 0 && _ < n) {
      r?.throwIfAborted();
      let { done: R, value: k } = await B.read();
      if ((r?.throwIfAborted(), R)) break;
      let q = d ? k : k.subarray(0, n - _);
      z.push(q), (_ += q.length), g?.(q);
    }
  } catch (R) {
    if (!i) throw R;
  } finally {
    r?.removeEventListener("abort", y), y();
  }
  let h = new Uint8Array(_),
    m = 0;
  for (let R of z) h.set(R, m), (m += R.length);
  return h;
}
var Y = "tengu_gentle_hammock",
  J = "tengu_wild_brooks",
  K = "tengu_golden_popcorn",
  Q = 4096,
  Z = 1024,
  V = 604800000,
  X = 8192;
function dYs() {
  let e = s.CLAUDE_CODE_GZIP_REQUEST_BODY_LEVEL ?? S(K, 0);
  return Number.isInteger(e) && e >= 1 && e <= 9 ? e : void 0;
}
function G(e) {
  return e === "ccr_worker"
    ? s.CLAUDE_CODE_GZIP_CCR_REQUEST_BODIES
    : s.CLAUDE_CODE_GZIP_REQUEST_BODIES;
}
function L(e) {
  return e === "ccr_worker" ? Z : Q;
}
function ee(e, n) {
  if (s.ANTHROPIC_UNIX_SOCKET) return "unix_socket";
  if (_Z(e) !== void 0) return "proxy";
  let r = mH();
  if (r?.cert !== void 0 || r?.key !== void 0) return "mtls";
  if (s.NODE_EXTRA_CA_CERTS) {
    let i = Wc();
    if (
      !(
        Tn() ||
        (n && S(J, !0) !== !1) ||
        (s.CLAUDE_CODE_ENTRYPOINT === "local-agent" &&
          (i === void 0 || i.NODE_EXTRA_CA_CERTS !== void 0))
      )
    )
      return "custom_ca";
  }
  return;
}
function OFt(e) {
  return Buffer.isBuffer(e) && oo().gzipRequestBody.serialisedBodies.has(e.buffer);
}
function D(e) {
  return Buffer.isBuffer(e) ? oo().gzipRequestBody.serialisedBodies.get(e.buffer) : void 0;
}
function cYs(e) {
  let n = D(e);
  return n === void 0
    ? {}
    : { requestBodyReusedChars: n.keptChars, requestBodyComparedWithSdk: n.checked };
}
function DKo(e) {
  return typeof e === "string" ? e.length : D(e)?.chars;
}
function Jto(e, n, r, i = "api", d = !1) {
  return vc(e) ? j(e, DKo(n), r, i, d) : void 0;
}
function LKo(e, n, r) {
  return vc(e) && j(e, 1 / 0, n, r).gzip;
}
function j(e, n, r, i, d = !1) {
  let g = G(i);
  if (g === !1) return { gzip: !1, reason: "env_off", bodyChars: n };
  if (!og()) return { gzip: !1, reason: "not_bun_runtime", bodyChars: n };
  if (n === void 0) return { gzip: !1, reason: "non_string_body", bodyChars: n };
  if (n < L(i)) return { gzip: !1, reason: "below_min_size", bodyChars: n };
  if (g === !0)
    return oo().gzipRequestBody.rejectedThisProcess
      ? { gzip: !1, reason: "latched_off", bodyChars: n }
      : { gzip: !0, bodyChars: n };
  let B = ee(e, d);
  if (B !== void 0) return { gzip: !1, reason: B, bodyChars: n };
  if (i === "ccr_worker" && !S(Y, !1)) return { gzip: !1, reason: "flag_off", bodyChars: n };
  if (ae(r)) return { gzip: !1, reason: "latched_off", bodyChars: n };
  return { gzip: !0, bodyChars: n };
}
var ne = f(() => u({ type: x("error"), error: u({ type: o(), message: o() }) })),
  U = f(() => u({ latchedAt: T().finite(), status: T() })),
  re = f(() => u({ error: o(), reason: o() })),
  oe = [
    "The request body is not valid JSON",
    "Failed to parse request: could not parse request body as JSON",
  ],
  v = /^bad json: (?:invalid character |unexpected EOF$|unexpected end of JSON input$|EOF$)/;
function b(e) {
  return { status: e.status, header: (n) => e.headers.get(n) ?? void 0, bodyText: () => se(e) };
}
function HKo(e) {
  return (e.header("request-id")?.startsWith("req_") ?? !1) || e.header("cf-ray") !== void 0;
}
async function se(e) {
  return new TextDecoder().decode(await uge(e.clone().body, X, { keepOnError: !0 }), {
    stream: !0,
  });
}
function ie(e) {
  let n;
  try {
    n = te(e);
  } catch {
    return v.test(e.trimEnd());
  }
  let r = ne().safeParse(n);
  if (r.success) return oe.some((d) => r.data.error.message.startsWith(d));
  let i = re().safeParse(n);
  return i.success && i.data.reason === "bad_json" && v.test(i.data.error);
}
async function E(e) {
  if (e.status !== 400 && e.status !== 403 && e.status !== 415) return null;
  if (!HKo(e)) return "non_anthropic_rejection";
  if (e.status === 400 && ie(await e.bodyText())) return "invalid_json_at_origin";
  return null;
}
async function Pqr(e) {
  if (e.ok) return null;
  return E(b(e));
}
async function de(e) {
  if ((await E(e)) !== null) return "same_rejection";
  return e.header("request-id")?.startsWith("req_") ? "api_response" : "not_api_response";
}
function ue() {
  let e;
  try {
    e = _e().gzipRequestBodiesLatchedOff;
  } catch {
    return "unavailable";
  }
  if (e === void 0) return;
  let n = U().safeParse(e);
  return n.success ? n.data : "malformed";
}
function O(e, n) {
  Ve((r) => {
    let i = U().safeParse(r.gzipRequestBodiesLatchedOff);
    return (i.success ? i.data.latchedAt === e : r.gzipRequestBodiesLatchedOff !== void 0)
      ? { ...r, gzipRequestBodiesLatchedOff: void 0 }
      : r;
  }, n);
}
function ae(e) {
  let n = oo().gzipRequestBody;
  if (n.latchedOff) return !0;
  if (n.persistedLatchChecked) return !1;
  let r = ue();
  if (r === "unavailable") return !1;
  if (((n.persistedLatchChecked = !0), r === void 0)) return !1;
  if (r === "malformed")
    return (
      O(void 0, e), l("tengu_gzip_request_body_latch_cleared", { reason: p("malformed") }), !1
    );
  let i = Date.now() - r.latchedAt;
  if (i >= 0 && i < V) return ((n.latchedOff = !0), (n.persistedLatchInEffect = !0), !0);
  return (
    O(r.latchedAt, e),
    l("tengu_gzip_request_body_latch_cleared", {
      reason: i < 0 ? p("malformed") : p("expired"),
      latchedStatus: r.status,
      latchedAgeHours: Math.max(0, Math.round(i / 3600000)),
    }),
    !1
  );
}
function C() {
  let e = oo().gzipRequestBody;
  (e.latchedOff = !0), (e.rejectedThisProcess = !0), (e.persistedLatchChecked = !0);
}
function I({ persist: e, status: n, storageV5: r, rollout: i = "api" }) {
  C();
  let d = oo().gzipRequestBody;
  if (e && !d.persistedLatchInEffect && G(i) !== !0)
    (d.persistedLatchInEffect = !0),
      Ve((g) => ({ ...g, gzipRequestBodiesLatchedOff: { latchedAt: Date.now(), status: n } }), r);
  return d.persistedLatchInEffect ? "persisted" : "process";
}
function N(e, n) {
  switch (e) {
    case "api":
      if (n === "fell_back") a("api_gzip_request_body", "fell_back");
      else if (oo().once("gzip_request_body_ok")) c("api_gzip_request_body");
      return;
    case "ccr_worker":
      if (n === "fell_back") a("ccr_worker_gzip_request_body", "fell_back");
      else if (oo().once("ccr_worker_gzip_request_body_ok")) c("ccr_worker_gzip_request_body");
      return;
    case "frame_publish":
      if (n === "fell_back") a("artifact_publish_gzip_request_body", "fell_back");
      else if (oo().once("artifact_publish_gzip_request_body_ok"))
        c("artifact_publish_gzip_request_body");
      return;
  }
}
function NKo(e = "api") {
  N(e, "sent");
}
function pe(e, n) {
  if (e !== "ccr_worker") return;
  let r = oo().gzipRequestBody.ccrWorkerSkipReasonsLogged;
  if (r.has(n.reason)) return;
  r.add(n.reason),
    l("tengu_gzip_request_body_skipped", {
      rollout: p(e),
      reason: p(n.reason),
      requestBodyChars: n.bodyChars,
    });
}
function P({
  rejection: e,
  status: n,
  viaCloudflare: r,
  retryOutcome: i,
  retryStatus: d,
  latched: g,
  bodyChars: B,
  rollout: y = "api",
}) {
  N(y, "fell_back"),
    t(
      `[API REQUEST] gzip request body rejected (rollout=${y} status=${n} kind=${e}); re-sent uncompressed \u2192 ${i}${d !== void 0 ? ` status=${d}` : ""}; gzip latched off: ${g}`,
      { level: "warn" },
    ),
    l("tengu_gzip_request_body_fallback", {
      rollout: p(y),
      rejection: p(e),
      status: n,
      viaCloudflare: r,
      retryOutcome: p(i),
      retryStatus: d,
      latched: p(g),
      requestBodyChars: B,
    });
}
async function M({
  rejection: e,
  first: n,
  resend: r,
  facts: i,
  aborted: d,
  bodyChars: g,
  storageV5: B,
  rollout: y,
}) {
  let z = {
      rejection: e,
      status: n.status,
      viaCloudflare: n.header("cf-ray") !== void 0,
      bodyChars: g,
      rollout: y,
    },
    _;
  try {
    _ = await r();
  } catch (k) {
    throw (
      P({
        ...z,
        retryOutcome: d() ? "aborted" : "network_error",
        retryStatus: void 0,
        latched: I({ persist: !1, status: n.status, storageV5: B, rollout: y }),
      }),
      k
    );
  }
  let h = i(_),
    m = await de(h),
    R = I({
      persist: y !== "ccr_worker" && e === "non_anthropic_rejection" && m === "api_response",
      status: n.status,
      storageV5: B,
      rollout: y,
    });
  return (P({ ...z, retryOutcome: m, retryStatus: h.status, latched: R }), _);
}
async function GSa({
  res: e,
  dispatch: n,
  finalInit: r,
  identityBody: i,
  clientRequestId: d,
  storageV5: g,
  rollout: B = "api",
}) {
  let y = await Pqr(e);
  if (y === null) return e;
  C(), e.body?.cancel().catch(() => {});
  let { compress: z, ..._ } = r,
    h = { ..._, body: i };
  if (d !== void 0) {
    let m = oo().gzipRequestBody.telemetryByClientRequestId.get(d);
    zSa(d, {
      requestBodyEncoding: "identity",
      requestBodyChars: DKo(i) ?? i.length,
      gzipFallbackStatus: e.status,
      ...(m !== void 0 && "gzipBlocks" in m && { gzipBlocks: m.gzipBlocks }),
      ...cYs(i),
    });
  }
  return M({
    rejection: y,
    first: b(e),
    resend: () => n(h),
    facts: b,
    aborted: () => r.signal?.aborted === !0,
    bodyChars: DKo(i) ?? i.length,
    storageV5: g,
    rollout: B,
  });
}
async function Ood({
  answer: e,
  facts: n,
  resendIdentity: r,
  aborted: i,
  bodyChars: d,
  storageV5: g,
  rollout: B,
}) {
  let y = n(e),
    z = await E(y);
  if (z === null) return e;
  return (
    C(),
    M({
      rejection: z,
      first: y,
      resend: r,
      facts: n,
      aborted: i,
      bodyChars: d,
      storageV5: g,
      rollout: B,
    })
  );
}
function Qxn(e, n) {
  return async (r, i, d) => {
    let g = DKo(i.body);
    if (
      g !== void 0 &&
      g < L(e) &&
      G(e) !== !1 &&
      oo().gzipRequestBody.ccrWorkerSkipReasonsLogged.has("below_min_size")
    )
      return d(i);
    let B = Jto(r, i.body, n, e);
    if (!B?.gzip) {
      if (B !== void 0) pe(e, B);
      return d(i);
    }
    NKo(e);
    let y = { ...i, compress: "gzip", body: yye(i.body) },
      z = await d(y);
    return GSa({
      res: z,
      dispatch: d,
      finalInit: y,
      identityBody: i.body,
      clientRequestId: void 0,
      storageV5: n,
      rollout: e,
    });
  };
}
function zSa(e, n) {
  oo().gzipRequestBody.telemetryByClientRequestId.set(e, n);
}
function Qto(e, n) {
  if (e === null) return;
  let r = oo().gzipRequestBody.telemetryByClientRequestId,
    i = r.get(e);
  if (i?.requestBodyEncoding !== "gzip") return;
  r.set(e, {
    ...i,
    gzipBlocks:
      i.gzipBlocks?.outcome === "as_blocks" ? { ...i.gzipBlocks, outcome: "rejected" } : n,
  });
}
function Iod(e, n) {
  oo().gzipRequestBody.dispatchAtByClientRequestId.set(e, n);
}
function Mod(e) {
  if (e === void 0) return;
  let n = oo().gzipRequestBody.dispatchAtByClientRequestId,
    r = n.get(e);
  return (n.delete(e), r);
}
function Zto(e) {
  if (e === void 0) return;
  let n = oo().gzipRequestBody.telemetryByClientRequestId,
    r = n.get(e);
  return (n.delete(e), r);
}
function ce() {
  let e = oo().gzipRequestBody.selfChecks;
  if (e.started === 0 && e.passed === 0 && e.failed === 0) return {};
  let n = {
    requestBodyGzipSelfChecksStarted: e.started,
    requestBodyGzipSelfChecksPassed: e.passed,
    requestBodyGzipSelfChecksFailed: e.failed,
  };
  return ((e.started = 0), (e.passed = 0), (e.failed = 0), n);
}
function Oqr(e) {
  if (e === void 0) return {};
  return {
    requestBodyEncoding: p(e.requestBodyEncoding),
    requestBodyChars: e.requestBodyChars,
    ...ce(),
    ...(e.requestBodyEncoding === "gzip" &&
      e.requestBodyGzipLevel !== void 0 && { requestBodyGzipLevel: e.requestBodyGzipLevel }),
    ...("requestBodyReusedChars" in e &&
      e.requestBodyReusedChars !== void 0 && { requestBodyReusedChars: e.requestBodyReusedChars }),
    ...("requestBodyComparedWithSdk" in e &&
      e.requestBodyComparedWithSdk !== void 0 && {
        requestBodyComparedWithSdk: e.requestBodyComparedWithSdk,
      }),
    ...("gzipBlocks" in e &&
      e.gzipBlocks !== void 0 && {
        requestBodyGzipBlocksMode: e.gzipBlocks.mode,
        requestBodyGzipBlocksOutcome: p(e.gzipBlocks.outcome),
        ...(e.gzipBlocks.planned !== void 0 && {
          requestBodyGzipBlockCount: e.gzipBlocks.planned.blockCount,
          requestBodyGzipReusedBlockCount: e.gzipBlocks.planned.reusedBlockCount,
          requestBodyGzipReusedBytes: e.gzipBlocks.planned.reusedBytes,
          requestBodyGzipBlocksMs: e.gzipBlocks.planned.spentMs,
          ...(e.gzipBlocks.planned.gzippedBytes !== void 0 && {
            requestBodyGzippedBytes: e.gzipBlocks.planned.gzippedBytes,
          }),
          requestBodyGzipStoredBytes: e.gzipBlocks.planned.storedBytes,
          requestBodyGzipEvictedBlockCount: e.gzipBlocks.planned.evictedForSpaceCount,
        }),
      }),
    ...("gzipSkipReason" in e && { gzipSkipReason: p(e.gzipSkipReason) }),
    ...("gzipFallbackStatus" in e && {
      gzipFallback: !0,
      gzipFallbackStatus: e.gzipFallbackStatus,
    }),
  };
}
Zgd(Jto);
export {
  xqr,
  Pod,
  uge,
  dYs,
  OFt,
  cYs,
  DKo,
  Jto,
  LKo,
  HKo,
  Pqr,
  NKo,
  GSa,
  Ood,
  Qxn,
  zSa,
  Qto,
  Iod,
  Mod,
  Zto,
  Oqr,
};
