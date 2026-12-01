// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { $Nn, Gos } from "/$bunfs/root/chunk-km97xqf9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { nm, RE, t, y, te, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zb } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Han } from "/$bunfs/root/chunk-fec5znh0.js";
import { hr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { lIn } from "/$bunfs/root/chunk-mp3zqwvz.js";
import {
  S4n,
  Lwe,
  YF,
  hc,
  F3t,
  GLo,
  Qje,
  zCe,
  z3n,
  Zje,
  $3t,
  ODt,
  THl,
  xHl,
  PHl,
  Qv,
  w5e,
  oi,
  d_,
  G3t,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { mN, fFo, P1s, AQi, CQi, qHr, RQi, xQi } from "/$bunfs/root/chunk-t3atjfcq.js";
import { T2 } from "/$bunfs/root/chunk-5pwjqrpx.js";
import { Pko, lmr } from "/$bunfs/root/chunk-nfg2xqbz.js";
import { dmr } from "/$bunfs/root/chunk-jtffknep.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { readFile as I } from "fs/promises";
import { join as C } from "path";
async function A() {
  try {
    let a = await I(P1s(), "utf-8"),
      e = $Nn().safeParse(te(a));
    if (!e.success)
      return (
        t(`Invalid known_marketplaces.json in zip cache: ${e.error.message}`, { level: "error" }),
        {}
      );
    return e.data;
  } catch {
    return {};
  }
}
async function F(a) {
  await qHr(P1s(), y(a, null, 2));
}
async function D(a, e, r) {
  let p = fFo();
  if (!p) return;
  let o = await N(e, r);
  if (o !== null) {
    let u = RQi(a);
    await qHr(C(p, u), o);
  }
}
async function N(a, e) {
  let r = [C(a, ".claude-plugin", "marketplace.json"), C(a, "marketplace.json"), a];
  for (let p of r)
    try {
      return await I(await z3n(e, a, p), "utf-8");
    } catch {}
  return null;
}
async function E(a) {
  let e = await hc(a),
    r = Object.entries(Gos(e)).filter(([u, c]) => Qje(u, c) === null && !zCe(u, c));
  for (let [u, c] of r) {
    if (!c.installLocation) continue;
    try {
      await D(u, c.installLocation, c.source);
    } catch (m) {
      t(`Failed to save marketplace JSON for ${u}: ${m}`);
    }
  }
  let o = { ...(await A()), ...Object.fromEntries(r) };
  await F(o);
}
var b = 30000,
  H = 30000;
function pVt(a, e, r, p) {
  let o = Z(),
    u = (o.headlessInstallPass ?? Promise.resolve()).then(() => v(a, e, r, p));
  return (
    (o.headlessInstallPass = u.then(
      () => {
        return;
      },
      () => {
        return;
      },
    )),
    u
  );
}
async function L(a, e) {
  if (nm()) return;
  if (gt()) {
    t(
      "installPluginsForHeadless: not recording enabled plugins: CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC is set; left to endSyncInstallWait or to the next start",
      { level: "warn" },
    );
    return;
  }
  if (s.CLAUDE_CODE_SYNC_PLUGIN_INSTALL) {
    t(
      "installPluginsForHeadless: not recording enabled plugins: CLAUDE_CODE_SYNC_PLUGIN_INSTALL is set, so a full load follows",
    );
    return;
  }
  t("installPluginsForHeadless: recording enabled plugins");
  let r = Han("headless_enabled_plugins_record", () => ODt(a, e)).catch((o) => {
    t(`installPluginsForHeadless: failed to record enabled plugins: ${d(o)}`, { level: "error" });
  });
  using p = RE(() => r, H);
  await r;
}
function PRi(a, e) {
  if (
    !s.CLAUDE_CODE_SYNC_PLUGIN_INSTALL ||
    s.CLAUDE_CODE_HOST_FIRST_TURN_PLUGIN_FETCH_TIMEOUT_MS === void 0
  )
    return;
  if ((s.unset("CLAUDE_CODE_SYNC_PLUGIN_INSTALL"), Zn())) return;
  T2()
    .then(() => (s.unset("CLAUDE_CODE_SYNC_PLUGIN_INSTALL"), L(a, !0)))
    .then(() => e(a).catch(i))
    .then(() => {
      Zje(), $3t();
    })
    .catch(i);
}
async function v(a, e, r, p) {
  let o = mN();
  t(`installPluginsForHeadless: starting${o ? " (zip cache mode)" : ""}`);
  let u = await F3t(),
    c,
    m = () => c !== void 0 && Z().pluginLoadCacheOnly === c;
  if (u)
    Lwe(),
      d_("headlessPluginInstall: seed marketplaces registered"),
      (c = G3t(e, "headlessPluginInstall"));
  if (o) await re().mkdir(AQi()), await re().mkdir(CQi());
  let O = Object.keys(YF()).length,
    S = ye() && !Z().repoMarketplacesSetAsideSaid ? await lmr(e) : null;
  if (S !== null)
    (Z().repoMarketplacesSetAsideSaid = !0),
      zb(`${S}
`);
  let P = { marketplaces_installed: 0, delisted_count: 0 },
    g = u || Z().pluginSyncChangeOwed;
  try {
    if (O === 0) t("installPluginsForHeadless: no marketplaces declared"), await GLo(e);
    else {
      let f = await Han(
        "headless_marketplace_reconcile",
        () =>
          dmr({
            isBackground: p?.isBackground,
            skip: o ? (n, _) => !xQi(_) : void 0,
            onProgress: (n) => {
              if (n.type === "installed")
                a?.({ status: "installed", name: n.name }),
                  t(`installPluginsForHeadless: installed marketplace ${n.name}`);
              else if (n.type === "failed")
                a?.({ status: "failed", name: n.name, error: n.error }),
                  xHl(n.name, n.error),
                  t(
                    `installPluginsForHeadless: failed to install marketplace ${n.name}: ${n.error}`,
                  );
            },
            storageV5: e,
          }),
        (n) => ({
          installed_count: n.installed.length,
          updated_count: n.updated.length,
          failed_count: n.failed.length,
          skipped_count: n.skipped.length,
        }),
      );
      if (
        (PHl(
          f,
          async () =>
            new Set([
              ...Object.keys(YF()),
              ...Object.keys(hr().extraKnownMarketplaces ?? {}),
              ...Object.keys(await hc(e)),
            ]),
        ).catch(i),
        f.skipped.length > 0)
      )
        t(
          `installPluginsForHeadless: skipped ${f.skipped.length} marketplace(s) unsupported by zip cache: ${f.skipped.join(", ")}`,
        );
      let k = f.installed.length + f.updated.length;
      if (k > 0)
        Lwe(),
          await L(e, p?.fetchMissing !== !1),
          d_("headlessPluginInstall: marketplaces reconciled"),
          (c = G3t(e, "headlessPluginInstall")),
          (g = !0);
      P.marketplaces_installed = k;
    }
    if (o) (c = void 0), await E(e);
    let h = await (s.CLAUDE_CODE_HOST_FIRST_TURN_PLUGIN_FETCH_TIMEOUT_MS === void 0
      ? Pko(e)
      : THl(() => Pko(e)));
    if (((P.delisted_count = h.length), h.length > 0)) (g = !0), (c = void 0);
    let w = S4n() ? (await oi(e, r)).errors.filter(lIn) : [];
    if (w.length > 0) {
      d_("headlessPluginInstall: a copy awaits a full load"), (c = void 0), (g = !0);
      let f = Qv(e, r);
      using k = RE(
        () =>
          f.then(
            () => {
              return;
            },
            () => {
              return;
            },
          ),
        b,
      );
      let n = await f;
      Z().copyRepairAwaitsRefresh = n.enabled.some((_) => w.some((T) => T.source === _.source));
    }
    if (g && !m()) d_("headlessPluginInstall: plugins changed"), G3t(e, "headlessPluginInstall");
    return (M(e, r), (Z().pluginSyncChangeOwed = !1), g);
  } catch (h) {
    if ((t(`installPluginsForHeadless: failed: ${d(h)}`, { level: "error" }), g && !m())) {
      if (ae() && e !== void 0) d_("headlessPluginInstall: pass failed after a change");
      G3t(e, "headlessPluginInstall");
    }
    return (M(e, r), !1);
  } finally {
    l("tengu_headless_plugin_install", P);
  }
}
function M(a, e) {
  if (w5e(e)) oi(a, e).catch(() => {});
}
export { pVt, PRi };
