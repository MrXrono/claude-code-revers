// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { LNn, CVe, qf, mo, A_, Vn } from "/$bunfs/root/chunk-km97xqf9.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { nS, uC } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { Uie } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { KQn, YJ, np, QXt } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { uE, Th, PB, KOn, C$, Ah } from "/$bunfs/root/chunk-gtkb116k.js";
import { s$t } from "/$bunfs/root/chunk-5et7v8sa.js";
import { kbe } from "/$bunfs/root/chunk-xwmvshwe.js";
import {
  zee,
  $re,
  YF,
  N3t,
  Hwe,
  B8,
  tp,
  hc,
  Kwn,
  OA,
  j8,
  pv,
  hp,
  VCe,
  oi,
  JU,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { OFo, HWe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Jwe, b8t } from "/$bunfs/root/chunk-jss43h1e.js";
import { Zde } from "/$bunfs/root/chunk-ng8177a5.js";
import { bJn } from "/$bunfs/root/chunk-ny8905g4.js";
import { ODe, IDe } from "/$bunfs/root/chunk-kkpdf36t.js";
import { UAi } from "/$bunfs/root/chunk-tyma6npw.js";
import { wc } from "/$bunfs/root/chunk-txv8ydw0.js";
import { oO } from "/$bunfs/root/chunk-gw64qn0z.js";
import { U, C, rm } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { lstat as I } from "fs/promises";
import { join as x } from "path";
async function $Rt() {
  await Z().landing.land?.();
}
async function dar() {
  let e = await Promise.all(
    ["installed_plugins.json", "known_marketplaces.json"].map((s) =>
      I(x(wc(), s)).then(
        (g) => g.isSymbolicLink() || g.nlink > 1,
        (g) => !q(g),
      ),
    ),
  );
  return (Z().landing.sawLinkedRecords ||= e.includes(!0));
}
var z = 600000;
function jXa(e) {
  let s = Z();
  if (((s.autoUpdateListener = e), s.pendingAutoUpdateNotification !== null))
    e(
      s.pendingAutoUpdateNotification.updated,
      s.pendingAutoUpdateNotification.blocked,
      s.pendingAutoUpdateNotification.reresolved,
      s.pendingAutoUpdateNotification.announce,
      s.pendingAutoUpdateNotification.installed,
    ),
      (s.pendingAutoUpdateNotification = null);
  return () => {
    s.autoUpdateListener = null;
  };
}
async function Y(e) {
  let s = await tp(e),
    g = YF(),
    r = new Set();
  for (let [m, y] of Object.entries(s)) {
    if (!Ah(y.source)) continue;
    if (zee(y.source) && !bJn()) continue;
    if (CVe(m, y, Hwe(m, g))) r.add(m.toLowerCase());
    else if (B8(Zde(), m) !== void 0 && Kwn(m, y.source))
      t(
        `Plugin autoupdate: marketplace ${Xt(m, 200)}, which managed settings declare, has auto-update off, so this pass neither refreshes it nor updates its plugins`,
      );
  }
  if (
    (!N3t() || Hwe(mo, g)) &&
    !r.has(mo) &&
    !Object.hasOwn(s, mo) &&
    $re() &&
    Ah({ source: "pluginDirectory" })
  ) {
    if (
      Object.keys((ae() && e !== void 0 ? await hp(e) : pv()).plugins).some((y) =>
        y.endsWith(`@${mo}`),
      )
    )
      r.add(mo);
  }
  if (N3t())
    t(
      `Plugin autoupdate: the host limits updates to marketplaces that managed settings set to auto-update; this pass picked ${r.size}`,
    ),
      c("plugin_autoupdate_managed_only", { count: r.size });
  return r;
}
async function j(e, s, g, r, m) {
  let y = !1,
    k = !1,
    M = null,
    h = null,
    S = !1,
    b = !1,
    E = !1,
    P = !1;
  for (let f of C(s.map((u) => u.scope)))
    try {
      let { updatePluginOp: u } = import.meta.require("/$bunfs/root/chunk-hgxyeeq9.js"),
        n = await u(e, f, r ?? {}, m);
      switch (n.outcome) {
        case "updated":
          if (
            ((y = !0),
            t(`Plugin autoupdate: updated ${e} from ${n.oldVersion} to ${n.newVersion}`),
            n.claudeCodeRangeMiss !== void 0)
          )
            h = {
              type: "autoupdate-blocked-by-engine-range",
              source: e,
              plugin: Vn(e).name,
              heldAt: n.newVersion,
              newVersion: n.versionOutOfRange,
              miss: n.claudeCodeRangeMiss,
            };
          break;
        case "skipped": {
          if ((t(`Plugin autoupdate: ${e} ${n.message}`), n.skipReason === "entry_helper_deferred"))
            h = {
              type: "autoupdate-deferred-entry-helper",
              source: e,
              plugin: Vn(e).name,
              message: n.message,
            };
          else if (n.claudeCodeRangeMiss !== void 0)
            h = {
              type: "autoupdate-blocked-by-engine-range",
              source: e,
              plugin: Vn(e).name,
              heldAt: n.oldVersion,
              newVersion: n.newVersion,
              miss: n.claudeCodeRangeMiss,
            };
          else if (n.blockedBy && n.blockedBy.length > 0) {
            let R = n.blockedBy.map((A) => Vn(A).name),
              D = n.blockedBy.filter((A) => g.has(A)).map((A) => Vn(A).name);
            h = {
              type: "autoupdate-blocked-by-pinner",
              source: e,
              plugin: Vn(e).name,
              heldAt: n.oldVersion,
              blockedBy: R,
              disabledPinners: D,
            };
          }
          break;
        }
        case "failed":
          if (
            ((S = n.failureCode === "not_found" || n.failureCode === "not_cached"),
            (b ||= n.failureCode === "directory_identity_changed"),
            (E ||= n.failureCode === "directory_listing_not_installable"),
            (P ||=
              n.failureCode === "directory_unavailable" ||
              n.failureCode === "marketplace_policy_blocked" ||
              n.failureCode === "directory_binding_unreadable"),
            n.failureCode === "command_source_skipped")
          )
            M = e;
          else if (
            n.failureCode === "entry_helper_disabled_by_policy" ||
            n.failureCode === "entry_helper_remote_policy_unconsented" ||
            n.failureCode === "entry_helper_organization_unanswered" ||
            n.failureCode === "plugin_policy_blocked" ||
            (n.failureCode === "command_source_refused" && (PB() || !KOn()))
          )
            h = {
              type: "autoupdate-disabled-by-policy",
              source: e,
              plugin: Vn(e).name,
              message: n.message,
            };
          else if (n.failureCode === "entry_helper_not_inlined")
            (h = { type: "generic-error", source: e, plugin: Vn(e).name, error: n.message }),
              (k = !0);
          else if (n.failureCode !== "command_source_inactive") k = !0;
          t(`Plugin autoupdate: failed to update ${e}: ${n.message}`, { level: "warn" });
          break;
        case "up_to_date":
          break;
      }
    } catch (u) {
      (k = !0), t(`Plugin autoupdate: error updating ${e}: ${d(u)}`, { level: "warn" });
    }
  if (h?.type === "autoupdate-blocked-by-engine-range")
    a("plugin_engine_range", y ? "autoupdate_older_version" : "autoupdate_held");
  let _ = k && !S && !b && !E && !P && h === null && e.endsWith(`@${mo}`);
  if (_)
    h = {
      type: "generic-error",
      source: e,
      plugin: Vn(e).name,
      error:
        'The Anthropic Directory lists a different commit, but the background update failed, so this plugin is still on the old one. Choose "Update now" in /plugin \u2192 Installed to retry and see the error',
    };
  return {
    updated: y ? e : null,
    blocked: h,
    failed: k,
    directoryStuck: _,
    directoryIdentityChanged: b,
    commandSourceSkipped: M,
  };
}
async function eSi(e, s = new Set(), { skipCommandSources: g = !1 } = {}, r) {
  let m = ae() && r !== void 0 ? await hp(r) : pv(),
    y = Object.keys(m.plugins);
  if (y.length === 0)
    return {
      updated: [],
      blocked: [],
      updateFailedCount: 0,
      commandSourceSkipped: [],
      directory: { updated: 0, updateFailed: 0, stuck: 0, identityChanged: 0 },
    };
  let { disabled: k } = await oi(r),
    M = new Set(k.map((f) => f.source));
  if (e.has(mo)) await b8t(Object.entries(m.plugins));
  let h = await Promise.allSettled(
      y.map(async (f) => {
        let { marketplace: u } = Vn(f);
        if (!u || !e.has(u.toLowerCase())) return null;
        if (s.has(f)) return null;
        let n = m.plugins[f];
        if (!n || n.length === 0) return null;
        let R = VCe(n);
        if (R.length === 0) return null;
        return j(f, R, M, g ? { skipCommandSources: !0 } : void 0, r);
      }),
    ),
    S = [],
    b = [],
    E = [],
    P = 0,
    _ = { updated: 0, updateFailed: 0, stuck: 0, identityChanged: 0 };
  for (let [f, u] of h.entries()) {
    if (u.status !== "fulfilled" || u.value === null) continue;
    let n = Jwe(y[f] ?? "");
    if (u.value.updated !== null) {
      if ((S.push(u.value.updated), n)) _.updated++;
    }
    if (u.value.blocked !== null) b.push(u.value.blocked);
    if (u.value.failed) {
      if ((P++, n)) _.updateFailed++;
    }
    if (u.value.directoryStuck) _.stuck++;
    if (u.value.directoryIdentityChanged) _.identityChanged++;
    if (u.value.commandSourceSkipped !== null) E.push(u.value.commandSourceSkipped);
  }
  return { updated: S, blocked: b, updateFailedCount: P, commandSourceSkipped: E, directory: _ };
}
async function H(e, s) {
  let g = {
      attemptedCount: 0,
      commandSourced: new Set(),
      updated: [],
      blocked: [],
      failedCount: 0,
    },
    r = PB(),
    m = !KQn();
  if (r || m)
    t(
      r
        ? `Plugin autoupdate: command-source refresh ${uE() === "unanswered" ? "held for the organization's settings, not yet read" : "disabled by managed settings"} (still excluding command-sourced plugins from the regular pass)`
        : "Plugin autoupdate: command-source refresh disabled by tengu_plugin_command_source_refresh (still excluding command-sourced plugins from the regular pass)",
    );
  try {
    let y = ae() && e !== void 0 ? await hp(e) : pv(),
      k = new Map();
    for (let [b, E] of Object.entries(y.plugins)) {
      let P = VCe(E ?? []),
        { name: _, marketplace: f } = Vn(b);
      if (P.length === 0 || !_ || !f) continue;
      let u = k.get(f) ?? [];
      u.push({ pluginId: b, name: _, installations: P }), k.set(f, u);
    }
    let M,
      h = new Set(),
      S = k.size > 0 ? await hc(e) : {};
    for (let [b, E] of k) {
      let P = S[b];
      if (C$(P?.source)) {
        for (let { pluginId: f, installations: u } of E)
          if (u.some((n) => n.sourceCommand !== void 0)) g.commandSourced.add(f);
        continue;
      }
      if (A_(P?.source)) continue;
      let _ = await OA(b, e);
      if (!_) continue;
      for (let { pluginId: f, name: u, installations: n } of E) {
        let R = _.plugins.find((v) => v.name === u);
        if (!R || typeof R.source === "string" || R.source.source !== "command") continue;
        if ((g.commandSourced.add(f), r || m)) continue;
        if (!M)
          (M = new Set(await QXt())), (h = new Set((await oi(e)).disabled.map((v) => v.source)));
        if (!M.has(f) || Th(f)) {
          t(`Plugin autoupdate: not re-resolving ${f} (disabled or blocked by policy)`);
          continue;
        }
        if (
          (s.beganUnclaimed || uC()) &&
          (!s.beganParked || !nS() || n.some((v) => HWe(f, v.installPath)))
        ) {
          t(
            `Plugin autoupdate: not re-resolving ${f}: this pass began while this process was a pre-started spare with no session folder, and the plugin is the repository's (or a claim has begun since, so that can no longer be told)`,
          );
          continue;
        }
        let D = YJ(R.source),
          A = n.filter((v) => v.sourceCommand !== D);
        if (A.length > 0) {
          let v = A.every((o) => o.sourceCommand === void 0),
            F = C(A.map((o) => o.scope))
              .map((o) => qf("plugin update", f, `--scope ${o}`))
              .filter((o) => o !== null)
              .map((o) => `\`${o}\``);
          t(
            `Plugin autoupdate: not re-resolving ${f}: marketplace command differs from the accepted one`,
            { level: "warn" },
          ),
            g.blocked.push({
              type: "generic-error",
              source: f,
              plugin: u,
              error:
                (v
                  ? `${Xt(u, 200)}'s marketplace entry now installs it by running a command`
                  : `${Xt(u, 200)}'s marketplace entry changed the command it runs`) +
                ` (\`${Xt(R.source.command, LNn)}${R.source.mode === "link" ? " [mode: link]" : ""}\`). It was not re-run in the background; ${F.length > 0 ? `run ${F.join(" and ")}` : "an explicit per-scope plugin update is needed"} to review and accept it.`,
            });
        }
        let N = n.filter((v) => v.sourceCommand === D);
        if (N.length === 0) continue;
        g.attemptedCount++, t(`Plugin autoupdate: re-resolving command-sourced plugin ${f}`);
        let L = await j(f, N, h, { skipMarketplaceRefresh: !0 }, e);
        if (L.updated !== null) g.updated.push(L.updated);
        if (L.blocked !== null) g.blocked.push(L.blocked);
        if (L.failed) g.failedCount++;
      }
    }
  } catch (y) {
    t(`Plugin autoupdate: command-source refresh failed: ${d(y)}`, { level: "warn" });
  }
  return g;
}
function ccn(e, s, g = [], { announce: r = !0, installed: m = [] } = {}) {
  if (e.length === 0 && s.length === 0) return;
  let y = Z();
  if (y.autoUpdateListener) y.autoUpdateListener(e, s, g, r, m);
  else {
    let k = y.pendingAutoUpdateNotification;
    y.pendingAutoUpdateNotification = {
      updated: C([...(k?.updated ?? []), ...e]),
      blocked: [...(k?.blocked ?? []), ...s],
      reresolved: C([...(k?.reresolved ?? []), ...g]),
      announce: (k?.announce ?? !1) || r,
      installed: [...(k?.installed ?? []), ...m],
    };
  }
}
function W() {
  return { attemptedCount: 0, commandSourced: new Set(), updated: [], blocked: [], failedCount: 0 };
}
function fus(e) {
  let s = Z(),
    g = OFo();
  return (
    (s.commandSourceReresolve ??= (async () => {
      if (vt()) return W();
      if (uE() === "unanswered") await oO.wait?.();
      let r = uE() === "unanswered",
        m = await H(e, g);
      if (r) s.commandSourceReresolve = null;
      if (r && m.commandSourced.size > 0)
        (s.organizationAsk.isCommandHeld = !0),
          (s.organizationAsk.heldReresolve = () => fus(e).then(() => {}));
      if (m.attemptedCount > 0) s$t();
      try {
        ccn(m.updated, m.blocked, m.updated);
      } catch (y) {
        i(y);
      }
      return m;
    })()),
    s.commandSourceReresolve
  );
}
function WXa(e) {
  return (async () => {
    let s = await fus(e),
      g = Date.now(),
      r = {
        marketplaces_refreshed: 0,
        marketplace_refresh_failed: 0,
        marketplace_refresh_policy_skipped: 0,
        plugins_updated: 0,
        plugin_update_failed: 0,
        plugins_blocked_by_pin: 0,
        plugins_helper_deferred: 0,
        plugins_policy_blocked: 0,
        command_plugins_refreshed: s.attemptedCount,
        command_plugin_refresh_failed: s.failedCount,
      },
      m = {};
    m = {
      directory_updated: 0,
      directory_update_failed: 0,
      directory_update_stuck: 0,
      directory_identity_changed: 0,
    };
    let y = () => {
      if (UAi()) a("plugin_autoupdate_managed_only", "env_written");
      if (s.attemptedCount > 0 || s.failedCount > 0)
        l("tengu_plugin_autoupdate_pass", {
          outcome: w("skipped"),
          ...r,
          ...m,
          duration_ms: Date.now() - g,
        });
    };
    if (Uie()) {
      t("Plugin autoupdate: skipped (auto-updater disabled)"), y();
      return;
    }
    try {
      let k = await Y(e);
      if (k.size === 0) {
        y();
        return;
      }
      let M = Math.floor(Math.random() * z);
      if ((await G(M, void 0, { unref: !0 }), await dar(), (g = Date.now()), Uie())) {
        t("Plugin autoupdate: skipped (auto-updater disabled during the jitter)"), y();
        return;
      }
      let h = await Promise.allSettled(
        Array.from(k).map(async (o) => {
          try {
            return (await j8(o, e, void 0, { isBackground: !0 }), "refreshed");
          } catch (O) {
            if (O instanceof np)
              return (
                t(`Plugin autoupdate: marketplace ${o} not refreshed (managed policy): ${d(O)}`),
                "policy"
              );
            return (
              t(`Plugin autoupdate: failed to refresh marketplace ${o}: ${d(O)}`, {
                level: "warn",
              }),
              "failed"
            );
          }
        }),
      );
      (r.marketplace_refresh_failed = U(
        h,
        (o) => o.status === "fulfilled" && o.value === "failed",
      )),
        (r.marketplace_refresh_policy_skipped = U(
          h,
          (o) => o.status === "fulfilled" && o.value === "policy",
        )),
        (r.marketplaces_refreshed =
          k.size - r.marketplace_refresh_failed - r.marketplace_refresh_policy_skipped),
        t("Plugin autoupdate: checking installed plugins");
      let {
        updated: S,
        blocked: b,
        updateFailedCount: E,
        directory: P,
      } = await eSi(T(k), s.commandSourced, { skipCommandSources: !0 }, e);
      (r.plugins_updated = S.length),
        (r.plugin_update_failed = E),
        (m = {
          directory_updated: P.updated,
          directory_update_failed: P.updateFailed,
          directory_update_stuck: P.stuck,
          directory_identity_changed: P.identityChanged,
        }),
        (r.plugins_blocked_by_pin = U(b, (o) => o.type === "autoupdate-blocked-by-pinner")),
        (r.plugins_helper_deferred = U(b, (o) => o.type === "autoupdate-deferred-entry-helper")),
        (r.plugins_policy_blocked = U(b, (o) => o.type === "autoupdate-disabled-by-policy"));
      let _ = S.length > 0 || s.updated.length > 0 ? await JU(e) : void 0,
        { errors: f, enabled: u, disabled: n } = _ ?? (await oi(e)),
        R = T(k),
        D = await ODe(
          f.filter((o) => {
            if (o.type !== "dependency-unsatisfied") return !1;
            let O = Vn(o.source).marketplace;
            return O !== void 0 && R.has(O.toLowerCase());
          }),
          e,
          _,
        );
      if (D.installed.length > 0)
        t(
          `Plugin autoupdate: resolved ${D.installed.length} missing plugin dependencies: ${D.installed.join(", ")}`,
        ),
          S.push(...D.installed);
      let A = await IDe({
          inBackgroundFor: T(k),
          installedOnDisk: _ !== void 0 && D.installed.length > 0 ? await JU(e) : _,
          earlierLoad: { errors: f, enabled: u, disabled: n },
          storageV5: e,
        }),
        N = [...A.installed, ...A.requirements];
      if (N.length > 0) {
        let o = N.map(({ id: O }) => O);
        t(`Plugin autoupdate: installed for optional dependencies: ${C(o).join(", ")}`),
          S.push(...o);
      }
      let L = new Set(u.concat(n).map((o) => o.source)),
        v = rm(
          [...D.installed.map((o) => ({ id: o, isOffByDefault: !1 })), ...N],
          ({ id: o }) => o,
        ).filter(({ id: o }) => !L.has(o)),
        F = new Set(
          b.filter((o) => o.type === "autoupdate-blocked-by-engine-range").map((o) => o.source),
        );
      if (
        (ccn(
          S.filter((o) => !F.has(o)),
          b,
          [],
          { installed: v },
        ),
        await oi(e),
        S.length > 0)
      )
        $Rt();
      l("tengu_plugin_autoupdate_pass", {
        outcome:
          r.marketplace_refresh_failed > 0 || r.plugin_update_failed > 0 ? w("partial") : w("ok"),
        ...r,
        ...m,
        duration_ms: Date.now() - g,
      });
    } catch (k) {
      t(`Plugin autoupdate: failed: ${d(k)}`, { level: "error" }),
        l("tengu_plugin_autoupdate_pass", {
          outcome: w("failed"),
          error_kind: p(kbe(k)),
          ...r,
          ...m,
          duration_ms: Date.now() - g,
        });
    }
  })();
}
function T(e) {
  return N3t() && Uie() ? new Set() : e;
}
export { $Rt, dar, jXa, eSi, ccn, fus, WXa };
