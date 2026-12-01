// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { ye, K } from "/$bunfs/root/chunk-j1694q4f.js";
import {
  Pc,
  ja,
  Lie,
  ya,
  Qm,
  Pv,
  Evt,
  fo,
  u7e,
  Enn,
  dH,
  ed,
  Rt,
  kn,
  $h,
  S,
  Vt,
  Ve,
  _e,
  Zt,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ts } from "/$bunfs/root/chunk-16659z4r.js";
import { yu } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Un } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { t6, SKe } from "/$bunfs/root/chunk-we8hdwty.js";
import { ID, KL } from "/$bunfs/root/chunk-tgngjq0q.js";
import { Ya } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { cve } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { xzr, ENt, yJt, yJl } from "/$bunfs/root/chunk-c4k5fp14.js";
import { TGr } from "/$bunfs/root/chunk-es872fy5.js";
import { kw } from "/$bunfs/root/chunk-b0q19c5q.js";
var k = 80;
function Cxe(n) {
  return ["ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "apiKeyHelper"].includes(
    n?.accountUuid ?? "",
  );
}
function WXt() {
  if (ya()) return;
  let n = { accountUuid: Qm() ? "ANTHROPIC_AUTH_TOKEN" : Evt() };
  return Cxe(n) && Un() && !Pc() && !s.CLAUDE_CODE_HOST_AUTH_ENV_VAR && !s.ANTHROPIC_UNIX_SOCKET
    ? n
    : void 0;
}
function $ca(n) {
  let e = WXt();
  return e && $be(n) && !ed(n, e) ? void 0 : e;
}
var w = new Map([
  ["profile", "ANTHROPIC_PROFILE"],
  ["env-oauth", "CLAUDE_CODE_OAUTH_TOKEN"],
  ["env-federation", "ANTHROPIC_FEDERATION_RULE_ID"],
]);
function Tse(n) {
  return [...w.values()].includes(n?.accountUuid ?? "");
}
function p(n, e) {
  try {
    let [o = "", t] = ENt().pin.split(":"),
      r = [t, yJt()?.split(":")[1]].find((d) => d !== xzr),
      a = w.get(o) ?? (o === "none" && ja() ? "ANTHROPIC_PROFILE" : void 0);
    if (a === void 0 || !Un() || (a !== "CLAUDE_CODE_OAUTH_TOKEN" ? Pv() !== null : !Rt())) return;
    let u = n
      ? n.organization
      : r ||
        (o === "env-oauth"
          ? s.CLAUDE_CODE_ORGANIZATION_UUID
          : o === "env-federation"
            ? s.ANTHROPIC_ORGANIZATION_ID
            : KL()?.organizationUuid);
    return { accountUuid: a, organizationUuid: u?.toLowerCase() };
  } catch (o) {
    return (i(o), e);
  }
}
function c(n, e, o = t6()) {
  let t = TGr.filter((u) => o.includes(u) || e?.restricted?.includes(u)),
    { restricted: r, ...a } = n;
  return t.length > 0 ? { ...a, restricted: t } : a;
}
function dS() {
  if (!ya() || !$h()) return;
  if (Enn()) return;
  let n = fo(),
    e = kn(),
    o = n?.accountUuid && e?.accountUuid && n.accountUuid !== e.accountUuid,
    t = n?.organizationUuid || o ? n : e;
  if (!t?.accountUuid) return;
  let r = { accountUuid: t.accountUuid, organizationUuid: t.organizationUuid },
    a = Rt();
  if (a && n?.organizationUuid) r.via = "login";
  if (!a && Evt() === "/login managed key") r.via = "console";
  return r;
}
function bGr() {
  try {
    let n = dS();
    return n?.via === "login" && !Lie() ? ct(n.organizationUuid)?.toLowerCase() : void 0;
  } catch {
    i(Error("Reading the stored login organization threw"));
    return;
  }
}
async function jjo(n) {
  let e = dS();
  if (e && !ed(kn(), e)) await dH(n);
}
function HQn() {
  return dS() !== void 0 && u7e();
}
function kGr(n) {
  return n?.restricted !== void 0 && $be(n) && HQn();
}
function m7l(n) {
  return n?.restricted !== void 0 && $be(n) && ($te(n, e4()) || (HQn() && "login_ended"));
}
function e4() {
  let n = dS() ?? p();
  return n && c(n);
}
function l() {
  return SKe() && cve()?.success !== !1 && !HQn();
}
function mYe(n) {
  let e = Wjo(n);
  if (!e) return;
  let o = e.restricted !== void 0 && !l(),
    t = c(e, n, o ? [] : (e.restricted ?? []));
  if (t.restricted) return t;
  if (!Tse(t)) return o && !t.organizationUuid ? void 0 : t;
  return t.organizationUuid &&
    t.accountUuid !== "CLAUDE_CODE_OAUTH_TOKEN" &&
    S("tengu_peppy_giraffe", !1) &&
    l()
    ? t
    : void 0;
}
function h(n, e) {
  let o = (t) => ({ ...t, organizationUuid: t.organizationUuid?.toLowerCase() });
  return e !== void 0 && ed(o(n), o(e));
}
function Uca(n) {
  if (!n || n.restricted || !c(n).restricted) return n;
  return h(n, e4()) && l() ? c(n) : n;
}
function Bca(n) {
  let e = t6();
  if (n?.restricted || !TGr.some((o) => e.includes(o))) return;
  try {
    let o = Uca(n ?? mYe());
    return o?.restricted ? o : void 0;
  } catch (o) {
    i(o);
    return;
  }
}
function QVs(n) {
  if (n.restricted || !f(n)) return !1;
  let e = e4();
  return (
    e !== void 0 &&
    !h(n, e) &&
    (n.organizationUuid
      ? n.organizationUuid.toLowerCase() === e.organizationUuid?.toLowerCase()
      : n.accountUuid === e.accountUuid)
  );
}
function Bhe() {
  let n = t6();
  return TGr.some((e) => n.includes(e));
}
function VHt(n) {
  return n?.restricted !== void 0 || Bhe();
}
function Wjo(n) {
  return VHt(n) ? e4() : dS();
}
function f(n) {
  return c(n, n).restricted !== void 0;
}
function $te(n, e) {
  if (!n?.accountUuid) return !1;
  if (e && !(f(n) ? h(n, e) : ed(n, e))) return !0;
  return (!e || (!n.organizationUuid && String(n.restricted) !== String(e.restricted))) && $be(n);
}
function h7l(n, e) {
  let o = $te(n, e);
  if ($be(n) || [n, e].some((t) => Cxe(t) || Tse(t))) return o;
  if (!n?.via || !e?.via) return !1;
  return n.via !== e.via || (n.via === "login" && o);
}
function ZVs(n) {
  return !!n?.accountUuid && NQn();
}
function NQn() {
  return ye() && Ts() && U() !== void 0;
}
function U() {
  let n = S("tengu_calm_fern", !1);
  return n === !0 ? "copy" : n === "no_copy" ? n : void 0;
}
function g7l(n) {
  if (!n || !ZVs(n)) return;
  try {
    let e = dS() ?? WXt();
    if (!e) {
      if (!ja()) return;
      let o = n.via !== "login" && n.organizationUuid && QVs(n) ? mYe() : void 0;
      return o?.restricted &&
        o.organizationUuid?.toLowerCase() === n.organizationUuid?.toLowerCase()
        ? o
        : n;
    }
    if ($te(n, e)) return;
    return !n.via && e.via === "login" ? { ...n, via: e.via } : n;
  } catch (e) {
    return (i(e), n);
  }
}
function y7l(n, e) {
  try {
    if (!ZVs(n)) return !1;
    let o = yJl(e),
      t = ja() ? p(o ?? { organization: void 0 }) : void 0;
    if (!t || (!o && n?.via !== "login")) return "session_owner_unsettled";
    if (
      n?.via === "login" ||
      !t.organizationUuid ||
      t.organizationUuid !== n?.organizationUuid?.toLowerCase()
    ) {
      if (o?.isRemembered && n?.via !== "login") return "session_owner_unsettled";
      let r = n?.restricted || U() === "no_copy";
      if (!ID()) return r ? "session_owner_fixed_marked" : "session_owner_fixed";
      if (r) return "session_owner_marked";
      return t.organizationUuid && t.organizationUuid === n?.organizationUuid?.toLowerCase()
        ? "session_owner_login"
        : "session_owner_profile";
    }
    return !o?.holdsToken && "stale_token";
  } catch (o) {
    return (i(o), "session_owner_unsettled");
  }
}
function Gjo(n) {
  let e = n && FQn() && ja() ? p(void 0, { accountUuid: "ANTHROPIC_PROFILE" }) : void 0;
  return (
    e && {
      profile: e,
      isOutside:
        n?.via === "login" ||
        (e.organizationUuid ? e.organizationUuid !== n?.organizationUuid?.toLowerCase() : !Tse(n)),
    }
  );
}
function DGe(n, e) {
  if (!n?.restricted) return !1;
  if (!e || HQn()) return !0;
  return n.organizationUuid
    ? n.organizationUuid.toLowerCase() !== e.organizationUuid?.toLowerCase()
    : n.accountUuid !== e.accountUuid || String(n.restricted) !== String(e.restricted);
}
function jca(n, e) {
  return e !== void 0 && !($be(n) && DGe(n, e)) && !$te(c(e, n), e);
}
function $be(n) {
  return (
    n !== void 0 && f(n) && qJ() && (s.CLAUDE_BRIDGE_REATTACH_SESSION === void 0 || DGe(n, e4()))
  );
}
function qJ() {
  return !K() && !yu() && S("tengu_mellow_petal", !0);
}
function A(n) {
  return n.accountUuid === "ANTHROPIC_PROFILE"
    ? "from a shell on that profile, with no API key set. If a plain start picks another sign-in, set ANTHROPIC_PROFILE to that profile's name"
    : Tse(n) || Cxe(n)
      ? `${n.accountUuid === "apiKeyHelper" ? "with" : "from a shell with"} ${n.accountUuid} set as it was`
      : "logged in to that account, from a shell that sets no profile, API key, token, or other provider";
}
function Wca(n, e, o) {
  let t = !f(n)
      ? void 0
      : n.restricted
        ? `This session has been in an organization that keeps conversations for a limited time, and on another sign-in its history may be kept longer${e ? "" : ", so it continues only on a sign-in to that organization"}.`
        : `Your current organization keeps conversations for a limited time, so this session ${e ? "can continue here only in a copy, and the original won't get the new work" : "can't continue on this sign-in"}.`,
    r = (Tse(n) || t || !o) && A(n);
  return r
    ? `${t ? `${t} ` : ""}To stay on the sign-in that this session started on, resume it ${r}.`
    : void 0;
}
function g(n) {
  let e = n.organizationUuid;
  return e !== void 0 && ct(e) !== null ? ` (organization ${e.toLowerCase()})` : "";
}
function hYe(n) {
  _(n, "This session wasn't opened. Nothing of it was sent, and it is still on this computer.");
}
function _(n, e) {
  let o = n.sessionOwner;
  if (!o?.restricted || !$be(o)) return;
  let t = e4();
  if (!DGe(o, t)) return;
  let r = $Qn(o),
    a = HQn(),
    u = `${r ?? (a && o.accountUuid === t?.accountUuid ? "your account" : "another account")}${r === void 0 || Tse(o) ? g(o) : ""}`,
    d = a
      ? "an expired login"
      : !t
        ? ja() && Pv() !== null
          ? "an API key, which goes out ahead of the profile"
          : Kjo(r)
        : `${Kjo(r)}${Tse(t) ? g(t) || ", whose organization isn't known" : ""}`;
  throw new kw(
    `${e} It belongs to ${u}. Its organization keeps conversations for a limited time, and another sign-in may keep the history longer, so it opens only on a sign-in to that organization. This sign-in is ${d}. To continue it, ${a && !Tse(o) ? "run claude auth login, then " : ""}resume it ${A(o)}. To see your organization, run /status in a new session.`,
  );
}
function zjo(n, e) {
  try {
    if (e === void 0) hYe(n);
    else _(n, e);
    return;
  } catch (o) {
    if (o instanceof kw) return o.message;
    throw o;
  }
}
function vGr(n) {
  m(n, !1);
}
function _7l(n, e) {
  m(n, !1, e);
}
function Gca(n) {
  m(n, !0);
}
function S7l(n, e) {
  Gca(n), zca(n, e);
}
function zca(n, e) {
  hYe(n);
  let o = n.sessionOwner;
  if (!o || !$be(o)) return;
  let t = e4();
  if (!t) return;
  let r = t.organizationUuid?.toLowerCase();
  if (o.organizationUuid ? o.organizationUuid.toLowerCase() === r : o.accountUuid === t.accountUuid)
    return;
  let u = $Qn(o),
    d = e !== void 0 && ct(e);
  throw new kw(
    `This session wasn't opened, and nothing of it was sent. To continue in a copy, run claude --resume${d ? ` ${d}` : ""} in a terminal on the computer that runs this session. Another message won't help. The session belongs to ${u ?? "another account"}${u === void 0 || Tse(o) ? g(o) : ""}, and that computer is signed in as ${Kjo(u)}, whose organization keeps conversations for a limited time, so a session ${!o.organizationUuid ? "whose organization isn't known" : r ? "from another organization" : "that may be from another organization"} can't go on in it.`,
  );
}
function m(n, e, o) {
  hYe(n);
  let t = n.sessionOwner;
  if (!t || !$be(t)) return;
  let r = $ca(t) ?? e4();
  if (!$te(t, r)) return;
  let a = jca(t, r);
  if (e && a) return;
  let u = $Qn(t);
  throw new kw(
    `This session belongs to ${u ?? "another account"}, and this run would send its history using ${Kjo(u)}. ${Wca(t, a, !1)} ${!a ? "--fork-session can't help here, because a copy needs a sign-in with a known organization." : o !== void 0 && ct(o) ? `To continue in a copy on the current sign-in, resume by its id instead of the URL: --resume ${o} --fork-session` : "To continue in a copy on the current sign-in, add --fork-session."}`,
  );
}
function EGr() {
  if (ye() || Zt()) return !1;
  return S("tengu_serene_hammock", !1);
}
function FQn() {
  if (ye() || Zt()) return !1;
  return Vt("tengu_snuggly_meadow", !1);
}
function w7l(n) {
  return FQn() && !Cxe(n) && n?.via !== "console" && Gjo(n)?.isOutside === !0;
}
async function b7l(n) {
  let e = kn();
  if (!e?.accountUuid || !$h()) return;
  let o = e.organizationUuid ?? "",
    t = _e().knownAccounts?.[e.accountUuid],
    r = e.organizationName ?? t?.organizations?.[o] ?? null;
  if (t?.emailAddress === e.emailAddress && t.organizations?.[o] === r) return;
  await Ve((a) => {
    let u = a.knownAccounts?.[e.accountUuid];
    if (u?.emailAddress === e.emailAddress && u.organizations?.[o] === r) return a;
    return {
      ...a,
      knownAccounts: {
        ...a.knownAccounts,
        [e.accountUuid]: {
          emailAddress: e.emailAddress,
          organizations: { ...u?.organizations, [o]: r },
        },
      },
    };
  }, n);
}
function Kca(n) {
  return n.via === "console" && !$be(n);
}
function $Qn(n) {
  if (Cxe(n)) return `API key (${n.accountUuid})`;
  if (Kca(n)) return "a Console API key";
  if (Tse(n) && VHt(n)) return n.accountUuid === "ANTHROPIC_PROFILE" ? "a profile" : n.accountUuid;
  let e = _e().knownAccounts?.[n.accountUuid];
  if (typeof e?.emailAddress !== "string") return;
  let o = e.organizations?.[n.organizationUuid ?? ""];
  return O(e.emailAddress, typeof o === "string" ? o : null);
}
function Kjo(n) {
  let e = e4();
  if (!e) return "an API key, another provider, or no sign-in";
  if (e.accountUuid === "ANTHROPIC_PROFILE") return "the current profile";
  if (Tse(e)) return e.accountUuid === n ? `${n} (this shell's value)` : e.accountUuid;
  return Vca(n);
}
function Vca(n) {
  let e = dS(),
    o = kn();
  if (e && !ed(o, e)) {
    let r = $Qn(e);
    return r && r !== n ? r : "your current account";
  }
  if (typeof o?.emailAddress !== "string") return "your current account";
  let t = O(o.emailAddress, o.organizationName);
  return t === n ? `${O(o.emailAddress, null)} (another organization)` : t;
}
function O(n, e) {
  return Ot(Ya(e && e !== `${n}'s Organization` ? `${n} (${e})` : n).replace(/[\r\n]+/g, " "), k);
}
export {
  Cxe,
  WXt,
  $ca,
  Tse,
  dS,
  bGr,
  jjo,
  HQn,
  kGr,
  m7l,
  e4,
  mYe,
  Uca,
  Bca,
  QVs,
  Bhe,
  VHt,
  Wjo,
  $te,
  h7l,
  ZVs,
  NQn,
  g7l,
  y7l,
  Gjo,
  DGe,
  jca,
  $be,
  qJ,
  Wca,
  hYe,
  zjo,
  vGr,
  _7l,
  Gca,
  S7l,
  zca,
  EGr,
  FQn,
  w7l,
  b7l,
  Kca,
  $Qn,
  Kjo,
  Vca,
};
