// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Wo } from "/$bunfs/root/chunk-09sg9z2y.js";
import { FY, Cin, jv, Rs, Zr, Rr } from "/$bunfs/root/chunk-km97xqf9.js";
import { K, Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { YOd, Jmo, Ff } from "/$bunfs/root/chunk-2k2hej3w.js";
import { La } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Fge, Vu, $ge } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { jd } from "/$bunfs/root/chunk-e0svg5hw.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { ii } from "/$bunfs/root/chunk-wzbbvanm.js";
import { wL } from "/$bunfs/root/chunk-hjy5w72d.js";
import { S6 } from "/$bunfs/root/chunk-dp4gr656.js";
import { ks } from "/$bunfs/root/chunk-s10z1ywp.js";
import { Gf, tva } from "/$bunfs/root/chunk-n8pccja5.js";
import { pGe } from "/$bunfs/root/chunk-zj3ykcev.js";
import { ria } from "/$bunfs/root/chunk-r5p0sfg8.js";
import { Vbt } from "/$bunfs/root/chunk-5nd7pmj7.js";
import { zve } from "/$bunfs/root/chunk-zjnscmz0.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { basename as h, sep as y } from "path";
function f6l(e) {
  return {
    skillId: e.id,
    name: e.name,
    description: e.description ?? "",
    source: e.source ?? "custom",
    updatedAt: e.updated_at ?? null,
    ...(typeof e.backing_plugin_id === "string" &&
      Fge(e.backing_plugin_id) && { backingPluginId: e.backing_plugin_id }),
    ...(e.user_invocable != null && { userInvocable: e.user_invocable === !0 }),
    ...(e.disable_model_invocation != null && {
      disableModelInvocation: e.disable_model_invocation !== !1,
    }),
  };
}
function UBr(e) {
  if (typeof e.creator_type !== "string") return;
  if (e.creator_type === "anthropic") return "anthropic";
  if (e.is_shared === !0) return "shared";
  if (e.partition_by === "organization") return "org";
  let n = e.partition_by === "account";
  if (typeof e.backing_plugin_id === "string") return n ? "own" : "other";
  return n || e.partition_by == null ? "own" : "other";
}
function p6l(e) {
  return e.enabled !== !1;
}
var zRe = "collision-loser";
function m6l(e, n = e) {
  let o = jd(),
    { listedOwnerships: t, anthropicsSkillNames: i } = o;
  t.clear(), i.clear(), (o.listedSkillsAnswer = "none_yet");
  for (let r of e) {
    let d;
    try {
      d = Vu(h($ge(r.name, y)));
    } catch {
      continue;
    }
    if (!t.has(d))
      t.set(d, {
        listedName: r.name,
        ownership: UBr(r),
        savedFromAChat: typeof r.backing_plugin_id === "string",
      });
  }
  for (let r of n) if (UBr(r) === "anthropic") i.add(r.name);
  (o.listedSkillsAnswer = "a_list"), (o.lastRoundCouldNotAsk = !1);
}
var P = new Set(["anthropic", "anthropic-example"]);
function Ozs(e) {
  let n = jd().servedAnthropicFolders;
  n.clear();
  let o = [];
  for (let t of e) {
    let i;
    try {
      i = Vu(h($ge(t.name, y)));
    } catch {
      continue;
    }
    if (P.has(t.source) && !t.backingPluginId) n.add(i);
    else o.push(i);
  }
  o.forEach((t) => n.delete(t));
}
function A(e) {
  return jd().servedAnthropicFolders.has(Vu(e));
}
function B3e(e) {
  return jd().listedOwnerships.get(Vu(e));
}
var O = /[\p{Lu}\p{Ll}\p{Lt}\p{Lm}\p{Lo}\p{Nl}\p{Mn}\p{Mc}\p{Nd}]/u,
  R = /\p{Pc}/u,
  I = ["anthropic-skills:", "claude-ai:"];
