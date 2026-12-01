// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { g0, mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { Kr, ynr, Fut, Ufe } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ve, Sa, ljt, rTt, jFa } from "/$bunfs/root/chunk-b6qnje9k.js";
import { xV, Vae } from "/$bunfs/root/chunk-2zt9v3a9.js";
import {
  oUe,
  Wh,
  Kd,
  PZo,
  RH,
  xWa,
  PWa,
  Wci,
  rA,
  OZo,
  LWa,
  d0,
  $Wa,
  BWa,
  jWa,
  li,
  qWa,
  CAt,
  x6,
  oTe,
  HVe,
  Gfo,
  Jin,
  MZo,
  zfo,
  xH,
  NVe,
  Zin,
  __e,
  sX,
  iX,
} from "/$bunfs/root/chunk-km97xqf9.js";
import { bJe, Ts } from "/$bunfs/root/chunk-16659z4r.js";
import { Tn, Ef } from "/$bunfs/root/chunk-2an4mg8z.js";
import { W$, Aw, vye } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { cF } from "/$bunfs/root/chunk-92yg74mg.js";
import { oI, rIe, Nue, RNa, zye, BNa, uae } from "/$bunfs/root/chunk-xs6bnakv.js";
import { n6, wY } from "/$bunfs/root/chunk-3qwvswtn.js";
import { G1t, Eri, Idt } from "/$bunfs/root/chunk-nkhw0hes.js";
import {
  Pc,
  eao,
  Die,
  lH,
  MMn,
  F3o,
  Qm,
  L$,
  fT,
  QO,
  vD,
  Rt,
  Qj,
  mm,
  HFe,
  jMn,
  Cd,
  w7r,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { iae } from "/$bunfs/root/chunk-tgngjq0q.js";
import { a1t, LMa, HMa, NMa } from "/$bunfs/root/chunk-zym88kdd.js";
import { rAa, Zze } from "/$bunfs/root/chunk-2npg8zf5.js";
import { zAa } from "/$bunfs/root/chunk-gvep5y8h.js";
import { pve } from "/$bunfs/root/chunk-mkxnexwf.js";
import { Wb } from "/$bunfs/root/chunk-qgt4bfek.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
function I(e) {
  try {
    return new URL(e).host;
  } catch {
    return;
  }
}
function _Xs(e = s.ANTHROPIC_BASE_URL || iae()) {
  if (!e) return !0;
  let n = I(mn().BASE_API_URL);
  return n !== void 0 && I(e) === n;
}
function DQ() {
  PZo();
}
function QTa() {
  PWa(P(Xp()));
}
function P(e) {
  if (!oUe() && !R(e)) return { kind: "unreadable" };
  try {
    return { kind: "read", orgs: pve() };
  } catch {
    return { kind: "unreadable" };
  }
}
function SXs(e) {
  {
    if (!e || ve() === "gateway" || BWa() || li() !== null || g0() !== "") return;
    let n = HFe();
    return n === "enterprise" || n === "team" ? Cd()?.organizationUuid || void 0 : void 0;
  }
  return;
}
function R(e, n = !1) {
  try {
    if (SXs(e) === void 0) return !1;
    let { kind: r } = stn();
    return r !== "api_key" && r !== "host_bearer" && (n || r !== "profile") && QO() === "store";
  } catch (r) {
    if (b(r) !== void 0)
      return (
        t(`Remote settings: could not read the profile store: ${d(r)}`, { level: "error" }), !0
      );
    return (i(r), !0);
  }
}
function stn() {
  if (Rt() && wYr() && Qj()) return { kind: "org_login" };
  try {
    let { key: n } = fT(() => L$({ skipRetrievingKeyFromApiKeyHelper: !0 }));
    if (n) return { kind: "api_key", key: n };
  } catch {}
  let e = eao();
  if (e !== void 0) return { kind: "host_bearer", bearer: e };
  return { kind: MMn() ? "profile" : "login" };
}
function wXs() {
  return (Xp(), Gfo());
}
function Wge() {
  return (Xp(), Jin());
}
function Xp() {
  let e = rA();
  if (e !== void 0) return e;
  let {
    eligible: n,
    ineligibleReason: r,
    hybridOrganizationUuid: o,
    hybridSignInEnded: l,
    hybridBlockFilter: f,
    hybridProviderFromOrganization: p,
    hybridOnlyForConnection: y,
    hybridSignInKeepsCredentialAside: _,
    hybridPluginLockRules: S,
  } = NVe(A);
  if (
    (jWa(s.CLAUDE_CODE_USE_GATEWAY === !0),
    qWa(o ?? null, l === !0, f ?? null, p === !0, y === !0, _ === !0, S ?? null),
    n && o === void 0)
  )
    xWa({
      readAccount: Cd,
      covers: ve() !== "gateway" || (F3o() && !Fut() && !Ufe()),
      orgPin: P(n),
      mayHideDialog: () => R(Xp()),
      writesForHiddenDialog: () => R(Xp(), !0),
    });
  let h = s.CLAUDE_CODE_EVAL_CONFINED === !0,
    m = !n && h;
  if (($Wa(m), cF())) return Wci(!1, r);
  let O = n || m;
  return Wci(O, O ? void 0 : r, !n && NVe(() => lH() !== void 0 && Zin(A).eligible));
}
function U() {
  return wYr() || (mm() && (HFe() === null || zye()));
}
function k() {
  let e = zAa();
  return e === null ? { eligible: !0 } : { eligible: !1, ineligibleReason: e };
}
function wYr() {
  if (!mm()) return !1;
  let e = HFe();
  return e === "enterprise" || e === "team" || LWa(BNa, rIe);
}
function L() {
  try {
    return mm() && !vD();
  } catch (e) {
    return (
      t(
        `Remote settings: could not read the claude.ai login (${d(e)}); treating it as the stored login, so this session's surface skip does not apply`,
        { level: "warn" },
      ),
      !0
    );
  }
}
function H() {
  let e = s.CLAUDE_CODE_ENTRYPOINT;
  return e === "local-agent" || e?.startsWith("claude-coworker") === !0;
}
function ZTa() {
  return oI() || (Wh() && zAa() !== null) || H() || N("for_stored_login");
}
function F() {
  try {
    if (Pc()) return !0;
    if (n6("CLAUDE_CODE_OAUTH_TOKEN_FILE_DESCRIPTOR") || n6("CLAUDE_CODE_API_KEY_FILE_DESCRIPTOR"))
      return !0;
    let e = rAa(Vae),
      n = Zze(Vae),
      r =
        e && n
          ? new Map(Vae.map((o) => [o, [n(o), e(o)].flatMap((l) => (l?.trim() ? [l] : []))]))
          : null;
    return (
      (!Die() &&
        (wY() !== null ||
          (r ? xV.some((o) => !!r.get(o)?.length) : !!s.ANTHROPIC_API_KEY || !!Qm()))) ||
      (r
        ? !!r
            .get("ANTHROPIC_CUSTOM_HEADERS")
            ?.some((o) =>
              W$(o).some(([l]) => ["authorization", "x-api-key"].includes(l.toLowerCase())),
            ) || !!r.get("CLAUDE_CODE_OAUTH_TOKEN")?.length
        : vye() || Aw()) ||
      vD()
    );
  } catch (e) {
    return (
      t(
        `Remote settings: could not read the host's credential (${d(e)}); keeping the surface's settings skip`,
        { level: "warn" },
      ),
      !0
    );
  }
}
function N(e) {
  return bJe() && !Ef() && (Tn() || F() || (e === "for_session" && !L()));
}
function A() {
  return fT(w);
}
function w() {
  if (d0()) return { eligible: !0 };
  if (oI()) return { eligible: !1, ineligibleReason: "hermetic_remote_session" };
  if (Wh()) return k();
  if (ve() === "gateway") {
    let o = Kr(),
      l = ynr(o);
    return {
      eligible: l,
      ineligibleReason: l
        ? void 0
        : o?.hostVerdict !== void 0
          ? "host_gateway_not_accepted"
          : "unpinned_gateway",
    };
  }
  let e = ve() !== "firstParty" ? "third_party_provider" : !Sa() ? "custom_base_url" : void 0;
  if (e) return E(!1) ?? { eligible: !1, ineligibleReason: e };
  if (H()) return { eligible: !1, ineligibleReason: "sandboxed_entrypoint" };
  if (N("for_session")) return { eligible: !1, ineligibleReason: "claude_tag" };
  let n = E(!0);
  if (
    (n?.hybridOrganizationUuid !== void 0 && n.hybridSignInEnded !== !0) ||
    n?.hybridSignInKeepsCredentialAside === !0
  )
    return n;
  let r = !1;
  try {
    r = MMn();
  } catch (o) {
    t(
      `Remote settings: could not read the profile store (${d(o)}); not treating this session as profile-authenticated`,
      { level: "warn" },
    );
  }
  if (r)
    return _Xs()
      ? { eligible: !0 }
      : { eligible: !1, ineligibleReason: "profile_base_url_mismatch" };
  if (U()) return { eligible: !0 };
  try {
    let { key: o } = L$({ skipRetrievingKeyFromApiKeyHelper: !0 });
    if (o) return { eligible: !0 };
  } catch {}
  if (eao() !== void 0) return { eligible: !0 };
  if (n !== null) return n;
  if (mm() && w7r(HFe(), jMn()) === null) return { eligible: !0 };
  return { eligible: !1, ineligibleReason: mm() ? "unsupported_subscription" : "no_auth" };
}
function itn(e = !0) {
  {
    let n = iX(Xp());
    return li() !== null && (n || (e && CAt() && !Kd()));
  }
  return !1;
}
function eAa() {
  {
    let e = C();
    return (OZo(), C() || e);
  }
  return !1;
}
function C() {
  {
    let e = iX(Xp());
    return fie() === "hybrid" || (li() !== null && (e || CAt()));
  }
  return !1;
}
function T() {
  let e = xH();
  return e === "connection_unusable" || e === "no_cloud_provider";
}
function Dqd(e) {
  if (itn() || uae() !== "unset") return !0;
  return (Xp(), e && li() !== null && !sX());
}
function fie(e = !1) {
  try {
    let n = uae();
    if (n === "unset") return "none";
    if (n === "unloaded") return "none";
    if (n === "unreadable") return "unreadable";
    let r =
      ve() === "firstParty" &&
      (!s.ANTHROPIC_BASE_URL || Idt(s.ANTHROPIC_BASE_URL)) &&
      (!s.CLAUDE_CODE_API_BASE_URL || Idt(s.CLAUDE_CODE_API_BASE_URL)) &&
      !s.ANTHROPIC_UNIX_SOCKET;
    if (
      (Xp(),
      li() !== null &&
        !sX() &&
        !T() &&
        !(
          e &&
          ve() === "firstParty" &&
          (!s.ANTHROPIC_BASE_URL || Eri(s.ANTHROPIC_BASE_URL) !== void 0)
        ))
    )
      return "hybrid";
    if (r && Rt() && !vye() && !Aw()) return "claude_ai";
    let o = import.meta.require("/$bunfs/root/chunk-7vpgmbc8.js");
    return o.readSignedInOrganizationUuid() === void 0 && !Qj() ? "no_sign_in" : "sign_in_not_used";
  } catch (n) {
    return (
      t(`anthropicSignInMandate: the check threw: ${d(n)}`, { level: "error" }), "unreadable"
    );
  }
  return "none";
}
var u = se(
  {
    isNoted: !1,
    hybridOrganizationUuid: null,
    hasReportedRefusal: !1,
    hasReportedLostSignIn: !1,
    hasReportedOrganizationLeft: !1,
    hasReportedSignInForNewProcess: !1,
  },
  (e) => {
    (e.isNoted = !1),
      (e.hybridOrganizationUuid = null),
      (e.hasReportedRefusal = !1),
      (e.hasReportedLostSignIn = !1),
      (e.hasReportedOrganizationLeft = !1),
      (e.hasReportedSignInForNewProcess = !1);
  },
);
function aso(e) {
  if (!u.isNoted && e !== "unread") c("managed_settings_sign_in_required");
  if (((u.isNoted = !0), (u.hybridOrganizationUuid = e === "hybrid" ? li() : null), e === "unread"))
    RH();
}
function z() {
  {
    if (!u.isNoted) return;
    let e = fie(!0);
    if (e === "none" || e === "claude_ai") return;
    if (e === "hybrid") {
      let n = import.meta.require("/$bunfs/root/chunk-7vpgmbc8.js"),
        r = n.readSignedInOrganizationUuid();
      if (r !== void 0 && r === u.hybridOrganizationUuid && r === li()) return;
      e = r === void 0 ? "no_sign_in" : "sign_in_not_used";
    }
    if (!u.hasReportedRefusal)
      (u.hasReportedRefusal = !0), a("managed_settings_sign_in_required", `request_${e}`);
    return a1t(e, !0);
  }
  return;
}
function D() {
  if (!zfo()) return !1;
  try {
    let e = import.meta.require("/$bunfs/root/chunk-7vpgmbc8.js"),
      n = e.readSignedInOrganizationUuid(),
      r = li(),
      o = n !== void 0 && n === r ? n : e.getHybridSettingsOrganization()?.organizationUuid,
      l = o && o === r && x6(o);
    if (l && oTe().every((f) => f === l || Object.keys(f).length === 0)) return !1;
  } catch (e) {
    t(`The organization sign-in could not be read: ${String(e)}`, { level: "error" });
  }
  return !0;
}
function tAa() {
  {
    if (__e()) {
      if (!u.hasReportedSignInForNewProcess)
        (u.hasReportedSignInForNewProcess = !0),
          a("managed_settings_sign_in_required", "request_sign_in_for_new_process");
      return new G1t(NMa(Ts()), "Hybrid sign-in that only a new process takes up");
    }
    let e = z();
    if (e !== void 0) return new G1t(e);
    if (D()) {
      if (!u.hasReportedLostSignIn)
        (u.hasReportedLostSignIn = !0),
          a("managed_settings_sign_in_required", "request_sign_in_lost");
      return new G1t(LMa(), "Hybrid connection in use that this process can no longer go by");
    }
    let [n] = MZo();
    if (n !== void 0) {
      if (!u.hasReportedOrganizationLeft)
        (u.hasReportedOrganizationLeft = !0),
          a("managed_settings_sign_in_required", "request_organization_left");
      return new G1t(HMa(n), "Process ran under a hybrid organization that the session has left");
    }
  }
  return;
}
function E(e) {
  {
    let n = import.meta.require("/$bunfs/root/chunk-7vpgmbc8.js"),
      r = n.getHybridSettingsOrganization();
    if (r === null) return null;
    let o = rAa(ljt);
    if (o === null ? e : jFa(o)) return null;
    let l = e && o !== null && !rTt(o);
    if (l && r.signInEnded) return null;
    let f = x6(r.organizationUuid),
      p = Zze(Wb),
      y = Wb.filter((h) => s[h]),
      _ = f?.ANTHROPIC_BASE_URL,
      S =
        l ||
        (!r.signInEnded &&
          o !== null &&
          !rTt(o) &&
          f !== void 0 &&
          p !== null &&
          (y.length > 0
            ? y.every((h) => f[h] === "1" && !Le(p(h)))
            : !!_ && !!s.ANTHROPIC_BASE_URL && HVe(s.ANTHROPIC_BASE_URL, _)));
    return Nue(r.organizationUuid)
      ? {
          eligible: !1,
          ineligibleReason: "hybrid_yields_to_device_policy",
          hybridSignInKeepsCredentialAside:
            l && !s.ANTHROPIC_UNIX_SOCKET && RNa(r.organizationUuid),
        }
      : {
          eligible: !0,
          hybridOrganizationUuid: r.organizationUuid,
          hybridSignInEnded: r.signInEnded,
          hybridBlockFilter: import.meta.require("/$bunfs/root/chunk-39j8qgve.js")
            .takeFromRawSettings,
          hybridProviderFromOrganization: !r.signInEnded,
          hybridOnlyForConnection: S,
          hybridPluginLockRules: (h, m) =>
            import.meta.require("/$bunfs/root/chunk-gvkqf5ar.js").pluginLockRulesByUrl(h, m),
        };
  }
  return null;
}
export { _Xs, DQ, QTa, SXs, stn, wXs, Wge, Xp, wYr, ZTa, itn, eAa, Dqd, fie, aso, tAa };
