// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, Cl } from "/$bunfs/root/chunk-j1694q4f.js";
import { Rd, In, S, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { PV } from "/$bunfs/root/chunk-53yfcdkr.js";
import { Bp } from "/$bunfs/root/chunk-16659z4r.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { fh } from "/$bunfs/root/chunk-gex1cjhc.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { spawnSync as m } from "child_process";
function C() {
  return {
    loggedTmuxCcDisable: !1,
    loggedWinSshDisable: !1,
    checkedTmuxFocusHint: !1,
    tmuxControlModeProbed: void 0,
    tmuxFocusOptionProbe: void 0,
    gbGateCached: void 0,
    gbGateSource: void 0,
    freshInstallCached: void 0,
    crashAutoOff: !1,
  };
}
var eot = C();
function a() {
  if (!s.TMUX) return !1;
  if (s.TERM_PROGRAM !== "iTerm.app") return !1;
  let e = s.TERM ?? "";
  return !e.startsWith("screen") && !e.startsWith("tmux");
}
function h(e) {
  if (((e.tmuxControlModeProbed = a()), e.tmuxControlModeProbed)) return;
  if (!s.TMUX) return;
  if (s.TERM_PROGRAM) return;
  let n = PV("tmux");
  if (n === null) return;
  let r;
  try {
    r = m(n, ["display-message", "-p", "#{client_control_mode}"], {
      encoding: "utf8",
      timeout: 2000,
      cwd: void 0,
      env: process.env,
      windowsHide: !0,
    });
  } catch {
    return;
  }
  if (r.status !== 0) return;
  e.tmuxControlModeProbed = r.stdout.trim() === "1";
}
function K5e(e = eot) {
  if (e.tmuxControlModeProbed === void 0) h(e);
  return e.tmuxControlModeProbed ?? !1;
}
function o() {
  if (E() !== "windows") return !1;
  return Boolean(s.SSH_CONNECTION || s.SSH_CLIENT || s.SSH_TTY);
}
class d {
  latched = !1;
  mode = void 0;
  persisted = !1;
  upsellImpression = void 0;
  asked = void 0;
  kept = void 0;
  latchFromEnv() {
    if (this.latched) return;
    (this.latched = !0),
      (this.mode = s.CLAUDE_CODE_TUI_TRIAL === "fullscreen" ? "fullscreen" : void 0),
      s.unset("CLAUDE_CODE_TUI_TRIAL");
    let e = s.CLAUDE_CODE_TUI_ASKED;
    (this.asked = e === "fullscreen" || e === "default" ? e : void 0),
      s.unset("CLAUDE_CODE_TUI_ASKED");
  }
}
var g = new W(() => new d());
function pkn() {
  return g.of(F().host);
}
function FUl() {
  pkn().latchFromEnv();
}
function $Ul() {
  let e = pkn();
  e.latchFromEnv();
  let { asked: n } = e;
  return ((e.asked = void 0), n);
}
function i9n() {
  let e = pkn();
  return (e.latchFromEnv(), e.mode);
}
function UUl() {
  pkn().kept ??= { tui: xt().tui };
}
function u() {
  return (pkn().kept ?? xt()).tui;
}
function mkn() {
  return (
    _e().fullscreenAutoDisabled?.version ===
    {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.VERSION
  );
}
function i() {
  return s.CLAUDE_CODE_NO_FLICKER === !1 || s.CLAUDE_CODE_DISABLE_ALTERNATE_SCREEN;
}
var a9n = 3;
function c() {
  try {
    if (Rd()) return !1;
    let e = _e();
    return e.firstStartVersion !== void 0 && (e.fullscreenUpsellSeenCount ?? 0) < a9n;
  } catch {
    return;
  }
}
function x(e) {
  if (e.freshInstallCached !== void 0) return e.freshInstallCached;
  let n = c();
  if (n !== void 0) e.freshInstallCached = n;
  return n ?? !1;
}
function Op(e = eot) {
  if (Bp() === "local-agent") return !1;
  if (s.CLAUDE_CODE_SESSION_KIND === "bg") return !0;
  if (fh()) return !1;
  if (i()) return !1;
  if (s.CLAUDE_CODE_NO_FLICKER === !0) return !0;
  if (e.crashAutoOff) return !1;
  if (K5e(e)) {
    if (!e.loggedTmuxCcDisable)
      (e.loggedTmuxCcDisable = !0),
        t(
          "fullscreen disabled: tmux -CC (iTerm2 integration mode) detected \xB7 set CLAUDE_CODE_NO_FLICKER=1 to override",
        );
    return !1;
  }
  if (o()) {
    if (!e.loggedWinSshDisable)
      (e.loggedWinSshDisable = !0),
        t(
          "fullscreen disabled: Windows over SSH (ConPTY re-rendering) detected \xB7 set CLAUDE_CODE_NO_FLICKER=1 to override",
        );
    return !1;
  }
  switch (u() ?? i9n()) {
    case "fullscreen":
      return !0;
    case "default":
      return !1;
  }
  if (x(e)) return !0;
  if (e.gbGateCached === void 0) {
    let n = In("tengu_pewter_brook", !1);
    (e.gbGateCached = n.value), (e.gbGateSource = n.source);
  }
  return e.gbGateCached;
}
function BUl(e = eot) {
  (e.gbGateCached = void 0), (e.gbGateSource = void 0), (e.freshInstallCached = void 0);
}
function ALt(e = eot) {
  if (fh()) return !1;
  if (i()) return !1;
  if (s.CLAUDE_CODE_NO_FLICKER === !0) return !0;
  if (e.crashAutoOff || mkn()) return !1;
  if (o()) return !1;
  if (K5e(e)) return !1;
  switch (u()) {
    case "fullscreen":
      return !0;
    case "default":
      return !1;
  }
  return !0;
}
function ute(e = eot) {
  if (s.CLAUDE_CODE_SESSION_KIND === "bg") return "bg_forced_on";
  if (fh()) return "sr_auto_off";
  if (i()) return "env_off";
  if (s.CLAUDE_CODE_NO_FLICKER === !0) return "env_on";
  if (e.crashAutoOff) return "crash_auto_off";
  if (K5e(e)) return "tmux_cc_auto_off";
  if (o()) return "win_ssh_auto_off";
  let n = u();
  switch (n ?? i9n()) {
    case "fullscreen":
      return n === "fullscreen" ? "settings_on" : "upsell_trial_on";
    case "default":
      return "settings_off";
  }
  if (e.freshInstallCached ?? c()) return "fresh_install_on";
  return (e.gbGateCached ?? S("tengu_pewter_brook", !1)) ? "gb_on" : "gb_off";
}
function l9n(e) {
  switch (e) {
    case "env_on":
    case "bg_forced_on":
    case "settings_on":
    case "upsell_trial_on":
    case "ant_default":
    case "fresh_install_on":
    case "gb_on":
      return "fullscreen";
    case "env_off":
    case "sr_auto_off":
    case "crash_auto_off":
    case "tmux_cc_auto_off":
    case "win_ssh_auto_off":
    case "settings_off":
    case "gb_off":
      return "default";
  }
}
function P0r(e) {
  return (
    e === "env_off" || e === "sr_auto_off" || e === "tmux_cc_auto_off" || e === "win_ssh_auto_off"
  );
}
function jUl(e = eot) {
  return Rd() && e.gbGateSource === "fallback";
}
function WUl() {
  if (s.CLAUDE_CODE_NO_FLICKER === !0) return "on";
  if (s.CLAUDE_CODE_NO_FLICKER === !1) return "off";
  return;
}
function hL() {
  if (s.CLAUDE_CODE_DISABLE_MOUSE !== void 0) return s.CLAUDE_CODE_DISABLE_MOUSE ? "off" : "full";
  if (s.CLAUDE_CODE_DISABLE_MOUSE_CLICKS !== void 0)
    return s.CLAUDE_CODE_DISABLE_MOUSE_CLICKS ? "scroll" : "full";
  return "full";
}
class _ {
  observed = !1;
  changed = ze();
  subscribe = this.changed.subscribe;
  get hasObserved() {
    return this.observed;
  }
  note() {
    if (this.observed) return;
    (this.observed = !0), this.changed.emit();
  }
}
var f = new W(() => new _());
function sJi() {
  f.of(F().host).note();
}
function V5e() {
  return f.of(F().host).hasObserved;
}
function CLt(e) {
  return f.of(F().host).subscribe(e);
}
function KM(e = eot) {
  return Cl() && Op(e);
}
function b(e) {
  return (
    (e.tmuxFocusOptionProbe ??= At("tmux", ["show", "-gv", "focus-events"], {
      useCwd: !1,
      timeout: 2000,
    }).then(({ stdout: n, code: r }) => (r === 0 ? n.trim() : null))),
    e.tmuxFocusOptionProbe
  );
}
function GUl(e = eot) {
  if (!s.TMUX || a()) return;
  b(e);
}
async function zUl(e = eot) {
  if (!s.TMUX) return null;
  if (K5e(e)) return null;
  if (e.checkedTmuxFocusHint) return null;
  e.checkedTmuxFocusHint = !0;
  let n = await b(e);
  if (n === null || n === "on") return null;
  return "tmux focus-events off \xB7 add 'set -g focus-events on' to ~/.tmux.conf and reattach for focus tracking";
}
function RLt(e) {
  return e === "default" ? "classic" : e;
}
export {
  eot,
  K5e,
  pkn,
  FUl,
  $Ul,
  i9n,
  UUl,
  mkn,
  a9n,
  Op,
  BUl,
  ALt,
  ute,
  l9n,
  P0r,
  jUl,
  WUl,
  hL,
  sJi,
  V5e,
  CLt,
  KM,
  GUl,
  zUl,
  RLt,
};
