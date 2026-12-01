// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { m } from "/$bunfs/root/chunk-a897rq0n.js";
import { qat, gE, KT, hao, lz } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Up } from "/$bunfs/root/chunk-km97xqf9.js";
import { k1t, q$, wLn, _oi, zDa, bLn, fdt } from "/$bunfs/root/chunk-tpyp1wbj.js";
import { uur } from "/$bunfs/root/chunk-wktga7am.js";
function ymr(e) {
  if (q$() === null) {
    if (wLn()) gE(), lz();
    return e.valid && (_oi() === "login_method_pin" || (zDa() && k1t() === "login_method_pin"))
      ? (a() ?? e)
      : e;
  }
  let o = e.valid ? a() : e;
  if (o === null) return e;
  return (fdt(), gE(), o);
}
var d =
    "Claude Code couldn't load your organization's settings, so this session didn't start. Try again; if this persists, contact your admin.",
  c =
    "Claude Code couldn't load your organization's settings because your sign-in was refused, so this session didn't start. Sign in again, or ask an admin of your organization.";
function g() {
  let e = Up();
  return (
    e?.state === "failed" &&
    (e.failure.errorKind === "http_401" || e.failure.errorKind === "http_403") &&
    uur(e.failure.serverErrorType) !== void 0
  );
}
function GRi() {
  if (_oi() !== "served_policy_unread") return null;
  return (
    wLn(),
    g()
      ? { message: c, reason: "org_config_refused" }
      : { message: d, reason: "org_config_required_unavailable" }
  );
}
function zRi(e) {
  if (
    (e.remote !== null ||
      e.teleport !== null ||
      e.poolId !== null ||
      e.environmentQuery !== null ||
      e.projectFlag !== null ||
      e.projectBrowse !== null) &&
    fdt() &&
    wLn()
  )
    t(
      "[launcher-host-login] the desktop app's sign-in is over for this process (session_elsewhere)",
      { level: "warn" },
    ),
      m("auth_launcher_host_login", "session_elsewhere"),
      gE(),
      lz();
}
async function _mr(e) {
  let o = await qat(e),
    i = o?.organization_uuid,
    n = o?.account_uuid;
  return typeof i === "string" && i !== "" && typeof n === "string" && n !== ""
    ? { organizationUuid: i, accountUuid: n }
    : null;
}
async function KRi(e, o) {
  let i = a(),
    n = null;
  if (i !== null) n = { verdict: "refused", why: i.reason };
  else {
    let [s, r] = await Promise.all([bLn(_mr), _mr(o)]),
      l = await KT(e, void 0, { accessToken: o, organizationUuid: r?.organizationUuid }),
      u = a();
    if (u !== null) n = { verdict: "refused", why: u.reason };
    else if (!l.valid)
      n = { verdict: l.reason === "org_verify_failed" ? "unverified" : "refused", why: l.reason };
    else if (r === null) n = { verdict: "unverified", why: "identity_not_learned" };
    else if (s === null) n = { verdict: "held_unknown", why: "identity_not_learned" };
    else if (s.organizationUuid !== r.organizationUuid || s.accountUuid !== r.accountUuid)
      n = { verdict: "refused", why: "not_the_startup_identity" };
  }
  if (n === null) return "allowed";
  return (
    t(`[launcher-host-login] the desktop app's replacement sign-in is not taken (${n.why})`, {
      level: "warn",
    }),
    n.verdict
  );
}
function a() {
  let e = hao();
  return e === null
    ? null
    : {
        valid: !1,
        reason: "managed_settings_invalid",
        message: `The sign-in the desktop app provided is a claude.ai sign-in, which the settings in force do not allow.

${e}`,
      };
}
export { ymr, GRi, zRi, _mr, KRi };
