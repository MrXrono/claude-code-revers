// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { CVe, dU, A_, Vn, Ft } from "/$bunfs/root/chunk-km97xqf9.js";
import { nm, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { lIn, oFe } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { Uie } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { Kx } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import {
  Yo,
  S4n,
  Lwe,
  YF,
  Hwe,
  tp,
  hc,
  sb,
  OA,
  j8,
  $3t,
  ODt,
  oi,
  d_,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { QEa, Ah } from "/$bunfs/root/chunk-gtkb116k.js";
import { QXt } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { cK, kbe } from "/$bunfs/root/chunk-xwmvshwe.js";
import { f5 } from "/$bunfs/root/chunk-32tb3mfw.js";
import { DRi, dmr } from "/$bunfs/root/chunk-jtffknep.js";
var O = 5000,
  C = [2000, 8000, 30000];
async function vMd(n = new Set(), u, k) {
  let s = new Set(),
    M = Uie();
  if (k === void 0 && M) return s;
  try {
    let w = k ?? (await QXt());
    if (w.length === 0) return s;
    let _ = await hc(u),
      o = YF(),
      f = Object.keys(Kx()?.extraKnownMarketplaces ?? {}).map(Ft),
      g = new Map(),
      b = new Map();
    for (let h of w) {
      let { name: S, marketplace: e } = Vn(h),
        r = e && Object.hasOwn(_, e) ? _[e] : void 0;
      if (
        !S ||
        !e ||
        !r ||
        dU(e.toLowerCase()) ||
        n.has(e) ||
        r.source.source === "settings" ||
        A_(r.source) ||
        !Ah(r.source) ||
        sb(r.installLocation) !== void 0 ||
        (k === void 0
          ? !CVe(e, r, Hwe(e, o))
          : !f.includes(Ft(e)) && (M || (Hwe(e, o) ?? r.autoUpdate) === !1))
      )
        continue;
      let P = b.get(e);
      if (P === void 0) (P = await OA(e, u)), b.set(e, P);
      if (P === null) continue;
      if (!P.plugins.some((y) => y.name === S)) {
        let y = g.get(e);
        if (y) y.push(h);
        else g.set(e, [h]);
      }
    }
    if (g.size === 0) return s;
    if (
      (t(
        `refresh-on-miss: ${g.size} marketplace(s) have enabled plugins missing from local catalog; refreshing`,
      ),
      k === void 0)
    ) {
      if ((await G(Math.floor(Math.random() * O), void 0, { unref: !0 }), Uie()))
        return (t("refresh-on-miss: skipped (turned off during the wait)"), s);
    }
    for (let [h, S] of g) {
      let e;
      try {
        await j8(h, u, void 0, { skipIfRecent: !0 });
      } catch (y) {
        (e = y),
          t(`refresh-on-miss: failed to refresh marketplace '${h}': ${d(y)}`, { level: "warn" });
      }
      let r = e !== void 0 ? null : await OA(h, u),
        P = !1;
      for (let y of S) {
        let { name: E } = Vn(y),
          I = r !== null && r.plugins.some((R) => R.name === E);
        P ||= I;
        let A = e !== void 0 ? "refresh_failed" : I ? "resolved" : "still_missing";
        t(`refresh-on-miss: ${y} \u2192 ${A}`),
          l("tengu_plugin_refresh_on_miss", {
            outcome: p(A),
            ...(e !== void 0 && { error_kind: p(kbe(e)) }),
            ...cK(y),
          });
      }
      if (P) s.add(h);
    }
  } catch (w) {
    t(`refresh-on-miss: unexpected error: ${d(w)}`, { level: "warn" });
  }
  return s;
}
async function v(n, u = C) {
  let k = new Set();
  try {
    let { errors: s } = await oi(n),
      M = new Set(
        s.flatMap((f) =>
          (f.type === "marketplace-load-failed" || f.type === "marketplace-not-found") && oFe(f)
            ? [f.marketplace]
            : [],
        ),
      );
    if (M.size === 0) return k;
    let w = await hc(n),
      _ = new Set([...M].filter((f) => Object.hasOwn(w, f))),
      o = [...u];
    while (_.size > 0) {
      for (let g of [..._])
        if ((await OA(g, n, { registryEntry: w[g], registryEntryIsSaved: !0 })) !== null)
          _.delete(g), k.add(g);
      let f = o.shift();
      if (_.size === 0 || f === void 0) break;
      await G(f, void 0, { unref: !0 });
    }
  } catch (s) {
    i(s);
  }
  return k;
}
function B() {
  let n =
    ((Yo() || nm()) && "exiting") ||
    (Zn() && "--bare is set") ||
    (!QEa() && "server-managed settings are unconfirmed, unapproved or approved for this run only");
  if (n) t(`Not recording plugins now: ${n}; left to a later start`);
  return !n;
}
async function IRi(n) {
  $3t(), await ODt(n, !1, B);
}
async function MRi(n, u) {
  t("performBackgroundPluginInstallations called");
  let k = !1;
  try {
    let s = YF(),
      M = await tp(u).catch(() => ({})),
      w = DRi(s, M),
      _ = [...w.missing, ...w.sourceChanged.map((r) => r.name)];
    if ((n.setPendingMarketplaces(_), _.length > 0))
      t(`Installing ${_.length} marketplace(s) in background`);
    let o = await dmr({
      storageV5: u,
      isBackground: !0,
      onProgress: (r) => {
        switch (r.type) {
          case "installing":
            n.setMarketplaceStatus(r.name, "installing");
            break;
          case "installed":
            n.setMarketplaceStatus(r.name, "installed");
            break;
          case "failed":
            n.setMarketplaceStatus(r.name, "failed", r.error);
            break;
        }
      },
    });
    if (o.installed.length > 0 || o.updated.length > 0 || o.failed.length > 0) {
      let r = {
        installed_count: o.installed.length,
        updated_count: o.updated.length,
        failed_count: o.failed.length,
        up_to_date_count: o.upToDate.length,
      };
      l("tengu_marketplace_background_install", r),
        J("info", "tengu_marketplace_background_install", r);
    }
    let f = await vMd(new Set([...o.installed, ...o.updated]), u),
      g = Z(),
      b = g.pluginSyncChangeOwed;
    g.pluginSyncChangeOwed = !1;
    let h = b || o.installed.length > 0 || f.size > 0,
      S = await v(u, h ? [] : C),
      e = S4n() && (await oi(u)).errors.some(lIn);
    if (h || S.size > 0 || e) {
      Lwe(),
        t(
          `Auto-refreshing plugins (installed: ${o.installed.length}, stale-refreshed: ${f.size}, missed at session start: ${S.size}, copy held out: ${e})`,
        );
      try {
        if ((await f5(n, u, void 0, { applyStagedInstalls: h }), (k = !0), S.size > 0))
          l("tengu_plugin_load_refresh_window_recovered", { marketplace_count: S.size });
      } catch (r) {
        return (
          t(`Auto-refresh failed, falling back to needsRefresh: ${r}`, { level: "error" }),
          d_("performBackgroundPluginInstallations: auto-refresh failed"),
          n.markNeedsRefresh("not-loaded"),
          a("plugin_marketplace_bg_install", "auto_refresh_failed"),
          !1
        );
      }
    } else if (o.updated.length > 0)
      Lwe(),
        d_("performBackgroundPluginInstallations: marketplaces reconciled"),
        n.markNeedsRefresh();
    if (o.failed.length > 0) a("plugin_marketplace_bg_install", "reconcile_partial_failure");
    else c("plugin_marketplace_bg_install");
  } catch (s) {
    i(s), m("plugin_marketplace_bg_install", "reconcile_error");
  }
  return k;
}
export { vMd, IRi, MRi };
