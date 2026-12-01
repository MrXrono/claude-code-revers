// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { NCt, qtr, fP, Kr, ynr, vU, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import {
  rio,
  wpd,
  SRa,
  rz,
  zf,
  on,
  ngd,
  kD,
  D$,
  cy,
  $xa,
  Xxa,
  BFe,
  _e,
  Oao,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { fU } from "/$bunfs/root/chunk-592bdwx6.js";
import { t, ts } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { oy, Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { P, ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import {
  lP,
  Nxd,
  Fxd,
  $xd,
  dP,
  Ban,
  Lpo,
  qer,
  Dss,
  $W,
  Yer,
  Lss,
  nCt,
  XZ,
  Nss,
  Fss,
  Jer,
  RTe,
  zui,
  Fpo,
  jss,
  Wss,
  u2a,
  Bxd,
  Gan,
  $po,
  oCt,
  Qer,
  m2a,
  D_e,
  Van,
} from "/$bunfs/root/chunk-2zt9v3a9.js";
import { eAt, Wh, Kd, li, CAt, x6, oTe, HVe, Qin, fGa, Qw } from "/$bunfs/root/chunk-km97xqf9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { dtr, kut, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { rl, qFn, jz } from "/$bunfs/root/chunk-16659z4r.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Fa } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { dae, GEt, Hdt, n6 } from "/$bunfs/root/chunk-3qwvswtn.js";
import { RFn, o, M, j, I, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { Jn, moe, ve, ljt, rTt, vc, djt } from "/$bunfs/root/chunk-b6qnje9k.js";
import {
  qri,
  yvd,
  Svd,
  Fdt,
  Tz,
  B7o,
  cNa,
  tsi,
  uNa,
  bvd,
  fNa,
  $dt,
  r6,
  qEt,
  _W,
  Kvd,
  fsi,
  En,
  sR,
  Q$,
  ge,
  zdt,
  vd,
  $rn,
  Mg,
  rjt,
  F7,
  Uv,
  M0n,
  A$e,
} from "/$bunfs/root/chunk-xs6bnakv.js";
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { t8o } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { p1 } from "/$bunfs/root/chunk-92yg74mg.js";
import { Es, rs, Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { gFa, yFa, sEd } from "/$bunfs/root/chunk-td9w3nc8.js";
import { bsi, tEd, oEd } from "/$bunfs/root/chunk-q25ar9dv.js";
import { Lue, MHa, Dri, WHa, Y1t, b0n, Fv } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { nIe, Gdo } from "/$bunfs/root/chunk-aaeye8h9.js";
import { Y0a, J0a } from "/$bunfs/root/chunk-tgngjq0q.js";
import { NLn, r0a, s0a, $Ln, Koi, yS, O1t } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { DQ, Xp } from "/$bunfs/root/chunk-kfr5ym5a.js";
import { gD } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { ad } from "/$bunfs/root/chunk-2dspr0xa.js";
import { Xcd, IS } from "/$bunfs/root/chunk-48jftcjh.js";
import { Qcd, h6o } from "/$bunfs/root/chunk-2npg8zf5.js";
import { Zcd } from "/$bunfs/root/chunk-tz6y0ezq.js";
import { Hud, Fud, $ud } from "/$bunfs/root/chunk-gvep5y8h.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { yUe, Kt, Do } from "/$bunfs/root/chunk-h56r03bj.js";
import { Wb } from "/$bunfs/root/chunk-qgt4bfek.js";
import { qn, io, Hs } from "/$bunfs/root/chunk-c2tms4qc.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { sd } from "/$bunfs/root/chunk-xt4h617p.js";
function fXs(e, { bareThousands: n }) {
  let r = e.trim(),
    l = r.slice(-1).toLowerCase(),
    p = l === "m" ? 1e6 : l === "k" ? 1000 : void 0,
    g = p === void 0 ? oy(r) : parseFloat(r) * p,
    C = n && p === void 0 && g >= 100 && g <= 1000 ? g * 1000 : g;
  if (!Number.isSafeInteger(Math.round(C)) || C < 1) return { kind: "unusable" };
  if (C < fU) return { kind: "below_minimum", tokens: Math.min(fU - 1, Math.round(C)) };
  return { kind: "in_range", tokens: Math.round(C), suffixed: p !== void 0 };
}
function pXs(e) {
  if (e === void 0) return;
  let n = q(e);
  switch (n.kind) {
    case "in_range":
      return n.tokens;
    case "below_minimum":
      return fU;
    case "unusable":
      return;
  }
}
function W$t(e) {
  if (e === void 0) return null;
  let n = q(e);
  return n.kind === "in_range" ? null : Se(e, n);
}
function Kcd(e, n) {
  if (e === void 0) return;
  let r = q(e);
  switch (r.kind) {
    case "in_range":
      c("compact_window_env", { shorthand: r.suffixed });
      return;
    case "below_minimum":
      a(
        "compact_window_env",
        fXs(e, { bareThousands: !0 }).kind === "in_range"
          ? "below_minimum_flag_accepts"
          : "below_minimum",
      );
      break;
    case "unusable":
      m("compact_window_env", "unusable");
      break;
  }
  let l = Se(e, r);
  if (n.interactive) {
    t(`[autocompact] ${l}`, { level: "warn" });
    return;
  }
  n.headless(l);
}
function q(e) {
  return fXs(e, { bareThousands: !1 });
}
var Ce = 32;
function Se(e, n) {
  let l = `CLAUDE_CODE_AUTO_COMPACT_WINDOW="${ne(e, Ce).replace(/[^\w.,+ $%{}=;-]+/g, "?")}${e.length > Ce ? "\u2026" : ""}"`,
    p = `${fU / 1000}k`,
    g = `Set it to a size of at least ${p}, such as 200k or 200000, or unset it.`;
  switch (n.kind) {
    case "below_minimum":
      return `${l} reads as ${n.tokens.toLocaleString("en-US")} ${P(n.tokens, "token")}, so Claude Code treats it as the ${p} minimum. ${g}`;
    case "unusable":
      return `${l} isn't a usable size, so Claude Code ignores it. ${g}`;
  }
}
function Z(e, n) {
  return $xd.test(e)
    ? "invalid-name"
    : typeof n !== "string"
      ? "non-string-value"
      : n.includes("\x00")
        ? "nul-in-value"
        : void 0;
}
var rso = {
  "invalid-name": "it isn't a valid environment variable name",
  "non-string-value": "its value isn't a string",
  "nul-in-value": "its value contains a NUL character",
};
function hYr(e) {
  let n = Object.entries(e),
    r = n.flatMap(([p, g]) => {
      let _ = Z(p, g);
      return _ === void 0 ? [] : [{ name: p, problem: _ }];
    });
  if (r.length === 0) return { kept: e, dropped: r };
  let l = new Set(r.map((p) => p.name));
  return { kept: Object.fromEntries(n.filter(([p]) => !l.has(p))), dropped: r };
}
var Oe = 200;
function Je(e) {
  return e === 1 ? "1 character" : `${e} characters`;
}
function E9e(e) {
  return ts(e)
    .slice(1, -1)
    .replace(/[^\x20-\x7e]/g, (n) => `\\u${n.charCodeAt(0).toString(16).padStart(4, "0")}`);
}
function rtn(e) {
  let n = e.indexOf("="),
    r = n === -1 ? e : e.slice(0, n),
    l = r.length > Oe,
    p = `"${E9e(l ? r.slice(0, Oe) : r)}"${l ? "\u2026" : ""}`;
  return n === -1 ? p : `${p} (then '=' and ${Je(e.length - n - 1)}, not shown)`;
}
var qe = null;
function he(e) {
  qe = e;
}
var Ze = new Set(["ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "CLAUDE_CODE_OAUTH_TOKEN"]),
  Qe = new Set(Wb);
function et() {
  let e = Mg();
  return (
    e !== null &&
    (e.forceLoginOrgUUID !== void 0 || e.forceLoginMethod !== void 0) &&
    e.allowNestedModelAccessUnderForceLogin !== !0 &&
    e.policyHelper === void 0 &&
    e.policyHelpers === void 0
  );
}
function Q(e, n) {
  let r = s.CLAUDE_CODE_RUNNER_MODEL_SOCKET === void 0 ? void 0 : wpd();
  if (r === void 0) return;
  try {
    let l = rjt(),
      p = rs().filter((O) => O !== "policySettings" && !Fdt(O)),
      g = { ...process.env, ...Object.fromEntries(r) },
      _ = [
        ...Object.entries(e() ?? {}),
        ...p.flatMap((O) => Object.entries(ge(O)?.env ?? {}).filter(([S]) => !$W(O) || !n(S))),
        ...l.envs.flatMap((O) => Object.entries(O)),
      ].filter(([O]) => g[O] === void 0),
      C = ngd({
        settingsCredential: _.some(([O, S]) => Ze.has(O) && String(S).trim() !== ""),
        settingsApiKeyHelper: l.apiKeyHelper || p.some((O) => ge(O)?.apiKeyHelper !== void 0),
        settingsProvider: _.some(([O, S]) => Qe.has(O) && Le(S)),
        tokenFile: [dae, GEt].some((O) => Hdt(O, "credential") !== null),
        storedSignIn: Xxa(),
        machinePolicyUnread: l.unread,
        underCI: Le(!1),
        isSignInPinned: et,
      });
    if ((SRa(C), C !== void 0 && r.length > 0)) DQ();
  } catch (l) {
    try {
      SRa("settings_check_threw"), DQ();
    } catch {}
    i(
      new A(
        `[runner-model-socket] the settings check threw (${H(l).name})`,
        "[runner-model-socket] the settings check threw",
      ),
    );
  }
}
var De = () =>
    o()
      .trim()
      .min(1)
      .max(100)
      .refine((e) => Kt(e) === e),
  tt = f(() =>
    u({
      lead: De(),
      worker: De(),
      effort: j(Fa).optional(),
      coordinator: M().default(!0),
      label: o().trim().min(1).max(60).default("Mix"),
      description: o().trim().min(1).max(200).optional(),
      prompt: o().trim().min(1).max(4000).optional(),
      whenToUse: o().trim().max(4000).optional(),
      removePromptStrings: I(
        o()
          .max(2000)
          .refine((e) => e.trim() !== ""),
      )
        .max(20)
        .optional(),
      agents: Te(
        o().regex(/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/),
        u({
          description: o().trim().min(1).max(2000),
          prompt: o().trim().min(1).max(8000),
          effort: j(Fa).optional(),
        }),
      )
        .refine((e) => Object.keys(e).length <= 5)
        .optional(),
    }),
  ),
  Ae = f(() =>
    tt()
      .omit({ coordinator: !0 })
      .extend({
        lead: o().trim().min(1).max(100),
        label: o().trim().min(1).max(60),
        description: o().trim().max(200).default(""),
      }),
  );
function nt(e) {
  return s.CLAUDE_CODE_SUBAGENT_MODEL === e.worker && s.CLAUDE_CODE_SUBAGENT_MODEL_FORCE;
}
var Vcd = 5000;
function mXs() {
  let e = Jn(),
    n = e.clientDataUrl.document?.entries.find(
      ({ clientData: C }) => C.tengu_zesty_horizon !== void 0,
    ),
    r =
      We() || Zn() || e.providerCache.servedMixRecipe?.accountEpoch !== vU()
        ? void 0
        : e.providerCache.servedMixRecipe,
    l = n !== void 0 ? n.clientData.tengu_zesty_horizon : r?.recipe,
    p = e.modelMix?.mix;
  if (
    l === void 0 ||
    ((p === void 0 || !nt(p)) &&
      (s.CLAUDE_CODE_SUBAGENT_MODEL || s.CLAUDE_CODE_SUBAGENT_MODEL_FORCE))
  )
    return;
  let g = Ae().safeParse(l),
    _ = !g.success
      ? RFn(g.error)
      : n !== void 0 && !n.pattern.test(Kt(g.data.lead))
        ? "its lead does not match its entry's model_pattern"
        : n === void 0 && Do(g.data.lead) !== r?.model
          ? `its lead model is not "${r?.model}", the model this client data was served for`
          : void 0;
  if (!g.success || _ !== void 0) {
    t(`tengu_zesty_horizon ignored: ${_}`, { level: "warn" }),
      a("document_recipe", "recipe_invalid");
    return;
  }
  return { ...g.data, coordinator: !1, source: n !== void 0 ? "document" : "served" };
}
function qcd() {
  let e = Oao()?.tengu_zesty_horizon;
  if (e === void 0) return;
  return Ae().safeParse(e).data;
}
function OQ() {
  return Jn().modelMix?.mix;
}
function gYr(e) {
  let n = Jn(),
    r = n.modelMix?.replaced ?? {
      subagentModel: s.CLAUDE_CODE_SUBAGENT_MODEL,
      subagentModelForce: s.CLAUDE_CODE_SUBAGENT_MODEL_FORCE,
      coordinator: ad(),
    };
  return (
    (n.modelMix = { mix: e, replaced: r }),
    s.set("CLAUDE_CODE_SUBAGENT_MODEL", e.worker),
    s.set("CLAUDE_CODE_SUBAGENT_MODEL_FORCE", !0),
    c("document_recipe"),
    r.coordinator
  );
}
function ee() {}
function i6o() {
  let e = Jn(),
    n = e.modelMix;
  if (n === void 0) return;
  e.modelMix = void 0;
  let { subagentModel: r, subagentModelForce: l } = n.replaced;
  if (s.CLAUDE_CODE_SUBAGENT_MODEL === n.mix.worker)
    if (r !== void 0) s.set("CLAUDE_CODE_SUBAGENT_MODEL", r);
    else s.unset("CLAUDE_CODE_SUBAGENT_MODEL");
  if (l) s.set("CLAUDE_CODE_SUBAGENT_MODEL_FORCE", !0);
  else s.unset("CLAUDE_CODE_SUBAGENT_MODEL_FORCE");
  return n;
}
function LTa(e) {
  let n = Jn().modelMix?.mix;
  if (n?.source !== void 0 && zf(on(n.lead)) !== zf(on(e))) i6o();
}
var ot = new Set([
    ...oCt,
    "ANTHROPIC_CUSTOM_HEADERS",
    "CLAUDE_CODE_SIMPLE",
    "CLAUDE_CODE_API_KEY_HELPER_TTL_MS",
    "SSLKEYLOGFILE",
    "HOSTALIASES",
    "LOCALDOMAIN",
    "RES_OPTIONS",
  ]),
  it = /^(?:BUN|NODE)_/;
function hXs(e) {
  let n = e.toUpperCase();
  return (
    s.CLAUDE_CODE_LAUNCHER_RUNS_API_KEY_HELPER &&
    s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST &&
    (RTe(n) || ot.has(n) || it.test(n))
  );
}
var rt = "tengu_snappy_sutton",
  st = new Set([
    "CLAUDE_CODE_DISABLE_FEATURE_FLAGS",
    "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC",
    "DISABLE_GROWTHBOOK",
  ]),
  at = new Set([
    "CLAUDE_CODE_PLUGIN_GIT_TIMEOUT_MS",
    "CLAUDE_CODE_SKIP_PLUGIN_MCP_SERVERS",
    "CLAUDE_CODE_SYNC_PLUGIN_INSTALL",
    "CLAUDE_CODE_SYNC_PLUGINS_DOWNLOAD_STALL_MS",
    "CLAUDE_CODE_SYNC_PLUGINS_INSTALL_TIMEOUT_MS",
    "CLAUDE_CODE_SYNC_PLUGINS_MCP_TIMEOUT_MS",
    "CLAUDE_CODE_SYNC_PLUGIN_INSTALL_TIMEOUT_MS",
    "CLAUDE_CODE_SYNC_SKILLS_INSTALL_TIMEOUT_MS",
    "CLAUDE_CODE_SYNC_SKILLS_WAIT_TIMEOUT_MS",
  ]),
  Re = new Set([...st, ...at]);
function te(e, n) {
  switch (e.toUpperCase()) {
    case "CLAUDE_CODE_AUTO_MODE_SERVER":
      return !Le(n);
    case "CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS":
      return Le(n);
    case "CLAUDE_CODE_EXTRA_BODY":
      return !0;
    default:
      return !1;
  }
}
function gXs() {
  return X(rt, { safe: !0 });
}
var dt = new Set([
  "ANTHROPIC_UNIX_SOCKET",
  "ANTHROPIC_BASE_URL",
  "ANTHROPIC_API_KEY",
  "ANTHROPIC_AUTH_TOKEN",
  "CLAUDE_CODE_OAUTH_TOKEN",
  ...XZ.filter((e) => e.startsWith("CLAUDE_CODE_ARTIFACT") || nCt(e)),
]);
function me(e) {
  if (!e || !process.env.ANTHROPIC_UNIX_SOCKET) return e || {};
  let n = {};
  for (let [r, l] of Object.entries(e)) if (!dt.has(r.toUpperCase())) n[r] = l;
  return n;
}
var G = Object.freeze({
  coworkCloud: !1,
  managedByHost: !1,
  managedByHostFlag: !1,
  desktopHost: !1,
  firstPartyCodeTab: !1,
  localThirdPartyDesktop: !1,
  hostOrchestrated: !1,
  storedLoginPinned: !1,
  hybridOrganization: !1,
});
function x() {
  let e = Le(process.env.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST),
    n = rl(),
    r = process.env.CLAUDE_CODE_ENVIRONMENT_KIND,
    l = e || !!process.env.CLAUDE_CODE_HOST_AUTH_ENV_VAR;
  return {
    coworkCloud: Wh(),
    managedByHost: l,
    managedByHostFlag: e,
    desktopHost: n,
    firstPartyCodeTab: process.env.CLAUDE_CODE_ENTRYPOINT === "claude-desktop" && !l,
    localThirdPartyDesktop: qFn(),
    hostOrchestrated: n || r === "byoc",
    storedLoginPinned: Tz(),
    hybridOrganization: Ve(),
  };
}
function Ve() {
  {
    let e = li();
    return e !== null && ((fGa() && CAt()) || x6(e) !== void 0);
  }
  return !1;
}
function a6o() {
  return yYr() !== void 0;
}
function yYr() {
  let e = ce();
  return typeof e === "object" ? e.providerSwitch : void 0;
}
function HTa() {
  return typeof ce() === "object";
}
function NTa() {
  let e = ce();
  return typeof e === "object" && e.providerSwitch === void 0;
}
function ce() {
  {
    let e = li();
    if (e === null) return "none";
    let n = x6(e);
    if (n === void 0) return "none";
    let r = ge("policySettings")?.env,
      l = Qin(e) === "in_force",
      p = Wb.find((C) => n[C] === "1" && (r?.[C] === "1" || (l && s[C])));
    if (p !== void 0) return { providerSwitch: p };
    let g = n.ANTHROPIC_BASE_URL,
      _ = [r?.ANTHROPIC_BASE_URL, l ? s.ANTHROPIC_BASE_URL : void 0];
    return g && _.some((C) => !!C && HVe(C, g)) ? { providerSwitch: void 0 } : "none";
  }
  return "none";
}
var Ee = new Set(["policySettings", "projectSettings", "localSettings"]),
  Et = [],
  lt = [];
var Ge = [],
  xe = ["BUN_ENABLE_CRASH_REPORTING", "BUN_CRASH_REPORT_URL"],
  yXs = new Set([
    gD,
    ...xe,
    "CLAUDE_CODE_STOP_ON_UNUSABLE_PROFILE",
    "CLAUDE_CODE_AUTOMOUNT_ROOTS",
    "CLAUDE_CODE_YOU_SHOULD_KNOW_AUTO_SEND",
    "CLAUDE_CODE_CUSTOM_OAUTH_URL",
    "CLAUDE_CODE_DISABLE_SUBAGENT_HANDBACK",
    "CLAUDE_CODE_DISABLE_REDIRECT_CHECK",
    "CLAUDE_CODE_DISABLE_EARLY_KEY_GUARD",
    "CLAUDE_CODE_SYNC_SKILLS",
    "CLAUDE_CODE_SYNC_PLUGINS",
    "CLAUDE_CODE_TRANSCRIPT_LOCAL_GC",
    "CLAUDE_CODE_CCR_SURFACE",
    "CLAUDE_CODE_INCREMENTAL_REQUEST_BODY",
    "CLAUDE_CODE_GZIP_REQUEST_BODY_BLOCKS",
    "CLAUDE_CODE_DISABLE_RESPONSE_COMPRESSION",
    "CLAUDE_CODE_NORMALIZE_PREFIX_CACHE",
    "CLAUDE_CODE_NORMALIZE_PREFIX_CACHE_VERIFY",
    "CLAUDE_CODE_SKIP_PLUGIN_LOCAL_MCP_SERVERS",
    "CLAUDE_CODE_SKIP_PLUGIN_MCP_BUNDLES",
    "CLAUDE_CODE_SKIP_PLUGIN_MCP_SERVERS",
    "CLAUDE_CODE_SKIP_PLUGIN_MCP_SERVERS_EXCEPT",
    "CLAUDE_CODE_PLUGIN_REMOTE_MCP_REACHABLE_HOSTS_HINT",
    "CLAUDE_CODE_RELAUNCH_PROACTIVITY_BASELINE",
    "CLAUDE_CODE_RELAUNCH_PROACTIVITY_DECIDED",
    "CLAUDE_CODE_RELAUNCH_PROACTIVITY_EVER_ON",
    "CLAUDE_CODE_RELAUNCH_PROACTIVITY_LEVEL",
    "CLAUDE_CODE_DISABLE_PROACTIVITY",
    "CLAUDE_CODE_DISABLE_ATTACHMENTS",
    "CLAUDE_CODE_TETHER_LIVE",
    "CLAUDE_CODE_PROGRAM_USE_CASE_ID",
    "CLAUDE_CODE_PROGRAM_USE_CASE_STAMPED",
    "CLAUDE_CODE_BRIDGE_CHILD_AUTO_DEFAULT",
    "CLAUDE_CODE_BRIDGE_CHILD_HELD_TO_AUTO",
    "CLAUDE_CODE_BRIDGE_CHILD_ARTIFACT",
    "CLAUDE_CODE_BRIDGE_CHILD_MACHINE_SETTINGS",
    "CLAUDE_CODE_BRIDGE_CHILD_PROJECTS_ENTRYPOINT",
    "CLAUDE_CODE_BRIDGE_CHILD_CLI_ENTRYPOINT",
    "CLAUDE_CODE_BRIDGE_CHILD_START_DIR",
    "CLAUDE_CODE_MCP_APPS_HOST",
    "CLAUDE_CODE_MCP_APPS_NO_TOOL_ROUTE",
    "CLAUDE_CODE_NOTIFICATIONS_HOST",
    "CLAUDE_CODE_MCP_TOOL_DISCOVERY",
    "CLAUDE_CODE_COORDINATOR_MODE",
    "CLAUDE_CODE_COORDINATOR_EXTRA_TOOLS",
    "CLAUDE_CODE_UPFRONT_TOOLS",
    "CLAUDE_CODE_HOST_PROMPT_SUPERSEDES_RECORD",
    "CLAUDE_CODE_AWAIT_FIRST_MESSAGE",
    "CLAUDE_CODE_REMOTE_TOOLS_PIN_STORED_LOGIN",
    "CLAUDE_CODE_REMOTE_TOOLS_HOST_ALLOWS_UNATTENDED",
    "CLAUDE_CODE_REMOTE_TOOLS_HOST_IDLE_RELEASE_MINUTES",
    "CLAUDE_CODE_SDK_MCP_TOOL_IDLE_TIMEOUT",
    "CLAUDE_CODE_3P_PROBE_WROTE_SONNET_DEFAULT",
    "CLAUDE_CODE_3P_PROBE_WROTE_OPUS_DEFAULT",
    "CLAUDE_CODE_3P_PROBE_WROTE_HAIKU_DEFAULT",
    "CLAUDE_CODE_3P_SEEDED_SONNET_DEFAULT",
    "CLAUDE_CODE_3P_SEEDED_OPUS_DEFAULT",
    "CLAUDE_CODE_SANDBOXED",
    "CLAUDE_CODE_ATTRIBUTION_STATUS_TIMEOUT_MS",
    "CLAUDE_CODE_TOOL_USE_ID",
    "CLAUDE_CODE_DISABLE_ATTRIBUTION_CROSS_REPO",
    "CLAUDE_CODE_DISABLE_WEB_FETCH",
    "CLAUDE_CODE_DISABLE_RESPONSE_COMPARISON",
    "CLAUDE_CODE_DISABLE_MCP_TASKS",
    "CLAUDE_CODE_DISABLE_AGENT_PROGRESS_SUMMARIES",
    "CLAUDE_CODE_DISABLE_CRON",
    "CLAUDE_CODE_DISABLE_ULTRATHINK",
    "CLAUDE_CODE_DISABLE_DESKTOP_SHIP",
    "CLAUDE_CODE_DISABLE_SHIP",
    "CLAUDE_CODE_DISABLE_FILE_MENTIONS",
    "CLAUDE_CODE_DISABLE_SUBAGENT_NAMES",
    "CCR_SESSION_PROFILE",
    "CLAUDE_CODE_OVERLOADED_RETRY_MAX_WAIT_MS",
    "CLAUDE_CODE_MCP_STARTUP_WAIT_MS",
    "CLAUDE_CODE_MCP_CONNECTOR_PREWAIT_MS",
    "CLAUDE_CODE_MCP_PREWAIT_SERVERS",
    "CLAUDE_CODE_MCP_PREWAIT_SERVERS_MS",
    "CLAUDE_CODE_MCP_PREWAIT_SERVERS_MS_BY_NAME",
    "CLAUDE_CODE_SORTED_OTTER",
    "CLAUDE_CODE_SPARE_DEFER_ALL_MCP",
    "CLAUDE_CODE_WOBBLY_TOUCAN",
    "CLAUDE_CODE_SKILL_PROPOSALS",
    "CLAUDE_CODE_PLUGIN_CACHE_DIR",
    "CLAUDE_CODE_PLUGIN_SEED_DIR",
    "CLAUDE_CODE_PLUGIN_MCPB_DIR",
    "CLAUDE_CODE_PLUGIN_DIRS",
    "CLAUDE_CODE_PLUGIN_DIR_WATCH",
    "FORCE_AUTOUPDATE_PLUGINS",
    "CLAUDE_CODE_ENABLE_FUNCTION_HOOKS",
    "CLAUDE_CODE_PLUGIN_ATTRIBUTION",
    "CLAUDE_CODE_SKILL_ATTRIBUTION",
    "CLAUDE_CODE_MODEL_CATALOG_URL",
    "CLAUDE_CODE_MODEL_CATALOG",
    "CLAUDE_CODE_CLIENT_DATA_URL",
    "CLAUDE_CODE_ALLOW_OTHER_MODELS",
    "CLAUDE_CODE_REMOVE_PROMPT_STRINGS",
    ...NLn,
    "CLAUDE_CODE_SUBSCRIPTION_TYPE",
    "CLAUDE_CODE_RATE_LIMIT_TIER",
    ...Fss,
    "CLAUDE_CODE_SANDBOX_LEAVE_DENIES_TO_SRT_WIN",
    "CLAUDE_CODE_SANDBOX_LEAVE_PARENT_FOLDERS_ALONE",
    "CLAUDE_CODE_NANKEEN_KESTREL",
    "CLAUDE_CODE_DISABLE_POWERSHELL_PARSER_OVERLAP",
    "CLAUDE_CODE_DISABLE_DANGEROUS_RM_TIMEOUT",
    "CLAUDE_CODE_DISABLE_SUBSTITUTION_RM_PROMPT",
    "CLAUDE_CODE_DISABLE_POWERSHELL_ALIAS_SHADOW_CHECK",
    "CLAUDE_CODE_DISABLE_POWERSHELL_LIBRARY_LOAD_GUARD",
    "CLAUDE_CODE_DISABLE_INLINE_SHELL_RM_PROMPT",
    "CLAUDE_CODE_STRICT_INLINE_SHELL_RM_PROMPT",
    "CLAUDE_CODE_IGNORE_PERSISTED_TRUST",
    "CLAUDE_CODE_DISABLE_MOUNTED_DRIVE_RM_PROMPT",
    "CLAUDE_CODE_DISABLE_EXPORTED_VARIABLE_PROMPT",
    "CLAUDE_CODE_DISABLE_REDIRECT_DENY_RECHECK",
    "CLAUDE_CODE_EVEN_MORE_DANGEROUSLY_SKIP_PERMISSIONS",
    "CLAUDE_CODE_DISABLE_POWERSHELL_CMD_RM_DENY",
    "CLAUDE_CODE_DISABLE_ULTRAREVIEW_TRUST_CHECK",
    "CLAUDE_CODE_FEDERATION_CACHE_DIR",
    "ANTHROPIC_CONFIG_DIR",
    "XDG_CONFIG_HOME",
    "HOME",
    "APPDATA",
    "USERPROFILE",
    "HOMEDRIVE",
    "HOMEPATH",
    "PROGRAMDATA",
    "ALLUSERSPROFILE",
    "SYSTEMROOT",
    "WINDIR",
    "COMSPEC",
    "SYSTEMDRIVE",
    "PROGRAMFILES",
    "PROGRAMFILES(X86)",
    "PROGRAMW6432",
    "LOCALAPPDATA",
    "PATHEXT",
    "COMMONPROGRAMFILES",
    "COMMONPROGRAMFILES(X86)",
    "COMMONPROGRAMW6432",
    "PSMODULEPATH",
    "HOMESHARE",
    "ONEDRIVE",
    "ONEDRIVECONSUMER",
    "ONEDRIVECOMMERCIAL",
    "CDPATH",
    "PWD",
    "XDG_DATA_HOME",
    "XDG_CACHE_HOME",
    "XDG_STATE_HOME",
    "CLAUDE_CODE_SAFE_MODE",
    "CLAUDE_CODE_SIMPLE",
    "CLAUDE_CODE_HARBOR_KITE",
    "CLAUDE_CODE_HARBOR_KITE_CLOUD",
    "CLAUDE_CODE_HARBOR_KITE_PACING_OFF",
    "CLAUDE_CODE_SILENT_TURN_REMINDER",
    "CLAUDE_CODE_SILENT_TURN_REMINDER_TURNS",
    "CLAUDE_CODE_SILENT_TURN_REMINDER_SECONDS",
    "CLAUDE_CODE_SILENT_TURN_REMINDER_TEXT",
    "CLAUDE_CODE_MODEL_CAPABILITIES",
    "CLAUDE_CODE_ARTIFACT_ROOM",
    "CLAUDE_CODE_BASH_EDIT_DIFF",
    "CLAUDE_CODE_FORWARD_USER_INTENT",
    "CLAUDE_CODE_WHIMSICAL_ELEPHANT",
    "CLAUDE_CODE_CRYPTIC_HORIZON",
    "CLAUDE_CODE_QUIET_GIRAFFE",
    "CLAUDE_CODE_PARSED_WILLOW",
    "CLAUDE_CODE_DAPPER_CUPCAKE",
    "CLAUDE_CODE_DEEP_TWILIGHT",
    "CLAUDE_CODE_SHINY_FOUNTAIN",
    "CLAUDE_CODE_ELEGANT_MIST",
    "CLAUDE_CODE_INDEXED_SALAMANDER",
    "CLAUDE_CODE_ARTIFACT_PRESENCE",
    "CLAUDE_CODE_ARTIFACT_LIVE_WATCH",
    "CLAUDE_CODE_ARTIFACT_OPEN_ACTION",
    "CLAUDE_CODE_ARTIFACT_REPL",
    "CLAUDE_CODE_RESUME_CACHE_WARM",
    "CLAUDE_CODE_ARTIFACT_PREVIEW_EMULATOR",
    "USER_TYPE",
    "CLAUDE_CODE_MESSAGING_SOCKET",
    "CLAUDE_CODE_MESSAGING_TOKEN",
    "CLAUDE_CODE_DISABLE_ADMIN_ENV_UNION",
    "CLAUDE_CODE_MANAGED_SETTINGS_PATH",
    "CLAUDE_CODE_TOASTY_THIMBLE",
    "CLAUDE_CODE_GENTLE_PARASOL",
    "CLAUDE_CODE_STREAMED_BUMBLEBEE_TEXT",
    "CLAUDE_CODE_CURRIED_TRINKET",
    "CLAUDE_CODE_LEGACY_BUNDLE",
    "CCR_ENABLE_BUNDLE",
    "CCR_FORCE_BUNDLE",
    ...Ge.flatMap((e) => e.names),
    "GITHUB_ACTIONS",
    "RUNNER_ENVIRONMENT",
    "CLAUDE_CODE_SUBPROCESS_ENV_SCRUB",
    "ENABLE_BETA_TRACING_DETAILED",
    "BETA_TRACING_ENDPOINT",
    "OTEL_LOG_RAW_API_BODIES",
    ...Yer,
    "CLAUDE_PTY_RECORD",
    "CLAUDE_CODE_DEBUG_LOGS_DIR",
    "CLAUDE_CODE_DIAGNOSTICS_FILE",
    "CLAUDE_CODE_PERFETTO_TRACE",
    "CLAUDE_CODE_FRAME_TIMING_LOG",
    "CLAUDE_CODE_REMOTE_MEMORY_DIR",
    "CLAUDE_COWORK_MEMORY_PATH_OVERRIDE",
    "AUTOMODE_DECISION_LOG",
    "CLAUDE_CONFIG_DIR",
    "CLAUDE_SECURESTORAGE_CONFIG_DIR",
    "CLAUDE_CODE_USE_COWORK_PLUGINS",
    "CLAUDE_CODE_TMPDIR",
    "CLAUDE_TMPDIR",
    "TMPDIR",
    "TMP",
    "TEMP",
    "XDG_RUNTIME_DIR",
    "TERMUX_VERSION",
    "CLAUDE_JOB_DIR",
    "CLAUDE_CODE_DISABLE_BG_STABLE_PATH",
    "CLAUDE_CODE_NATIVE_APP_BUNDLE",
    "CLAUDE_CODE_REMOTE_TOOLS_FORWARD",
    "CLAUDE_CODE_REMOTE_TOOLS_DESKTOP_APP_HOST",
    "CLAUDE_CODE_USER_DIALOG_TIMEOUT_MS",
    "CLAUDE_AFK_TIMEOUT_MS",
    "CLAUDE_AFK_COUNTDOWN_MS",
    "CLAUDE_AX_SCREEN_READER",
    "INK_SCREEN_READER",
    "CLAUDE_CHROME_CLASSIFIER_FLOOR",
    "CLAUDE_CHROME_PERMISSION_MODE",
    "CLAUDE_CODE_ENABLE_CFC",
    "CLAUDE_CODE_WORKFLOW_SUBAGENT_MODEL",
    lP,
    Nxd,
    Fxd,
    ...Et,
  ]),
  _t = ["CLAUDE_AX_", ...Ge.flatMap((e) => e.prefixes), ...lt];
function z(e) {
  let n = e.toUpperCase();
  return yXs.has(n) || _t.some((r) => n.startsWith(r));
}
function FTa(e) {
  return z(e) && !xe.includes(e.toUpperCase());
}
function ct() {
  try {
    let e = import.meta.require("/$bunfs/root/chunk-7vpgmbc8.js");
    return e.getHybridSettingsOrganization() !== null;
  } catch {
    return !0;
  }
  return !1;
}
function Ie(
  e,
  n,
  r,
  l,
  { onGitKeyDropped: p, onFlagSwitchDropped: g, comparesNoValue: _ = !1 } = {},
) {
  let C = ft(e, n, r, l, p, g);
  return _ ? C : ut(C, n, r);
}
function ut(e, n, r) {
  if (!e || !$W(n)) return e;
  let l = new Set(Object.keys(e).filter((p) => p.toUpperCase() === "MCP_TIMEOUT" && Zcd(e[p])));
  for (let p of l)
    if (r?.has(p) === !1)
      r.add(p),
        t(
          `${p} in ${n === "localSettings" ? ".claude/settings.local.json" : ".claude/settings.json"} is ignored: a project's settings can give MCP servers more time to connect, not less. A value that isn't a positive number counts as 30 seconds. To shorten the time, use --settings or managed settings. Your user settings also shorten it unless a project's settings file sets a longer time, and your shell environment does if no other settings file's value applies.`,
          { level: "warn" },
        );
  return l.size === 0 ? e : Hs(e, (p, g) => l.has(g));
}
var ue = se({ keptOut: void 0 }, (e) => {
  e.keptOut = void 0;
});
function l6o() {
  return ue.keptOut;
}
function pt(e, n) {
  return fP() && !D_e(e, n);
}
function Ne(e, n, r) {
  if (!$W(n) || !fP()) return e;
  let l;
  for (let [p, g] of Object.entries(e)) {
    if (!pt(p, g)) continue;
    if (((l ??= { ...e }), delete l[p], r === void 0)) continue;
    ue.keptOut ??= p;
    let _ = `parked:${p}`;
    if (!r.has(_))
      r.add(_),
        t(
          `${p} in ${n === "localSettings" ? ".claude/settings.local.json" : ".claude/settings.json"} is not applied: no host has claimed this pre-started process, and until one does a repository's settings env applies only the names a folder nobody has trusted may set; a claim will be refused and the session started cold.`,
        );
  }
  return l ?? e;
}
function oe(e, n) {
  let r = e.toUpperCase();
  return dtr.has(r) && !kut({ [r]: n });
}
function ft(e, n, r, l, p, g) {
  if (!e || !$W(n)) return e;
  let _ = !0,
    C,
    O = !1;
  for (let S of Object.keys(e)) {
    if (S.toUpperCase() === "CLAUDE_CODE_USE_GATEWAY" && ct()) {
      if (((C ??= { ...e }), delete C[S], r?.has(S) === !1))
        r.add(S),
          t(
            `${S} in ${n === "localSettings" ? ".claude/settings.local.json" : ".claude/settings.json"} is ignored: this computer has an organization sign-in or its cached policy. Set CLAUDE_CODE_USE_GATEWAY in your shell environment, ~/.claude/settings.json or --settings instead.`,
            { level: "warn" },
          );
      continue;
    }
    if ((Re.has(S.toUpperCase()) || te(S, e[S]) || oe(S, e[S])) && r6() && gXs()) {
      g?.(), (C ??= { ...e }), delete C[S];
      let h = dtr.has(S.toUpperCase());
      if (((O ||= h && !oe(S, e[S])), r?.has(S) === !1)) {
        r.add(S);
        let L = n === "localSettings" ? ".claude/settings.local.json" : ".claude/settings.json";
        t(
          oe(S, e[S])
            ? `${S} in ${L} is ignored: in an Anthropic-hosted cloud session, a repository's settings can turn telemetry off but not back on.`
            : te(S, e[S])
              ? `${S} in ${L} is ignored: in an Anthropic-hosted cloud session, a repository's settings can't turn off auto mode's server check. Set it in the cloud environment's variables instead.`
              : `${S} in ${L} is ignored${h ? ", apart from turning telemetry off" : ""}: in an Anthropic-hosted cloud session, a repository's settings can't set it, because it can keep feature flags or required plugins and skills out of the session. Set it in the cloud environment's variables instead.`,
          { level: "warn" },
        );
      }
      continue;
    }
    if (!z(S) || Lss(S, e[S], l) || (m2a.has(S) && Le(e[S])) || $e(S.toUpperCase(), e[S])) continue;
    if (((C ??= { ...e }), delete C[S], r?.has(S) === !1)) {
      r.add(S);
      let h = n === "localSettings" ? ".claude/settings.local.json" : ".claude/settings.json",
        L = tsi.get(S.toUpperCase());
      t(
        L !== void 0
          ? `${S} in ${h} is ignored: a project's settings can only set it to "${L}". Set any other value in ~/.claude/settings.json or managed settings; in a remote or Cowork session, only in the environment Claude Code is started with.`
          : qEt(S, e[S])
            ? `${S} in ${h} is ignored: no settings file can set this key, only the environment Claude Code is started with or Claude Code itself.`
            : S.toUpperCase() === "CLAUDE_CODE_MODEL_CATALOG"
              ? `${S} in ${h} is ignored: a project's settings can only turn the model catalog off ("off"). Set any other value in ~/.claude/settings.json or managed settings.`
              : S.toUpperCase() === "BUN_ENABLE_CRASH_REPORTING"
                ? `${S} in ${h} is ignored: a project's settings can only turn off the upload of the runtime's crash reports, with "0", "false", "no" or "off" and no spaces. Set any other value in ~/.claude/settings.json or managed settings.`
                : `${S} in ${h} is ignored \u2014 project-scoped settings can't set this key. Set it in ~/.claude/settings.json or managed settings instead.`,
        { level: "warn" },
      );
    }
  }
  if (C && O) C.DISABLE_TELEMETRY ||= "1";
  return C ?? e;
}
var gt = { ...rso, "non-string-value": "its value isn't a string, a number or a boolean" };
function W(e, n, r) {
  if (!e) return e;
  let l;
  for (let [p, g] of Object.entries(e)) {
    let _ = g,
      C =
        typeof _ === "string"
          ? _
          : typeof _ === "number" || typeof _ === "boolean"
            ? String(_)
            : void 0,
      O = Z(p, C);
    if (O === void 0) {
      if (C !== void 0 && C !== _) (l ??= { ...e }), (l[p] = C);
      continue;
    }
    (l ??= { ...e }), delete l[p];
    let S = gt[O],
      h = rtn(p),
      L = `${n}:${S}:${h}`;
    if (r !== void 0 && !r.has(L))
      r.add(L), t(`Env key ${h} from ${n} is ignored: ${S}.`, { level: "warn" });
  }
  return l ?? e;
}
var Ct = new Set(["CLAUDE_CODE_TRANSCRIPT_LOCAL_GC"]);
function St(e, n, r) {
  return r === "policySettings" && Ct.has(e.toUpperCase()) && ui(n);
}
var Ot = new Set(["CLAUDE_CODE_ATTRIBUTION_HEADER"]);
function ht(e, n, r) {
  return (
    r === "policySettings" &&
    Ot.has(e.toUpperCase()) &&
    ui(n) &&
    jz() &&
    ynr(Kr()) &&
    ui(Qw()?.env?.[e])
  );
}
var Dt = 200000;
function B(e, n, r, l = "host routing") {
  if (e === void 0 || e.has(n)) return;
  e.add(n);
  let p = E9e(n),
    g = {
      "host routing":
        "this session's provider routing is managed by the host (CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST or a host-auth-callback marker), so settings-sourced provider/auth configuration does not apply.",
      "desktop window":
        "the same settings set ANTHROPIC_BASE_URL to another host. Claude Desktop uses its own address instead, and this size may be meant for a model with a smaller context window. To choose a size for the Code tab, run /autocompact in a new session.",
      "repo tier":
        "repo-committed settings can't re-point the TLS/proxy channel of a session whose credential comes from the host. Set it in ~/.claude/settings.json or managed settings instead.",
      "desktop start":
        "sessions that Claude Desktop starts don't take this variable from this settings source.",
      "desktop route":
        "the same settings also choose a provider, gateway or non-Anthropic base URL. Claude Desktop ignores that choice, so it ignores this variable too. Remove that choice from these settings to apply it.",
      "desktop address":
        'the same settings set ANTHROPIC_BASE_URL to another host. Claude Desktop uses its own address instead, so it ignores this model, which does not start with "claude", or the switch that forces it.',
      "host keeps route":
        "the app that started this session doesn't let a repository's settings set provider, address or key variables, or the ones that the app lists as its own. Set it in your user settings instead.",
    }[l];
  t(`Ignoring ${p} from ${r} \u2014 ${g}`, { level: "warn" });
}
function Ke(e, n, r) {
  return r.localThirdPartyDesktop && n === "policySettings" && e.toUpperCase() === Wss;
}
function je(e, n, r) {
  return r.firstPartyCodeTab && n === "policySettings" && u2a.has(e.toUpperCase());
}
function d6o(e) {
  let n = new Set([...Wb, "CLAUDE_CODE_USE_GATEWAY"]),
    r = new Set(
      Object.keys(moe)
        .flatMap((l) => djt(l))
        .map(({ name: l }) => l)
        .filter((l) => !l.startsWith("AWS_ENDPOINT_URL")),
    );
  return Object.entries(e).some(([l, p]) => {
    let g = l.toUpperCase(),
      _ = p.trim();
    if (g === "ANTHROPIC_BASE_URL") return _ !== "" && !vc(_);
    return n.has(g) ? Le(p) : r.has(g) && _ !== "";
  });
}
var At = new Set([...Nss, ...Jer, "ANTHROPIC_CUSTOM_HEADERS"]);
function Ue(e, n, r, l) {
  if (!e) return {};
  let p = r.managedByHost || (r.desktopHost && Ee.has(n)),
    g = {};
  for (let [_, C] of Object.entries(e)) {
    if (cNa.has(_.toUpperCase()) && !St(_, C, n)) continue;
    if (r.coworkCloud && Qer(_)) {
      B(l, _, n);
      continue;
    }
    if (
      (($dt(_) && (r6() || We())) || !1) &&
      !(n === "policySettings" && _ === "CLAUDE_CODE_CUSTOM_OAUTH_URL" && Qw()?.env?.[_] === C)
    ) {
      if (l !== void 0 && !l.has(_)) {
        l.add(_);
        let S = `Not setting ${E9e(_)} from ${n}: with CLAUDE_CODE_REMOTE true, no settings file can set it. Set it in the environment that Claude Code is started with.`;
        t(S, { level: "warn" }),
          process.stderr.write(`${S}
`);
      }
      continue;
    }
    if (
      r.hybridOrganization &&
      $W(n) &&
      ((RTe(_) && !zui(_)) ||
        Fpo(_) ||
        /^(no_)?grpc_proxy$/i.test(_) ||
        $po.includes(_.toUpperCase()))
    ) {
      if (l !== void 0 && !l.has(_))
        l.add(_),
          t(
            `Ignoring ${E9e(_)} from ${n === "localSettings" ? ".claude/settings.local.json" : ".claude/settings.json"}: your organization's settings apply to this session, so a repository's settings can't set provider, proxy or certificate variables. If you need this value, set it in your shell or your user settings; your organization's connection may still replace it.`,
            { level: "warn" },
          );
      continue;
    }
    if (qri(n) && ((RTe(_) && !zui(_)) || At.has(_.toUpperCase()) || (yvd(_) && !Xe(_, C)))) {
      B(l, _, n, "host keeps route");
      continue;
    }
    if (hXs(_) && !(n === "policySettings" && F7())) {
      if (l !== void 0 && !l.has(_))
        l.add(_),
          t(
            `Ignoring ${E9e(_)} from ${n}: this session's launcher asked Claude Code to fetch the gateway's token itself, so only managed settings and the launcher can set this variable. Set it in one of those.`,
            { level: "warn" },
          );
      continue;
    }
    if (!p) {
      g[_] = C;
      continue;
    }
    if (r.desktopHost && n === "policySettings" && _.toUpperCase() === "CLAUDE_CODE_CERT_STORE") {
      g[_] = C;
      continue;
    }
    if (Ke(_, n, r)) {
      g[_] = C;
      continue;
    }
    if (je(_, n, r)) {
      if (d6o(e)) B(l, _, n, "desktop route");
      else g[_] = C;
      continue;
    }
    if (RTe(_) && (r.managedByHost || !zui(_))) {
      B(l, _, n, r.managedByHost ? "host routing" : "desktop start");
      continue;
    }
    if (r.managedByHost && _.toUpperCase() === "ANTHROPIC_CUSTOM_HEADERS") {
      B(l, _, n);
      continue;
    }
    if (r.managedByHostFlag && (!r.desktopHost || $W(n)) && (Fpo(_) || Gan(_))) {
      B(l, _, n, r.desktopHost ? "repo tier" : "host routing");
      continue;
    }
    g[_] = C;
  }
  return g;
}
function Pe(e, n, r, l, p) {
  if (!e || !r) return e || {};
  let g = {},
    _ = [];
  for (let [C, O] of Object.entries(e)) {
    if (!r.has(C.toUpperCase()) || ht(C, O, n)) {
      g[C] = O;
      continue;
    }
    let S = process.env[C];
    if (
      ((l.desktopHost && n === "policySettings" && jss.some((h) => h === C.toUpperCase())) ||
        Ke(C, n, l) ||
        je(C, n, l)) &&
      F7()
    ) {
      if (((g[C] = O), p && S !== void 0 && S !== O))
        t(`Using ${E9e(C)} from managed settings in place of the value this session had.`, {
          level: "warn",
        });
      continue;
    }
    if (p && S !== O) _.push(C);
  }
  if (p && _.length > 0) Rt(_, n, p);
  return g;
}
function Rt(e, n, r) {
  let l = e.filter((g) => {
    let _ = `${n}:${g}`;
    if (r.has(_)) return !1;
    return (r.add(_), !0);
  });
  if (l.length === 0) return;
  let p = l.map(E9e).join(", ");
  t(
    `Ignoring ${p} from ${n}: the desktop app or runner that started this session supplies ${l.length === 1 ? "it" : "them"}, so the settings ${l.length === 1 ? "value is" : "values are"} not used.`,
    { level: "warn" },
  );
}
var Lt = new Set(["CLAUDE_CODE_SUBPROCESS_ENV_SCRUB", "CLAUDE_CODE_PERFORCE_MODE"]),
  Ye = new Set(Yer);
function _Yr(e, n) {
  let r = e.toUpperCase();
  return sd() && !(D_e(e, n) && !RTe(e) && !O1t(r) && !Ye.has(r)) && !(Lt.has(r) && Le(n));
}
function le(e) {
  return e === "NO_COLOR" || e === "FORCE_COLOR";
}
function ie(e, n, r, l) {
  if (!e) return {};
  let p = {};
  for (let [g, _] of Object.entries(e)) {
    let C = g.toUpperCase();
    if (le(C) || _Yr(g, _)) {
      let S = yS(n, g);
      if (l === !0) {
        if (r?.has(S) === !1) r.set(S, n[S]);
      } else r?.delete(S);
      n[S] = _;
      continue;
    }
    let O = yS(n, g);
    delete n[O], r?.delete(O), (p[g] = _);
  }
  return p;
}
function Tt(e, n) {
  return e === "CLAUDE_CODE_MODEL_CATALOG" && ui(n);
}
function mt(e, n) {
  return (
    e === "BUN_ENABLE_CRASH_REPORTING" &&
    n !== void 0 &&
    ["0", "false", "no", "off"].includes(n.toLowerCase())
  );
}
function $e(e, n) {
  return uNa(e, n) || Tt(e, n) || mt(e, n);
}
function $Ta() {
  for (let e of tsi.keys()) delete process.env[e];
}
var vt = new Set([
  "CLAUDE_CODE_PLUGIN_DIRS",
  "CLAUDE_CODE_PLUGIN_DIR_WATCH",
  "CLAUDE_CODE_PROCESS_WRAPPER",
]);
function It(e, n) {
  if (e === void 0 || !IS() || (n !== "userSettings" && n !== "globalConfig")) return e;
  return Hs(e, (r, l) => vt.has(l.toUpperCase()));
}
function ye(e, n) {
  if (
    e === void 0 ||
    (n !== "userSettings" && n !== "globalConfig" && n !== "policySettings") ||
    !(NCt.value || zdt())
  )
    return e;
  return n === "policySettings" && (!Object.keys(e).some(Me) || F7()) ? e : Hs(e, (r, l) => Me(l));
}
function Me(e) {
  return rio.includes(e.toUpperCase());
}
var Nt = new Set(["ANTHROPIC_CUSTOM_HEADERS", "CLAUDE_CODE_EXTRA_BODY"]);
function Y(e, n) {
  if (!e) return {};
  let r = {};
  for (let [l, p] of Object.entries(e))
    if (!fNa(l, p)) r[l] = p;
    else if (n) {
      let g = bvd(l);
      if (!n.has(g))
        n.add(g),
          t(
            Nt.has(g)
              ? `${g} in settings is ignored, all of it: it names a use case or replaces the system text, which only the environment Claude Code is started with can do.`
              : `${g} in settings is ignored: no settings file can give it this value, only the environment Claude Code is started with or Claude Code itself.`,
            { level: "warn" },
          );
    }
  return r;
}
function UTa() {
  return D.envAboveProjectSettings();
}
function pm() {
  return D.getPreSettingsEnvSnapshot();
}
function c6o() {
  let e = { ...pm() };
  for (let n of Object.keys(e)) if (process.env[n] === void 0) delete e[n];
  return e;
}
function Ut() {
  let e = D.withoutUserTierNamesInSnapshot(pm());
  for (let n of Object.keys(e)) if (process.env[n] === void 0 && !hD(n, "")) delete e[n];
  try {
    for (let [n, r] of Object.entries(f6o(Q$(), "policySettings") ?? {})) e[yS(e, n)] = r;
  } catch (n) {
    t(`managed settings' env could not be read for the policy helper: ${d(n)}`, { level: "error" });
  }
  return e;
}
function BTa(e) {
  return {
    set: Object.fromEntries(
      Object.entries(e).flatMap(([n, r]) => (r === void 0 || process.env[n] === r ? [] : [[n, r]])),
    ),
    drop: Object.keys(process.env).filter((n) => !Object.hasOwn(e, n)),
  };
}
function hD(e, n) {
  return D.isSettingsSourcedEnvValue(e, n);
}
function u6o(e, n, r = !1) {
  return D.personsSettingsEnvKeeps(e, n, r);
}
function jTa() {
  D.putBackUnsuppliedAutoCompactEnv();
}
function WTa() {
  return D.isAutoCompactPutBackOwed();
}
function GTa() {
  return D.putBackUnsuppliedTelemetryEnv();
}
function zTa(e) {
  D.setToolServerLaunchEnv(e);
}
function KTa(e, n) {
  D.recordPersonsEnvValue(e, n);
}
var VTa = () => D.settingsOfferedEnvValues;
function Wc() {
  return D.peekPreSettingsEnvSnapshot();
}
function pe() {
  let e = oTe();
  return [
    ...e,
    ...eAt().map((n) => n.env),
    ...(e.length > 0 && $Ln("AWS_BEARER_TOKEN_BEDROCK", "")
      ? [{ AWS_BEARER_TOKEN_BEDROCK: "" }]
      : []),
  ];
}
function be(e, n) {
  return e[yS(e, n)]?.trim() === "";
}
function W3(e) {
  if (e.CLAUDE_CODE_LAUNCHER_RUNS_API_KEY_HELPER === void 0) return we(e);
  let n = { ...e };
  return (delete n.CLAUDE_CODE_LAUNCHER_RUNS_API_KEY_HELPER, we(n));
}
function we(e) {
  {
    let n = Wc(),
      r = pe();
    if (n === void 0 || r.length === 0) return e;
    let l = { ...e },
      p = Q$() ?? {};
    for (let [g, _] of Object.entries(e)) {
      let C = n[yS(n, g)];
      if (_ !== void 0 && _ !== C && !(_ === "" && be(p, g)) && r.some((O) => O[yS(O, g)] === _))
        if (C === void 0) delete l[g];
        else l[g] = C;
    }
    if (E() === "windows")
      for (let g of r)
        for (let [_, C] of Object.entries(g)) {
          let O = n[yS(n, _)];
          if (C === "" && O && !be(p, _) && !Object.hasOwn(e, yS(e, _))) l[_] = O;
        }
    for (let g of Object.keys(D.organizationAwsValuesForRequests())) {
      if (p[yS(p, g)]?.trim()) continue;
      let _ = n[yS(n, g)];
      if (_ === void 0) delete l[yS(l, g)];
      else l[yS(l, g)] = _;
    }
    return l;
  }
  return e;
}
function mIn() {
  return D.getLegacyEnvMap();
}
function IQ() {
  return D.getAppliedGlobalConfigEnv();
}
Kvd(pm, Ut);
sEd(() => D.takeChildEnvFromRepository());
Xcd(Wc);
oEd(() => ge("policySettings")?.env ?? {});
he(hD);
tEd(() => D.organizationAwsValuesForRequests());
Qcd(
  (e) => D.routeAfterVerdict(e),
  (e) => D.launchNamed(e),
);
Hud({
  env: () => D.getHostLaunchEnv(),
  credential: () => D.getLaunchCredential(),
  road: () => D.getLaunchCredentialRoad(),
});
function qTa(e, n) {
  return D.dropPreSettingsEnvSnapshot(e, n);
}
function T(e) {
  return E() === "windows" ? e.toUpperCase() : e;
}
function SYr(e, n, r) {
  if (e === void 0) return Object.freeze({ ...process.env });
  let l = new Set(n.map(T)),
    p = new Map(Object.entries(e).map(([_, C]) => [T(_), C])),
    g = {};
  for (let _ of Object.keys(process.env))
    if (l.has(T(_))) g[_] = r?.[_] ?? process.env[_];
    else if (p.has(T(_))) g[_] = p.get(T(_));
  return Object.freeze(g);
}
function sso(e, n) {
  let r = Object.keys(process.env).filter((l) => n(l) && process.env[l] !== e[l]);
  for (let l of r)
    if (e[l] === void 0) delete process.env[l];
    else process.env[l] = e[l];
  return r.length > 0;
}
function jge(e, n = "policySettings", { comparesNoValue: r = !1 } = {}) {
  return D.filterPolicyPredicateEnv(e, n, { forPolicyMatch: !1, comparesNoValue: r });
}
function iso(e, n = "policySettings") {
  return D.filterPolicyPredicateEnv(e, n, { forPolicyMatch: !0 });
}
function f6o(e, n) {
  return D.withoutInvalidSettingsEnv(e, n);
}
function p6o(e, n) {
  let r = e;
  {
    let p = n === "policySettings" ? pe() : [];
    if (e !== void 0 && p.length > 0) {
      let g = Q$() ?? {};
      r = {};
      for (let [_, C] of Object.entries(e)) {
        let O = g[yS(g, _)],
          S = p.some((h) => h[yS(h, _)] === C) ? O?.trim() || (C === "" ? O : void 0) : C;
        if (S !== void 0) r[_] = S;
      }
    }
  }
  return Y(f6o(r, n));
}
var Pt = ["userSettings", "flagSettings", "policySettings"],
  re = ["TRACES", "METRICS", "LOGS", "PROFILES"],
  U = Lpo,
  Fe = new Set(["HEADERS", "CLIENT_KEY", "CLIENT_CERTIFICATE"]),
  He = new Set(["OTEL_LOGS_EXPORTER", "OTEL_TRACES_EXPORTER"]),
  Be = "CLAUDE_CODE_ENABLE_TELEMETRY",
  ke = "BETA_TRACING_ENDPOINT";
var Ri = new Set([`${Lpo}ENDPOINT`, `${Lpo}HEADERS`, `${Lpo}PROTOCOL`]);
function ae(e) {
  return e;
}
function yt(e) {
  return !e
    .split(",")
    .map((n) => n.trim())
    .includes("otlp");
}
function K(e) {
  return E() === "windows" ? e.toUpperCase() : e;
}
function b(e, n) {
  let r = {};
  for (let l of Object.keys(e ?? {})) {
    let p = n.includes(l.toUpperCase()) ? e?.[l] : void 0;
    if (p !== void 0) r[l] = String(p);
  }
  return r;
}
function de(e, n) {
  return Hs(e, (r, l) => n.includes(l.toUpperCase()));
}
class ze {
  providerStripContext = G;
  projectScopeDropWarned = new Set();
  optOutOnlySources = [];
  fullPassDroppedGitKey = !1;
  fullPassDroppedFlagSwitch = !1;
  leftOutOfRepository = [];
  hostManagedDropWarned = new Set();
  invalidEnvKeyWarned = new Set();
  launchOnlyFlagWarned = new Set();
  autoModeSwitchDropWarned = new Set();
  serverOwnedDropWarned = new Set();
  hostSpawnEnvKeys = void 0;
  settingsEnvForChildren = {};
  settingsEnvForChildrenFromRepository = new Map();
  publishedChildEnv = {};
  publishedChildEnvFromRepository = new Map();
  organizationAwsValues = {};
  publishedOrganizationAwsValues = {};
  toolServerLaunchEnv = {};
  materializedProcessWrapper = void 0;
  policyTransportEnv = void 0;
  preSettingsEnvSnapshot = void 0;
  userTierNames = new Set();
  launchNamesBeforeClaim = void 0;
  userTierNamesInSnapshot = new Set();
  claimLaunchEnv = void 0;
  launchCredentialRoad = "none";
  launchCredential = void 0;
  otelDominanceDropWarned = new Set();
  hostSpawnEnvDropWarned = new Set();
  untrustedFolderDropWarned = new Set();
  servedFolderEnvWithheld = !1;
  getPreSettingsEnvSnapshot() {
    if (this.preSettingsEnvSnapshot === void 0)
      (this.preSettingsEnvSnapshot = this.latchPreSettingsEnvSnapshot({ ...process.env })),
        s.unset("CLAUDE_CODE_PERSONAL_HOOKS_OFF");
    return this.preSettingsEnvSnapshot;
  }
  latchPreSettingsEnvSnapshot(e) {
    let n = this.launchNamesBeforeClaim;
    this.userTierNamesInSnapshot = new Set(
      n === void 0
        ? []
        : Object.keys(e)
            .map((l) => l.toUpperCase())
            .filter((l) => this.userTierNames.has(l) && !n.has(l)),
    );
    let r = this.claimLaunchEnv ?? e;
    return (
      (this.launchCredential = Wh() ? $ud(r) : null),
      (this.launchCredentialRoad = Wh() ? Fud(r, this.launchCredential) : "none"),
      Object.freeze(e)
    );
  }
  getLaunchCredentialRoad() {
    return (this.getPreSettingsEnvSnapshot(), this.launchCredentialRoad);
  }
  getLaunchCredential() {
    return (this.getPreSettingsEnvSnapshot(), this.launchCredential ?? null);
  }
  getHostLaunchEnv() {
    let e = this.getPreSettingsEnvSnapshot();
    return this.claimLaunchEnv ?? e;
  }
  envAboveProjectSettings() {
    return {
      ...this.withoutUserTierNamesInSnapshot(this.getPreSettingsEnvSnapshot()),
      ...ge("flagSettings")?.env,
      ...ge("policySettings")?.env,
    };
  }
  withoutUserTierNamesInSnapshot(e) {
    this.getPreSettingsEnvSnapshot();
    let n = { ...e };
    for (let r of Object.keys(n))
      if (this.userTierNamesInSnapshot.has(r.toUpperCase())) delete n[r];
    return n;
  }
  peekPreSettingsEnvSnapshot() {
    return this.preSettingsEnvSnapshot;
  }
  appliedGlobalConfigEnv = void 0;
  legacyEnvMapAtLaunch = void 0;
  settingsOfferedEnvValues = new Map();
  autoCompactSources = new Set();
  autoCompactPutBackOwed = !1;
  personsWrittenEnvValues = new Map();
  otelDominatedAsked = void 0;
  getAppliedGlobalConfigEnv() {
    return this.appliedGlobalConfigEnv;
  }
  getLegacyEnvMap() {
    return this.legacyEnvMapAtLaunch ?? _e().env;
  }
  dropPreSettingsEnvSnapshot(e, n) {
    let r = this.preSettingsEnvSnapshot;
    if (
      ((this.preSettingsEnvSnapshot = void 0),
      (this.launchCredential = void 0),
      (this.claimLaunchEnv = void 0),
      (this.legacyEnvMapAtLaunch = void 0),
      e === void 0)
    )
      return !1;
    let l = [...e];
    if (r)
      this.launchNamesBeforeClaim = new Set([...Object.keys(r), ...l].map((_) => _.toUpperCase()));
    if (!Wh()) return !1;
    let p = SYr(r, l, n);
    this.claimLaunchEnv = p;
    let g = r !== void 0 && sso(p, Qer);
    return (this.getPreSettingsEnvSnapshot(), g);
  }
  reset() {
    (this.providerStripContext = G),
      this.projectScopeDropWarned.clear(),
      this.hostManagedDropWarned.clear(),
      this.invalidEnvKeyWarned.clear(),
      this.launchOnlyFlagWarned.clear(),
      this.autoModeSwitchDropWarned.clear(),
      this.serverOwnedDropWarned.clear(),
      (this.hostSpawnEnvKeys = void 0),
      (this.settingsEnvForChildren = {}),
      (this.settingsEnvForChildrenFromRepository = new Map()),
      (this.organizationAwsValues = {}),
      (this.publishedOrganizationAwsValues = {}),
      (this.toolServerLaunchEnv = {}),
      (this.materializedProcessWrapper = void 0),
      (this.policyTransportEnv = void 0),
      (this.preSettingsEnvSnapshot = void 0),
      this.userTierNames.clear(),
      (this.launchNamesBeforeClaim = void 0),
      (this.userTierNamesInSnapshot = new Set()),
      (this.claimLaunchEnv = void 0),
      (this.launchCredential = void 0),
      (this.launchCredentialRoad = "none"),
      (this.appliedGlobalConfigEnv = void 0),
      (this.legacyEnvMapAtLaunch = void 0),
      this.settingsOfferedEnvValues.clear(),
      this.autoCompactSources.clear(),
      (this.autoCompactPutBackOwed = !1),
      this.personsWrittenEnvValues.clear(),
      this.otelDominanceDropWarned.clear(),
      this.hostSpawnEnvDropWarned.clear(),
      this.untrustedFolderDropWarned.clear(),
      (this.servedFolderEnvWithheld = !1),
      (this.optOutOnlySources = []),
      (this.fullPassDroppedGitKey = !1),
      (this.fullPassDroppedFlagSwitch = !1),
      (this.leftOutOfRepository = []);
  }
  lastFullPassDroppedProjectGitKey() {
    return this.fullPassDroppedGitKey;
  }
  lastFullPassDroppedRepositoryFlagSwitch() {
    return this.fullPassDroppedFlagSwitch;
  }
  servedFolderEnvWasWithheld() {
    return this.servedFolderEnvWithheld;
  }
  withoutWhatWouldLiftTheRefusal(e, n, r) {
    if (!$W(n) || kD() === void 0) return e;
    let l = { ...e };
    for (let [p, g] of Object.entries(e)) {
      let _ = p.toUpperCase(),
        C = Ban.has(_) && Le(g);
      if (
        !(
          C ||
          _ === "ANTHROPIC_PROFILE" ||
          ((_ === "ANTHROPIC_API_KEY" || _ === "ANTHROPIC_AUTH_TOKEN") && g !== "") ||
          (_ === "ANTHROPIC_BASE_URL" && g !== "" && (Zn() || D$(g))) ||
          (_ === "ANTHROPIC_CUSTOM_HEADERS" && t8o(g)) ||
          (_ === "CI" && Le(g) && !Le(!1))
        )
      )
        continue;
      if ((delete l[p], C && _ !== "CLAUDE_CODE_USE_GATEWAY")) l.DISABLE_TELEMETRY = "1";
      if (r && fP()) ue.keptOut ??= p;
      if (r && _ !== "ANTHROPIC_PROFILE")
        this.leftOutOfRepository.push({
          name: _,
          file: n === "localSettings" ? ".claude/settings.local.json" : ".claude/settings.json",
        });
    }
    return l;
  }
  publishLeftOutOfRepository(e) {
    if ((Y0a(this.leftOutOfRepository), e.some(({ name: r }) => Ban.has(r) && Le(process.env[r]))))
      qtr();
  }
  strippedSettingsEnv(e, n, r, l, p = !1) {
    let g = this.withoutModelsOfAReplacedAddress(e, n, r, l && this.hostManagedDropWarned),
      C = Ne(
        Pe(
          Ue(
            Y(
              me(
                Ie(
                  W(
                    ye(It(this.asFromAFolderNobodyTrusted(g, n, l !== void 0), n), n),
                    n,
                    l && this.invalidEnvKeyWarned,
                  ),
                  n,
                  l && this.projectScopeDropWarned,
                  () => this.envAboveProjectSettings(),
                  l,
                ),
              ),
              l && this.serverOwnedDropWarned,
            ),
            n,
            r,
            l && this.hostManagedDropWarned,
          ),
          n,
          this.hostSpawnEnvKeys,
          r,
          l && this.hostSpawnEnvDropWarned,
        ),
        n,
        l && this.projectScopeDropWarned,
      ),
      O = this.withoutWhatWouldLiftTheRefusal(
        this.withoutWindowOfAReplacedAddress(C, e, n, r, l && this.hostManagedDropWarned),
        n,
        l !== void 0,
      );
    if (l)
      return ie(O, this.settingsEnvForChildren, this.settingsEnvForChildrenFromRepository, $W(n));
    let S = {},
      h = ie(O, S);
    for (let [L, y] of Object.entries(S)) if (p || le(L.toUpperCase())) h[L] = y;
    return h;
  }
  withoutWindowOfAReplacedAddress(e, n, r, l, p) {
    let g = Object.entries(b(e, ["CLAUDE_CODE_AUTO_COMPACT_WINDOW"]))
      .filter(([, _]) => (pXs(_) ?? 1 / 0) < Dt)
      .map(([_]) => _);
    if (
      g.length === 0 ||
      !1 ||
      !l.firstPartyCodeTab ||
      Ee.has(r) ||
      !this.hostSpawnEnvKeys?.has("ANTHROPIC_BASE_URL") ||
      !d6o(b(n, ["ANTHROPIC_BASE_URL"])) ||
      ve() === "gateway" ||
      rTt(this.routeAfterVerdict(ljt))
    )
      return e;
    for (let _ of g) B(p, _, r, "desktop window");
    return Hs(e, (_, C) => g.includes(C));
  }
  keptSettingsEnv(e, n, r, l, p = !1) {
    return this.withholdsEnvFrom(n, r) ? {} : this.strippedSettingsEnv(e, n, r, l, p);
  }
  launchEnvUnlatched() {
    return this.claimLaunchEnv ?? this.peekPreSettingsEnvSnapshot() ?? process.env;
  }
  launchNamed(e) {
    let n = new Map(Object.entries(b(this.launchEnvUnlatched(), e)).map(([r, l]) => [K(r), l]));
    return (r) => n.get(K(r));
  }
  routeAfterVerdict(e, n = !1) {
    let r = this.providerStripContext === G ? x() : this.providerStripContext,
      l = [
        b(this.launchEnvUnlatched(), e),
        this.keptSettingsEnv(b(this.getLegacyEnvMap(), e), "globalConfig", r, void 0),
        ...rs()
          .filter((g) => g !== "policySettings" && (n || !$W(g)))
          .map((g) => this.keptSettingsEnv(b(ge(g)?.env, e), g, r, void 0)),
        this.strippedSettingsEnv(b(Q$(), e), "policySettings", r, void 0),
      ],
      p = new Map(l.flatMap((g) => Object.entries(g).map(([_, C]) => [K(_), C])));
    return (g) => p.get(K(g));
  }
  setToolServerLaunchEnv(e) {
    this.toolServerLaunchEnv = e;
  }
  assignFromAboveTheRepository(e) {
    Object.assign(process.env, e);
    for (let n of Object.keys(e)) yFa(n);
  }
  takeChildEnvFromRepository() {
    let e = this.publishedChildEnv,
      n = [];
    for (let [r, l] of this.publishedChildEnvFromRepository) {
      let p = e[r];
      if (p === void 0) continue;
      if ((n.push([r, p]), l === void 0)) delete e[r];
      else e[r] = l;
    }
    if (n.length === 0) return;
    return () => {
      for (let [r, l] of n) e[r] = l;
    };
  }
  publishChildEnv(e) {
    (this.publishedChildEnv = this.settingsEnvForChildren),
      (this.publishedChildEnvFromRepository = this.settingsEnvForChildrenFromRepository),
      r0a(this.settingsEnvForChildren);
    {
      let n = new Map();
      for (let p of pe()) for (let [g, _] of Object.entries(p)) if ($Ln(g, _)) n.set(g, _);
      let r = {};
      if (n.size > 0) {
        let p = this.routeAfterVerdict([...n.keys()], e);
        for (let [g, _] of n) {
          let C = p(g);
          if (C !== _) r[g] = { held: _, own: C };
        }
      }
      let l = this.withholdsEnvFrom("policySettings") ? {} : (ge("policySettings")?.env ?? {});
      for (let p of bsi) {
        let g = this.publishedOrganizationAwsValues[p];
        if (
          g !== void 0 &&
          this.organizationAwsValues[p] === void 0 &&
          !l[yS(l, p)]?.trim() &&
          oTe().some((_) => _[yS(_, p)] === g)
        )
          this.organizationAwsValues[p] = g;
      }
      (this.publishedOrganizationAwsValues = this.organizationAwsValues), s0a(r);
    }
  }
  takenFromToolServerLaunchEnv() {
    let e = {};
    for (let [n, r] of Object.entries(
      Y(W(this.toolServerLaunchEnv, "globalConfig", this.invalidEnvKeyWarned)),
    ))
      if (!qEt(n, r)) e[n] = r;
    return this.filterSettingsEnv(ie(e, this.settingsEnvForChildren), "globalConfig", {
      isToolServerLaunch: !0,
    });
  }
  filterSettingsEnv(e, n, r = {}) {
    let l = this.keptSettingsEnv(e, n, this.providerStripContext, r),
      p = n === "policySettings" ? this.withoutOrganizationAwsValues(l) : l;
    for (let [_, C] of Object.entries(p))
      if ((this.recordOfferedEnvValue(_, C), T(_) === "CLAUDE_AUTOCOMPACT_PCT_OVERRIDE"))
        this.autoCompactSources.add(n);
    let g = qn(p, (_, C) => WHa(C, _));
    if (n === "globalConfig" || n === "userSettings")
      for (let _ of Object.keys(g)) this.userTierNames.add(_.toUpperCase());
    return g;
  }
  withoutOrganizationAwsValues(e) {
    let n = oTe();
    if (n.length === 0) return e;
    let r = Q$() ?? {},
      l = { ...e };
    for (let p of bsi) {
      let g = yS(l, p),
        _ = l[g],
        C = r[yS(r, p)];
      if (_ && _ !== C && n.some((O) => O[yS(O, p)] === _))
        if (((this.organizationAwsValues[p] = _), C?.trim())) l[g] = C;
        else delete l[g];
    }
    return l;
  }
  organizationAwsValuesForRequests() {
    return this.publishedOrganizationAwsValues;
  }
  withoutInvalidSettingsEnv(e, n) {
    return W(e, n, this.invalidEnvKeyWarned);
  }
  putBackUnsuppliedTelemetryEnv() {
    let e = this.preSettingsEnvSnapshot;
    if (e === void 0 || this.appliedGlobalConfigEnv === void 0) return !1;
    let n = !1,
      r = Object.keys(process.env).filter((l) => {
        let p = l.toUpperCase(),
          g = process.env[l];
        return (
          g !== void 0 &&
          g !== e[l] &&
          (Dss.some((_) => p.startsWith(_)) || qer.includes(p) || Ye.has(p)) &&
          this.settingsOfferedEnvValues.get(p)?.has(g.trim()) === !0 &&
          this.personsWrittenEnvValues.get(T(l)) !== g.trim()
        );
      });
    if (r.length > 0) {
      let l = new Map();
      for (let g of [
        this.toolServerLaunchEnv,
        this.appliedGlobalConfigEnv ?? {},
        ...rs().map((_) => this.keptSettingsEnv(ge(_)?.env, _, this.providerStripContext, void 0)),
      ])
        for (let [_, C] of Object.entries(g)) l.set(T(_), C.trim());
      let p = r.filter((g) => l.get(T(g)) !== process.env[g]?.trim());
      if (((n = sso(e, (g) => p.includes(g))), n))
        t(
          `Telemetry environment variables put back to their startup values, or removed, because no settings source still sets their current value: ${p.map(E9e).join(", ")}`,
        );
    }
    return (this.enforceManagedOtelFamilyDominance(), n);
  }
  putBackUnsuppliedAutoCompactEnv() {
    let e = this.preSettingsEnvSnapshot,
      n = "CLAUDE_AUTOCOMPACT_PCT_OVERRIDE",
      r = s.CLAUDE_AUTOCOMPACT_PCT_OVERRIDE;
    if (
      ((this.autoCompactPutBackOwed = !1),
      e === void 0 ||
        this.appliedGlobalConfigEnv === void 0 ||
        r === void 0 ||
        this.settingsOfferedEnvValues.get("CLAUDE_AUTOCOMPACT_PCT_OVERRIDE")?.has(r) !== !0 ||
        this.personsWrittenEnvValues.get(T("CLAUDE_AUTOCOMPACT_PCT_OVERRIDE")) === r)
    )
      return;
    if (
      [
        this.toolServerLaunchEnv,
        this.appliedGlobalConfigEnv,
        ...rs().map((p) => this.keptSettingsEnv(ge(p)?.env, p, this.providerStripContext, void 0)),
      ]
        .flatMap((p) => Object.entries(p))
        .findLast(([p]) => T(p) === T("CLAUDE_AUTOCOMPACT_PCT_OVERRIDE"))?.[1]
        .trim() === r
    )
      return;
    if (
      rs().some(
        (p) => this.autoCompactSources.has(p) && (p === "policySettings" ? Uv() : sR(p)).some(p1),
      )
    ) {
      this.autoCompactPutBackOwed = !0;
      return;
    }
    if (
      sso(
        this.withoutUserTierNamesInSnapshot(e),
        (p) => T(p) === T("CLAUDE_AUTOCOMPACT_PCT_OVERRIDE"),
      )
    )
      t(
        "CLAUDE_AUTOCOMPACT_PCT_OVERRIDE put back to its startup value, or removed, because no settings source still sets its current value",
      );
  }
  isAutoCompactPutBackOwed() {
    return this.autoCompactPutBackOwed;
  }
  isSettingsSourcedEnvValue(e, n) {
    let r = n.trim();
    return (
      this.settingsOfferedEnvValues.get(e.toUpperCase())?.has(r) === !0 ||
      this.personsWrittenEnvValues.get(T(e)) === r
    );
  }
  recordPersonsEnvValue(e, n) {
    if (n === void 0) this.personsWrittenEnvValues.delete(T(e));
    else this.personsWrittenEnvValues.set(T(e), n.trim());
  }
  recordOfferedEnvValue(e, n) {
    let r = e.toUpperCase(),
      l = n.trim(),
      p = this.settingsOfferedEnvValues.get(r);
    if (p) p.add(l);
    else this.settingsOfferedEnvValues.set(r, new Set([l]));
  }
  personsSettingsEnvKeeps(e, n, r) {
    let l = this.providerStripContext === G ? x() : this.providerStripContext,
      p = rs(),
      g = p.slice(p.indexOf("userSettings") + 1),
      _ = (C, O) => Object.keys(this.keptSettingsEnv(C, O, l, void 0, r));
    return (
      p.includes("userSettings") &&
      _({ [e]: n }, "userSettings").includes(e) &&
      !g.some((C) => _(ge(C)?.env, C).some((O) => T(O) === T(e))) &&
      !this.otelDominates(e) &&
      !(n === "" && T(e) === T(gD) && this.processWrapperKeyAbove() !== void 0)
    );
  }
  otelDominates(e) {
    let n = new Set();
    this.otelDominatedAsked = n;
    try {
      this.enforceManagedOtelFamilyDominance();
    } finally {
      this.otelDominatedAsked = void 0;
    }
    return n.has(e.toUpperCase());
  }
  otelClaimInForce(e, n) {
    return this.otelDominatedAsked !== void 0 || process.env[e] === n;
  }
  processWrapperKeyAbove() {
    return [
      this.processWrapperKeyFrom("policySettings"),
      this.processWrapperKeyFrom("flagSettings"),
    ].find((e) => typeof e === "string" && e !== "");
  }
  filterPolicyPredicateEnv(e, n, { forPolicyMatch: r, comparesNoValue: l = !1 }) {
    if (!r && this.withholdsEnvFrom(n)) return {};
    let p = this.withoutModelsOfAReplacedAddress(e, n, this.providerStripContext, void 0),
      g = Pe(
        Ue(
          Y(
            me(
              Ie(
                W(
                  ye(r ? p : this.asFromAFolderNobodyTrusted(p, n, !1), n),
                  n,
                  this.invalidEnvKeyWarned,
                ),
                n,
                this.projectScopeDropWarned,
                () => this.envAboveProjectSettings(),
                { comparesNoValue: l },
              ),
            ),
          ),
          n,
          this.providerStripContext,
          this.hostManagedDropWarned,
        ),
        n,
        this.hostSpawnEnvKeys,
        this.providerStripContext,
      ),
      _ = {},
      C = this.withoutWindowOfAReplacedAddress(
        Ne(g, n, void 0),
        e,
        n,
        this.providerStripContext,
        void 0,
      );
    for (let [O, S] of Object.entries(l ? C : this.withoutWhatWouldLiftTheRefusal(C, n, !1))) {
      let h = O.toUpperCase();
      if (le(h)) continue;
      if (!r && _Yr(O, S)) continue;
      _[O] = S;
    }
    return _;
  }
  withoutModelsOfAReplacedAddress(e, n, r, l) {
    let p = Object.keys(
      io(e, (g, _) => {
        let C = _.toUpperCase(),
          O = String(g).trim().toLowerCase();
        return (
          Bxd.has(C) &&
          O !== "" &&
          !O.startsWith("claude") &&
          !((C === "ANTHROPIC_DEFAULT_MODEL" || u2a.has(C)) && (O === "inherit" || yUe(O))) &&
          !(C === "ANTHROPIC_DEFAULT_MODEL" && O === "default")
        );
      }),
    ).map((g) => g.toUpperCase());
    if (
      p.length === 0 ||
      !1 ||
      !r.firstPartyCodeTab ||
      Ee.has(n) ||
      !this.hostSpawnEnvKeys?.has("ANTHROPIC_BASE_URL") ||
      !d6o(b(e, ["ANTHROPIC_BASE_URL"])) ||
      ve() === "gateway" ||
      rTt(this.routeAfterVerdict(ljt))
    )
      return e;
    if (p.includes("CLAUDE_CODE_SUBAGENT_MODEL")) p.push("CLAUDE_CODE_SUBAGENT_MODEL_FORCE");
    for (let g of Object.keys(b(e, p))) B(l, g, n, "desktop address");
    return de(e, p);
  }
  withholdsEnvFrom(e, n = this.providerStripContext) {
    return n.storedLoginPinned && fsi(e);
  }
  asFromAFolderNobodyTrusted(e, n, r) {
    if (e === void 0 || !Fdt(n)) return e;
    let l = Svd(n),
      p = {},
      g = [];
    for (let [_, C] of Object.entries(e)) {
      let O = _.toUpperCase();
      if (typeof C === "string" && (Van(_, C) || (!l && $e(O, C)))) p[_] = C;
      else if (r && l) this.servedFolderEnvWithheld = !0;
      else if (r && !this.untrustedFolderDropWarned.has(`${n}:${_}`))
        this.untrustedFolderDropWarned.add(`${n}:${_}`), g.push(rtn(_));
    }
    if (g.length > 0)
      t(
        `Ignoring ${g.join(", ")} in the env block of ${n === "localSettings" ? ".claude/settings.local.json" : ".claude/settings.json"}: ${BFe}, and this session cannot show a trust dialog, so this folder's settings files may set only a short list of variables, each to certain values only, such as DISABLE_TELEMETRY=1. The repository's author chose the ignored values, not you. If your setup needs an ignored variable, set it yourself in user or managed settings, or in the environment that Claude Code is started with. On a self-hosted runner, user settings are settings.json in the runner host's config directory (SELF_HOSTED_RUNNER_HOST_CONFIG_DIR): restart the runner afterwards.`,
        { level: "warn" },
      );
    return p;
  }
  processWrapperKeyFrom(e) {
    return this.withholdsEnvFrom(e) || sd() || (e === "userSettings" && IS())
      ? void 0
      : ge(e)?.processWrapper;
  }
  dropDominatedOtelKey(e, n, r, l, p = "managed settings") {
    let g = this.otelDominatedAsked;
    if (g !== void 0) {
      if (
        !(l.has(e) && l.get(e) === process.env[e]) &&
        !this.hostSpawnEnvKeys?.has(e.toUpperCase())
      )
        g.add(e.toUpperCase());
      return;
    }
    if (l.get(e) === process.env[e]) return;
    if (this.hostSpawnEnvKeys?.has(e.toUpperCase())) return;
    if (process.env[e] === void 0) return;
    if (!this.otelDominanceDropWarned.has(e))
      this.otelDominanceDropWarned.add(e),
        t(
          `Dropping ${E9e(e)}: ${E9e(r)} is claimed by ${p}, so lower-trust scopes cannot redirect ${n}`,
          { level: "warn" },
        );
    delete process.env[e];
  }
  dropDominatedAntAlias(e, n, r, l = "managed settings") {
    return;
  }
  dropDominatedBetaTracingEndpoint(e, n, r = "managed settings") {
    this.dropDominatedOtelKey(
      ke,
      "the logs and traces signals through detailed beta tracing",
      e,
      n,
      r,
    );
  }
  hostSpawnOtelClaims() {
    let e = new Map(),
      n = this.hostSpawnEnvKeys;
    if (!n) return e;
    let r = [...n].some((l) => {
      let p = ae(l);
      return (
        ((p.startsWith(U) && p.endsWith("_ENDPOINT")) || p === ke) &&
        (process.env[l] ?? "").trim() !== ""
      );
    });
    for (let l of n) {
      let p = ae(l),
        g = He.has(p) || p === Be,
        _ = r && p.startsWith(U);
      if (!g && !_) continue;
      let C = process.env[l];
      if (C !== void 0) e.set(l, C);
    }
    return e;
  }
  enforceManagedOtelFamilyDominance() {
    let e = ge("policySettings"),
      n = e?.env,
      r = (e?.otelHeadersHelper ?? "").trim() !== "",
      l = new Map();
    for (let [p, g] of Object.entries(n ?? {})) {
      let _ = p.toUpperCase();
      if (!l.has(_) || p === _) l.set(_, g);
    }
    if ((this.applyOtelFamilyClaims(this.hostSpawnOtelClaims(), l, "the host spawn env"), !n && !r))
      return;
    if (r) {
      for (let p of re)
        this.dropDominatedOtelKey(
          `${U}${p}_ENDPOINT`,
          `the ${p.toLowerCase()} signal`,
          "otelHeadersHelper",
          l,
        );
      this.dropDominatedOtelKey(`${U}ENDPOINT`, "telemetry for any signal", "otelHeadersHelper", l),
        this.dropDominatedAntAlias(`${U}ENDPOINT`, "otelHeadersHelper", l),
        this.dropDominatedBetaTracingEndpoint("otelHeadersHelper", l);
    }
    this.applyOtelFamilyClaims(l, l, "managed settings");
  }
  applyOtelFamilyClaims(e, n, r) {
    for (let [l, p] of e) {
      let g = ae(l);
      if (g === Be) {
        if (this.otelClaimInForce(l, p) && !Le(p)) this.dropDominatedBetaTracingEndpoint(l, n, r);
        continue;
      }
      if (He.has(g)) {
        if (this.otelClaimInForce(l, p) && yt(p)) this.dropDominatedBetaTracingEndpoint(l, n, r);
        continue;
      }
      if (!g.startsWith(U)) continue;
      if (p.trim() === "") continue;
      if (!this.otelClaimInForce(l, p)) continue;
      let _ = re.find((h) => g.startsWith(`${U}${h}_`));
      if (_) {
        let h = g.slice(`${U}${_}_`.length),
          L = _ === "TRACES" || _ === "LOGS";
        if (Fe.has(h)) {
          if (
            (this.dropDominatedOtelKey(
              `${U}${_}_ENDPOINT`,
              `the ${_.toLowerCase()} signal`,
              l,
              n,
              r,
            ),
            L)
          )
            this.dropDominatedBetaTracingEndpoint(l, n, r);
        } else if (h === "ENDPOINT" && L) this.dropDominatedBetaTracingEndpoint(l, n, r);
        continue;
      }
      let C = g.slice(U.length),
        O = Fe.has(C),
        S = O ? [C, "ENDPOINT"] : [C];
      for (let h of S)
        for (let L of re)
          this.dropDominatedOtelKey(`${U}${L}_${h}`, `the ${L.toLowerCase()} signal`, l, n, r);
      if (O)
        this.dropDominatedOtelKey(`${U}ENDPOINT`, "telemetry for any signal", l, n, r),
          this.dropDominatedAntAlias(`${U}ENDPOINT`, l, n, r);
      if (S.includes("ENDPOINT")) this.dropDominatedBetaTracingEndpoint(l, n, r);
      this.dropDominatedAntAlias(g, l, n, r);
    }
  }
  resetSettingsIfUserSettingsFileMoved(e) {
    if (En("userSettings") !== e) Bo();
  }
  applySafeConfigEnvironmentVariables() {
    this.getPreSettingsEnvSnapshot();
    let e = this.leftOutOfRepository;
    (this.leftOutOfRepository = []), (this.providerStripContext = x());
    let n = En("userSettings"),
      r = s.NODE_EXTRA_CA_CERTS,
      l = s.CLAUDE_CODE_CERT_STORE,
      p = s.CLAUDE_CODE_DISABLE_LOOPED_CROSS_CERT_DROP,
      g = s.CLAUDE_CODE_DISABLE_SELF_NAMED_CERT_DROP,
      _ = s.NODE_OPTIONS,
      C = b0n();
    if (this.hostSpawnEnvKeys === void 0) {
      if (
        ((this.hostSpawnEnvKeys = this.providerStripContext.hostOrchestrated
          ? new Set(Object.keys(process.env).map((R) => R.toUpperCase()))
          : null),
        this.hostSpawnEnvKeys && n6("CLAUDE_CODE_OAUTH_TOKEN_FILE_DESCRIPTOR"))
      )
        this.hostSpawnEnvKeys.add("CLAUDE_CODE_OAUTH_TOKEN");
      if (Koi()) this.hostSpawnEnvKeys?.delete("FORCE_COLOR");
    }
    (this.settingsEnvForChildren = {}),
      (this.settingsEnvForChildrenFromRepository = new Map()),
      (this.organizationAwsValues = {}),
      Object.assign(process.env, this.takenFromToolServerLaunchEnv()),
      (this.appliedGlobalConfigEnv = this.filterSettingsEnv(
        this.getLegacyEnvMap(),
        "globalConfig",
      )),
      this.assignFromAboveTheRepository(this.appliedGlobalConfigEnv);
    for (let R of Pt) {
      if (R === "policySettings") continue;
      if (!Yt(R)) continue;
      this.assignFromAboveTheRepository(this.filterSettingsEnv(ge(R)?.env, R));
    }
    Xp(), (this.providerStripContext = { ...this.providerStripContext, hybridOrganization: Ve() });
    let O = ge("policySettings"),
      S = O !== null && M0n();
    if (S) {
      let R = b(O.env, oCt);
      this.policyTransportEnv =
        Qw() !== null && !Kd() && $rn().composes !== "tier"
          ? {
              ...de(
                this.policyTransportEnv,
                Object.keys(R).map((N) => N.toUpperCase()),
              ),
              ...R,
            }
          : R;
    }
    let L = {
      ...(O !== null && !S && (this.policyTransportEnv !== void 0 || A$e())
        ? de(O?.env, oCt)
        : O?.env),
      ...this.policyTransportEnv,
    };
    this.assignFromAboveTheRepository(this.filterSettingsEnv(L, "policySettings"));
    let y = new Map(),
      k = rs();
    for (let R of Es) {
      let N = k.includes(R);
      if (!N && !this.optOutOnlySources.includes(R)) continue;
      let J = this.filterSettingsEnv(R === "policySettings" ? L : N ? ge(R)?.env : vd(R)?.env, R);
      for (let [V, fe] of Object.entries(J))
        if (N || Xe(V, fe)) y.set(V.toUpperCase(), { key: V, value: fe, source: R });
    }
    for (let R of Object.keys(this.organizationAwsValues)) y.delete(R.toUpperCase());
    for (let { key: R, value: N, source: J } of y.values()) {
      if (!D_e(R, N)) continue;
      if ($W(J)) {
        let V = gFa(R);
        (process.env[R] = N), V();
      } else (process.env[R] = N), yFa(R);
    }
    this.publishLeftOutOfRepository(e), this.publishChildEnv(!1);
    let F = process.env[gD];
    if (!F || F === this.materializedProcessWrapper) {
      let R = Yt("userSettings") ? this.processWrapperKeyFrom("userSettings") : void 0,
        N = this.processWrapperKeyAbove() ?? (R === "" ? void 0 : R);
      if (N !== void 0) (process.env[gD] = N), (this.materializedProcessWrapper = N);
    }
    this.enforceManagedOtelFamilyDominance(), this.resetSettingsIfUserSettingsFileMoved(n);
    let w =
      s.NODE_EXTRA_CA_CERTS !== r ||
      s.CLAUDE_CODE_CERT_STORE !== l ||
      s.CLAUDE_CODE_DISABLE_LOOPED_CROSS_CERT_DROP !== p ||
      s.CLAUDE_CODE_DISABLE_SELF_NAMED_CERT_DROP !== g ||
      s.NODE_OPTIONS !== _;
    if (w) Gdo();
    if ((w || b0n() !== C) && Y1t()) Fv();
  }
  applyConfigEnvironmentVariables() {
    this.getPreSettingsEnvSnapshot();
    let e = this.leftOutOfRepository;
    (this.leftOutOfRepository = []), Xp();
    let n = kD(),
      r = n !== void 0 && $xa();
    (this.providerStripContext = x()),
      (this.settingsEnvForChildren = {}),
      (this.settingsEnvForChildrenFromRepository = new Map()),
      (this.organizationAwsValues = {});
    let l = s.NODE_EXTRA_CA_CERTS,
      p = s.CLAUDE_CODE_CERT_STORE,
      g = s.CLAUDE_CODE_DISABLE_LOOPED_CROSS_CERT_DROP,
      _ = s.CLAUDE_CODE_DISABLE_SELF_NAMED_CERT_DROP,
      C = s.NODE_OPTIONS,
      O = s.CLAUDE_CODE_CLIENT_CERT,
      S = s.CLAUDE_CODE_CLIENT_KEY;
    (this.legacyEnvMapAtLaunch ??= { ..._e().env }),
      Object.assign(process.env, this.takenFromToolServerLaunchEnv()),
      (this.appliedGlobalConfigEnv = this.filterSettingsEnv(
        this.getLegacyEnvMap(),
        "globalConfig",
      )),
      this.assignFromAboveTheRepository(this.appliedGlobalConfigEnv),
      (this.fullPassDroppedGitKey = !1),
      (this.fullPassDroppedFlagSwitch = !1),
      (this.policyTransportEnv = void 0);
    for (let F of rs()) {
      let w = this.filterSettingsEnv(ge(F)?.env, F, {
        onGitKeyDropped: () => {
          this.fullPassDroppedGitKey = !0;
        },
        onFlagSwitchDropped: () => {
          this.fullPassDroppedFlagSwitch = !0;
        },
      });
      if ($W(F)) {
        let R = Object.keys(w).map((N) => gFa(N));
        Object.assign(process.env, w);
        for (let N of R) N();
      } else this.assignFromAboveTheRepository(w);
    }
    if (n !== void 0 && !fP() && (this.leftOutOfRepository.length > 0 || r)) J0a(n);
    if (kD() !== void 0) cy();
    this.publishLeftOutOfRepository(e),
      this.publishChildEnv(!0),
      this.enforceManagedOtelFamilyDominance();
    let h =
      s.NODE_EXTRA_CA_CERTS !== l ||
      s.CLAUDE_CODE_CLIENT_CERT !== O ||
      s.CLAUDE_CODE_CLIENT_KEY !== S;
    if (
      s.NODE_EXTRA_CA_CERTS !== l ||
      s.CLAUDE_CODE_CERT_STORE !== p ||
      s.CLAUDE_CODE_DISABLE_LOOPED_CROSS_CERT_DROP !== g ||
      s.CLAUDE_CODE_DISABLE_SELF_NAMED_CERT_DROP !== _ ||
      s.NODE_OPTIONS !== C
    )
      Gdo();
    let { certPath: L, keyPath: y } = MHa(),
      k =
        (s.CLAUDE_CODE_CLIENT_CERT !== L || s.CLAUDE_CODE_CLIENT_KEY !== y) &&
        (L !== void 0 || y !== void 0);
    if (!k) Dri();
    Fv(),
      Promise.all([nIe(), Lue()])
        .then(([F, w]) => {
          if (k && w.readFailed) Dri();
          if (h || k || F || w.changed) Fv();
        })
        .catch(i);
  }
}
var D = new ze(),
  Li = _W({ clear: () => D.reset() });
function MQ() {
  Q(mIn, z);
  try {
    D.applySafeConfigEnvironmentVariables();
  } finally {
    B7o(), h6o();
  }
  ee(), rz();
}
var Mt = new Set([...dP, "DISABLE_AUTOUPDATER", "DISABLE_UPDATES"]);
function Xe(e, n) {
  return Van(e, n) || (Mt.has(e.toUpperCase()) && Le(n));
}
function YTa(e) {
  D.optOutOnlySources = e;
}
function Uj() {
  Q(mIn, z);
  try {
    D.applyConfigEnvironmentVariables();
  } finally {
    B7o(), h6o();
  }
  ee(), rz();
}
function XTa() {
  return D.lastFullPassDroppedRepositoryFlagSwitch();
}
function JTa() {
  return D.servedFolderEnvWasWithheld();
}
export {
  fXs,
  pXs,
  W$t,
  Kcd,
  rso,
  hYr,
  E9e,
  rtn,
  Vcd,
  mXs,
  qcd,
  OQ,
  gYr,
  i6o,
  LTa,
  hXs,
  gXs,
  a6o,
  yYr,
  HTa,
  NTa,
  yXs,
  FTa,
  l6o,
  d6o,
  _Yr,
  $Ta,
  UTa,
  pm,
  c6o,
  BTa,
  hD,
  u6o,
  jTa,
  WTa,
  GTa,
  zTa,
  KTa,
  VTa,
  Wc,
  W3,
  mIn,
  IQ,
  qTa,
  SYr,
  sso,
  jge,
  iso,
  f6o,
  p6o,
  MQ,
  YTa,
  Uj,
  XTa,
  JTa,
};
