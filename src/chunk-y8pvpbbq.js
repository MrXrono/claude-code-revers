// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Rha } from "/$bunfs/root/chunk-0fpehfyn.js";
import {
  uKr,
  fKr,
  pKr,
  Nzo,
  Fzo,
  $zo,
  Uzo,
  mKr,
  hKr,
  gKr,
  yKr,
  _Kr,
  SKr,
  GRn,
} from "/$bunfs/root/chunk-ymvqce1j.js";
import { uc } from "/$bunfs/root/chunk-y7w6vvz5.js";
var r = Object.freeze({}),
  i = Object.freeze({}),
  aKr = {
    bagelActive: void 0,
    bagelUrl: void 0,
    bagelPanelVisible: void 0,
    computerUseMcpState: void 0,
    denialTracking: void 0,
    activeGoal: void 0,
    remoteAutocompactState: void 0,
    remoteSessionCostUsd: void 0,
    frameOpenFailedPath: null,
    frameOpenFailedSeen: !1,
    artifactWatchApproved: !1,
    artifactDbWriteApproved: !1,
    artifactDbWriteHumanApproved: !1,
    artifactDbReadConsentSlugs: fKr,
    artifactDbReadHumanConsentSlugs: pKr,
    artifactReadConsentSlugs: Nzo,
    artifactConsentEpoch: 0,
    artifactAssetUploadConsentSlugs: mKr,
    artifactAssetUploadHumanConsentSlugs: hKr,
    artifactAssetReadConsentSlugs: Fzo,
    artifactAssetReadHumanConsentSlugs: $zo,
    artifactOutsideOrgConsentSlugs: Uzo,
    artifactHandlersReadConsentSlugs: gKr,
    artifactHandlersReadHumanConsentSlugs: yKr,
    artifactHandlersWriteConsentSlugs: _Kr,
    artifactHandlersWriteHumanConsentSlugs: SKr,
    artifactRoomJoinConsentSlugs: GRn,
    artifactPlanPublishConsentPaths: uKr,
    prResolvedThisSession: !1,
    ultrareviewOverageConfirmed: !1,
    artifactReadVersions: r,
    artifactReadObservers: i,
  },
  n = {
    artifactReadConsentSlugs: Nzo,
    artifactAssetReadConsentSlugs: Fzo,
    artifactAssetReadHumanConsentSlugs: $zo,
    artifactOutsideOrgConsentSlugs: Uzo,
  },
  o = uc(n);
function lKr(e) {
  return o.every((t) => e[t] === n[t]) ? e : { ...e, ...n };
}
var _ = uc(aKr);
function dKr(e) {
  let t = e.webBrowser,
    s = t.view === void 0 && t.logs.length === 0 && t.unreadErrors === 0 && t.unreadWarnings === 0,
    S =
      Object.keys(e.artifactReadVersions ?? {}).length === 0 &&
      Object.keys(e.artifactReadObservers ?? {}).length === 0;
  if (
    s &&
    S &&
    _.every((a) => a === "artifactReadVersions" || a === "artifactReadObservers" || e[a] === aKr[a])
  )
    return e;
  return { ...e, ...aKr, webBrowser: s ? t : { ...Rha(), cleanupRegistered: t.cleanupRegistered } };
}
function cKr(e) {
  if (e().webBrowser.view && typeof Bun < "u" && "WebView" in Bun)
    return (Bun.WebView.closeAll(), !0);
  return !1;
}
export { aKr, lKr, dKr, cKr };
