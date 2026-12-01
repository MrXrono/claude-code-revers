// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Uze, d7, gro, Ry } from "/$bunfs/root/chunk-nctk1ycw.js";
import { HNn, FY, rRd, mo, Zr, ey, uU, Rr, lp, of, tFn, Win } from "/$bunfs/root/chunk-km97xqf9.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me, Gl, Ik, ur } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Zz, i_ } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ds } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Ut, RE } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { S, Ve, _e, SYo, kBt, Nvt, Vg, gyd, ZI, Qd } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ucd, Fge } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { Vaa } from "/$bunfs/root/chunk-9j2kfwaf.js";
import { Gd } from "/$bunfs/root/chunk-yhn4vepf.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { sep as Q } from "path";
var R = new Set([
    "plugin command source printed a network path",
    "plugin command source path resolves to a network path",
    "plugin command source printed a path through a suspect link",
    "plugin command source printed a path that may change per process",
    "plugin command source leads into an untrusted launch folder",
    "plugin command source entry traverses a suspect link",
    "plugin command source link escapes producer directory",
    "plugin command source relink entry not canonical",
    "plugin command source relink entry unreadable",
    "plugin command source relink target resolves to a network path",
    "plugin command source relink target traverses a suspect link",
    "plugin command source link marker not a small regular file",
    "plugin command source printed cwd or an ancestor",
    "plugin command source printed a relative path",
    "plugin command source printed nothing",
    "plugin command source printed multiple lines",
    "plugin command source exceeded the stdout cap",
    "plugin command source directory has no plugin content",
    "plugin command source directory has too many files",
    "plugin command source directory too large",
    "plugin command source link mode unsupported on windows",
    "plugin command source disabled by managed policy",
    "plugin command source held for the organization answer",
    "plugin command source not started by a tool server daemon",
    "plugin command source command changed since consent",
    "plugin command source never consented for an installed plugin",
    "plugin command source changed between display and run",
    "plugin command source without consent",
    "plugin command source declined at the prompt",
  ]),
  y1o = "plugin update refused during cli update: ";
