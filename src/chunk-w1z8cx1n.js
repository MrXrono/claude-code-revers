// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import {
  Id,
  TKs,
  yxe,
  z1o,
  AKs,
  oWr,
  tD,
  wXt,
  gK,
  dQn,
  Y1o,
  wse,
  cWr,
  Z1o,
  est,
  IHt,
  _Wr,
  SWr,
  Me,
} from "/$bunfs/root/chunk-ng8177a5.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { GAr } from "/$bunfs/root/chunk-dma8djsb.js";
import { OG } from "/$bunfs/root/chunk-1e2y0v42.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var B = f(() => u({ egress_probe: o().refine((s) => s !== "not-run") }));
async function D(s, b) {
  let { exe: n, prependArgs: w } = gK(),
    i = Math.floor(s),
    l = Date.now(),
    {
      exitCode: x,
      timedOut: g,
      stdout: e,
      stderr: S,
      error: h,
    } = await At(
      n,
      [
        ...w,
        "wfp",
        "verify",
        "--target",
        "127.0.0.1:9",
        ...(b ? ["--allow-loopback"] : []),
        "--write-restricted-token",
      ],
      { timeout: i, stdin: "ignore", cwd: OG(), maxBuffer: 1e5 },
    ),
    p = Math.max(0, Date.now() - l),
    _ = Math.max(1, Math.round(p / 1000));
  t(
    `[sandbox] starting the sandbox account: ${g ? "stopped at the time limit" : `exit ${x ?? "none"}`} after ${_}s (limit ${s} ms): ${S || e || h || (x === void 0 && !g ? "srt-win never ran, or something other than the limit ended it" : "no output")}`,
  );
  let k = { duration_ms: p, exit_code: x ?? -1 };
  if (B().safeParse(tt(e, !1)).success)
    return (c("sandbox_windows_first_start", k), { outcome: "started", seconds: _ });
  let r = g ? "timed_out" : "not_started";
  return (a("sandbox_windows_first_start", r, k), { outcome: r, seconds: _ });
}
var Xir =
  "Setting up the Windows sandbox. Approve the administrator prompt if Windows shows one. After that, set-up can take a few minutes.";
