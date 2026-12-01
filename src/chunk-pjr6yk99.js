// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { createHash as U } from "crypto";
import { homedir as R, userInfo as z } from "os";
import { join as M } from "path";
import {
  createCipheriv as L,
  createDecipheriv as D,
  createHash as x,
  randomBytes as H,
} from "crypto";
var I = "aes-256-gcm";
var S = 12,
  y = 16,
  k = ["a", "b"];
var C = new Map(
  Object.entries({
    claudeAiOauth: "login",
    designOauth: "accountGrant",
    chatHistoryOauth: "accountGrant",
    cloudSessionsOauth: "accountGrant",
    cloudSessionsSignInEnded: "stays",
    organizationUuid: "stays",
    coworkRemoteDevice: "grows",
    mcpOAuth: "grows",
    mcpOAuthClientConfig: "grows",
    pluginSecrets: "grows",
    mcpXaaIdp: "grows",
    mcpXaaIdpConfig: "grows",
    enterpriseGateway: "organizationMoves",
    gatewayTrust: "stays",
    gatewayAllowlistEntries: "stays",
    slackTag: "stays",
    mcpDiscoveryCacheKey: "stays",
  }),
);
function w(t, e) {
  if (t.startsWith("trusted")) return "stays";
  return (
    C.get(t) ??
    (e?.organizationUuid !== void 0 && e.accountUuid !== void 0
      ? "organizationStays"
      : "memberGrant")
  );
}
function A({ claudeAiOauth: t }) {
  return f([t]);
}
function O(t) {
  return f(
    Object.entries(t)
      .filter(([e, n]) => w(e, n) === "organizationStays")
      .map(([e, n]) => b([e, n.organizationUuid, n.accountUuid]))
      .sort(),
  );
}
function f(t) {
  return x("sha256").update(b(t)).digest("hex").substring(0, 16);
}
function b(t) {
  return JSON.stringify(t);
}
function sZr(t, e) {
  return `${t}-overflow-${e}`;
}
function u(t) {
  let e = t?.keychainOverflow;
  return e && k.includes(e.slot) && typeof e.key === "string" ? e : null;
}
function iZr(t) {
  try {
    return u(JSON.parse(t))?.slot ?? null;
  } catch {
    return null;
  }
}
function g(t) {
  let { keychainOverflow: e, ...n } = t;
  return n;
}
function v(t, e) {
  try {
    let n = Buffer.from(e, "base64"),
      o = D(I, Buffer.from(t.key, "base64"), n.subarray(0, S), { authTagLength: y });
    return (
      o.setAuthTag(n.subarray(-y)),
      JSON.parse(o.update(n.subarray(S, -y), void 0, "utf8") + o.final("utf8"))
    );
  } catch {
    return null;
  }
}
function _(t, e) {
  let n = g(t),
    o = u(t),
    r =
      n.claudeAiOauth === void 0 || n.organizationUuid === ""
        ? o?.login !== void 0 && o.organizationUuid === n.organizationUuid
        : o?.login === A(n),
    i = O(n),
    a = o?.member === i && (i === O({}) ? r : n.organizationUuid !== void 0),
    c = new Map(Object.entries(n));
  if (n.organizationUuid === "") c.delete("organizationUuid");
  for (let [s, p] of Object.entries(e)) {
    let m = w(s, p);
    if (m === "grows") {
      let l = new Map(Object.entries(p));
      for (let [d, h] of Object.entries(c.get(s) ?? {}))
        if (s !== "mcpOAuth" || h?.accessToken || !l.has(d))
          l.set(d, s === "pluginSecrets" && l.has(d) ? { ...l.get(d), ...h } : h);
      c.set(s, Object.fromEntries(l));
    } else if (m !== "stays" && (m === "memberGrant" ? a : r) && !c.has(s)) c.set(s, p);
  }
  return Object.fromEntries(c);
}
var vrn = "-credentials";
function _Y() {
  let t = process.env.CLAUDE_SECURESTORAGE_CONFIG_DIR;
  if (t !== void 0) return (t || M(R(), ".claude")).normalize("NFC");
  return ot();
}
function Bye() {
  return K() ? null : _Y();
}
function EKe(t = "") {
  let e = process.env.CLAUDE_SECURESTORAGE_CONFIG_DIR,
    n = e !== void 0 ? !e : !process.env.CLAUDE_CONFIG_DIR,
    o = e !== void 0 ? e.normalize("NFC") : ot(),
    r = n ? "" : `-${U("sha256").update(o).digest("hex").substring(0, 8)}`;
  return `Claude Code${mn().OAUTH_FILE_SUFFIX}${t}${r}`;
}
var P = /^[a-zA-Z0-9._-]+$/;
function lae() {
  let t;
  try {
    t = process.env.USER || z().username;
  } catch {
    t = "claude-code-user";
  }
  if (!P.test(t)) return "claude-code-user";
  return t;
}
var Qkd = 30000,
  R7o = 44,
  Zkd = new Set([37, 50]);
