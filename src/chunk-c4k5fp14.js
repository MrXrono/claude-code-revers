// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { VQ, ja, QP, Jj, Qm, Hm, w7, Tvt, fo, Rvt, S, Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { rCt } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Si } from "/$bunfs/root/chunk-jtwnzrr9.js";
import { ve, Sa } from "/$bunfs/root/chunk-b6qnje9k.js";
import { NS } from "/$bunfs/root/chunk-q25ar9dv.js";
import { W$ } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Uo, OD } from "/$bunfs/root/chunk-we8hdwty.js";
import {
  urn,
  W0a,
  h7o,
  z0a,
  K0a,
  tXe,
  q0a,
  Q0a,
  _E,
  ID,
  $1t,
  eHa,
  y7o,
  iae,
  HEt,
  pZ,
} from "/$bunfs/root/chunk-tgngjq0q.js";
import { Cue } from "/$bunfs/root/chunk-tpyp1wbj.js";
import { m_, xst, MYe, sce, UGe } from "/$bunfs/root/chunk-4mbfdw8k.js";
import { cb } from "/$bunfs/root/chunk-x9w33qz0.js";
import { pm } from "/$bunfs/root/chunk-abj28dzx.js";
import { Rue, oLa, rLa, sLa, aZ, j9o } from "/$bunfs/root/chunk-z0yrs0gt.js";
import { upa, fpa, EJl, cGo } from "/$bunfs/root/chunk-wwx7gept.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { createHash as W } from "crypto";
var g = /^[A-Za-z0-9_-]{1,64}$/,
  C = ["ldr"],
  xzr = "unnamed";