class N {
  inFlight = void 0;
  run(s) {
    return (
      (this.inFlight ??= s().finally(() => {
        this.inFlight = void 0;
      })),
      this.inFlight
    );
  }
}
var E = new W(() => new N());
function Jir(s, b = () => {}, n = 1 / 0) {
  return E.of(s).run(() => M(b, n));
}
async function M(s, b) {
  let n = [],
    w = gK(),
    i = Z1o(),
    l = await yxe({ srtWin: w }).catch(() => {
      return;
    }),
    x = l !== void 0 && l.user.provisioned && l.wfp.state !== "absent" && l.wfp.allowLoopback !== i,
    g = GAr(l?.user);
  if (
    g !== void 0 &&
    l?.user.provisioned &&
    l.user.credPresent &&
    oWr(l.user) === void 0 &&
    (l.wfp.state === "installed" || l.wfp.state === "cannot-read") &&
    !x
  ) {
    let e = await Me.checkDependenciesAsync().catch(() => {
      return;
    });
    if (e?.errors.length === 1 && e.errors[0] === g)
      return (
        a("sandbox_windows_install", "secondary_logon_unusable"),
        {
          status: "partial",
          message: `Set-up changed nothing. Run it again once this is fixed: ${g}`,
        }
      );
  }
  if (x)
    n.push(
      `The sandbox on this machine was set up with local connections ${i ? "off" : "on"}, and sandbox.network.allowLocalBinding asks for them ${i ? "on" : "off"}: this set-up replaces its network filters.`,
    );
  if (i)
    n.push(
      `Local connections are on (sandbox.network.allowLocalBinding). ${TKs} To keep sandboxed commands off local ports, remove that setting and run /sandbox install again.`,
    );
  for (let e of n) s(e);
  try {
    let e = await AKs({
      sandboxUser: wXt,
      allowLoopback: i,
      force: x,
      onProfileGrantStart: (r) =>
        s(
          `${r.replace(/\s*Skip with[\s\S]*$/, "")} ${F} This needs no further elevation and can take a few minutes. ${Y1o()}`,
        ),
      onProfileGrantProgress: s,
      srtWin: w,
    });
    if (e.cancelled) {
      if (e.user.provisioned && e.user.credPresent) {
        let r = GAr(e.user);
        if (r === void 0 && est().source === "managed" && IHt()) {
          Me.invalidateDependencyCache();
          let v = await L(e.user);
          if ((await Me.checkDependenciesAsync(), v !== null)) return v;
          return (
            c("sandbox_windows_install"),
            {
              status: "ok",
              message:
                "Install was cancelled at the elevation prompt, but the sandbox user is already provisioned \u2014 the sandbox TLS inspection CA is now set up and trusted for the sandbox user." +
                " Network filters can't be verified from a non-elevated process; if sandboxing doesn't start, run /sandbox install again and approve the elevation prompt." +
                A(),
            }
          );
        }
        return (
          a("sandbox_windows_install", "uac_cancelled_provisioned"),
          Me.invalidateDependencyCache(),
          await Me.checkDependenciesAsync(),
          {
            status: "cancelled",
            message: `Install was cancelled at the elevation prompt, but the sandbox user is already provisioned. Network filters can't be verified from a non-elevated process${Me.areSandboxSettingsLockedByPolicy() ? "" : " \u2014 run /sandbox to check the current status"}; if sandboxing doesn't start, run /sandbox install again and approve the elevation prompt. If you don't have administrator rights, ask your administrator to run the sandbox set-up.${r === void 0 ? "" : ` ${r}`}`,
          }
        );
      }
      return (
        a("sandbox_windows_install", "uac_cancelled"),
        {
          status: "cancelled",
          message:
            "Install was cancelled at the elevation prompt. Run /sandbox install again and approve the prompt to set up the sandbox user and network filters. If you don't have administrator rights, ask your administrator to install the network filters.",
        }
      );
    }
    let S =
        e.user.provisioned &&
        e.user.credPresent &&
        (e.wfp.state === "installed" || e.wfp.state === "cannot-read"),
      h = GAr(e.user),
      p;
    if (S && h === void 0 && !(est().source === "managed" && IHt())) {
      await cWr({
        exePath: process.execPath,
        previous: void 0,
        getUserStatus: () => Promise.resolve(e.user),
      });
      let r = Math.min(150000, b - Date.now());
      if (r >= 1e4) p = await D(r, i);
      else a("sandbox_windows_first_start", "no_time_left"), (p = "no_time_left");
    }
    if ((Me.invalidateDependencyCache(), await Me.checkDependenciesAsync(), S)) {
      if (h === void 0 && est().source === "managed" && IHt()) {
        let T = await L(e.user);
        if (T !== null) return T;
      }
      let r = e.profileGrant?.applied === !0 ? e.profileGrant.result.unprotected : [];
      if (r.length > 0)
        return (
          a("sandbox_windows_install", "profile_exclusion_unprotected"),
          {
            status: "partial",
            message: `WARNING: the sandbox is installed, but ${r.length} credential store(s) that set-up excludes could not be closed, and sandboxed commands CAN READ ${r.length === 1 ? "it" : "them"}: ${r
              .slice(0, 10)
              .map((T) => `${tD(T.path)} (${dQn(T.reason)})`)
              .join(
                "; ",
              )}${r.length > 10 ? "; \u2026" : ""}. Only the owner of such a path or an administrator can close it; run /sandbox install again afterwards.${C(e.profileGrant)}${y(i, n)}${A()}${h === void 0 ? "" : ` ${h}`}`,
          }
        );
      let v =
        e.wfp.state === "installed"
          ? "Sandbox user and network filters installed"
          : "Sandbox user and network filters installed (filters can't be verified from a non-elevated process)";
      if (h !== void 0)
        return (
          a("sandbox_windows_install", "secondary_logon_unusable"),
          { status: "partial", message: `${v}.${A()}${y(i, n)}${C(e.profileGrant)} ${h}` }
        );
      c("sandbox_windows_install");
      let R = p === void 0 || p === "no_time_left" ? "" : `${p.seconds} ${P(p.seconds, "second")}`,
        I =
          p === void 0
            ? ""
            : {
                started: ` Windows signed in the sandbox user in ${R}.`,
                timed_out: ` The sandbox user had not finished signing in after ${R}. If the sandbox fails to start, restart Claude Code. If it fails again, run /sandbox install again.`,
                not_started:
                  " Claude Code couldn't sign in the sandbox user. It will try again the next time it starts the sandbox, and show the reason if that fails too.",
                no_time_left:
                  " Set-up ran out of time before it could sign in the sandbox user, so the sandbox may fail to start the first time. If it does, restart Claude Code. If it fails again, run /sandbox install again.",
              }[p === "no_time_left" ? p : p.outcome];
      if (Me.isSandboxingEnabled())
        return {
          status: "ok",
          message: `${v} and active.${A()}${y(i, n)}${C(e.profileGrant)}${I}`,
        };
      let O = Me.isSandboxEnabledInSettings()
        ? Me.areSandboxSettingsLockedByPolicy()
          ? "Run `claude sandbox status` in a terminal and check `installed` and `enabled` in its JSON output."
          : "Run /sandbox to check the current status."
        : Me.areSandboxSettingsLockedByPolicy()
          ? "The sandbox is off in your settings, and /sandbox cannot turn it on here, because a --settings file or managed settings control the sandbox settings. Set sandbox.enabled to true in your settings, or ask whoever manages those settings."
          : "Run /sandbox to choose a sandbox mode and turn it on.";
      return { status: "ok", message: `${v}. ${O}${A()}${y(i, n)}${C(e.profileGrant)}${I}` };
    }
    let _ = !e.user.provisioned
      ? "user_not_provisioned"
      : !e.user.credPresent
        ? "cred_not_readable"
        : "wfp_not_installed";
    return (
      a("sandbox_windows_install", _),
      {
        status: "partial",
        message: `Install completed (sandbox user: ${{ user_not_provisioned: "not provisioned", cred_not_readable: "provisioned, credential not readable", wfp_not_installed: "provisioned" }[_]}, filters: ${e.wfp.state}). Run /sandbox install again to retry.`,
      }
    );
  } catch (e) {
    Me.invalidateDependencyCache();
    let S = d(e);
    t(`/sandbox install failed: ${S}`, { level: "error" });
    let h = wse(S, { omitCcRemedy: !0 }).replace(/\.$/, "");
    if (e instanceof Id && e.code === "install_timeout")
      return (
        a("sandbox_windows_install", "uac_timeout"),
        {
          status: "error",
          message: `The install timed out after 2 minutes: ${h}. If an elevation prompt was showing, run /sandbox install again and respond to the prompt. If no prompt appeared, the installer may be blocked on this machine${Me.areSandboxSettingsLockedByPolicy() ? "" : " \u2014 run /sandbox to check the current status"}.`,
        }
      );
    if (e instanceof Id && e.code === "profile_grant_blocked_by_session")
      return (
        await Me.checkDependenciesAsync(),
        a("sandbox_windows_install", "profile_grant_blocked"),
        {
          status: "partial",
          message:
            "The sandbox account and network filters are installed, but the read access to your user profile was left as it was: it is changed only while no sandboxed session or command is running on this machine, and one is (another Claude Code window, or this one if it has run a sandboxed command). Close the sessions that use the sandbox, then run `claude sandbox install` in a terminal, or /sandbox install in a new session." +
            y(i, n),
        }
      );
    if (e instanceof Id && e.code === "profile_operation_in_progress")
      return (
        await Me.checkDependenciesAsync(),
        a("sandbox_windows_install", "profile_operation_in_progress"),
        {
          status: "partial",
          message:
            "The sandbox account and network filters are installed, but the read access to your user profile was left as it was: another sandbox set-up step on this profile is still running (a /sandbox install in another window, or the removal of that access). Wait for it to finish, then run /sandbox install again." +
            y(i, n),
        }
      );
    if (e instanceof Id && e.code === "profile_grant_failed") {
      await Me.checkDependenciesAsync(), a("sandbox_windows_install", "profile_grant_failed");
      let p = e.message.includes("read grant on your user profile did not finish in time"),
        _ =
          /(?:did not finish in time|could not be applied): ([\s\S]*?)(?:\s*No session starts until it is complete[\s\S]*)?$/
            .exec(e.message)?.[1]
            ?.trim(),
        k = p
          ? ""
          : (/^srt-win profile grant exited (?:\d+|null):\s*([\s\S]*)$/
              .exec(_ ?? "")?.[1]
              ?.trim() ??
            _ ??
            ""),
        r = k === "" ? "" : dQn(k);
      return {
        status: "partial",
        message: `The sandbox account and network filters are installed, but the tool directories of your user profile could not be made readable to sandboxed commands: the grant ${p ? "did not finish in time" : "failed"}. Sandboxed commands will not start until that step completes. Run /sandbox install again to retry.${r ? ` (Details: ${r})` : ""}${y(i, n)}`,
      };
    }
    if (e instanceof Id && e.code === "install_config_conflict")
      return (
        a("sandbox_windows_install", "config_conflict"),
        {
          status: "error",
          message:
            "A sandbox network-filter set is already installed with a different configuration: under a different sandbox account name, or with the other setting for local connections (sandbox.network.allowLocalBinding) while its state could not be read. Run /sandbox install again; if it is refused again, close every Claude Code session and run claude sandbox uninstall in a terminal, then run /sandbox install.",
        }
      );
    if (/^srt-win (status|wfp|user)[ :]/.test(S))
      return (
        a("sandbox_windows_install", "status_probe_failed"),
        {
          status: "error",
          message: `The installer ran, but the sandbox status couldn't be read back afterwards: ${h}. ${Me.areSandboxSettingsLockedByPolicy() ? "Restart Claude Code to check again." : "Run /sandbox to check the current status."}`,
        }
      );
    return (
      m("sandbox_windows_install", "install_threw"),
      {
        status: "error",
        message: `Couldn't install the sandbox user and network filters: ${h}. Run /sandbox install again to retry.`,
      }
    );
  }
}
var F =
  "The sandbox account is one per machine: where other people use this machine, their sandboxed commands can read the same tool directories of your profile too.";
