// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, d, b, tor } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { o, x, j, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Un, vc } from "/$bunfs/root/chunk-b6qnje9k.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { _i, ZOe, Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { yZ } from "/$bunfs/root/chunk-pjr6yk99.js";
import { xd, PEt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { CCd } from "/$bunfs/root/chunk-km97xqf9.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Y7e } from "/$bunfs/root/chunk-a75vhypm.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { createHash as Z } from "crypto";
function L8o(e) {
  return e === "http body overflow" || e === "malformed JSON-RPC message (response truncated)";
}
var P = -32042;
var Son = new Set([
  "ECONNREFUSED",
  "ConnectionRefused",
  "ENOTFOUND",
  "EAI_AGAIN",
  "FailedToOpenSocket",
  "ERR_PROXY_TUNNEL",
]);
class QA extends Error {
  authErrorKind;
  firstPartyBearer;
  requestedScope;
  mayPass;
  serverName;
  constructor(e, r, i = "token_expired", n, l, p = !1) {
    super(r);
    this.authErrorKind = i;
    this.firstPartyBearer = n;
    this.requestedScope = l;
    this.mayPass = p;
    (this.name = "McpAuthError"), (this.serverName = e);
  }
}
class Xlt extends A {
  code;
  facts;
  constructor(e, r, i) {
    super(e, "MCP tool file input rejected");
    this.code = r;
    this.facts = i;
  }
}
class uY extends A {
  expiryKind;
  constructor(e, r = "session_expired_404") {
    super(
      r === "connection_closed_http"
        ? `MCP server "${e}" connection closed before the tool call was answered. The tool may have run: check whether it did before running it again.`
        : r === "connection_closed_call_not_run"
          ? `MCP server "${e}" connection closed before the tool call ran`
          : `MCP server "${e}" session expired`,
      "MCP session expired",
    );
    this.expiryKind = r;
    this.name = "McpSessionExpiredError";
  }
  get mayHaveRun() {
    switch (this.expiryKind) {
      case "session_expired_404":
      case "connection_closed_call_refused":
      case "connection_closed_call_not_run":
        return !1;
      case "connection_closed_http":
        return !0;
    }
  }
}
class e1t extends A {
  code;
  constructor(e, r = "unreadable") {
    if (r === "unreadable")
      super(
        `Couldn't read the stored credentials for MCP server "${e}", so the request didn't run. ${E() === "macos" ? "If your Mac's keychain is locked, unlock it, then try again." : "Try again."}`,
        "MCP credential store could not be read",
      );
    else
      super(
        `A request to MCP server "${e}" was sent without your stored credentials, so the server rejected it. The credentials are available now. Try again.`,
        "MCP credentials were read only after a request went out without them",
      );
    (this.code = "CREDENTIAL_STORE_UNAVAILABLE"),
      (this.name = "McpCredentialStoreUnavailableError");
  }
}
class gm extends A {
  mcpMeta;
  constructor(e, r, i, n, l) {
    super(e, r, n);
    this.mcpMeta = i;
    (this.name = "McpToolCallError"), Object.defineProperty(this, "mcpResult", { value: l });
  }
}
function sEt(e) {
  return e instanceof gm ? e.mcpMeta : void 0;
}
class WXr extends A {
  constructor(e, r) {
    let i = it(r, "message"),
      n = typeof i === "string" ? i : String(r);
    super(
      `MCP server "${e}" returned a malformed result that failed schema validation: ${n}`,
      "MCP server returned a malformed result",
    );
    (this.name = "McpResponseSchemaError"), (this.cause = r);
  }
}
class t1t extends A {
  mcpErrorSource;
  why;
  constructor(e, r, i) {
    if (i.kind === "too_large")
      super(
        `The response from MCP server "${e}" for tool "${r}" was larger than ${Math.round(i.capBytes / 1024 / 1024)}MB, so it was not read. The tool may have run: check whether it did before running it again, and when you run it again, ask for less data.`,
        "MCP tool response over the size cap",
      );
    else
      super(
        `The connection to MCP server "${e}" was closed because a message from the server was too large or could not be parsed, so the result of tool "${r}" was not read. The tool may have run: check whether it did before running it again. If its result may have been too large, ask for less data when you run it again.`,
        "MCP connection closed after an unreadable server message",
      );
    (this.name = "McpToolResultNotReadError"),
      (this.why = i),
      (this.mcpErrorSource =
        i.kind === "too_large" ? "downstream_error" : "downstream_unreachable");
  }
}
function sSd(e) {
  return e === "malformed message after an auth challenge";
}
class H8o extends A {
  mcpErrorSource = "downstream_error";
  constructor(e, r) {
    super(
      `The structured content in the response from MCP server "${e}" for tool "${r}" was not read here. This happens most often when it is too large, is nested too deep or holds a number that is too large. The tool may have run: check whether it did before calling it again, and ask for less data.`,
      "MCP tool response with structured content that is not read",
    );
    this.name = "McpStructuredContentNotReadError";
  }
}
class N8o extends A {
  constructor(e, r) {
    super(
      `The result of MCP tool "${r}" on server "${e}" arrived without its text. A result that is too large arrives this way. The tool may have run: check whether it did before running it again, and when you run it again, ask for less data.`,
      "MCP tool result arrived without its text blocks",
    );
  }
}
var FOe = -32003,
  GDn = "This connector call requires your approval to proceed.",
  X = ["downstream_error", "downstream_unreachable", "user_auth", "user_config", "other"],
  z = new Set(X),
  F8o = new Set([
    "ECONNREFUSED",
    "ETIMEDOUT",
    "ECONNRESET",
    "ECONNABORTED",
    "ENOTFOUND",
    "ENETUNREACH",
    "EHOSTUNREACH",
    "EAI_AGAIN",
    "ConnectionRefused",
    "ConnectionClosed",
    "FailedToOpenSocket",
    "Malformed_HTTP_Response",
    "ERR_SOCKET_CLOSED",
    "ERR_PROXY_TUNNEL",
  ]),
  V = new Set(["ERR_INVALID_URL", "MODULE_NOT_FOUND", "ENOENT", "ENOEXEC", "EACCES", "EPERM"]),
  Y = new Set([
    "ESOCKETTIMEDOUT",
    "EPIPE",
    "CONNECT_TIMEOUT",
    "CONNECT_SUSPENDED",
    "REQUEST_TIMEOUT",
    "CONNECTION_CLOSED",
    "NOT_CONNECTED",
    "SEND_FAILED",
  ]);
function q(e) {
  return (
    ("errorCode" in e && typeof e.errorCode === "string" ? e.errorCode : b(e)) !== void 0 &&
    /^HTTP 40[13]\b/.test(e.message)
  );
}
var J = f(() => j(CCd)),
  Q = f(() =>
    u({
      error: u({
        type: x("not_forwarded"),
        message: o(),
        reason: J()
          .optional()
          .catch(void 0),
      }),
    }),
  );
function N(e) {
  let i = e instanceof Error ? e.message : "",
    n = i.indexOf("Error POSTing to endpoint: ");
  if (n === -1) return;
  let l = Q().safeParse(tt(i.slice(n + 27), !1));
  return l.success ? l.data.error : void 0;
}
function iSd(e) {
  return N(e)?.message;
}
function aSd(e) {
  return N(e)?.reason;
}
function lW(e) {
  return v(e, !1);
}
function v(e, r) {
  let i = e !== null && typeof e === "object" && "mcpErrorSource" in e ? e.mcpErrorSource : void 0;
  if (typeof i === "string" && z.has(i)) return i;
  if (e instanceof DOMException)
    return e.name === "TimeoutError" ? "downstream_unreachable" : "other";
  if (!(e instanceof Error)) return "other";
  if (e instanceof QA || e instanceof e1t) return "user_auth";
  if (e instanceof uY)
    return e.expiryKind === "session_expired_404" ? "downstream_error" : "downstream_unreachable";
  if (e instanceof gm || e instanceof WXr) return "downstream_error";
  if (q(e)) return "user_auth";
  let n =
    "code" in e && typeof e.code === "number"
      ? e.code
      : "status" in e && typeof e.status === "number"
        ? e.status
        : void 0;
  if (n !== void 0) {
    if (n === FOe || n === P) return "other";
    if (n === -32001 || n === -32000) return "downstream_unreachable";
    if (n < -32000) return "downstream_error";
    if (n === 401 || n === 403)
      return e.name === "McpError" || e.name === "ProtocolError" || n === 403
        ? "downstream_error"
        : "user_auth";
    if (n >= 400 && n <= 599) return "downstream_error";
    return e.name === "McpError" || e.name === "ProtocolError" ? "downstream_error" : "other";
  }
  let l = b(e);
  if (l !== void 0) {
    if (l === "CLAUDEAI_BEARER_REJECTED") return "user_auth";
    if (V.has(l) || l.includes("CERT") || l.startsWith("UNABLE_TO_")) return "user_config";
    if (F8o.has(l) || Y.has(l)) return "downstream_unreachable";
  }
  if (e.message.startsWith(tor)) return "downstream_unreachable";
  if (!r) {
    let p = e.cause;
    for (let m = 0; m < 4 && p !== void 0; m++) {
      let h = v(p, !0);
      if (h !== "other") return h;
      p = p instanceof Error ? p.cause : void 0;
    }
  }
  return "other";
}
function nMa(e) {
  return Object.keys(e).some((r) => r.toLowerCase() === "authorization");
}
function Jne(e) {
  return nMa(e.headers ?? {});
}
var lSd = 2592000000;
function zDn(e, r) {
  if (e === void 0) return !1;
  let i = r - e;
  return i > -60000 && i <= 2592000000;
}
function KDn(e) {
  return !!e && !e.accessToken && !e.refreshToken && e.discoveryState?.oauthMetadataFound === !0;
}
function zie() {
  return s.CLAUDE_CODE_ENABLE_XAA;
}
function iEt() {
  return xt().xaaIdp;
}
async function fY(e) {
  if (e === void 0) return (await Vo().readAsync())?.mcpOAuth;
  let r = await hz(e);
  return r === _i ? void 0 : r?.mcpOAuth;
}
var k = 1000,
  D = 30000,
  I = new W(() => ({
    inFlight: null,
    verdict: void 0,
    settledAt: 0,
    seenPopulated: !1,
    generation: 0,
    keychainOnly: { inFlight: null, verdict: void 0, settledAt: 0, cacheGeneration: 0 },
  }));
function U(e) {
  return e !== _i && (!e || Object.keys(e).length === 0);
}
async function hz(e) {
  let r = Vo();
  if (e !== void 0) {
    let h = I.of(F().host).keychainOnly,
      B =
        h.verdict === "answered" &&
        h.cacheGeneration === yZ().generation &&
        Date.now() - h.settledAt < D,
      S = await hz(),
      R = r.readAsyncStrict;
    if (S === _i || !R || B) return S;
    let { serverName: g, serverConfig: M } = e,
      T = Hu(g, M),
      C = S?.mcpOAuth?.[T];
    if (
      C?.accessToken ||
      C?.refreshToken ||
      (!e.challenged && !bon(g, M, S?.mcpOAuth)) ||
      !ye() ||
      ZOe() !== "keychain"
    )
      return S;
    if (h.verdict === "failed" && Date.now() - h.settledAt < k) return _i;
    let G = yZ().generation;
    h.inFlight ??= R.call(r, void 0, { inaccessibleAs: "failure" })
      .then(
        (w) => (
          (h.verdict = w === _i ? "failed" : "answered"),
          (h.settledAt = Date.now()),
          (h.cacheGeneration = G),
          w
        ),
      )
      .finally(() => {
        h.inFlight = null;
      });
    let _ = await h.inFlight;
    if (_ === _i || !e.challenged) return _ ?? S;
    let O = _?.mcpOAuth?.[T];
    if (!O?.accessToken && !O?.refreshToken) return _ ?? S;
    throw (
      Ge(
        g,
        "Stored credentials turned up only after the server challenged a request sent without them; failing that request so the next one sends them",
      ),
      new e1t(g, "read-too-late")
    );
  }
  let i = await r.readAsync(),
    n = I.of(F().host),
    l = r.readAsyncStrict;
  if (!U(i)) return (L(n), i);
  if (!l) return i;
  let p = Date.now() - n.settledAt;
  if (n.verdict === "failed" && p < k) return n.seenPopulated ? _i : i;
  if (n.verdict === "empty" && p < D) return i;
  n.inFlight ??= ee(n, () => l.call(r));
  let m = await n.inFlight;
  return m === _i && !n.seenPopulated ? i : m;
}
function L(e) {
  if (((e.seenPopulated = !0), e.generation++, e.verdict === "empty")) e.verdict = void 0;
}
async function ee(e, r) {
  try {
    let i = e.generation,
      n = await r();
    if (n !== _i && !U(n)) (e.verdict = void 0), L(e);
    else if (i !== e.generation) return n;
    else e.verdict = n === _i ? "failed" : "empty";
    return ((e.settledAt = Date.now()), n);
  } finally {
    e.inFlight = null;
  }
}
function Hu(e, r) {
  let i = y({ type: r.type, url: r.url, headers: r.headers || {} }),
    n = Z("sha256").update(i).digest("hex").substring(0, 16);
  return `${e}|${n}`;
}
var H = "/v1/design/",
  te = [H, "/v1/claude/test/", PEt];
function Gve(e) {
  try {
    let r = new URL(e);
    if (r.protocol !== "https:" || !vc(r.href)) return !1;
    if (te.some((i) => (i.endsWith("/") ? r.pathname.startsWith(i) : r.pathname === i))) return !0;
    return !1;
  } catch {
    return !1;
  }
}
function _ue(e) {
  try {
    let r = new URL(e);
    return Gve(r) && r.pathname.startsWith(H);
  } catch {
    return !1;
  }
}
function $Oe(e) {
  if (zie() && e.type !== "ws" && e.oauth?.xaa) return !0;
  if (e.headersHelper || (e.headers && Object.keys(e.headers).length > 0)) return !0;
  if (Gve(e.url) && Un()) return !0;
  return !1;
}
var re = 8,
  ne = new Set(["/_next/mcp", "/__mcp/sse"]);
function dSd(e) {
  let r = URL.parse(e.url);
  return (
    r === null ||
    !!r.username ||
    !!r.password ||
    !!r.search ||
    (r.pathname.replaceAll("/", "").length >= re && !ne.has(r.pathname)) ||
    !!e.oauth ||
    $Oe(e)
  );
}
function won(e, r) {
  return Jne(e) || xd(e) || (Gve(e.url) && Un() && r);
}
async function Jlt(e, r) {
  let i = await hz();
  if (i === _i) return !0;
  return !!i?.mcpOAuth?.[Hu(e, r)]?.refreshToken;
}
async function VDn(e, r) {
  let i = Hu(e, r),
    n = await Y7e(
      Vo(),
      (l) => {
        let p = l.mcpOAuth?.[i];
        return !!p?.accessToken || !!p?.refreshToken;
      },
      void 0,
      { keepForFailedRead: !0 },
    );
  if (n.some((l) => l.value === !0)) return !0;
  return n.some((l) => l.value === _i) && _i;
}
function K(e) {
  return !e.oauth?.clientId && !e.oauth?.authServerMetadataUrl && !e.oauth?.xaa && !$Oe(e);
}
function oMa(e, r, i, n = 0) {
  if (!K(r)) return !1;
  let l = i?.[Hu(e, r)],
    p = l?.discoveryState?.registrationNotOfferedAt;
  return KDn(l) && !l.clientId && p !== void 0 && p >= n && zDn(p, Date.now());
}
async function rMa(e, r, i = 0) {
  if ((r.type !== "http" && r.type !== "sse") || !K(r)) return {};
  let n = await fY().catch((l) => {
    t(
      `Could not read the credentials store to check whether ${e} offers client registration, so its status row will not say: ${d(l)}`,
      { level: "error" },
    ),
      a("mcp_status_registration_mark", "store_read_failed");
    return;
  });
  if (!oMa(e, r, n, i)) return {};
  return (c("mcp_status_registration_mark"), { clientRegistrationUnavailable: !0 });
}
function bon(e, r, i) {
  if ($Oe(r)) return !1;
  let n = i?.[Hu(e, r)],
    l = n?.discoveryState?.registrationNotOfferedAt;
  if (r.redialToRelearnRegistration === !0 && l !== void 0 && !zDn(l, Date.now())) return !1;
  return KDn(n);
}
function GXr(e, r, i) {
  if ($Oe(r)) return !1;
  let n = i?.[Hu(e, r)];
  return !!n?.accessToken && !n.refreshToken && n.expiresAt !== void 0 && n.expiresAt < Date.now();
}
export {
  L8o,
  Son,
  QA,
  Xlt,
  uY,
  e1t,
  gm,
  sEt,
  WXr,
  t1t,
  sSd,
  H8o,
  N8o,
  FOe,
  GDn,
  F8o,
  iSd,
  aSd,
  lW,
  nMa,
  Jne,
  lSd,
  zDn,
  KDn,
  zie,
  iEt,
  fY,
  hz,
  Hu,
  Gve,
  _ue,
  $Oe,
  dSd,
  won,
  Jlt,
  VDn,
  oMa,
  rMa,
  bon,
  GXr,
};
