// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ie, ty } from "/$bunfs/root/chunk-km97xqf9.js";
import { MZ } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Qc, LL } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Fr, Zne } from "/$bunfs/root/chunk-1fvrae1a.js";
import { eHt, pj, YRe, RSt } from "/$bunfs/root/chunk-xtzfcntk.js";
import { aCo, U_l } from "/$bunfs/root/chunk-bqee7q45.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { qMt, TLs, ALs } from "/$bunfs/root/chunk-80fdvzwc.js";
import { n4t } from "/$bunfs/root/chunk-7vt0n7rk.js";
import { Nce } from "/$bunfs/root/chunk-hk9vg122.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function Qwr(n, s) {
  return n + " ".repeat(Math.max(0, s - ie(n)));
}
function oKn(n, s) {
  return " ".repeat(Math.max(0, s - ie(n))) + n;
}
function iCo(n) {
  let s = n.map((o) => ({
    context: o.listingTokens === null ? "-" : Zne(o.listingTokens),
    week: o.weekTokens === null ? "-" : Fr(o.weekTokens),
    lastUsed:
      o.daysSinceUse === null
        ? "never"
        : o.daysSinceUse === 0
          ? "today"
          : `${o.daysSinceUse} ${P(o.daysSinceUse, "day")}`,
  }));
  return {
    cells: s,
    widths: {
      name: Math.max(5, ...n.map((o) => ie(o.name))),
      source: Math.max(6, ...n.map((o) => ie(o.source))),
      context: Math.max(7, ...s.map((o) => ie(o.context))),
      week: Math.max(9, ...s.map((o) => ie(o.week))),
      uses: Math.max(4, ...n.map((o) => ie(String(o.usageCount)))),
    },
  };
}
class kOt extends Error {
  featureErrorCode;
  constructor(n, s) {
    super("skill-doctor stage failed", { cause: s });
    this.featureErrorCode = n;
  }
}
function Thn(n) {
  return {
    commands: n.options.commands,
    mcpCommands: n.getMcp().commands,
    mcpClients: n.getMcp().clients,
    agentId: n.agentId,
    mainLoopModel: n.options.mainLoopModel,
    permissionMode: Y(n).mode,
    storageV5: n.storageV5,
  };
}
async function Zwr(n) {
  let s = n4t();
  s.catch(() => {});
  let o = aCo(),
    c = o.allowed
      ? U_l(n.storageV5).catch((e) => {
          throw new kOt("scan_failed", e);
        })
      : Promise.resolve(new Map());
  c.catch(() => {});
  let { included: k } = await ALs(n.mcpCommands, n.agentId, n.storageV5).catch((e) => {
      throw new kOt("skill_set_failed", e);
    }),
    S = LL({ permissionMode: n.permissionMode, setting: Qc(), mainLoopModel: n.mainLoopModel }),
    y = TLs(k, S, n.mainLoopModel),
    p = await c,
    r = [],
    l = YRe([...n.commands]),
    w = new Set(l.map((e) => e.name)),
    M = new Set(n.commands.filter((e) => RSt(e) && !w.has(e.name)).map((e) => e.name)),
    m = new Map();
  for (let e of l) {
    let t = e.type === "prompt" && e.loadedFrom !== "syncedSkills" ? e.name.lastIndexOf(":") : -1;
    if (t > 0) {
      let i = e.name.slice(t + 1);
      m.set(i, (m.get(i) ?? 0) + 1);
    }
  }
  for (let e of l) {
    if (e.type !== "prompt") continue;
    if (e.source === "bundled" || e.source === "builtin" || e.source === "policySettings") continue;
    if (e.source === "mcp" && e.loadedFrom !== "mcp") continue;
    let t = e.name.lastIndexOf(":"),
      i = t > 0 ? e.name.slice(t + 1) : void 0,
      u =
        i !== void 0 && e.loadedFrom !== "syncedSkills" && M.has(i) && m.get(i) === 1 ? i : void 0,
      f = qMt(e.name, u ?? eHt(e));
    r.push({
      name: e.pluginInfo ? ty(e.name) : e.name,
      source: e.pluginInfo
        ? Nce(e.pluginInfo.repository)
          ? MZ
          : ty(e.pluginInfo.pluginManifest.name)
        : e.loadedFrom === "syncedSkills"
          ? MZ
          : e.source,
      owner:
        e.source === "plugin"
          ? "plugin"
          : e.source === "mcp"
            ? "mcp"
            : e.loadedFrom === "syncedSkills"
              ? "synced"
              : "settings",
      pluginKey: e.pluginInfo?.pluginManifest.name,
      usageCount: f?.usageCount ?? 0,
      daysSinceUse: f?.daysSinceUse ?? null,
      listingTokens: y.get(e.name) ?? null,
      weekTokens: p.get(pj(e)) ?? (u ? p.get(u) : void 0) ?? null,
    });
  }
  r.sort((e, t) => (t.daysSinceUse ?? 1 / 0) - (e.daysSinceUse ?? 1 / 0));
  let a = r.filter((e) => e.usageCount === 0 && e.listingTokens !== null),
    h = a.filter((e) => e.owner === "settings"),
    b = a.filter((e) => e.owner === "synced"),
    x = new Set(
      r.filter((e) => e.usageCount > 0 && e.pluginKey !== void 0).map((e) => e.pluginKey),
    ),
    I = a.filter((e) => e.owner === "plugin" && (e.pluginKey === void 0 || !x.has(e.pluginKey))),
    d = (e) => {
      let t = e.name.indexOf(":");
      return t > 0 ? e.name.slice(0, t) : void 0;
    },
    L = new Set(
      r
        .filter((e) => e.owner === "mcp" && e.usageCount > 0)
        .map(d)
        .filter((e) => e !== void 0),
    ),
    g = a.filter((e) => {
      if (e.owner !== "mcp") return !1;
      let t = d(e);
      return t === void 0 || !L.has(t);
    }),
    T = C(g.map(d).filter((e) => e !== void 0)).map((e) =>
      ty(n.mcpClients.find((t) => Nn(t.name) === e)?.name ?? e),
    );
  return {
    rows: r,
    unusedOwned: h,
    unusedFromPlugins: I,
    unusedFromMcp: g,
    unusedSynced: b,
    unusedMcpServers: T,
    disusedPlugins: await s,
    weekTokensNote: o.allowed ? null : o.reason,
  };
}
export { Qwr, oKn, iCo, kOt, Thn, Zwr };