class M {
  nameRegistration;
  catalogEntryNames;
  reviewerMarkedEntryNames;
  isAccessAllowed;
  lastFailedWalk;
  staleCatalogFetchedAt;
  catalogLoadInFlight;
  bindingsWriteTail = Promise.resolve();
  marketplaceChoice;
  blockedLogged = new Set();
  anthropicEntries = new WeakSet();
}
var oe = new W(() => new M());
function kx() {
  return oe.of(F().host);
}
function Z5l(e) {
  kx().nameRegistration = e === void 0 ? "none" : e === "pluginDirectory" ? "built-in" : "other";
}
function rjr(e) {
  if (e !== mo) return !1;
  let { nameRegistration: n } = kx();
  return n === "built-in" || n === "none";
}
function sjr() {
  let e = kx();
  return e.nameRegistration === "built-in" && e.isAccessAllowed?.() === !0;
}
function G7t(e) {
  return kx().reviewerMarkedEntryNames?.has(e) === !0;
}
function e3l(e) {
  return kx().anthropicEntries.has(e);
}
function N(e) {
  return sjr() && kx().catalogEntryNames?.has(e) === !0;
}
function D(e, n) {
  return n ? `${e}@${n.toLowerCase()}` : e;
}
class L {
  #e = new Map();
  #n = 0;
  generation() {
    return this.#n;
  }
  register(e, n, t, r) {
    if (r !== void 0 && r !== this.#n) return;
    this.#e.set(D(e, n), t);
  }
  get(e, n) {
    if (n === void 0) return;
    return this.#e.get(D(e, n));
  }
  clear() {
    this.#e.clear(), this.#n++;
  }
}
var se = new W(() => new L());
function f() {
  return se.of(F().host);
}
function t3l() {
  return f().generation();
}
function n3l(e, n, t, r) {
  f().register(e, n, t, r);
}
function P(e, n) {
  return f().get(e, n);
}
function o3l() {
  f().clear();
}
class O {
  pendingUsage = new Map();
  flushTimer = null;
  exitFlushesInFlight = [];
  flushStorageV5 = void 0;
}
var B = new W(() => new O());
class G {
  flushers = null;
  exitFlushRegistered = !1;
}
var m = new G();
var le = 60000;
function H(e) {
  m.flushers = e;
  let n = c();
  if (n.pendingUsage.size > 0) V(n, e);
}
function c() {
  return B.of(F().host);
}
function dK(e) {
  let n = Date.now(),
    t = c(),
    r = t.pendingUsage.get(e);
  if (r) r.count++, (r.lastUsedAt = n);
  else t.pendingUsage.set(e, { count: 1, lastUsedAt: n });
  if (m.flushers) V(t, m.flushers);
}
function V(e, n) {
  if (!m.exitFlushRegistered) (m.exitFlushRegistered = !0), process.on("exit", n.flushAtExit);
  if (!e.flushTimer) (e.flushTimer = setTimeout(n.flush, le)), e.flushTimer.unref?.();
}
function j(e) {
  c().exitFlushesInFlight.push(e);
}
function z(e) {
  let n = c().exitFlushesInFlight,
    t = n.indexOf(e);
  if (t !== -1) n.splice(t, 1);
}
function Y() {
  let e = c(),
    n = e.exitFlushesInFlight.flat();
  return ((e.exitFlushesInFlight = []), n.length > 0 ? n : null);
}
function K(e) {
  c().flushStorageV5 = e;
}
function q() {
  return c().flushStorageV5;
}
function _() {
  let e = c();
  if (e.flushTimer) clearTimeout(e.flushTimer), (e.flushTimer = null);
  if (e.pendingUsage.size === 0) return null;
  let n = [...e.pendingUsage.entries()];
  return (e.pendingUsage.clear(), n);
}
function kaa(e) {
  return c().pendingUsage.has(e);
}
function J(e) {
  let { pendingUsage: n } = c();
  for (let t of n.keys()) if (e.has(t.toLowerCase())) n.delete(t);
}
function ue() {
  let e = _();
  if (!e) return;
  Ve(k(e), q());
}
async function X(e) {
  let n = _();
  if (!n) return;
  j(n), await Ve(k(n), e), z(n);
}
function r3l(e) {
  if (ae() && e !== void 0) K(e), Ut(() => X(e)), RE(() => X(e));
}
function de() {
  let e = [...(Y() ?? []), ...(_() ?? [])];
  if (e.length === 0) return;
  SYo(k(e));
}
H({ flush: ue, flushAtExit: de });
function k(e) {
  return (n) => {
    let t = { ...n.pluginUsage };
    for (let [r, s] of e) {
      let a = t[r];
      t[r] = {
        usageCount: (a?.usageCount ?? 0) + s.count,
        lastUsedAt: s.lastUsedAt,
        lastUsedNumStartups: n.numStartups,
      };
    }
    return { ...n, pluginUsage: t };
  };
}
function R2s(e, n) {
  let t = Date.now();
  Ve((r) => {
    let s = e.filter((u) => !r.pluginUsage?.[u]);
    if (s.length === 0) return r;
    let a = { ...r.pluginUsage };
    for (let u of s) a[u] = { usageCount: 0, lastUsedAt: t, lastUsedNumStartups: r.numStartups };
    return { ...r, pluginUsage: a };
  }, n);
}
function jTn(e, n) {
  let t = new Set(e.map((r) => r.toLowerCase()));
  J(t),
    Ve((r) => {
      let a = Object.keys(r.pluginUsage ?? {}).filter((d) => t.has(d.toLowerCase()));
      if (a.length === 0) return r;
      let u = { ...r.pluginUsage };
      for (let d of a) delete u[d];
      return { ...r, pluginUsage: u };
    }, n);
}
function ijr(e) {
  let n = _e().pluginUsage;
  return [e, ...uU(e)].map((t) => n?.[t]).find((t) => t !== void 0);
}
function s3l(e, n) {
  let t = Date.now();
  Ve((r) => {
    let s = e.filter((u) => r.pluginUsage?.[u]);
    if (s.length === 0) return r;
    let a = { ...r.pluginUsage };
    for (let u of s) {
      let d = a[u];
      if (!d) continue;
      a[u] = { ...d, lastUsedAt: t, lastUsedNumStartups: r.numStartups };
    }
    return { ...r, pluginUsage: a };
  }, n);
}
function Z(e, n) {
  let t = _e().pluginUsageLspGraceAppliedIds;
  if (e.every((s) => t?.includes(s))) return;
  let r = Date.now();
  Ve((s) => {
    let a = new Set(s.pluginUsageLspGraceAppliedIds),
      u = e.filter((g) => !a.has(g));
    if (u.length === 0) return s;
    let d = { ...s.pluginUsage };
    for (let g of u) {
      let o = d[g];
      if (!o || o.usageCount > 0) continue;
      d[g] = { ...o, lastUsedAt: r, lastUsedNumStartups: s.numStartups };
    }
    return { ...s, pluginUsage: d, pluginUsageLspGraceAppliedIds: [...a, ...u] };
  }, n);
}
function ajr(e, n, t) {
  return {
    sessionsSinceLastUse: Math.max(0, n - e.lastUsedNumStartups),
    daysSinceLastUse: Math.max(0, Math.floor((t - e.lastUsedAt) / 86400000)),
  };
}
function x2s(e, n, t) {
  return { "plugin.name": t ? e : ZI, ...(n && { "marketplace.name": t ? n : ZI }) };
}
function ZM(e, n) {
  let t = P(e, n) ?? n,
    r = t ? `${e}@${t.toLowerCase()}` : e;
  return ur(Nvt(r));
}
function mGe(e) {
  let { name: n, marketplace: t } = lp(e);
  return tFn(t) || ne(n, t) ? ur(e) : w("third-party");
}
function ee(e) {
  return e === mo && S("tengu_wise_kite", !1);
}
function ne(e, n) {
  return ee(n) && N(e);
}
function i3l(e, n) {
  return e.length > 0 ? Ik(e.map((t) => (n(t) ? mGe(t) : w("third-party"))).sort()) : void 0;
}
function USt(e) {
  if (ee(e) && sjr()) return w(mo);
  return tFn(e) ? ur(e.toLowerCase()) : w("third-party");
}
function vaa(e) {
  let n = new Map();
  for (let { pluginId: t } of e) {
    if (!t) continue;
    let { name: r, marketplace: s } = lp(t),
      a = ZM(r, s);
    n.set(a, (n.get(a) ?? 0) + 1);
  }
  return n.size > 0 ? kBt(n) : void 0;
}
function wbe(e, n, t) {
  if (n === Zr) return "default-bundle";
  if (of(n)) return "official";
  if (n !== void 0 && HNn.has(n.toLowerCase())) return "community";
  if (t?.has(e)) return "org";
  return "user-local";
}
function Drt(e) {
  return e === "official" || e === "default-bundle";
}
function ge(e) {
  return Drt(e) || e === "community";
}
function ljr(e) {
  return Drt(e) || Vg();
}
function FJn(e, n, t, r) {
  let s = n?.type === "prompt" ? n.source : void 0,
    a = n?.type === "prompt" ? n.pluginInfo : void 0,
    u = a ? lp(a.repository).marketplace : void 0,
    g = s === "builtin" || s === "bundled" || (s === "plugin" && of(u)) || Vg();
  Gd(
    "skill_activated",
    {
      "skill.name": g ? e : "custom_skill",
      invocation_trigger: t,
      ...(s && { "skill.source": s }),
      ...(n?.kind && { "skill.kind": n.kind }),
      ...(g && a && { "plugin.name": a.pluginManifest.name }),
      ...(g && u && { "marketplace.name": u }),
    },
    r,
  );
}
function Q3e(e, n, t, r) {
  return {
    ...(e && { skill_source: p(e) }),
    ...(n && { skill_loaded_from: p(n) }),
    ...(t && { skill_kind: p(t) }),
    ...(r && { skill_created_by: p(r) }),
  };
}
function Eaa(e) {
  return { skill_name_hash: ur(Nvt(e)) };
}
function Taa(e, n) {
  if (!e) return {};
  return { parent_skill_name_hash: ur(Nvt(e)), parent_command_name: Aaa(e, n) };
}
function Aaa(e, n) {
  return ur(n ? e : "custom");
}
function bbe({
  rawName: e,
  canonicalName: n,
  isMcp: t,
  isBuiltIn: r,
  isBundled: s,
  isOfficial: a,
}) {
  let u = t ? "mcp" : r || s || a ? e : "custom";
  return { sanitizedName: ur(u), skillNameHash: u === "custom" ? Eaa(n) : {} };
}
function oxe(e) {
  if (e.source !== "plugin" || !e.pluginInfo?.repository) return !1;
  return of(lp(e.pluginInfo.repository).marketplace);
}
function _1o(e) {
  let n = e.pluginInfo;
  if (!n || !oxe(e)) return { plugin_name: w(ZI), plugin_repository: w(ZI) };
  return { plugin_name: ur(n.pluginManifest.name), plugin_repository: ur(n.repository) };
}
function Caa(e, n, t) {
  if (e.isBuiltin) return "default-enable";
  if (n?.has(e.name)) return "org-policy";
  if (e.installationPreference === "required" || e.installationPreference === "auto_install")
    return "admin-install";
  if (t.some((r) => e.path.startsWith(r.endsWith(Q) ? r : r + Q))) return "seed-mount";
  return "user-install";
}
function WTn(e, n, t = null) {
  let r = wbe(e, n, t),
    s = ge(r) || Win(e, n) || ne(e, n),
    a = n === Zr ? rRd(e) : void 0;
  return {
    plugin_id_hash: ZM(e, n),
    plugin_scope: rjr(n) ? p("directory") : p(r),
    plugin_name_redacted: s ? ur(e) : w(ZI),
    marketplace_name_redacted: s && n ? ur(n) : w(ZI),
    is_official_plugin: Drt(r),
    ...(a !== void 0 && { plugin_name_previous: ur(a), plugin_id_hash_previous: ZM(a, n) }),
  };
}
function Ihe(e, n, t = null) {
  let r = P(e, n) ?? n;
  return { _PROTO_plugin_name: e, ...(r && { _PROTO_marketplace_name: r }), ...WTn(e, n, t) };
}
function y(e) {
  if (e === void 0 || !Fge(e)) return;
  return ur(e);
}
function ce(e) {
  if (e === void 0 || !Vaa(e)) return;
  return ur(e);
}
var pe = /^[0-9a-f]{40}$/;
function fe(e, n) {
  if (e === void 0 || !tFn(n)) return;
  let t = e.toLowerCase();
  return pe.test(t) ? ur(t) : void 0;
}
function $Jn(e, n) {
  let t = fe(n, lp(e).marketplace);
  return t !== void 0 ? { plugin_version_sha: t } : {};
}
function GTn(e) {
  return e.pluginSource !== void 0 ? cK(e.pluginSource, Ry()) : {};
}
function P2s(e, n, t) {
  l("tengu_plugin_folder_shadowed", { component: p(t), ...Ihe(e, n) });
}
function O2s(e, n, t) {
  l("tengu_plugin_renamed", {
    outcome: p(t.kind),
    chain_depth: t.kind === "unresolved" ? void 0 : t.chainDepth,
    reason: t.kind === "unresolved" ? p(t.reason) : void 0,
    ...Ihe(e, n),
  });
}
function zTn(e, n, t) {
  let r = new Map();
  for (let { name: s, source: a } of n) {
    let u = r.get(s);
    if (u === void 0) r.set(s, [a]);
    else u.push(a);
  }
  for (let [s, a] of r) {
    let u = C(a);
    if (u.length < 2) continue;
    l("tengu_plugin_name_collision", {
      item_type: p(e),
      _PROTO_skill_name: s,
      item_name_hash: ZM(s),
      source_count: u.length,
      sources: Gl(u),
      ...(t.resolves && { winner_source: me(a.at(-1)) }),
    });
  }
}
function cK(e, n = null, t) {
  let { name: r, marketplace: s } = lp(e),
    a = y(t);
  return { ...Ihe(r, s, n), ...(a !== void 0 && { server_plugin_id: a }) };
}
function ye(e, n = Ry()) {
  let { marketplace: t } = lp(e.repository),
    r = y(e.serverPluginId);
  return { ...Ihe(e.pluginManifest.name, t, n), ...(r !== void 0 && { server_plugin_id: r }) };
}
function Z3e(e, n) {
  let t = ce(e.serverAttribution?.skillId),
    r = y(e.serverAttribution?.pluginId);
  return {
    ...(e.pluginInfo && ye(e.pluginInfo, n)),
    ...(t !== void 0 && { skill_id: t }),
    ...(r !== void 0 && { server_plugin_id: r }),
  };
}
function a3l(e, n) {
  for (let t of e)
    try {
      let { marketplace: r } = lp(t.repository);
      if (Drt(wbe(t.name, r, n))) gyd(t.name, r);
    } catch (r) {
      i(r);
    }
}
function te(e) {
  let n = Rr(e);
  return n === void 0 || ey(n);
}
function he(e) {
  return e.isBuiltin === !0 || te(e.repository);
}
function Raa(e) {
  return (
    e.type === "prompt" &&
    e.loadedFrom === "plugin" &&
    e.pluginInfo !== void 0 &&
    !te(e.pluginInfo.repository)
  );
}
function l3l(e) {
  let n = new Map();
  for (let t of e) {
    if (!Raa(t)) continue;
    let r = n.get(t.pluginInfo.repository);
    if (r) r.push(t.name);
    else n.set(t.pluginInfo.repository, [t.name]);
  }
  return n;
}
function Se(e, n) {
  if (e === null) return {};
  let t = e.get(n) ?? [];
  return {
    skill_name_hash_count: t.length,
    ...(t.length > 0 && {
      skill_name_hashes: ur(
        t
          .map((r) => Nvt(r))
          .sort()
          .join(","),
      ),
    }),
  };
}
function Pe(e) {
  let n = wbe(e.name, e.marketplace, e.managedNames),
    t = ljr(n);
  Gd("plugin_loaded", {
    ...x2s(e.name, e.marketplace, t),
    ...(t && e.version && { "plugin.version": e.version }),
    "plugin.scope": n,
    enabled_via: e.enabledVia,
    plugin_id_hash: ZM(e.name, e.marketplace),
    has_hooks: e.hasHooks,
    has_mcp: e.hasMcp,
    host_owned_mcp: e.hostOwnedMcp,
    skill_path_count: e.skillPathCount,
    command_path_count: e.commandPathCount,
    agent_path_count: e.agentPathCount,
    safe_mode: String(Ds()),
  });
}
function d3l(e, n, t, r, s) {
  let a = _e().numStartups,
    u = Date.now(),
    d = [],
    g = e
      .filter((o) => o.lspServers && Object.keys(o.lspServers).length > 0)
      .map((o) => o.repository);
  if (g.length > 0) Z(g, s);
  for (let o of e) {
    if (o.repository === Uze || (o.repository === d7 && gro.get() === "by-mark")) continue;
    let { marketplace: b } = lp(o.repository),
      h = ijr(o.repository);
    if (!h) d.push(o.repository);
    let { sessionsSinceLastUse: ie, daysSinceLastUse: re } = h
        ? ajr(h, a, u)
        : { sessionsSinceLastUse: 0, daysSinceLastUse: 0 },
      U = Caa(o, n, t),
      x = (o.skillsPath ? 1 : 0) + (o.skillsPaths?.length ?? 0),
      I = (o.commandsPath ? 1 : 0) + (o.commandsPaths?.length ?? 0),
      A = (o.agentsPath ? 1 : 0) + (o.agentsPaths?.length ?? 0),
      v = y(o.serverPluginId),
      T = o.hooksConfig !== void 0 || o.modulePath !== void 0;
    Pe({
      name: o.name,
      marketplace: b,
      version: o.manifest.version,
      managedNames: n,
      enabledVia: U,
      hasHooks: T,
      hasMcp: !o.skipMcpDiscovery && o.mcpServers !== void 0,
      hostOwnedMcp: o.skipMcpDiscovery === !0,
      skillPathCount: x,
      commandPathCount: I,
      agentPathCount: A,
    }),
      l("tengu_plugin_enabled_for_session", {
        ...Ihe(o.name, b, n),
        ...(v !== void 0 && { server_plugin_id: v }),
        enabled_via: p(U),
        ...(o.installationPreference !== void 0 && {
          installation_preference: p(o.installationPreference),
        }),
        skill_path_count: x,
        command_path_count: I,
        agent_path_count: A,
        ...Se(he(o) ? null : r, o.repository),
        has_mcp: !o.skipMcpDiscovery && o.mcpServers !== void 0,
        host_owned_mcp: o.skipMcpDiscovery === !0,
        has_lsp: o.lspServers !== void 0,
        has_hooks: T,
        has_settings: o.settings !== void 0,
        sessions_since_last_use: ie,
        days_since_last_use: re,
        safe_mode: Ds(),
        ...(o.settings && { settings_keys: Gl(Object.keys(o.settings).filter(Ucd)) }),
        ...(o.manifest.version && { version: Qd(o.manifest.version) }),
        ...$Jn(o.repository, o.gitCommitSha),
      });
  }
  if (d.length > 0) R2s(d, s);
}
var ke = ["network", "not-found", "permission", "policy", "validation", "in-use", "unknown"],
  Ee = new Set(ke);
function be(e) {
  return typeof e === "string" && Ee.has(e);
}
function kbe(e) {
  if (
    typeof e === "object" &&
    e !== null &&
    "pluginCommandErrorCategory" in e &&
    be(e.pluginCommandErrorCategory)
  )
    return e.pluginCommandErrorCategory;
  let n = String(it(e, "message") ?? e),
    t = Zz(e);
  if (typeof t === "string" && (R.has(t) || t.startsWith(y1o))) return "policy";
  if (
    /ENOTFOUND|ECONNREFUSED|EAI_AGAIN|ETIMEDOUT|ECONNRESET|network|Could not resolve|Connection refused|timed out/i.test(
      n,
    )
  )
    return "network";
  if (/\b404\b|not found|does not exist|no such plugin/i.test(n)) return "not-found";
  if (/\b40[13]\b|EACCES|EPERM|permission denied|unauthorized/i.test(n)) return "permission";
  if (/blocked by your organization'?s policy|required by your organization/i.test(n))
    return "policy";
  if (
    /(?:the command|it|nothing) was not run|nothing was run|command that installs it was not run|is ignored inside a Claude Code session|Command-sourced plugins are disabled|not supported on Windows yet/i.test(
      n,
    )
  )
    return "policy";
  if (/invalid|malformed|schema|validation|parse error/i.test(n)) return "validation";
  return "unknown";
}
function xaa(e) {
  let n = e.toLowerCase();
  return FY.has(n) ? ur(n) : w(ZI);
}
function c3l(e, n, t) {
  for (let r of e) {
    let { name: s, marketplace: a } = lp(r.source),
      u = "plugin" in r && r.plugin ? r.plugin : s;
    l("tengu_plugin_load_failed", {
      error_category: p(r.type),
      cache_only: t?.cacheOnly ?? !1,
      ...("component" in r && { component: p(r.component) }),
      ...("errno" in r && { errno: i_(r.errno) }),
      ...{
        is_directory: rjr(a),
        removed_from_directory: "removedFromDirectory" in r && r.removedFromDirectory === !0,
      },
      ...Ihe(u, a, n),
      ...(r.type === "marketplace-load-failed" &&
        r.untrustedReservedName === !0 && {
          plugin_name_redacted: w(ZI),
          marketplace_name_redacted: xaa(r.marketplace),
          plugin_scope: p("user-local"),
          is_official_plugin: !1,
        }),
    });
  }
}
export {
  y1o,
  kx,
  Z5l,
  rjr,
  sjr,
  G7t,
  e3l,
  t3l,
  n3l,
  o3l,
  dK,
  kaa,
  r3l,
  R2s,
  jTn,
  ijr,
  s3l,
  ajr,
  x2s,
  ZM,
  mGe,
  i3l,
  USt,
  vaa,
  wbe,
  Drt,
  ljr,
  FJn,
  Q3e,
  Eaa,
  Taa,
  Aaa,
  bbe,
  oxe,
  _1o,
  Caa,
  WTn,
  Ihe,
  $Jn,
  GTn,
  P2s,
  O2s,
  zTn,
  cK,
  Z3e,
  a3l,
  Raa,
  l3l,
  d3l,
  kbe,
  xaa,
  c3l,
};
