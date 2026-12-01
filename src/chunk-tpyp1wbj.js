// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Rtr, F, HTe, gnr, jln } from "/$bunfs/root/chunk-j1694q4f.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { g0, mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { dP, xV, CTe, Jer } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Yin } from "/$bunfs/root/chunk-km97xqf9.js";
import { N } from "/$bunfs/root/chunk-vqxrx826.js";
import { hX, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { KEt, oM, wY } from "/$bunfs/root/chunk-3qwvswtn.js";
import { ve, _l, vc } from "/$bunfs/root/chunk-b6qnje9k.js";
import { ge, sIe, rjt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { t1 } from "/$bunfs/root/chunk-crexascc.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { Efe } from "/$bunfs/root/chunk-by6grcr8.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var UDa = ["signed_out", "identity_changed", "transient", "refresh_failed"];
function Mwd(e) {
  return UDa.some((n) => n === e);
}
var _ = 0,
  g,
  p = 0;
function Dwd(e) {
  if ((_++, (g = { reason: e, generation: _ }), e === "transient")) BDa();
}
function BDa() {
  p++;
}
function jDa() {
  return p;
}
function Lwd() {
  _++, (g = void 0);
}
function UJr() {
  return g;
}
function Qlo() {
  return _;
}
class E {
  token = null;
  everHeld = new Set();
  identity = null;
  hasIdentitySaidNothing = !1;
  identityReasksMade = 0;
  identityOf = null;
  endedAtRead = null;
  hasEndToSettle = !1;
  renewalHoldOffUntilMs = 0;
  judgeReplacement = null;
  readFlag = null;
  replacing = Promise.resolve();
  startupAskIds = new Set();
  wasLauncherStarted = !1;
  wasOpenToSignIn = !1;
}
var i = new W(() => new E()),
  H = hX(
    Object.fromEntries(
      [
        ...dP,
        ...xV,
        ...CTe,
        ...Jer,
        "ANTHROPIC_UNIX_SOCKET",
        "CLAUDE_CODE_CUSTOM_OAUTH_URL",
        "ANTHROPIC_BASE_URL",
        "ANTHROPIC_CUSTOM_HEADERS",
        "CLAUDE_CODE_HOST_CREDS_FILE",
        "CLAUDE_SESSION_INGRESS_TOKEN_FILE",
        ...Efe,
      ].map((e) => [e, N.rawStr()]),
    ),
    null,
  ),
  A = 60000,
  w = [5000, 30000, 120000],
  I = 600000;
function zL() {
  let e = i.of(F().host);
  return (
    (e.wasLauncherStarted ||= Boolean(
      s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST && s.CLAUDE_CODE_HOST_AUTH_ENV_VAR,
    )),
    (e.wasOpenToSignIn ||=
      e.wasLauncherStarted && s.CLAUDE_CODE_ENTRYPOINT !== "claude-desktop-3p"),
    e.wasLauncherStarted
  );
}
function WDa() {
  return (zL(), i.of(F().host).wasOpenToSignIn);
}
function GDa() {
  let e = i.of(F().host);
  (e.wasLauncherStarted = !1), (e.wasOpenToSignIn = !1), zL();
}
function k1t() {
  if (!zL()) return "not_launcher_started";
  if (s.CLAUDE_CODE_DISABLE_LAUNCHER_SIGN_IN) return "switched_off";
  if (ve() !== "firstParty") return "not_first_party";
  if (t1()) return "gateway_mandate";
  if (sIe().forceLoginMethod === "console") return "login_method_pin";
  if (!_l()) return "custom_base_url";
  let e = L((n) => {
    let o = H[n];
    return typeof o === "string" ? o : void 0;
  });
  if (e !== null) return e;
  try {
    if (!O(mn().BASE_API_URL)) return "api_base_not_anthropic";
  } catch {
    return "api_base_not_anthropic";
  }
  if (g0() === "-local-oauth") return "endpoint_override";
  if (
    KEt() ||
    oM() ||
    wY() ||
    [...CTe, "CLAUDE_BG_AUTH_SNAPSHOT_PATH"].some((n) => gnr(n)) ||
    (Zn() && ge("flagSettings")?.apiKeyHelper) ||
    s.CLAUDE_CODE_LAUNCHER_RUNS_API_KEY_HELPER
  )
    return "launcher_credential";
  try {
    let { envs: n, apiKeyHelper: o, unread: r } = rjt();
    if (o || n.some((u) => L((a) => u[a]) !== null)) return "machine_policy_credential";
    if (n.some((u) => Le(u.CLAUDE_CODE_DISABLE_LAUNCHER_SIGN_IN))) return "switched_off";
    if (r) return "machine_policy_unread";
  } catch (n) {
    return (
      t(
        `[launcher-host-login] the read of the machine's managed settings threw (${n instanceof Error ? n.name : "unknown"})`,
        { level: "error" },
      ),
      "machine_policy_unread"
    );
  }
  if (Yin()) return "served_policy_unread";
  try {
    let { readFlag: n } = i.of(F().host);
    return n?.("tengu_kestrel_lantern", !0) === !1 ? "switched_off" : null;
  } catch {
    return null;
  }
}
function q$() {
  if (!zL()) return null;
  let e = i.of(F().host);
  return e.token !== null && f(e) === null ? e.token : null;
}
function wLn() {
  let e = i.of(F().host);
  if (e.token !== null) f(e);
  let n = e.hasEndToSettle;
  if (((e.hasEndToSettle = !1), n && e.endedAtRead !== null))
    m("auth_launcher_host_login", "refused_while_held");
  return n;
}
function _oi() {
  return (q$(), i.of(F().host).endedAtRead);
}
function zDa() {
  let e = i.of(F().host);
  return e.token === null && e.everHeld.size > 0;
}
function KDa(e) {
  i.of(F().host).readFlag = e;
}
function VDa(e) {
  i.of(F().host).judgeReplacement = e;
}
function qDa(e) {
  if (!e || k1t() !== null) return !1;
  let n = i.of(F().host);
  return ((n.token = e), n.everHeld.add(Qe(e)), !0);
}
function bEt(e) {
  let n = i.of(F().host).everHeld;
  return n.size > 0 && n.has(Qe(e));
}
function $9o(e) {
  return bEt(e) && q$() === null;
}
function Cue(e) {
  return e !== null && bEt(e.accessToken) ? null : e;
}
function bLn(e) {
  let n = i.of(F().host);
  if (((n.identityOf = e), n.identity !== null && !n.hasIdentitySaidNothing)) return n.identity;
  let o = q$();
  if (o === null) return n.identity ?? Promise.resolve(null);
  let r = e(o).catch(() => null);
  return (
    (n.identity = r),
    (n.hasIdentitySaidNothing = !1),
    r.then((u) => {
      if (u !== null || n.identity !== r) return;
      n.hasIdentitySaidNothing = !0;
      let a = w[n.identityReasksMade] ?? I;
      (n.identityReasksMade += 1), setTimeout(D, a, n, r, e).unref();
    }),
    r
  );
}
function D(e, n, o) {
  try {
    if (e.identity === n && i.of(F().host) === e) bLn(o);
  } catch {
    t("[launcher-host-login] asking again whose sign-in this is threw", { level: "warn" });
  }
}
function YDa() {
  return i.of(F().host).identity;
}
function XDa() {
  let { identityOf: e } = i.of(F().host);
  return e === null ? Promise.resolve(null) : bLn(e);
}
function JDa(e) {
  i.of(F().host).startupAskIds.add(e);
}
function QDa(e) {
  return zL() && typeof e === "string" && i.of(F().host).startupAskIds.has(e);
}
function fdt() {
  let e = i.of(F().host),
    n = e.token !== null;
  return ((e.token = null), (e.hasEndToSettle ||= n), n);
}
function f(e) {
  let n = k1t();
  if (n !== null && e.token !== null)
    (e.token = null),
      (e.endedAtRead = n),
      (e.hasEndToSettle = !0),
      t(
        `[launcher-host-login] the desktop app's sign-in is over for this process (refused_while_held: ${n})`,
        { level: "warn" },
      );
  return n;
}
function ZDa(e, n = "refused", o, r) {
  let u = i.of(F().host);
  return S(u, () => T(u, e, n, o, r));
}
function eLa(e) {
  let n = i.of(F().host),
    o;
  try {
    o = f(n);
  } catch (r) {
    return (R(r), null);
  }
  if (!e || n.token === null || o !== null)
    return (
      t(
        `[launcher-host-login] refused a pushed claude.ai token (${o ?? (e ? "none_held" : "empty")})`,
        { level: "warn" },
      ),
      null
    );
  return S(n, () => y(n, e));
}
function S(e, n) {
  let o = e.replacing.then(n).catch((r) => (R(r), !1));
  return ((e.replacing = o), o);
}
function R(e) {
  t(
    `[launcher-host-login] replacing the token held threw (${e instanceof Error ? e.name : "unknown"})`,
    { level: "error" },
  );
}
async function T(e, n, o, r, u) {
  if (e.token === null || f(e) !== null) return !1;
  if (e.token !== n) return !0;
  let a = HTe();
  if (!a || Date.now() < e.renewalHoldOffUntilMs) return !1;
  let k = Qlo(),
    l;
  try {
    l = await a(o, r);
  } catch (d) {
    return (
      t(
        `[launcher-host-login] oauth_token_refresh failed (${d instanceof Error ? d.name : "unknown"})`,
        { level: "warn" },
      ),
      (e.renewalHoldOffUntilMs = Date.now() + A),
      m("auth_launcher_host_login", "request_failed"),
      !1
    );
  }
  if (e.token === null) return !1;
  if (k1t() !== null) return (h(e, "refused_after_answer"), !1);
  if (!l || l === n) u?.(l ? "same_token" : "none");
  if (!l) {
    let d = UJr();
    if (d !== void 0 && d.generation > k && d.reason === "identity_changed")
      return (h(e, "identity_changed"), !1);
    return (m("auth_launcher_host_login", "no_token"), !1);
  }
  if (l === n) {
    if (o === "refused" && !Rtr(r)) m("auth_launcher_host_login", "same_token");
    return !1;
  }
  return y(e, l, !0);
}
async function y(e, n, o = !1) {
  if (e.token === null || f(e) !== null) return !1;
  if (n === e.token) return !0;
  let r = "refused";
  try {
    if (e.judgeReplacement !== null) r = await e.judgeReplacement(n);
  } catch (u) {
    t(
      `[launcher-host-login] the replacement could not be judged (${u instanceof Error ? u.name : "unknown"})`,
      { level: "error" },
    );
  }
  if (e.token === null) return !1;
  if (r === "held_unknown" && o) return (h(e, "identity_never_learned"), !1);
  if (r === "unverified" || r === "held_unknown")
    return (
      (e.renewalHoldOffUntilMs = Date.now() + A),
      m("auth_launcher_host_login", "replacement_unverified"),
      !1
    );
  if (r === "allowed" && k1t() === null)
    return ((e.token = n), e.everHeld.add(Qe(n)), jln(!0), c("auth_launcher_host_login"), !0);
  return (h(e, r === "allowed" ? "refused_after_answer" : "replacement_refused"), !1);
}
function h(e, n) {
  (e.token = null),
    (e.hasEndToSettle = !0),
    t(`[launcher-host-login] the desktop app's sign-in is over for this process (${n})`, {
      level: "warn",
    }),
    m("auth_launcher_host_login", n);
}
function L(e) {
  if (dP.some((o) => o.startsWith("CLAUDE_CODE_USE_") && Le(e(o)))) return "not_first_party";
  if (e("ANTHROPIC_UNIX_SOCKET")?.trim()) return "unix_socket";
  if (e("CLAUDE_CODE_CUSTOM_OAUTH_URL")?.trim()) return "custom_oauth_deployment";
  let n = e("ANTHROPIC_BASE_URL")?.trim();
  if (n && !O(n)) return "insecure_base_url";
  if (Jer.some((o) => e(o)?.trim())) return "endpoint_override";
  if (
    e("ANTHROPIC_CUSTOM_HEADERS")?.trim() ||
    e("CLAUDE_CODE_HOST_CREDS_FILE")?.trim() ||
    e("CLAUDE_SESSION_INGRESS_TOKEN_FILE")?.trim() ||
    xV.some((o) => e(o)?.trim()) ||
    CTe.some((o) => e(o)?.trim())
  )
    return "launcher_credential";
  if (
    Efe.some((o) => {
      let r = e(o);
      return r !== void 0 && r !== "1";
    })
  )
    return "tls_verification_disabled";
  return null;
}
function tLa() {
  return Efe.some((e) => {
    let n = H[e];
    return n !== void 0 && n !== "1";
  });
}
function O(e) {
  return vc(e) && new URL(e).protocol === "https:";
}
export {
  UDa,
  Mwd,
  Dwd,
  BDa,
  jDa,
  Lwd,
  UJr,
  Qlo,
  zL,
  WDa,
  GDa,
  k1t,
  q$,
  wLn,
  _oi,
  zDa,
  KDa,
  VDa,
  qDa,
  bEt,
  $9o,
  Cue,
  bLn,
  YDa,
  XDa,
  JDa,
  QDa,
  fdt,
  ZDa,
  eLa,
  tLa,
};
