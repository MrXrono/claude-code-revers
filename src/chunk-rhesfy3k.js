// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zln, _Me, knr, Enr, yP, fee } from "/$bunfs/root/chunk-j1694q4f.js";
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Wo } from "/$bunfs/root/chunk-09sg9z2y.js";
import { xn, PCt } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { dU, yAt, Fct, KNn, oRd, ey, Rr } from "/$bunfs/root/chunk-km97xqf9.js";
import { ls } from "/$bunfs/root/chunk-16659z4r.js";
import { gM } from "/$bunfs/root/chunk-hh04f5zh.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Dd } from "/$bunfs/root/chunk-tn1atrfe.js";
import { jd } from "/$bunfs/root/chunk-e0svg5hw.js";
import { op, RK } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { $n, Akt, bcd } from "/$bunfs/root/chunk-swy8w906.js";
import { vs, ia, tr, Gi, fk } from "/$bunfs/root/chunk-w7t30t52.js";
import { rr } from "/$bunfs/root/chunk-hftskd6q.js";
import {
  i1r,
  XBo,
  Wzs,
  Gzs,
  I7t,
  zzs,
  a1r,
  Kzs,
  rHe,
  via,
  Eia,
  U6l,
  B6l,
  wTn,
  W6l,
  GJ,
  wJn,
} from "/$bunfs/root/chunk-ny8905g4.js";
import { jJn, uK, sxe, hGe, eYe, gHt } from "/$bunfs/root/chunk-vaverb5r.js";
import { wL, Jde } from "/$bunfs/root/chunk-hjy5w72d.js";
import { J7t } from "/$bunfs/root/chunk-9j2kfwaf.js";
import { XRe } from "/$bunfs/root/chunk-s10z1ywp.js";
import { KBo, eHe, _Jn } from "/$bunfs/root/chunk-xtzfcntk.js";
import { lK, N6l } from "/$bunfs/root/chunk-zx1wm7kn.js";
import { ds } from "/$bunfs/root/chunk-qtqktx6d.js";
import { uQ, Erd, s4r } from "/$bunfs/root/chunk-wpzkgvee.js";
import { Dj, _qo } from "/$bunfs/root/chunk-hk9vg122.js";
import { wat, bat, xro } from "/$bunfs/root/chunk-txv8ydw0.js";
import { ad } from "/$bunfs/root/chunk-2dspr0xa.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Wm, go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { join as H, sep as F } from "path";
var x = { sync: "Skills", hooksOf: "synced skills", event: "skills_sync_hooks_removed" };
function Fzs(e) {
  XBo(x, w(), e);
}
async function E6l({ bucketRoot: e, listedDirs: n, removalTriedDirs: o, isSkillFileGone: i }) {
  let r = new Set();
  for (let l of w())
    if (!l.startsWith(e + F) || (!n.has(l) && (o.has(l) || (await i(l))))) r.add(l);
  XBo(x, r, "skill_gone");
}
function w() {
  return i1r(H(ot(), RK));
}
var g = {
  settingKey: "syncClaudeAiSkills",
  policyKey: "allow_account_skills_sync",
  flagName: "tengu_claudeai_skills_sync_enabled",
  isTierInPlay: () => ASt(),
};
function hJn() {
  fj();
  let e = W() && !yP();
  return (knr(e), e);
}
function fj() {
  let e = Wzs(g);
  if ((Enr(e), e && cia())) Fzs("sync_off");
}
function gJn() {
  return (Bo(), fj(), yP());
}
function XBr() {
  return (
    s.CLAUDE_CODE_SYNC_SKILLS || s.CLAUDE_CODE_SYNC_SESSION_REFS || jd().relay !== null || I7t()
  );
}
function ASt() {
  return !Dd("skills") && !or("skills") && Yt("userSettings");
}
function T6l() {
  return zzs(g);
}
function A6l() {
  return a1r(g);
}
function W() {
  return Gzs(g);
}
function cia() {
  return Kzs(g);
}
function Ert(e) {
  return wL(e) ? gJn() : Jde(e);
}
var K = "tengu_immutable_ladybug";
function k() {
  return X(K, { safe: !0 });
}
function $zs() {
  return k() && wJn();
}
function U(e) {
  let n = e.type === "prompt" ? e.pluginSource : void 0;
  if (n === void 0) return;
  let o = via(n.sourceName, n.pluginPath);
  return o.length > 0 ? { folder: n.pluginPath, roots: o } : void 0;
}
async function WBo(e, n, o = "not judged") {
  let i = via(e, n);
  if (n === void 0 || i.length === 0)
    return o === "refused" && rHe(e) && k() ? "no_folder" : void 0;
  if (!k()) return;
  if (A()) return "sync_off";
  return N(await Eia(), i, n);
}
function N(e, n, o) {
  let i = B6l(e, n, o);
  if (i !== void 0 || e === null) return i;
  return U6l(e, n, o);
}
function A() {
  return GJ() && wJn();
}
function lGe(e) {
  let n = e.type === "prompt" ? e.pluginSource : void 0;
  return WBo(n?.sourceName, n?.pluginPath);
}
function qRe(e, n) {
  W6l(xn(e.name), n);
}
function C6l(e, n, o) {
  t(`Synced plugin's ${e} refused for '${xn(n)}': ${wTn(o)}.`, { level: "warn" }),
    J("info", "plugins_sync_part_refused", { part: e, reason: o });
}
function ybe(e) {
  return e !== void 0;
}
async function JBr(e) {
  let n = e.flatMap((l) => {
    let u = U(l);
    return u === void 0 ? [] : [{ command: l, ...u }];
  });
  if (n.length === 0 || !k()) return new Map();
  let o = new Map(),
    i = A(),
    r = i ? null : await Eia();
  for (let { command: l, roots: u, folder: a } of n) {
    let d = i ? "sync_off" : N(r, u, a);
    if (ybe(d)) o.set(l, d);
  }
  return o;
}
var h = new Map();
function CSt() {
  if (!Dj()) return h;
  let e = _Me();
  if (e === null) return h;
  if ($zs()) return h;
  let n = new Map();
  for (let { bucket: o, outcome: i, pluginName: r, pluginId: l } of e)
    if (i !== "not_loaded" && l !== void 0 && uia(o, l) && n.get(l)?.heldBack !== !1)
      n.set(l, { pluginName: r, heldBack: i === "held_back" });
  return n.size === 0 ? h : n;
}
function uia(e, n) {
  let o = zln();
  return o === null || o.bucket !== e || o.dirsById.has(n);
}
function R6l(e) {
  return e.size === 0 ? "" : `hide=${[...e.keys()].sort().join(",")}:`;
}
function x6l(e, n, o) {
  if (n.size === 0) return e;
  let i = new Set(o.map((a) => op(a.name))),
    r,
    l = !1,
    u = e.map((a) => {
      let d =
        a.type === "prompt" &&
        a.loadedFrom === "syncedSkills" &&
        a.serverAttribution?.pluginId !== void 0
          ? n.get(a.serverAttribution.pluginId)
          : void 0;
      if (
        d === void 0 ||
        a.type !== "prompt" ||
        a.skillRoot === void 0 ||
        i.has(op(a.name)) ||
        (r ??= J7t())(a.skillRoot) !== void 0
      )
        return a;
      let c = d.heldBack ? void 0 : j(e, d.pluginName, a);
      if (!d.heldBack && c === void 0) return a;
      return (
        (l = !0),
        {
          ...a,
          isHidden: !0,
          hiddenBehindPlugin: {
            plugin: d.pluginName,
            heldBack: d.heldBack,
            ...(c !== void 0 && { replacement: c }),
          },
        }
      );
    });
  return l ? u : e;
}
function j(e, n, o) {
  let i = op(o.unqualifiedName ?? o.name);
  return e.find(
    (r) =>
      r.type === "prompt" &&
      r.pluginInfo?.repository === `${n}@synced` &&
      !hGe(r) &&
      (r.aliases ?? []).some((l) => op(l) === i),
  )?.name;
}
function Q0t(e) {
  if (e.type !== "prompt" || e.hiddenBehindPlugin === void 0) return;
  let n = (l) => rr(l, 200),
    { plugin: o, replacement: i } = e.hiddenBehindPlugin,
    r = n(e.name);
  if (i !== void 0) return `${r} is now the plugin skill ${n(i)}. Use /${n(i)}.`;
  return `${r} is now part of the plugin ${n(o)}, which is turned off. Check /plugin to turn it on and run it.`;
}
function Uzs(e) {
  return PCt(e) && !/^\p{M}|\p{Default_Ignorable_Code_Point}/u.test(e);
}
var G = new Set(["cli"]),
  I = new Set(["local-desktop-app-uploads"]);
