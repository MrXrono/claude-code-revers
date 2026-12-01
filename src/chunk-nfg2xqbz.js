// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { t, y, te, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ry } from "/$bunfs/root/chunk-nctk1ycw.js";
import { A_, of } from "/$bunfs/root/chunk-km97xqf9.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { nt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { sjr, cK, kbe } from "/$bunfs/root/chunk-xwmvshwe.js";
import { rNt, sNt } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { n5t, f5e, YF, hc, OA, ote, Uf, Hme } from "/$bunfs/root/chunk-80fdvzwc.js";
import { wc } from "/$bunfs/root/chunk-txv8ydw0.js";
import { bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { readFile as v } from "fs/promises";
import { join as C } from "path";
var M = "flagged-plugins.json",
  N = 172800000;
function h() {
  return C(wc(), M);
}
function R(r) {
  let n = te(r);
  if (
    typeof n !== "object" ||
    n === null ||
    !("plugins" in n) ||
    typeof n.plugins !== "object" ||
    n.plugins === null
  )
    return {};
  let s = n.plugins,
    a = {};
  for (let [o, e] of Object.entries(s))
    if (e && typeof e === "object" && "flaggedAt" in e && typeof e.flaggedAt === "string") {
      let g = { flaggedAt: e.flaggedAt };
      if ("seenAt" in e && typeof e.seenAt === "string") g.seenAt = e.seenAt;
      a[o] = g;
    }
  return a;
}
var O = new Set(["ENOSPC", "EROFS", "EACCES", "ENOENT", "ENOTDIR"]),
  B = new Set([...O, "EEXIST", "EISDIR", "AbsentParent", "UnexpectedAbsent"]);
function D(r) {
  return ae() && r !== void 0 && n5t("flagged") !== null ? r : void 0;
}
async function k(r) {
  let n = D(r);
  if (n) {
    let a = await n.read([ut.pluginRegistry("flagged")]),
      o = a.ok ? a.value.items[0] : void 0;
    if (!o?.found) return {};
    let e = o.value;
    try {
      return R(Buffer.from(e.buffer, e.byteOffset, e.byteLength).toString("utf-8"));
    } catch {
      return {};
    }
  }
  let s = h();
  try {
    let a = await v(s, { encoding: "utf-8" });
    return R(a);
  } catch {
    return {};
  }
}
async function S(r, n) {
  let s = D(n);
  if (s) {
    let o = await s.write(ut.pluginRegistry("flagged"), y({ plugins: r }, null, 2));
    if (o.ok) {
      Z().flaggedPlugins = r;
      return;
    }
    let e = "telemetryCode" in o.error ? o.error.telemetryCode : void 0;
    if (e !== void 0 && B.has(e))
      t(`Failed to persist flagged plugins: ${bn(o.error)}`, { level: "error" });
    else
      i(
        new A(
          `Failed to persist flagged plugins: ${o.error.code}${e === void 0 ? "" : ` ${e}`}`,
          "flagged plugins v5 write failed",
        ),
      );
    return;
  }
  let a = h();
  try {
    await re().mkdir(wc());
    let o = y({ plugins: r }, null, 2);
    await Po(a, o, 384), (Z().flaggedPlugins = r);
  } catch (o) {
    let e = b(o);
    if (e !== void 0 && O.has(e)) t(`Failed to persist flagged plugins: ${o}`, { level: "error" });
    else i(o);
  }
}
async function T(r) {
  let n = await k(r),
    s = Date.now(),
    a = !1;
  for (let [o, e] of Object.entries(n))
    if (e.seenAt && s - new Date(e.seenAt).getTime() >= N) delete n[o], (a = !0);
  if (((Z().flaggedPlugins = n), a)) await S(n, r);
}
function f_s() {
  return Z().flaggedPlugins ?? {};
}
async function j(r, n) {
  let s = Z();
  if (s.flaggedPlugins === null) s.flaggedPlugins = await k(n);
  let a = { ...s.flaggedPlugins, [r]: { flaggedAt: new Date().toISOString() } };
  await S(a, n), t(`Flagged plugin: ${r}`);
}
async function Qal(r, n) {
  let s = Z();
  if (s.flaggedPlugins === null) s.flaggedPlugins = await k(n);
  let a = new Date().toISOString(),
    o = !1,
    e = { ...s.flaggedPlugins };
  for (let g of r) {
    let c = e[g];
    if (c && !c.seenAt) (e[g] = { ...c, seenAt: a }), (o = !0);
  }
  if (o) await S(e, n);
}
async function ORi(r, n) {
  let s = Z();
  if (s.flaggedPlugins === null) s.flaggedPlugins = await k(n);
  if (!(r in s.flaggedPlugins)) return;
  let { [r]: a, ...o } = s.flaggedPlugins;
  (s.flaggedPlugins = o), await S(o, n);
}
function x(r, n, s) {
  let a = new Set(n.plugins.map((g) => g.name)),
    o = `@${s}`,
    e = [];
  for (let g of Object.keys(r.plugins)) {
    if (!g.endsWith(o)) continue;
    let c = g.slice(0, -o.length),
      _ = n.renames && f5e(c, n.renames, a)?.kind === "renamed";
    if (!a.has(c) && !_) e.push(g);
  }
  return e;
}
async function Pko(r) {
  await T(r);
  let n = ae() && r !== void 0 ? await Hme(r) : Uf(),
    s = f_s(),
    a = await hc(r),
    o = [];
  for (let [e, g] of Object.entries(a))
    try {
      if (A_(g.source) && !Object.keys(n.plugins).some((u) => u.endsWith(`@${e}`))) continue;
      if (A_(g.source) && sjr()) continue;
      let c = A_(g.source) ? await OA(e, r, { registryEntry: g }) : await ote(e, r);
      if (c === null) {
        if (Object.keys(n.plugins).some((u) => u.endsWith(`@${e}`)))
          l("tengu_plugin_delisted_enforcement", {
            outcome: w("scan-skipped-no-catalog"),
            is_official_marketplace: !1,
          });
        continue;
      }
      if (!c.forceRemoveDeletedPlugins) continue;
      let _ = x(n, c, e);
      for (let u of _) {
        if (u in s) continue;
        let E = n.plugins[u] ?? [];
        if (!E.some((m) => m.scope === "user" || m.scope === "project" || m.scope === "local"))
          continue;
        for (let m of E) {
          let { scope: f } = m;
          if (f !== "user" && f !== "project" && f !== "local") continue;
          try {
            let { uninstallPluginOp: P } = import.meta.require("/$bunfs/root/chunk-hgxyeeq9.js"),
              I = await P(u, f, !0, r, {
                settingsStillOn: "remove-anyway",
                askedBy: "claude-code",
              });
            l("tengu_plugin_delisted_enforcement", {
              outcome: I.success ? w("uninstalled") : w("uninstall-failed"),
              scope: p(f),
              ...(!I.success && { error_kind: p(kbe(I.message)) }),
              ...cK(u, Ry()),
            });
          } catch (P) {
            t(`Failed to auto-uninstall delisted plugin ${u} from ${f}: ${d(P)}`, {
              level: "error",
            }),
              l("tengu_plugin_delisted_enforcement", {
                outcome: w("uninstall-failed"),
                scope: p(f),
                error_kind: p(kbe(P)),
                ...cK(u, Ry()),
              });
          }
        }
        await j(u, r), o.push(u);
      }
    } catch (c) {
      t(`Failed to check for delisted plugins in "${e}": ${d(c)}`, { level: "warn" }),
        l("tengu_plugin_delisted_enforcement", {
          outcome: w("scan-failed"),
          error_kind: p(kbe(c)),
          _PROTO_marketplace_name: e,
          is_official_marketplace: of(e),
        });
    }
  return o;
}
async function lmr(r) {
  if (!rNt() || sNt()) return null;
  let n = YF(),
    s = await hc(r),
    a = Object.keys(xt().extraKnownMarketplaces ?? {}).filter(
      (e) => !Object.hasOwn(n, e) && !Object.hasOwn(s, e),
    ),
    o = a[0];
  if (o === void 0) return null;
  return a.length === 1
    ? `Skipped marketplace "${nt(o, 13)}". If main has it, run Claude there once.`
    : `Skipped ${a.length} marketplaces. If main has them, run Claude there once.`;
}
export { f_s, Qal, ORi, Pko, lmr };
