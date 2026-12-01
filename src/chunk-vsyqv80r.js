// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Uye, Cri, brn } from "/$bunfs/root/chunk-nygg6d2r.js";
import { w, ur } from "/$bunfs/root/chunk-8q86f8bc.js";
import { $t, km, b, tor, TF } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Kr, Fut, Ufe, Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import { OM } from "/$bunfs/root/chunk-rvqzspvp.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { QHa } from "/$bunfs/root/chunk-aaeye8h9.js";
import { rl } from "/$bunfs/root/chunk-16659z4r.js";
import { gUe, Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { Wb } from "/$bunfs/root/chunk-qgt4bfek.js";
import { STATUS_CODES as T } from "http";
var h = new Set(["ENOENT", "ECONNREFUSED", "ConnectionRefused"]),
  d = new Set(["EACCES", "EPERM"]),
  S =
    "This process may not open the self-hosted runner's model socket: its sandbox, or the socket's permissions, refuse it. Trying again will not help. Start Claude Code outside that sandbox, or ask the runner's operator to allow unix sockets in it.",
  A =
    "The self-hosted runner's model socket is gone: the session has ended on this runner, or the runner was restarted. Trying again will not help. Start Claude Code again from a running session.";
function l(e) {
  return d.has(e) ? S : A;
}
function IJr(e) {
  let t = s.CLAUDE_CODE_RUNNER_MODEL_SOCKET;
  if (
    e === void 0 ||
    !(h.has(e) || d.has(e)) ||
    t === void 0 ||
    s.ANTHROPIC_UNIX_SOCKET !== t ||
    Wb.some((r) => s[r])
  )
    return !1;
  return !Kr() && !Fut() && !Ufe();
}
var _wd = 600000;
function soi(e) {
  return e.escalated ? e.retryWindowMs : e.firstWindowMs;
}
class S1t extends Error {
  deadline;
  sleptMs;
  code = "StreamNoResponse";
  constructor(e, t) {
    super("No response from API within the first-byte window");
    this.deadline = e;
    this.sleptMs = t;
    this.name = "StreamNoResponseError";
  }
}
function mLn(e) {
  let t = TF(e, (r) => r instanceof S1t);
  return t instanceof S1t ? t : void 0;
}
var Fu = "API Error",
  _Et = 1000,
  YK = "Prompt is too long",
  Swd = `${YK} \xB7 automatic compaction failed: `;
function mW(e) {
  if (!e.isApiErrorMessage) return !1;
  let t = e.message.content;
  if (!Array.isArray(t)) return !1;
  return t.some((r) => r.type === "text" && r.text.startsWith(YK));
}
var g = new RegExp(
  `^${Fu}: (?:\\d{3} )?(?:\\{"type":"error","error":\\{"type":"invalid_request_error","message":")?(?:messages: )?(?:Value error, )?too many total text bytes: \\d+ > \\d+`,
);
function DDa(e) {
  let t = e.message.content;
  return (
    e.isApiErrorMessage === !0 &&
    Array.isArray(t) &&
    t.some((r) => r.type === "text" && g.test(r.text))
  );
}
function Z4(e) {
  if (!(e instanceof $t)) return !1;
  let t = e.message ?? "";
  return (
    (e.status === 403 && t.includes("OAuth token has been revoked")) ||
    (e.status === 401 && t.includes("OAuth access token has been revoked"))
  );
}
function qlo(e) {
  return (
    e instanceof $t &&
    (e.status === 401 || e.status === 403) &&
    e.message.includes("OAuth authentication is currently not allowed for this organization")
  );
}
function o$e(e) {
  if (!(e instanceof $t) || e.status !== 403) return !1;
  let t = e.message ?? "";
  return (
    (e.type === "permission_error" || t.includes('"type":"permission_error"')) &&
    t.includes("model:")
  );
}
function wwd(e) {
  return (
    ooe(e) === "model_access_suspended" ||
    (e instanceof $t && e.message.includes('"error_code":"model_access_suspended"')) ||
    (o$e(e) && e.message.includes("is suspended for this organization"))
  );
}
function ioi(e) {
  return e.type === "not_found_error" || (e.message?.includes('"type":"not_found_error"') ?? !1);
}
function aoi(e) {
  return e instanceof $t && e.status === 404 && ioi(e);
}
function $7e(e) {
  if (!(e instanceof $t) || e.status !== 404) return !1;
  return ioi(e) && (e.message ?? "").includes("model:");
}
function bwd(e) {
  if (!(e instanceof $t) || e.status !== 404 || !a(e)) return !1;
  return e.error?.error?.code === "DeploymentNotFound";
}
function JB(e) {
  if (!(e instanceof $t)) return !1;
  return e.status === 529 || (e.message?.includes('"type":"overloaded_error"') ?? !1);
}
function loi(e) {
  return e instanceof $t && e.status === 503 && e.headers?.get("x-should-retry") === "false";
}
function MJr(e) {
  return (
    e instanceof $t &&
    e.status === 400 &&
    e.error === void 0 &&
    /^(?:400 )?(?:No required SSL certificate was sent|The SSL certificate error)$/i.test(
      Jlo(e.message),
    )
  );
}
function doi(e) {
  return loi(e) ? w("headerless_decline") : w("headerless_retryable_503");
}
function I9o(e) {
  return Uye() || loi(e) || (e instanceof $t && e.status === 501)
    ? 0
    : OM({ baseMs: 1000, attempt: 0, floorMs: 1 });
}
function O(e) {
  if (!(e instanceof $t)) return !1;
  return e.status === 429 || (e.message?.includes('"type":"rate_limit_error"') ?? !1);
}
function coi(e) {
  return e >= 400 && e < 500 && e !== 401 && e !== 408 && e !== 409 && e !== 429 && e !== 451;
}
var r$e = "dlp_request_denied";
function U7e(e) {
  return ooe(e) === r$e;
}
var C = "extra_usage_out_of_credits";
function uoi(e) {
  return ooe(e) === C;
}
var N = "tool_use_block_cut_off";
function hLn(e) {
  return ooe(e) === N;
}
var kwd = "mid_conversation_system_not_supported",
  LDa = "mid_conversation_tool_changes_not_supported",
  vwd = "advisor_tool_unavailable";
function SEt(e) {
  if (!(e instanceof $t) || e.status !== 400 || !a(e)) return !1;
  return e.error?.error?.type === "policy_blocked";
}
var gLn = "claude_code_version_too_old";
function foi(e) {
  return ooe(e) === gLn;
}
var I =
  /\bClaude Code \S+ (?:does not support this model; version \S+ or newer is required|is older than the minimum version required by your organization's policy|or later is required for your organization)/;
function DJr(e) {
  if (foi(e)) return !0;
  if (!(e instanceof $t) || e.status !== 400) return !1;
  return I.test(wEt(e) ?? e.message);
}
var y = "program_use_case_not_held";
function Ylo(e) {
  return e instanceof $t && e.status === 400 && ooe(e) === y;
}
var D = "tool_search_not_allowed";
function LJr(e) {
  return e instanceof $t && e.status === 400 && ooe(e) === D;
}
var s$e = "safety_monitor_blocked",
  poi = "ccs_no_request_token";
function w1t(e) {
  return !1;
}
function Kon(e) {
  return !1;
}
function moi(e) {
  return !1;
}
var Xlo = "internal_policy_refused";
function HDa(e) {
  return ooe(e) === Xlo;
}
function Ewd(e) {
  return !1;
}
function hoi(e) {
  return !1;
}
function Twd(e) {
  return !1;
}
function Awd(e) {
  return (
    x(e, "The requested features are not available for HIPAA-") &&
    e.status === 400 &&
    ooe(e) === void 0
  );
}
function x(e, t) {
  if (!(e instanceof $t) || !a(e)) return !1;
  let o = e.error?.error;
  return (
    o?.type === "invalid_request_error" && typeof o.message === "string" && o.message.startsWith(t)
  );
}
function ooe(e) {
  if (!(e instanceof $t) || !a(e)) return;
  return e.error?.error?.details?.error_code;
}
function Cwd(e) {
  if (!(e instanceof $t) || e.status !== 400 || !a(e)) return;
  let r = e.error?.error?.details,
    o = r?.paths,
    n = r?.max_side_length_pixels;
  if (
    r?.error_code !== "image_dimensions_too_large" ||
    !Array.isArray(o) ||
    o.length === 0 ||
    !o.every((i) => typeof i === "string") ||
    typeof n !== "number"
  )
    return;
  return { error_code: "image_dimensions_too_large", paths: o, max_side_length_pixels: n };
}
var E = /^[a-z][a-z0-9_]{0,63}$/;
function yLn(e) {
  let t = ooe(e);
  return typeof t === "string" && E.test(t) ? t : void 0;
}
function Rwd(e) {
  if (!(e instanceof $t) || !a(e)) return;
  let r = e.error?.error?.type;
  return typeof r === "string" && E.test(r) ? r : void 0;
}
function M9o(e) {
  if (typeof e.status === "number") return e.status;
  if (JB(e)) return 529;
  if (O(e)) return 429;
  return;
}
var _ = new Set([
  "PERMITTED_VIOLATION",
  "EXCLUDED_VIOLATION",
  "NAME_CONSTRAINTS_WITHOUT_SANS",
  "UNSUPPORTED_CONSTRAINT_TYPE",
]);
function m(e) {
  switch (e) {
    case "NAME_CONSTRAINTS_WITHOUT_SANS":
      return "A certificate authority in the server's chain limits the names that it may certify (a name constraint), and under such an authority this client needs the server's certificate to list its names as subject alternative names, and it lists none. Whoever runs the server, proxy or gateway can fix this with a new certificate that lists them.";
    case "UNSUPPORTED_CONSTRAINT_TYPE":
      return "A certificate authority in the server's chain limits the names that it may certify (a name constraint), and the limit covers a kind of name that this client can't check, usually IP addresses. This client refuses any certificate under such an authority that lists a name of that kind, whether or not the name fits. Whoever runs the server, proxy or gateway can fix this with a new certificate whose chain, including the trusted root, has no such limit, or with one that lists only DNS names that every authority in the chain allows, which clients must then use to reach the server.";
    default:
      return "A certificate authority in the server's chain limits the names that it may certify (a name constraint), and a name in the server's certificate breaks that limit. If the certificate has no DNS subject alternative name, its common name can be checked as a DNS name, even if it's an address. Whoever runs the server, proxy or gateway can fix this with a new certificate whose names all fit the limit, or one whose chain, including the trusted root, has no such limit.";
  }
}
var roe = new Set([...Cri(["certificate"]), ..._]),
  xwd = new Set([
    "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
    "UNABLE_TO_GET_ISSUER_CERT",
    "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
    "DEPTH_ZERO_SELF_SIGNED_CERT",
    "SELF_SIGNED_CERT_IN_CHAIN",
  ]),
  P = new Set([
    ...roe,
    "ERR_TLS_HANDSHAKE_TIMEOUT",
    "ERR_SSL_WRONG_VERSION_NUMBER",
    "ERR_SSL_DECRYPTION_FAILED_OR_BAD_RECORD_MAC",
  ]),
  P7 = new Set(Cri(["refused", "unresolved", "unreachable", "proxyRefused"])),
  Aue = new Set([...Cri(["closed", "timeout"]), "StreamSuspended", "StreamTruncated"]),
  goi = new Set([
    "ZlibError",
    "BrotliDecompressionError",
    "ZstdDecompressionError",
    "InvalidHTTPResponse",
  ]);
function D9o(e) {
  return Aue.has(e) || P7.has(e) ? ur(e) : w("other");
}
function _Ln(e) {
  return P7.has(e) || Aue.has(e) || roe.has(e) ? ur(e) : void 0;
}
function Von(e, t) {
  let r = /^[a-z][a-z0-9_]{0,63}$/.test(e) ? e : "unknown";
  return ur(`API error: type=${r} status=${typeof t === "number" ? t : "none"}`);
}
var f = "Failed to resolve AWS credentials from the credential provider chain.",
  HJr = "Failed to acquire Google OAuth credentials.";
function mh(e) {
  if (!e || typeof e !== "object") return null;
  let t = e,
    r = 5,
    o = 0;
  while (t && o < r) {
    if (t instanceof Error) {
      if ("code" in t && typeof t.code === "string") {
        let n = t.code,
          i = P.has(n);
        return { code: n, message: t.message, isSSLError: i };
      }
      if (t.message.startsWith(tor))
        return { code: "ConnectionClosed", message: t.message, isSSLError: !1 };
    }
    if (t instanceof Error && "cause" in t && t.cause !== t) (t = t.cause), o++;
    else break;
  }
  return null;
}
function k(e) {
  let t = mh(e);
  return t !== null && P7.has(t.code);
}
var L = new Set([
  "ENOTFOUND",
  "EAI_AGAIN",
  "ENETUNREACH",
  "ENETDOWN",
  "EHOSTUNREACH",
  "EHOSTDOWN",
  "FailedToOpenSocket",
  "ECONNREFUSED",
  "ConnectionRefused",
]);
function NDa(e) {
  return TF(e, (t) => b(t) === "ERR_PROXY_TUNNEL");
}
function NJr(e) {
  if (!(e instanceof km)) return !1;
  let t = mh(e)?.code;
  if (t !== "ERR_PROXY_TUNNEL") return t !== void 0 && L.has(t) && !IJr(t);
  let r = NDa(e),
    o = r !== void 0 && "status" in r ? r.status : void 0;
  return o === 502 || o === 503;
}
function udt(e) {
  return mh(e)?.code === "StreamSuspended";
}
function FJr(e) {
  let t = mh(e);
  return t !== null && t.code !== "StreamSuspended" && (P7.has(t.code) || Aue.has(t.code));
}
function Zie(e) {
  let t = mh(e);
  if (!t?.isSSLError) return null;
  if (_.has(t.code)) return `SSL certificate error (${t.code}). ${m(t.code)}`;
  if (t.code === "CERT_SIGNATURE_FAILURE") return `SSL certificate error (${t.code}). ${brn()}`;
  return `SSL certificate error (${t.code}). If you are behind a corporate proxy or TLS-intercepting firewall, set NODE_EXTRA_CA_CERTS to your CA bundle path, or ask IT to allowlist *.anthropic.com. Run \`claude doctor\` for details.`;
}
function u(e, t) {
  return rl() ? t : e;
}
function Jlo(e) {
  if (/<!DOCTYPE html|<html\b/i.test(e)) {
    let t = e.match(/<title>([^<]+)<\/title>/i);
    if (t && t[1]) return Xt(t[1]);
    return "";
  }
  return e;
}
function FDa(e) {
  let t = e.message;
  if (!t) return "";
  return Jlo(t);
}
function a(e) {
  return (
    typeof e === "object" &&
    e !== null &&
    "error" in e &&
    typeof e.error === "object" &&
    e.error !== null
  );
}
function wEt(e) {
  if (!a(e)) return null;
  let r = e.error,
    o = r?.error?.message;
  if (typeof o === "string" && o.length > 0) {
    let i = Jlo(o);
    if (i.length > 0) return i;
  }
  let n = r?.message;
  if (typeof n === "string" && n.length > 0) {
    let i = Jlo(n);
    if (i.length > 0) return i;
  }
  return null;
}
var $Da = "Connection dropped";
function eae(e) {
  return gUe(U(e)).trimEnd();
}
function U(e) {
  let t = mh(e);
  if (t) {
    let { code: n, isSSLError: i } = t;
    if (n === "StreamSuspended")
      return Ed() ? "Connection lost" : "Connection lost while your computer was asleep";
    if (n === "StreamTruncated") return "Connection closed before the response finished";
    if (n === "StreamNoResponse") return "No response from API";
    if (n === "RouteTurnedAway") return "The API is temporarily unavailable";
    if (n === "BedrockUnexpectedContentType") return t.message;
    if (IJr(n)) return l(n);
    if (n === "ConnectionIdle") return "Request timed out";
    if (n === "ETIMEDOUT")
      return Ed()
        ? "Request timed out"
        : "Request timed out. Check your internet connection and proxy settings";
    if (i) {
      let c = u(
          "set NODE_EXTRA_CA_CERTS to that CA bundle, or add it to the system certificate store \xB7 see https://code.claude.com/docs/en/network-config",
          "ask your IT team to add that CA to this computer's certificate store or to the CA file that your organization configured.",
        ),
        p = `(${n}). The certificate comes from an authority Claude Code doesn't trust, usually a TLS-inspecting corporate proxy or a gateway signed by a private CA: ${c}`;
      switch (n) {
        case "UNABLE_TO_VERIFY_LEAF_SIGNATURE":
        case "UNABLE_TO_GET_ISSUER_CERT_LOCALLY":
        case "UNABLE_TO_GET_ISSUER_CERT":
          if (n === "UNABLE_TO_GET_ISSUER_CERT_LOCALLY" && QHa())
            return `Unable to connect to API: SSL certificate verification failed (${n}). A server's chain runs through a cross-certificate in this computer's certificate store, one of a pair by which two CA keys certify each other. The root that issued it is missing from the store or expired. Do one of these, not both. ${u("Either add that root to the system certificate store, if it is valid and you trust it as a root, and add the cross-certificate to the NODE_EXTRA_CA_CERTS file. Or have the proxy or gateway send the cross-certificate right after its own issuing CA, and keep both out of NODE_EXTRA_CA_CERTS and that CA out of the system store.", "Ask your IT team to add that root to this computer's certificate store, if it is valid and they trust it as a root, and add the cross-certificate to the CA file your organization configured. Or ask them to have the proxy or gateway send the cross-certificate right after its own issuing CA, and keep both out of that file and that CA out of the store.")} ${u("If this server's CA is unrelated to that pair, either the server leaves out an intermediate certificate and must be set to send its full chain, or a private CA signed it, so set NODE_EXTRA_CA_CERTS to that CA bundle or add it to the system certificate store \xB7 see https://code.claude.com/docs/en/network-config", "If this server's CA is unrelated to that pair, either the server leaves out an intermediate certificate and must be set to send its full chain, or a private CA signed it, so ask them to add that CA to this computer's certificate store or to that file.")}`;
          if (n === "UNABLE_TO_GET_ISSUER_CERT")
            return `Unable to connect to API: SSL certificate verification failed (${n}). The certificates this computer trusts include a CA certificate whose own issuer is missing, often a leftover from a renewal: ${u("remove it from the system certificate store or the NODE_EXTRA_CA_CERTS file, or add its issuer there.", "ask your IT team to remove it from this computer's certificate store or the CA file that your organization configured, or to add its issuer there.")}`;
          return `Unable to connect to API: SSL certificate verification failed (${n}). The certificates the server sent don't lead to a trusted authority. If the server leaves out an intermediate certificate, which browsers fetch by themselves, whoever runs it must have it send its full chain. If it is a TLS-inspecting corporate proxy or a gateway signed by a private CA, ${c}`;
        case "CERT_HAS_EXPIRED":
          return "Unable to connect to API: SSL certificate has expired";
        case "CERT_REVOKED":
          return "Unable to connect to API: SSL certificate has been revoked";
        case "DEPTH_ZERO_SELF_SIGNED_CERT":
        case "SELF_SIGNED_CERT_IN_CHAIN":
          return `Unable to connect to API: Self-signed certificate detected ${p}`;
        case "ERR_TLS_CERT_ALTNAME_INVALID":
        case "HOSTNAME_MISMATCH":
          return "Unable to connect to API: SSL certificate hostname mismatch";
        case "CERT_NOT_YET_VALID":
          return "Unable to connect to API: SSL certificate is not yet valid";
        case "PERMITTED_VIOLATION":
        case "EXCLUDED_VIOLATION":
        case "NAME_CONSTRAINTS_WITHOUT_SANS":
        case "UNSUPPORTED_CONSTRAINT_TYPE":
          return `Unable to connect to API: SSL certificate verification failed (${n}). ${m(n)}`;
        case "CERT_SIGNATURE_FAILURE":
          return `Unable to connect to API: SSL certificate verification failed (${n}). ${brn()}`;
        default:
          return `Unable to connect to API: SSL error (${n})`;
      }
    }
  }
  if (e.message === f || e.message === HJr) {
    let n = TF(e.cause, (i) => i.message.trim().length > 0 && i.message !== f && i.message !== HJr);
    if (n) {
      let i = Jlo(n.message.trim());
      if (i.length > 0) return i;
    }
  }
  if (e.message === "Connection error.") {
    let n = t?.code;
    if (Ed()) return n === void 0 ? "Unable to connect to API" : `Unable to connect to API (${n})`;
    if (n === void 0) return "Unable to connect to API. Check your internet connection";
    switch (n) {
      case "ECONNRESET":
      case "EPIPE":
      case "ECONNABORTED":
      case "ConnectionClosed":
      case "ERR_SOCKET_CLOSED":
      case "UND_ERR_SOCKET":
      case "Malformed_HTTP_Response":
        return `${$Da} (${n})`;
      case "ECONNREFUSED":
      case "ConnectionRefused":
        return `Connection refused \u2014 a firewall or proxy may be blocking it (${n})`;
      case "ENOTFOUND":
      case "EAI_AGAIN":
        return `Can't reach the API server \u2014 check your internet or DNS (${n})`;
      case "FailedToOpenSocket":
        return `Can't reach the API server \u2014 check your internet or DNS (${n})${s.CLAUDE_CODE_CLIENT_CERT ? ". If those are fine: CLAUDE_CODE_CLIENT_KEY must match CLAUDE_CODE_CLIENT_CERT, and needs the right passphrase if it's encrypted" : ""}`;
      case "ENETUNREACH":
      case "ENETDOWN":
      case "EHOSTUNREACH":
      case "EHOSTDOWN":
        return `No internet route \u2014 check your connection or VPN (${n})`;
      case "ERR_PROXY_TUNNEL":
        return `Couldn't connect through your proxy (${n}) \u2014 the proxy refused the tunnel: check its credentials and that it allows this host`;
      case "RedirectRefused":
        return `Unable to connect to API: sign in to network or proxy. The request was redirected (${n}). If that does not help, ask the network's administrator to let api.anthropic.com through`;
      default:
        return `Unable to connect to API (${n})`;
    }
  }
  if (!e.message) return wEt(e) ?? `API error (status ${e.status ?? "unknown"})`;
  if (e.message.includes('{"')) {
    let n = wEt(e);
    if (n) return e.status ? `${e.status} ${n}` : n;
  }
  let r = FDa(e),
    o = /^(\d+ )?\s*</.test(e.message);
  if (r.length === 0 && o) {
    if (!e.status) return "API error (status unknown)";
    let n = T[e.status];
    return n ? `${e.status} ${n}` : String(e.status);
  }
  if (r !== e.message && r.length > 0) {
    let n = e.status ? String(e.status) : void 0;
    return n && !r.match(/\d+/g)?.includes(n) ? `${n} ${r}` : r;
  }
  return e.message;
}
function L9o(e) {
  let t = (c) => e.headers?.get?.(c) ?? void 0,
    r = gUe(t("anthropic-ratelimit-unified-representative-claim") ?? ""),
    o = t("anthropic-ratelimit-unified-reset"),
    n = t("anthropic-ratelimit-unified-overage-status"),
    i = mLn(e);
  return {
    message: e.message,
    status: e.status,
    requestId: e.requestID ?? void 0,
    formatted: eae(e),
    connection: mh(e),
    isNetworkDown: k(e),
    rateLimits:
      r || n
        ? { ...(r && { rateLimitType: r }), ...(o && { resetsAt: Math.round(Number(o)) }) }
        : null,
    noResponse: i ? { waitedMs: soi(i.deadline), retryWaitMs: i.deadline.retryWindowMs } : null,
  };
}
class H9o extends Error {
  constructor() {
    super("Stream ended without receiving any events");
    this.name = "StreamNoEventsError";
  }
}
class i$e extends Error {
  blockState;
  constructor(e) {
    super("Content block not found");
    if (((this.name = "StreamMalformedEventError"), (this.blockState = e), e === "closed"))
      this.message = "Content block already closed";
    if (e === "unreadable") this.message = "Stream event unreadable";
  }
}
class qon extends Error {
  code = "StreamTruncated";
  constructor(e) {
    super("Stream ended before the response was complete", e === void 0 ? void 0 : { cause: e });
    this.name = "StreamTruncatedError";
  }
}
function Pwd({
  connDetails: e,
  isStaleConnection: t,
  isContextHintSse: r,
  streamIdleAborted: o,
  noEvents: n,
  malformedStream: i,
}) {
  if (e?.code === "StreamSuspended") return "stream_suspended";
  if (e?.code === "StreamTruncated") return "stream_truncated";
  if (t) return "stale_connection";
  if (r) return "context_hint_sse";
  if (o) return "watchdog";
  if (n) return "no_events";
  if (i) return "malformed_stream";
  return "other";
}
function b1t(e) {
  let r = e.error?.error?.message,
    o = typeof r === "string" ? r : e.message.replace(/^\d{3} /, ""),
    n = o.indexOf(`
`);
  return n === -1 ? o : o.slice(0, n);
}
function yoi(e) {
  let t =
    /^(?:body\.)?messages\.(\d+)\.((?:(?:content|tool_changes)\.\d+\.)*)tool\.definition\.(\w+)/.exec(
      b1t(e),
    );
  if (t?.[3] === void 0) return;
  let r = /^content\.(\d+)\.$/.exec(t[2] ?? "")?.[1];
  return {
    field: t[3],
    place: r === void 0 ? void 0 : { message: Number(t[1]), block: Number(r) },
  };
}
export {
  IJr,
  _wd,
  soi,
  S1t,
  mLn,
  Fu,
  _Et,
  YK,
  Swd,
  mW,
  DDa,
  Z4,
  qlo,
  o$e,
  wwd,
  ioi,
  aoi,
  $7e,
  bwd,
  JB,
  loi,
  MJr,
  doi,
  I9o,
  coi,
  r$e,
  U7e,
  uoi,
  hLn,
  kwd,
  LDa,
  vwd,
  SEt,
  gLn,
  foi,
  DJr,
  Ylo,
  LJr,
  s$e,
  poi,
  w1t,
  Kon,
  moi,
  Xlo,
  HDa,
  Ewd,
  hoi,
  Twd,
  Awd,
  ooe,
  Cwd,
  yLn,
  Rwd,
  M9o,
  roe,
  xwd,
  P7,
  Aue,
  goi,
  D9o,
  _Ln,
  Von,
  HJr,
  mh,
  NDa,
  NJr,
  udt,
  FJr,
  Zie,
  Jlo,
  FDa,
  wEt,
  $Da,
  eae,
  L9o,
  H9o,
  i$e,
  qon,
  Pwd,
  b1t,
  yoi,
};
