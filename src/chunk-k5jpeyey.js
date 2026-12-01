// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { o, M, x, j, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { xa, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s, Nr } from "/$bunfs/root/chunk-0y35wvft.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ro } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { $r, Yn, h1t, T9o, mEt, Jie } from "/$bunfs/root/chunk-146dcaqz.js";
import { Rj } from "/$bunfs/root/chunk-63ex2r81.js";
import { fne, zC } from "/$bunfs/root/chunk-xzdcfcp4.js";
import { sn, Iit, $G, Wse, S$, qp, cne, nVo } from "/$bunfs/root/chunk-xqza341a.js";
import { NB } from "/$bunfs/root/chunk-51v8sggp.js";
import { Zod, TNe, TL, DFt } from "/$bunfs/root/chunk-6n4d71ge.js";
import { l8e } from "/$bunfs/root/chunk-vdhp21md.js";
import { MR } from "/$bunfs/root/chunk-r3xes2v1.js";
import { rNe } from "/$bunfs/root/chunk-brektgf2.js";
import { aKr } from "/$bunfs/root/chunk-y8pvpbbq.js";
import { Lb, fS, Y, CB } from "/$bunfs/root/chunk-t7bdwc06.js";
import { tke, Ked } from "/$bunfs/root/chunk-e61nr5tt.js";
import { iKr } from "/$bunfs/root/chunk-teh3n8sw.js";
import { bg } from "/$bunfs/root/chunk-ya42mwdb.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { Pp } from "/$bunfs/root/chunk-g9vxew3r.js";
function T(e, t) {
  return typeof e === "string" || typeof t === "string" ? e === t : Pp(e, t);
}
var I = 64;
function k(e) {
  let t = it(e, "url");
  return typeof t === "string" ? (Yn(t) ?? void 0) : void 0;
}
async function A6s(e, t) {
  let n = le().typeCapabilityReads,
    r = n.get(e);
  if (r !== void 0 && (!t.toolUseId || r.toolUseId === t.toolUseId)) return r.capabilities;
  let i = Date.now(),
    c = await rNe(e, { signal: t.abortController.signal, credentials: t.credentials }),
    a = c.err === null ? c.detail : null,
    d = a === null || a.declaration === "malformed" ? null : a.capabilities,
    _ = d !== null && (a?.declaration === void 0 || Object.keys(a.declaration).length === d.length);
  if (S$(i)) return null;
  if (!n.has(e) && n.size >= I) {
    let C = n.keys().next().value;
    if (C !== void 0) n.delete(C);
  }
  return (
    n.set(e, {
      toolUseId: t.toolUseId,
      capabilities: d,
      whole: _,
      thirdParty: a?.firstParty === !1,
    }),
    d
  );
}
function pha(e) {
  return le().typeCapabilityReads.get(e)?.whole === !0;
}
function C6s(e) {
  return le().typeCapabilityReads.get(e)?.thirdParty === !0;
}
function Ieo(e) {
  return le().typeCapabilityReads.get(e)?.capabilities?.includes("room") === !0;
}
function R6s(e, t) {
  if (xa(t.agentContext)) return;
  if (Kxe(e, t))
    t.setAppState((n) =>
      g(n, t, (r) => (r.artifactWatchApproved ? r : { ...r, artifactWatchApproved: !0 })),
    );
}
var mha = {
  get: { pages: !1, cursor: "", none: "" },
  list: {
    pages: !0,
    cursor: "page with a smaller `query.limit`",
    none: "a smaller read is the only way to see them",
  },
  query: {
    pages: !0,
    cursor: "page with a smaller `query.limit`",
    none: "narrow with a `query.where`",
  },
  replayed: { pages: !1, cursor: "", none: "" },
};
function Kxe(e, t) {
  return Reflect.get(e, Ib) === !0 && Lb(t) && !$Rn(t);
}
function xzo(e) {
  if (e.toolUseId === void 0) return;
  let t = le(),
    { consentCheckScopes: n } = t;
  if ((n.delete(e.toolUseId), n.size >= D)) {
    let r = n.keys().next().value;
    if (r !== void 0) n.delete(r), (t.consentCheckScopesEvicted = !0);
  }
  n.set(e.toolUseId, TNe());
}
var D = 256;
function $Rn(e) {
  if (e.toolUseId === void 0) return !1;
  let t = le(),
    n = t.consentCheckScopes.get(e.toolUseId);
  return n === void 0 ? t.consentCheckScopesEvicted : n !== TNe();
}
function Pzo(e) {
  return Lb(e) && !ro(Y(e).mode);
}
function Meo(e, t) {
  return (it(e, Rx) === !0 && Y(t).mode === "plan") || x6s(e);
}
function x6s(e) {
  return Reflect.get(e, b3) === !0;
}
function g(e, t, n) {
  if ($Rn(t) || CB(t)) return e;
  let { accountEpoch: r } = le();
  if ((e.artifactConsentEpoch ?? 0) === r) return n(e);
  return n({ ...e, ...Object.fromEntries(Zod.map((i) => [i, aKr[i]])), artifactConsentEpoch: r });
}
function hha(e, t, n, r, i) {
  return g(e, t, (c) => ({
    ...c,
    artifactPlanPublishConsentPaths: {
      ...c.artifactPlanPublishConsentPaths,
      [n]: { slug: r, ...(i !== void 0 && { audienceAsked: i }) },
    },
  }));
}
function m(e, t, n, r, i = () => !0) {
  return g(e, t, (c) => {
    if (n.every((d) => N(c[d]?.[r], i(c[d]?.[r])))) return c;
    let a = { ...c };
    for (let d of n) a[d] = { ...a[d], [r]: i(c[d]?.[r]) };
    return { ...c, ...a };
  });
}
function N(e, t) {
  return e === void 0 || e === !0 || e === "script" || t === !0 || t === "script"
    ? e === t
    : T(e, t);
}
function y(e, t) {
  return t ? [`${e}ConsentSlugs`, `${e}HumanConsentSlugs`] : [`${e}ConsentSlugs`];
}
function gha(e, t, n) {
  if (xa(t.agentContext)) return;
  if (!Kxe(e, t) || qp(sn(n))) return;
  t.setAppState((r) => m(r, t, y("artifactDbRead", Meo(e, t)), n));
}
function P6s(e, t) {
  if (xa(t.agentContext) || le().routineSourceWriteRefused) return;
  if (!Kxe(e, t)) return;
  let n = Meo(e, t);
  t.setAppState((r) =>
    g(r, t, (i) =>
      i.artifactDbWriteApproved && (!n || i.artifactDbWriteHumanApproved)
        ? i
        : { ...i, artifactDbWriteApproved: !0, ...(n && { artifactDbWriteHumanApproved: !0 }) },
    ),
  );
}
function Mse(e) {
  return e?.cowritten === !0 || e?.artifactKind === Rj;
}
function tQ(e) {
  return e?.typeLocked === !0 || e?.typeLock != null;
}
function Dse(e, t = qp(e)) {
  return t && tQ(e) && e?.artifactKind !== Rj;
}
function Deo(e, t = qp(e)) {
  let n = $G(e);
  return Dse(e, t) && n !== void 0 && MR(n) === "first_party_type";
}
function yha(e) {
  return (
    e !== void 0 &&
    e.typeLock != null &&
    Deo(e) &&
    !cne(e) &&
    e.capabilitiesUnknown !== !0 &&
    e.capsReadNotFound !== !0 &&
    Iit(e) &&
    fne(e.capabilities)
  );
}
function nQt() {
  let e = le();
  if (e.inheritedTypeGrantLatch === null)
    (e.inheritedTypeGrantLatch =
      Nr.CLAUDE_CODE_ARTIFACT_INHERITED_TYPE_GRANT ?? S("tengu_swirling_squid", !1) === !0),
      l("tengu_artifact_inherited_type_grant", { on: e.inheritedTypeGrantLatch });
  return e.inheritedTypeGrantLatch;
}
function oQt(e, t, n, r = !1) {
  if (xa(t.agentContext)) return;
  let i = sn(n),
    c = Reflect.get(e, k3),
    a = (A) => typeof c === "object" && c !== null && Reflect.get(c, A) === !0,
    d = a("classifier") || (Y(t).mode === "auto" && !a("userOnly"));
  if (!E(e, t) || a("once") || d || (qp(i) && !Mse(i) && !tQ(i))) return;
  let _ = L(e, t) || (r && tit(t)),
    C = r && !eke(t);
  t.setAppState((A) =>
    m(A, t, [...y("artifactAssetRead", _), ...(C ? ["artifactOutsideOrgConsentSlugs"] : [])], n),
  );
}
function _ha(e, t) {
  if (t.length === 0 || xa(e.agentContext)) return;
  e.setAppState((n) => t.reduce((r, i) => m(r, e, ["artifactOutsideOrgConsentSlugs"], i), n));
}
function Sha(e, t, n) {
  if (xa(t.agentContext)) return;
  if (!E(e, t) || eke(t) || (Y(t).mode === "auto" && !TL(k(e)) && !DFt(n)) || qp(sn(n))) return;
  t.setAppState((r) => m(r, t, ["artifactReadConsentSlugs"], n));
}
function Leo(e, t, n, r) {
  if (xa(t.agentContext)) return;
  if (!Kxe(e, t) || Y(t).mode === "auto") return;
  if (!CB(t)) nVo(n, r);
  t.setAppState((i) => m(i, t, y("artifactAssetUpload", Meo(e, t)), n));
}
function nKr(e, t) {
  return Reflect.get(e, nNe) === "auto" && !tit(t);
}
function rQt(e, t) {
  return e === "auto" && !le().roomStoppedByUser.has(t);
}
function R(e) {
  let t = e.queryTracking;
  return t === void 0 ? void 0 : `${t.chainId}:${t.depth}`;
}
function wha(e, t, n) {
  let { roomArmAsked: r } = le();
  if (n === void 0) r.delete(t);
  else r.set(t, { ...n, at: R(e) });
}
function bha(e, t) {
  for (let [n, r] of le().roomArmAsked) {
    if (n === t) continue;
    if (e.keys.includes(r.key) || (e.slug !== void 0 && r.slug === e.slug)) return !0;
  }
  return !1;
}
function kha(e) {
  if (e !== void 0) le().roomArmAsked.delete(e);
}
var oKr = "path:*";
function O6s(e) {
  let t = le(),
    n = R(e);
  for (let [r, i] of t.roomArmAsked) {
    if (r === e.toolUseId) continue;
    let c = U(e.messages, r);
    if (c === void 0 && i.at !== void 0 && i.at === n) continue;
    t.roomArmAsked.delete(r);
    let a = c?.toolDenialKind;
    if (c === void 0 || a === "user-rejected" || a === "permission-rule") {
      if ((t.roomArmRefusedByUser.add(i.key), t.roomArmRefusedByUser.add(oKr), i.slug !== void 0))
        t.roomStoppedByUser.add(i.slug);
    }
  }
}
function U(e, t) {
  for (let n = e.length - 1; n >= 0; n--) {
    let r = e[n];
    if (
      r?.type === "user" &&
      Array.isArray(r.message.content) &&
      r.message.content.some((i) => i.type === "tool_result" && i.tool_use_id === t)
    )
      return r;
  }
  return;
}
function I6s(e, t, n) {
  if (xa(t.agentContext)) return;
  let r = Reflect.get(e, nNe);
  if ((r !== !0 && r !== "auto") || fS(t)) return;
  let i = nKr(e, t) ? "classifier" : !0;
  if (i === "classifier" && !rQt(Y(t).mode, n)) return;
  t.setAppState((c) =>
    g(c, t, (a) =>
      a.artifactRoomJoinConsentSlugs?.[n] === i || a.artifactRoomJoinConsentSlugs?.[n] === !0
        ? a
        : { ...a, artifactRoomJoinConsentSlugs: { ...a.artifactRoomJoinConsentSlugs, [n]: i } },
    ),
  );
}
function pce(e) {
  let t = "thread_id" in e && typeof e.thread_id === "string" ? e.thread_id : void 0,
    n = "text" in e && typeof e.text === "string" ? e.text : void 0,
    r = "cursor" in e && typeof e.cursor === "string" ? e.cursor : void 0;
  return { threadId: t, replyText: n, cursor: r };
}
function vha(e, t) {
  let n = t !== void 0 && $r.test(t) ? t : "(invalid)",
    r = "viewers of this artifact (share status could not be confirmed)";
  if (e !== null) {
    let i = sn(e.slug);
    if (i !== void 0 && i.probeFailed !== !0)
      r =
        i.mode === "owner"
          ? "viewers of this artifact (not currently shared)"
          : `${Wse(i)} (the artifact is shared)`;
  }
  return { tid: n, audience: r };
}
function YGe(e) {
  let t = (n) => {
    let r = it(e, n);
    return typeof r === "string" ? r : void 0;
  };
  return { assetId: t("asset_id"), outDir: t("out_dir"), after: t("after") };
}
function sQt(e, t = 1024) {
  return T9o(zC(e, { max: t }));
}
function URn(e, t = 1024) {
  return `"${Jie(sQt(e, t))}"`;
}
function BRn(e) {
  return `"${Jie(h1t(sQt(mEt(e))))}"`;
}
function Eha(e, t) {
  let n = e.trimEnd().replace(/\.$/, "");
  if (n === "") {
    let r = t.replace(/^[\s;,\u2014-]+/, "");
    return r.charAt(0).toUpperCase() + r.slice(1);
  }
  return `${n}${t}`;
}
function GNt(e) {
  if (e.behavior !== "ask") return -1;
  let t = e.decisionReason;
  if (e.matchedAskRule?.ruleBehavior === "ask" && t?.type !== "rule") return 4 + h(t) / 10;
  if (t?.type === "rule" && e.oneTimeAnswersOnly === !0) return 4.3;
  return h(t);
}
function h(e) {
  switch (e?.type) {
    case "rule":
      return 4;
    case "safetyCheck":
      return e.classifierApprovable ? 1 : 3;
    case "mode":
      return 2;
    default:
      return 0;
  }
}
var Ib = "__artifactConsentAskCanReachUser",
  Heo = "__artifactWatchWouldArmReplies",
  Rx = "__artifactPlanConsentAsk",
  b3 = "__artifactUserOnlyConsentAsk",
  rKr = "__artifactVerifyTargetPinned";