function Izs(e) {
  let n = "";
  for (let o of Ff(e))
    for (let t of o.normalize("NFKC"))
      if (t === " " || R.test(t)) n += "-";
      else if (t === "-" || O.test(t)) n += t;
  return n
    .toLowerCase()
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "");
}
function Mzs(e) {
  let n = e.trim(),
    o = n.startsWith("/") ? n.slice(1) : n,
    t = I.find((i) => o.startsWith(i));
  return t === void 0 ? o : o.slice(t.length);
}
function BBr(e, n, o) {
  let t = n.trim().toLowerCase();
  if (!t) return !1;
  let i = e.trim().toLowerCase();
  if (i === t || (o && `${i}:${i}` === t)) return !0;
  let r = Izs(n);
  return r !== "" && Izs(i) === r;
}
function fse(e) {
  return e.unqualifiedName ?? jv(e.name);
}
function _(e, n) {
  let o = fse(e),
    t = B3e(o);
  return BBr(t?.listedName ?? o, n, t?.savedFromAChat ?? !0);
}
function Dzs(e, n) {
  let o = ks(e, n),
    t = Mzs(e),
    i = L(n).filter((r) => r === o || _(r, t));
  return { skills: i, foundByLookup: i.some((r) => r === o) };
}
function h6l(e, n) {
  return L(n).filter((o) => {
    let t = B3e(fse(o))?.ownership;
    return (t === void 0 || t === "own") && _(o, e);
  });
}
var F = {
  anthropic: "built in",
  org: "one of the organization's skills",
  shared: "a skill shared with the user",
};
function g6l(e, n) {
  let o;
  for (let t of Dzs(e, n).skills) {
    let i = B3e(fse(t))?.ownership,
      r = i && F[i];
    if (r === void 0) return;
    o ??= { skill: t, whose: r };
  }
  return o;
}
function L(e) {
  return e.flatMap((n) => (n.type === "prompt" && wL(n) ? [n] : []));
}
import { join as u, resolve as B } from "path";
function iGe() {
  try {
    if (Ct().recordDerivedFromForSession({ type: "unknown", id: null, via: "launch" }))
      c("api_data_flow_unknown_launch");
  } catch (e) {
    Gf(e);
  }
}
function T(e) {
  if (k(e) && typeof e.inbound_origin === "string" && ria(e.inbound_origin)) iGe();
}
var M = new Set([
  "mcp_create_session",
  "delegation_spawn",
  "sealed_peer_notice",
  "standing_nonowner_delivery",
  "slack_bot",
  "approvals_ingest",
  "trigger_fire",
  "plugin_fire",
  "github_webhook",
  "pr_steward",
  "signal_subscription",
]);
function LBo(e) {
  if (
    (T(e),
    k(e) &&
      (e.initiator === "dispatch" ||
        (typeof e.inbound_origin === "string" && M.has(e.inbound_origin))))
  )
    iGe();
}
var f = (e) => e === "anthropic_catalog" || e === "other_catalog";
function m(e) {
  if (e.type !== "prompt") return "no";
  let { serverAttribution: n, pluginInfo: o } = e;
  if (n?.skillId !== void 0) return "yes";
  if (o?.accountSkillsWrapper && !o.listedAsAnthropics) return "yes";
  if (wL(e)) {
    let i = fse(e),
      r = B3e(i);
    if (r?.ownership !== void 0) return r.ownership === "anthropic" ? "no" : "yes";
    return r === void 0 && A(i) ? "no" : "unsure";
  }
  let t = o?.marketplaceKind;
  if (t !== void 0) return f(t) ? "no" : "yes";
  return (o?.serverPluginId ?? n?.pluginId) !== void 0 || Rr(o?.repository ?? "") === Rs
    ? "unsure"
    : "no";
}
var U = new Set(["url", "github", "git", "npm"]);
function v(e, n, o) {
  let t = o?.get(n);
  if (t === void 0)
    (t =
      n !== void 0 &&
      U.has(n.source) &&
      (!("url" in n) || /^(?:https?:|ssh:|git@)/i.test(n.url)) &&
      !Cin(n)),
      o?.set(n, t);
  return t && !FY.has(Rr(e)?.toLowerCase() ?? "");
}
var b = (e) => Rr(e)?.toLowerCase() === Zr;
function C(e, n) {
  let o = e.type === "prompt" ? e.pluginInfo : void 0;
  return (
    o !== void 0 &&
    !o.accountSkillsWrapper &&
    !b(o.repository) &&
    !v(o.repository, o.marketplaceSource, n)
  );
}
function krt(e) {
  let n = Ct();
  if (!b(e) && !n.isThirdPartyByPlugin.get(e)) n.recordLastingEvent("PluginContentLoad", pGe(e));
}
function hTn(e) {
  let n = Ct();
  if (m(e) !== "no") n.recordLastingEvent("AccountSkillLoad");
  else if (e.type === "prompt" && C(e))
    n.recordLastingEvent("PluginContentLoad", pGe(e.pluginInfo?.repository));
  else if (e.loadedFrom === "memoryStore") iGe();
}
var D = (e, n) => n !== zve || (!K() && Vbt().some((o) => a(e).startsWith(a(u(o, "/")))));
function E(e) {
  let n = Ct(),
    o = new Map();
  for (let t of e) {
    let i = t.type !== "prompt" ? void 0 : t.pluginInfo ? t.skillDir : t.skillRoot;
    if (i) {
      if ((n.accountSkillFolders.set(i, () => m(t) !== "no"), t.type === "prompt" && C(t, o))) {
        let r = pGe(t.pluginInfo?.repository);
        if (D(i, r)) n.pluginBySkillFolder.set(a(u(i, "/")), r);
      }
    }
  }
}
async function Vsa(e) {
  try {
    E(await e());
    let n = Ct(),
      o = n.pathsReadBeforeListing;
    (n.pathsReadBeforeListing = void 0),
      qsa(o?.length === g ? [...o, ...S(), ...n.pluginBySkillFolder.keys()] : (o ?? []));
  } catch (n) {
    Gf(n);
  }
}
function aJn(e) {
  if ((E(e), e.some((n) => m(n) === "yes"))) Ct().recordLastingEvent("AccountSkillListing");
  if (e.some((n) => n.loadedFrom === "memoryStore")) iGe();
}
var g = 256,
  a = (e) => Vu(e.replaceAll("\\", "/")),
  S = () => [...Ct().accountSkillFolders].filter(([, e]) => e()).map(([e]) => a(u(e, "/"))),
  W = 32000,
  H = new RegExp(`(?:${Jmo}|[\\p{Cf}\\p{Cs}]){${YOd}}`, "u"),
  N = (e) => e.length > W || H.test(e),
  j = /\/\.claude[^/]*\/skills\/synced(\/[^/]+\/[^/]+\/)/;
