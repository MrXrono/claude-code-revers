// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ns, OE, Dw, qe, Cp, p$n } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, x, j, u } from "/$bunfs/root/chunk-43ad939j.js";
import { X_e } from "/$bunfs/root/chunk-cvwep0y9.js";
import { Ff, XOd } from "/$bunfs/root/chunk-2k2hej3w.js";
import { Aa, qf, mo, l0, pWa, Lo, li } from "/$bunfs/root/chunk-km97xqf9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Eb, ho } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Nd } from "/$bunfs/root/chunk-97d0q4ja.js";
import { GAt, yTe, Xl, nt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { woe } from "/$bunfs/root/chunk-gw60eh8h.js";
import { i0 } from "/$bunfs/root/chunk-0pz3wppe.js";
import { kp } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { _W } from "/$bunfs/root/chunk-xs6bnakv.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
function Kro(e) {
  if (rYr())
    return `Claude Code won't load marketplace "${nt(e)}": its name looks like the name of one of Anthropic's own marketplaces`;
  return `Claude Code refuses the marketplace name "${nt(e)}": it looks like one of Anthropic's own`;
}
function oYr(e, n) {
  return `Failed to load marketplace "${nt(e)}": ${n}`;
}
function rYr() {
  return !1;
}
var H = 64;
function y(e, n = "it") {
  let i = e.length <= H ? qf("plugin marketplace remove", e) : null;
  return i === null ? `Remove ${n} in /plugin \u2192 Marketplaces` : `Remove ${n} with: ${i}`;
}
var A = "this also uninstalls its plugins and deletes their data, options and secrets",
  I = "if its maintainer renames it, update it instead",
  Y = [
    "Removing it is the only fix. That also uninstalls its plugins and deletes what they saved:",
    "their data, options and secrets.",
  ],
  z =
    "After removing it, you can add it again from the same source; if that is refused, its maintainer has to rename it first.",
  W = [
    "It was added from a settings file. To keep it, do these in order (if your organization's managed settings add it, an administrator does step 1):",
    "1. In each settings file that lists it under extraKnownMarketplaces, rename its entry (the key and its source.name) to a plain-ASCII name that doesn't look like one of Anthropic's.",
  ],
  V = "(this also uninstalls its plugins and deletes their data, options and secrets).",
  q =
    "3. Start Claude Code again, in that project's folder if it is a project's settings file, then install its plugins from the renamed one.";
function R(e) {
  return [...W, `2. ${y(e, "the old name")}`, V, q];
}
function T(e) {
  return [...Y, z, y(e)];
}
function sYr(e, n = {}) {
  if (n.declaredInSettings === !0) return `Reloading won't help. ${R(e).join(" ")}`;
  if (rYr()) return `Reloading won't help. ${T(e).join(" ")}`;
  return `Reloading won't help. ${y(e)} (${A}; ${I})`;
}
function hTa(e, n = {}) {
  let i = rYr(),
    r = i
      ? [
          `Claude Code won't load marketplace "${nt(e)}":`,
          "its name looks like the name of one of Anthropic's own marketplaces. Reloading won't help.",
        ]
      : [
          `Claude Code refuses the marketplace name "${nt(e)}":`,
          "it looks like one of Anthropic's own. Reloading won't help.",
        ];
  if (n.declaredInSettings === !0) return [...r, ...R(e)];
  if (i) return [...r, ...T(e)];
  return [...r, y(e), `(${A};`, `${I}).`];
}
var gTa =
    "Claude Code refuses this marketplace's name: it looks like one of Anthropic's own. Reloading won't help. Remove it in /plugin \u2192 Marketplaces (deletes its plugins and their data, options and secrets).",
  J =
    "Claude Code refuses this marketplace's name: it looks like one of Anthropic's own. Rename it in its settings file, remove the old name in /plugin \u2192 Marketplaces (plugins and data go), then restart.";
function yTa(e) {
  return e ? J : gTa;
}
var S = (e, n) =>
  `${e} only while "${nt(n)}" is disabled. Disable or uninstall the copy you don't need`;
var $$t = {
  "network-location":
    "re-add the marketplace (one added from a folder or file must be re-added from a copy on this computer), or, to trust a folder on a network drive, declare it under extraKnownMarketplaces in user or managed settings",
  source: "re-add the marketplace with a supported source",
  declaration: "re-add the marketplace from the source that entry lists, or change the entry",
};
var Z = 100;
function iYr(e) {
  return nt(e, Z);
}
function Kce(e) {
  return `needs Claude Code ${iYr(e.range)}, this is ${e.claudeCodeVersion}`;
}
function Jze(e) {
  return e.newerClaudeCodeMayFit ? "Run `claude update`" : "A newer version of the plugin may fit";
}
var _Ta = ["agent", "subagentStatusLine"],
  rXs = "A plugin's `agent` setting is deprecated and will stop applying in a future release.";
function $cd(e) {
  return `Plugin "${nt(e)}" set this session's agent. That will stop working in a future release: set \`agent\` in your own settings or pass --agent.`;
}
var Vro =
  "subagentStatusLine is deprecated in favor of mods and will stop working in a future release";
function Ucd(e) {
  return _Ta.includes(e);
}
var L = ["available", "required", "auto_install", "not_available"];
var D = [
  "anthropic_catalog",
  "other_catalog",
  "account_uploads",
  "account_marketplace",
  "org_library",
  "org_marketplace",
];
var aYr = f(() => j(L));
function sXs(e) {
  return aYr().safeParse(e).data;
}
var lYr = f(() => j(D));
function iXs(e) {
  return lYr().safeParse(e).data;
}
function STa(e, n, i, r, a = !1) {
  {
    let d = nt(e),
      l =
        n && n.length > 0
          ? `now lists it as ${n.map((g) => nt(g)).join(" or ")}`
          : r !== void 0
            ? `still lists it, but Claude Code cannot install it (${nt(r)})`
            : i
              ? "now lists a different repository under that name"
              : a
                ? "does not list it (or your organization blocks it)"
                : "no longer lists it (removed, or blocked by your organization)";
    return a
      ? `Plugin "${d}" is not loaded: installed_plugins.json could not be read, so its install could not be checked, and the Anthropic Directory ${l}`
      : `Plugin "${d}" is not loaded: the Anthropic Directory ${l}`;
  }
  return "";
}
function qro(e) {
  return (
    e.type === "marketplace-load-failed" &&
    e.reason === "cache-miss" &&
    e.marketplace === mo &&
    e.directoryBlockedBy === void 0
  );
}
var Yro = `Run /reload-plugins, or: claude plugin marketplace update ${mo}`;
function e6o(e) {
  if (
    e.type === "marketplace-not-found" &&
    e.marketplace !== mo &&
    l0(e.marketplace) &&
    e.registrationHidden !== void 0
  ) {
    let n = pWa(e.marketplace);
    return n === null
      ? "Remove that entry from known_marketplaces.json, then uninstall this plugin if it is still listed"
      : `Remove it: ${n}`;
  }
  return;
}
function wTa(e) {
  return (
    {
      hybrid_session:
        "/plugin \u2192 Marketplaces shows what you can add instead. Your administrator can't turn the Anthropic Directory on.",
      managed_setting:
        "Your administrator turned it off with disablePluginDirectory in managed settings.",
      allowlist:
        "Your administrator's marketplace allowlist (strictKnownMarketplaces) does not include the Anthropic Directory.",
      blocklist: "Your administrator listed it in blockedMarketplaces in managed settings.",
      policy_limit: "Your organization's policy does not allow it.",
    }[e] ?? ""
  );
}
function aXs(e) {
  if (e.directoryDisabledByOrganization) {
    if (li() !== null) return "hybrid_session";
    return "managed_setting";
  }
  if (e.marketplace !== mo || e.sourceUnverifiable) return null;
  return e.blockedByBlocklist ? "blocklist" : "allowlist";
}
function Xro(e, n) {
  {
    let i = wTa(n),
      r =
        e === void 0
          ? "The Anthropic Directory is blocked by your organization"
          : `Plugin "${nt(e)}" is not loaded: the Anthropic Directory is blocked by your organization`;
    return i === "" ? r : `${r}. ${i}`;
  }
  return "";
}
var t6o = "(not recorded)",
  ee = {
    "path-not-found": !1,
    "path-traversal": !1,
    "mcp-config-invalid": !1,
    "lsp-config-invalid": !1,
    "hook-load-failed": !1,
    "component-load-failed": !1,
    "mcpb-download-failed": !1,
    "mcpb-extract-failed": !1,
    "mcpb-invalid-manifest": !1,
    "lsp-server-start-failed": !1,
    "lsp-server-crashed": !1,
    "lsp-request-timeout": !1,
    "lsp-request-failed": !1,
    "plugin-not-installed": !1,
    "marketplace-blocked-by-policy": !1,
    "autoupdate-blocked-by-pinner": !1,
    "autoupdate-deferred-entry-helper": !1,
    "autoupdate-disabled-by-policy": !1,
    "autoupdate-blocked-by-engine-range": !1,
    "engine-range-unsatisfied": !1,
    "plugin-cache-miss": !0,
    "generic-error": !0,
    "manifest-parse-error": !0,
    "manifest-validation-error": !0,
    "marketplace-not-found": !0,
    "marketplace-load-failed": !0,
    "plugin-not-found": !0,
    "git-auth-failed": !0,
    "plugin-repository-refused": !0,
    "git-timeout": !0,
    "network-error": !0,
    "dependency-unsatisfied": !0,
    "dependency-version-unsatisfied": !0,
  };
function lIn(e) {
  return e.type === "generic-error" && e.awaitsFullLoad === !0;
}
function dIn({ errors: e }) {
  let n = new Set();
  for (let i of e)
    if (
      i.type === "plugin-cache-miss" ||
      (i.type === "plugin-not-installed" && i.loadsOnFullLoad === !0)
    )
      n.add(i.source);
  return n;
}
function oFe(e) {
  if (e.type === "path-not-found") return e.plugin === void 0 && e.errno !== void 0;
  if (e.type === "plugin-not-installed")
    return e.seedHasOtherVersion === !0 || e.registryReadFailed === !0 || e.loadsOnFullLoad === !0;
  if (e.type === "generic-error") return e.orphan !== !0 && e.refused !== !0;
  if (e.type === "marketplace-load-failed")
    return (
      e.untrustedReservedName !== !0 &&
      e.nameRefused !== !0 &&
      e.catalogLeavesClone !== !0 &&
      e.directoryBlockedBy === void 0
    );
  if (e.type === "marketplace-not-found")
    return e.registrationHidden === void 0 || e.registrationHidden === "network-location";
  if (e.type === "plugin-not-found")
    return e.removedFromDirectory !== !0 || e.registryReadFailed === !0;
  if (f7(e)) return !1;
  return ee[e.type];
}
function f7(e) {
  return (
    e.type === "engine-range-unsatisfied" ||
    (e.type === "dependency-unsatisfied" && e.needsOtherClaudeCodeVersion === !0)
  );
}
function cie(e) {
  return e.type === "dependency-unsatisfied" || e.type === "dependency-version-unsatisfied";
}
function Jro(e) {
  return (
    e.type === "hook-load-failed" ||
    ((e.type === "path-not-found" || e.type === "path-traversal") && e.component === "hooks")
  );
}
function Aat(e) {
  if ("pluginId" in e && e.pluginId) return e.pluginId;
  if ("plugin" in e && e.plugin) return e.plugin;
  let n = e.source.lastIndexOf("@");
  if (n > 0) return e.source.slice(0, n);
  return;
}
function bTa(e) {
  return (
    e.type === "autoupdate-deferred-entry-helper" ||
    e.type === "autoupdate-disabled-by-policy" ||
    e.type === "autoupdate-blocked-by-engine-range"
  );
}
function B3(e) {
  return !bTa(e) && !f7(e);
}
function kTa(e) {
  return `"${nt(e)}" is loaded from your claude.ai account but meets a marketplace dependency only for other claude.ai plugins`;
}
function Hb(e) {
  return Lo(ne(e));
}
function ne(e) {
  switch (e.type) {
    case "generic-error":
      return yTe(e.error);
    case "path-not-found":
      return e.plugin === void 0
        ? `Path not found: ${Xl(e.path)}${e.errno ? ` (${nt(e.errno)})` : ""}`
        : `Path not found: ${Xl(e.path)} (${nt(e.component)}${e.errno ? `, ${nt(e.errno)}` : ""})`;
    case "path-traversal":
      if (e.reason === woe)
        return `Path not loaded: ${Xl(e.path)} (${nt(e.component)}) \u2014 ${e.reason}`;
      return !e.reason && (e.component === "mcp-servers" || e.component === "lsp-servers")
        ? `Server file not read: ${Xl(e.path)} is absolute or has a ".." part (${nt(e.component)})`
        : `Path escapes plugin directory: ${Xl(e.path)} (${nt(e.component)})${e.reason ? ` \u2014 ${Xl(e.reason)}` : ""}`;
    case "git-auth-failed":
      return `Git authentication failed (${nt(e.authType)}): ${Xl(e.gitUrl)}`;
    case "plugin-repository-refused": {
      let n = e.ofSubmodule
          ? `a repository the plugin includes as a submodule (listed in a .gitmodules file in ${e.repository === void 0 ? "the plugin's repository" : nt(e.repository)} or one of its submodules)`
          : `its repository${e.repository === void 0 ? "" : ` (${nt(e.repository)})`}`,
        i = `Anthropic-managed git refused access to ${n}`,
        r = {
          "not-in-session": `${Ns(n)} isn't one of this session's repositories${e.ofSubmodule ? "" : ", or the marketplace names it wrong"}. If your access and your organization allow it, you can choose that repository when you start a session, or ask Claude to add that repository to this session.`,
          "no-github-connection": `${i} because this session's owner hasn't connected GitHub in Claude, or that connection stopped working. The owner can connect or reconnect GitHub in Claude settings, then start a new session.`,
          other: `${i}. Whoever runs your self-hosted runners can find the reason in this session's debug log, if it was kept.`,
        }[e.reason];
      return `Plugin "${nt(e.plugin)}" couldn't be fetched: ${r}`;
    }
    case "git-timeout":
      return `Git ${nt(e.operation)} timeout: ${Xl(e.gitUrl)}`;
    case "network-error":
      return `Network error: ${Xl(e.url)}${e.details ? ` - ${nt(e.details)}` : ""}`;
    case "manifest-parse-error":
      return `Manifest parse error: ${nt(e.parseError, 500)} (in ${Xl(e.manifestPath)})`;
    case "manifest-validation-error":
      return e.containmentRefused
        ? `Plugin not loaded: its manifest ${Xl(e.manifestPath)} was not read, because ${nt(e.validationErrors.join(", "), 1000)}`
        : `Manifest validation failed: ${nt(e.validationErrors.join(", "), 1000)} (in ${Xl(e.manifestPath)})`;
    case "plugin-not-found":
      if (e.removedFromDirectory)
        return STa(
          e.pluginId,
          e.directoryRenamedTo,
          e.directoryIdentityChanged === !0,
          e.directoryNotInstallableReason,
          e.registryReadFailed === !0,
        );
      return `Plugin ${nt(e.pluginId)} not found in marketplace ${nt(e.marketplace)}`;
    case "marketplace-not-found":
      if (e.registrationHidden !== void 0) {
        let n = `Marketplace ${nt(e.marketplace)} is added but ignored`;
        return e.registrationHiddenReason === void 0
          ? `${n} (see the debug log)`
          : `${n}. ${Ns(GAt(e.registrationHiddenReason))}. ${Ns($$t[e.registrationHidden])}.`;
      }
      return `Marketplace ${nt(e.marketplace)} not found`;
    case "marketplace-load-failed":
      if (e.directoryBlockedBy !== void 0) return Xro(Aat(e) ?? e.source, e.directoryBlockedBy);
      if (qro(e))
        return `Plugin "${nt(Aat(e) ?? e.source)}" is not loaded: the Anthropic Directory's catalog is not on this machine yet.`;
      if (e.nameRefused) return Kro(e.marketplace);
      return `Marketplace ${nt(e.marketplace)} failed to load: ${nt(e.reason)}`;
    case "mcp-config-invalid":
      return `MCP server ${nt(e.serverName)} invalid: ${nt(e.validationError)}`;
    case "hook-load-failed":
      return `Hook load failed: ${nt(e.reason)}`;
    case "component-load-failed":
      return `${nt(e.component)} load failed from ${Xl(e.path)}: ${nt(e.reason)}`;
    case "mcpb-download-failed":
      return `Failed to download MCPB from ${Xl(e.url)}: ${nt(e.reason)}`;
    case "mcpb-extract-failed":
      return `Failed to extract MCPB ${Xl(e.mcpbPath)}: ${nt(e.reason)}`;
    case "mcpb-invalid-manifest":
      return `MCPB manifest invalid at ${Xl(e.mcpbPath)}: ${nt(e.validationError)}`;
    case "lsp-config-invalid":
      return `Plugin "${nt(e.plugin)}" has invalid LSP server config for "${nt(e.serverName)}": ${nt(e.validationError)}`;
    case "lsp-server-start-failed":
      return `Plugin "${nt(e.plugin)}" failed to start LSP server "${nt(e.serverName)}": ${nt(e.reason)}`;
    case "lsp-server-crashed":
      if (e.signal)
        return `Plugin "${nt(e.plugin)}" LSP server "${nt(e.serverName)}" crashed with signal ${e.signal}`;
      return `Plugin "${nt(e.plugin)}" LSP server "${nt(e.serverName)}" crashed with exit code ${e.exitCode ?? "unknown"}`;
    case "lsp-request-timeout":
      return `Plugin "${nt(e.plugin)}" LSP server "${nt(e.serverName)}" timed out on ${nt(e.method)} request after ${e.timeoutMs}ms`;
    case "lsp-request-failed":
      return `Plugin "${nt(e.plugin)}" LSP server "${nt(e.serverName)}" ${nt(e.method)} request failed: ${nt(e.error)}`;
    case "marketplace-blocked-by-policy": {
      let n = aXs(e);
      if (n !== null) return Xro(e.plugin, n);
      if (e.sourceUnverifiable && e.marketplace !== mo)
        return `Marketplace '${nt(e.marketplace)}' is not added on this machine, so your organization's marketplace policy keeps its plugins off`;
      if (e.blockedByBlocklist)
        return `Marketplace '${nt(e.marketplace)}' is blocked by enterprise policy`;
      return `Marketplace '${nt(e.marketplace)}' is not in the allowed marketplace list`;
    }
    case "dependency-unsatisfied": {
      if (e.needsOtherClaudeCodeVersion)
        return `Dependency "${nt(e.dependency)}" needs another Claude Code version`;
      let n = qf("plugin install", e.dependency),
        i =
          e.reason === "not-enabled"
            ? "disabled \u2014 enable it or remove the dependency"
            : `not installed \u2014 ${e.sameNameSyncedPlugin === void 0 ? "" : `${kTa(e.sameNameSyncedPlugin)}; `}${n ? `run \`${n}\`, or ` : ""}check that its marketplace is added`;
      return `Dependency "${nt(e.dependency)}" is ${i}`;
    }
    case "dependency-version-unsatisfied":
      return `Requires "${nt(e.dependency)}" ${nt(e.required)}, installed ${nt(e.installed ?? "version unknown")}`;
    case "plugin-cache-miss":
      if (e.registryReadFailed === !0)
        return `Plugin "${nt(e.plugin)}" is not loaded: installed_plugins.json could not be read, so its install could not be checked \u2014 fix or restore installed_plugins.json in the plugins directory, then run /reload-plugins${e.installedListHeldNote === void 0 ? "" : `. ${e.installedListHeldNote}`}`;
      return `Plugin "${nt(e.plugin)}" not cached at ${Xl(e.installPath)} \u2014 run /reload-plugins to refresh${e.installedListHeldNote === void 0 ? "" : `. ${e.installedListHeldNote}`}`;
    case "plugin-not-installed": {
      let n = qf("plugin install", e.source, "--scope project");
      if (e.installedListHeldNote !== void 0)
        return `Plugin "${nt(e.plugin)}" is enabled in project settings, but whether it is installed could not be checked. ${e.installedListHeldNote}`;
      return `Plugin "${nt(e.plugin)}" is enabled in project settings but isn't installed${n ? ` \u2014 run \`${n}\`` : " \u2014 install it at project scope (from /plugin or claude plugin install)"}`;
    }
    case "autoupdate-deferred-entry-helper":
    case "autoupdate-disabled-by-policy":
      return e.message;
    case "autoupdate-blocked-by-pinner": {
      let n = e.heldAt ? ` at ${Xl(e.heldAt)}` : "",
        i = nt(e.blockedBy.join(", ")),
        r =
          e.disabledPinners.length > 0
            ? ` (note: ${nt(e.disabledPinners.join(", "))} ${e.disabledPinners.length === 1 ? "is" : "are"} currently disabled)`
            : "";
      return `Autoupdate held "${nt(e.plugin)}"${n} \u2014 version constraint from ${i}${r}`;
    }
    case "autoupdate-blocked-by-engine-range":
      return `Autoupdate held "${nt(e.plugin)}"${vTa(e)}`;
    case "engine-range-unsatisfied":
      return `Plugin "${nt(e.plugin)}" not loaded: ${Kce(e.miss)}. ${Jze(e.miss)}`;
  }
}
function vTa(e) {
  let n = e.heldAt ? ` at ${nt(e.heldAt, 100)}` : "",
    i = e.newVersion ? nt(e.newVersion, 100) : "the marketplace's version";
  return `${n} \u2014 ${i} ${Kce(e.miss)}`;
}
var ETa = "The packages it lists are not installed";
function uie(e) {
  return Lo(ie(e));
}
function ie(e) {
  switch (e.type) {
    case "folder-shadowed-by-manifest": {
      let n = v(e.manifestFields);
      return `Default ${nt(e.component)}/ folder is ignored because the manifest sets ${n}`;
    }
    case "mcp-server-suppressed-duplicate": {
      let n = e.duplicateOf.startsWith("plugin:")
        ? `one provided by plugin "${nt(e.duplicateOf.split(":")[1] ?? "?")}"`
        : `already-configured "${nt(e.duplicateOf)}"`;
      return `MCP server "${nt(e.serverName)}" skipped \u2014 same server as ${n}${e.holdsAllowedTools ? ". One of this plugin's hooks needs a skipped server, so its pre-approved tools ask first until the other copy is gone and you restart" : ""}`;
    }
    case "mcpb-needs-config":
      return `Bundled MCP server "${nt(e.serverName)}" was not started: it needs configuration`;
    case "mcp-server-connector-blocked":
      return e.checkFailed
        ? `Could not check MCP server "${nt(e.serverName)}" against your organization's connector settings, so it was not connected`
        : `MCP server "${nt(e.serverName)}" is turned off by your organization's connector settings`;
    case "plugin-renamed":
      return e.renamedTo === null
        ? `Removed from the "${nt(e.marketplace)}" marketplace`
        : `Renamed to "${nt(e.renamedTo)}" in the "${nt(e.marketplace)}" marketplace`;
    case "lsp-extension-conflict": {
      let n = e.activeServer.startsWith("plugin:") ? e.activeServer.split(":")[1] : void 0,
        i = n ? `plugin "${nt(n)}"` : `"${nt(e.activeServer)}"`;
      return `LSP server "${nt(e.serverName)}" is not used for ${nt(e.extension)} files \u2014 ${i} already registered a server for that extension`;
    }
    case "project-scope-suppressed-untrusted":
    case "project-scope-server-stripped":
      return GAt(e.warning);
    case "plugin-agent-setting-deprecated":
      return rXs;
    case "plugin-subagent-status-line-deprecated":
      return `${Vro}.`;
    case "folder-shared-too-widely":
      return `Its ${e.component} folder was not loaded: too many of this project's plugins link to the same folder.`;
    case "skill-folders-share-name": {
      let n = new Intl.ListFormat("en", { type: "conjunction" }).format([
          ...e.folders.slice(0, 3).map((r) => `"${nt(r, 100)}"`),
          ...(e.folders.length > 3 ? [`${e.folders.length - 3} more`] : []),
        ]),
        i =
          e.otherNames > 0
            ? ` The same holds for ${e.otherNames} more of this plugin's skill names.`
            : "";
      return `Skill folders ${n} share the name ${nt(e.name, 100)}, so Claude and the / menu see only one of them. Rename the folders so they differ in a letter a-z or a digit 0-9.${i}`;
    }
    case "broken-wikilink":
      return `${nt(e.raw)} in ${Xl(e.filePath)}:${e.line} doesn't resolve to a skill`;
    case "synced-plugin-shadowed":
      return `"${nt(e.source)}" from claude.ai not loaded \u2014 "${nt(e.shadowedBy)}" on this machine has the same name and takes precedence`;
    case "hooks-left-out-by-name":
      return `Its hooks.json hooks do not run. "${nt(e.heldBy)}" holds the same plugin name and comes first`;
    case "hooks-module-left-out-by-name":
      return `Its hooks module does not load. "${nt(e.heldBy)}" holds the same plugin name and comes first`;
    case "hooks-passed-over": {
      let n = e.patterns.map((r) => nt(r)).join(", "),
        i = (e.reopened ?? []).map(
          (r) => `. ${nt(r.plugin)} may reopen ` + r.patterns.map((a) => nt(a)).join(", "),
        );
      return (
        `Its hooks on ${n} do not run here: where an organization manages Claude Code, these events pass over the plugins you install${i.length > 0 ? ", unless one reopens them" : ""}` +
        i.join("")
      );
    }
    case "hooks-module-not-running":
      return (
        `Its hooks module ${e.cause === "failed" ? "did not load" : "is not running"}: ` +
        nt(e.reason)
      );
    case "managed-hooks-restricted":
      return `"${nt(e.source)}" loads because its sync attribution matches a plugin your organization's managed settings turn on, but any hooks it ships are NOT running \u2014 allowManagedHooksOnly runs hooks only from plugins installed under managed settings' exact plugin@marketplace id`;
    case "managed-plugin-disabled-by-settings":
      return `"${nt(e.source)}" is disabled by your settings, though its sync attribution matches a plugin your organization's managed settings turn on \u2014 if this copy is the org's delivery, that plugin is not running`;
    case "ineffective-disable":
      return `Disabled in ~/.claude/settings.json but still loads \u2014 ${i0(e.overriddenBy)} settings enable it, which overrides your user setting`;
    case "version-list-not-enabled":
      return "Not enabled because its enabledPlugins entry is a version list. Only the value true turns on a marketplace plugin";
    case "dependencies-refused":
      return `The packages it lists were not installed, because ${nt(qe(e.reason, ";"))}`;
    case "dependencies-not-installed": {
      let n = qf("plugin update", e.source);
      return `${ETa}. ${n ? `Run \`${n}\` to install them` : "Update it from /plugin to install them"}`;
    }
    case "engine-range-invalid":
      return e.statedText === void 0
        ? "Its Claude Code range isn't text, so it's ignored"
        : `Its Claude Code range "${iYr(e.statedText)}" isn't a version range, so it's ignored`;
    case "engine-range-exempt":
      return `It ${Kce(e.miss)}. It loads anyway, because it's read from a local folder`;
    case "manifest-field-ignored":
      return `${v(e.fields)} in plugin.json ${e.fields.length === 1 ? "is" : "are"} malformed and ignored. Earlier versions of Claude Code refused this plugin`;
  }
}
function cIn(e) {
  return Lo(se(e));
}
function se(e) {
  switch (e.type) {
    case "folder-shadowed-by-manifest": {
      let n = v(e.manifestFields);
      if (e.manifestFields.length === 1)
        return `Remove ${n} from .claude-plugin/plugin.json (or SKILL.md frontmatter) to auto-load the folder, or add the folder's files to the ${n} list if you want both`;
      return `Remove ${n} from .claude-plugin/plugin.json (or SKILL.md frontmatter) to auto-load the folder`;
    }
    case "project-scope-suppressed-untrusted":
      return "If this workspace is not trusted yet, accept the trust dialog, then run /reload-plugins. If it is, restart Claude Code in the folder that holds that .claude folder.";
    case "project-scope-server-stripped":
      return "Monitors from project @skills-dir plugins are not supported \u2014 install the plugin at user scope instead.";
    case "plugin-agent-setting-deprecated":
      return "To keep this plugin's agent as the default, set `agent` in your own settings or pass --agent.";
    case "plugin-subagent-status-line-deprecated":
      return "Update the plugin once its author moves this to a mod.";
    case "folder-shared-too-widely":
      return "Keep the folder in one plugin and remove the other links to it.";
    case "skill-folders-share-name":
      return 'If you installed the plugin, tell its author. In a skill name, "-" replaces every character of the folder name other than a-z, A-Z, 0-9, and "_".';
    case "broken-wikilink":
      return e.reason === "invalid"
        ? "Wikilink names may use letters, digits, dash, underscore \u2014 rename the link"
        : `Create one of: ${e.tried.map((n) => Xl(n)).join(" or ")}, or fix the link spelling`;
    case "mcp-server-suppressed-duplicate": {
      if (e.duplicateOf.startsWith("plugin:")) {
        let n = e.duplicateOf.split(":")[1] ?? "the other plugin";
        return `Disable plugin "${nt(n)}" if you want this plugin's version instead`;
      }
      return `Remove "${nt(e.duplicateOf)}" from your MCP config if you want the plugin's version instead`;
    }
    case "mcpb-needs-config":
      return `Open "${nt(e.plugin)}" in the Installed tab and choose Configure`;
    case "mcp-server-connector-blocked":
      return e.checkFailed
        ? "If this continues, the plugin's entry for this server may be what the check cannot read"
        : "An organization admin can change this in the claude.ai connector settings. Then start a new session";
    case "lsp-extension-conflict": {
      let n = e.activeServer.startsWith("plugin:")
        ? (e.activeServer.split(":")[1] ?? "the other plugin")
        : e.activeServer;
      if (n === e.plugin)
        return `Plugin "${nt(e.plugin)}" declares two LSP servers for ${nt(e.extension)} \u2014 remove or reorder "${nt(e.serverName)}" in its lspServers config`;
      return `Disable plugin "${nt(n)}" to use this plugin's LSP server for ${nt(e.extension)} files, or disable "${nt(e.plugin)}" to silence this warning`;
    }
    case "synced-plugin-shadowed": {
      if (e.source.endsWith("@inline"))
        return `To use the claude.ai copy instead, disable or remove "${nt(e.shadowedBy)}"`;
      let n = qf("plugin enable", e.source);
      return `To use the claude.ai copy instead, ${n ? `run \`${n}\`` : "enable it from /plugin"}, then disable or remove "${nt(e.shadowedBy)}"`;
    }
    case "hooks-left-out-by-name":
      return S("One plugin per name runs hooks.json hooks, so this copy's run", e.heldBy);
    case "hooks-module-left-out-by-name":
      return S("One plugin per name loads a hooks module, so this copy's loads", e.heldBy);
    case "hooks-passed-over":
      return `Only a plugin that counts as your organization's own runs hooks on these events${e.reopened ? ", or one it lets through" : ""}. An administrator sets that up in managed settings`;
    case "hooks-module-not-running":
      return e.cause === "off" ? "" : "Update or fix the plugin, then run /reload-plugins";
    case "managed-hooks-restricted":
      return "If this plugin is org-mandated and its hooks are required, ask your administrator to install it under the exact plugin@marketplace id managed settings name; if you did not expect this copy, remove its directory";
    case "managed-plugin-disabled-by-settings": {
      let n = qf("plugin enable", e.source);
      return `To run it, ${n ? `run \`${n}\`` : "enable it from /plugin"}; if you did not expect this copy, remove its directory`;
    }
    case "plugin-renamed":
      return e.renamedTo === null
        ? `Remove "${nt(e.source)}" from enabledPlugins if you still see this on the next start`
        : `If you still see this on the next start, update enabledPlugins to use "${nt(e.renamedTo)}@${nt(e.marketplace)}" (managed settings are not rewritten automatically)`;
    case "dependencies-refused":
      return "If it needs those packages, parts of it may not work. Updating or reinstalling this version of the plugin will not install them while that is still true";
    case "dependencies-not-installed":
      return "If it needs those packages, parts of it may not work";
    case "version-list-not-enabled":
      return `Change its entry to "${nt(e.source)}": true in the settings file that holds the list. If that is managed settings, contact your administrator`;
    case "engine-range-invalid":
      return 'If you maintain this plugin, set engines["claude-code"] to a range such as ">=2.1.0"';
    case "engine-range-exempt":
      return "With this range, an installed copy would not load here";
    case "manifest-field-ignored":
      return "If you did not expect this plugin to run, disable it from /plugin, unless your organization requires it. If you maintain it, run `claude plugin validate <path>` to see the fault";
    case "ineffective-disable":
      switch (e.overriddenBy) {
        case "projectSettings":
          return `Set "enabledPlugins": {"${nt(e.source)}": false} in .claude/settings.local.json instead \u2014 project settings override ~/.claude/settings.json`;
        case "localSettings":
          return "Change it to false in .claude/settings.local.json \u2014 that file currently enables it";
        case "flagSettings":
          return `Remove "${nt(e.source)}" from the --settings value \u2014 that flag overrides all settings files`;
        case "policySettings":
          return "Managed policy can't be overridden locally \u2014 contact your administrator";
        case "userSettings":
          return "";
      }
  }
}
function v(e) {
  return e.map((n) => `"${n}"`).join(" and ");
}
import { basename as F, isAbsolute as le, join as p, relative as ue, sep as de } from "path";
import { resolve as re } from "path";
function KPe(e) {
  let n = re(e).normalize("NFC");
  return E() === "windows" ? n.toLowerCase() : n;
}
function lXs(e, n, i, r) {
  let a = new Map();
  if (Buffer.byteLength(n) > i) return (t(`Ignoring ${e}: larger than the size cap`), a);
  let d;
  try {
    d = te(n);
  } catch {
    return (t(`Ignoring ${e}: not valid JSON`), a);
  }
  if (typeof d !== "object" || d === null || Array.isArray(d))
    return (t(`Ignoring ${e}: not a JSON object`), a);
  for (let [l, g] of Object.entries(d)) {
    let m = r(g);
    if (m !== void 0) a.set(KPe(l), m);
  }
  return a;
}
var Qro = ".meta.json",
  U$t = "server_plugin_id",
  n6o = "marketplace_name",
  dYr = "installation_preference",
  cYr = "marketplace_kind",
  k = "gives_way_to_official_install",
  P = "directory_manifest_name",
  M = new RegExp(`^(?!\\s)(?![\\s\\S]*\\s$)[^@${Eb}]{1,128}$`, "u");
function TTa(e) {
  return M.test(e);
}
var dXs = /^plugin_(?:staging_|local_)?[A-Za-z0-9]{1,64}$/;
function Fge(e) {
  return dXs.test(e);
}
var oe = f(() =>
    u({
      [U$t]: o()
        .regex(dXs)
        .optional()
        .catch(void 0),
      [n6o]: o()
        .regex(M)
        .optional()
        .catch(void 0),
      [dYr]: aYr()
        .optional()
        .catch(void 0),
      [cYr]: lYr()
        .optional()
        .catch(void 0),
      [k]: x(!0)
        .optional()
        .catch(void 0),
      [P]: o()
        .optional()
        .catch(void 0),
    }),
  ),
  ATa = 4096;
async function Zro(e) {
  let n = e + Qro,
    i = !1,
    r = await kp(n, ATa, () => {
      i = !0;
    });
  if (r === null) return i ? { unread: !0 } : {};
  let a;
  try {
    a = te(r);
  } catch {
    return (t(`Ignoring plugin attribution sidecar at ${n}: not valid JSON`), { unread: !0 });
  }
  return w(a, `sidecar at ${n}`, !1);
}
function w(e, n, i) {
  let r = oe().safeParse(e);
  if (!r.success) return (t(`Ignoring plugin attribution ${n}: not a JSON object`), { unread: !0 });
  let a = {},
    d = r.data[U$t];
  if (typeof d === "string" && Fge(d)) a.serverPluginId = d;
  let l = r.data[n6o];
  if (typeof l === "string" && TTa(l)) a.marketplaceName = l;
  let g = sXs(r.data[dYr]);
  if (g !== void 0) a.installationPreference = g;
  let m = iXs(r.data[cYr]);
  if (m !== void 0) {
    if (((a.marketplaceKind = m), i)) a.hostMarketplaceKind = m;
  }
  if (i && r.data[k]) a.givesWayToOfficialInstall = !0;
  let b = r.data[P];
  if (i && b !== void 0 && X_e(b)) a.directoryManifestName = b;
  if (typeof e === "object" && e !== null) {
    for (let [h, K] of [
      [U$t, a.serverPluginId],
      [n6o, a.marketplaceName],
      [dYr, a.installationPreference],
      [cYr, a.marketplaceKind],
      [k, a.givesWayToOfficialInstall],
      [P, a.directoryManifestName],
    ])
      if (h in e && K === void 0) {
        if (
          (t(
            !i && (h === k || h === P)
              ? `Ignoring plugin attribution field (${n}): ${h} is accepted only in a CLAUDE_CODE_PLUGIN_ATTRIBUTION entry, not in a sidecar`
              : `Ignoring plugin attribution field (${n}): invalid ${h}`,
          ),
          h === n6o)
        )
          a.unread = !0;
      }
  }
  return a;
}
var ae = 65536;
function CTa(e) {
  let n = s.CLAUDE_CODE_PLUGIN_ATTRIBUTION;
  if (n === void 0) return;
  return lXs("CLAUDE_CODE_PLUGIN_ATTRIBUTION", n, ae, (i) =>
    w(i, "CLAUDE_CODE_PLUGIN_ATTRIBUTION entry", !0),
  ).get(KPe(e));
}
async function uYr(e) {
  return CTa(e) ?? (await Zro(e));
}
var j3 = "manifest.json",
  eso = ".marketplaces.json",
  ce = /^[A-Za-z0-9_-]{1,128}$/;
function v9e(e) {
  return ce.test(e);
}
var _ = ".marketplace-";
function RTa(e) {
  if (!v9e(e)) throw Error("claude.ai marketplace id is not a tagged id");
  return `${_}${e}.json`;
}
function Bcd(e) {
  return e.startsWith(_) && e.endsWith(".json") && v9e(e.slice(_.length, -5));
}
var jcd = ".last-complete-round";
function cXs(e, n = { pid: process.pid, procStart: void 0 }) {
  return `${n.pid}:${n.procStart ?? ""}/${e}`;
}
function uIn(e) {
  let n = e.indexOf("/");
  if (n === -1) return { name: e, ownerPid: void 0, ownerProcStart: void 0 };
  let i = e.slice(0, n),
    r = i.indexOf(":"),
    a = r === -1 ? i : i.slice(0, r),
    d = r === -1 ? "" : i.slice(r + 1),
    l = Number(a);
  return {
    name: e.slice(n + 1),
    ownerPid: Number.isInteger(l) && l > 0 ? l : void 0,
    ownerProcStart: d || void 0,
  };
}
class etn extends Error {
  constructor() {
    super("synced item name is a legacy alias of a reserved path");
    this.name = "LegacyReservedSpellingError";
  }
}
var Cne = "synced",
  fIn = ".trash",
  eve = ".staging",
  C = "unbound",
  pe = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
function ttn(e) {
  return pe.test(e);
}
function tso(e, n) {
  return `${e.toLowerCase()}_${n?.toLowerCase() ?? C}`;
}
function N(e) {
  let [n, i, ...r] = e.split("_");
  if (r.length > 0 || n === void 0 || i === void 0 || !ttn(n) || !(i === C || ttn(i))) return null;
  return { org: n, account: i };
}
function B$t(e) {
  return N(e) !== null;
}
function ntn(e) {
  return N(e)?.org ?? null;
}
var ge = ".bucket-";
function uXs(e, n) {
  return p(e, `${ge}${n}`);
}
function Wcd(e) {
  let n = N(e);
  if (n === null) return null;
  return n.account === C ? "<org>_unbound" : "<org>_<account>";
}
var B = /~g(?:[2-9]|[1-9]\d+)$/;
function rFe(e) {
  return e.replace(B, "");
}
function nso(e) {
  return Cp(e, ". ");
}
function G(e) {
  let n = nso(e.replace(/[<>:"|?*\\/]/g, "_"));
  if (!n) throw Error("synced item name resolves to sync root");
  return n;
}
function fe(e, n) {
  let i = p(n, e),
    r = ue(n, i);
  if (!r || le(r) || r === ".." || r.startsWith(`..${de}`))
    throw Error("synced item name escapes the sync root");
  return i;
}
function Vu(e) {
  return XOd(
    e.replace(/[\u200c-\u200f\u202a-\u202e\u206a-\u206f\ufeff]/g, "").replace(/\u1e9e/g, "\xDF"),
  )
    .toUpperCase()
    .toLowerCase();
}
var xTa = /^[!-~]+$/,
  me = 32,
  fYr = 512,
  he = 16777216,
  ye;
function op(e) {
  if (xTa.test(e)) return e.toLowerCase();
  if (e.length < me || e.length > fYr) return O(e);
  let n = (ye ??= _W(
      new Nd({ max: 8192, maxSize: he, sizeCalculation: (r, a) => a.length + r.length }),
    )),
    i = n.get(e);
  if (i === void 0) (i = O(e)), n.set(OE(e), i);
  return i;
}
function O(e) {
  return Vu(
    Ff(Dw(e))
      .replace(/[\p{Z}\p{Cc}\p{Cf}\p{Default_Ignorable_Code_Point}\u2800]/gu, "")
      .replace(/[\p{Pd}\u2212]/gu, "-")
      .replace(/[\ua789\u2236\u0589\u05c3\u02d0]/g, ":"),
  );
}
function tve(e) {
  return Aa(e).startsWith(".");
}
function PTa(e) {
  return Aa(e) === ".git";
}
function Rne(e) {
  return Vu(nso(e)) === Cne;
}
function $ge(e, n) {
  let i = G(e);
  if (ho(i) !== i) throw Error("synced item name contains display-hazard characters");
  if (tve(i)) throw Error("synced item name resolves to reserved path");
  if (Vu(i).endsWith(Qro)) throw Error("synced item name resolves to reserved path");
  if (B.test(Vu(i))) throw Error("synced item name resolves to reserved path");
  if (B$t(Vu(i))) throw Error("synced item name resolves to reserved path");
  return pIn(e, n);
}
function OTa(e, n, i) {
  let r = $ge(e, i);
  return n <= 1 ? r : p(i, `${F(r)}~g${n}`);
}
function pIn(e, n) {
  let i = G(e),
    r = Vu(Aa(i));
  if (r === j3 || r === eve) {
    let a = i.toLowerCase();
    if (a === j3 || a === eve) throw Error("synced item name resolves to reserved path");
    throw new etn();
  }
  if (U(r)) {
    if (U(i.toLowerCase())) throw Error("synced item name resolves to reserved path");
    throw new etn();
  }
  return fe(i, n);
}
function U(e) {
  let n = Cp(qe(e, "."), " ");
  return /~\d/.test(e) || p$n.test(n);
}
function pYr(e, n) {
  let i;
  try {
    let l = JSON.parse(e);
    i = De(l) ? l : void 0;
  } catch {
    return "claim-all";
  }
  if (!Array.isArray(i?.skills)) return "claim-all";
  if (i.staleDirs !== void 0 && !Array.isArray(i.staleDirs)) return "claim-all";
  if (i.pendingClaims !== void 0 && !Array.isArray(i.pendingClaims)) return "claim-all";
  let r = new Set(),
    a = i.skills.flatMap((l) => (De(l) && typeof l.name === "string" ? [l.name] : [])),
    d = (i.pendingClaims ?? []).flatMap((l) => (typeof l === "string" ? [uIn(l).name] : []));
  for (let l of [a, i.staleDirs, d])
    if (Array.isArray(l)) {
      for (let g of l) if (typeof g === "string") for (let m of ke(g, n)) r.add(m);
    }
  return r;
}
function ke(e, n) {
  let i = [oso(e)];
  try {
    i.push(oso(F(pIn(e, n))));
  } catch {}
  return i;
}
function oso(e) {
  return Vu(Aa(e));
}
var RK = p("skills", Cne),
  j$t = p("skills", fIn),
  mYr = p("skills", eve),
  Gcd = p(RK, eve),
  WN = p("plugins", Cne),
  Qze = p("plugins", fIn),
  zcd = p(WN, eve);
export {
  Kro,
  oYr,
  rYr,
  sYr,
  hTa,
  gTa,
  yTa,
  $$t,
  iYr,
  Kce,
  Jze,
  _Ta,
  rXs,
  $cd,
  Vro,
  Ucd,
  aYr,
  sXs,
  lYr,
  iXs,
  STa,
  qro,
  Yro,
  e6o,
  wTa,
  aXs,
  Xro,
  t6o,
  lIn,
  dIn,
  oFe,
  f7,
  cie,
  Jro,
  Aat,
  bTa,
  B3,
  kTa,
  Hb,
  vTa,
  ETa,
  uie,
  cIn,
  KPe,
  lXs,
  Qro,
  U$t,
  n6o,
  dYr,
  cYr,
  TTa,
  dXs,
  Fge,
  ATa,
  Zro,
  CTa,
  uYr,
  j3,
  eso,
  v9e,
  RTa,
  Bcd,
  jcd,
  cXs,
  uIn,
  etn,
  Cne,
  fIn,
  eve,
  ttn,
  tso,
  B$t,
  ntn,
  uXs,
  Wcd,
  rFe,
  nso,
  Vu,
  xTa,
  fYr,
  op,
  tve,
  PTa,
  Rne,
  $ge,
  OTa,
  pIn,
  pYr,
  oso,
  RK,
  j$t,
  mYr,
  Gcd,
  WN,
  Qze,
  zcd,
};
