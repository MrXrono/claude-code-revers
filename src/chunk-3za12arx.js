// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Lg } from "/$bunfs/root/chunk-16659z4r.js";
import { o, T, M, x, j, I, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { sO } from "/$bunfs/root/chunk-we8hdwty.js";
import { Cn } from "/$bunfs/root/chunk-n8pccja5.js";
import { Atn, tl, Nkt } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { MRe, lVl, dVl } from "/$bunfs/root/chunk-yr9fp3em.js";
import { tyr, Azn } from "/$bunfs/root/chunk-hpwpww6x.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { gh } from "/$bunfs/root/chunk-n69ztfvn.js";
var oe = (e, t) => ({ kind: e, details: t });
var Yv = (e, t = []) => ({ kind: "refused", refusal: oe(e, t) });
var ie =
  "Publishing from a cloud session isn't offered yet, and the plugin's files are in this cloud session, where the Claude app or a terminal on your computer can't reach them. Nothing was sent.";
var se = () => !ye() && !s.DISABLE_LOGIN_COMMAND;
var ne = () => {
  let e = tl(Azn);
  return (
    (e === "cache_miss" || e === "route_missing") &&
    !Nkt(Azn) &&
    Atn({ restrictions: {}, compliance_taints: [] }, Azn, sO())
  );
};
var re =
  "Claude Code couldn't load your organization's policy, so publishing from here is off for now: try again in a moment, or publish this plugin from claude.ai. Nothing was sent.";
var LSs = 52428800;
var ZPi = 1e4;
var ae = Object.freeze({
  "flag-off": "Publishing plugins isn't available in this session. Nothing was sent.",
  "third-party":
    "Publishing goes through claude.ai, and this session uses another provider. Nothing was sent.",
  bare: "Publishing is off under --bare. Nothing was sent.",
  "traffic-off":
    "Publishing is off while nonessential traffic is disabled (CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC). Nothing was sent.",
  policy:
    "Your organization's policy doesn't allow publishing from Claude Code: publish this plugin from claude.ai. Nothing was sent.",
  "cloud-session":
    "Publishing from a cloud session isn't offered yet. Publish from the Claude app or from a terminal on your own computer. Nothing was sent.",
  "signed-out": "Publishing needs a claude.ai sign-in. Sign in with /login, then publish again.",
  "no-organization":
    "This session is signed in by the app that started it, which didn't say which organization that is. Publish this plugin from claude.ai, or ask Claude in a terminal session signed in to claude.ai. Nothing was sent.",
  "nobody-to-ask":
    "Publishing waits for your answer, and this session has nobody to ask. Ask Claude to publish it in a session of your own. Nothing was sent.",
  "other-question":
    "The answer that came back was to another question than the one this session asked, so nothing was sent. Ask Claude to publish again.",
  "network-path":
    "That path names a place on the network, which publishing does not open. Nothing was read or sent.",
  "read-denied":
    "This session's permissions don't allow reading that folder, or a file in it that would be sent. Nothing was sent.",
  "write-denied":
    "This session's permissions don't allow writing the manifest this publish would add to the folder. Nothing was written or sent.",
  "no-folder": "No folder at that path. Nothing was sent.",
  "not-a-plugin":
    "That folder holds no plugin: no manifest, commands, skills, agents or hooks. Nothing was sent.",
  findings: "The plugin didn't pass validation. Fix these, then publish again. Nothing was sent.",
  "too-many-files": `The plugin has more than ${ZPi} files to send. Name what isn't part of it in .gitignore. Nothing was sent.`,
  "too-large": `The plugin is larger than ${wn(LSs)}, the most publishing sends. Nothing was published.`,
  unreadable: "Part of the folder couldn't be read, so nothing was sent.",
  changed: "The folder changed while it was being published, so nothing was sent. Publish again.",
  unwritten: "The manifest couldn't be written to .claude-plugin/plugin.json, so nothing was sent.",
  stopped: "Publishing was stopped.",
  failed: "Publishing ran into an error and stopped.",
  "not-served":
    "claude.ai doesn't offer publishing from Claude Code for your organization yet. Nothing was sent.",
  "sign-in-scope":
    "This session's sign-in doesn't allow publishing plugins. If the Claude app asks you to sign in again, do that, then publish again. Otherwise publish this plugin from claude.ai, or ask Claude in a terminal session signed in to claude.ai. Nothing was published.",
  "needs-browser":
    "For your security, claude.ai needs to confirm it's you in a web browser, which it can't do through this session. So this plugin can only be published from claude.ai. Nothing was published.",
  "publishing-off":
    "Your organization doesn't accept member submissions. The upload is on your own shelf on claude.ai (My Uploads), where only you see it and where you can remove it. An administrator chooses a publishing policy in the organization settings.",
  "creation-off":
    "Your organization has plugin creation turned off. An administrator turns it on in the organization settings on claude.ai.",
  exists: "A plugin of this name is already in your uploads on claude.ai, and it was not replaced.",
  invalid: "claude.ai didn't take the plugin: it failed validation.",
  "shelf-full": "Your uploads on claude.ai are full. Remove one there, then publish again.",
  scan: "The plugin didn't pass the security scan on claude.ai, so it wasn't submitted. It is on your own shelf, where only you see it.",
  "scan-pending":
    "The security scan of the plugin is still running. Publish again in a few minutes.",
  "not-current":
    "The new version is saved to your uploads on claude.ai, but it isn't the plugin's current version there, so nothing was sent to your organization. Open the plugin on claude.ai, make the new version current, and publish it from there.",
  "already-pending":
    "Your earlier submission of this plugin is still waiting for review. To send this version instead, withdraw that submission from the plugin's page on claude.ai, then publish again.",
  "installs-for-members":
    "A plugin published under this name may be installed automatically for some or all of your organization's members, so it can only be published from claude.ai. Nothing was sent to your organization. Publish it from your uploads on claude.ai.",
  "nothing-new": "This version is already in your organization's library.",
  "in-progress":
    "An earlier submission of this plugin is being published. Publish again once it is in the library.",
  "needs-admin": "This update needs an administrator: ask one to publish it from claude.ai.",
  "needs-org-settings":
    "This update needs a change to the organization's settings on claude.ai first. Ask an administrator.",
  "name-conflict":
    "An item with this name is already in your organization's library. Rename yours and publish again.",
  "library-full": "Your organization's library is full. An administrator makes room on claude.ai.",
  legal:
    "Your organization requires an attestation with each submission. Publish this plugin from claude.ai.",
  busy: "claude.ai was busy with this plugin or did not answer. Publish again in a moment.",
  other: "claude.ai didn't take the plugin.",
});
var le =
  "Publishing needs a claude.ai sign-in, and this session has none it can publish on. Publish this plugin from claude.ai, or ask Claude to publish it from a session signed in to claude.ai.";
function ue(e) {
  if (e === "signed-out" && !se()) return le;
  if (e === "policy" && ne()) return re;
  if (e === "cloud-session" && Lg()) return ie;
  return ae[e];
}
function pe(e) {
  return e.kind === "published"
    ? [
        "Send colleagues this link to add it: " + Xt(e.link),
        "In Claude Code, they can also add the organization library under " +
          "/plugin \u2192 Marketplaces, then run /plugin install " +
          Xt(e.install),
      ]
    : [];
}
var ugr = (e) => `${mn().CLAUDE_AI_ORIGIN}/customize/plugins/` + encodeURIComponent(e);
var de = Object.freeze({
  published: "published to your organization's library.",
  "in-review":
    "uploaded to your shelf and sent to your organization for an administrator's review. It reaches the library once approved.",
  publishing:
    "uploaded to your shelf and approved. It is on its way into your organization's library.",
  "on-shelf":
    "uploaded to your own shelf on claude.ai, and not submitted yet: its scan was still running when the wait for it ended. Submit it from claude.ai once the scan has passed.",
});
var fe = 40;
var cul = (e) =>
  [e.verdict ?? ""].filter(Boolean).map((t) => "Security scan on claude.ai: " + Xt(t, fe));
var me = (e) => [
  de[e.kind],
  ...[e].flatMap((t) => ("verdict" in t ? [t] : [])).flatMap(cul),
  ...[e]
    .filter((t) => "isUnscanned" in t && t.isUnscanned)
    .map(() => "claude.ai didn't run a security scan on this plugin."),
  ...pe(e),
  ...[e].flatMap((t) => ("id" in t ? [t.id] : [])).map((t) => `Follow it on claude.ai: ${ugr(t)}`),
];
var HSs = (e) => Xt([e.name, e.version].filter(Boolean).join(" "));
var he = " (the plugin's own version; the library numbers its copies itself)";
var ce = (e) => HSs(e) + (e.version ? he : "");
function eOi(e) {
  return e.kind === "refused"
    ? [ue(e.refusal.kind), ...e.refusal.details.map((i) => Xt(i))]
    : me(e).map((i, n) => (n === 0 ? `${ce(e.manifest)}: ` : "") + i);
}
var ge = (e) => ({ type: "other", reason: e });
var be = (e) => ({ behavior: "deny", message: e, decisionReason: ge(e) });
var tOi = (e, t = []) =>
  be(
    eOi(Yv(e, t)).join(`
`),
  );
var aul = 300;
var xe = 4000;
var we = 128;
var Tvo = 4096;
var bDe = 2 * Tvo + we;
var Avo = 500;
var lul = f(() =>
  u({
    digest: o().regex(gh).describe("What a yes binds to: the publish is of this, or refused."),
    title: o().max(bDe),
    organization: u({ id: o().max(bDe), name: o().max(bDe).optional() }),
    plugin: u({ name: o().max(bDe), version: o().max(bDe).optional() }),
    folder: o().max(bDe),
    mode: j(["new", "replace"]).describe("Whether a plugin of this name on the shelf is replaced."),
    steps: I(o().max(bDe)).max(Avo).describe("What a yes sets off, a sentence each, in order."),
    warnings: I(o().max(bDe))
      .max(Avo)
      .describe(
        "What the person is warned of, a sentence each: a file sent although its name is one a secret hides under, and that other entries stay behind unnamed.",
      ),
    writes: u({ path: o().max(bDe), text: o().max(xe) })
      .optional()
      .describe("The manifest a yes writes into the folder first, if any."),
    sends: u({ files: T(), bytes: T() }).describe("The whole count and size of what is sent."),
    files: I(
      u({
        path: o().max(bDe),
        bytes: T(),
        sha256: o().regex(gh),
        runs: M().describe("Whether it is sent as runnable."),
      }),
    )
      .max(Avo)
      .describe("The files sent, in the order of their paths."),
    staying: T().describe("How many entries stay on the machine and are counted here."),
    stays: I(
      u({
        path: o().max(bDe),
        why: j([
          "link",
          "hard-link",
          "ignored",
          "secret",
          "never",
          "generated",
          "special",
          "backslash",
        ]),
        words: o().max(bDe),
      }),
    )
      .max(Avo)
      .describe("The entries that stay and are named, each with why."),
    list: u({ sha256: o().regex(gh), path: o().max(bDe).optional() }).describe(
      "The list, a line each, of every file sent and every entry that stays and is named, and a last line saying so where entries stay unnamed: its sha256, and the file that holds it.",
    ),
    unnamed: u({ files: T(), stays: T() })
      .optional()
      .describe(
        "Present only when the lists are over the bound: how many files and entries they do not name. The list file names them.",
      ),
  }),
);
var _e = 1024;
var Ae = bDe;
var Re = 100;
var Se = 2 * Avo + Re;
var dul = f(() =>
  Ne({
    path: o()
      .min(1)
      .max(_e)
      .describe(
        "The plugin's folder on this machine: the one that holds .claude-plugin/plugin.json, or a mod's hooks/ where there is no manifest yet.",
      ),
    destination: x("organization")
      .optional()
      .describe(
        "Where to publish. The one destination is the library of the organization the session is signed in to.",
      ),
    description: o()
      .max(aul)
      .optional()
      .describe(
        "What the plugin does, in a sentence: used only for a manifest written for a folder that has none.",
      ),
    replace: M()
      .optional()
      .describe(
        "True only when the person said to replace the plugin of the same name that is already in their uploads on claude.ai.",
      ),
    shown: I(o().max(Ae))
      .max(Se)
      .optional()
      .describe(
        "Leave out. The tool fills it for the question the person answers: the organization, the folder, the steps, and the files sent.",
      ),
    question: lul()
      .optional()
      .describe(
        "Leave out. The tool fills it with the same question as data, for a surface that draws its own: what a yes binds to, every file sent, and the entries that stay and are named.",
      ),
  }),
);
var Oe = 4000;
var ze = (e) => ({
  state: e.kind,
  refusal: e.kind === "refused" ? e.refusal.kind : void 0,
  lines: eOi(e),
});
var Ce = f(() =>
  Ne({
    state: j(["published", "in-review", "publishing", "on-shelf", "refused"]),
    refusal: o().optional(),
    lines: I(o()),
  }),
);
function Ie(e) {
  let i = typeof e === "object" && e !== null && "path" in e ? e.path : void 0;
  return typeof i === "string" ? i : "";
}
var NSs = Cn({
  registryToolId: "cc896784-8131-5c27-9e47-e8841d71b9b3",
  name: MRe,
  whenToUse:
    "When the user asks to share or publish a plugin or a mod with their team or organization, use it and not zipping, uploading or sending the files by other means; it asks the user before anything is sent.",
  searchHint: "publish or share a plugin or mod with the team or organization library",
  shouldDefer: !0,
  backgrounding: "never",
  maxResultSizeChars: Oe,
  async description() {
    return lVl;
  },
  async prompt() {
    return dVl;
  },
  get inputSchema() {
    return dul();
  },
  get outputSchema() {
    return Ce();
  },
  userFacingName() {
    return "Publish plugin";
  },
  isEnabled() {
    return tyr();
  },
  isConcurrencySafe() {
    return !1;
  },
  isReadOnly() {
    return !1;
  },
  requiresUserInteraction() {
    return !0;
  },
  toAutoClassifierInput(e) {
    return y(e);
  },
  getToolUseSummary() {
    return "Publish a plugin to your organization's library on claude.ai";
  },
  getPath(e) {
    return Ie(e);
  },
  renderToolUseMessage(e) {
    return e.path ?? "";
  },
  create(e) {
    let t = { ...e, tool: NSs };
    return {
      permissionCheckFailureDecision() {
        return tOi("failed");
      },
      async checkPermissions(i, n) {
        let { default: r } = await import("/$bunfs/root/chunk-pnpd4p15.js");
        return r.check(i, n, t);
      },
      async call(i, n) {
        let { default: r } = await import("/$bunfs/root/chunk-tt8vn96a.js");
        return { data: ze(await r.run(i, n, t)) };
      },
    };
  },
  mapToolResultToToolResultBlockParam(e, t) {
    return {
      type: "tool_result",
      tool_use_id: t,
      ...(e.state === "refused" && { is_error: !0 }),
      content: y(e),
    };
  },
});
export { Tvo, bDe, aul, Avo, lul, dul, Yv, LSs, ZPi, ugr, cul, HSs, eOi, tOi, NSs };