function jRn(e) {
  return typeof e.url === "string" ? Yn(e.url) : (le().verify.lastPublish ?? null);
}
var mce = "__artifactPublishTarget",
  iQt = "__artifactRoutineUnaskedFirstPublish",
  Ozo = "__artifactPublishSourcePin",
  P = f(() =>
    u({
      path: o(),
      kind: j(["file", "absent", "network"]),
      redirected: M(),
      sha256: o().optional(),
      root: u({ spelling: o(), base: o(), redirected: M().optional() }).optional(),
      copies: o().optional(),
      minted: o().optional(),
      type: pt([o(), x(!1)]),
    }),
  );
function M6s(e) {
  let t = Reflect.get(e, Ozo);
  if (t === void 0) return;
  let n = P().safeParse(t);
  return n.success ? n.data : null;
}
var O = f(() => P().omit({ type: !0 }));
function D6s(e) {
  let t = Reflect.get(e, Ozo);
  if (t === void 0) return "source_pin_missing";
  return typeof t === "object" &&
    t !== null &&
    Reflect.get(t, "type") === void 0 &&
    O().safeParse(t).success
    ? "source_pin_stale_build"
    : "source_pin_unreadable";
}
var nNe = "__artifactRoomJoinDisclosed",
  zNt = "__artifactTypeCreatePin",
  KNt = "__artifactAssetUploadPin",
  aQt = "__artifactRoomSendTarget",
  k3 = "__artifactAssetTargetPin",
  Izo = "__artifactReadTargetPin",
  Neo = "__artifactDeletePin",
  Feo = "__artifactDeleteTarget",
  MN = "__artifactDisplayTarget",
  w = "__artifactEndpointBodyFile",
  p = "__artifactConsentPin";
