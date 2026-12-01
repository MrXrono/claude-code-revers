// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { B, ye, yX, i8, Kr } from "/$bunfs/root/chunk-j1694q4f.js";
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { moe, ve, Bue, Sa, _l, vc, j0n } from "/$bunfs/root/chunk-b6qnje9k.js";
import {
  H5o,
  ht,
  hOe,
  Gc,
  Ove,
  bt,
  on,
  Qm,
  cy,
  hlt,
  W3o,
  G3o,
  fo,
  ed,
  Rt,
  j4,
  kn,
  _o,
  Nx,
  ys,
  S,
  MS,
  _e,
  sDn,
  Zt,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { El, put, ls } from "/$bunfs/root/chunk-16659z4r.js";
import { Es, Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { lP } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Kd, wV, Up, li } from "/$bunfs/root/chunk-km97xqf9.js";
import { jZ } from "/$bunfs/root/chunk-at5h8wd2.js";
import { EE, xAt, dr, Yf } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Q$, ge, Cm, iF } from "/$bunfs/root/chunk-xs6bnakv.js";
import { PKe } from "/$bunfs/root/chunk-td9w3nc8.js";
import { yH } from "/$bunfs/root/chunk-gf8j5gbz.js";
import { W$, Aw, vye } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { rXe } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { m0n } from "/$bunfs/root/chunk-nkhw0hes.js";
import { Uo, fZ, Py } from "/$bunfs/root/chunk-we8hdwty.js";
import { mso } from "/$bunfs/root/chunk-s0722ngg.js";
import { W_, cT, CIn, Hkt } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { Xp } from "/$bunfs/root/chunk-kfr5ym5a.js";
import { pm, IQ } from "/$bunfs/root/chunk-abj28dzx.js";
import { fr, hs } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { a4, JKr, Lga, Ctd, O5s, Nga } from "/$bunfs/root/chunk-drmxz6gj.js";
import { Xh } from "/$bunfs/root/chunk-5pwjqrpx.js";
import { VBe } from "/$bunfs/root/chunk-jdp2rswr.js";
import { nkr } from "/$bunfs/root/chunk-1kxjqdhe.js";
import { rFt, hga } from "/$bunfs/root/chunk-cfska7jg.js";
import { qCo } from "/$bunfs/root/chunk-ygbc9h3p.js";
import { gc } from "/$bunfs/root/chunk-w7egdcfq.js";
import { lce } from "/$bunfs/root/chunk-0n058epa.js";
import { VC } from "/$bunfs/root/chunk-t3j4zcrq.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { cc, yO, mJe } from "/$bunfs/root/chunk-h56r03bj.js";
import { Wb } from "/$bunfs/root/chunk-qgt4bfek.js";
import { rg } from "/$bunfs/root/chunk-4cbfq75c.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var SMd = "tengu_rustling_blossom",
  v = 5000,
  A = "retried",
  r = se(
    {
      reviewed: !1,
      policyPrincipal: void 0,
      personalToken: void 0,
      signedInAs: void 0,
      askedIn: void 0,
      restarted: !1,
      restartedFrom: void 0,
      headlessLaunch: void 0,
      laterRefusal: void 0,
    },
    (e) => {
      (e.reviewed = !1),
        (e.policyPrincipal = void 0),
        (e.personalToken = void 0),
        (e.signedInAs = void 0),
        (e.askedIn = void 0),
        (e.restarted = !1),
        (e.restartedFrom = void 0),
        (e.headlessLaunch = void 0),
        (e.laterRefusal = void 0);
    },
  );
