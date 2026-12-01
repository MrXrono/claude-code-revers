// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { jS, xm, t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { SCt } from "/$bunfs/root/chunk-8a7artq4.js";
import { fb } from "/$bunfs/root/chunk-89b871z3.js";
import { uT, X9e, $Fe, $s, k_, In, S, Fx, vlt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { Un } from "/$bunfs/root/chunk-b6qnje9k.js";
import { uz } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { fkd } from "/$bunfs/root/chunk-we8hdwty.js";
import { hfd, OJs, IJs } from "/$bunfs/root/chunk-qq7bzm8v.js";
import { a2e } from "/$bunfs/root/chunk-4ev3dmtb.js";
import { Bkt, Htn } from "/$bunfs/root/chunk-pf5z4qa4.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { qi } from "/$bunfs/root/chunk-q2btnq5p.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { hostname as z } from "os";
var l = "tengu_sessions_elevated_auth_enforcement",
  u = "require_trusted_devices",
  b = "tengu_sessions_elevated_auth_disable_proactive_enrollment",
  K = 300000,
  Y = 86400000;
class x {
  storedTokenRead = void 0;
  lastEnrollAttemptAtMs = 0;
  automaticEnrollmentNoticePending = !1;
  automaticEnrollmentNoticeRaised = ze();
  signInEnrollmentsInFlight = 0;
}
var T = new W(() => new x()),
  Mtn =
    "This computer was enrolled as a trusted device for your account (you will also get an email). If you did not expect this, review your devices in claude.ai settings.";
function gJs() {
  let e = T.of(F().host),
    n = e.automaticEnrollmentNoticePending;
  return ((e.automaticEnrollmentNoticePending = !1), n);
}
function W6o(e) {
  return T.of(F().host).automaticEnrollmentNoticeRaised.subscribe(e);
}
function RCa() {
  if (gJs())
    process.stderr.write(`${Mtn}
`);
}
var IIn =
  "Your organization requires Trusted Devices for Remote Control, but enrollment is temporarily disabled. Please try again later, or contact your administrator.";
function U9e() {
  return S(b, !1);
}
function U() {
  return import.meta.require("/$bunfs/root/chunk-grbsdza2.js");
}
function E() {
  return import.meta.require("/$bunfs/root/chunk-8hz3pfx8.js");
}
function mve() {
  if (!S(l, !1)) return !1;
  return E().isPolicyAllowed(u);
}
function $at() {
  if (!S(l, !1)) return !1;
  return E().isPolicyEnforced(u);
}
function yJs() {
  if (!X(l, { safe: !0 })) return !1;
  let e = E();
  return e.isPolicyEnforcedOrHintedByRefusedCache(u) || e.isPolicyVerdictAbsent();
}
function G6o(e) {
  if (!yJs()) e();
}
function zqd() {
  return s.CLAUDE_CODE_REMOTE === !0 && !s.CLAUDE_TRUSTED_DEVICE_TOKEN && $at();
}
var H =
    "not reachable with this tool from a cloud session: that session requires a trusted device, and this cloud session has none to show",
  _Js = `${H}. Tell your user it was not sent; do not look for another tool to send it with`,
  Z = /^(?:cse|session)_[0-9A-Za-z_-]{1,128}$/;
function SJs(e) {
  return e === void 0 || !Z.test(e.sessionId)
    ? void 0
    : `This target may be reachable with ${e.sendTool}, the session service's own tool, if your user has allowed this cloud session to reach that computer; that session's id there is "${e.sessionId}". A tool of that name on any other server is not it.`;
}
function Kqd(e, n) {
  let r = `Nothing was sent: Remote Control session '${e}' is`,
    o = SJs(n);
  return o === void 0 ? `${r} ${_Js}.` : `${r} ${H}. ${o}`;
}
function Uat() {
  if (!X("tengu_bridge_attestation_enforce", { safe: !0 })) return OJs;
  if (!X(l, { safe: !0 }) || !E().isPolicyEnforcedOrHintedByRefusedCache(u)) return OJs;
  return Q();
}
var J = "VERIFIED_KEYLESS_DEVICE",
  M = "tengu_bridge_attestation_enforce_config";
function Q() {
  try {
    let { value: e, source: n } = In(M, {});
    switch (n) {
      case "payload":
        return k_() ? C(e, A()) : IJs(e);
      case "disk":
        return C(e, A());
      case "override":
        return C(e, P());
      default:
        return P();
    }
  } catch {
    return A();
  }
}
function P() {
  return $s() && !k_() ? IJs($Fe()[M] ?? {}) : A();
}
function A() {
  return { enforce: !0, acceptLevel: J, acceptStatuses: new Set() };
}
function C(e, n) {
  return { ...n, acceptLevel: hfd(IJs(e).acceptLevel, n.acceptLevel) };
}
function z6o() {
  let e = T.of(F().host);
  if (e.storedTokenRead !== void 0) return e.storedTokenRead;
  let n = ee();
  return ((e.storedTokenRead = n), n);
}
async function ee() {
  let e = process.env.CLAUDE_TRUSTED_DEVICE_TOKEN;
  if (e) return e;
  return (await Vo().readAsync())?.trustedDeviceToken;
}
async function Tv() {
  if (!mve() || fkd()) return;
  return z6o();
}
async function i8r() {
  if (!$at()) return !1;
  if (await z6o()) return !1;
  return !0;
}
async function te() {
  if (!(await i8r())) return null;
  let e = Bkt();
  if (e !== null) return e;
  if (U9e()) return IIn;
  return "Your organization requires Trusted Devices for Remote Control, but this device is not enrolled. Please run `/login` in Claude Code to enroll this device.";
}
async function xCa(e) {
  return (await Fx(l), await wJs(e), te());
}
function s2e(e, n) {
  t(
    `${e} untrusted_device read as ${n.kind}${"subReason" in n ? ` (sub_reason ${Xt(n.subReason, 64)})` : ""}; not re-enrolling`,
  );
}
function O4() {
  T.of(F().host).storedTokenRead = void 0;
}
async function hve(e, n) {
  if (!mve()) return;
  O4();
  let r = await Tv();
  if (!r || r === e) {
    let o = await jFd(r),
      _ = T.of(F().host);
    if (o !== "none")
      t(
        o === "recent"
          ? "[trusted-device] The refused device token is one an earlier refusal enrolled; not enrolling again"
          : "[trusted-device] The stored time of the last enrollment after a refusal is unusable; not enrolling until a sign-in clears it",
      );
    else if (Date.now() - _.lastEnrollAttemptAtMs >= K)
      (_.lastEnrollAttemptAtMs = Date.now()),
        await V6o({ trigger: "server_denied", credentials: n }),
        (r = await Tv());
  }
  if (!r || r === e) return;
  return (
    t(
      "[trusted-device] Token changed after untrusted_device 403 (cache bust or lazy enrollment); caller will retry",
    ),
    r
  );
}
async function jFd(e) {
  if (!e) return "none";
  let n = await Vo().readAsync(),
    r = n?.trustedDeviceEnrolledAfterRefusalAtMs;
  if (n?.trustedDeviceToken !== e || r === void 0) return "none";
  let o = Date.now();
  if (!Number.isSafeInteger(r) || r <= 0 || r > o) return "unusable";
  return o - r < Y ? "recent" : "none";
}
async function Mso(e, n, r) {
  let o = await hve(e, r);
  if (!o) return;
  return n(o);
}
var ne =
    "the server requires a trusted device, and trusted-device enrollment is not turned on for this session, so this computer was not enrolled. Try again in a few minutes; if it keeps failing, contact your administrator",
  K6o = "session expired for trusted-device check \u2014 run /login to re-authenticate";
function Kge(e, n = { justEnrolled: !1 }) {
  if (e?.kind === "signature_wanted") return a2e;
  let r = Htn();
  if (r !== null) return r;
  if (!mve()) return ne;
  if (U9e()) return IIn;
  let o = n.justEnrolled
      ? "this computer was just enrolled as a trusted device, but the server has not accepted it yet"
      : "this computer is not a trusted device for your account yet, and it could not be enrolled automatically right now",
    _ = X9e()
      ? "try again tomorrow"
      : uT()
        ? "run `claude auth login` in a terminal on the computer where Claude Code runs, or try again tomorrow"
        : "sign in again with /login, then retry";
  return `${o}. Try again in a few minutes. If it keeps failing, ${_}`;
}
async function wJs(e) {
  if (!$at()) return;
  if ((O4(), !(await i8r()))) return;
  if (U9e()) return;
  t("[trusted-device] Not enrolled, attempting lazy enrollment with OAuth token"),
    await V6o({ lazy: !0, credentials: e });
}
async function Vqd(e) {
  if (!mve()) return xm("trusted_devices_off");
  if ((O4(), await z6o())) return jS(void 0);
  if (U9e()) return xm("enrollment_paused");
  return (
    t("[trusted-device] Not enrolled, enrolling for a device-bound session"),
    await V6o({ trigger: "device_bind", credentials: e }),
    (await Tv()) ? jS(void 0) : xm("not_given")
  );
}
function PCa() {
  let { isClaudeAISubscriber: e } = import.meta.require("/$bunfs/root/chunk-kah3x474.js");
  if (!Un() || !e()) {
    a8r();
    return;
  }
  if (U9e()) {
    a8r();
    return;
  }
  O4(),
    Vo()
      .mutate((n) =>
        n.trustedDeviceToken || n.trustedDeviceEnrolledAfterRefusalAtMs !== void 0
          ? { ...n, trustedDeviceToken: void 0, trustedDeviceEnrolledAfterRefusalAtMs: void 0 }
          : n,
      )
      .catch(() => {});
}
async function a8r() {
  let e = Vo();
  if ((await e.readAsync().catch(() => null))?.trustedDeviceEnrolledAfterRefusalAtMs === void 0)
    return;
  await e
    .mutate((r) =>
      r.trustedDeviceEnrolledAfterRefusalAtMs === void 0
        ? r
        : { ...r, trustedDeviceEnrolledAfterRefusalAtMs: void 0 },
    )
    .catch(() => {});
}
function Dso() {
  return B(S(l, !1));
}
async function qqd() {
  if (s.CLAUDE_CODE_REMOTE === !0) return "no_cloud_container";
  if (!R()) return "no";
  return (
    (await ue(
      (async () => {
        let n = await Fx(l);
        if (!n) return vlt(l) ? "no_gate_off" : "no";
        await U().waitForPolicyLimitsToLoad();
        let r = B(n),
          o = E();
        return r === "no" &&
          R() &&
          !o.isPolicyEnforced(u) &&
          (!o.isPolicyLimitsEligible() ||
            (o.isSessionVerdictFromServerFetch() && !o.isSessionVerdictDisowned()))
          ? "no_not_required"
          : r;
      })(),
      re,
    ).catch(() => {
      return;
    })) ?? Dso()
  );
}
var re = 5000;
function B(e) {
  if (!e || !R() || !E().isPolicyEnforced(u)) return "no";
  return U9e() ? "paused" : "enrolls";
}
function R() {
  let { isClaudeAISubscriber: e } = import.meta.require("/$bunfs/root/chunk-kah3x474.js");
  return !(
    s.CLAUDE_CODE_REMOTE === !0 ||
    s.DISABLE_LOGIN_COMMAND ||
    !Un() ||
    !e() ||
    process.env.CLAUDE_TRUSTED_DEVICE_TOKEN ||
    gt()
  );
}
async function V6o({ trigger: e = "proactive", lazy: n = !1, credentials: r }) {
  let {
      isClaudeAISubscriber: o,
      isConsumerSubscriber: _,
      getClaudeAIOAuthTokens: I,
      checkAndRefreshOAuthTokenIfNeeded: V,
    } = import.meta.require("/$bunfs/root/chunk-kah3x474.js"),
    { loginToHandOn: L } = import.meta.require("/$bunfs/root/chunk-sfrhrdn7.js");
  if (!Un() || !o()) return;
  if (s.CLAUDE_CODE_REMOTE === !0) {
    t("[trusted-device] In a cloud container, skipping enrollment");
    return;
  }
  let g = T.of(F().host),
    D = e === "proactive" && !n;
  if (D) g.signInEnrollmentsInFlight++;
  try {
    if (!(await Fx(l))) {
      t(`[trusted-device] Gate ${l} is off, skipping enrollment`);
      return;
    }
    if (U9e()) {
      t(`[trusted-device] Proactive enrollment disabled via ${b}, skipping`);
      return;
    }
    if (process.env.CLAUDE_TRUSTED_DEVICE_TOKEN) {
      t(
        "[trusted-device] CLAUDE_TRUSTED_DEVICE_TOKEN env var is set, skipping enrollment (env var takes precedence)",
      );
      return;
    }
    await U().waitForPolicyLimitsToLoad();
    let h = E(),
      k = h.isPolicyEnforced(u),
      G = e === "server_denied" || (e === "device_bind" && _());
    if (!(k || (G && h.isPolicyAllowed(u)))) {
      t(`[trusted-device] Org has not enabled ${u}, skipping enrollment`);
      return;
    }
    if (gt()) {
      t("[trusted-device] Essential traffic only, skipping enrollment");
      return;
    }
    if ((await V({ credentials: r }), !L(I())?.accessToken)) {
      t("[trusted-device] No OAuth token, skipping enrollment");
      return;
    }
    let O = (await uz(e === "server_denied")) ?? (await uz()),
      N = O ?? L(I())?.accessToken;
    if (!N) {
      t(
        "[trusted-device] The sign-in ended while waiting for the host's cloud-sessions token, skipping enrollment",
      );
      return;
    }
    let v = { trigger: p(e), org_enforced: k, sessions_bearer: O !== null },
      q = mn().BASE_API_URL,
      f;
    try {
      f = await fb.post(
        `${q}/api/auth/trusted_devices`,
        { display_name: `Claude Code on ${z()} \xB7 ${SCt("linux")}` },
        {
          headers: {
            "User-Agent": qi(),
            Authorization: `Bearer ${N}`,
            "Content-Type": "application/json",
          },
          timeout: 1e4,
          validateStatus: (a) => a < 500,
        },
      );
    } catch (a) {
      t(`[trusted-device] Enrollment request failed: ${d(a)}`),
        m("bridge_trusted_device_enroll", "request_failed", v);
      return;
    }
    if (f.status !== 200 && f.status !== 201) {
      t(`[trusted-device] Enrollment failed ${f.status}: ${y(f.data).slice(0, 200)}`),
        m("bridge_trusted_device_enroll", "http_error", v);
      return;
    }
    let w = f.data?.device_token;
    if (!w || typeof w !== "string") {
      t("[trusted-device] Enrollment response missing device_token field"),
        m("bridge_trusted_device_enroll", "missing_token", v);
      return;
    }
    try {
      let a = await Vo().mutate((j) => ({
        ...j,
        trustedDeviceToken: w,
        trustedDeviceEnrolledAfterRefusalAtMs: e === "server_denied" ? Date.now() : void 0,
      }));
      if (!a.success) {
        t(`[trusted-device] Failed to persist token: ${a.warning ?? "unknown"}`),
          m("bridge_trusted_device_enroll", "storage_failed", v);
        return;
      }
      O4(),
        t(`[trusted-device] Enrolled device_id=${f.data.device_id ?? "unknown"}`),
        c("bridge_trusted_device_enroll", v);
    } catch (a) {
      t(`[trusted-device] Storage write failed: ${d(a)}`),
        m("bridge_trusted_device_enroll", "storage_failed", v);
      return;
    }
    if (D || g.signInEnrollmentsInFlight > 0) return;
    try {
      if (ye())
        if ((t(`[trusted-device] ${Mtn}`), process.stderr.isTTY))
          process.stderr.write(`${Mtn}
`);
        else g.automaticEnrollmentNoticeRaised.emit();
      else (g.automaticEnrollmentNoticePending = !0), g.automaticEnrollmentNoticeRaised.emit();
    } catch (a) {
      i(a);
    }
  } catch (h) {
    t(`[trusted-device] Enrollment error: ${d(h)}`),
      m("bridge_trusted_device_enroll", "unexpected_error", { trigger: p(e) });
  } finally {
    if (D) g.signInEnrollmentsInFlight--;
  }
}
export {
  Mtn,
  gJs,
  W6o,
  RCa,
  IIn,
  U9e,
  mve,
  $at,
  yJs,
  G6o,
  zqd,
  _Js,
  SJs,
  Kqd,
  Uat,
  z6o,
  Tv,
  i8r,
  xCa,
  s2e,
  O4,
  hve,
  jFd,
  Mso,
  K6o,
  Kge,
  wJs,
  Vqd,
  PCa,
  a8r,
  Dso,
  qqd,
  V6o,
};
