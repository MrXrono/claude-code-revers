// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { zv, qh } from "/$bunfs/root/chunk-ttrycs6v.js";
import { f9, _p } from "/$bunfs/root/chunk-jx17vkaz.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { US, Xf } from "/$bunfs/root/chunk-16659z4r.js";
import { ks } from "/$bunfs/root/chunk-s10z1ywp.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { u7 } from "/$bunfs/root/chunk-gtkb116k.js";
import { tf } from "/$bunfs/root/chunk-kbbmkpst.js";
import { LOr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { wat } from "/$bunfs/root/chunk-txv8ydw0.js";
var l =
    "/plugin opens a panel in the terminal, so it can't run in the desktop app. Click + next to the prompt box, then Plugins: Add plugin installs from a marketplace you've added, and Manage plugins turns a plugin on or off or uninstalls it.",
  p =
    "For a marketplace you haven't added, Add marketplace in the app takes a GitHub owner/repo or a Git URL. Or, in a terminal with Claude Code installed on the machine this session runs on, run `claude plugin marketplace add <source>` and then `claude plugin install <plugin>@<marketplace>`, using the marketplace name the first command prints. Then send /reload-plugins here.",
  h =
    "Your organization limits which marketplaces can be added. For a plugin that isn't in Add plugin, contact your admin.";
function m(e) {
  if (e?.name !== "plugin" || !LOr() || !wat()) return;
  try {
    let n = u7() === null;
    return `${l} ${n ? p : h}`;
  } catch (n) {
    return (t(`Marketplace policy could not be read: ${d(n)}`, { level: "error" }), l);
  }
}
function f() {
  return {
    teleport: ({ remoteSessionId: e }) =>
      `/teleport pulls a cloud session into a terminal on your own machine, so it can't run from inside this session. To continue this session locally, run claude --teleport ${e} from a checkout of this repository. On claude.ai you can also choose Open in \u2192 Terminal from the session menu, which copies that command.`,
    session: ({ remoteSessionId: e }) =>
      `This session is already running as a cloud session: ${u(e)}. To continue it in your terminal, run claude --teleport ${e} from a checkout of this repository.`,
    "remote-control": ({ remoteSessionId: e }) =>
      `Remote Control connects a terminal session to claude.ai, and this session is already running as a cloud session: ${u(e)}.`,
    permissions: () => {
      if (We() || !Tn() || !Yt("projectSettings")) return;
      return tf()
        ? "Your organization manages the permission rules for this session, so permission rules in your own settings files don't apply. To change a rule, contact your admin."
        : "This cloud session has no permissions panel. Its rules come from its settings files: in a session with one repository, ask Claude to edit .claude/settings.json, and commit it to the repository to keep it for later sessions. Auto mode rules can't be set that way: a cloud session doesn't read them from that file or from ~/.claude/settings.json on your machine. For what each session reads, see https://code.claude.com/docs/en/settings#settings-in-cloud-sessions";
    },
    ...{},
    ...{},
  };
}
var y = {
  usage: QNi,
  agents: () =>
    "The /agents wizard has been removed. Where subagents are available, you can ask Claude to hand a task to one.",
  model: () =>
    "Changing the model by command isn't available here. Use the model picker instead. Not every session shows one.",
  effort: () =>
    "Changing the effort by command isn't available here. Use the Effort setting in or next to the model picker instead. Some models have no Effort setting.",
  mcp: ({ remoteSessionId: e }) =>
    `Managing connectors (MCP servers) by command isn't available here. To manage them, open the Connectors page on claude.ai: ${f9(e, s.SESSION_INGRESS_URL)}/customize/connectors`,
  rename: () =>
    "Renaming this conversation by command isn't available here. Use Rename in the menu at the top of the screen instead.",
  "reload-plugins": () => {
    let e = Xf() ? "chat" : "session";
    return US()
      ? `Reloading plugins by command isn't available here. This ${e} usually picks up plugin changes before your next message. If it doesn't, start a new ${e}.`
      : "Reloading plugins by command isn't available here. To use changed plugins, start a new session.";
  },
};
function QNi() {
  let e = c();
  return e
    ? `Plan usage isn't shown in this chat. To see it, open Settings \u2192 Usage on claude.ai: ${f9(e, s.SESSION_INGRESS_URL)}/settings/usage`
    : void 0;
}
function u(e) {
  return _p(e, s.SESSION_INGRESS_URL);
}
function c() {
  let e = s.CLAUDE_CODE_REMOTE_SESSION_ID;
  if (!e) return;
  try {
    return qh(zv(e, "CLAUDE_CODE_REMOTE_SESSION_ID"));
  } catch {
    return;
  }
}
function ZNi(e, o) {
  let n = ks(e, o),
    i = c();
  if (!i) return m(n);
  if (!n) return;
  let a = f()[n.name];
  if (a !== void 0 && Xf()) return "This command isn't available in a chat.";
  let r = a ?? (We() ? y[n.name] : void 0);
  return r ? r({ remoteSessionId: i }) : void 0;
}
export { QNi, ZNi };