function G(e) {
  let n = La(),
    o = n && a(u(B(n), "/"));
  return e.flatMap(
    (t) => j.exec(o && t.startsWith(o) ? `/.claude/${t.slice(o.length)}` : t)?.[1] ?? [],
  );
}
function qsa(e) {
  let n = Ct(),
    o = e.filter((s) => !N(s));
  if (o.length < e.length) n.recordLastingEvent("AccountSkillLoad");
  let t = n.pathsReadBeforeListing;
  t?.push(...o.slice(0, g - t.length));
  let i = S(),
    r = o.map(a),
    d = t !== void 0 && t.length < g ? [] : G(r),
    p = d.length > 0 ? [...n.accountSkillFolders.keys()].map((s) => a(u(s, "/"))) : [];
  if (
    r.some((s) => i.some((l) => s.startsWith(l))) ||
    d.some((s) => i.some((l) => l.endsWith(s)) || !p.some((l) => l.endsWith(s)))
  )
    n.recordLastingEvent("AccountSkillLoad");
  for (let [s, l] of n.pluginBySkillFolder)
    if (r.some((x) => x.startsWith(s))) n.recordLastingEvent("PluginContentLoad", l);
}
var w = "[^/\\s]{0,64}[*?{[$][^/\\s]{0,64}";
function Ysa(e, n) {
  try {
    let o = S();
    if (o.length === 0) return;
    let t = `${n}/ ${e.replaceAll("\\ ", " ").replace(/["']/g, "")} `;
    if (N(t)) {
      Ct().recordLastingEvent("AccountSkillLoad");
      return;
    }
    let i = a(t).replace(/\/+/g, "/");
    if (
      o.some((d) => {
        let [p, s, l] = d.split("/").slice(-4, -1).map(Wo);
        return new RegExp(`${p}/(?:\\*\\*|(?:${s}|${w})/(?:${l}(?![\\w.-])|${w}))`).test(i);
      })
    )
      Ct().recordLastingEvent("AccountSkillLoad");
  } catch (o) {
    Gf(o);
  }
}
function jBr(e) {
  let n = e.indexOf(`<${S6}>`);
  if (n !== -1)
    Ysa(
      e.slice(n).replace(
        tva,
        `
`,
      ),
      ii() ?? "",
    );
}
function lJn() {
  Ct().recordLastingEvent("AccountSkillListing");
}
function y6l(e) {
  let { isThirdPartyByPlugin: n } = Ct();
  for (let { source: o, marketplaceSource: t } of e) n.set(o, n.get(o) !== !1 && v(o, t));
  for (let o of e)
    if (!f(o.marketplaceKind) && (o.serverPluginId !== void 0 || Rr(o.source) === Rs))
      Ct().recordLastingEvent(
        "AccountPluginEnabled",
        f(o.hostMarketplaceKind) ? pGe(o.source) : zve,
      );
}
export {
  f6l,
  UBr,
  p6l,
  zRe,
  m6l,
  Ozs,
  B3e,
  Izs,
  Mzs,
  BBr,
  fse,
  Dzs,
  h6l,
  g6l,
  iGe,
  LBo,
  krt,
  hTn,
  Vsa,
  aJn,
  qsa,
  Ysa,
  jBr,
  lJn,
  y6l,
};