function ENt() {
  let e = yJt();
  if (e !== void 0 && sce(e)) return { pin: MYe(e) };
  if (e?.startsWith("profile:") && (TNt() || SJt()))
    return { pin: e.replace(/^profile:[^:]*:/, `profile:${xzr}:`), profile: aZ()?.profile };
  let n = e?.startsWith("profile:") ? { pin: e, profile: aZ()?.profile } : f();
  if (n === void 0) return { pin: O()?.kind ?? (L() ? xst : "none") };
  return !a() && (tXe() || l()) && (n.pin.startsWith("profile::") || TNt() || SJt())
    ? { ...n, pin: n.pin.replace(/^profile:[^:]*:/, `profile:${xzr}:`) }
    : n;
}
function gJl() {
  return vL() || (!a() && l() && f() !== void 0 && (TNt() || SJt()));
}
function o4s() {
  if (!E()) return;
  let e = yJt();
  if (e !== void 0 && sce(e)) return e;
  if (P() || f() !== void 0) return;
  let n = O();
  if (n === void 0 || n.kind === "env-oauth") return;
  return w(n.kind, n.secret);
}
function P() {
  return (
    rCt(process.env) || s.CLAUDE_CODE_REMOTE_SESSION_ID !== void 0 || ve() !== "firstParty" || !Sa()
  );
}
function L() {
  return !pZ() && !P() && !w7() && !A() && !ja() && Rvt(Cue(fo()));
}
function dpa(e) {
  let [n, , r] = e?.[m_]?.split(":") ?? [],
    i = NS(aZ);
  return (
    n !== "profile" ||
    i === void 0 ||
    !e?.ANTHROPIC_PROFILE ||
    cGo(i.dir, e.ANTHROPIC_PROFILE) === r
  );
}
function QCn() {
  return NS(() => ENt().pin.startsWith("profile:"));
}
function I() {
  let e = Zt() ? s.CLAUDE_BG_SESSION_CREDENTIAL : void 0;
  return e !== void 0 && UGe(e) ? e : void 0;
}
function a() {
  return I()?.startsWith("profile:") === !0;
}
function R() {
  return z0a() || (!K0a() && I()?.startsWith("env-") === !0);
}
function yJt() {
  let e = urn();
  return !a() && e?.held ? e.pin : I();
}
function f({ evenIfItYields: e } = { evenIfItYields: !1 }) {
  let n = _E();
  if (
    (n !== "profile-explicit" && n !== "profile-implicit") ||
    (!e && ID() && !tXe() && !l()) ||
    !ja() ||
    A()
  )
    return;
  let r = aZ();
  if (r === void 0) return;
  let { dir: i, profile: o, organization: u } = r,
    U = cGo(i, o);
  return {
    pin: `profile:${((Rwt() ? yJt()?.startsWith("profile:") !== !0 : yJt() === void 0) && HEt() === void 0 && u !== void 0 && g.test(u) ? u : v(i, o)) ?? ""}:${U}`,
    profile: o,
  };
}
function A() {
  let { key: e, source: n } = Hm({ skipRetrievingKeyFromApiKeyHelper: !0 });
  return e !== null && (n !== "ANTHROPIC_API_KEY" || !s.ANTHROPIC_API_KEY || Tvt());
}
function z(e) {
  return e?.replace(/^profile:[^:]*:/, "profile::");
}
function k() {
  return Hm({ skipRetrievingKeyFromApiKeyHelper: !0 }).source;
}
function v(e, n) {
  try {
    let r = HEt()?.organizationId ?? $1t(e, n)?.organizationUuid;
    return r !== void 0 && g.test(r) ? r : void 0;
  } catch {
    t(
      "Could not read the profile's credentials file, so this session's sign-in record names no organization",
      { level: "warn" },
    );
    return;
  }
}
function yJl(e) {
  try {
    let n = K(e);
    if (n?.holdsToken) rLa(e, n.organization);
    return n ?? T(e);
  } catch {
    return (t("Could not read the profile's sign-in", { level: "warn" }), T(e));
  }
}
function T(e) {
  try {
    let n = sLa(e);
    return (
      n && {
        organization: g.test(n.organization ?? "") ? n.organization : void 0,
        holdsToken: !0,
        isRemembered: !0,
      }
    );
  } catch {
    return;
  }
}
function K(e) {
  let n = oLa(),
    r = n?.kind === "oidc_federation",
    i = r ? void 0 : aZ(),
    o = i && eHa(i.dir, i.profile),
    u = r ? n.organizationId : o?.organization_uuid;
  return r || o
    ? {
        organization: g.test(u ?? "") ? u : void 0,
        holdsToken: e !== "" && (r || o?.access_token === e),
      }
    : void 0;
}
function Pzr() {
  return IYe() || F();
}
function IYe() {
  return a() ? q0a(S("tengu_tethered_buoy", !0) !== !1) : tXe();
}
function Rwt() {
  return C.some(Uo) || urn() !== void 0;
}
function _Jl() {
  return H() && (IYe() || (f({ evenIfItYields: !0 }) !== void 0 && QP() && l()));
}
function SJl() {
  return H() && vL();
}
function H() {
  return tXe() || m();
}
function l() {
  return !R() && m() && !B();
}
function m() {
  return C.some(Uo) || !1;
}
function b() {
  return (Si(pm(), "ANTHROPIC_BASE_URL") ?? "").trim();
}
function y() {
  return !_() && X("tengu_moored_lantern", { safe: !0 });
}
function _() {
  return a() && !m();
}
function N(e) {
  return ((e ?? "").trim() || "https://api.anthropic.com").replace(/\/+$/, "");
}
function h(e) {
  return N((e ?? "").trim() || iae());
}
function TNt() {
  return !_() && h(s.ANTHROPIC_BASE_URL) !== h(b()) && y();
}
function r4s(e) {
  return !_() && N(e) !== h(b()) && y();
}
function wJl(e) {
  return (IYe() || l()) && r4s(e);
}
function p() {
  let e = Rue();
  return e !== void 0 && r4s(e ?? void 0);
}
function B() {
  return S("tengu_snappy_hammock", !0) === !1;
}
function _Jt(e = "client") {
  try {
    if (!Rwt() || a() || R()) return;
    let n = urn(),
      r = n?.atStart === !0 && !n.held && e === "client",
      i = n === void 0 || r ? f({ evenIfItYields: !0 })?.pin : void 0;
    if (i !== void 0 && QP())
      W0a({
        pin: i,
        yields: ID(),
        held: !1,
        atStart: e === "start",
        stopWatching: OD(() => _Jt("marks")),
      }),
        j9o(() => (vL() ? Rst() : void 0), cpa);
    let o = urn();
    if (o === void 0 || o.held || !l()) return;
    let u = QP() ? f({ evenIfItYields: !0 })?.pin : void 0;
    if ((o.pin.startsWith("profile::") ? z(u) : u) !== o.pin) return;
    (o.held = !0),
      t(
        "This session is kept on the profile it began on: a sign-in saved by another session does not move it",
      ),
      queueMicrotask(() => c("auth_held_sign_in"));
  } catch (n) {
    t(`Could not tell whether this session is to be kept on its profile: ${d(n)}`, {
      level: "warn",
    });
  }
}
function D() {
  return VQ() || k() === "ANTHROPIC_API_KEY";
}
function bJl() {
  return W$().some(([e]) => /^(authorization|x-api-key)$/i.test(e));
}
function SJt(e = {}) {
  if (_()) return !1;
  let n = (i) =>
      i.flatMap(([o, u]) =>
        /^x-api-key$/i.test(o) && typeof u === "string" && u !== "" ? [u] : [],
      ),
    r = n(W$(Si(pm(), "ANTHROPIC_CUSTOM_HEADERS") ?? ""));
  return [...n(W$()), ...n(Object.entries(e))].some((i) => !r.includes(i));
}
function kJl() {
  return (IYe() || l()) && SJt();
}
function Ozr({ isInForce: e, isOutranked: n, replacesAnyProfile: r }) {
  let i = urn(),
    o = e && (r || i?.yields === !0),
    u = o && i?.held === !0 && (D() || n() || TNt() || SJt());
  if (u)
    t(
      "This session stays on the profile it began on: another credential outranks the sign-in just made, or ANTHROPIC_BASE_URL or a key in ANTHROPIC_CUSTOM_HEADERS has changed",
    );
  h7o(o && !u);
}
function cpa() {
  return IYe() && (TNt() || p()) ? Rst() : void 0;
}
function Rst() {
  if (!IYe()) return new cb("session_environment");
  if (a()) return new cb(TNt() || p() ? "session_profile_address" : "session_profile");
  if (D() || SJt()) return new cb("session_profile_overruled");
  if (TNt() || p()) return new cb("session_profile_address");
  let e = aZ();
  if (e === void 0 || (HEt() === void 0 && y7o(e.dir, e.profile) === void 0))
    return new cb("session_profile_signed_out");
  let n = urn()?.pin.split(":")[1];
  if (!n) return new cb("session_profile_unnamed");
  if (v(e.dir, e.profile) !== n) return new cb("session_profile_moved");
  return new cb(vL() ? "session_profile_overruled" : "session_profile_unsettled");
}
function F() {
  let e = yJt();
  return e !== void 0 && sce(e) && Q0a(E());
}
function E() {
  return S("tengu_steady_anchor", !0) !== !1;
}
function vL() {
  if (F()) return !Y();
  if (!IYe()) return !1;
  if (TNt() || p() || SJt()) return !0;
  let [, e, n] = yJt()?.split(":") ?? [],
    [, r, i] = f()?.pin.split(":") ?? [];
  return i !== n || r !== e || (e === xzr && Rwt()) || (e === "" && !a());
}
function Y() {
  let [e, n, r] = yJt()?.split(":") ?? [],
    i = NS(O);
  return i !== void 0 && i.kind === e && M(n ?? "", i.secret) === r;
}
var w = Io(EJl, x),
  M = Io(fpa, x);