function f(e) {
  if (e === void 0) return "unset";
  let n = String(e).trim();
  if (n === "" || ui(n)) return "off";
  return Le(n) ? "on" : "bad";
}
function d(e, n) {
  if (e === void 0) return;
  if (e[n] !== void 0) return e[n];
  let t = Object.keys(e).find((o) => o.toUpperCase() === n);
  return t === void 0 ? void 0 : e[t];
}
function g(e) {
  return d(e, lP);
}
function C(e) {
  return Yt(e) ? g(ge(e)?.env) : void 0;
}
function ee() {
  let e = ge("flagSettings");
  return (
    put() &&
    f(C("flagSettings")) === "on" &&
    e?.disableAutoMode === "disable" &&
    e.permissions?.disableBypassPermissionsMode === "disable"
  );
}
function E() {
  let e = El(),
    n = (e ? yX()?.env : null) ?? {};
  return (
    iF() ||
    (e && i8()) ||
    !k(n) ||
    [...Cm().map((t) => t.env), n].some((t) => {
      let o = f(g(t));
      return o === "off" || o === "bad";
    })
  );
}
function F() {
  return f(g(IQ())) === "on" || Cm().some((e) => f(g(e.env)) === "on");
}
function ne() {
  let e = [
    { source: "flagSettings", kind: f(C("flagSettings")) },
    { source: "userSettings", kind: f(C("userSettings")) },
    { source: "shell", kind: f(g(pm())) },
  ];
  if (e[2].kind === "off") return { state: "not_asked", turnedOffIn: E() ? "managed" : "shell" };
  if (e.some((u) => u.kind === "off") || f(g(IQ())) === "off")
    return { state: "not_asked", turnedOffIn: "settings" };
  let n = F(),
    t = e.find((u) => u.kind !== "unset" && !(u.source === "shell" && u.kind === "on" && n)),
    o = E();
  if (t === void 0) {
    if (o) return { state: "not_asked", turnedOffIn: "managed" };
    if (e[2].kind !== "on") return { state: "not_asked" };
    return ((r.askedIn = "shell"), { state: "refused", why: "own_settings" });
  }
  if (((r.askedIn = t.source), o)) return { state: "refused", why: "admin" };
  let i = f(VBe.CLAUDE_CODE_EXPERIMENTAL_CODE_MODE);
  if (t.kind === "bad" || i === "bad") return { state: "refused", why: "bad_value" };
  if (i !== "on") return { state: "not_asked", turnedOffIn: "settings" };
  return { state: "asked", source: t.source };
}
function wMd(e) {
  return [bt(e, { identity: !0 }), bt(e)].some((n) => {
    let t = cc(n);
    if (!yO(t)) return !1;
    let o = t.family === "fable" || t.family === "mythos" ? 2 : 5;
    return mJe(t, { major: 5, minor: o }) >= 0;
  });
}
function m() {
  return ve() === "firstParty" && (Sa() || K(s.ANTHROPIC_BASE_URL ?? ""));
}
function K(e) {
  try {
    let n = new URL(e).hostname.replace(/\.+$/, "");
    return vc(`https://${n}`);
  } catch {
    return !1;
  }
}
function x(e) {
  return e !== void 0 && URL.canParse(e) && m0n(new URL(e).hostname.replace(/\.+$/, ""));
}
function te(e) {
  let n = [
    d(e, "ANTHROPIC_AUTH_TOKEN"),
    d(e, "ANTHROPIC_API_KEY"),
    ...W$(d(e, "ANTHROPIC_CUSTOM_HEADERS") ?? "").map(([, t]) => t.replace(/^bearer\s+/i, "")),
  ];
  return (
    Boolean(d(e, "CLAUDE_CODE_CUSTOM_OAUTH_URL")?.trim()) ||
    x(d(e, "ANTHROPIC_BASE_URL")) ||
    n.some((t) => rXe(t?.trim()))
  );
}
function T() {
  let e = Kr(),
    n = Cm().map((t) => t.env ?? {});
  return (
    sDn() ||
    (e !== null && (e.vouchedAtLogin === !0 || rXe(e.jwt) || x(e.url))) ||
    rXe(W3o()) ||
    [process.env, ...n].some(te)
  );
}
var oe = new Set([
    "bedrock",
    "vertex",
    "foundry",
    "anthropicAws",
    "anthropicGoogleCloud",
    "mantle",
  ]),
  N = /sk-ant-/,
  re = {
    foundry: {
      skip: "CLAUDE_CODE_SKIP_FOUNDRY_AUTH",
      keys: ["ANTHROPIC_FOUNDRY_API_KEY", "ANTHROPIC_FOUNDRY_AUTH_TOKEN"],
    },
    anthropicAws: { skip: "CLAUDE_CODE_SKIP_ANTHROPIC_AWS_AUTH", keys: ["ANTHROPIC_AWS_API_KEY"] },
    anthropicGoogleCloud: { skip: "CLAUDE_CODE_SKIP_ANTHROPIC_GOOGLE_CLOUD_AUTH", keys: [] },
    mantle: { skip: "CLAUDE_CODE_SKIP_MANTLE_AUTH", keys: ["AWS_BEARER_TOKEN_BEDROCK"] },
  };
