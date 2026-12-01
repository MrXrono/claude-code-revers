// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, ce, x, j, u } from "/$bunfs/root/chunk-43ad939j.js";
import { F, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { ss, d, dn, G6, _n, AF } from "/$bunfs/root/chunk-xjthbgqx.js";
import { FE } from "/$bunfs/root/chunk-m8fd4txa.js";
import { kb, t, te, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { O_ } from "/$bunfs/root/chunk-hyt2v425.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var Ckd = "urn:ietf:params:oauth:grant-type:jwt-bearer",
  Rkd = "refresh_token",
  ari = "/v1/oauth/token",
  i0n = "oauth-2025-04-20",
  xkd = "oidc-federation-2026-04-01",
  Pkd = 120,
  a0n = 30,
  Okd = 5,
  T = 1048576;
function lri(e) {
  if (!e) return;
  let n;
  try {
    n = new URL(e);
  } catch (i) {
    throw new Oy(`Invalid token endpoint base URL "${e}": ${i}`);
  }
  if (n.protocol === "https:") return;
  let r = n.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (n.protocol === "http:" && (r === "localhost" || r === "127.0.0.1" || r === "::1")) return;
  throw new Oy(`Refusing to send credential over non-https token endpoint "${e}"`);
}
async function dri(e, n) {
  let r = await Z(e),
    i;
  try {
    i = JSON.parse(r);
  } catch {
    throw new Oy(
      `Token endpoint returned non-JSON response (status ${e.status})`,
      e.status,
      wKe(r),
      n,
    );
  }
  if (!i.access_token)
    throw new Oy(
      `Token endpoint response missing access_token: ${JSON.stringify(wKe(i))}`,
      e.status,
      wKe(i),
      n,
    );
  if (i.token_type && i.token_type.toLowerCase() !== "bearer")
    throw new Oy(
      `Token endpoint response: unsupported token_type "${i.token_type}" (want Bearer)`,
      e.status,
      wKe(i),
      n,
    );
  return i;
}
var A = 2000,
  X = new Set(["error", "error_description", "error_uri"]);
function wKe(e) {
  if (e == null) return e;
  if (typeof e === "string") {
    let n;
    try {
      n = JSON.parse(e);
    } catch {
      if (e.length <= A) return e;
      return e.slice(0, A) + `... <${e.length - A} more chars>`;
    }
    return JSON.stringify(wKe(n));
  }
  if (typeof e === "object" && !Array.isArray(e)) {
    let n = {};
    for (let [r, i] of Object.entries(e)) if (X.has(r)) n[r] = i;
    return n;
  }
  return null;
}
async function Edo(e, n = (r) => console.warn(`anthropic-sdk: ${r}`)) {
  if (typeof process > "u") return;
  let { fs: r } = await import("/$bunfs/root/chunk-gxg3hfrr.js"),
    i = e,
    l;
  try {
    (i = await r.promises.realpath(e)), (l = await r.promises.stat(i));
  } catch {
    return;
  }
  let a = l.mode & 511;
  if (a & 18)
    throw new Oy(
      `Credentials file at ${i} is group/world-writable (mode 0o${a.toString(8)}); this allows other local users to plant tokens. Run \`chmod 600 ${i}\`.`,
    );
  if (a & 36)
    throw new Oy(
      `Credentials file at ${i} is group/world-readable (mode 0o${a.toString(8)}); run \`chmod 600 ${i}\` before retrying.`,
    );
  if (typeof process.getuid === "function" && l.uid !== process.getuid())
    n(
      `credentials file at ${i} is owned by uid ${l.uid} (current process uid ${process.getuid()}); verify this is intentional.`,
    );
}
async function N1t(e, n) {
  let { fs: r, path: i } = await import("/$bunfs/root/chunk-gxg3hfrr.js"),
    l = i.dirname(e);
  await r.promises.mkdir(l, { recursive: !0, mode: 448 });
  let a = `${e}.${process.pid}.${Math.random().toString(36).slice(2)}.tmp`;
  try {
    let c = await r.promises.open(a, "w", 384);
    try {
      await c.writeFile(JSON.stringify(n, null, 2)), await c.sync();
    } finally {
      await c.close();
    }
    await r.promises.rename(a, e);
  } catch (c) {
    throw (await r.promises.unlink(a).catch(() => {}), c);
  }
  try {
    let c = await r.promises.open(l, "r");
    try {
      await c.sync();
    } finally {
      await c.close();
    }
  } catch {}
}
async function Z(e) {
  if (!e.body) return "";
  let n = e.body.getReader(),
    r = [],
    i = 0;
  for (;;) {
    let { done: a, value: c } = await n.read();
    if (a) break;
    if (i + c.length > T) {
      let h = T - i;
      if (h > 0) r.push(c.subarray(0, h));
      await n.cancel();
      break;
    }
    r.push(c), (i += c.length);
  }
  let l;
  if (r.length === 1) l = r[0];
  else {
    l = new Uint8Array(r.reduce((c, h) => c + h.length, 0));
    let a = 0;
    for (let c of r) l.set(c, a), (a += c.length);
  }
  return new TextDecoder("utf-8").decode(l);
}
class Oy extends ss {
  constructor(e, n = null, r = null, i = null) {
    super(e);
    (this.statusCode = n), (this.body = r), (this.requestId = i);
  }
}
import {
  lstatSync as le,
  readdirSync as fe,
  readFileSync as de,
  realpathSync as pe,
  statSync as ge,
} from "fs";
import {
  basename as D,
  dirname as he,
  isAbsolute as B,
  join as g,
  parse as _e,
  relative as me,
  resolve as R,
  sep as M,
} from "path";
var Tdo = /https?:\/\/[^\s"'<>\\\u2026\x00-\x1f]+/g;
function k(e) {
  return /^https?:\/\/[^\s"'<>\\\u2026\x00-\x1f]+$/.test(e);
}
var Q = { ")": "(", "]": "[", "}": "{" };
function y$e(e) {
  while (e.length > 0) {
    let n = e.at(-1);
    if (".,;:!?".includes(n)) {
      e = e.slice(0, -1);
      continue;
    }
    let r = Q[n];
    if (!r) break;
    let i = 0,
      l = 0;
    for (let a of e)
      if (a === r) i++;
      else if (a === n) l++;
    if (l > i) e = e.slice(0, -1);
    else break;
  }
  return e;
}
function F0a(e) {
  for (let n of e.matchAll(Tdo)) return y$e(n[0]);
  return;
}
var ne = "tengu_lively_beaver";
function Ado() {
  try {
    return FE()?.cached(ne, !1) === !0;
  } catch {
    return !1;
  }
}
var DEt = "account_on_hold",
  l0n = "https://claude.ai/restricted",
  $0a = "TS-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
  oe = new RegExp(`[?&]ref=(${$0a})(?:&|$)`);
function cri(e) {
  return oe.exec(e)?.[1];
}
function N(e, n) {
  let r = cri(n);
  return r ? `${e} (Reference: ${r})` : e;
}
var P = "Your account is on hold and can't use Claude Code. View details or appeal: ";
function Cdo(e) {
  return N(`${P}${e}`, e);
}
function f7o(e) {
  return N(
    `Your account is on hold and can't sign in to Claude Code. View details or appeal: ${e}`,
    e,
  );
}
var U0a = Cdo(l0n),
  p7o = `The account signed in to Claude Design is on hold. View details or appeal: ${l0n}`;
function WQr(e) {
  if (!Ado() || !e.startsWith(P)) return !1;
  let [n = ""] = e.slice(P.length).split(" ");
  return k(n) && Cdt(n) === n && !cri(n) && e === Cdo(n);
}
var b = 2048,
  ie = /^https:\/\/[a-z0-9.-]+\/[A-Za-z0-9/._~%-]*(?:\?[A-Za-z0-9._~%=&-]*)?(?<![.?])$/;
function se(e) {
  try {
    return e === new URL(mn().CLAUDE_AI_ORIGIN).origin;
  } catch {
    return !1;
  }
}
function Cdt(e) {
  if (typeof e !== "string" || e.length > b) return l0n;
  let n;
  try {
    n = new URL(e);
  } catch {
    return l0n;
  }
  if (n.protocol !== "https:" || n.username || n.password || n.port || n.hash) return l0n;
  let r = n.hostname;
  return (r === "claude.ai" ||
    r.endsWith(".claude.ai") ||
    r === "anthropic.com" ||
    r.endsWith(".anthropic.com") ||
    se(n.origin)) &&
    n.href.length <= b &&
    ie.test(n.href)
    ? n.href
    : l0n;
}
var ae = f(() =>
  u({
    error: j(["invalid_grant", "access_denied"]),
    error_description: x(DEt),
    error_uri: ce().optional(),
  }),
);
function m7o(e) {
  if (!Ado()) return null;
  let n = e;
  if (typeof n === "string") {
    if (!n.includes(DEt)) return null;
    try {
      n = te(n);
    } catch {
      return null;
    }
  }
  let r = ae().safeParse(n);
  return r.success ? { url: Cdt(r.data.error_uri) } : null;
}
class eXe extends Error {
  url;
  constructor(e) {
    super("OAuth account is on hold");
    this.url = e;
    this.name = "OAuthAccountOnHoldError";
  }
}
class JOe extends Error {
  error;
  errorDescription;
  errorUri;
  displayMessage;
  constructor(e, n, r) {
    super("OAuth authorization was denied or failed");
    this.error = e;
    this.errorDescription = n;
    this.errorUri = r;
    (this.name = "OAuthCallbackError"), (this.displayMessage = n ? `${e}: ${n}` : e);
  }
}
function Rdo(e) {
  return e instanceof JOe && e.errorDescription === DEt;
}
function GQr(e) {
  return Rdo(e) ? f7o(Cdt(e.errorUri)) : void 0;
}
function drn(e, n) {
  if (!Rdo(e)) return;
  let r = Cdt(e.errorUri);
  return N(`${n} is on hold and can't sign in. View details or appeal: ${r}`, r);
}
function doe(e) {
  return !!e && /^[A-Za-z0-9_.-]+$/.test(e) && e !== "." && e !== "..";
}
var ue = "tengu_sorted_waterfall";
class H {
  reader = null;
  reading = !1;
}
var I = new H();
function Ikd(e) {
  return I.reader;
}
function crn() {
  let e = !1;
  if (I.reading) return e;
  I.reading = !0;
  try {
    let n = I.reader?.(ue, e);
    return typeof n === "boolean" ? n : e;
  } catch {
    return e;
  } finally {
    I.reading = !1;
  }
}
function F1t(e) {
  if (!(e instanceof Oy) || (e.statusCode !== 400 && e.statusCode !== 401 && e.statusCode !== 403))
    return null;
  return m7o(e.body);
}
function d0n(e) {
  return (
    e instanceof Oy &&
    e.statusCode === null &&
    e.message.includes("has expired and no refresh is available")
  );
}
function B0a(e) {
  Object.assign(e, { refreshTokenCleared: !0 });
}
function j0a(e) {
  return e instanceof Oy && "refreshTokenCleared" in e && e.refreshTokenCleared === !0;
}
var coe = { created_by: "claude-code" },
  Oe = ["ANTHROPIC_FEDERATION_RULE_ID", "ANTHROPIC_ORGANIZATION_ID"];
class J {
  precedenceSource = { filled: !1 };
  unusableNamedProfile = void 0;
  leftOutOfRepositorySettings = [];
  apiKeyHelperLeftOutOf = [];
  isJudgingWithoutRepositorysApiKeyHelper = !1;
  heldRefusal = void 0;
  authType = { filled: !1 };
  profileBaseUrl = { filled: !1 };
  accountInfo = { filled: !1 };
  federationIdentity = { filled: !1 };
  profileStoreDenyPaths = { filled: !1 };
  settingsBearerRejected = !1;
  signInHoldOn = !1;
  environmentHoldOn = !1;
  sessionPin = void 0;
  releasedSessionPin = void 0;
  sentOffProfile = !1;
  signedInHere = !1;
  primedFiles = void 0;
}
var p = new W(() => new J());
function urn() {
  return p.of(F().host).sessionPin;
}
function W0a(e) {
  let n = p.of(F().host);
  n.sessionPin?.stopWatching(), (n.sessionPin = e);
}
function h7o(e) {
  let n = p.of(F().host);
  if (((n.releasedSessionPin = e ? n.sessionPin : void 0), e))
    n.sessionPin?.stopWatching(),
      (n.sessionPin = void 0),
      (n.sentOffProfile = !1),
      (n.signedInHere = !0);
}
function G0a() {
  p.of(F().host).sentOffProfile = !0;
}
function z0a() {
  return p.of(F().host).sentOffProfile;
}
function K0a() {
  return p.of(F().host).signedInHere;
}
function V0a() {
  let e = p.of(F().host);
  if (e.releasedSessionPin?.held)
    e.sessionPin?.stopWatching(), (e.sessionPin = e.releasedSessionPin);
  e.releasedSessionPin = void 0;
}
function tXe() {
  return urn()?.held === !0;
}
function q0a(e) {
  let n = p.of(F().host);
  return ((n.signInHoldOn ||= e), n.signInHoldOn);
}
function Y0a(e) {
  p.of(F().host).leftOutOfRepositorySettings = e;
}
function X0a(e, n) {
  let r = p.of(F().host);
  if (r.isJudgingWithoutRepositorysApiKeyHelper) return e.length > 0;
  r.isJudgingWithoutRepositorysApiKeyHelper = !0;
  try {
    let i = e.length > 0 && n() !== void 0;
    return ((r.apiKeyHelperLeftOutOf = i ? e : []), i);
  } finally {
    r.isJudgingWithoutRepositorysApiKeyHelper = !1;
  }
}
function J0a(e) {
  p.of(F().host).heldRefusal = e;
}
function LEt() {
  return p.of(F().host).heldRefusal;
}
function xdo() {
  let e = p.of(F().host);
  return [
    ...e.leftOutOfRepositorySettings,
    ...e.apiKeyHelperLeftOutOf.map((n) => ({ name: "apiKeyHelper", file: n })),
  ];
}
function Q0a(e) {
  let n = p.of(F().host);
  return ((n.environmentHoldOn ||= e), n.environmentHoldOn);
}
function _E() {
  let e = p.of(F().host);
  if (e.precedenceSource.filled) return e.precedenceSource.value;
  let n = Y();
  return (
    (e.precedenceSource = { filled: !0, value: n }),
    (e.unusableNamedProfile = n === null ? G() : void 0),
    n
  );
}
function G() {
  let e = pZ();
  return e && crn() ? e : void 0;
}
function Pdo() {
  let e = p.of(F().host);
  if (e.precedenceSource.filled) return e.unusableNamedProfile;
  let n = G();
  try {
    return n && Y() === null ? n : void 0;
  } catch {
    return n;
  }
}
function g7o(e) {
  if (!doe(e)) return "invalid_name";
  let n = eC();
  if (n === null) return "no_config_dir";
  let r;
  try {
    r = _(g(n, "configs", `${e}.json`));
    let i = r === null ? null : S(n, e);
    if (i === "oidc_federation" || i === "user_oauth") return "usable_since";
  } catch {
    return "not_found";
  }
  if (r === null) return "not_found";
  try {
    return te(r)?.authentication?.type === "user_oauth" ? "signed_out" : "unusable_config";
  } catch {
    return "unusable_config";
  }
}
function Y() {
  let e = eC(),
    n = pZ();
  if (n) {
    if (e === null) return null;
    let r = S(e, n);
    return r === "oidc_federation" || r === "user_oauth" ? "profile-explicit" : null;
  }
  if (V()) return "env-quad";
  if (e !== null) {
    let r = S(e, Rdt(e));
    if (r === "oidc_federation" || r === "user_oauth") return "profile-implicit";
  }
  return null;
}
function Z0a() {
  let e = p.of(F().host);
  (e.precedenceSource = { filled: !1 }),
    (e.authType = { filled: !1 }),
    (e.profileBaseUrl = { filled: !1 }),
    (e.federationIdentity = { filled: !1 }),
    (e.profileStoreDenyPaths = { filled: !1 }),
    (e.settingsBearerRejected = !1),
    Odo();
}
function Odo() {
  p.of(F().host).accountInfo = { filled: !1 };
}
function frn() {
  return _E() !== null;
}
function M7() {
  let e = p.of(F().host);
  if (e.authType.filled) return e.authType.value;
  let n = ye();
  return ((e.authType = { filled: !0, value: n }), n);
}
function ye() {
  let e = _E();
  if (e === null) return null;
  if (e === "env-quad") return "oidc_federation";
  let n = eC();
  if (n === null) return null;
  let r = e === "profile-explicit" ? (process.env.ANTHROPIC_PROFILE?.trim() ?? "default") : Rdt(n),
    i = S(n, r);
  return i === "oidc_federation" || i === "user_oauth" ? i : null;
}
function ID() {
  return _E() === "profile-implicit" && M7() === "user_oauth";
}
function KL() {
  let e = p.of(F().host);
  if (e.accountInfo.filled) return e.accountInfo.value;
  let n = Ie();
  return ((e.accountInfo = { filled: !0, value: n }), n);
}
function Ie() {
  let e = _E();
  if (e === null || e === "env-quad") return;
  let n = eC();
  if (n === null) return;
  let r = e === "profile-explicit" ? (process.env.ANTHROPIC_PROFILE?.trim() ?? "default") : Rdt(n);
  return $1t(n, r);
}
function $1t(e, n) {
  let r = _(w(e, n));
  if (r === null) return;
  try {
    let i = JSON.parse(r);
    return {
      organizationUuid: i.organization_uuid,
      organizationName: i.organization_name,
      accountEmail: i.account_email,
      workspaceId: i.workspace_id,
      workspaceName: i.workspace_name,
      createdBy: i.created_by,
    };
  } catch {
    return;
  }
}
var Re = f(() =>
  u({
    organization_uuid: o()
      .optional()
      .catch(void 0),
    access_token: o()
      .optional()
      .catch(void 0),
  }),
);
function eHa(e, n) {
  let r = _(w(e, n));
  try {
    return r === null ? void 0 : Re().parse(JSON.parse(r));
  } catch {
    return;
  }
}
function y7o(e, n) {
  try {
    let r = _(w(e, n)),
      { access_token: i } = JSON.parse(r ?? "{}");
    return typeof i === "string" ? i : void 0;
  } catch {
    return;
  }
}
function Ido() {
  let e = _E();
  if (e === "env-quad") {
    let n = s.ANTHROPIC_WORKSPACE_ID;
    return `env-quad \xB7 org ${v(process.env.ANTHROPIC_ORGANIZATION_ID ?? "")} \xB7 rule ${v(process.env.ANTHROPIC_FEDERATION_RULE_ID ?? "")}${n ? ` \xB7 ws ${n.startsWith("wrkspc_") ? v(n) : n}` : ""}`;
  }
  if (e === "profile-explicit" || e === "profile-implicit") {
    let n = eC(),
      r =
        n === null
          ? "default"
          : e === "profile-explicit"
            ? (process.env.ANTHROPIC_PROFILE?.trim() ?? "default")
            : Rdt(n);
    return `credentials-file \xB7 ${M7() ?? "unknown"} \xB7 profile ${r}`;
  }
  return "inactive";
}
function v(e) {
  return e.length <= 6 ? e : `\u2026${e.slice(-6)}`;
}
function iae() {
  let e = p.of(F().host);
  if (e.profileBaseUrl.filled) return e.profileBaseUrl.value;
  let n = Se();
  return ((e.profileBaseUrl = { filled: !0, value: n }), n);
}
function Se() {
  let e = _E();
  if (e === null || e === "env-quad") return;
  let n = eC();
  if (n === null) return;
  try {
    let r =
        e === "profile-explicit" ? (process.env.ANTHROPIC_PROFILE?.trim() ?? "default") : Rdt(n),
      i = _(g(n, "configs", `${r}.json`));
    if (i === null) return;
    let l = JSON.parse(i);
    return typeof l.base_url === "string" && l.base_url.trim() ? l.base_url.trim() : void 0;
  } catch {
    return;
  }
}
var we = f(() =>
  u({
    organization_id: o().optional(),
    workspace_id: o().optional(),
    authentication: u({ type: o().optional(), federation_rule_id: o().optional() })
      .loose()
      .optional(),
  }).loose(),
);
function HEt() {
  let e = p.of(F().host);
  if (e.federationIdentity.filled) return e.federationIdentity.value;
  let n = Ee();
  return ((e.federationIdentity = { filled: !0, value: n }), n);
}
function Ee() {
  let e = _E();
  if (e === null) return;
  if (e === "env-quad")
    return L({
      organizationId: s.ANTHROPIC_ORGANIZATION_ID,
      federationRuleId: s.ANTHROPIC_FEDERATION_RULE_ID,
      workspaceId: s.ANTHROPIC_WORKSPACE_ID,
    });
  let n = eC();
  if (n === null) return;
  try {
    let r = _(g(n, "configs", `${xdt(n)}.json`));
    if (r === null) return;
    let i = we().safeParse(te(r));
    if (!i.success || i.data.authentication?.type !== "oidc_federation") return;
    return L({
      organizationId: i.data.organization_id,
      federationRuleId: i.data.authentication.federation_rule_id,
      workspaceId: i.data.workspace_id,
    });
  } catch {
    return;
  }
}
function L({ organizationId: e, federationRuleId: n, workspaceId: r }) {
  let i = e?.trim(),
    l = n?.trim();
  if (!i || !l) return;
  let a = r?.trim() || void 0;
  return { organizationId: i, federationRuleId: l, ...(a !== void 0 && { workspaceId: a }) };
}
function tHa() {
  return p.of(F().host).settingsBearerRejected;
}
function nHa(e) {
  p.of(F().host).settingsBearerRejected = e;
}
var uri = ["configs", "credentials"],
  fri = ["active_config"];
function Mdo() {
  let e = p.of(F().host);
  if (e.profileStoreDenyPaths.filled) return e.profileStoreDenyPaths.value;
  let { value: n, complete: r } = Ae();
  if (r) e.profileStoreDenyPaths = { filled: !0, value: n };
  return n;
}
function Ae() {
  let e = eC();
  if (e === null) return { value: null, complete: !0 };
  let n = { dirs: [e], files: [] };
  try {
    let r = R(e);
    n = U(r)
      ? { dirs: uri.map((a) => g(r, a)), files: fri.map((a) => g(r, a)) }
      : { dirs: [r], files: [] };
    let l = Fe(e, xdt(e)).filter(
      (a) =>
        !n.dirs.some((c) => a === c || a.startsWith(c + M)) &&
        !n.files.includes(a) &&
        !U(a) &&
        !ve(a),
    );
    return { value: { dirs: n.dirs, files: [...n.files, ...l] }, complete: !0 };
  } catch (r) {
    return (
      t(
        `WIF profile store: could not resolve the active profile's credentials path (${d(r)}); denying the store root only`,
        { level: "warn" },
      ),
      { value: n, complete: !1 }
    );
  }
}
function Pe(e, n) {
  let r = w(e, n);
  if (!r) return g(e, "credentials", `${n}.json`);
  return typeof r === "string" ? r : null;
}
var xe = 65536;
function oHa(e, n) {
  let r = g(e, "configs", `${n}.json`),
    i = { credentialsPath: g(e, "credentials", `${n}.json`), identityTokenPath: null };
  try {
    let m = ge(r);
    if (!m.isFile()) return i;
    if (m.size > xe)
      throw Error(
        "A login profile\u2019s config is too large to read here, so what it names cannot be known",
      );
  } catch (m) {
    if (_n(m)) return i;
    throw m;
  }
  let l = _(r);
  if (l === null) return i;
  let a;
  try {
    a = te(l);
  } catch {
    throw Error(
      "A login profile\u2019s config is not valid JSON, so what it names cannot be known",
    );
  }
  let c = a?.authentication?.credentials_path,
    h = a?.authentication?.identity_token?.path;
  if ((c && typeof c !== "string") || (h && typeof h !== "string"))
    throw Error(
      "A login profile\u2019s config names a file by something other than a string, so what it names cannot be known",
    );
  return {
    credentialsPath: typeof c === "string" && c ? c : i.credentialsPath,
    identityTokenPath: typeof h === "string" && h ? h : null,
  };
}
function Fe(e, n) {
  let r = Pe(e, n);
  if (r === null || !r.trim()) return [];
  return C(B(r) ? [R(r)] : [R(e, r), R(r)]);
}
function rHa(e) {
  let n = g(e, "configs");
  try {
    return fe(n, { withFileTypes: !0 })
      .filter((r) => r.name.toLowerCase().endsWith(".json") && Ne(r))
      .map((r) => r.name.slice(0, -5));
  } catch (r) {
    if (dn(r)) return [];
    throw r;
  }
}
function Ne(e) {
  return !(
    e.isDirectory() ||
    e.isFIFO() ||
    e.isSocket() ||
    e.isBlockDevice() ||
    e.isCharacterDevice()
  );
}
function Rdt(e) {
  return _(g(e, "active_config"))?.trim() || "default";
}
function xdt(e) {
  return s.ANTHROPIC_PROFILE ?? Rdt(e);
}
function S(e, n) {
  let r = _(g(e, "configs", `${n}.json`));
  if (r === null) return null;
  let i;
  try {
    i = JSON.parse(r);
  } catch {
    return null;
  }
  let l = i?.authentication?.type ?? null;
  if (l === "user_oauth") {
    if (!_(w(e, n, i))?.trim()) return null;
  }
  return l;
}
function q6d(e, n) {
  let r = S(e, n);
  return r === "oidc_federation" || r === "user_oauth";
}
function w(e, n, r) {
  if (r === void 0) {
    let i = _(g(e, "configs", `${n}.json`));
    if (i !== null)
      try {
        r = JSON.parse(i);
      } catch {}
  }
  return r?.authentication?.credentials_path ?? g(e, "credentials", `${n}.json`);
}
function eC() {
  return q()?.dir ?? null;
}
function q() {
  if (K()) return null;
  let e = process.env,
    n = e.ANTHROPIC_CONFIG_DIR?.trim();
  if (n) return { dir: n, space: "userNamed" };
  let r = e.XDG_CONFIG_HOME?.trim();
  if (r) return { dir: g(r, "anthropic"), space: "home" };
  let i = e.HOME?.trim();
  return i ? { dir: g(i, ".config", "anthropic"), space: "home" } : null;
}
function pZ() {
  return process.env.ANTHROPIC_PROFILE?.trim();
}
function V() {
  return Oe.every((e) => process.env[e]?.trim());
}
function U(e) {
  let n = z(e);
  if (n === _e(n).root) return !0;
  let r = me(n, z(re().cwd())),
    i = r.split(M)[0];
  return r === "" || (i !== ".." && !B(r));
}
function z(e) {
  let n = R(e),
    r = "";
  for (;;)
    try {
      n = g(pe.native(n), r);
      break;
    } catch {
      let i = he(n);
      if (i === n) {
        n = g(n, r);
        break;
      }
      (r = r ? g(D(n), r) : D(n)), (n = i);
    }
  return n.toLowerCase();
}
function ve(e) {
  try {
    return le(e).isDirectory();
  } catch {
    return !1;
  }
}
function _(e) {
  let n = p.of(F().host).primedFiles;
  if (n !== void 0 && n.has(e)) return n.get(e) ?? null;
  try {
    return de(e, "utf-8");
  } catch (r) {
    if (_n(r) || G6(r)) return null;
    throw r;
  }
}
async function sHa(e) {
  let n = p.of(F().host),
    r = q();
  if (n.precedenceSource.filled || r === null) return;
  let { dir: i, space: l } = r,
    a = new Map(),
    c = async (O) => {
      let y;
      try {
        y = await e.hostFiles.readText(kb[l](O));
      } catch (E) {
        return (
          t(`WIF profile read-ahead: the storage backend threw reading ${O}: ${d(E)}`, {
            level: "warn",
          }),
          null
        );
      }
      if (y.ok) {
        let E = y.value.found ? y.value.value : null;
        return (a.set(O, E), E);
      }
      if (AF(O_(y.error))) a.set(O, null);
      return null;
    },
    h = pZ();
  if (!h && V()) return;
  let m = h || (await c(g(i, "active_config")))?.trim() || "default";
  await c(g(i, "configs", `${m}.json`)), (n.primedFiles = a);
  try {
    _E(), M7();
  } catch (O) {
    t(`WIF profile read-ahead: left to the first reader: ${d(O)}`);
  } finally {
    n.primedFiles = void 0;
  }
}
export {
  Ckd,
  Rkd,
  ari,
  i0n,
  xkd,
  Pkd,
  a0n,
  Okd,
  lri,
  dri,
  wKe,
  Edo,
  N1t,
  Oy,
  Tdo,
  y$e,
  F0a,
  Ado,
  DEt,
  l0n,
  $0a,
  cri,
  Cdo,
  f7o,
  U0a,
  p7o,
  WQr,
  Cdt,
  m7o,
  eXe,
  JOe,
  Rdo,
  GQr,
  drn,
  doe,
  Ikd,
  crn,
  F1t,
  d0n,
  B0a,
  j0a,
  coe,
  urn,
  W0a,
  h7o,
  G0a,
  z0a,
  K0a,
  V0a,
  tXe,
  q0a,
  Y0a,
  X0a,
  J0a,
  LEt,
  xdo,
  Q0a,
  _E,
  Pdo,
  g7o,
  Z0a,
  Odo,
  frn,
  M7,
  ID,
  KL,
  $1t,
  eHa,
  y7o,
  Ido,
  iae,
  HEt,
  tHa,
  nHa,
  uri,
  fri,
  Mdo,
  oHa,
  rHa,
  Rdt,
  xdt,
  q6d,
  eC,
  pZ,
  sHa,
};