function V(e) {
  if (e.loadedFrom !== "plugin" || e.pluginInfo === void 0) return !1;
  if (e.pluginInfo.accountSkillsWrapper === !0) return !1;
  let { repository: n } = e.pluginInfo,
    o = Rr(n);
  if (o === void 0 || n.lastIndexOf("@") === 0) return !1;
  let i = xro(o.trim());
  if (i === "" || dU(i) || bat(o) || I.has(i)) return !1;
  let r = ls();
  if (r === void 0 || !G.has(r)) return !1;
  return wat();
}
function M(e) {
  let n = e.pluginInfo?.repository ?? "",
    o = Rr(n);
  if (
    e.loadedFrom !== "plugin" ||
    e.pluginInfo?.accountSkillsWrapper === !0 ||
    o === void 0 ||
    n.lastIndexOf("@") === 0
  )
    return !0;
  let i = xro(o.trim());
  return i === "" || ey(i) || bat(o) || I.has(i) || !wat();
}
function b(e) {
  let n = KNn(e);
  return [...(n.length > 0 && V(e) ? [] : n), ...oRd(e)];
}
function T(e) {
  let n = Akt(e.name),
    o = C(b(e).map(Akt)).filter((i) => i !== n);
  return o.length ? o : void 0;
}
function m(e) {
  let n = e.startsWith("/") ? e.substring(1) : e;
  return n.endsWith(":*") || n.endsWith(" *") ? { name: n, prefix: n.slice(0, -2) } : { name: n };
}
function S(e, n) {
  let { name: o, prefix: i } = m(e);
  return o === n || (i !== void 0 && n.startsWith(i));
}
function O(e, n) {
  let { prefix: o } = m(e);
  if (o === void 0) return S(e, n);
  let i = o.toLowerCase(),
    r = yAt.includes(i),
    l = Fct(i);
  if (!r && !l) return !Fct(n.toLowerCase()) && S(e, n);
  return (!r && n === o) || n.startsWith(`${o}:`);
}
function Z0e(e, n, o) {
  let { ordinary: i, packaging: r } = B(n, o);
  if (E(e, i, r, o)) return !0;
  return (
    i.some((l) => S(e, l)) ||
    r.some((l) => {
      if (!S(e, l)) return !1;
      let { prefix: u } = m(e);
      return u === void 0 || u === l || _qo(_(o));
    })
  );
}
function fia(e) {
  return { name: go(e, ""), mcpInfo: { serverName: e, toolName: "" } };
}
function yJn(e, n, o, i = o === "deny" ? vs(n) : ia(n)) {
  {
    let { serverName: r, serverRuleKeys: l = [] } = e,
      u = o === "deny" ? tr : Gi,
      a = i.map((d) => {
        let { toolName: c, ruleContent: p = "" } = d.ruleValue,
          { name: f } = m(p);
        return c === $n && f.startsWith(Wm) ? { ...d, ruleValue: { toolName: f } } : d;
      });
    for (let d of [fia(r), ...l.map((c) => ({ name: go(c, "") }))]) {
      let c = u(n, d, a);
      if (c !== null) return i[a.indexOf(c)];
    }
  }
  return;
}
function pia(e, n) {
  let o =
    e?.type === "prompt" && e.loadedFrom === "mcp" ? (e.mcpSkillEntry?.() ?? e.mcpInfo) : void 0;
  return o && yJn(o, n, "deny");
}
function GBo(e, n, o, i) {
  return (
    (e.startsWith("/") ? e.substring(1) : e) === i ||
    o.some((r) => {
      if (Z0e(e, n, r)) return !0;
      if (r?.type === "prompt" && r.denyMatchAddressForms !== void 0) {
        let l = e.toLowerCase(),
          u = m(e).name.includes("/") && P.test(l) === P.test(e);
        return (
          r.denyMatchAddressForms.some(
            (a) => Z0e(e, a, void 0) || (u && Z0e(l, a.toLowerCase(), void 0)),
          ) || r.foundDenyTargets?.listed.some((a) => GBo(e, a.name, [a], void 0)) === !0
        );
      }
      return !1;
    })
  );
}
function P6l(e, n, o) {
  let { ordinary: i, packaging: r } = B(n, o, !0);
  return E(e, i, r, o);
}
function E(e, n, o, i) {
  let r = P.exec(e);
  if (r === null) return !1;
  let l = L(r, 1).trim();
  return n.some((u) => gM(l, u)) || ((!l.includes("*") || _qo(_(i))) && o.some((u) => gM(l, u)));
}
var P = /^\s*skill\s*:(.*)$/s;
function B(e, n, o = !1) {
  if (n === void 0) return { ordinary: [e], packaging: [] };
  return {
    ordinary: [
      e,
      n.name,
      ...(o ? [] : [ds(n)]),
      ...(n.aliases ?? []),
      ...(n.type === "prompt" && !o && n.unqualifiedName != null ? [n.unqualifiedName] : []),
      ...(n.type === "prompt" && !o ? (n.shedAliases ?? []) : []),
      ...(n.type === "prompt" && !o ? (n.denyMatchNames ?? []) : []),
      ...(n.type === "prompt" && !o && n.directoryListingName !== void 0
        ? [n.directoryListingName]
        : []),
    ],
    packaging: b(n),
  };
}
function QBr(e, n, o) {
  let i = o && gHt(o),
    r = [n, ...(o !== void 0 ? [o.name] : []), ...(i !== void 0 ? [i] : [])],
    l = r.some((c) => S(e, c));
  if (!eYe()) return l ? "allow" : "no-match";
  let u = o !== void 0 && sxe(o),
    a = r.some((c) => O(e, c));
  if (r.some((c) => O(e, c) && (u || !uK(c)))) return "allow";
  if (!l) return "no-match";
  return a ? "held-back-nonholder" : "held-back-boundary";
}
function O6l(e, n, o) {
  let { prefix: i } = m(e),
    r = i?.toLowerCase(),
    l = r !== void 0 ? yAt.includes(r) || Fct(r) : Fct(e.toLowerCase()),
    u = jJn(n) ?? n,
    a = l
      ? `Skill(${e}) only covers skills synced from your claude.ai account.`
      : `Skill(${e}) does not cover "${u}:" names, which are reserved for skills synced from your claude.ai account.`;
  switch (o.kind) {
    case "nonholder":
      return `${a} ${n} ${o.pluginName !== void 0 ? `comes from the plugin "${o.pluginName}"` : "is not synced"}, so no rule for that name can pre-approve it; it needs approval each time.`;
    case "boundary":
      return r !== void 0 && yAt.includes(r)
        ? `Skill(${e}) only covers names starting with "${i}:". Add Skill(${n}) to allow ${n} without asking.`
        : l
          ? `Skill(${e}) only covers ${i} and names starting with "${i}:". Add Skill(${n}) to allow ${n} without asking.`
          : `${a} Add Skill(${n}) to allow ${n} without asking.`;
  }
}
function R(e, n = !1, o = ad()) {
  if (!o)
    return `Ask the user to run /${e} themselves \u2014 it cannot be invoked via the ${$n} tool.`;
  return n
    ? `It cannot be invoked via the ${$n} tool in this session, by the coordinator or by workers \u2014 the user can run /${e} by typing it themselves.`
    : `It cannot be invoked via the ${$n} tool in this session, by the coordinator or by workers \u2014 tell the user /${e} is not available here.`;
}
function D(e, n = ad()) {
  return `Skill ${e} cannot be used with ${$n} tool due to disable-model-invocation. ${R(e, !1, n)} Do not replicate this skill's workflow by other means \u2014 it is reserved for explicit user invocation.`;
}
function y(e, n, o = ad()) {
  return `${e} is a ${n} command, not a skill. ${R(e, !0, o)}`;
}
function I6l(e, n) {
  let o =
    typeof e === "string"
      ? e
      : e?.length === 1 && e[0]?.type === "text" && Object.keys(e[0]).length === 2
        ? e[0].text
        : void 0;
  return [
    y(n, "UI", !1),
    y(n, "UI", !0),
    y(n, "built-in CLI", !1),
    y(n, "built-in CLI", !0),
    D(n, !1),
  ].some((r) => o === `<tool_use_error>${r}</tool_use_error>`);
}
function M6l(e, n, o) {
  if (
    !(
      e.reason === "not_prompt_type" ||
      (e.reason === "disable_model_invocation" &&
        !ad() &&
        !(n.type === "prompt" && n.loadedFrom === "mcp"))
    ) ||
    !_Jn(n)
  )
    return;
  let r;
  try {
    r = n.isHidden;
  } catch {
    return;
  }
  return !r && Uzs(o) ? o : void 0;
}
function Z0t(e, n) {
  let { commandName: o, userTypedThisTurn: i, isMainSession: r, permissionContext: l } = n;
  if (e.type === "prompt" && e.loadDefinition !== void 0 && !i)
    return {
      reason: "not_loaded",
      message: `Skill ${o} could not be loaded. Proceed without it.`,
      errorCode: 10,
    };
  if (e.disableModelInvocation && !i)
    return { reason: "disable_model_invocation", message: D(o), errorCode: 4 };
  if (r) {
    let d = fee();
    if (d !== void 0 && XRe([e], d).length === 0)
      return {
        reason: "not_allowlisted",
        message: `Skill ${o} is not in this session's skills allowlist`,
        errorCode: 8,
      };
  }
  let u = Q0t(e);
  if (u !== void 0)
    return {
      reason: "override_disabled",
      message: u,
      errorCode: 7,
      killSwitchOnly: !1,
      hiddenBehindPlugin: !0,
    };
  let a = eHe(e);
  if (a === "off" || (a === "user-invocable-only" && !i)) {
    let d = xt(),
      c = s4r(e, d),
      p = KBo(e),
      f = p === "user-invocable-only" || p === "off",
      v = c && !uQ(d) ? Erd() : null,
      q = "by the disableBundledSkills setting or CLAUDE_CODE_DISABLE_BUNDLED_SKILLS env var";
    return {
      reason: "override_disabled",
      message:
        v !== null
          ? `Skill ${o} is disabled for model invocation: ${v}${f ? " It is also turned off by an explicit skillOverrides entry." : ""}`
          : `Skill ${o} is disabled for model invocation ${c ? (f ? "by the disableBundledSkills setting or CLAUDE_CODE_DISABLE_BUNDLED_SKILLS env var, and by an explicit skillOverrides entry" : "by the disableBundledSkills setting or CLAUDE_CODE_DISABLE_BUNDLED_SKILLS env var") : "in skillOverrides settings"}`,
      errorCode: 7,
      killSwitchOnly: c && !f,
    };
  }
  if (e.type !== "prompt") {
    let d = e.type === "local-jsx" ? "UI" : "built-in CLI";
    return { reason: "not_prompt_type", message: y(o, d), errorCode: 5 };
  }
  if (e.isMcp && e.loadedFrom !== "mcp")
    return {
      reason: "mcp_prompt",
      message: `${o} is an MCP prompt, not a skill. ${R(o)}`,
      errorCode: 12,
    };
  if (l !== void 0) {
    let d =
      tr(l, { name: $n }) ??
      pia(e, l) ??
      tr(
        l,
        { name: Akt(e.name), aliasSkillToolNames: bcd(e), packagingAliasSkillToolNames: T(e) },
        void 0,
        _(e),
      );
    if (d)
      return {
        reason: "deny_rule",
        message: "Skill execution blocked by permission rules",
        errorCode: 11,
        rule: d,
      };
    let c = fk(l, $n, "deny");
    for (let [p, f] of c.entries())
      if (Z0e(p, o, e))
        return {
          reason: "deny_rule",
          message: "Skill execution blocked by permission rules",
          errorCode: 11,
          rule: f,
        };
  }
  return null;
}
var Y = "bot_protected_tengu_snazzy_sedgewick";
function ZBr(e) {
  return X(Y, { safe: !0 }) ? N6l(e) : lK(e);
}
function D6l(e) {
  return new RegExp(`(?<!\\S)/${Wo(e)}(?=$|\\s)`);
}
function L6l(e, n, o) {
  return (n === 0 || /\s/.test(e[n - 1])) && (o === e.length || /\s/.test(e[o]));
}
function _(e) {
  return e !== void 0 && !M(e);
}
function vrt({ name: e }, n) {
  return {
    behavior: "ask",
    message: `Cannot call ${e} while in plan mode.`,
    decisionReason: {
      type: "mode",
      mode: "plan",
      ...(n?.decisionReason?.type === "other" && { reason: n.decisionReason.reason }),
    },
  };
}
export {
  Fzs,
  E6l,
  hJn,
  fj,
  gJn,
  XBr,
  ASt,
  T6l,
  A6l,
  cia,
  vrt,
  Ert,
  $zs,
  WBo,
  lGe,
  qRe,
  C6l,
  ybe,
  JBr,
  CSt,
  uia,
  R6l,
  x6l,
  Q0t,
  Uzs,
  Z0e,
  fia,
  yJn,
  pia,
  GBo,
  P6l,
  QBr,
  O6l,
  I6l,
  M6l,
  Z0t,
  ZBr,
  D6l,
  L6l,
};
