// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ze, H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S, ri, ED, FL } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Ly } from "/$bunfs/root/chunk-43b9tehq.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Es, Yt, Uu, kf } from "/$bunfs/root/chunk-0pz3wppe.js";
import { cr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { mo, KIe, qIe, gO, Rs, Vn, C_, tx, FD, Kd, Up, li } from "/$bunfs/root/chunk-km97xqf9.js";
import { ge, ojt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Zve } from "/$bunfs/root/chunk-zym88kdd.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { cie } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { pD } from "/$bunfs/root/chunk-h0xwr7tc.js";
import { Og } from "/$bunfs/root/chunk-88t0xg7c.js";
import { pqs, np, Gbe, vXl } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { uE, Th, L4o, Ah } from "/$bunfs/root/chunk-gtkb116k.js";
import { ML, $en, kkt, Qdd, jze, m9e, Wze, Gze, jEa } from "/$bunfs/root/chunk-nctk1ycw.js";
import {
  YDo,
  fIr,
  BLl,
  V6i,
  H0s,
  snt,
  a3n,
  f5e,
  YS,
  hc,
  OA,
  x3i,
  PDt,
  xNs,
  oYn,
  oi,
  JU,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { e3l } from "/$bunfs/root/chunk-xwmvshwe.js";
import { oO } from "/$bunfs/root/chunk-gw64qn0z.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
var te = {
    turned_off: "turned off in a settings file",
    declined: "uninstalled or turned off earlier, install it by name to get it back",
    not_enabled: "installed but not enabled, enable it by name",
    policy_blocked: "blocked by your organization's policy",
    cross_marketplace:
      "from a marketplace that this plugin's marketplace does not allow, install it by name",
    not_found: "not found in your marketplaces",
    other_copy_installed: "already installed from another marketplace",
    needs_review: "needs your review, install it by name",
    other_publisher: "may be from another publisher, check before you install it",
    requirement_unavailable: "which is off, blocked, or not available",
    version_conflict: "no version matches the required range",
    engine_range: "does not support this Claude Code version",
    install_failed: "could not be installed, install it by name to see why",
  },
  ie = {
    policy_unknown: "your organization's settings are not available",
    server_settings_missing:
      "your organization's settings have not loaded, so check `claude doctor`, restart and try again, or install each one by name",
    gateway_key:
      "organization settings cannot be loaded with a gateway's API key, so install each one by name",
    settings_unreadable:
      "a user, project, local, or added directory settings file could not be read",
    records_unreadable: "the list of installed plugins could not be read",
    declined_unreadable:
      "the global config (.claude.json) could not be read, or its declinedPlugins is not a list of names",
    local_settings_shared:
      "this project's .claude/settings.local.json is tracked by git or could not be checked, so install them by name",
    folder_not_trusted:
      "this folder is not trusted yet, so start an interactive session here, trust it if asked and run /reload-plugins, or install them by name",
    essential_traffic_only: "non-essential network traffic is turned off, so install them by name",
    threw: "an unexpected error stopped the check, see the debug log",
  },
  T = 5;
function tLi({ id: e, isOffByDefault: n }) {
  return `${m9e(Vn(e).name)}${n ? " (off by default)" : ""}`;
}
function nLi({ installed: e, requirements: n }) {
  if (e.length === 0) return "";
  let o = e.slice(0, T).map(tLi),
    s = e.length > T ? ", \u2026" : "",
    f =
      n.length === 0
        ? ""
        : `, plus ${n.length} ${P(n.length, "plugin")} ${e.length === 1 ? "it needs" : "they need"}`;
  return ` (+ ${e.length} optional ${P(e.length, "dependency", "dependencies")}: ${o.join(", ")}${s}${f})`;
}
function oLi({ leftOut: e, notChecked: n }) {
  let o = e
      .slice(0, T)
      .map(
        ({ id: f, reason: g, needs: b }) =>
          `${Wze(f)} (${b === void 0 ? "" : `needs ${Wze(b)}, `}${te[g]})`,
      ),
    s = e.length > T ? `, and ${e.length - T} more (listed in the debug log)` : "";
  return [
    e.length === 0
      ? ""
      : ` \u2014 optional ${P(e.length, "dependency", "dependencies")} left out: ${o.join(", ")}${s}`,
    n === void 0 ? "" : ` \u2014 optional dependencies were not checked: ${ie[n]}`,
  ].join("");
}
function _qt(e) {
  return `${nLi(e)}${oLi(e)}`;
}
async function rLi(e, n) {
  return e.some((o) => o.endsWith(`@${mo}`)) ? x3i(n) : "not_needed";
}
var oe = ["user", "project", "local"];
async function ODe(e, n, o, s) {
  let f = new Map();
  for (let r of e) {
    if (r.type !== "dependency-unsatisfied" || r.reason !== "not-found") continue;
    let y = f.get(r.dependency);
    if (!y) (y = new Set()), f.set(r.dependency, y);
    y.add(r.source);
  }
  if (f.size === 0) return { installed: [], stillUnresolved: [], marketplaceMissing: [] };
  let g = await hc(n),
    b = oe.filter((r) => !s || Yt(FD(r))).map((r) => [r, jze(FD(r))]),
    l = [],
    u = [],
    k = [],
    E = [],
    D = new Map();
  for (let [r, y] of f) {
    let _ = K(y, b),
      R = s ? K(new Set([r]), b) : void 0,
      p = _ ?? R ?? "user";
    if (s && (pD(r) !== void 0 || (R === void 0 && oYn(r)))) {
      u.push(r);
      continue;
    }
    if (s && !Yt(FD(p))) {
      if ((u.push(r), !xNs(r))) E.push(r);
      continue;
    }
    let h = Vn(r).marketplace,
      v = h ? YS(g, h) : void 0;
    if (!h || !v) {
      u.push(r), k.push(r);
      continue;
    }
    if (!Ah(v.source)) {
      t(
        `resolveMissingDependencies: skipping "${r}" \u2014 marketplace "${h}" is blocked by enterprise policy`,
      ),
        u.push(r);
      continue;
    }
    let O = !1;
    for (let L of y) {
      let M = Vn(L).marketplace;
      if (M === h) {
        O = !0;
        break;
      }
      if (!M) continue;
      if ((await OA(M, n))?.allowCrossMarketplaceDependenciesOn?.includes(h)) {
        O = !0;
        break;
      }
    }
    if (!O) {
      t(
        `resolveMissingDependencies: skipping "${r}" \u2014 cross-marketplace dependency not in any declaring marketplace's allowlist`,
      ),
        u.push(r);
      continue;
    }
    try {
      let L = await PDt(r, n, "install");
      if (!L) {
        u.push(r);
        continue;
      }
      if (V6i(r, L.entry, g)) {
        t(
          `resolveMissingDependencies: skipping "${r}" \u2014 it fetches its archive through an entry headersHelper, which only an explicit install from /plugin may run`,
        ),
          u.push(r);
        continue;
      }
      let M = await a3n({
        pluginId: r,
        entry: L.entry,
        scope: p,
        marketplaceInstallLocation: L.marketplaceInstallLocation,
        trigger: "dependency-resolution",
        explicit: !1,
        auto: _ !== void 0,
        requiredByEnabledDependent: !0,
        storageV5: n,
        installedOnDisk: o,
      });
      if (M.ok) {
        for (let w of M.closure) if (!l.includes(w)) l.push(w);
      } else if (
        (t(`resolveMissingDependencies: install of "${r}" did not complete (${M.reason})`, {
          level: "warn",
        }),
        u.push(r),
        M.reason === "engine-range")
      )
        D.set(r, M.refusal);
    } catch (L) {
      t(`resolveMissingDependencies: install of "${r}" threw: ${Ly(d(L))}`, { level: "warn" }),
        u.push(r);
    }
  }
  return {
    installed: l,
    stillUnresolved: u,
    marketplaceMissing: k,
    ...(E.length > 0 && { settingsUnread: E }),
    ...(D.size > 0 && { outsideRange: D }),
  };
}
async function P_r(e, n, o) {
  let { errors: s } = o ?? (await oi(n));
  return s.filter(cie).filter((f) => f.source === e);
}
async function Sqt(e, n, o) {
  let s = new Set(),
    f = new Set(),
    g = new Set(),
    b = [],
    l = [],
    u = new Map(),
    k;
  for (;;) {
    k = o?.fromDisk ? await JU(n) : void 0;
    let _ = await P_r(e, n, k);
    g = new Set(_.map((h) => h.dependency).filter((h) => f.has(h)));
    let R = _.filter((h) => !s.has(h.dependency));
    if (R.length === 0) break;
    for (let h of R) s.add(h.dependency);
    let p = await ODe(R, n, k, o?.forListedMods);
    for (let h of p.installed) f.add(h);
    b.push(...p.marketplaceMissing), l.push(...(p.settingsUnread ?? []));
    for (let [h, v] of p.outsideRange ?? []) u.set(h, v);
    if (k === void 0 || p.installed.length === 0) break;
  }
  let E = o?.forListedMods
      ? { installed: [], requirements: [], leftOut: [] }
      : await IDe({
          named: { pluginId: e, scope: o?.scope },
          isNonEssentialTraffic: !o?.isInstallByName,
          installedOnDisk: k,
          storageV5: n,
        }),
    D = _qt(E);
  if (s.size === 0 && D === "") return null;
  let r = [...s].filter((_) => !f.has(_) || g.has(_)),
    y = [...f].filter((_) => !g.has(_));
  return {
    suffix: `${Gze(y)}${D}${jEa(r, b)}`,
    changed: f.size > 0 || E.installed.length > 0,
    unresolved: r.length > 0,
    ...(l.length > 0 && { settingsUnread: l }),
    ...(u.size > 0 && { outsideRange: u }),
  };
}
async function sLi(e, n) {
  let o = await JU(n, { leavesOutPluginUrls: !0 }),
    s = await P_r(e, n, o);
  if (s.length === 0) return null;
  let g = (o.disabled.find((u) => u.source === e)?.manifest.dependencies ?? [])
      .map((u) => ML(u, e))
      .filter((u) => !o.enabled.some((k) => kkt(u, k.source, e))),
    b = C([...s.map((u) => u.dependency), ...g]),
    l = s.some((u) => u.type === "dependency-unsatisfied" && u.reason === "not-found");
  return {
    suffix: `${jEa(b, [])}${l ? " Dependencies are not installed while non-essential traffic is turned off." : ""}`,
    changed: !1,
    unresolved: !0,
  };
}
function K(e, n) {
  for (let [o, s] of n) for (let f of e) if (s.has(f)) return o;
  return;
}
var se = new Set(["turned_off", "declined", "not_enabled"]),
  G = new Set(["requirement_unavailable", "install_failed"]),
  re = new Set(["version_conflict", "engine_range"]);
async function IDe({
  named: e,
  inBackgroundFor: n,
  isNonEssentialTraffic: o = e === void 0,
  installedOnDisk: s,
  earlierLoad: f,
  storageV5: g,
  gitHubHttpsFallback: b,
}) {
  let l = { installed: [], requirements: [], leftOut: [] };
  if (S("tengu_melodic_honey", !0) === !1) return l;
  let u = Z().optionalDependenciesLeftOut,
    k = new Map(),
    E = new Set(),
    D = !1;
  try {
    for (;;) {
      if (s !== void 0 && D) (s = await JU(g)), (D = !1);
      let y = s ?? (await oi(g));
      f ??= y;
      let _ = Qdd(
          y,
          f,
          (w) =>
            xNs(w) &&
            Uu.every((F) => {
              let I = ojt(F);
              if (I.kind !== "in_effect") return !0;
              let z = ge(F)?.enabledPlugins?.[w],
                A = I.settings?.enabledPlugins?.[w];
              return A === !0 || (A === void 0 && z !== !0) || (A === !1 && z === !1);
            }),
        ),
        { enabled: R } = _,
        p = R.filter((w) => e === void 0 || w.source === e.pluginId);
      if (!p.some((w) => X(w, R))) break;
      if (!gt()) await oO.wait?.();
      let h = o && gt() ? "essential_traffic_only" : await Y(R, g);
      if (typeof h === "string") {
        l.notChecked = h;
        break;
      }
      let v = await le(p, e, n, h, k);
      if (((l.notChecked = v.notChecked), v.missing.length > 0 && W())) {
        let w = Up();
        l.notChecked =
          w?.state === "failed" && w.failure.errorKind === "api_key_not_sent"
            ? "gateway_key"
            : "server_settings_missing";
        break;
      }
      let O = v.missing.find(({ id: w }) => !E.has(w));
      if (O === void 0) break;
      E.add(O.id);
      let L = u.get(O.id)?.leftOut,
        M =
          e === void 0 && L !== void 0 && (re.has(L.reason) || (n !== void 0 && G.has(L.reason)))
            ? L
            : await fe(O, h, s, _, b);
      if ("reason" in M) {
        k.set(O.id, M);
        continue;
      }
      l.installed.push({ id: O.id, isOffByDefault: M.installedDisabledByDefault.includes(O.id) }),
        l.requirements.push(
          ...M.closure
            .filter((w) => w !== O.id)
            .map((w) => ({ id: w, isOffByDefault: M.installedDisabledByDefault.includes(w) })),
        ),
        (D = !0);
    }
  } catch (y) {
    i(Ze(H(y), "installing optional plugin dependencies threw")), (l.notChecked = "threw");
  }
  for (let { id: y } of [...l.installed, ...l.requirements]) k.delete(y), u.delete(y);
  let r = [];
  for (let y of k.values()) {
    t(`Optional dependency ${y.id} was left out: ${y.reason}`);
    let _ = se.has(y.reason),
      R = u.get(y.id),
      p = R?.leftOut.reason === y.reason,
      h = p && R.isReported && !G.has(y.reason);
    if (!p && !_) r.push(y);
    if (e !== void 0 || !(_ || h)) l.leftOut.push(y);
    u.set(y.id, { leftOut: y, isReported: h || n === void 0 });
  }
  if (l.notChecked !== void 0) t(`Optional dependencies were not checked: ${l.notChecked}`);
  if (l.notChecked === "threw") m("plugin_optional_dependencies", "threw");
  else if (r[0] !== void 0) a("plugin_optional_dependencies", r[0].reason, { count: r.length });
  else if (l.installed.length > 0) c("plugin_optional_dependencies", { count: l.installed.length });
  else if (l.notChecked !== void 0) a("plugin_optional_dependencies", l.notChecked);
  return l;
}
function W() {
  return Zve() || (li() !== null && !Kd());
}
async function Y(e, n) {
  if ((await oO.wait?.(), uE() === "unanswered" || Og())) return "policy_unknown";
  let o = await BLl(n);
  if (o === void 0) return "records_unreadable";
  let s = new Map();
  for (let l of Uu) {
    let u = ojt(l);
    if (u.kind !== "in_effect") return "settings_unreadable";
    s.set(l, u.settings?.enabledPlugins ?? {});
  }
  let f = vXl();
  if (f === void 0) return "settings_unreadable";
  let g = await YDo(n);
  if (g === void 0) return "declined_unreadable";
  let b = [...s.values(), ...Es.map((l) => ge(l)?.enabledPlugins ?? {})].flatMap((l) =>
    Object.keys(l).filter((u) => l[u] === !1),
  );
  return {
    enabled: e,
    recordsHere: o,
    known: await hc(n),
    files: s,
    offIds: [...b, ...f],
    declinedIds: g,
    catalogOf: Io((l) => OA(l, n)),
    storageV5: n,
  };
}
async function j(e, n, o) {
  let { name: s, marketplace: f = "" } = Vn(n),
    g = e.some((l) => B(l, f)) ? await o(f) : null,
    b = new Set(g?.plugins.map((l) => l.name));
  return e.filter((l) => {
    let u = Vn(l);
    if (C_(u.name, s)) return B(l, f) || B(l, Rs) || H0s(u.marketplace, f);
    let k = B(l, f) && !b.has(u.name) ? f5e(u.name, g?.renames ?? {}, b) : null;
    return k?.kind === "renamed" && k.to === s;
  });
}
function B(e, n) {
  return C_(Vn(e).marketplace ?? "", n);
}
async function O_r(e, n, o) {
  if (n === "user") await fIr(await j((await YDo(o)) ?? [], e, (s) => OA(s, o)), o);
}
async function ymt(e, n, o, s) {
  return (
    await O_r(e, n, o),
    _qt(await IDe({ named: { pluginId: e, scope: n }, storageV5: o, gitHubHttpsFallback: s }))
  );
}
async function x(e, { offIds: n, declinedIds: o, catalogOf: s }) {
  if ((await j(n, e, s)).length > 0) return "turned_off";
  return (await j(o, e, s)).length > 0 ? "declined" : void 0;
}
function J(e) {
  return [...(e.manifest.dependencies ?? []).map((n) => ML(n, e.source)), ...$en(e)];
}
function Q(e, n) {
  let o = new Set([e]);
  for (let s of o) {
    let f = J(s);
    for (let g of n.filter(({ source: b }) => f.includes(b))) o.add(g);
  }
  return o;
}
function X(e, n) {
  return [...Q(e, n)].some((o) => $en(o).length > 0);
}
function N(e, n) {
  return ge(e)?.enabledPlugins?.[n] === !0;
}
async function ae({ source: e }, n, o) {
  let { marketplace: s = "" } = Vn(e);
  if (YS(o.known, s) === void 0) return;
  if (N("policySettings", e)) return n !== void 0 || L4o(e) ? "user" : void 0;
  let f = o.recordsHere(e),
    g = U(f, (k) => k.auto === !0);
  if (g > 0 && (n === void 0 || g === f.length)) return;
  let b = await x(e, o);
  if (
    n === void 0 &&
    (((f.length === 0 || b === "declined") && !oYn(e)) ||
      o.enabled.some((k) => !B(k.source, s) && [...Q(k, o.enabled)].some((E) => E.source === e)) ||
      b === "turned_off")
  )
    return;
  let l = N("projectSettings", e) || N("localSettings", e),
    u = n?.scope === "project" || n?.scope === "local";
  if (N("userSettings", e) && !(u && l)) return "user";
  return l ? "local" : void 0;
}
async function le(e, n, o, s, f) {
  let { enabled: g } = s,
    b = [],
    l;
  for (let u of e) {
    let k = await ae(u, n, s);
    if (k === void 0 || !Yt(FD(k))) {
      t(`${u.source} does not start a pass over optional dependencies here`);
      continue;
    }
    if (k === "local" && (pqs() || FL({ onIndeterminate: "untracked" }))) {
      if (X(u, g)) l = (ri() && !pqs()) || ED() ? "local_settings_shared" : "folder_not_trusted";
      continue;
    }
    let { marketplace: E = "" } = Vn(u.source),
      D = new Set([E, ...((await s.catalogOf(E))?.allowCrossMarketplaceDependenciesOn ?? [])]),
      r = new Set([u]);
    for (let y of r) {
      let R = (o?.has(Vn(y.source).marketplace?.toLowerCase() ?? "") ?? !0) ? $en(y) : [];
      for (let p of J(y)) {
        let h = await de(p, D, s),
          v = g.find(({ source: I }) => I === p),
          O = s.recordsHere(p).some((I) => k === "local" || I.projectPath === void 0),
          L = D.has(Vn(p).marketplace ?? ""),
          M = h === "declined" && O && L,
          w = pqs() && !Es.some((I) => !kf.has(I) && N(I, p));
        if ((h === void 0 || M) && v !== void 0 && !w) r.add(v);
        if (!R.includes(p)) continue;
        if (
          g.find(
            ({ source: I }) => I !== p && (kkt(p, I, y.source) || I === `${Vn(p).name}@${Rs}`),
          ) !== void 0 ||
          V(p, k, s)
        ) {
          if (h === "policy_blocked") f.set(p, { id: p, reason: h });
        } else if (O) {
          if (h === void 0 && ![...s.files.values()].some((I) => I[p] !== void 0))
            f.set(p, { id: p, reason: "not_enabled" });
        } else if (h !== void 0) {
          if (v === void 0) f.set(p, { id: p, reason: h });
        } else
          b.push({
            id: p,
            listerOwner: ce(s.recordsHere(y.source)),
            scope: k,
            trustedMarketplaces: D,
            versionRange: [...(y.optionalDepConstraints ?? [])].find(
              ([I]) => ML(I, y.source) === p,
            )?.[1].version,
          });
      }
    }
  }
  return { missing: b, notChecked: l };
}
async function de(e, n, o) {
  if (Th(e)) return "policy_blocked";
  return (await x(e, o)) ?? (n.has(Vn(e).marketplace ?? "") ? void 0 : "cross_marketplace");
}
function V(e, n, { files: o }) {
  let s = ge("policySettings")?.enabledPlugins ?? {};
  return (
    tx(Object.keys(s), e) !== void 0 ||
    [...o].some(([f, g]) => {
      let b = tx(Object.keys(g), e);
      return (n === "local" || f === "userSettings") && b !== void 0 && Array.isArray(g[b]);
    })
  );
}
function ee(e) {
  let [n, o, s] = e?.split("/") ?? [];
  return n === cr && s !== void 0 ? o : void 0;
}
function ne(e) {
  return ee(gO(e.source, void 0));
}
function ce(e) {
  let n = C(e.map(({ directoryRepositoryKey: o }) => ee(o && qIe(o))));
  return n.length === 1 ? n[0] : void 0;
}
function ue(e, n, o) {
  return KIe(e) && !e3l(n) && (o === void 0 || o !== ne(n));
}
async function q(e, n, o, { known: s, storageV5: f }) {
  if ((await snt(e, n, s, f)).length > 0) return "other_copy_installed";
  if (ue(e, n, o)) return "other_publisher";
  return Gbe(n.source) !== void 0 || V6i(e, n, s) ? "needs_review" : void 0;
}
async function fe(
  { id: e, listerOwner: n, scope: o, trustedMarketplaces: s, versionRange: f },
  g,
  b,
  l,
  u,
) {
  let { known: k, storageV5: E } = g,
    D = YS(k, Vn(e).marketplace ?? "");
  if (D !== void 0 && !Ah(D.source)) return { id: e, reason: "policy_blocked" };
  try {
    let r = D && (await PDt(e, E, "install"));
    if (!r) return { id: e, reason: "not_found" };
    let y = await q(e, r.entry, n, g);
    if (y !== void 0) return { id: e, reason: y };
    let _ = [],
      R = await a3n({
        pluginId: e,
        entry: r.entry,
        scope: o,
        marketplaceInstallLocation: r.marketplaceInstallLocation,
        trigger: "dependency-resolution",
        explicit: !1,
        auto: !0,
        optional: {
          trustedMarketplaces: s,
          versionRange: f,
          loaded: l,
          isRefusedNow: async (p) => {
            let h = await Y(g.enabled, E);
            if (typeof h === "string" || W()) return !0;
            return (await Promise.all(p.map((O) => x(O, h)))).some((O) => O !== void 0);
          },
          isOffLimits: async (p, h) =>
            V(p, o, g) || (await x(p, g)) !== void 0 || (await q(p, h, ne(r.entry), g)) !== void 0,
        },
        storageV5: E,
        installedOnDisk: b,
        gitHubHttpsFallback: u && { ...u, notify: (p) => _.push(p) },
      });
    if (!R.ok) return pe(e, R);
    for (let p of _) u?.notify(p);
    return R;
  } catch (r) {
    return (
      t(`Optional dependency ${e} failed to install: ${Ly(d(r))}`, { level: "warn" }),
      { id: e, reason: r instanceof np ? "needs_review" : "install_failed" }
    );
  }
}
function pe(e, n) {
  switch ((t(`Optional dependency ${e} was refused: ${n.reason}`), n.reason)) {
    case "blocked-by-policy":
    case "marketplace-blocked-by-policy":
      return { id: e, reason: "policy_blocked" };
    case "dependency-blocked-by-policy":
    case "dependency-marketplace-blocked-by-policy":
      return { id: e, reason: "requirement_unavailable", needs: n.blockedDependency };
    case "resolution-failed": {
      let { resolution: o } = n;
      return o.reason === "cycle"
        ? { id: e, reason: "install_failed" }
        : {
            id: e,
            reason: "requirement_unavailable",
            needs: o.reason === "not-found" ? o.missing : o.dependency,
          };
    }
    case "range-conflict":
    case "no-matching-tag":
    case "directory-pin-unsatisfied":
      return { id: e, reason: "version_conflict" };
    case "engine-range":
      return { id: e, reason: "engine_range" };
    default:
      return { id: e, reason: "install_failed" };
  }
}
export { tLi, nLi, oLi, _qt, rLi, ODe, P_r, Sqt, sLi, IDe, O_r, ymt };