function C(s) {
  if (s === void 0) return "";
  if (!s.applied)
    return ` Your user profile was not made readable to sandboxed commands (${s.reason.replace(/\.$/, "")}), so they can read nothing in it; run /sandbox install again, as the user who starts sessions, to apply that.`;
  let { profile: b, granted: n, denied: w, notGranted: i, staleAllow: l } = s.result,
    x =
      l.length > 0
        ? `Credential stores are denied, but ${l.length} path(s) that set-up no longer means to open may still be read through an entry it could not remove: ${l
            .slice(0, 10)
            .map((g) => `${tD(g.path)} (${dQn(g.reason)})`)
            .join(
              "; ",
            )}${l.length > 10 ? "; \u2026" : ""}; a session start tries local paths again.`
        : "The rest of the profile stays unreadable unless added to sandbox.filesystem.allowRead, and credential stores are denied.";
  return ` Sandboxed commands can now read the tool directories of your user profile (${b}), including package-manager configuration that can hold feed tokens (.npmrc, pip.ini, NuGet.Config, Maven settings.xml, gradle.properties, .gitconfig): ${n} folders made readable, ${w} excluded${i.length > 0 ? `, ${i.length} left unreadable because their permissions could not be changed` : ""}. ${x} ${F} ${Y1o()}`;
}
function y(s, b) {
  let n = Me.untilRestart();
  return `${b.map((w) => ` ${w}`).join("")}${n === void 0 ? "" : ` This session started with local connections ${s ? "off" : "on"} and keeps that until it ends, so its sandbox ${n === "refused" ? "cannot run" : "is off"} now. ${n === "refused" ? SWr : _Wr}.`}`;
}
async function L(s) {
  let b = await cWr({
    exePath: process.execPath,
    previous: void 0,
    getUserStatus: () => Promise.resolve(s),
  });
  try {
    await z1o({ status: s, srtWin: gK() });
  } catch (n) {
    let w = d(n);
    t(`/sandbox install: managed sandbox CA step failed: ${w}`, { level: "error" });
    let i = wse(w, { omitCcRemedy: !0, programPermissionAdded: b?.added }).replace(/\.$/, "");
    if (
      n instanceof Id &&
      (n.code === "trust_ca_failed" || n.code === "spawn_failed" || n.code === "srt_win_timeout")
    )
      return (
        a("sandbox_windows_install", "trust_ca_failed"),
        {
          status: "partial",
          message: `The sandbox TLS inspection CA couldn't be trusted for the sandbox user: ${i}. Sandboxed HTTPS won't work \u2014 run /sandbox install again to retry.`,
        }
      );
    return (
      a("sandbox_windows_install", "persistent_ca_failed"),
      {
        status: "partial",
        message: `The sandbox TLS inspection CA couldn't be created: ${i}. Sandboxed HTTPS won't work \u2014 run /sandbox install again to retry.`,
      }
    );
  }
  return null;
}
function A() {
  return IHt() && Me.needsRestartForTlsTerminate()
    ? " Restart Claude Code to enable TLS inspection for this session."
    : "";
}
export { Xir, Jir };
