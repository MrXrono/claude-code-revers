// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Rza } from "/$bunfs/root/chunk-at5h8wd2.js";
import { t_, bb, lP } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
function Dga() {
  return E() !== "windows";
}
function dNe(e, o, r = "command") {
  {
    let s = o === void 0 ? "claude" : `claude ${o}`;
    return Dga()
      ? `${r === "step" ? "run " : ""}${lP}=${e} ${s}`
      : `set the environment variable ${lP} to ${e}, then run ${s}`;
  }
  return "";
}
var n = se({ settled: void 0, open: !1, foresee: void 0, veto: void 0 }, (e) => {
  (e.veto = void 0), (e.settled = void 0), (e.open = !1), (e.foresee = void 0);
});
function a4() {
  return n.settled ?? { state: "not_asked" };
}
function JKr(e) {
  if (n.settled !== void 0) return;
  if (((n.settled = e), (n.open = !1), e.state === "on")) Rza(!0);
}
function Lga(e) {
  if (n.settled?.state !== "on") return !1;
  return ((n.settled = { state: "refused", why: e }), Rza(!1), !0);
}
function Ctd() {
  n.open = n.settled === void 0;
}
function O5s() {
  return n.open;
}
function ato() {
  return n.settled === void 0 || n.settled.state === "on";
}
function Rtd(e) {
  n.foresee = e;
}
function Hga() {
  try {
    return n.foresee === void 0 || n.settled === void 0 ? "unknown" : n.foresee();
  } catch {
    return "unknown";
  }
  return "unknown";
}
function Nga(e) {
  n.veto = e;
}
function xtd() {
  {
    let e = n.veto?.();
    return e === void 0
      ? void 0
      : `Nothing ran. ${bb} is no longer allowed in this session: ${QKr(e)}. Start a new session to continue.`;
  }
  return;
}
function QKr(e) {
  switch (e) {
    case "bad_value":
      return `${lP} must be 1 to turn it on`;
    case "own_settings":
      return `it has to be turned on in ~/.claude/settings.json (in its env block) or with --settings, because managed settings or ~/.claude.json also set ${lP}`;
    case "admin":
      return "your organization's settings don't allow it";
    case "admin_unread":
      return "Claude Code couldn't read your organization's settings or policy (starting Claude Code again may help)";
    case "credential_changed":
      return "Claude Code checked your organization's policy with a different credential than the one it now uses (starting Claude Code again will check it with this one)";
    case "compliance":
      return "it isn't offered yet to organizations under HIPAA";
    case "runtime":
      return "it needs Claude Code's native build (see code.claude.com/docs/en/setup)";
    case "engine":
      return `this version of Claude Code didn't pass a check that only ${t_} needs (updating Claude Code may help)`;
    case "no_bash":
      return "for now it needs Git for Windows (Bash) on Windows";
    case "entrypoint":
      return "for now it only works in the terminal, with claude -p, and in Agent SDK apps, and not in cloud, remote, or prewarmed sessions";
    case "not_passed":
      return `claude -p and Agent SDK apps get it only when ${lP} is in the env block of --settings (the SDK's settings option)`;
    case "turned_off":
      return `${lP} has an off value in the environment, in ~/.claude/settings.json, or in ~/.claude.json, which overrides --settings`;
    case "unprefixed_tools":
      return "CLAUDE_AGENT_SDK_MCP_NO_PREFIX is set, so the app's own tools could take the names of the functions that scripts use";
    case "provider_moved":
      return "requests moved from a cloud provider to the Anthropic API after the start, so your organization's policy wasn't checked";
    case "unattended":
      return "for now it doesn't work in background jobs, in teammates' panes or with Remote Control";
    case "no_setup":
      return "Claude Code skipped the start-up steps that check for it (it skips them while IS_DEMO is set)";
    case "tools":
      return "this launch's tool options (--restricted, --tools, --disallowedTools or a deny rule) leave it out";
    case "credentials":
      return "for now it doesn't work with an API key helper, ANTHROPIC_AUTH_TOKEN or custom auth headers on the Anthropic API";
    case "provider":
      return "it isn't offered yet through a gateway or proxy, or with Claude for Government";
    case "model":
      return "for now it only works with Opus 5.5, Sonnet 5.5 and later models";
    case "gate":
      return "Anthropic has turned it off for now (updating Claude Code, or starting it again later, may help)";
    case "declined":
      return "you chose not to turn it on";
    case "unsaved":
      return "Claude Code couldn't save your answer in ~/.claude.json";
  }
  return "";
}
function ZKr(e) {
  if (e === "declined")
    return `${bb} is off for this session, as you chose. To stop being asked, remove ${lP} from your shell or settings.json.`;
  return `${bb} isn't available: ${QKr(e)}. Starting with the ordinary tools.`;
}
function Ptd() {
  return `${bb} is on \xB7 this session can be resumed only with ${t_} on`;
}
function dit() {
  return `This session is in ${bb}, which background sessions can't use yet, so it can't be moved or copied to the background.`;
}
function Fga() {
  return `To use Remote Control, quit Claude Code and start it again with ${lP} set to 0.`;
}
function Otd() {
  return `Remote Control isn't available in ${bb} yet, so this session isn't connected. ${Fga()}`;
}
function $ga() {
  return `Signed in. Restarting Claude Code to check ${bb} for this account\u2026`;
}
function Uga(e) {
  return `Signed in. Claude Code has to restart to check ${bb} for this account, and ${e}, so this session is ending instead. Your sign-in is saved. To go on with this conversation, ${dNe(1, "--resume", "step")} and choose it.`;
}
function i(e) {
  switch (e) {
    case "shell":
      return "the shell environment";
    case "userSettings":
      return "user settings";
    case "flagSettings":
      return "--settings";
  }
  return "";
}
function Itd(e) {
  {
    let o = a4();
    switch (o.state) {
      case "on":
        return `${e ? "on (experimental)" : "on (experimental), but this session uses the ordinary tools"} \xB7 ${lP} in ${i(o.source)}`;
      case "refused":
        return `off \xB7 ${QKr(o.why)}`;
      case "not_asked":
        return;
    }
  }
  return;
}
export {
  Dga,
  dNe,
  a4,
  JKr,
  Lga,
  Ctd,
  O5s,
  ato,
  Rtd,
  Hga,
  Nga,
  xtd,
  QKr,
  ZKr,
  Ptd,
  dit,
  Fga,
  Otd,
  $ga,
  Uga,
  Itd,
};