class Ori {
  cache = { data: null, cachedAt: 0 };
  generation = 0;
  readInFlight = null;
  lastReadFailure = null;
  blockingReadRetryAt = 0;
  keychainHoldsItem = !1;
  itemOpenedAt = 0;
  lastDelete;
  overflow = null;
  lastSealed = null;
  wasSealed = !1;
  reportedLostKey;
  slotInUse = { slot: null, asOf: 0 };
  lastKnown = null;
  legacyApiKeyPrefetch = null;
}
var T = new W(() => new Ori());
function yZ() {
  return T.of(F().host);
}
function Mdt(t = yZ().cache.data) {
  E({ data: t, cachedAt: 0, expired: !0 });
}
function evd(t) {
  let { lastDelete: e, itemOpenedAt: n } = yZ();
  return n >= t ? "none" : e;
}
function K1t() {
  E({ data: null, cachedAt: 0 });
}
function E(t) {
  let e = yZ();
  (e.cache = t),
    e.generation++,
    (e.readInFlight = null),
    (e.lastReadFailure = null),
    (e.blockingReadRetryAt = 0);
}
function tvd(t, e, n = yZ(), o = null) {
  if (n.cache.cachedAt !== 0 || n.generation !== e) return;
  let r = null;
  if (t)
    try {
      let i = JSON.parse(t);
      if (i) {
        N(n, i, 0);
        let a = PHa(n, i, { exitCode: void 0, stdout: o }, !0);
        if (a.said === "nothing") return;
        r = a.data;
      }
    } catch {
      return;
    }
  n.cache = { data: r, cachedAt: Date.now() };
}
function N(t, e, n) {
  let o = u(e);
  if (((t.wasSealed ||= o !== null), n >= t.slotInUse.asOf))
    t.slotInUse = { slot: o?.slot ?? null, key: o?.key, asOf: n };
  return o?.key === t.overflow?.pointer.key ? null : o;
}
function PHa(t, e, n, o) {
  let r = u(e);
  if (!r) {
    if (o) t.overflow = null;
    return { said: "item", data: g(e) };
  }
  let i = t.overflow?.pointer.key === r.key ? t.overflow : null,
    a = i?.sections ?? (n?.stdout ? v(r, n.stdout) : null);
  if (a === null)
    return n?.exitCode === 0 || n?.exitCode === R7o
      ? { said: "item", data: g(e), isPartial: !0 }
      : { said: "nothing" };
  if (o || r.key === t.slotInUse.key)
    t.overflow = { pointer: r, sections: a, holds: i?.holds ?? f([a]) };
  return { said: "item", data: _(e, a) };
}
function nvd(t, e, n) {
  if (t.generation === n) t.keychainHoldsItem = e;
}
function ovd(t) {
  if (!t) return "empty";
  let e = t.toLowerCase();
  if (e.includes("errsecduplicateitem") || e.includes("already exists")) return "duplicate_item";
  if (e.includes("unable to open") || e.includes("could not open")) return "keychain_unavailable";
  if (
    e.includes("errsecnodefaultkeychain") ||
    e.includes("default keychain") ||
    e.includes("no keychain")
  )
    return "no_keychain";
  if (e.includes("errsecitemnotfound") || e.includes("item could not be found"))
    return "item_not_found";
  if (
    e.includes("errsecinteractionnotallowed") ||
    e.includes("interaction is not allowed") ||
    e.includes("no user interaction")
  )
    return "interaction_not_allowed";
  if (e.includes("errsecusercanceled") || e.includes("cancel")) return "user_canceled";
  if (
    e.includes("errsecauthfailed") ||
    e.includes("authorization") ||
    e.includes("authentication") ||
    e.includes("name or passphrase")
  )
    return "auth_failed";
  if (e.includes("locked") || e.includes("unlock")) return "keychain_locked";
  return "other";
}
export {
  sZr,
  iZr,
  vrn,
  _Y,
  Bye,
  EKe,
  lae,
  Qkd,
  R7o,
  Zkd,
  Ori,
  yZ,
  Mdt,
  evd,
  K1t,
  tvd,
  PHa,
  nvd,
  ovd,
};