function h$(e, t) {
  return { [p]: t === null ? null : { action: e, slug: t.slug } };
}
var v = "__artifactSyncTargetPin",
  F = "__artifactLiveDocStandIn",
  b = [mce, KNt, aQt, k3, Izo, Neo, p, v];
function oNe(e, t) {
  return b.some((n) => n !== t && Reflect.get(e, n) !== void 0);
}
function Mzo(e) {
  return b.some((t) => Reflect.get(e, t) !== void 0);
}
function XYe(e, t, n) {
  let r = Reflect.get(e, p);
  return (
    typeof r === "object" &&
    r !== null &&
    Reflect.get(r, "action") === t &&
    Reflect.get(r, "slug") === n
  );
}
function Vxe(e, t, n) {
  return oNe(e, p) || (Reflect.get(e, p) !== void 0 && !XYe(e, t, n));
}
var Dzo = "__artifactDbReadTargetPin",
  Lzo = "__artifactDbWriteSourcePin",
  G = "__artifactHandlersPin",
  $eo = "__artifactAsk",
  L6s = [Ib, Rx, b3, Heo, ...b, nNe, zNt, rKr, Ozo, Dzo, Lzo, G, Feo, MN, w, iKr, $eo, iQt, F];
function Tha(e) {
  return typeof e === "object" && e !== null && L6s.some((t) => Reflect.get(e, t) !== void 0);
}
function XGe(e, t, n, r, i = !1) {
  if (t.toolUseId !== void 0)
    le().shareStatus.noticeReadSights[e].note(t.toolUseId, n, r && !CB(t) && (i || Lb(t)));
}
function H6s(e, t, n) {
  return le().shareStatus.noticeReadSights[e].take(t, n);
}
function VNt(e, t, n, r) {
  return t.toolUseId === void 0 ? r : H6s(e, t.toolUseId, n) === !0 && !CB(t);
}
function Aha(e, t) {
  if (xa(t.agentContext)) return !1;
  return it(e, Rx) === !0 && Y(t).mode === "plan" && Lb(t);
}
function nQ(e) {
  return l8e({
    agentId: e.agentId,
    agentType: e.agentContext?.agentType,
    isNonInteractiveSession: e.options.isNonInteractiveSession,
  });
}
function WRn(e) {
  return Boolean(s.CLAUDE_CODE_REMOTE) || tke(nQ(e).publishContext);
}
function tit(e) {
  if (e.toolUseId === void 0) return !1;
  let t = e.toolDecisions?.get(e.toolUseId)?.source;
  return t === "user_temporary" || t === "user_permanent";
}
function eke(e) {
  if (e.toolUseId === void 0) return !1;
  let t = e.toolDecisions?.get(e.toolUseId);
  return (
    t !== void 0 &&
    t.decision !== "reject" &&
    t.source !== "user_temporary" &&
    t.source !== "user_permanent"
  );
}
function E(e, t) {
  return Kxe(e, t) && !fS(t);
}
function L(e, t) {
  return Meo(e, t) && !eke(t);
}
function sKr(e) {
  return WRn(e) && !xa(e.agentContext) ? Ked : void 0;
}
function N6s(e) {
  return NB(e) && !bg(e);
}
export {
  A6s,
  pha,
  C6s,
  Ieo,
  R6s,
  mha,
  Kxe,
  xzo,
  $Rn,
  Pzo,
  Meo,
  x6s,
  hha,
  gha,
  P6s,
  Mse,
  tQ,
  Dse,
  Deo,
  yha,
  nQt,
  oQt,
  _ha,
  Sha,
  Leo,
  nKr,
  rQt,
  wha,
  bha,
  kha,
  oKr,
  O6s,
  I6s,
  pce,
  vha,
  YGe,
  sQt,
  URn,
  BRn,
  Eha,
  GNt,
  Ib,
  Heo,
  Rx,
  b3,
  rKr,
  jRn,
  mce,
  iQt,
  Ozo,
  M6s,
  D6s,
  nNe,
  zNt,
  KNt,
  aQt,
  k3,
  Izo,
  Neo,
  Feo,
  MN,
  h$,
  oNe,
  Mzo,
  XYe,
  Vxe,
  Dzo,
  Lzo,
  $eo,
  L6s,
  Tha,
  XGe,
  H6s,
  VNt,
  Aha,
  nQ,
  WRn,
  tit,
  eke,
  sKr,
  N6s,
};
