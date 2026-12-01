// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { cvt, Gc, on, wD, K_, v3o, jR, Vt, Inn, $gd, hm } from "/$bunfs/root/chunk-jcvt2azr.js";
import { We, er } from "/$bunfs/root/chunk-j1694q4f.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { vM, ml } from "/$bunfs/root/chunk-16659z4r.js";
import { Wn, bQr, PD, vdt, e6, AQr } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { S0a } from "/$bunfs/root/chunk-y08vgvnd.js";
import { Eo, Kie } from "/$bunfs/root/chunk-f5webssj.js";
import { JZt } from "/$bunfs/root/chunk-6n9e6neq.js";
import { GA } from "/$bunfs/root/chunk-n8pccja5.js";
import { wt } from "/$bunfs/root/chunk-e94tej22.js";
import { l9, wXn } from "/$bunfs/root/chunk-8g3aqg7n.js";
import { Va } from "/$bunfs/root/chunk-s85074e6.js";
import { U9, Rg } from "/$bunfs/root/chunk-qeqysmdn.js";
import { tH, Gsd, mqo, zsd, Ksd } from "/$bunfs/root/chunk-znjh9sz3.js";
import { Uc } from "/$bunfs/root/chunk-472q6bep.js";
import { dm, Ym, OR } from "/$bunfs/root/chunk-a5tssvjj.js";
import { ZE } from "/$bunfs/root/chunk-jjnvzb5x.js";
import { FO } from "/$bunfs/root/chunk-cgb727be.js";
import { vr } from "/$bunfs/root/chunk-eyq7w5d2.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { vn } from "/$bunfs/root/chunk-tvkg5ts3.js";
import { yM, man, go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { No } from "/$bunfs/root/chunk-g9vxew3r.js";
var m = jR.deferralOf;
var hNd = jR.describedOnce;
var gNd = jR.forgetDescribed;
var yVl = jR.recordDeferral;
function koa(e) {
  let o = e.mcpInfo;
  if (o?.serverType === void 0) return;
  return Object.freeze({
    type: o.serverType,
    ...(o.describedOrigin !== void 0 && { origin: o.describedOrigin }),
    ...(o.describedConnectorId !== void 0 && { connectorId: o.describedConnectorId }),
  });
}
function _Vl(e) {
  return jR.describedServerEpoch(e.name, koa(e));
}
var yNd = jR.invalidateToolDescriptions;
var _Nd = jR.isToolDescribeHooked;
var iUr = jR.isToolDescribeHookedForBuild;
var SNd = jR.setToolDescribeBuildPresence;
var wNd = jR.setToolDescribePresence;
var yGs = jR.cacheBreakerOf,
  L = jR.flaggedPlacementOf;
var bNd = jR.isHookDescribed;
var kNd = jR.isRewrittenByHook;
var vNd = jR.redescribeEpoch;
var ENd = jR.redescribeTools;
var TNd = jR.resolveToolDescription;
var ANd = jR.setToolDescribeResolver;
var M = "tengu_snoopy_thimble";
function tSt(e) {
  return (
    e.alwaysLoad === !0 &&
    (e.mcpInfo?.serverOrigin === "directory" || e.mcpInfo?.serverOrigin === "custom") &&
    ml() &&
    Vt(M, !1) === !0
  );
}
var C = "tengu_memoized_wreath";
function gUo(e) {
  return tSt(e) && Vt(C, !1) === !0;
}
var k = "tengu_mossy_gable",
  P = new Set([
    "Adobe",
    "Adobe_for_creativity",
    "Firecrawl",
    "Granola",
    "Idiolect",
    "Intuit_QuickBooks",
    "Pipedrive",
  ]);
function boa(e) {
  return P.has(e);
}
function gGs(e, o) {
  let r = new Set(o),
    n = new Set();
  for (let t of e) {
    if (t.mcpInfo === void 0 || !r.has(t.name)) continue;
    let a = Nn(t.mcpInfo.serverName);
    if (boa(a) && tSt(t) && !gUo(t)) n.add(a);
  }
  return n.size > 0 && Vt(k, !1) === !0 ? [...n].sort() : [];
}
function yUo(e) {
  return K_(e) && !v3o(e.model) && !JZt(e.canonical);
}
function $9t(e) {
  return e.describesSystemTurns ?? (e.model !== void 0 && yUo(wD(e.model)));
}
var u = new Map([
  [e6, !0],
  [PD, !0],
  [vdt, !1],
  ...[
    [bQr, !1],
    ["create_artifact", !0],
    ["device_list_dir", !1],
    ["device_request_delete_permission", !1],
    ["get_device_info", !1],
    ["list_artifacts", !0],
    ["list_devices", !1],
    ["list_legacy_live_artifacts", !0],
    ["project_memory_read", !1],
    ["project_memory_write", !1],
    ["update_artifact", !0],
  ].map(([e, o]) => [go(Wn, e), o]),
]);
function _Uo(e) {
  return (
    e.isMcp === !0 &&
    e.mcpInfo?.serverName === Wn &&
    (u.get(e.name) === !0 || e.name.startsWith(AQr))
  );
}
var T = "tengu_noble_twilight",
  _ = "tengu_abundant_owl",
  B = 64;
function O(e) {
  return Array.isArray(e) && e.length <= B ? No(e).filter(man) : [];
}
function w(e) {
  return e.isMcp === !0 && e.alwaysLoad === !0 && e.mcpInfo?.source === "plugin";
}
function pXn(e) {
  return w(e) && ml();
}
function aUr(e) {
  return pXn(e) && O(Vt(T, [])).includes(e.name);
}
function b(e) {
  return pXn(e) && (Vt(_, !0) !== !1 || aUr(e));
}
function SVl(e) {
  if (e.isMcp !== !0 || e.mcpInfo?.source !== "plugin" || !man(e.name) || !We()) return !1;
  try {
    return ml() && X(_, { safe: !0 });
  } catch (o) {
    return (i(H(o)), !0);
  }
}
function Eoa(e, o) {
  return (
    e.mcpInfo?.source === "plugin" &&
    ml() &&
    o.some(
      (r) =>
        r.type === "attachment" &&
        r.attachment?.type === "deferred_tools_delta" &&
        r.attachment.toolSearchAbsent !== !0 &&
        No(r.attachment.surfacedNames).includes(e.name),
    )
  );
}
function wVl(e) {
  return pXn(e) || (e.mcpInfo?.source === "plugin" && ml() && O(Inn(T, [])).includes(e.name));
}
function mXn(e) {
  return u.has(e);
}
function bVl() {
  return We() && ml() && (Kie()?.linkedComputerToolsFoundDefinitionsOffered ?? cvt());
}
function h() {
  return We() && ml();
}
function c(e) {
  return e.isMcp === !0 && e.alwaysLoad === !0 && e.mcpInfo?.serverName === Wn && mXn(e.name);
}
function kVl(e, o, r) {
  return (
    c(e) && We() && ml() && (Eo().linkedComputerToolsFoundDefinitionsOffered ??= cvt()) && wXn(o, r)
  );
}
var R3e = "ShareOnboardingGuide",
  voa = `Upload the ONBOARDING.md in the current directory and return a share link teammates can open in Claude Code. Call this after the user has confirmed the final content.

When called with the default mode='check': if a local ONBOARDING.md is present, uploads it to the most-recently-updated org guide (or creates one if none exist) and returns a fresh link. If no local file is present, returns the existing link without uploading (status: has_existing).`;
var F = import.meta.require("/$bunfs/root/chunk-j9jnjpn6.js").BRIEF_TOOL_NAME,
  v = new Set([OR, Uc, R3e]),
  U = `Fetches full schema definitions for deferred tools so they can be called.

Deferred tools appear by name in <system-reminder> messages.`,
  G = `Fetches full schema definitions for deferred tools so they can be called.

Deferred tools appear by name in a message from the system.`,
  V =
    " Until fetched, only the name is known \u2014 there is no parameter schema, so the tool cannot be invoked.",
  W = ` Until fetched, only the name is known \u2014 there is no parameter schema, so calling the tool fails with InputValidationError. When any instruction, system reminder, or other tool's description names a deferred tool, fetch it with query "select:<name>" before calling it.`,
  j = ` This tool takes a query, matches it against the deferred tool list, and returns the matched tools' complete JSONSchema definitions inside a <functions> block. Once a tool's schema appears in that result, it is callable exactly like any tool defined at the top of the prompt.

Result format: each matched tool appears as one <function>{"description": "...", "name": "...", "parameters": {...}}</function> line inside the <functions> block \u2014 the same encoding as the tool list at the top of this prompt.

Query forms:
- "select:Read,Edit,Grep" \u2014 fetch these exact tools by name
- "notebook jupyter" \u2014 keyword search, up to max_results best matches
- "+slack send" \u2014 require "slack" in the name, rank by remaining terms`;
function DJ(e, o, r) {
  return m(e.name) ?? v0t(e, o, r);
}
function v0t(e, o, r = {}) {
  if (e.alwaysLoad === !0) return !1;
  if (lUr(e, o)) return !1;
  if ((r.isCodeModeOnly ??= U9())) return !1;
  return E(e, r);
}
function Toa(e) {
  let o = m(e.name);
  if (o !== void 0) return o;
  if (e.alwaysLoad === !0 || lUr(e)) return !1;
  return E(e, {});
}
function E(e, o) {
  if (e.isMcp === !0 && !yM(e)) return !0;
  if ((o.areRareBuiltinsDeferred ??= Gsd()) && GA(e, v)) return !0;
  if (((o.guidance ??= mqo()), GA(e, o.guidance.defer) && D(e, o.guidance) !== void 0)) return !0;
  return e.shouldDefer === !0;
}
function lUr(e, o) {
  return y(e, o) || K(e) || g(e);
}
function S() {
  return Ksd((e) => l9(er(), typeof e === "string" ? on(e) : Gc()));
}
function y(e, o = tH(), r = !1) {
  if (o.length > 0 && GA(e, o) && !(r && e.isMcp !== !0 && S())) return !0;
  if (e.isMcp === !0) return !1;
  if (e.name === vr) return !0;
  if (e.name === Va) return !0;
  if (e.name === wt) {
    let n = import.meta.require("/$bunfs/root/chunk-mj8kzjca.js");
    if (n.isForkSubagentEnabled()) return !0;
  }
  if (e.name === F) return !0;
  if (g(e) && !zsd()) return !0;
  return !1;
}
function K(e) {
  let o = [vn, dm, Ym].includes(e.name) && hm();
  return e.isMcp !== !0 && (e.name === ZE || o) && s.CLAUDE_CODE_SESSION_KIND === "bg";
}
function g(e) {
  return e.isMcp !== !0 && e.name === FO && vM();
}
function aB(
  e,
  o,
  r,
  {
    toolSearchAbsent: n = !1,
    placements: t = "hooks",
    nonDeferrableBuiltins: a,
    walk: f = {},
  } = {},
) {
  let l = t === "hooks" ? m(e.name) : void 0;
  if (l !== void 0) {
    if (!(o?.has(e.name) === l && L(e.name) !== l)) return l;
  }
  if (n) {
    if (o === void 0) return !1;
  } else if (o === void 0) return t === "hooks" ? DJ(e, a, f) : v0t(e, a, f);
  if (r !== void 0 && (f.isPoolHidden ??= Rg(r))) return !1;
  let d = !o.has(e.name);
  if (y(e, a, d && o.has(vr))) return !1;
  return d;
}
function Aoa(e) {
  let o = mqo(),
    r = D(e, o);
  return r !== void 0 && (e.alwaysListsWhenToUse === !0 || o.whenToUse) && DJ(e)
    ? `${e.name}: ${r}`
    : e.name;
}
function D(e, o) {
  return (e.isMcp === !0 ? void 0 : o.sentences.get(e.name)) ?? e.whenToUse;
}
function _Gs(e = {}) {
  return ($9t(e) ? G : U) + ($gd() ? W : V) + j;
}
function SGs(e, { heldInlineTools: o, nonDeferrableBuiltins: r, listed: n }) {
  return N(e, o, r) && !n.has(e.name);
}
function dUr(e, o) {
  return b(e) || gUo(e) || (e.isMcp !== !0 && GA(e, o) && S());
}
function wGs(
  e,
  { heldInlineTools: o, nonDeferrableBuiltins: r, listed: n, settled: t, loaded: a, pool: f },
) {
  return (
    c(e) &&
    n.has(e.name) &&
    !t.has(e.name) &&
    S0a.includes(e.name) &&
    h() &&
    !a.has(e.name) &&
    N(e, o, r) &&
    f.some((l) => l.mcpInfo?.serverName === Wn && !S0a.includes(l.name))
  );
}
function N(e, o, r) {
  return o !== void 0 && !DJ(e, r) && (!tSt(e) || gUo(e)) && !_Uo(e);
}
function Coa(e, o) {
  if (e.isMcp === !0 && o.announced.has(e.name) && !c(e)) return;
  if (!aB(e, o.heldInlineTools, void 0, { nonDeferrableBuiltins: o.nonDeferrableBuiltins })) return;
  if (wGs(e, o)) return "resurfaced";
  if (o.announced.has(e.name)) return;
  if (o.listed.has(e.name)) return o.withdrawn.has(e.name) ? "again" : void 0;
  return SGs(e, o) && !dUr(e, o.nonDeferrableBuiltins) ? "surfaced" : void 0;
}
export {
  tSt,
  gUo,
  boa,
  gGs,
  hNd,
  gNd,
  yVl,
  koa,
  _Vl,
  yNd,
  _Nd,
  iUr,
  SNd,
  wNd,
  yGs,
  bNd,
  kNd,
  vNd,
  ENd,
  TNd,
  ANd,
  R3e,
  voa,
  yUo,
  $9t,
  _Uo,
  pXn,
  aUr,
  SVl,
  Eoa,
  wVl,
  mXn,
  bVl,
  kVl,
  DJ,
  v0t,
  Toa,
  lUr,
  aB,
  Aoa,
  _Gs,
  SGs,
  dUr,
  wGs,
  Coa,
};
