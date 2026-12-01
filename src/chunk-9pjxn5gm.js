// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import {
  oUe,
  Zns,
  Lae,
  gCd,
  eos,
  yCd,
  gfo,
  _Cd,
  xW,
  bNn,
  oAt,
  rAt,
  aWt,
  eX,
  $S,
  Zin,
} from "/$bunfs/root/chunk-km97xqf9.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { F, AM, hnr, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b, q, Uoe } from "/$bunfs/root/chunk-xjthbgqx.js";
import {
  dvt,
  rz,
  J3,
  vvt,
  Pc,
  Zio,
  ja,
  kD,
  ya,
  Qm,
  Pv,
  Hm,
  L$,
  cy,
  R2e,
  fo,
  oBt,
  fT,
  QO,
  iw,
  Vxa,
  Rt,
  UZs,
  Cd,
  V_,
  w7r,
  GFe,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { ot, Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { EM } from "/$bunfs/root/chunk-mf6byc4a.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { xE } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { o, T, M, ce, x, j, I, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ve, Sa, _l } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Aw, vye } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { cF } from "/$bunfs/root/chunk-92yg74mg.js";
import { rIe, zye } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Xg } from "/$bunfs/root/chunk-td9w3nc8.js";
import { iri, hkd, arn, sO, t6, BQr, _kd, kdo } from "/$bunfs/root/chunk-we8hdwty.js";
import { _E, Odo, KL, $1t, HEt, Rdt, xdt, eC } from "/$bunfs/root/chunk-tgngjq0q.js";
import { J_ } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { N9e } from "/$bunfs/root/chunk-x38cttzz.js";
import { r8r } from "/$bunfs/root/chunk-1scpg21h.js";
import { pve } from "/$bunfs/root/chunk-mkxnexwf.js";
import { lLn, ldt, aKe, Bon, jon, pwd, mwd, vDa } from "/$bunfs/root/chunk-n0k9zr9k.js";
import { a$e } from "/$bunfs/root/chunk-8y769kdp.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { randomUUID as qe } from "crypto";
import { readFileSync as We } from "fs";
import { join as $e, resolve as je } from "path";
import { createHash as Fe } from "crypto";
import { constants as Me } from "fs";
import { unlink as Ue, open as He } from "fs/promises";
function HYr(e) {
  return e !== null && e.admitsOnly !== !0;
}
var A = 8,
  ue = 4096,
  Ne = ".stamp.json",
  pe = f(() =>
    u({
      v: x(1),
      identity: o().regex(/^[0-9a-f]{64}$/),
      kind: j(["org", "key", "wif", "token"]),
      sha: o().min(1).max(128),
      confirmed_at: T().int().nonnegative(),
      hipaa_seen: I(o().regex(/^[0-9a-f]{64}$/))
        .max(A)
        .default([]),
      hipaa_seen_incomplete: M().optional(),
      hipaa_ruled_out: I(o().regex(/^[0-9a-f]{64}$/))
        .max(A)
        .optional(),
    }),
  );
function btn(e) {
  return `${e}${Ne}`;
}
function lve(e) {
  return Fe("sha256").update(e.descriptor).digest("hex");
}
function dve(e) {
  return Qe(e).slice(0, 32);
}
var fe = { seen: [], incomplete: !1, ruledOut: [] };
function P6o(e) {
  return {
    seen: e.hipaa_seen,
    incomplete: e.hipaa_seen_incomplete === !0,
    ruledOut: e.hipaa_ruled_out ?? [],
  };
}
function VXs(e, n) {
  switch (e.kind) {
    case "ok":
      return P6o(e.stamp);
    case "absent":
      return n;
    case "unusable":
      return { seen: n.seen, incomplete: !0, ruledOut: [] };
  }
}
function he(e) {
  return e.incomplete ? { hipaa_seen_incomplete: !0, hipaa_ruled_out: e.ruledOut.slice(-A) } : {};
}
function me(e, n, i) {
  if (e === null || e.sha !== i) return { kind: "unstamped", hipaaSeen: e?.hipaa_seen ?? [] };
  if (e.identity !== n) return { kind: "foreign", hipaaSeen: e.hipaa_seen };
  return { kind: "match", stamp: e };
}
var Ve = new Set(["EMFILE", "ENFILE", "EAGAIN", "EBUSY", "EINTR"]);
function ye(e) {
  let n = b(e);
  return n !== void 0 && Ve.has(n)
    ? { kind: "unusable", cause: "io", code: n }
    : { kind: "unusable", cause: "content" };
}
function NYr(e) {
  return e.kind === "unusable" && e.cause === "io";
}
function D(e) {
  let n = bNn(btn(e), ue, { refuseLinkOnWindows: oUe() });
  switch (n.kind) {
    case "absent":
      return { kind: "absent" };
    case "refused":
      return { kind: "unusable", cause: "content" };
    case "error":
      return (
        t(`Policy limits: stamp unreadable (${d(n.error)}); cache reads as unvouched`), ye(n.error)
      );
    case "ok":
      try {
        let i = pe().safeParse(tt(n.text, !1));
        return i.success ? { kind: "ok", stamp: i.data } : { kind: "unusable", cause: "content" };
      } catch {
        return { kind: "unusable", cause: "content" };
      }
  }
}
async function Mkt(e) {
  let n;
  try {
    n = await He(btn(e), Me.O_RDONLY | Lr);
    let i = await n.stat();
    if (!i.isFile() || i.size > ue) return { kind: "unusable", cause: "content" };
    let r = pe().safeParse(tt(await n.readFile({ encoding: "utf-8" }), !1));
    return r.success ? { kind: "ok", stamp: r.data } : { kind: "unusable", cause: "content" };
  } catch (i) {
    return q(i) ? { kind: "absent" } : ye(i);
  } finally {
    await n?.close().catch(() => {});
  }
}
function KAa({
  principal: e,
  bodySha: n,
  confirmedAt: i,
  bodyTaints: r,
  previous: l,
  authority: p,
}) {
  let c = lve(e),
    g = r.includes("hipaa"),
    h,
    m;
  if (p === "prior_evidence" && !g) (h = l.seen.slice()), (m = l.ruledOut.slice());
  else if (((h = l.seen.filter((P) => P !== c)), (m = l.ruledOut.filter((P) => P !== c)), g))
    h.push(c);
  else if (l.incomplete) m.push(c);
  let O = h.length > A;
  return {
    v: 1,
    identity: c,
    kind: e.kind,
    sha: n,
    confirmed_at: i,
    hipaa_seen: h.slice(-A),
    ...he({ ...l, incomplete: l.incomplete || O, ruledOut: m }),
  };
}
var Be = "0".repeat(64);
function Bud(e) {
  return {
    v: 1,
    identity: Be,
    kind: "token",
    sha: "none",
    confirmed_at: 0,
    hipaa_seen: e.seen.slice(-A),
    ...he(e),
  };
}
async function qXs(e, n) {
  await Po(btn(e), y(n), 384);
}
async function YXs(e, n) {
  try {
    await qXs(e, n);
  } catch (i) {
    t(`Policy limits: failed to write the cache stamp - ${d(i)}`);
  }
}
async function jud(e) {
  try {
    await Ue(btn(e));
  } catch (n) {
    if (!q(n)) t(`Policy limits: failed to remove the cache stamp - ${d(n)}`);
  }
}
class ge {
  notice = null;
  changed = ze();
  replaceNotice(e) {
    if (this.notice === e) return;
    if (this.notice && e && this.notice.text === e.text && this.notice.url === e.url) return;
    (this.notice = e), this.changed.emit(this.notice);
  }
}
var Ke = new W(() => new ge());
function L() {
  return Ke.of(F().host);
}
function Se(e) {
  L().replaceNotice(e);
}
function TIn() {
  return L().notice;
}
function Wud(e) {
  return L().changed.subscribe(e);
}
var VAa = { subscribe: (e) => L().changed.subscribe(e), getSnapshot: TIn };
function uFe(e) {
  return /[\u0000-\u001f\u007f-\u009f]/.test(e) || N9e(e);
}
function z(e) {
  let n = ne(xE(e, "").toLowerCase(), 64).trim();
  return /^[a-z0-9_-]+$/.test(n) ? n : "";
}
var AIn = 16;
function yso(e) {
  let n =
    typeof e === "object" && e !== null && "compliance_taints" in e ? e.compliance_taints : void 0;
  if (!Array.isArray(n)) return 0;
  let i = U(n, (l) => typeof l !== "string" || z(l) === ""),
    r = C(
      n
        .filter((l) => typeof l === "string")
        .map(z)
        .filter((l) => l.length > 0),
    );
  return i + Math.max(0, r.length - AIn);
}
var _so = f(() =>
    u({
      restrictions: Te(o(), u({ allowed: M() })),
      compliance_taints: I(ce())
        .default([])
        .transform((e, n) => {
          let i = C(
            e
              .filter((r) => typeof r === "string")
              .map(z)
              .filter((r) => r.length > 0),
          ).slice(0, AIn);
          if (e.length > 0 && i.length === 0)
            n.addIssue({
              code: "custom",
              message: "compliance_taints had entries but none were well-formed regime names",
            });
          return i;
        }),
      monitoring_notice: u({
        text: o()
          .max(500)
          .transform((e) => xE(e, "", { keepEmojiJoiners: !0 })),
        url: o()
          .max(2048)
          .url()
          .startsWith("https://")
          .refine((e) => !uFe(e))
          .nullish()
          .catch(null),
      })
        .nullable()
        .default(null)
        .catch(null),
      defaults: Te(o(), ce()).default({}).catch({}),
      core_skills: I(o().max(128)).max(256).optional().catch([]),
      computer_use_apps: ce().optional(),
      artifact_create_notice: u({
        text: o()
          .transform((e) =>
            xE(ne(e, 500), " ", { keepEmojiJoiners: !0 }).replace(/\s+/g, " ").trim(),
          )
          .pipe(o().min(1)),
      })
        .nullish()
        .catch({ text: "Your organization requires a person to approve each new artifact." }),
      upcoming_minimum_version: u({
        claude_code: o().regex(/^[0-9]{1,6}\.[0-9]{1,6}\.[0-9]{1,6}$/),
        date: o().regex(/^20[0-9]{2}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/),
      })
        .nullish()
        .catch(null),
    }),
  ),
  ktn = { restrictions: {}, compliance_taints: [], monitoring_notice: null, defaults: {} };
var XXs = "policy-limits.json",
  Ye = 604800000,
  Ge = 5000,
  _e = 256,
  Ae = { kind: "absent" },
  JXs = 30000;
function QXs() {
  return Zns() ? Ae : D(HB());
}
function ZXs(e) {
  return e.kind === "absent" && !Zns() ? D(HB()) : e;
}
class Gud {
  sessionCache = null;
  lastFetchOutcome = null;
  feedbackRefusal = null;
  settledWithoutVerdictFor = null;
  failOpenVerdict = !1;
  sessionFromServerFetch = !1;
  startedCold = void 0;
  coldWhileUndecided = !1;
  lastServedCoreSkills = null;
  verdictEnvBearerDigest = null;
  diskAdoptionSuppressed = !1;
  diskAdoptionEpoch = 0;
  storageV5 = void 0;
  lastStampVerdict = "none";
  storedCopyTrust = "not_asked";
  lastStampMatchedIdentity = null;
  hipaaEvidence = fe;
  hipaaSeenUnreadable = !1;
  diskBodyChecksum = null;
  diskConfirmedAtMs = null;
  sessionBodyReceivedAtMs = null;
  diskRefusedAtMs = null;
  hipaaEvidenceLoaded = !1;
  hintedTaints = [];
  hintedDeniedKeys = [];
  hintedEnforcedKeys = [];
  sessionAttributed = !1;
  attributedBearerDigest = null;
  attributedPrincipalIdentity = null;
  fetchedBearerDigest = null;
  unnamedStampSalt = qe();
  tunnelEpochHeard = void 0;
  sessionVerdictDisowned = !1;
  principalRung = "none";
  evidenceRereadForBearer = void 0;
  wifRecordedOrg = void 0;
  wifAccountDiverged = !1;
  wifSourceLocation = void 0;
  wifRecordProfile = void 0;
  oauthPrincipalMemo = null;
  storedLoginAccountAtWire = null;
  storedLoginNotedTokenDigest = null;
  sawEndedLoginUnderHipaa = !1;
  machinePinsSignIn = void 0;
  cacheRevision = 0;
  verdictChanged = ze();
  heldStartSignal = ze();
  replaceSessionCache(e, n = !1, i = !1) {
    if (
      ((this.failOpenVerdict =
        e !== null && (n || (this.failOpenVerdict && (i || e === this.sessionCache)))),
      (this.sessionCache = e),
      e?.core_skills !== void 0)
    )
      this.lastServedCoreSkills = this.sessionFromServerFetch
        ? e.core_skills
        : this.narrowedServedList(e.core_skills);
    if (!i) this.verdictEnvBearerDigest = null;
    if (e === null)
      (this.startedCold = void 0),
        (this.coldWhileUndecided = vtn()),
        (this.sessionAttributed = !1),
        (this.attributedBearerDigest = null),
        (this.attributedPrincipalIdentity = null),
        (this.sessionVerdictDisowned = !1),
        (this.evidenceRereadForBearer = void 0);
    this.cacheRevision++;
    let r = iri(this.effectiveTaints());
    if ((Se(e?.monitoring_notice ?? null), r)) J3();
    this.emitVerdictChanged();
  }
  effectiveTaints(e = this.sessionCache?.compliance_taints ?? []) {
    return this.hintedTaints.length === 0 ? e : C([...this.hintedTaints, ...e]).slice(0, AIn);
  }
  dropHintedTaints() {
    if (
      this.hintedTaints.length === 0 &&
      this.hintedDeniedKeys.length === 0 &&
      this.hintedEnforcedKeys.length === 0
    )
      return;
    if (
      ((this.hintedTaints = []),
      (this.hintedDeniedKeys = []),
      (this.hintedEnforcedKeys = []),
      this.cacheRevision++,
      iri(this.effectiveTaints()))
    )
      J3();
    this.emitVerdictChanged();
  }
  hintFromRefusedBody(e) {
    if (this.sessionCache !== null && this.sessionAttributed) return;
    let n = e.compliance_taints.filter(xe),
      i = C([...this.hintedTaints, ...n]),
      r = Object.entries(e.restrictions)
        .filter(([h, m]) => m?.allowed === !1 && !J(h))
        .map(([h]) => h),
      l = C([...this.hintedDeniedKeys, ...r]).slice(0, _e),
      p = Object.entries(e.restrictions)
        .filter(([h, m]) => m?.allowed === !0 && J(h))
        .map(([h]) => h),
      c = C([...this.hintedEnforcedKeys, ...p]).slice(0, _e),
      g = !1;
    if (e.core_skills !== void 0) {
      let h = this.narrowedServedList(e.core_skills);
      if (
        this.lastServedCoreSkills === null ||
        h.join(`
`) !==
          this.lastServedCoreSkills.join(`
`)
      )
        (this.lastServedCoreSkills = h), (g = !0);
    }
    if (
      !g &&
      i.length === this.hintedTaints.length &&
      l.length === this.hintedDeniedKeys.length &&
      c.length === this.hintedEnforcedKeys.length
    )
      return;
    if (
      ((this.hintedTaints = i),
      (this.hintedDeniedKeys = l),
      (this.hintedEnforcedKeys = c),
      this.cacheRevision++,
      iri(this.effectiveTaints()))
    )
      J3();
    this.emitVerdictChanged();
  }
  narrowedServedList(e) {
    let n = new Set(this.lastServedCoreSkills ?? r8r);
    return e.filter((i) => n.has(i));
  }
  emitVerdictChanged() {
    try {
      this.heldStartSignal.emit();
    } catch (e) {
      t(`Policy limits: a held-start listener threw: ${d(e)}`, { level: "error" });
    }
    if (Lae()) return;
    try {
      this.verdictChanged.emit();
    } catch (e) {
      t(`Policy limits: a verdict-change listener threw: ${d(e)}`, { level: "error" });
    }
  }
}
var EFd = new W(() => new Gud());
function a() {
  return EFd.of(F().host);
}
function O6o(e) {
  let n = a();
  if (((n.sessionFromServerFetch = e !== null), e === null)) n.sessionBodyReceivedAtMs = null;
  else n.startedCold = !1;
  n.replaceSessionCache(e);
}
function qAa(e) {
  a().sessionBodyReceivedAtMs = e;
}
function YAa() {
  return a().sessionBodyReceivedAtMs;
}
function FYr(e) {
  let n = a();
  (n.sessionFromServerFetch = !1), n.replaceSessionCache(e);
}
function eJs(e) {
  a().verdictEnvBearerDigest = e;
}
function Fat() {
  let e = a().verdictEnvBearerDigest;
  if (e === null) return null;
  let n = Qm();
  if (gfo() || !n || vvt({ anthropicAuthEnabled: ya(), oauthScopes: fo()?.scopes }) || Pv() != null)
    return "gone";
  return dve(n) === e ? "same" : "replaced";
}
function XAa() {
  let e = a();
  (e.sessionFromServerFetch = !1),
    (e.sessionBodyReceivedAtMs = null),
    e.replaceSessionCache(ktn, !0);
}
function Sso(e) {
  let n = a(),
    i = n.sessionCache !== null;
  if (!i)
    (n.sessionFromServerFetch = !1),
      (n.sessionAttributed = n.lastStampVerdict === "match"),
      (n.attributedBearerDigest = n.sessionAttributed ? kso() : null),
      (n.attributedPrincipalIdentity = n.sessionAttributed ? n.lastStampMatchedIdentity : null),
      (n.sessionVerdictDisowned = n.lastStampVerdict === "disabled"),
      (n.evidenceRereadForBearer = void 0),
      (n.sessionBodyReceivedAtMs = null);
  n.replaceSessionCache(e, !1, i);
}
function JAa(e) {
  if (hkd(e)) J3();
}
function tJs(e, n, i = !0) {
  let r = a();
  if (((r.lastFetchOutcome = e), e === null || e.success)) r.settledWithoutVerdictFor = null;
  else if (!e.retrying && (i || !nJs(e))) {
    let l =
      e.errorCode === "network_error" ||
      e.errorCode === "timeout" ||
      (e.errorCode === "request_failed" &&
        e.httpStatus !== null &&
        (e.httpStatus === 404 || e.httpStatus >= 500));
    r.settledWithoutVerdictFor = l ? (n ?? CIn() ?? "") : null;
  }
  r.cacheRevision++, r.emitVerdictChanged();
}
function nJs(e) {
  return (
    e.errorCode === "network_error" ||
    e.errorCode === "timeout" ||
    (e.errorCode === "request_failed" &&
      (e.httpStatus === null || e.httpStatus >= 500 || (e.httpStatus >= 400 && !Uoe(e.httpStatus))))
  );
}
function cve() {
  return a().lastFetchOutcome;
}
function QAa() {
  a().storageV5 = void 0;
}
function D9e() {
  return jj() !== void 0 || K();
}
function vtn() {
  return J_() !== "none";
}
function $Yr() {
  return D9e() || a().diskAdoptionSuppressed;
}
function Bj() {
  return a().sessionCache;
}
function I6o() {
  let e = a();
  (e.diskAdoptionSuppressed = !0), e.diskAdoptionEpoch++;
}
function Etn() {
  return a().diskAdoptionEpoch;
}
function UYr() {
  a().diskAdoptionSuppressed = !1;
}
function BYr() {
  return a().diskAdoptionSuppressed;
}
function wso() {
  return a().cacheRevision;
}
function ZAa() {
  return Lae() ? -1 : wso();
}
function P$(e) {
  return a().verdictChanged.subscribe(e);
}
function YO(e) {
  return a().heldStartSignal.subscribe(e);
}
function HB() {
  return $e(ot(), XXs);
}
function jj() {
  return dvt();
}
function ke() {
  if (cF()) return !0;
  let e = a();
  if (e.machinePinsSignIn !== void 0) return e.machinePinsSignIn;
  let n = zye();
  if (rIe()) e.machinePinsSignIn = n;
  return n;
}
function eCa() {
  a().machinePinsSignIn = void 0;
}
var M6o = new Set([
  "prosumer_oauth",
  "third_party_provider",
  "custom_base_url",
  "hybrid_credential_set_aside",
]);
function nUt(e = {}) {
  if (ve() !== "firstParty") return "third_party_provider";
  if (!e.skipBaseUrlCheck && !jj() && !Sa()) return "custom_base_url";
  return;
}
function W_() {
  return cT() === void 0;
}
function cT(e = {}) {
  let n = nUt(e);
  if (n !== void 0) return n;
  if ($S()) return "hybrid_credential_set_aside";
  if (jj()) return;
  try {
    let { key: l } = fT(() => L$({ skipRetrievingKeyFromApiKeyHelper: !0 }));
    if (l) return;
  } catch {}
  if (fT(ja)) return;
  if (Zio() && !gfo()) return;
  let i = fo();
  if (!i?.accessToken) return "no_auth";
  if (!i.scopes?.includes(EM)) return "oauth_no_inference_scope";
  let r = w7r(i.subscriptionType ?? null, UZs(i));
  if (r === null) return;
  if (r !== "enterprise" && r !== "team") return ke() ? void 0 : "prosumer_oauth";
  return;
}
function bso() {
  let e = a();
  if (ae() && e.storageV5 !== void 0 && e.sessionCache) return e.sessionCache;
  if ($Yr()) return a().sessionCache;
  if (e.diskRefusedAtMs !== null && Date.now() - e.diskRefusedAtMs < Ge) return k(e);
  let n = QXs();
  if (!e.hipaaEvidenceLoaded && !Zns()) w(n);
  e.storedCopyTrust = "not_asked";
  let i;
  try {
    i = GYr(We(HB(), "utf-8"));
  } catch {
    return k(e);
  }
  if (i === null) return k(e);
  try {
    return oJs(i, ZXs(n)) ?? k(e);
  } catch (r) {
    return (
      t(`Policy limits: cache admission failed (${d(r)}); cold start`, { level: "error" }), k(e)
    );
  }
}
function k(e) {
  if (e.sessionCache === null && vtn()) e.startedCold ??= !0;
  return null;
}
function oJs(e, n) {
  let i = a();
  if (vtn() && (i.startedCold ?? i.coldWhileUndecided))
    return (
      (i.lastStampVerdict = "cold_start_hold"),
      (i.lastStampMatchedIdentity = null),
      (i.diskBodyChecksum = null),
      (i.diskConfirmedAtMs = null),
      (i.diskRefusedAtMs = Date.now()),
      i.hintFromRefusedBody(e),
      t(
        "Policy limits: not adopting the stored policy file until this hosted process's own fetch answers. What the file denies still applies.",
      ),
      null
    );
  if (Zns())
    return (
      (i.lastStampVerdict = "disabled"),
      (i.lastStampMatchedIdentity = null),
      (i.diskConfirmedAtMs = null),
      (i.diskRefusedAtMs = null),
      Y(e, void 0)
    );
  let r = xW(Ttn(e));
  if ((w(n), n.kind === "absent"))
    return (
      (i.lastStampVerdict = "legacy"),
      (i.lastStampMatchedIdentity = null),
      (i.diskBodyChecksum = r),
      (i.diskConfirmedAtMs = null),
      (i.diskRefusedAtMs = null),
      Y(e, r)
    );
  let l = n.kind === "ok" ? n.stamp : null,
    p = NQ(),
    c = p === null ? "" : lve(p),
    g = me(l, c, r);
  switch (((i.lastStampMatchedIdentity = null), g.kind)) {
    case "match":
      (i.lastStampVerdict = "match"),
        (i.lastStampMatchedIdentity = c),
        (i.diskBodyChecksum = r),
        (i.diskConfirmedAtMs = g.stamp.confirmed_at),
        (i.diskRefusedAtMs = null);
      let h = Y(e, r);
      if (h !== null) i.dropHintedTaints();
      return h;
    case "unstamped":
      return (
        (i.lastStampVerdict = "torn"),
        (i.diskBodyChecksum = null),
        (i.diskConfirmedAtMs = null),
        (i.diskRefusedAtMs = Date.now()),
        i.hintFromRefusedBody(e),
        t(
          "Policy limits: the cache stamp does not vouch for the cached body; cold start (its compliance taints and explicit denials still deny)",
        ),
        null
      );
    case "foreign":
      return (
        (i.lastStampVerdict = "foreign"),
        (i.diskBodyChecksum = null),
        (i.diskConfirmedAtMs = null),
        (i.diskRefusedAtMs = Date.now()),
        i.hintFromRefusedBody(e),
        t(
          "Policy limits: the cache was written under another credential's identity; cold start (its compliance taints and explicit denials still deny until this credential's verdict lands)",
        ),
        null
      );
  }
}
function Y(e, n) {
  let i = a();
  if (!oUe()) return ((i.storedCopyTrust = "not_asked"), e);
  let r, l;
  try {
    l = { orgs: pve() };
  } catch (p) {
    t(`Policy limits: the admin organization pin is not known: ${d(p)}`), (l = void 0);
  }
  if (l === void 0) r = "org_pin_unknown";
  else
    try {
      let p = aWt({
        kind: "policy-limits",
        cachePath: HB(),
        body: Ttn(e),
        bodySha: n ?? xW(Ttn(e)),
        account: Cd(),
        pinnedOrgs: l.orgs,
        nowMs: Date.now(),
        roots: eX(),
      });
      if (p.trusted) return ((i.storedCopyTrust = p), e);
      r = p.reason;
    } catch (p) {
      t(`Policy limits: the gate on a stored copy failed: ${d(p)}`, { level: "error" }),
        (r = "error");
    }
  return (
    (i.storedCopyTrust = { trusted: !1, reason: r }),
    (i.diskBodyChecksum = null),
    (i.diskConfirmedAtMs = null),
    (i.diskRefusedAtMs = Date.now()),
    i.hintFromRefusedBody(e),
    t(
      `Policy limits: the stored copy is not trusted at rest (${r}); cold start (its compliance taints and explicit denials still deny)`,
    ),
    null
  );
}
function NQ() {
  let e = a();
  if (((e.principalRung = "none"), jj() !== void 0)) return ((e.principalRung = "tunnel"), null);
  let n = null,
    i = "none";
  try {
    ({ key: n, source: i } = fT(L$));
  } catch {}
  if (!n && fT(ja)) {
    if (((e.principalRung = "wif"), e.wifAccountDiverged)) return null;
    let r = _E(),
      l = s.ANTHROPIC_PROFILE,
      p;
    try {
      if (
        ((p =
          (r === "env-quad"
            ? s.ANTHROPIC_ORGANIZATION_ID?.trim()
            : KL()?.organizationUuid?.trim()) || ""),
        e.wifSourceLocation === void 0)
      ) {
        if (r === "profile-implicit") {
          let m = eC();
          e.wifRecordProfile = m === null ? void 0 : Rdt(m);
        } else if (r === "profile-explicit") e.wifRecordProfile = l;
        e.wifSourceLocation = Z(r);
      }
    } catch (m) {
      return (
        t(
          `Policy limits: WIF profile unreadable (${d(m)}); its policy verdicts are session-only until restart`,
        ),
        (e.wifAccountDiverged = !0),
        null
      );
    }
    if (e.wifRecordedOrg === void 0) e.wifRecordedOrg = p.toLowerCase() || null;
    else if (e.wifRecordedOrg !== (p.toLowerCase() || null))
      return (
        t(
          "Policy limits: the WIF source now records a different organization than the one this process derived its principal from; its policy verdicts are session-only until restart",
        ),
        (e.wifAccountDiverged = !0),
        null
      );
    if (!p) return null;
    let c = r === "env-quad" ? null : eC(),
      g = r === "env-quad" ? Z("env-quad") : l ? Q(c, l) : void 0;
    if (
      (r === "profile-implicit" && l !== void 0 && l !== e.wifRecordProfile) ||
      (r === "profile-explicit" && (l === void 0 || l !== e.wifRecordProfile)) ||
      (g !== void 0 && g !== e.wifSourceLocation) ||
      (g === void 0 &&
        r !== "env-quad" &&
        e.wifSourceLocation !== void 0 &&
        (c === null ? e.wifSourceLocation !== "" : !e.wifSourceLocation.startsWith(Q(c, ""))))
    )
      return (
        t(
          "Policy limits: the environment now selects a different WIF source than the one this process derived its principal from; its policy verdicts are session-only until restart",
        ),
        (e.wifAccountDiverged = !0),
        null
      );
    let h = ct(p);
    if (h) return v(h);
    return {
      kind: "wif",
      descriptor: `wif:${dve([e.wifSourceLocation, p.toLowerCase()].join("\x00"))}`,
    };
  }
  if (Rt()) {
    let r = fo()?.accessToken;
    if (r) return ((e.principalRung = "oauth"), Je(r));
  }
  if (i === "apiKeyHelper") return ((e.principalRung = "helper"), null);
  if (n) return ((e.principalRung = "key"), Ie(n));
  return null;
}
function tCa() {
  let e = a();
  if (e.wifAccountDiverged || fT(Pv) || !fT(ja)) return;
  let n;
  try {
    n = e.wifSourceLocation !== void 0 && Z(_E()) !== e.wifSourceLocation;
  } catch (r) {
    t(
      `Policy limits: WIF profile selection unreadable (${d(r)}); its policy verdicts are session-only until restart`,
    ),
      (e.wifAccountDiverged = !0);
    return;
  }
  if (n) {
    (e.wifAccountDiverged = !0),
      t(
        "Policy limits: the active WIF source moved since this process derived its principal; its policy verdicts are session-only until restart",
      );
    return;
  }
  let i;
  try {
    if (_E() === "env-quad") i = s.ANTHROPIC_ORGANIZATION_ID?.trim().toLowerCase() || null;
    else Odo(), (i = KL()?.organizationUuid?.trim().toLowerCase() ?? null);
  } catch (r) {
    t(
      `Policy limits: WIF account record unreadable (${d(r)}); its policy verdicts are session-only until restart`,
    ),
      (e.wifAccountDiverged = !0);
    return;
  }
  if (e.wifRecordedOrg === void 0) e.wifRecordedOrg = i;
  else if (e.wifRecordedOrg !== i)
    (e.wifAccountDiverged = !0),
      t(
        "Policy limits: the WIF profile now records a different organization than the one this process derived its principal from; its policy verdicts are session-only until restart",
      );
}
function Gqd() {
  let e = a();
  try {
    if (fT(Pv) || !fT(ja) || _E() === "env-quad") return "not_in_use";
    let n = eC(),
      i = n === null ? void 0 : $1t(n, e.wifRecordProfile ?? xdt(n));
    if (i === void 0) return "unreadable";
    let r = Pe(KL()),
      l = e.wifRecordedOrg === void 0 ? r : e.wifRecordedOrg;
    if (Pe(i) !== l) return "moved";
    return r === l ? "same" : "memory_differs";
  } catch {
    return "unreadable";
  }
}
function Pe(e) {
  let n = e?.organizationUuid;
  return typeof n === "string" ? n.trim().toLowerCase() || null : null;
}
async function rJs(e, n) {
  let i = fo()?.accessToken;
  if (!i) return;
  let r = a(),
    l = await iw(n);
  if (l !== "store") {
    if (l !== "none") r.storedLoginNotedTokenDigest = dve(i);
    return;
  }
  let p = await Vxa(e),
    c = fo()?.accessToken;
  if (!c) return;
  (r.storedLoginNotedTokenDigest = dve(c)),
    (r.storedLoginAccountAtWire = { tokenDigest: dve(c), organizationUuid: c === i ? p : null });
}
function jYr() {
  let e = fo()?.accessToken;
  if (!e) return !1;
  let n = a(),
    i = dve(e);
  if (n.storedLoginNotedTokenDigest !== i) return !0;
  if (Re() !== null) return !1;
  let r = n.storedLoginAccountAtWire;
  return (
    r !== null && r.tokenDigest === i && r.organizationUuid !== (ct(Cd()?.organizationUuid) ?? null)
  );
}
function Re() {
  return qce() ? ct(fo()?.organizationUuid) : null;
}
function Je(e) {
  let n = a(),
    i = Cd(),
    r = ct(s.CLAUDE_CODE_ORGANIZATION_UUID),
    l = dve(e),
    p = Re(),
    c = ct(i?.organizationUuid),
    g = p === null && c !== null && qce() && V_() && Aso(c),
    h = n.storedLoginAccountAtWire,
    m = h !== null && h.tokenDigest === l ? h.organizationUuid : void 0,
    O = [
      l,
      r ?? "",
      p ?? (g ? "personal" : ""),
      i?.organizationUuid ?? "",
      m === void 0 ? "" : `fresh:${m ?? "-"}`,
      s.CLAUDE_CODE_OAUTH_TOKEN ? "env" : "",
    ].join("|"),
    P = n.oauthPrincipalMemo;
  if (P?.key === O && (P.expiresAtMs === null || Date.now() < P.expiresAtMs)) return P.principal;
  let S = { kind: "token", descriptor: `token:${l}` },
    de = !1,
    V = QO();
  switch (V) {
    case "store": {
      if (p !== null) S = v(p);
      else if (m !== void 0 && m !== c)
        S = { kind: "token", descriptor: `token:${l}`, unclassified: !0 };
      else if (c && !g) S = v(c);
      else S = { kind: "token", descriptor: `token:${l}`, storedLoginOrgless: !0 };
      break;
    }
    case "env":
    case "fd":
      if (V === "fd" && AM() && !Pc()) {
        let B = ct(hnr()),
          De = ct(i?.organizationUuid);
        (S =
          B !== null && B.toLowerCase() === De?.toLowerCase() ? { ...v(B), admitsOnly: !0 } : null),
          (de = !0);
      } else if (r) S = { ...v(r), bearerDigest: l };
      break;
    case "none":
      S = { kind: "token", descriptor: `token:${l}`, unclassified: !0 };
      break;
  }
  return (
    (n.oauthPrincipalMemo = {
      key: O,
      principal: S,
      daemonSnapshotWorker: de,
      expiresAtMs: V === "none" || S === null ? Date.now() + JXs : null,
    }),
    S
  );
}
function v(e) {
  return { kind: "org", descriptor: `org:${e.toLowerCase()}` };
}
function Ie(e) {
  return { kind: "key", descriptor: `key:${dve(e)}` };
}
function sJs(e, n = null) {
  let i = a();
  (i.sessionAttributed = !0), (i.fetchedBearerDigest = n), (i.attributedBearerDigest = kso());
  try {
    i.attributedPrincipalIdentity = CIn() ?? e ?? Oe();
  } catch (r) {
    t(`Policy limits: principal unreadable at attribution (${d(r)})`, { level: "error" }),
      (i.attributedPrincipalIdentity = kdo);
  }
  (i.sessionVerdictDisowned = !1),
    (i.evidenceRereadForBearer = void 0),
    (i.hintedTaints = []),
    (i.hintedDeniedKeys = []),
    (i.hintedEnforcedKeys = []);
}
function ee() {
  let e = fo()?.accessToken;
  return e ? dve(e) : null;
}
function kso() {
  let e = a();
  try {
    NQ();
  } catch {
    return null;
  }
  return e.principalRung === "oauth" ? ee() : null;
}
function vso() {
  let e = a(),
    n = !e.sessionVerdictDisowned;
  if (
    ((e.sessionAttributed = !1),
    (e.attributedBearerDigest = null),
    (e.attributedPrincipalIdentity = null),
    (e.sessionVerdictDisowned = !0),
    (e.evidenceRereadForBearer = void 0),
    n)
  )
    e.cacheRevision++, e.emitVerdictChanged();
}
function CIn() {
  let e = NQ();
  return e === null ? null : lve(e);
}
function iJs() {
  let e = a().storedCopyTrust;
  return e === "not_asked" ? e : oAt(e);
}
function nCa() {
  return rAt(a().storedCopyTrust);
}
function WYr() {
  return a().lastStampVerdict;
}
function oCa() {
  return a().lastStampMatchedIdentity;
}
function Eso() {
  let e = a();
  if (!e.hipaaEvidenceLoaded) w(we());
  return e.hipaaEvidence;
}
function w(e) {
  let n = a();
  if (((n.hipaaEvidenceLoaded = !NYr(e)), e.kind === "ok")) n.hipaaEvidence = P6o(e.stamp);
  else if (e.kind === "unusable" && !NYr(e)) n.hipaaSeenUnreadable = !0;
}
function we() {
  return D9e() ? Ae : D(HB());
}
function D6o() {
  return a().hipaaEvidence;
}
function rCa() {
  let e;
  try {
    e = NQ();
  } catch (n) {
    t(
      `Policy limits: principal unreadable for the evidence tier (${d(n)}); judged on the machine's evidence`,
      { level: "error" },
    ),
      (e = { kind: "token", descriptor: "token:unreadable", unclassified: !0 });
  }
  if (e === null || e.admitsOnly === !0) {
    let n = a().oauthPrincipalMemo;
    if (e === null && (!n?.daemonSnapshotWorker || n.principal !== null)) return !1;
    let i = Eso();
    return i.seen.length > 0 || i.incomplete;
  }
  return G(e);
}
function G(e) {
  let n = Eso();
  if (te(e)) {
    let r = e.storedLoginOrgless === !0 && e.unclassified !== !0 && n.ruledOut.includes(lve(e));
    return n.seen.length > 0 || (n.incomplete && !r);
  }
  let i = lve(e);
  return n.seen.includes(i) || (n.incomplete && !n.ruledOut.includes(i));
}
function TFd() {
  let e = a();
  return (
    (e.sawEndedLoginUnderHipaa ||= oBt() && be() && (ya() || Xg(ya))),
    e.sawEndedLoginUnderHipaa || (kD() !== void 0 && be())
  );
}
function be() {
  let e = Zin(R2e)?.key;
  if (e !== void 0 && G(Ie(e))) return !0;
  let n = Cd();
  if (n === void 0) return !1;
  let i = ct(n.organizationUuid);
  return G(i === null ? { kind: "token", descriptor: "token:set-aside", unclassified: !0 } : v(i));
}
function te(e) {
  return e.unclassified === !0 || e.storedLoginOrgless === !0;
}
function aJs(e, n, i) {
  let r = a();
  (r.diskBodyChecksum = e),
    (r.diskConfirmedAtMs = i),
    (r.hipaaEvidence = n),
    (r.hipaaEvidenceLoaded = !0),
    (r.diskRefusedAtMs = null);
}
function oUt(e) {
  let n = a(),
    { hipaaEvidence: i, hipaaSeenUnreadable: r } = n;
  if ((w(e), r !== n.hipaaSeenUnreadable || !Xe(i, n.hipaaEvidence)))
    n.cacheRevision++, n.emitVerdictChanged();
}
var AFd = "tengu_humble_pond";
function qce() {
  return Eso().seen.length > 0 && Ir(AFd, !0);
}
async function sCa() {
  if (D9e()) return;
  let e = await Mkt(HB()),
    n = qce();
  if ((oUt(e), n !== qce())) rz();
}
function Xe(e, n) {
  return (
    e.incomplete === n.incomplete &&
    e.seen.length === n.seen.length &&
    e.seen.every((i, r) => i === n.seen[r]) &&
    e.ruledOut.length === n.ruledOut.length &&
    e.ruledOut.every((i, r) => i === n.ruledOut[r])
  );
}
function iCa() {
  return a().diskBodyChecksum;
}
function aCa() {
  return a().diskConfirmedAtMs;
}
function Tso() {
  let e = a();
  (e.diskBodyChecksum = null),
    (e.diskConfirmedAtMs = null),
    (e.diskRefusedAtMs = null),
    (e.hipaaEvidenceLoaded = !1),
    (e.lastStampVerdict = "none"),
    (e.lastStampMatchedIdentity = null),
    (e.storedCopyTrust = "not_asked"),
    e.dropHintedTaints();
}
function GYr(e) {
  let n = L6o(tt(e, !1));
  return n.success ? n.data : null;
}
var Ee = new WeakMap();
function L6o(e) {
  let n = _so().safeParse(e);
  if (n.success) Ee.set(n.data, e);
  return n;
}
function Ttn(e) {
  return Ee.get(e) ?? e;
}
function lJs(e, n) {
  let i = a();
  if (((i.storageV5 = e), n !== null && i.sessionCache === null && !i.diskAdoptionSuppressed))
    Sso(n);
  else if (n === null) k(i);
}
var lCa = {
  allow_product_feedback: {
    deniedUnder: ["hipaa", "zdr"],
    serverPopulated: !0,
    onCacheMiss: "deny",
    label: "Feedback",
    verb: "is",
    requirementId: "HIPAA-R1",
  },
  allow_web_fetch: {
    deniedUnder: ["hipaa"],
    serverPopulated: !0,
    onCacheMiss: "allow",
    label: "Web fetch",
    verb: "is",
    requirementId: "HIPAA-R3",
  },
  allow_memory_sync: {
    deniedUnder: ["hipaa", "zdr"],
    onCacheMiss: "allow",
    label: "Memory sync",
    verb: "is",
    requirementId: "HIPAA-R5",
    hardBlockUnder: ["hipaa"],
  },
  allow_design_sync: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "allow",
    label: "Design sync",
    verb: "is",
    requirementId: "HIPAA-R9",
  },
  allow_connector_file_downloads: {
    deniedUnder: ["hipaa", "zdr"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "Downloading files from claude.ai connectors",
    verb: "is",
    requirementId: "HIPAA-R114",
  },
  allow_channels: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "Channels",
    verb: "are",
    requirementId: "HIPAA-R71",
  },
  ...{},
  allow_projects_tool: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "hold",
    label: "Projects",
    verb: "are",
    requirementId: "HIPAA-R17",
    hardBlockUnder: ["hipaa"],
  },
  ...{},
  allow_claude_browser_extension: {
    deniedUnder: ["hipaa"],
    serverPopulated: !0,
    onCacheMiss: "allow",
    label: "Claude in Chrome",
    verb: "is",
    denialNamesNoRemedy: !0,
    requirementId: "HIPAA-R34",
  },
  allow_chrome_tab_group_title: {
    deniedUnder: ["hipaa", "zdr"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "Chrome tab group titles",
    verb: "are",
    requirementId: "HIPAA-R113",
  },
  allow_remote_sessions: {
    deniedUnder: ["hipaa"],
    serverPopulated: !0,
    onCacheMiss: "deny",
    label: "Cloud sessions",
    verb: "are",
    requirementId: "HIPAA-R6",
  },
  allow_remote_control: {
    deniedUnder: ["hipaa"],
    serverPopulated: !0,
    onCacheMiss: "deny",
    label: "Remote Control",
    verb: "is",
    requirementId: "HIPAA-R6",
  },
  allow_cobalt_plinth: {
    deniedUnder: ["hipaa", "zdr"],
    serverPopulated: !0,
    onCacheMiss: "deny",
    label: "Artifacts",
    verb: "are",
    requirementId: "HIPAA-R16",
  },
  allow_team_onboarding: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "hold",
    label: "Team onboarding",
    verb: "is",
    requirementId: "HIPAA-R13",
    hardBlockUnder: ["hipaa"],
  },
  allow_error_reporting: {
    deniedUnder: ["hipaa", "zdr", "ldr"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "Error reporting",
    verb: "is",
    requirementId: "HIPAA-R19",
  },
  allow_auto_mode_sibling_docs: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "Repository lookups",
    verb: "are",
    requirementId: "HIPAA-R36",
  },
  allow_repo_visibility_probe: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "hold",
    label: "Repository visibility checks",
    verb: "are",
    requirementId: "HIPAA-R36",
  },
  allow_send_file: {
    deniedUnder: ["hipaa", "zdr"],
    onCacheMiss: "deny",
    label: "File upload",
    verb: "is",
    requirementId: "HIPAA-R37",
  },
  allow_drive_file_references: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "File references for connectors",
    verb: "are",
    requirementId: "HIPAA-R87",
  },
  allow_connector_file_uploads: {
    deniedUnder: ["hipaa", "zdr"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "Sending files to claude.ai connectors",
    verb: "is",
    requirementId: "HIPAA-R103",
  },
  allow_gmail_file_references: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "File references for connectors",
    verb: "are",
    requirementId: "HIPAA-R106",
  },
  allow_m365_file_references: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "File references for connectors",
    verb: "are",
    requirementId: "HIPAA-R176",
  },
  allow_heap_dump: {
    deniedUnder: ["hipaa", "zdr"],
    onCacheMiss: "deny",
    label: "Heap dumps",
    verb: "are",
    requirementId: "HIPAA-R38",
  },
  allow_data_flow: {
    deniedUnder: ["hipaa", "zdr"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "Data flow reporting",
    verb: "is",
    requirementId: "HIPAA-R150",
  },
  allow_plugin_skill_search: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    label: "Plugin and skill search",
    verb: "is",
    requirementId: "HIPAA-R26",
  },
  allow_plugin_directory_search: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "The plugin directory",
    verb: "is",
    requirementId: "HIPAA-R35",
  },
  allow_connector_suggest: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "Connector suggestions",
    verb: "are",
    requirementId: "HIPAA-R43",
  },
  ...{
    allow_mcp_task_worker_wake: {
      deniedUnder: ["hipaa"],
      onCacheMiss: "deny",
      label: "Restarting a worker for a background task",
      verb: "is",
      requirementId: "HIPAA-R57",
    },
  },
  allow_plugin_publish: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "Publishing a plugin from Claude Code",
    verb: "is",
    requirementId: "HIPAA-R72",
  },
  ...{},
  allow_account_skills_sync: {
    deniedUnder: ["hipaa"],
    serverPopulated: !0,
    onCacheMiss: "deny",
    label: "Account skills sync",
    verb: "is",
    requirementId: "HIPAA-R29",
  },
  allow_account_plugins_sync: {
    deniedUnder: ["hipaa"],
    serverPopulated: !0,
    onCacheMiss: "deny",
    label: "Account plugins sync",
    verb: "is",
    requirementId: "HIPAA-R30",
  },
  allow_bundled_skills: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "allow",
    label: "Bundled skills",
    verb: "are",
    requirementId: "HIPAA-R56",
  },
  allow_mycelium: {
    deniedUnder: ["hipaa", "zdr"],
    onCacheMiss: "deny",
    label: "Peer messaging",
    verb: "is",
    requirementId: "HIPAA-R25",
    hardBlockUnder: ["hipaa"],
  },
  ...{},
  ...{},
  allow_usage_transcript_scan: {
    deniedUnder: ["hipaa"],
    transcriptScan: !0,
    onCacheMiss: "deny",
    label: "Usage patterns",
    verb: "are",
    requirementId: "HIPAA-R31",
  },
  allow_skill_doctor_transcript_scan: {
    deniedUnder: ["hipaa"],
    transcriptScan: !0,
    onCacheMiss: "deny",
    label: "Skill token counts",
    verb: "are",
    requirementId: "HIPAA-R32",
  },
  allow_insights: {
    deniedUnder: ["hipaa"],
    transcriptScan: !0,
    onCacheMiss: "deny",
    label: "Insights",
    verb: "are",
    requirementId: "HIPAA-R40",
  },
  allow_stats_transcript_scan: {
    deniedUnder: ["hipaa"],
    transcriptScan: !0,
    onCacheMiss: "deny",
    label: "Usage stats",
    verb: "are",
    requirementId: "HIPAA-R42",
  },
  ...{},
  allow_model_catalog: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "allow",
    label: "The model catalog",
    verb: "is",
    requirementId: "HIPAA-R33",
  },
  allow_container_result_files: {
    deniedUnder: ["hipaa", "zdr"],
    onCacheMiss: "deny",
    label: "Saving large tool results in the tool container",
    verb: "is",
    requirementId: "HIPAA-R53",
  },
  allow_linked_computer: {
    deniedUnder: ["hipaa", "zdr"],
    onCacheMiss: "deny",
    label: "Using a computer linked over Remote Tool Calling from a chat",
    verb: "is",
    requirementId: "HIPAA-R120",
  },
  allow_promo_offers: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    label: "Promotional offers",
    verb: "are",
    requirementId: "HIPAA-R54",
  },
  allow_previous_conversation_pointer: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    label: "Linking a new conversation to the one it replaces",
    verb: "is",
    requirementId: "HIPAA-R58",
  },
  ...{},
  allow_api_auth_warm: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    label: "Warming the API credential cache",
    verb: "is",
    requirementId: "HIPAA-R59",
  },
  allow_cache_keepalive: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    label: "Renewing the prompt cache lifetime",
    verb: "is",
    requirementId: "HIPAA-R65",
  },
  allow_code_host_reads: {
    deniedUnder: ["hipaa"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "Reading a code host's web API with git's saved sign-in",
    verb: "is",
    requirementId: "HIPAA-R311",
  },
  allow_code_review_offer_lookup: {
    deniedUnder: ["hipaa", "zdr"],
    onCacheMiss: "deny",
    onFailOpenVerdict: "deny",
    label: "Looking up a branch's pull request for the VS Code panel's review offer",
    verb: "is",
    requirementId: "HIPAA-R725",
  },
};
function dCa(e) {
  return Object.hasOwn(lCa, e);
}
function rUt(e) {
  return dCa(e) ? lCa[e] : void 0;
}
var Ce = new Set(["hipaa"]);
function CFd(e) {
  return rUt(e)?.serverPopulated === !0 && !gCd();
}
function zud(e) {
  return rUt(e)?.transcriptScan === !0 && !_Cd();
}
function E() {
  return Object.keys(lCa).filter(dCa);
}
function XPe(e) {
  let n = rUt(e);
  return { featureLabel: n?.label ?? e, verb: n?.verb ?? "is" };
}
var Kud = E().flatMap((e) => (rUt(e)?.deniedUnder ?? []).map((n) => [n, e]));
function xe(e) {
  return e !== "ldr" && Kud.some(([n]) => n === e);
}
var RFd = E().flatMap((e) => (rUt(e)?.hardBlockUnder ?? []).map((n) => [n, e])),
  xFd = new Set(E().filter((e) => rUt(e)?.onCacheMiss !== "allow")),
  cCa = new Set(E().filter((e) => rUt(e)?.onCacheMiss === "hold")),
  Vud = new Set(E().filter((e) => rUt(e)?.onFailOpenVerdict === "deny")),
  Ze = new Set(["allow_product_feedback"]),
  ie = new Set(["allow_web_fetch", "allow_design_sync", "allow_channels", ...[]]);
