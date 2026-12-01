// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Ddi, rs } from "/$bunfs/root/chunk-0pz3wppe.js";
import { $rn, iF, hr, Q7o, Z7o } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Zve } from "/$bunfs/root/chunk-zym88kdd.js";
import { ip } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { kse, _xe, bXt, dda, Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { dwo } from "/$bunfs/root/chunk-jzk2c3jt.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var R = 1000,
  P = "tengu_jolly_anchor";
function lwo(t) {
  return t.replace(
    "Run /sandbox install, or see https://code.claude.com/docs/en/sandboxing.",
    "See https://code.claude.com/docs/en/sandboxing.",
  );
}
async function Ejd(t) {
  Bo();
  let o = E(),
    i = Me.isSupportedPlatform(),
    x = Me.isPlatformInEnabledList(),
    d = i && x,
    l = d ? void 0 : !i ? (o === "wsl" ? "wsl1" : "platform") : "excluded_platform",
    c = Me.isSandboxEnabledInSettings(),
    u = Me.passesCheapSandboxGates()
      ? await Me.checkDependenciesAsync()
      : { errors: [], warnings: [] },
    a = Me.isSandboxingEnabled(),
    m = Me.getSandboxUnavailableReason(),
    g = Me.areSandboxSettingsLockedByPolicy(),
    k =
      g ||
      Me.areUnsandboxedCommandsForbiddenByPolicy() ||
      Me.isUnsandboxedFallbackClosedByTrustedTier(),
    p = X(P, { safe: !0 }) ? Ddi(rs()) : void 0,
    y = Me.isAutoAllowBashIfSandboxedEnabled(),
    h = !c ? "disabled" : y ? "auto-allow" : "regular",
    n = hr()?.sandbox,
    b = Me.getConfiguredNetworkAllowances(),
    f = Me.getConfiguredFilesystemGrants(),
    e = [],
    { composes: S } = $rn();
  switch (S) {
    case "tier":
      e.push("helper");
      break;
    case "remoteSlot":
      break;
    case "none":
      break;
    default:
  }
  if ((e.push(...Z7o().sources), !e.includes("hkcu") && Q7o().includes("hkcu"))) e.push("hkcu");
  if (!e.includes("remote") && Zve()) e.push("remote_unknown");
  if (iF()) e.push("unreadable");
  let _ = dda(),
    s =
      t?.lists === !0 &&
      a &&
      o !== "windows" &&
      !ip() &&
      bXt() &&
      _?.asks === !0 &&
      !Me.isOnButNotRunning() &&
      !Me.storedDenyListsMayBeShort()
        ? Me.getConfig()
        : void 0;
  return {
    supported: d,
    ...(l !== void 0 && { unsupported_reason: l }),
    locked: g,
    overrides_locked: k,
    ...(p !== void 0 && { setting_sources: p }),
    policy_origins: e,
    enabled: a,
    enabled_in_settings: c,
    ...(m !== void 0 && { unavailable_reason: lwo(m) }),
    mode: h,
    auto_allow_available: Me.isAutoAllowSupported(),
    no_sandbox_allowed: !_xe(),
    unsandboxed_fallback: Me.areUnsandboxedCommandsAllowed(),
    dependencies: { errors: u.errors.map(lwo), warnings: u.warnings.map(lwo) },
    excluded_commands: Me.getExcludedCommands(),
    restrictions: {
      fs_deny_read: n?.filesystem?.denyRead ?? [],
      fs_allow_read: f.allowRead,
      fs_allow_write: f.allowWrite,
      fs_deny_write: n?.filesystem?.denyWrite ?? [],
      network_allowed_domains: n?.network?.allowedDomains ?? [],
      network_denied_domains: n?.network?.deniedDomains ?? [],
      network_managed: kse(),
      unix_sockets: o === "linux" || o === "wsl" ? [] : (b.allowUnixSockets ?? []),
      allow_all_unix_sockets: b.allowAllUnixSockets === !0,
      ignored_glob_patterns: a ? Me.getLinuxGlobPatternWarnings() : [],
      ignored_unix_sockets: Me.getLinuxIgnoredUnixSockets(),
    },
    ...(s !== void 0 && {
      lists: {
        rows: dwo().flatMap(({ id: w, entries: A }) => {
          let r = C(A);
          return w === "excluded_commands" || r.length === 0
            ? []
            : [{ id: w, entries: r.slice(0, R), total: r.length }];
        }),
        files_confined: s.filesystem.disabled !== !0,
        all_unix_sockets: s.network.allowAllUnixSockets === !0,
        other_hosts: _?.ownProxy
          ? "own_proxy"
          : s.network.strictAllowlist === !0 || kse()
            ? "refused"
            : "by_permission_mode",
      },
    }),
  };
}
export { lwo, Ejd };