function V(e, n) {
  let t = (i) => d(n, i) ?? process.env[i],
    o = re[e];
  return (
    !oe.has(e) ||
    j0n(e, (i) => (i.startsWith("ANTHROPIC_") ? t(i) : void 0)).length > 0 ||
    (o !== void 0 &&
      (Le(t(o.skip)) ||
        li() !== null ||
        o.keys.some((i) => N.test(t(i) ?? "")) ||
        W$(t("ANTHROPIC_CUSTOM_HEADERS") ?? "").some(
          ([i, u]) => i.toLowerCase() === "x-api-key" || N.test(u),
        )))
  );
}
function ie(e) {
  let n = d(e, "ANTHROPIC_BASE_URL");
  return (
    (Boolean(n) && !vc(n ?? "")) ||
    Boolean(d(e, "ANTHROPIC_UNIX_SOCKET")) ||
    Object.entries(moe).some(([t, o]) => (ve() === t || Bue() === t || Le(d(e, o))) && V(t, e))
  );
}
function O() {
  let e = ve();
  if (s.ANTHROPIC_UNIX_SOCKET !== void 0 || Cm().some((n) => ie(n.env))) return !0;
  return e === "firstParty" ? !VC() : [e, Bue() ?? e].some((n) => V(n));
}
function fGn(e, n = m()) {
  return wMd(e) || (!n && !Ove(e));
}
function de(e) {
  let n = d(e, "ANTHROPIC_BASE_URL");
  return Wb.some((t) => Le(d(e, t))) || (typeof n === "string" && n !== "" && !K(n));
}
function ae() {
  return rg();
}
function w() {
  return S(SMd, !0) !== !0;
}
function ue() {
  let e = Up();
  return (
    (e?.state === "failed" || e?.state === "stale_cache") &&
    e.failure.errorKind === "api_key_not_sent" &&
    !m() &&
    s.ANTHROPIC_BASE_URL !== void 0 &&
    s.ANTHROPIC_BASE_URL === d(Q$(), "ANTHROPIC_BASE_URL")?.trim() &&
    !PKe().some((n) => n.toUpperCase() === "ANTHROPIC_API_KEY")
  );
}
function G() {
  if (Xp()) return Kd() || ue();
  let e = wV();
  return !(m() && (e === "third_party_provider" || e === "custom_base_url"));
}
function Y() {
  return put() && cT() === "prosumer_oauth" && Rt() && _l() && !Hkt() && Qm() === void 0 && !Zn();
}
async function fe() {
  if (!Y() || fZ() || gt() || PKe().some((i) => /proxy|cert|tls|ssl/i.test(i))) return;
  let e = fo()?.accessToken,
    n = j4(),
    t = e === void 0 ? void 0 : await H5o(e),
    o = t?.profile.organization.organization_type;
  if (t?.stamped && (o === "claude_pro" || o === "claude_max")) r.personalToken = n;
}
function W() {
  return (!m() || fZ() || (Y() && r.personalToken === j4())) && !Py();
}
function h() {
  return Uo("hipaa");
}
function X() {
  return cy() !== void 0 || Aw() || vye();
}
function z() {
  let e = _e();
  return e.codeModeCaveatsAcceptedV1 === !0 && e.codeModeAutoModeCaveatAcceptedV1 === !0;
}
function _(e) {
  if ((JKr(e), e.state === "refused")) M(e);
}
function M(e) {
  if (
    (l("tengu_repl_mode_opt_in", {
      state: p(e.state),
      why: me(e.state === "refused" ? e.why : void 0),
      source: me(r.askedIn),
      restarted: r.restarted,
      restarted_from: Ce(r.restartedFrom),
    }),
    e.state === "on")
  )
    c("repl_mode_opt_in");
  else if (e.state === "refused") a("repl_mode_opt_in", e.why);
}
function le() {
  let e = VBe.CLAUDE_CODE_EXPERIMENTAL_CODE_MODE_RESTART;
  return (
    VBe.unset("CLAUDE_CODE_EXPERIMENTAL_CODE_MODE_RESTART"),
    (r.restartedFrom =
      e === void 0 ? void 0 : VBe.CLAUDE_CODE_EXPERIMENTAL_CODE_MODE_RESTARTED_FROM),
    VBe.unset("CLAUDE_CODE_EXPERIMENTAL_CODE_MODE_RESTARTED_FROM"),
    e
  );
}
function H(e) {
  let { toolName: n, ruleContent: t } = dr(e);
  return t === void 0 && j(n);
}
function j(e) {
  return hs(e) || (EE(e) && xAt(e, fr));
}
function ce(e) {
  if (qCo(e.join(" ").trim()) !== null) return !0;
  let { kept: n, excluded: t } = nkr(Yf(e));
  return (ye() || n.some(hs) || n.includes("preset:default")) && ![...t].some(j);
}
function hWd({ restricted: e, disallowedTools: n, baseTools: t }) {
  return (
    e ||
    Yf(n).some(H) ||
    (t.length > 0 && !ce(t)) ||
    Es.some((o) => Yt(o) && ge(o)?.permissions?.deny?.some(H) === !0)
  );
}
var pe = new Set(["sdk-cli", "sdk-ts", "sdk-py"]);
function R(e, n) {
  if (!ae()) return "runtime";
  if (!gc()) return "no_bash";
  if (s.CLAUDE_CODE_REMOTE) return "entrypoint";
  let t = ye();
  if (
    (t ? !pe.has(ls() ?? "") && !ee() : ls() !== "cli") ||
    e.workerOrSpare ||
    e.thinClient ||
    s.ANTHROPIC_UNIX_SOCKET !== void 0
  )
    return "entrypoint";
  if (Zt() || e.teammate || e.remoteControl || s.CLAUDE_BRIDGE_REATTACH_SESSION !== void 0)
    return "unattended";
  if (!t && (Le(!1) || s.IS_DEMO !== void 0 || s.CLAUBBIT)) return "no_setup";
  if (t && s.CLAUDE_AGENT_SDK_MCP_NO_PREFIX) return "unprefixed_tools";
  if (e.toolsLeaveReplOut) return "tools";
  if ((n || hga()) && rFt() !== "passed") return "engine";
  if (T() || O()) return "provider";
  let o = m() && !Es.some((u) => Yt(u) && de(ge(u)?.env));
  if (o && X()) return "credentials";
  if (h()) return "compliance";
  let i =
    e.cliModel === void 0 ? ht() : e.cliModel === "default" ? on(hOe() ?? Gc()) : on(e.cliModel);
  return fGn(i, o) ? void 0 : "model";
}
async function gWd(e) {
  let n = le();
  r.restarted = n !== void 0;
  let t = (Z) => _({ state: "refused", why: Z }),
    o = ne(),
    i = VBe.CLAUDE_CODE_EXPERIMENTAL_CODE_MODE !== void 0,
    u = n === A;
  if (n !== void 0 && n !== A && i) return t(n);
  let P = ye();
  if (o.state !== "asked") {
    if (P && o.state === "not_asked" && f(C("flagSettings")) === "on")
      return (
        (r.askedIn = "flagSettings"),
        t(
          R(e, !1) === "entrypoint"
            ? "entrypoint"
            : o.turnedOffIn === "managed"
              ? "admin"
              : "turned_off",
        )
      );
    return _(o);
  }
  let D = R(e, !0),
    b =
      P && o.source !== "flagSettings" && D !== "entrypoint" && D !== "provider" ? "not_passed" : D;
  if (b !== void 0) {
    if (b === "engine") a("repl_engine_check", rFt(), { held: !0 });
    return t(b);
  }
  if (P) {
    (r.headlessLaunch = e), (r.policyPrincipal = L()), _({ state: "on", source: o.source }), jZ();
    return;
  }
  let U = w();
  if (U || !z()) {
    if (u) return t(U ? "gate" : "unsaved");
    return Ctd();
  }
  _({ state: "on", source: o.source }), jZ();
}
function yWd(e) {
  if (E()) return "admin";
  if (!ye() && F()) return "own_settings";
  let n = R(e, !1);
  if (n !== void 0) return n;
  return w() ? "gate" : void 0;
}
async function q(e = !0) {
  let n = (t) => rn(t, v, "opt-in wait").catch(() => {});
  if (
    (await Promise.all([lce({ initialize: ys, budgetMs: v }), n(Xh()), mso(), n(fe())]),
    m() && (X() || (!fZ() && Qm() !== void 0)))
  )
    return "credentials";
  if (!G() || !W()) return "admin_unread";
  if (E()) return "admin";
  if (h()) return "compliance";
  if (T() || O()) return "provider";
  if (e && !fGn(ht())) return "model";
  return w() ? "gate" : void 0;
}
async function _Wd() {
  let e = a4().state === "on";
  if (!e && !O5s()) return "none";
  let n = await q();
  if (((r.reviewed = !0), (r.policyPrincipal = L()), n !== void 0)) {
    if (e) return I(n, "restart_without_mode");
    return (_({ state: "refused", why: n }), "none");
  }
  if (e) return (M(a4()), "none");
  return z() ? I(A, "restart_into_mode") : "ask";
}
async function SWd() {
  let e = r.headlessLaunch;
  if (e === void 0) return;
  r.headlessLaunch = void 0;
  let [n] = await Promise.all([
      q(!1),
      !m() && G3o() ? rn(hlt(!0), v, "opt-in wait").catch(() => {}) : void 0,
    ]),
    t = Q(),
    o =
      R(e, !1) ??
      n ??
      (t === "unread" ? "admin_unread" : t === "changed" ? "credential_changed" : void 0);
  if (o === void 0) {
    let i = m();
    (r.laterRefusal = () =>
      E()
        ? "admin"
        : h()
          ? "compliance"
          : T() || O()
            ? "provider"
            : !i && m()
              ? "provider_moved"
              : void 0),
      Nga(r.laterRefusal);
    return;
  }
  return (Lga(o), M(a4()), o);
}
function wWd() {
  let { laterRefusal: e } = r;
  if (e === void 0) return;
  r.laterRefusal = void 0;
  let n = e() ?? (fGn(ht()) ? void 0 : "model");
  if (n !== void 0) Lga(n);
  return (M(a4()), n);
}
function bWd() {
  return r.askedIn === "flagSettings";
}
async function $ys(e, n) {
  if (!O5s() || !r.reviewed) return "none";
  if (!e) return (_({ state: "refused", why: "declined" }), "none");
  if (
    !(await MS(
      (o) => ({ ...o, codeModeCaveatsAcceptedV1: !0, codeModeAutoModeCaveatAcceptedV1: !0 }),
      n,
    ))
  )
    return (_({ state: "refused", why: "unsaved" }), "none");
  return I(A, "restart_into_mode");
}
async function I(e, n) {
  return (
    VBe.set("CLAUDE_CODE_EXPERIMENTAL_CODE_MODE_RESTART", e),
    VBe.set("CLAUDE_CODE_EXPERIMENTAL_CODE_MODE_RESTARTED_FROM", B()),
    await rn(yH(), 2000, "write queue drain timeout (opt-in restart)").catch(() => {}),
    n
  );
}
function L() {
  try {
    return { read: !0, id: CIn() };
  } catch {
    return { read: !1 };
  }
}
function Q() {
  let e = r.policyPrincipal;
  if (e === void 0 || (!m() && !W_())) return;
  if (!e.read) return "unread";
  let n = L();
  if (!n.read) return "unread";
  return n.id === e.id ? void 0 : "changed";
}
async function kWd() {
  if (a4().state !== "on")
    return (_(O5s() ? { state: "refused", why: "no_setup" } : { state: "not_asked" }), "none");
  let e = Q(),
    n = !r.reviewed
      ? "no_setup"
      : !G() || !W() || e === "unread"
        ? "admin_unread"
        : e === "changed"
          ? "credential_changed"
          : E()
            ? "admin"
            : h()
              ? "compliance"
              : T() || O()
                ? "provider"
                : !fGn(ht())
                  ? "model"
                  : void 0;
  if (n === void 0) return ((r.signedInAs = J()), Nga(() => (O() ? "provider" : void 0)), "none");
  return I(n, "restart_without_mode");
}
function J() {
  let e = kn();
  return {
    accountUuid: e?.accountUuid,
    organizationUuid: e?.organizationUuid,
    subscriptionType: _o(),
    rateLimitTier: Nx(),
  };
}
function vWd() {
  let e = r.signedInAs;
  if (e === void 0) return !1;
  let n = J();
  return (
    ed(e, n) && e.subscriptionType === n.subscriptionType && e.rateLimitTier === n.rateLimitTier
  );
}
export { SMd, wMd, fGn, hWd, gWd, yWd, _Wd, SWd, wWd, bWd, $ys, kWd, vWd };