function H6o(e, n) {
  let i = en(e, n);
  return PFd(e, n) || i;
}
function PFd(e, n) {
  if (!ie.has(e) || yCd() || !(n ?? W_())) return !1;
  let i = a();
  if (i.sessionCache !== null && !i.failOpenVerdict && !i.sessionVerdictDisowned) return !1;
  let r;
  try {
    NQ(), (r = i.principalRung);
  } catch {
    return !0;
  }
  if (r === "wif" && Rt()) return !0;
  if (r === "none" && Qm() !== void 0 && gfo()) return !1;
  return r === "oauth" || r === "tunnel" || r === "none";
}
function en(e, n) {
  if (!ie.has(e) || !(n ?? W_()) || eos()) return !1;
  let i = a();
  if (i.sessionCache !== null && i.sessionAttributed) {
    let r = ee();
    if (r !== null && r === i.attributedBearerDigest) return !1;
    if (i.evidenceRereadForBearer !== r)
      (i.evidenceRereadForBearer = r), (i.hipaaEvidenceLoaded = !1);
    let l = Eso();
    if ((l.seen.length === 0 && !l.incomplete) || !nn()) return !1;
  }
  return rCa();
}
function nn() {
  try {
    let e = NQ();
    return e !== null && te(e);
  } catch {
    return !0;
  }
}
function Pn(e) {
  return !H(e) && !oe(e) && re(e);
}
function uCa(e) {
  let n = rUt(e);
  if (ie.has(e) || e === "allow_product_feedback" || n?.transcriptScan === !0) return;
  if (nUt() !== void 0) return re(e);
  let i = a(),
    r = i.failOpenVerdict ? null : i.sessionCache;
  if (r === null) return;
  if (n?.serverPopulated !== !0 || r.restrictions[e]) return !se(e, r);
  return i.hintedDeniedKeys.includes(e) ||
    R(e, [...BQr(), ...i.hintedTaints, ...r.compliance_taints])
    ? void 0
    : !0;
}
function H(e) {
  return !1;
}
function fCa(e) {
  return oe(e) && re(e);
}
function re(e) {
  let n = W_(),
    i = Lx(n);
  if (zud(e)) {
    let r = i?.restrictions[e];
    if (r) return r.allowed;
    return !((n || W_()) && a().hintedDeniedKeys.includes(e));
  }
  if (!i) {
    if (xFd.has(e)) {
      if ((n || W_()) && !(cCa.has(e) && Lkt() && !sUt())) return !1;
      if (Ze.has(e) && gt() && !(e === "allow_product_feedback" && GFe())) return !1;
    }
    if (R(e, BQr())) return !1;
    if (H6o(e, n || void 0)) return !1;
    let r = a();
    if (r.hintedDeniedKeys.length === 0 && r.hintedTaints.length === 0) return !0;
    if (!(n || W_())) return !0;
    if (r.hintedDeniedKeys.includes(e)) return !1;
    return Atn({ restrictions: {}, compliance_taints: [] }, e, r.hintedTaints);
  }
  if (cCa.has(e) && Ev() && !(Lkt() && !sUt())) return !1;
  if (Vud.has(e) && Ev()) return !1;
  if (H6o(e, n || void 0)) return !1;
  return !se(e, i);
}
function oe(e) {
  if (e !== "allow_product_feedback") return !1;
  let n = a(),
    i = n.feedbackRefusal;
  if (i === null || ve() !== "firstParty") return !1;
  if (n.sessionFromServerFetch && n.sessionCache?.restrictions[e]?.allowed === !0) return !1;
  let r = Date.now() - i.at;
  return r >= 0 && r < Ye && i.principal === Dkt();
}
function Dkt() {
  try {
    return CIn();
  } catch (e) {
    return (
      t(`Policy limits: no principal for the feedback refusal: ${d(e)}`, { level: "error" }), null
    );
  }
}
function pCa(e) {
  a().feedbackRefusal = e;
}
function mCa(e) {
  if (e === null || e !== Dkt()) return null;
  let n = { principal: e, at: Date.now() },
    i = a();
  return ((i.feedbackRefusal = n), i.cacheRevision++, i.emitVerdictChanged(), n);
}
function se(e, n) {
  let i = a();
  if (n.restrictions[e] === void 0 && i.hintedDeniedKeys.includes(e)) return !0;
  let r = i.sessionFromServerFetch;
  return !Atn(
    { restrictions: n.restrictions, compliance_taints: r ? n.compliance_taints : [] },
    e,
    [...BQr(), ...i.hintedTaints, ...(r ? [] : n.compliance_taints)],
  );
}
function Atn(e, n, i = []) {
  let r = e.compliance_taints;
  if (RFd.some(([c, g]) => g === n && (r.includes(c) || i.includes(c)))) return !1;
  let l = e.restrictions[n];
  if (l) return l.allowed;
  if (zud(n)) return !0;
  let p = CFd(n)
    ? [...i.filter((c) => !(Ce.has(c) && r.includes(c))), ...r.filter((c) => !Ce.has(c))]
    : [...i, ...r];
  return !R(n, p);
}
function hCa(e) {
  if (e.compliance_taints.some(xe)) return !1;
  if (
    Object.keys(e.defaults ?? {}).length > 0 ||
    (e.monitoring_notice !== null && e.monitoring_notice !== void 0) ||
    (e.artifact_create_notice !== null && e.artifact_create_notice !== void 0) ||
    e.computer_use_apps !== void 0
  )
    return !1;
  return Object.entries(e.restrictions).every(([n, i]) =>
    J(n) ? i?.allowed !== !0 : i?.allowed !== !1,
  );
}
function J(e) {
  return e.startsWith("enforce_") || e.startsWith("require_");
}
function R(e, n) {
  if (n.length === 0) return !1;
  for (let [i, r] of Kud) if (r === e && n.includes(i)) return !0;
  return !1;
}
_kd({
  isPolicyAllowed: (e) => Pn(e),
  isPolicyEnforced: (e) => NFd(e),
  commandPolicyGateAllows: (e) => MFd(e),
  policyDenyKind: (e) => tl(e),
  policyDeniedInAnswer: (e) => BFd(e),
  policyDeniedReason: (e, n, i) => dh(e, n, i),
  complianceTaintsSettled: () => Cso(),
  policyLimitsCacheLoaded: () => JPe(),
  autoDefaultVerdictState: () => OFd(),
  policyVerdictAbsent: () => Ev(),
  awaitsOwnVerdictSinceColdStart: () => LFd(),
  sessionVerdictUnattributed: () => qud(),
  sessionVerdictOwnFetched: () => fFe(),
  sessionVerdictFetchedForLivePrincipal: () => DFd(),
  verdictAbsentUnderHipaaRecord: (e) => IFd({ whenUnreadable: e }),
  rowPrincipalStamp: () => N6o(),
  rowOfAnotherPrincipal: (e) => SCa(e),
  liveLogin: () => HFd(),
  principalSeenUnderHipaa: () => rCa(),
  setAsideLoginSeenUnderHipaa: () => TFd(),
  namedProfileRefusesRequests: () => kD() !== void 0,
  coreSkills: () => FFd(),
  computerUseApps: () => UFd(),
  rememberedCoreSkills: () => $Fd(),
});
function OFd() {
  if (!Ev()) return "loaded";
  if (Lkt()) return le() ? "unobtainable_seen_hipaa" : "unobtainable";
  return "pending";
}
function IFd({ whenUnreadable: e }) {
  let n = a();
  return (
    (n.sessionCache === null || n.failOpenVerdict) &&
    nUt() === void 0 &&
    Eso().seen.length > 0 &&
    le({ whenUnreadable: e }) &&
    Ev()
  );
}
function le({ whenUnreadable: e = !1 } = {}) {
  let n;
  try {
    n = NQ();
  } catch {
    return e;
  }
  if (n === null) return !1;
  if (te(n)) return e;
  return Eso().seen.includes(lve(n));
}
var gCa = new Set(["bedrock", "foundry", "mantle", "vertex"]);
function Aso(e) {
  return Eso().seen.includes(lve(v(e)));
}
function yCa(e) {
  if (!W_() || Hkt() || V_()) return !1;
  if (e !== void 0 && Aso(e)) return !0;
  let n = NQ();
  if (Rt() && n?.kind === "org" && (e === void 0 || n.descriptor !== v(e).descriptor)) return !1;
  return le() || (fFe() && t6().includes("hipaa"));
}
function MFd(e) {
  if (!dCa(e))
    return (
      t(`[policy] policyGate names unknown policy key "${e}"; denying`, { level: "warn" }), !1
    );
  return Pn(e);
}
function Ev() {
  if (!W_()) return !1;
  return Lx() === null || a().failOpenVerdict;
}
function x4() {
  return Lx() !== null && a().sessionFromServerFetch;
}
function fFe() {
  return x4() && !qud();
}
function DFd() {
  let e = a();
  return (
    x4() &&
    (kso() === e.fetchedBearerDigest || !jYr() || ["env", "fd"].includes(QO())) &&
    !SCa(e.attributedPrincipalIdentity)
  );
}
function LFd() {
  let e = a();
  if (e.startedCold !== void 0) return e.startedCold;
  let n = W_();
  if (!n) return ((e.coldWhileUndecided = !0), !1);
  return (
    (e.startedCold = e.coldWhileUndecided || Lx(n) === null || e.failOpenVerdict), e.startedCold
  );
}
function _Ca(e) {
  let n = a();
  return (
    e !== "" &&
    n.sessionCache !== null &&
    n.sessionAttributed &&
    n.attributedBearerDigest === dve(e)
  );
}
function qud() {
  if (!W_()) return !1;
  let e = a();
  if (!e.sessionAttributed) return !0;
  let n = Fat();
  if (n === "replaced" || n === "gone") return !0;
  if (e.attributedBearerDigest !== null && ee() !== e.attributedBearerDigest && jYr()) return !0;
  if (jj() !== void 0) return !1;
  try {
    return SCa(e.attributedPrincipalIdentity);
  } catch (i) {
    return (
      t(`Policy limits: principal unreadable for attribution (${d(i)}); held as unattributed`, {
        level: "error",
      }),
      !0
    );
  }
}
function Oe() {
  let e = a();
  if (e.principalRung === "tunnel") return `tunnel:${e.tunnelEpochHeard ?? "unheard"}`;
  let n = tn() || nUt();
  return n ? rn(n) : kdo;
}
function tn() {
  let e = a();
  if (e.principalRung === "wif") {
    let r = e.wifAccountDiverged ? void 0 : HEt();
    return r && [r.organizationId, r.federationRuleId, r.workspaceId ?? ""].join("\x00");
  }
  let n = fo(),
    i = Qm();
  return e.principalRung === "helper"
    ? L$().key
    : i && !vvt({ anthropicAuthEnabled: ya(), oauthScopes: n?.scopes })
      ? i
      : n?.accessToken;
}
function rn(e) {
  return dve(`${a().unnamedStampSalt}:${dve(e)}`);
}
function N6o() {
  return CIn() ?? Oe();
}
function SCa(e) {
  return e === kdo || N6o() !== e;
}
function HFd() {
  let e = N6o();
  return {
    stamp: `${e}:${NQ()?.bearerDigest ?? ""}`,
    hasAnswered: e !== kdo && fFe() && kso() === a().fetchedBearerDigest,
  };
}
function dJs(e) {
  a().tunnelEpochHeard = e;
}
function pFe() {
  return a().sessionVerdictDisowned;
}
function Lkt() {
  if (!Ev() || vtn()) return !1;
  let e = a();
  if (e.settledWithoutVerdictFor === null) return !1;
  let n;
  try {
    n = CIn();
  } catch {
    return !1;
  }
  return e.settledWithoutVerdictFor === (n ?? "");
}
function sUt() {
  let e;
  try {
    e = NQ();
  } catch {
    return !0;
  }
  if (e === null || e.unclassified || e.admitsOnly) return !0;
  let n = a();
  if (!n.hipaaSeenUnreadable) w(we());
  let i = rCa();
  return n.hipaaSeenUnreadable || !n.hipaaEvidenceLoaded || i;
}
function L9e() {
  if (!W_() || Lx() !== null || vtn()) return !1;
  return X();
}
function X() {
  let e = a().lastFetchOutcome;
  return e !== null && !e.success && e.httpStatus === 404;
}
function dh(e, n, i, r) {
  if (Pn(e)) return null;
  if (L9e()) return Bon(n);
  switch (tl(e)) {
    case "route_missing":
      return Bon(n);
    case "cache_miss":
      return aKe(n);
    case "latched":
      return ldt(n, i);
    case "org_denied":
    case null:
      return lLn(
        n,
        i,
        t6(),
        r ?? (rUt(e)?.denialNamesNoRemedy || H(e) ? `${n} ${i} ${jon([])}.` : void 0),
      );
  }
}
function wCa() {
  return a$e(sO()).length > 0;
}
function tl(e) {
  if (Pn(e)) return null;
  if (H(e)) return arn() === "now" ? "org_denied" : "latched";
  if (oe(e)) return "org_denied";
  if (zYr(e)) return "latched";
  let n = Lx();
  if (n !== null) {
    if ((cCa.has(e) || (Vud.has(e) && !se(e, n))) && Ev())
      return X() ? "route_missing" : "cache_miss";
    if (!H6o(e)) return "org_denied";
    return X() && !vtn() ? "route_missing" : "cache_miss";
  }
  return L9e() ? "route_missing" : "cache_miss";
}
function zYr(e) {
  if (H(e)) return arn() === "earlier";
  if (!R(e, BQr()) || R(e, t6())) return !1;
  if (Lx() === null) return !0;
  return N()?.[e]?.allowed !== !1;
}
function bCa(e) {
  let n = tl(e);
  if (n === null) return null;
  if (L9e()) return vDa();
  switch (n) {
    case "route_missing":
      return vDa();
    case "cache_miss":
      return mwd();
    case "latched":
      return pwd();
    case "org_denied":
      return jon(t6());
  }
}
function Hkt() {
  return (
    Aw() ||
    vye() ||
    ve() !== "firstParty" ||
    s.ANTHROPIC_UNIX_SOCKET !== void 0 ||
    cy() !== void 0 ||
    (Qm() !== void 0 &&
      !vvt({ anthropicAuthEnabled: ya(), oauthScopes: fo()?.scopes }) &&
      !(Fat() === "same" && Lx() !== null))
  );
}
function Cso() {
  let e = Fat();
  if (e !== null && e !== "same") return !1;
  if (!_l() || Hkt()) return !1;
  if (Lx() !== null) return !0;
  let n = fo();
  return (
    (n?.subscriptionType === "pro" || n?.subscriptionType === "max") &&
    n.scopes?.includes(EM) === !0 &&
    QO() === "store" &&
    !ke() &&
    !Zn() &&
    !Hm({ skipRetrievingKeyFromApiKeyHelper: !0 }).key &&
    !ja()
  );
}
function Nkt(e) {
  if (!W_()) return !1;
  let n = a();
  return (
    n.hintedDeniedKeys.includes(e) ||
    !Atn({ restrictions: {}, compliance_taints: [] }, e, n.hintedTaints)
  );
}
function NFd(e) {
  return N()?.[e]?.allowed === !0;
}
function RIn(e) {
  let n = N();
  if (n?.[e]?.allowed === !0) return !0;
  let i = a();
  return (
    i.hintedEnforcedKeys.includes(e) &&
    n?.[e] === void 0 &&
    (n === null || !i.sessionAttributed) &&
    W_()
  );
}
function kCa(e) {
  let n = Lx()?.defaults[e];
  return typeof n === "boolean" ? n : void 0;
}
function FFd() {
  return Lx()?.core_skills ?? [];
}
function xIn() {
  return (Lx() ?? a().sessionCache)?.artifact_create_notice?.text ?? null;
}
function cJs() {
  let e = a();
  if (e.sessionVerdictDisowned) return null;
  return e.sessionCache?.upcoming_minimum_version ?? null;
}
function $Fd() {
  if (!W_()) return [];
  return Lx()?.core_skills ?? a().lastServedCoreSkills;
}
function vCa() {
  let e = a();
  (e.startedCold = void 0), (e.coldWhileUndecided = !1);
}
function ECa() {
  a().lastServedCoreSkills = null;
}
function Lx(e = W_()) {
  if (!e) return null;
  let n = a();
  if (n.sessionCache) return n.sessionCache;
  if (n.diskAdoptionSuppressed) return null;
  let i = bso();
  if (i) return (Sso(i), i);
  return null;
}
function UFd() {
  let e = W_(),
    n = Lx(e) ?? a().sessionCache;
  if (n) return { served: n.computer_use_apps };
  return e ? void 0 : { served: void 0 };
}
function JPe() {
  if (!W_()) return !0;
  return Lx() !== null;
}
function N() {
  return Lx()?.restrictions ?? null;
}
function BFd(e) {
  return N()?.[e]?.allowed === !1;
}
function Z(e) {
  if (e === "env-quad") return s.ANTHROPIC_FEDERATION_RULE_ID?.trim() ?? "";
  let n = eC();
  return n === null || e === null ? "" : Q(n, xdt(n));
}
function Q(e, n) {
  return e === null ? "" : `${je(e)}\x00${n}`;
}
export {
  HYr,
  btn,
  lve,
  dve,
  P6o,
  VXs,
  NYr,
  Mkt,
  KAa,
  Bud,
  qXs,
  YXs,
  jud,
  TIn,
  Wud,
  VAa,
  uFe,
  AIn,
  yso,
  _so,
  ktn,
  XXs,
  JXs,
  QXs,
  ZXs,
  Gud,
  EFd,
  O6o,
  qAa,
  YAa,
  FYr,
  eJs,
  Fat,
  XAa,
  Sso,
  JAa,
  tJs,
  nJs,
  cve,
  QAa,
  D9e,
  vtn,
  $Yr,
  Bj,
  I6o,
  Etn,
  UYr,
  BYr,
  wso,
  ZAa,
  P$,
  YO,
  HB,
  jj,
  eCa,
  M6o,
  nUt,
  W_,
  cT,
  bso,
  oJs,
  NQ,
  tCa,
  Gqd,
  rJs,
  jYr,
  sJs,
  kso,
  vso,
  CIn,
  iJs,
  nCa,
  WYr,
  oCa,
  Eso,
  D6o,
  rCa,
  TFd,
  aJs,
  oUt,
  AFd,
  qce,
  sCa,
  iCa,
  aCa,
  Tso,
  GYr,
  L6o,
  Ttn,
  lJs,
  lCa,
  dCa,
  rUt,
  CFd,
  zud,
  XPe,
  Kud,
  RFd,
  xFd,
  cCa,
  Vud,
  H6o,
  PFd,
  Pn,
  uCa,
  fCa,
  Dkt,
  pCa,
  mCa,
  Atn,
  hCa,
  OFd,
  IFd,
  gCa,
  Aso,
  yCa,
  MFd,
  Ev,
  x4,
  fFe,
  DFd,
  LFd,
  _Ca,
  qud,
  N6o,
  SCa,
  HFd,
  dJs,
  pFe,
  Lkt,
  sUt,
  L9e,
  dh,
  wCa,
  tl,
  zYr,
  bCa,
  Hkt,
  Cso,
  Nkt,
  NFd,
  RIn,
  kCa,
  FFd,
  xIn,
  cJs,
  $Fd,
  vCa,
  ECa,
  Lx,
  UFd,
  JPe,
  BFd,
};
