// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { ye, Tb } from "/$bunfs/root/chunk-j1694q4f.js";
import { E8t } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { dCt, Qan, ls, cP, vS } from "/$bunfs/root/chunk-16659z4r.js";
import { Gr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { zn } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Wt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { _o, V_, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Zdt, QT } from "/$bunfs/root/chunk-jyq3j8nn.js";
import { nl } from "/$bunfs/root/chunk-4011cz61.js";
import { Gs } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { mt, VG } from "/$bunfs/root/chunk-n8pccja5.js";
import { Og } from "/$bunfs/root/chunk-88t0xg7c.js";
import { RB } from "/$bunfs/root/chunk-nctk1ycw.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { rN, l6n, sMl, iMl, LOr, mde } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Jd } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { gke } from "/$bunfs/root/chunk-zpb0rbm9.js";
import { MRe } from "/$bunfs/root/chunk-yr9fp3em.js";
import { Xpn } from "/$bunfs/root/chunk-esk8b8s8.js";
import { Ezn } from "/$bunfs/root/chunk-thbgbpr1.js";
import { Jpn, tMi } from "/$bunfs/root/chunk-mk9je0vn.js";
import { Zgr, eyr } from "/$bunfs/root/chunk-qkfnq2xq.js";
import { tyr, Azn } from "/$bunfs/root/chunk-hpwpww6x.js";
import { d2n, c2n, u2n } from "/$bunfs/root/chunk-kspnxtvr.js";
import { Mi, Pb } from "/$bunfs/root/chunk-va6jkwmn.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { CE } from "/$bunfs/root/chunk-7jg200t7.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var eMi = {};
yo(eMi, { SKILL: () => Qgr, default: () => eMi });
function Vfl() {
  if (Og()) return "unreadable";
  if (
    ["tool.call", "tool.run", "classic.PreToolUse"].some((r) =>
      Mi(
        r,
        { tool: xe },
        Pb(r).filter((n) => E8t(n.name)),
      ),
    )
  )
    return "hooks";
  let e = ge("policySettings");
  if (e?.disableAllHooks === !0) return;
  if ((e?.hooks?.PreToolUse ?? []).some((r) => r.hooks.length > 0 && c(r.matcher))) return "hooks";
  let o = RB();
  if (o === null || o.size === 0) return;
  let t = Tb();
  return t === null ||
    (t.PreToolUse ?? []).some(
      (r) => "pluginRoot" in r && o.has(r.pluginId) && r.hooks.length > 0 && c(r.matcher),
    )
    ? "hooks"
    : void 0;
}
var x = {
  session_id: "",
  transcript_path: "",
  cwd: "",
  hook_event_name: "PreToolUse",
  tool_name: xe,
  tool_input: {},
  tool_use_id: "",
};
function c(e) {
  try {
    return mde(x, e);
  } catch (o) {
    if (o instanceof gke) return !0;
    throw o;
  }
}
import { join as L } from "path";
var N = 65536;
async function R() {
  if (Zdt().blocked()) return !1;
  let e = await QT(void 0, { skipCache: !0 });
  if (e === null) return P(fe());
  if (!Gr(e.host)) return !1;
  let o = e.owner.toLowerCase();
  return (await w()).some((t) => t.toLowerCase() === o);
}
async function P(e) {
  let o = await dt(Wt(), [...zn, "remote"], {
    cwd: e,
    env: { ...Gs(), LC_ALL: "C" },
    preserveOutputOnError: !0,
  });
  if (o.exitCode === 0) return o.stdout.trim() === "";
  return o.exitCode === 128 && o.stderr.includes("not a git repository (or any");
}
async function w() {
  try {
    let { content: e } = await CE(L(sMl(), "hosts.yml"), N);
    return iMl(e);
  } catch {
    return [];
  }
}
var vzn =
  "THIS SESSION runs in a cloud container and draws in no terminal of its own: whatever shows it (an app, a client) seats a pane where its surface seats panes. The mod's folder is in the container, not on the person's computer, and ends when the container does.";
var NIi = `

SHARING IT. In this session, git pushes a mod only to a remote the person already has; no new repository is created on GitHub or any other host.`;
var FIi = `THIS SESSION draws in no terminal of its own: a program started it, and a pane is seated by a surface it attaches, if any. Where hot reloading is off as ${Jpn}, the mod loads in a session started with \`--plugin-dir <mod folder>\`, or one with the folder named in \`CLAUDE_CODE_PLUGIN_DIRS\`.`;
var $Ii = ` This session has the \`${MRe}\` tool, so the normal way to share a mod here is the person's organization's library on claude.ai: when they ask to share or publish one, publish it with that tool, which shows them every file and sends nothing before their yes. A GitHub repository, by Sharing a mod in reference.md, is the other road: for people outside the organization, or when the person asks for a repository.`;
var UIi =
    " After saving, the person sees Share appear on the file's card and presses it, then adds teammates by name or, where the organization allows, picks Publish to org. Where no Share appears, they send the file, to add with Upload plugin.",
  BIi =
    " After saving, the person sends someone the file, downloaded from its card or the saved plugin's page, for them to add under Customize or Plugins, with Add, then Upload plugin.",
  jIi =
    " After saving, the person presses Share where it then appears on the file's card, or sends someone the file, downloaded from its card or the saved plugin's page, for them to add under Customize or Plugins, with Add, then Upload plugin.";
var WIi = `

SHARING IT. Here a mod is kept and passed on as a plugin file handed over in the chat, which shows it as a card to save; a plain zip gets no card. When the person asks to package, keep, download, export or share the mod, or for its files, follow Packaging a mod in a chat in reference.md. Files are scanned for keys first, and where the scan cannot run nothing is handed over. Only the main session hands the mod over: a subagent or teammate hands it back to the main session. Keeping and sharing go unmentioned until the person raises them.`,
  GIi = " A repository (Sharing a mod in reference.md) is for when the person asks for one.";
var C = "tengu_woven_parcel";
var T = !1;
function y() {
  return S(C, T) === !0;
}
var k = () => Zgr() && ct(s.CLAUDE_CODE_ORGANIZATION_UUID) === null;
var zIi = `THIS SESSION is drawn in a terminal. A pane the person opened seats at any width; one opened unasked seats from 144 columns, or 110 as \`$.ui.open\`'s doc says, and waits below that. Where hot reloading is off as ${Jpn}, \`claude --plugin-dir <mod folder>\` starts a session with the mod loaded.`;
function KIi(e, o, t) {
  let r = !Pn(Azn),
    n = e && !r && tyr() && cP() && eyr() === void 0 && !k(),
    a = (n ? $Ii : "") + (r ? NIi : "");
  if (l6n() !== void 0) return vzn;
  if (dCt() || Qan()) {
    if (ls() !== "remote_cowork" || !cP() || n || !t) return vzn + a;
    let f = !r && Ezn() === void 0 && Vfl() === void 0 && y(),
      l = f ? c2n : WIi,
      d = f || r ? a : GIi;
    switch (_o()) {
      case "team":
      case "enterprise":
        return vzn + l + UIi + d;
      case "pro":
      case "max":
        return vzn + l + BIi + d;
      default:
        return vzn + l + jIi + d;
    }
  }
  let p = ye(),
    m = (p ? FIi : zIi) + a,
    I =
      !p ||
      (LOr() && !vS() && s.CLAUDE_SSH_DAEMON_CHILD === void 0 && s.CLAUDE_SSH_RUN_DIR === void 0);
  if (r || !cP() || !I || (!n && (!V_() || !o))) return m;
  return m + (n ? d2n : u2n);
}
var VIi = "${CLAUDE_SESSION_SURFACE}";
var qIi =
  "Make a mod: a change to Claude's own interface or behaviour, such as a theme, a panel or pane that stays beside the chat and updates, a band, status line, toast, slash command, or hook on tool calls. Use to make, change or debug a mod or its hooks module.";
var YIi = "${CLAUDE_SKILL_DIR}";
var XIi = "types/claude-code.d.ts";
async function JIi(e) {
  let [o, t, r, n] = await Promise.all([
      import("/$bunfs/root/chunk-9nnrp54c.js"),
      import("/$bunfs/root/chunk-v8w3txjt.js"),
      import("/$bunfs/root/chunk-xj22f516.js"),
      import("/$bunfs/root/chunk-xhdaj8m7.js"),
    ]),
    a = await n.serverSessionToolTable();
  return {
    [XIi]:
      a === void 0
        ? t.pluginDeclarationsOf(
            {
              ISSUES_EXPLAINER:
                "report the issue at https://github.com/anthropics/claude-code/issues",
              PACKAGE_URL: "@anthropic-ai/claude-code",
              README_URL: "https://code.claude.com/docs/en/overview",
              VERSION: "2.1.333",
              FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
              BUILD_TIME: "2026-11-30T17:08:29Z",
              GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
              HOOKS_WORKER_URL:
                "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
              DD_SOURCEMAP_GROUP: "default",
            }.VERSION,
            r.builtinToolSchemasOf(VG() ?? e.options.tools),
          )
        : t.coreDeclarationsOf(
            {
              ISSUES_EXPLAINER:
                "report the issue at https://github.com/anthropics/claude-code/issues",
              PACKAGE_URL: "@anthropic-ai/claude-code",
              README_URL: "https://code.claude.com/docs/en/overview",
              VERSION: "2.1.333",
              FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
              BUILD_TIME: "2026-11-30T17:08:29Z",
              GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
              HOOKS_WORKER_URL:
                "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
              DD_SOURCEMAP_GROUP: "default",
            }.VERSION,
          ) + a,
    "examples/pane.tsx": o.EXAMPLE_PANE,
    "examples/pane-state.d.ts": o.EXAMPLE_PANE_STATE,
    "examples/pane.test.tsx": o.EXAMPLE_PANE_TEST,
    "examples/band.tsx": o.EXAMPLE_BAND,
    "examples/band-state.d.ts": o.EXAMPLE_BAND_STATE,
    "examples/menu.tsx": o.EXAMPLE_MENU,
    "examples/menu.test.tsx": o.EXAMPLE_MENU_TEST,
    "examples/tool-call.ts": o.EXAMPLE_TOOL_CALL,
    "reference.md": o.REFERENCE_MD,
    ...o.LOOK_FILES,
  };
}
var QIi = (
  e,
) => `The engine could not write this skill's folder, ${e}, this time, so the files named below under it are absent; once the engine has loaded the mod from its folder the same declarations are in its \`.claude-plugin/types/claude-code/index.d.ts\`.

`;
function ZIi(e, o) {
  let t = Jd(
    e.replace(
      /\r\n/g,
      `
`,
    ),
  ).content.trim();
  return o.trim() === ""
    ? t
    : `${t}

## User Request

${o}`;
}
var Qgr = Object.freeze({
  name: Xpn,
  description: qIi,
  menuDescription: "Write a mod: a live pane, view or behaviour change in Claude Code",
  userInvocable: !0,
  files: JIi,
  async getPromptForCommand(e, o, t) {
    let { SKILL_MD: r } = await import("/$bunfs/root/chunk-9nnrp54c.js"),
      n = rN(t ?? (await import("/$bunfs/root/chunk-z36d9k67.js")).getBundledSkillExtractDir(Xpn)),
      a = await R().catch((m) => (i(m), !1)),
      p = await tMi(
        r
          .replaceAll(YIi, () => n)
          .replaceAll(VIi, () =>
            KIi(
              o.options.tools.some((m) => mt(m, MRe)),
              a,
              o.options.tools.some((m) => mt(m, nl)),
            ),
          ),
        { isPreload: o.options.isSkillPreload === !0 },
      );
    return [{ type: "text", text: (t === null ? QIi(n) : "") + ZIi(p, e) }];
  },
});
export {
  Vfl,
  vzn,
  NIi,
  FIi,
  $Ii,
  UIi,
  BIi,
  jIi,
  WIi,
  GIi,
  zIi,
  KIi,
  VIi,
  qIi,
  YIi,
  XIi,
  JIi,
  QIi,
  ZIi,
  Qgr,
  eMi,
};
