// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { F, ye, Om, We, SX, Hmo, bF } from "/$bunfs/root/chunk-j1694q4f.js";
import { Zui, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { rtr } from "/$bunfs/root/chunk-k1gc2pt9.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var sCt = "CLAUDE_CODE_HOST_SKILL_CATALOG";
import { isAbsolute as L } from "path";
var Vui = {
    cli: !0,
    mcp: !0,
    "sdk-cli": !0,
    "sdk-ts": !0,
    "sdk-py": !0,
    bench: !0,
    "claude-vscode": !0,
    "claude-code-github-action": !0,
    "local-agent": !0,
    local_agent: !0,
    "claude-desktop": !0,
    remote: !0,
    remote_baku: !0,
    remote_cowork: !0,
    remote_trigger: !0,
    remote_cowork_trigger: !0,
    remote_desktop: !0,
    remote_mobile: !0,
    remote_projects: !0,
    claude_in_slack: !0,
    "claude-in-slack": !0,
    "claude-in-teams": !0,
    "claude-desktop-3p": !0,
    "claude-security": !0,
    "ssh-remote": !0,
    "claude-coworker": !0,
    "claude-coworker-terminal": !0,
  },
  ttr = new Set([
    "remote",
    "remote_baku",
    "remote_cowork",
    "remote_trigger",
    "remote_cowork_trigger",
    "remote_desktop",
    "remote_mobile",
    "remote_projects",
    "claude_in_slack",
    "claude-in-slack",
    "claude-in-teams",
  ]),
  Upo = new Set(["remote_trigger", "remote_cowork_trigger"]),
  iCt = ["remote", "remote_desktop", "remote_mobile"],
  VFn = "cli";
function zxd(e) {
  return /^(?!sdk)[a-z][a-z0-9_-]{0,31}$/.test(e);
}
function qan() {
  let e = s.CLAUDE_CODE_BRIDGE_OWNER_ACCOUNT_UUID;
  return e
    ? { accountUuid: e, organizationUuid: s.CLAUDE_CODE_BRIDGE_OWNER_ORG_UUID || void 0 }
    : void 0;
}
function p() {
  let e = qan(),
    o = ct(e?.accountUuid),
    n = ct(e?.organizationUuid);
  return o && n ? { accountUuid: o, organizationUuid: n } : void 0;
}
function LH() {
  return null;
}
function S() {
  return !1;
}
var qui = new Set(Object.keys(Vui));
function N(e) {
  return qui.has(e);
}
function Bp() {
  return Yui(s.CLAUDE_CODE_ENTRYPOINT);
}
function Yui(e) {
  return e && N(e) ? e : void 0;
}
function Kxd() {
  return We() ? Yui(bF()) : Bp();
}
var i = new Set(["claude-desktop", "claude-desktop-3p", "local-agent"]);
function rl() {
  let e = s.CLAUDE_CODE_ENTRYPOINT;
  return e !== void 0 && i.has(e);
}
function aCt() {
  let e = s.CLAUDE_CODE_ENTRYPOINT;
  return e === "claude-desktop" || e === "local-agent"
    ? s.CLAUDE_CODE_DESKTOP_APP_VERSION?.trim() || void 0
    : void 0;
}
function Bpo() {
  let e = s.CLAUDE_CODE_ENTRYPOINT;
  return (
    s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST &&
    (e === "claude-desktop-3p" || (e === "local-agent" && s.CLAUDE_CODE_DESKTOP_APP_VERSION === ""))
  );
}
function qFn() {
  return Bpo() && !s.CLAUDE_CODE_REMOTE && !Zui();
}
var h = new Set(["claude-desktop-3p", "local-agent"]);
function dGt() {
  let e = s.CLAUDE_CODE_ENTRYPOINT;
  return e !== void 0 && h.has(e);
}
function Yan(e) {
  return i.has(e === "local_agent" ? "local-agent" : e);
}
function Vxd(e) {
  return e !== void 0 && (i.has(e) || e === "claude-vscode" || e.startsWith("sdk-"));
}
var xTe = new Set(["claude-desktop", "claude-desktop-3p"]);
function kM() {
  let e = ls();
  return e !== void 0 && xTe.has(e) && !t().childSession;
}
function El() {
  return kM() && !tS();
}
function qxd() {
  let { entrypoint: e, interactive: o, childSession: n, claudecode: r } = t();
  return e !== void 0 && xTe.has(e) && (n || r) && !o;
}
function put() {
  return t().codeTabsOwnSession;
}
function Yxd() {
  return !1;
}
function lCt() {
  let e = ls();
  return e !== void 0 && i.has(e);
}
function Xxd() {
  return lCt() || ls() === "claude-vscode";
}
function vM() {
  let e = We() ? SX() : s.CLAUDE_CODE_ENTRYPOINT;
  return e !== void 0 && Upo.has(e);
}
function jz() {
  {
    let e = s.CLAUDE_CODE_ENTRYPOINT;
    return (
      s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST &&
      s.CLAUDE_CODE_USE_GATEWAY &&
      ((e !== void 0 && xTe.has(e)) || D())
    );
  }
  return !1;
}
function Gss() {
  return jz() && D();
}
function D() {
  return s.CLAUDE_CODE_HOST_GATEWAY_LINEAGE && !!s.CLAUDE_CODE_HOST_CREDS_FILE;
}
var zss = "claude-desktop-3p";
function Lg() {
  return s.CLAUDE_CODE_ENTRYPOINT === "remote_cowork";
}
function Hg() {
  return We() && SX() === "remote_cowork";
}
var a = new Set(rtr);
function Wz() {
  let e = s.CLAUDE_CODE_ENTRYPOINT;
  return e !== void 0 && a.has(e);
}
function yI() {
  let e = ls();
  return e !== void 0 && a.has(e);
}
function US() {
  let e = We() ? SX() : void 0;
  return e !== void 0 && a.has(e);
}
function nh() {
  return yI() || US();
}
function Kss() {
  return Wz() || nh() || Boolean(s.CLAUDE_CODE_SKILL_PROPOSALS);
}
function jpo() {
  return uGt() || US();
}
function Yi() {
  return s.CLAUDE_CODE_SESSION_ORIGIN === "claude_ai_chat";
}
function HH() {
  let e = We() ? Hmo() : ls();
  return iCt.some((o) => o === e) && !Yi() && !s.CCR_SESSION_PROFILE;
}
function Vss() {
  return (We() ? bF() : ls()) === "remote_trigger" && !Yi() && !s.CCR_SESSION_PROFILE;
}
function Jxd() {
  let e = We() ? bF() : ls();
  return (
    e !== void 0 &&
    (YFn(e) || ttr.has(e) || e === "claude_design" || e === "compass") &&
    !iCt.some((o) => o === e) &&
    e !== "remote_trigger" &&
    !Yi() &&
    !s.CCR_SESSION_PROFILE
  );
}
function Xf() {
  return Yi() && nh();
}
function ml() {
  return Yi() && (US() || Yae());
}
function Xan() {
  return !Yi() && C("remote_cowork");
}
function cGt() {
  return C("remote_projects");
}
function C(e) {
  return We() ? SX() === e : ls() === e && QZ();
}
function Tfe() {
  let e = s.CLAUDE_CODE_ENTRYPOINT;
  return e !== void 0 && f.has(e);
}
var f = new Set(["claude_in_slack", "claude-in-slack"]);
function S2a() {
  let e = ls();
  return e !== void 0 && f.has(e);
}
function Jan() {
  return s.CLAUDE_CODE_ENTRYPOINT === "claude-in-teams";
}
function bJe() {
  return Tfe() || Jan();
}
function Qxd() {
  return S2a() || ls() === "claude-in-teams";
}
function dCt() {
  let e = s.CLAUDE_CODE_ENTRYPOINT;
  return e !== void 0 && ttr.has(e);
}
function Qan() {
  return YFn(s.CLAUDE_CODE_ENTRYPOINT);
}
function YFn(e) {
  return e?.startsWith("remote") === !0;
}
var k = new Set(["remote", "remote_desktop", "remote_mobile", "remote_projects", "remote_trigger"]);
function Zxd() {
  let e = s.CLAUDE_CODE_ENTRYPOINT;
  return Boolean(s.CLAUDE_CODE_REMOTE) && e !== void 0 && k.has(e);
}
var g = new Set([
  "claude_in_slack",
  "claude-in-slack",
  "claude-in-teams",
  "remote_trigger",
  "remote_cowork_trigger",
  "remote_cowork",
  "remote_baku",
]);
function XFn() {
  if (Le(s.CLAUDE_CODE_HIDE_SETTINGS_HINT)) return !1;
  let e = s.CLAUDE_CODE_ENTRYPOINT;
  return e === void 0 || !g.has(e);
}
function qae() {
  let e = s.CLAUDE_CODE_ENTRYPOINT;
  return e === "sdk-ts" || e === "sdk-py" || e === "sdk-cli";
}
class T {
  entrypoint = void 0;
  interactive = !1;
  spawnedByAttendedSession = void 0;
  childSession = !1;
  hasRemoteSessionOrContainerId = !1;
  claudecode = !1;
  hostManagedRunnerChild = !1;
  coworkFrameArtifacts = !1;
  hostScheduledRun = !1;
  desktopSkillSwitches = !1;
  desktopConnectorNames = !1;
  desktopWorkflowLimitWait = !1;
  desktopModeFromRecord = !1;
  desktopMessageCard = !1;
  hostReadsNoBashEditDiff = !1;
  desktopResultFirst = !1;
  desktopPluginInstallFrames = !1;
  hostUnattendedGrant = void 0;
  sdkMcpToolIdleTimeoutMs = void 0;
  desktopAppHostMark = !1;
  sendsViaSessionService = void 0;
  chromeTabGroupKey = void 0;
  hostAssignedGroup = void 0;
  hostGuest = void 0;
  hostTestVm = void 0;
  hostSkillCatalog = void 0;
  shownPluginsDir = void 0;
  desktopSkillsPluginDir = void 0;
  remoteControlOwnerDeclared = !1;
  codeTabsOwnSession = !1;
  remoteRelayMark = void 0;
  offPersonsMachine = !1;
  setEntrypoint(e) {
    this.entrypoint = e;
  }
  setInteractive(e) {
    this.interactive = e;
  }
  setSpawnedByAttendedSession(e) {
    this.spawnedByAttendedSession = e;
  }
  setChildSession(e) {
    this.childSession = e;
  }
  setHasRemoteSessionOrContainerId(e) {
    this.hasRemoteSessionOrContainerId = e;
  }
  setClaudecode(e) {
    this.claudecode = e;
  }
  setHostManagedRunnerChild(e) {
    this.hostManagedRunnerChild = e;
  }
  setDesktopAppHostMark(e) {
    this.desktopAppHostMark = e;
  }
  setCoworkFrameArtifacts(e) {
    this.coworkFrameArtifacts = e;
  }
  setSendsViaSessionService(e) {
    this.sendsViaSessionService = e;
  }
  setHostScheduledRun(e) {
    this.hostScheduledRun = e;
  }
  setDesktopSkillSwitches(e) {
    this.desktopSkillSwitches = e;
  }
  setDesktopConnectorNames(e) {
    this.desktopConnectorNames = e;
  }
  setDesktopWorkflowLimitWait(e) {
    this.desktopWorkflowLimitWait = e;
  }
  setHostReadsNoBashEditDiff(e) {
    this.hostReadsNoBashEditDiff = e;
  }
  setDesktopModeFromRecord(e) {
    this.desktopModeFromRecord = e;
  }
  setDesktopMessageCard(e) {
    this.desktopMessageCard = e;
  }
  setDesktopResultFirst(e) {
    this.desktopResultFirst = e;
  }
  setDesktopPluginInstallFrames(e) {
    this.desktopPluginInstallFrames = e;
  }
  setHostUnattendedGrant(e) {
    this.hostUnattendedGrant = e;
  }
  setSdkMcpToolIdleTimeoutMs(e) {
    this.sdkMcpToolIdleTimeoutMs = e;
  }
  setChromeTabGroupKey(e) {
    this.chromeTabGroupKey = e;
  }
  setHostSkillCatalog(e) {
    this.hostSkillCatalog = e;
  }
  setShownPluginsDir(e) {
    this.shownPluginsDir = e;
  }
  setDesktopSkillsPluginDir(e) {
    this.desktopSkillsPluginDir = e;
  }
  setRemoteControlOwnerDeclared(e) {
    this.remoteControlOwnerDeclared = e;
  }
  setCodeTabsOwnSession(e) {
    this.codeTabsOwnSession = e;
  }
  setRemoteRelayMark(e) {
    this.remoteRelayMark = this.remoteRelayMark === !0 || e;
  }
  setOffPersonsMachine(e) {
    this.offPersonsMachine ||= e;
  }
  setHostGuest(e) {
    this.hostGuest = e;
  }
  setHostTestVm(e) {
    this.hostTestVm = e;
  }
  setHostAssignedGroup(e) {
    this.hostAssignedGroup = e;
  }
}
var I = new W(() => new T());
function t() {
  return I.of(F().host);
}
function ls() {
  return t().entrypoint;
}
var R = new Set([
    "claude-vscode",
    "claude-desktop",
    "claude-desktop-3p",
    "local-agent",
    "local_agent",
    "remote",
    "remote_desktop",
    "remote_mobile",
    "remote_projects",
    "remote_cowork",
    "ssh-remote",
    "claude-in-slack",
    "claude_in_slack",
    "claude-in-teams",
    "claude-coworker",
    "claude-coworker-terminal",
  ]),
  Xui = new Set([...R].filter(YFn)),
  JFn = new Set([...Xui].filter((e) => e !== "remote_cowork" && e !== "remote_mobile"));
function Wpo() {
  let e = s.CLAUDE_CODE_SESSION_KIND;
  return e === "bg" || e === "daemon" || e === "daemon-worker" || Om() !== void 0;
}
function cP() {
  if (Wpo()) return !1;
  let e = t();
  if (e.interactive) return !0;
  return !e.childSession && e.entrypoint !== void 0 && R.has(e.entrypoint);
}
function ePd() {
  return t().spawnedByAttendedSession === !0;
}
function Ph() {
  return t().childSession;
}
function Ru() {
  return lCt() && !t().childSession;
}
function uGt() {
  let e = t();
  return NH() || (e.entrypoint !== void 0 && a.has(e.entrypoint) && !e.childSession);
}
function Yae() {
  return yI() && QZ();
}
var U = new Set([
  ...rtr,
  "remote",
  "remote_desktop",
  "remote_mobile",
  "remote_projects",
  "remote_trigger",
]);
function TUe() {
  return t().hasRemoteSessionOrContainerId;
}
function QZ() {
  let e = t();
  return (
    e.entrypoint !== void 0 &&
    U.has(e.entrypoint) &&
    e.hasRemoteSessionOrContainerId &&
    !e.childSession &&
    s.CLAUDE_CODE_ENVIRONMENT_KIND === void 0
  );
}
function NH() {
  let e = t();
  return (e.entrypoint === "local-agent" || e.entrypoint === "local_agent") && !e.childSession;
}
var b = new Set(["remote", "remote_projects", "remote_desktop", "remote_mobile", "ssh-remote"]);
function fGt() {
  let e = t();
  return e.entrypoint !== void 0 && b.has(e.entrypoint) && !e.childSession && !e.claudecode;
}
function Zan() {
  let e = t();
  return (
    e.remoteRelayMark !== !1 ||
    e.entrypoint === "ssh-remote" ||
    s.CLAUDE_CODE_ENTRYPOINT === "ssh-remote" ||
    Zui()
  );
}
function n_() {
  return (
    t().offPersonsMachine ||
    s.CLAUDE_CODE_OFF_PERSONS_MACHINE ||
    s.CLAUDE_CODE_REMOTE ||
    ((s.CLAUDE_SSH_DAEMON_CHILD !== void 0 ||
      s.CLAUDE_SSH_RUN_DIR !== void 0 ||
      s.CLAUDE_CODE_ENTRYPOINT === "ssh-remote") &&
      !s.isWslEnvironment())
  );
}
function QFn() {
  let e = t();
  return (
    s.CLAUDE_CODE_REMOTE === !0 &&
    !s.CLAUDE_CODE_OFF_PERSONS_MACHINE &&
    e.remoteRelayMark !== !0 &&
    e.entrypoint !== "ssh-remote"
  );
}
var y = new Set(["remote", "remote_desktop", "remote_mobile"]);
function tPd() {
  return PTe() && t().hostManagedRunnerChild;
}
function PTe() {
  let e = t();
  return (
    e.entrypoint !== void 0 &&
    y.has(e.entrypoint) &&
    !e.interactive &&
    !e.childSession &&
    !e.claudecode
  );
}
function qss() {
  let { entrypoint: e, interactive: o } = t();
  return e !== void 0 && !o && (ttr.has(e) || e.startsWith("remote"));
}
function _I() {
  return Ts() || El();
}
function Ts() {
  let e = t();
  return e.entrypoint === "claude-vscode" && !e.childSession && !e.claudecode;
}
function nPd() {
  return A(t().entrypoint) && m();
}
function A(e) {
  return e === "sdk-ts" || e === "sdk-py" || e === "sdk-cli";
}
function m() {
  let e = t();
  return !e.childSession && !e.claudecode && !Zan();
}
function oPd() {
  let { entrypoint: e } = t();
  return e !== void 0 && (A(e) || !qui.has(e)) && m();
}
function Yss() {
  let e = t();
  return (
    kS() &&
    process.env.CLAUDE_AGENT_SDK_VERSION !== void 0 &&
    e.entrypoint !== "sdk-cli" &&
    !e.childSession &&
    !e.claudecode &&
    !Zan()
  );
}
function kS(e = ye()) {
  let o = Ru() && !t().claudecode;
  return e && !o && !Ts();
}
function tS() {
  return t().claudecode;
}
function w2a() {
  return t().coworkFrameArtifacts;
}
function ntr() {
  return t().desktopAppHostMark !== !1;
}
function rPd() {
  return t().desktopAppHostMark === "run";
}
function mut() {
  return t().sendsViaSessionService;
}
function vS() {
  return t().hostScheduledRun;
}
function sPd() {
  return t().desktopSkillSwitches;
}
function otr() {
  return t().desktopWorkflowLimitWait;
}
function b2a() {
  return t().desktopModeFromRecord;
}
function iPd() {
  return t().desktopMessageCard;
}
function Jui() {
  return t().hostReadsNoBashEditDiff;
}
function aPd() {
  return t().desktopResultFirst;
}
function lPd() {
  return t().desktopPluginInstallFrames;
}
function dPd() {
  return t().desktopConnectorNames;
}
function cPd() {
  return t().hostUnattendedGrant;
}
function uPd() {
  return t().sdkMcpToolIdleTimeoutMs;
}
function k2a() {
  return t().chromeTabGroupKey;
}
function Gpo() {
  return t().hostSkillCatalog;
}
function pGt() {
  return t().shownPluginsDir;
}
function v2a() {
  return t().desktopSkillsPluginDir;
}
function fPd(e, o = !1) {
  P(e);
  let n = t();
  n.setInteractive(!e),
    n.setSpawnedByAttendedSession(s.CLAUDE_CODE_SESSION_ATTENDED),
    n.setEntrypoint(s.CLAUDE_CODE_ENTRYPOINT),
    n.setRemoteRelayMark(Zui()),
    n.setOffPersonsMachine(n_() || (LH() !== null && !S())),
    n.setChildSession(Boolean(s.CLAUDE_CODE_CHILD_SESSION)),
    n.setHasRemoteSessionOrContainerId(
      Boolean(s.CLAUDE_CODE_REMOTE_SESSION_ID || s.CLAUDE_CODE_CONTAINER_ID),
    ),
    n.setClaudecode(Boolean(s.CLAUDECODE)),
    n.setHostManagedRunnerChild(
      s.CLAUDE_CODE_REMOTE === !0 &&
        s.CLAUDE_CODE_ENVIRONMENT_KIND === "byoc" &&
        s.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE === "self_hosted" &&
        s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST &&
        s.ANTHROPIC_BASE_URL !== void 0,
    ),
    n.setCoworkFrameArtifacts(s.CLAUDE_CODE_COWORK_FRAME_ARTIFACTS),
    n.setHostScheduledRun(s.CLAUDE_CODE_HOST_SCHEDULED_RUN),
    n.setDesktopSkillSwitches(s.CLAUDE_CODE_DESKTOP_SKILL_SWITCHES),
    n.setHostUnattendedGrant(s.CLAUDE_CODE_REMOTE_TOOLS_HOST_ALLOWS_UNATTENDED),
    s.unset("CLAUDE_CODE_REMOTE_TOOLS_HOST_ALLOWS_UNATTENDED"),
    n.setSdkMcpToolIdleTimeoutMs(s.CLAUDE_CODE_SDK_MCP_TOOL_IDLE_TIMEOUT),
    s.unset("CLAUDE_CODE_SDK_MCP_TOOL_IDLE_TIMEOUT");
  let r = ls() === "remote_projects" && !s.CLAUDE_CODE_REMOTE_TOOLS_FORWARD;
  n.setDesktopAppHostMark(
    s.CLAUDE_CODE_REMOTE_TOOLS_DESKTOP_APP_HOST === "run"
      ? ls() === "remote_cowork_trigger" && QZ() && "run"
      : s.CLAUDE_CODE_REMOTE_TOOLS_DESKTOP_APP_HOST === "1" &&
          (QZ()
            ? yI() || r
            : r && o && Boolean(s.CLAUDE_CODE_REMOTE_SESSION_ID) && !n.childSession),
  ),
    s.unset("CLAUDE_CODE_REMOTE_TOOLS_DESKTOP_APP_HOST"),
    n.setSendsViaSessionService(
      s.CLAUDE_CODE_REMOTE === !0 && PTe()
        ? ["1", "2"].find((l) => l === s.CLAUDE_CODE_SENDS_VIA_SESSION_SERVICE)
        : void 0,
    ),
    s.unset("CLAUDE_CODE_SENDS_VIA_SESSION_SERVICE"),
    n.setChromeTabGroupKey(
      s.CLAUDE_CODE_REMOTE_SESSION_ID ? s.CLAUDE_CHROME_TAB_GROUP_KEY : void 0,
    );
  let _ = Yae() && Boolean(s.CLAUDE_CODE_REMOTE_SESSION_ID);
  if (
    (n.setHostSkillCatalog(_ ? s.CLAUDE_CODE_HOST_SKILL_CATALOG : void 0),
    s.unset("CLAUDE_CHROME_TAB_GROUP_KEY"),
    _)
  )
    s.unset(sCt);
  let d = s.CLAUDE_CODE_SHOWN_PLUGINS_DIR;
  n.setShownPluginsDir(QZ() && d !== void 0 && L(d) ? d : void 0),
    s.unset("CLAUDE_CODE_SHOWN_PLUGINS_DIR");
  let u = Ru();
  n.setDesktopSkillsPluginDir(u ? s.CLAUDE_CODE_DESKTOP_SKILLS_PLUGIN_DIR : void 0),
    n.setDesktopWorkflowLimitWait(El() && s.CLAUDE_CODE_DESKTOP_WORKFLOW_LIMIT_WAIT),
    n.setDesktopModeFromRecord(El() && s.CLAUDE_CODE_DESKTOP_MODE_FROM_RECORD);
  let E = El() && !(s.CLAUDE_BRIDGE_REATTACH_SESSION && p() !== void 0);
  if (
    (n.setCodeTabsOwnSession(El() && !s.CLAUDE_BRIDGE_REATTACH_SESSION),
    n.setDesktopMessageCard(E && s.CLAUDE_CODE_DESKTOP_MESSAGE_CARD),
    n.setDesktopResultFirst(E && s.CLAUDE_CODE_DESKTOP_RESULT_FIRST),
    n.setHostReadsNoBashEditDiff((E || Ts()) && s.CLAUDE_CODE_HOST_READS_NO_BASH_EDIT_DIFF),
    s.unset("CLAUDE_CODE_HOST_READS_NO_BASH_EDIT_DIFF"),
    n.setDesktopPluginInstallFrames(u && s.CLAUDE_CODE_DESKTOP_PLUGIN_INSTALL_FRAMES),
    s.unset("CLAUDE_CODE_DESKTOP_PLUGIN_INSTALL_FRAMES"),
    u)
  )
    s.unset("CLAUDE_CODE_DESKTOP_SKILLS_PLUGIN_DIR"),
      s.unset("CLAUDE_CODE_DESKTOP_WORKFLOW_LIMIT_WAIT"),
      s.unset("CLAUDE_CODE_DESKTOP_MODE_FROM_RECORD"),
      s.unset("CLAUDE_CODE_DESKTOP_MESSAGE_CARD"),
      s.unset("CLAUDE_CODE_DESKTOP_RESULT_FIRST");
  let c = lCt();
  if ((n.setDesktopConnectorNames(c && s.CLAUDE_CODE_DESKTOP_CONNECTOR_NAMES), c))
    s.unset("CLAUDE_CODE_DESKTOP_CONNECTOR_NAMES");
}
function P(e) {
  if (s.CLAUDE_CODE_ENTRYPOINT) {
    if (s.CLAUDE_CODE_ENTRYPOINT === "local_agent") s.set("CLAUDE_CODE_ENTRYPOINT", "local-agent");
    if (s.CLAUDE_CODE_ENTRYPOINT === "cli" && e) s.set("CLAUDE_CODE_ENTRYPOINT", "sdk-cli");
    return;
  }
  let o = process.argv.slice(2),
    n = o.indexOf("mcp");
  if (n !== -1 && o[n + 1] === "serve") {
    s.set("CLAUDE_CODE_ENTRYPOINT", "mcp");
    return;
  }
  if (Le(s.CLAUDE_CODE_ACTION)) {
    s.set("CLAUDE_CODE_ENTRYPOINT", "claude-code-github-action");
    return;
  }
  s.set("CLAUDE_CODE_ENTRYPOINT", e ? "sdk-cli" : "cli");
}
function E2a(e) {
  let o = e.indexOf("--");
  return o === -1 ? e : e.slice(0, o);
}
function Xss(e) {
  let o = E2a(e);
  if (
    o.includes("-r") ||
    o.includes("--resume") ||
    o.includes("--from-pr") ||
    o.some((n) => n.startsWith("--resume=") || n.startsWith("--from-pr="))
  )
    return "resume";
  if (o.includes("-c") || o.includes("--continue")) return "continue";
  return "fresh";
}
export {
  sCt,
  Vui,
  ttr,
  Upo,
  iCt,
  VFn,
  zxd,
  qan,
  LH,
  qui,
  Bp,
  Yui,
  Kxd,
  rl,
  aCt,
  Bpo,
  qFn,
  dGt,
  Yan,
  Vxd,
  xTe,
  kM,
  El,
  qxd,
  put,
  Yxd,
  lCt,
  Xxd,
  vM,
  jz,
  Gss,
  zss,
  Lg,
  Hg,
  Wz,
  yI,
  US,
  nh,
  Kss,
  jpo,
  Yi,
  HH,
  Vss,
  Jxd,
  Xf,
  ml,
  Xan,
  cGt,
  Tfe,
  S2a,
  Jan,
  bJe,
  Qxd,
  dCt,
  Qan,
  YFn,
  Zxd,
  XFn,
  qae,
  ls,
  Xui,
  JFn,
  Wpo,
  cP,
  ePd,
  Ph,
  Ru,
  uGt,
  Yae,
  TUe,
  QZ,
  NH,
  fGt,
  Zan,
  n_,
  QFn,
  tPd,
  PTe,
  qss,
  _I,
  Ts,
  nPd,
  oPd,
  Yss,
  kS,
  tS,
  w2a,
  ntr,
  rPd,
  mut,
  vS,
  sPd,
  otr,
  b2a,
  iPd,
  Jui,
  aPd,
  lPd,
  dPd,
  cPd,
  uPd,
  k2a,
  Gpo,
  pGt,
  v2a,
  fPd,
  E2a,
  Xss,
};