function x(e, n) {
  return `${e} ${W("sha256").update(n).digest("hex")}`;
}
function O() {
  let e = Qm();
  if (e) return { kind: "env-token", secret: e };
  if (w7()) return;
  if (s.ANTHROPIC_API_KEY && k() === "ANTHROPIC_API_KEY" && (Jj() || Tvt()))
    return { kind: "env-key", secret: s.ANTHROPIC_API_KEY };
  if (s.CLAUDE_CODE_OAUTH_TOKEN) return { kind: "env-oauth", secret: s.CLAUDE_CODE_OAUTH_TOKEN };
  return _E() === "env-quad" && ja() && !A()
    ? {
        kind: "env-federation",
        secret: upa([s.ANTHROPIC_FEDERATION_RULE_ID, s.ANTHROPIC_ORGANIZATION_ID]),
      }
    : void 0;
}
function vJl() {
  return s.CLAUDE_CODE_OAUTH_TOKEN &&
    s.ANTHROPIC_PROFILE &&
    _E() === "profile-explicit" &&
    ENt().pin === "env-oauth" &&
    E() &&
    ve() === "firstParty" &&
    s.CLAUDE_CODE_REMOTE_SESSION_ID === void 0 &&
    !rCt(process.env)
    ? w("env-setup", s.CLAUDE_CODE_OAUTH_TOKEN)
    : void 0;
}
export {
  xzr,
  ENt,
  gJl,
  o4s,
  dpa,
  QCn,
  yJt,
  yJl,
  Pzr,
  IYe,
  Rwt,
  _Jl,
  SJl,
  TNt,
  r4s,
  wJl,
  _Jt,
  bJl,
  SJt,
  kJl,
  Ozr,
  cpa,
  Rst,
  vL,
  vJl,
};
