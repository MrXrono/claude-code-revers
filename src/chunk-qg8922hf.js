// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ct, pc } from "/$bunfs/root/chunk-j1694q4f.js";
import { qao, sXr } from "/$bunfs/root/chunk-jcvt2azr.js";
import { tR, q2e } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Xr, qh, Bn, pX } from "/$bunfs/root/chunk-ttrycs6v.js";
import { hu } from "/$bunfs/root/chunk-km97xqf9.js";
import { p8r, m8r } from "/$bunfs/root/chunk-qq7bzm8v.js";
function f(e, r) {
  let n = Xr().dropSenderWriterByHandle;
  if (e !== null && e !== r) {
    let o = n.get(e);
    if (o) m8r(o);
  }
  if (r !== null && r !== e && !r.outboundOnly) {
    let o = n.get(r);
    if (!o)
      (o = (d) => {
        r.writeSdkMessages([d]);
      }),
        n.set(r, o);
    p8r(o);
  }
}
function u(e) {
  if (e !== null && e?.outboundOnly !== !0) Ct().recordLastingEvent("RemoteControlLinked");
}
function TKo(e, r) {
  let n = Xr(),
    o = g(e);
  u(e);
  let d = n.sdkHostedHandle;
  (n.sdkHostedHandle = o),
    sXr(o ? qh(o.bridgeSessionId) : null, r).catch(() => {}),
    (n.lastReportedPermissionMode = void 0),
    (n.lastKnownPermissionMode = void 0),
    (n.lastReportedEffort = void 0),
    (n.lastKnownEffort = void 0),
    (n.lastReportedUltracodeActive = void 0),
    (n.lastKnownUltracodeActive = void 0),
    (n.lastKnownEffortRequestId = void 0),
    (n.lastReportedModel = void 0),
    (n.lastKnownModel = void 0),
    (n.contextUsageMirror = void 0),
    (n.lastReportedArtifacts = void 0),
    (n.lastKnownArtifacts = void 0),
    (n.artifactsEgressSuppressed = void 0),
    (n.lastReportedCrossSessionInbound = void 0),
    (n.lastKnownCrossSessionInbound = void 0),
    (n.lastKnownPostTurnSummary = void 0),
    f(d, o);
}
function iE() {
  return Xr().sdkHostedHandle;
}
function X3s(e) {
  Xr().foreignSwitchGuard = e;
}
async function Wto(e) {
  await Xr().foreignSwitchGuard?.(e);
}
function _qr(e, r) {
  let n = Xr(),
    o = g(e);
  u(e);
  let d = n.replHandle;
  (n.replHandle = o),
    (n.lastReportedPermissionMode = void 0),
    (n.lastKnownPermissionMode = void 0),
    (n.lastReportedEffort = void 0),
    (n.lastKnownEffort = void 0),
    (n.lastReportedUltracodeActive = void 0),
    (n.lastKnownUltracodeActive = void 0),
    (n.lastKnownEffortRequestId = void 0),
    (n.lastReportedModel = void 0),
    (n.lastKnownModel = void 0),
    (n.contextUsageMirror = void 0),
    (n.lastReportedArtifacts = void 0),
    (n.lastKnownArtifacts = void 0),
    (n.artifactsEgressSuppressed = void 0),
    (n.lastReportedCrossSessionInbound = void 0),
    (n.lastKnownCrossSessionInbound = void 0),
    (n.lastKnownPostTurnSummary = void 0),
    f(d, o);
  let l = o ? qh(o.bridgeSessionId) : void 0;
  if (l !== void 0) s.set("CLAUDE_CODE_BRIDGE_SESSION_ID", l);
  else s.unset("CLAUDE_CODE_BRIDGE_SESSION_ID");
  sXr(l ?? null, r).catch(() => {});
}
function _c() {
  return Xr().replHandle;
}
function yke() {
  return _c() !== null || iE() !== null;
}
function J3s(e, r) {
  let n = Xr();
  if ((n.retiredHandles.add(e), n.replHandle === e)) _qr(null, r);
  if (n.sdkHostedHandle === e) TKo(null, r);
}
function EFt(e, r) {
  let n = Xr(),
    o = n.replHandle ?? n.sdkHostedHandle;
  if (!o || o.outboundOnly) return;
  if (((n.lastKnownPermissionMode = e), e === "bypassPermissions")) return;
  let d = hu(e);
  if (n.lastReportedPermissionMode === d) return;
  (n.lastReportedPermissionMode = d),
    o.reportMetadata({ permission_mode: d, ...(r !== void 0 && { is_ultraplan_mode: r }) });
}
function CSa() {
  let e = Xr();
  if (((e.lastReportedPermissionMode = void 0), e.lastKnownPermissionMode !== void 0))
    EFt(e.lastKnownPermissionMode);
}
function RSa() {
  return Xr().lastKnownPermissionMode;
}
function xSa(e, r, n) {
  u(), Ct().recordLastingEvent("RemoteControlInput");
  let o = pX(e);
  if (!o)
    t(
      "[bridge] supervised session id refused (not a safe bridge id) \u2014 this child has no Remote Control identity for the peer surface",
      { level: "warn" },
    );
  (Xr().supervisedBridgeSession = o
    ? { bridgeSessionId: e, owner: n, storageV5: r, selfTitle: void 0 }
    : null),
    sXr(o ? qh(e) : null, r).catch(() => {});
}
function YQt() {
  return Xr().supervisedBridgeSession?.bridgeSessionId;
}
function PSa(e) {
  let r = Xr().supervisedBridgeSession;
  if (r === null || _c() !== null || iE() !== null) return;
  if (((r.selfTitle = p(e)), r.selfTitle !== void 0)) qao(r.selfTitle, r.storageV5).catch(i);
}
function p(e) {
  return typeof e === "string" && tR(e) !== "" ? e : void 0;
}
function a(e) {
  let r = mFd(),
    n = Xr(),
    o = n.peerIdentityKey;
  if (o !== null && o.host === e && o.credential === r) return o;
  let d = { host: e, credential: r };
  return ((n.peerIdentityKey = d), d);
}
function mFd() {
  let { sameOwnerAccount: e } = import.meta.require("/$bunfs/root/chunk-kah3x474.js"),
    r = B(),
    n = Xr(),
    o = n.walkCredentialKey;
  if (o !== null && e(o.owner, r)) return o;
  let d = { owner: r };
  return ((n.walkCredentialKey = d), d);
}
function B() {
  let { sessionsApiBearerFingerprint: e, isConsoleProfileSessionsCredential: r } =
      import.meta.require("/$bunfs/root/chunk-3ddbfq28.js"),
    { getStoredOauthAccountInfo: n } = import.meta.require("/$bunfs/root/chunk-kah3x474.js"),
    { getWIFAccountInfo: o } = import.meta.require("/$bunfs/root/chunk-sydw4f04.js"),
    { env: d } = import.meta.require("/$bunfs/root/chunk-h0yxzgay.js"),
    l = e();
  return {
    accountUuid: l ? `bearer:${l}` : void 0,
    organizationUuid: r()
      ? o()?.organizationUuid?.trim() || void 0
      : d.CLAUDE_CODE_ORGANIZATION_UUID || n()?.organizationUuid,
  };
}
async function OSa({ refresh: e, credentials: r }) {
  let { isCrossSessionMessagingEnabled: n } = import.meta.require("/$bunfs/root/chunk-c60g5j5z.js");
  if (!n()) return;
  if (!(_c() !== null || iE() !== null || Xr().supervisedBridgeSession !== null)) {
    let { hasCloudPeerAccess: S } = import.meta.require("/$bunfs/root/chunk-vw83e3p5.js");
    if (!S()) return;
  }
  let { primeSessionsApiBearer: d } = import.meta.require("/$bunfs/root/chunk-3ddbfq28.js"),
    l = d({ refresh: e, credentials: r }).catch(() => {});
  if (e) {
    await l;
    return;
  }
  let { withDeadline: m } = import.meta.require("/$bunfs/root/chunk-1qa61x95.js");
  await m(l, w);
}
var w = 750;
function vce() {
  let e = _c() ?? iE();
  if (e)
    return { key: a(e), bridgeSessionId: e.bridgeSessionId, selfTitle: e.selfTitle, live: pc() };
  let r = Xr().supervisedBridgeSession;
  return r
    ? { key: a(r), bridgeSessionId: r.bridgeSessionId, selfTitle: r.selfTitle, live: !0 }
    : null;
}
function Gto(e) {
  let r = Xr(),
    n = r.replHandle ?? r.sdkHostedHandle;
  if (!n || n.outboundOnly) return;
  r.lastKnownCrossSessionInbound = e;
  let o = e ? "available" : "unavailable";
  if (r.lastReportedCrossSessionInbound === o) return;
  (r.lastReportedCrossSessionInbound = o), n.reportMetadata({ cross_session_inbound: o });
}
function ISa() {
  let e = Xr();
  if (((e.lastReportedCrossSessionInbound = void 0), e.lastKnownCrossSessionInbound !== void 0))
    Gto(e.lastKnownCrossSessionInbound);
}
function c(e) {
  let r = b();
  if (!r) return;
  (Xr().lastKnownPostTurnSummary = e), r.reportMetadata({ post_turn_summary: e });
}
function b() {
  let e = Xr(),
    r = e.replHandle ?? e.sdkHostedHandle;
  return !r || r.outboundOnly || r.noHistoryBackfill || I() ? void 0 : r;
}
function I() {
  let e = Xr().remoteEgressSuppressed;
  return e === null || e();
}
function vbt(e, r) {
  if ((e?.notifyMetadataChanged({ post_turn_summary: r }), e?.onMetadataChanged)) return;
  try {
    c(r);
  } catch (n) {
    i(n);
  }
}
function MSa() {
  Xr().lastKnownPostTurnSummary = null;
}
function DSa() {
  let e = Xr().lastKnownPostTurnSummary;
  if (e) c(e);
}
function f8e(e) {
  let r = Xr(),
    n = r.replHandle ?? r.sdkHostedHandle;
  if (!n || n.outboundOnly) return;
  if (((r.lastKnownModel = e), r.lastReportedModel === e)) return;
  (r.lastReportedModel = e), n.reportMetadata({ model: e });
}
function LSa() {
  let e = Xr();
  if (((e.lastReportedModel = void 0), e.lastKnownModel !== void 0)) f8e(e.lastKnownModel);
}
function HSa() {
  Xr().contextUsageMirror?.resend();
}
function Q3s(e, r) {
  let n = Xr(),
    o = n.replHandle ?? n.sdkHostedHandle,
    d = y(e);
  if (
    !o ||
    o.outboundOnly ||
    o.noHistoryBackfill ||
    r() ||
    n.lastReportedArtifacts === d ||
    (e.length === 0 && n.lastKnownArtifacts === void 0)
  )
    return;
  (n.lastKnownArtifacts = e),
    (n.lastReportedArtifacts = d),
    (n.artifactsEgressSuppressed = r),
    o.reportMetadata({ artifacts: e.length === 0 ? null : e });
}
function NSa() {
  let e = Xr();
  if (((e.lastReportedArtifacts = void 0), e.lastKnownArtifacts && e.artifactsEgressSuppressed))
    Q3s(e.lastKnownArtifacts, e.artifactsEgressSuppressed);
}
function Kxn() {
  let e = vce();
  return e ? qh(e.bridgeSessionId) : void 0;
}
function AKo() {
  let e = Kxn();
  return e ? q2e(e) : void 0;
}
function CKo() {
  let e = _c();
  return e && !e.outboundOnly ? qh(e.bridgeSessionId) : void 0;
}
function FSa() {
  return vce()?.selfTitle;
}
function TFt(e, r) {
  let n = _c() ?? iE();
  if (n && Bn(n.bridgeSessionId) === Bn(e)) n.selfTitle = p(r);
}
function bqd(e) {
  let { ownMirrorBodies: r, resumedMirrorBody: n } = Xr(),
    o = Bn(e.id);
  return r.has(o) || (e.offline === !0 && o === n);
}
function g(e) {
  let r = Xr();
  if (typeof e?.bridgeSessionId === "string") r.ownMirrorBodies.add(Bn(e.bridgeSessionId));
  return e !== null && r.retiredHandles.has(e) ? null : e;
}
export {
  TKo,
  iE,
  X3s,
  Wto,
  _qr,
  _c,
  yke,
  J3s,
  EFt,
  CSa,
  RSa,
  xSa,
  YQt,
  PSa,
  mFd,
  OSa,
  vce,
  Gto,
  ISa,
  vbt,
  MSa,
  DSa,
  f8e,
  LSa,
  HSa,
  Q3s,
  NSa,
  Kxn,
  AKo,
  CKo,
  FSa,
  TFt,
  bqd,
};
