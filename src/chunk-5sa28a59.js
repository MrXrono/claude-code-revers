// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wit, F_a, $_a, U_a } from "/$bunfs/root/chunk-vdhp21md.js";
import { rDi } from "/$bunfs/root/chunk-54aawv3v.js";
import { xha } from "/$bunfs/root/chunk-0fpehfyn.js";
import { Jwl } from "/$bunfs/root/chunk-q3cwa3xm.js";
function Ybs(t) {
  t((e) => (e.ultrareviewOverageConfirmed ? e : { ...e, ultrareviewOverageConfirmed: !0 }));
}
function s(t) {
  return (e) => t((o) => ({ ...o, pendingMemoryUpdates: [...o.pendingMemoryUpdates, e] }));
}
function n(t) {
  t((e) => (e.prResolvedThisSession ? e : { ...e, prResolvedThisSession: !0 }));
}
function cmn(t) {
  let e = (o) =>
    t((r) => {
      let i = typeof o === "function" ? o(r.toolPermissionContext) : o;
      return r.toolPermissionContext === i ? r : { ...r, toolPermissionContext: i };
    });
  return { setToolPermissionContext: e, setSessionToolPermissionContext: e };
}
function umn(t, e) {
  return {
    markPrResolvedThisSession: () => n(e),
    isUltrareviewOverageConfirmed: () => t().ultrareviewOverageConfirmed,
    markUltrareviewOverageConfirmed: () => Ybs(e),
    getAdvisorSetting: () => t().advisorModel,
    getMcp: () => t().mcp,
    getProactivityLevel: () => t().proactivityLevel,
    getWebBrowser: () => t().webBrowser,
    ...cmn(e),
    setWebBrowserSlice: xha(e),
    setArtifactReadVersion: F_a(e),
    getArtifactReadObservation: wit(t),
    artifactRegistries: rDi(t, e),
    setArtifactContractTarget: $_a(e),
    getArtifactContractTarget: U_a(t),
    enqueuePendingMemoryUpdate: s(e),
    agentLifecycle: Jwl(t, e),
  };
}
export { Ybs, cmn, umn };
