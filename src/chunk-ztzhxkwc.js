// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { fP } from "/$bunfs/root/chunk-j1694q4f.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { LPa, wYo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { tWt } from "/$bunfs/root/chunk-92yg74mg.js";
import { ld } from "/$bunfs/root/chunk-xs6bnakv.js";
import { kRo } from "/$bunfs/root/chunk-vgfxjj4p.js";
import { C, No } from "/$bunfs/root/chunk-g9vxew3r.js";
async function crr() {
  if (fP()) return;
  let r = LPa();
  if (!r) return;
  let g = (e) => e !== void 0 && (!Array.isArray(e) || e.length > 0),
    v = r.enableAllProjectMcpServers !== void 0,
    S = g(r.enabledMcpjsonServers),
    b = g(r.disabledMcpjsonServers);
  if (!v && !S && !b) return;
  try {
    if (kRo().length > 0) {
      t(
        "migrateEnableAllProjectMcpServersToSettings: deferring \u2014 settings.local.json carries validation errors a write could compound; will retry next startup",
        { level: "error" },
      );
      return;
    }
    let e = [];
    if (v) e.push("enableAllProjectMcpServers");
    if (S) e.push("enabledMcpjsonServers");
    if (b) e.push("disabledMcpjsonServers");
    let s = { disabledMcpjsonServers: r.disabledMcpjsonServers };
    tWt(s);
    let o = No(s.disabledMcpjsonServers),
      a =
        s.disabledMcpjsonServers == null ||
        (Array.isArray(s.disabledMcpjsonServers) && s.disabledMcpjsonServers.length === o.length),
      u = a ? No(r.enabledMcpjsonServers) : [];
    if (!a)
      t(
        "migrateEnableAllProjectMcpServersToSettings: disabledMcpjsonServers in ~/.claude.json is not a list of server names, so no old MCP approval moves; a terminal session asks about each server again",
        { level: "error" },
      );
    let { error: j } = await ld(
      "localSettings",
      (f) => {
        let d = f ?? {},
          n = {};
        if (a && r.enableAllProjectMcpServers === !0 && d.enableAllProjectMcpServers === void 0)
          n.enableAllProjectMcpServers = !0;
        let M = d.enabledMcpjsonServers || [];
        if (u.some((p) => !M.includes(p))) n.enabledMcpjsonServers = C([...M, ...u]);
        let _ = d.disabledMcpjsonServers || [];
        if (o.some((p) => !_.includes(p))) n.disabledMcpjsonServers = C([..._, ...o]);
        return Object.keys(n).length > 0 ? n : null;
      },
      { legacyRevocation: "skip" },
    );
    if (j) {
      t(
        `migrateEnableAllProjectMcpServersToSettings: settings write failed (${j.message}); will retry next startup`,
        { level: "error" },
      );
      return;
    }
    if (e.length > 0) {
      if (!(await wYo(e))) {
        t(
          "migrateEnableAllProjectMcpServersToSettings: settings copy landed but legacy projectConfig fields could not be removed (unwritable config?); will retry next startup",
          { level: "error" },
        );
        return;
      }
    }
    l("tengu_migrate_mcp_approval_fields_success", { migratedCount: e.length }),
      c("migration_mcp_servers_to_settings");
  } catch (e) {
    i(e),
      l("tengu_migrate_mcp_approval_fields_error", {}),
      m("migration_mcp_servers_to_settings", "migration_mcp_servers_unexpected_error");
  }
}
export { crr };
