// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { AGt, B, K, We, TT, r_, bpi, W4a, Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { $e, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { ne, Dw } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Hv } from "/$bunfs/root/chunk-we8hdwty.js";
import { S6 } from "/$bunfs/root/chunk-dp4gr656.js";
import { uJe } from "/$bunfs/root/chunk-2f28sjd2.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { kvt, sYo, Uh, S, sr, vo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { oA, Aa } from "/$bunfs/root/chunk-km97xqf9.js";
import { Ts, iPd } from "/$bunfs/root/chunk-16659z4r.js";
import { BVe } from "/$bunfs/root/chunk-dbp7h2th.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { dr, An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Rk } from "/$bunfs/root/chunk-fec5znh0.js";
import { Mae, BAd, JR } from "/$bunfs/root/chunk-02075ryk.js";
import { yn } from "/$bunfs/root/chunk-amve48s7.js";
import { Bt, si, st, z8o, K8o } from "/$bunfs/root/chunk-1qref4py.js";
import { nl } from "/$bunfs/root/chunk-4011cz61.js";
import { fOn, pOn } from "/$bunfs/root/chunk-rm6a714h.js";
import { um } from "/$bunfs/root/chunk-xzkd689e.js";
import { fr, _ie } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Y, qoo, jN, zke, t4o, t9e } from "/$bunfs/root/chunk-t7bdwc06.js";
import { oie } from "/$bunfs/root/chunk-z69z4cas.js";
import { dOn } from "/$bunfs/root/chunk-9y1kjctc.js";
import { is } from "/$bunfs/root/chunk-80k2nq3k.js";
import { Fl } from "/$bunfs/root/chunk-g094wmcq.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { posix as Xe } from "path";
var Q = /-of-([0-9a-f-]{36})(?=(?:-agent-[\w-]+)?(?:\.md)?$)/i,
  _e = 255;
function Coo(e, o) {
  let t = Uh() ? ct(o) : null;
  return t === null ? e : `${e}-of-${t.toLowerCase()}`;
}
function M6r(e) {
  return e.replace(Q, "");
}
function ren(e) {
  return /\.md$/i.test(e) ? ct(Q.exec(e.slice(-_e))?.[1])?.toLowerCase() : void 0;
}
function Gf(e) {
  i(e);
  try {
    Ct().markIncomplete(void 0, AGt);
  } catch {}
}
import { lstatSync as Le, opendirSync as Ne } from "fs";
var _ = 1024,
  Jbt = /^[A-Za-z0-9_][A-Za-z0-9_-]{0,127}$/,
  Fe = /(?:(?![\u200c\u200d])[\p{Cc}\p{Cf}]|[\u2028\u2029])+/gu;
function WI(e, o = _) {
  if (typeof e !== "string") return;
  let t = uJe(Dw(e)).replace(Fe, " ").replace(/ {2,}/g, " ").trim();
  if (t === "") return;
  return t.length > o ? `${ne(t, o)}\u2026` : t;
}
var je =
    /(?:^|[^\w.@\uff20-]|\\[nr])claude(?:\.exe|\.cmd|\.ps1)?(?![\w.@/-]|:\/)|\b(?:p?npx|bunx|dlx|npm exec|bun x)\s[^\n;&|]{0,64}\/claude-code|claude-code\/cli\.js/,
  F =
    /(?:^|[>;&|\n])[ \t]*(?:cd|which|grep|rg|pgrep|pkill|brew[ \t]+\w+)[ \t]+(?:-[\w=-]{1,32}[ \t]+){0,3}["']?[^\s;&|(`"'<]{0,256}?claude\b|\/tmp\/claude\b|claude(?:-code|\.exe|\.cmd)?(?:@[\w.^~-]{1,64})?["']?[ \t]+(?:-v|-h|--version|--help|auth|setup-token|update|upgrade|install|doctor|(?:mcp|plugins?)[ \t]+(?:[\w-]{1,32}[ \t]+)?(?:-h|--help)|mcp[ \t]+(?:list|get|add(?:-json)?|remove|login|logout)|plugins?[ \t]+(?:install|uninstall|list|update|enable|disable|marketplace|validate))(?![\w-])(?![^\n;&|]{0,256}\s(?:-p|--print)\b)/g,
  He =
    /(?:^|[^\w.-])(?:tmux|byobu|zellij|wezterm|kitty|ssh|autossh|mosh|docker(?:-compose)?|podman|nerdctl|kubectl|devcontainer|lxc|incus|limactl|multipass|distrobox|wsl|sudo|doas|runuser|pkexec|runas|osascript|systemd-run|launchctl|crontab|schtasks)(?:\.exe)?(?![\w./\\-])|(?:^|[^\w.-])(?:screen\s+(?:-|claude)|su\s+(?:[\w.-]+\s+)?-|open\s+-n?a\s|env\s+(?:-\w*i|-\s|--ignore-environment))/,
  Be =
    /claude\S{0,64}[ \t](?:[^\n;&|]{0,256}?[ \t])?(?:ultrareview|--cloud|--remote|--teleport)(?![\w-])/,
  Ge = /claude\S{0,64}[ \t]+(?:-[\w=-]{1,32}[ \t]+){0,3}(?:logs|attach)(?![\w/-])/,
  U =
    /(?:^|[;&|]|[$<]\(|="?`|[^\\]\n|\$\w{1,64}[ \t]{0,8}=|[ \t]-exec(?:dir)?[ \t])[ \t({!]{0,32}(?:(?:\w{1,64}=(?:"[^"\n]{0,256}"\S{0,256}|(?!")\S{0,256})|-u[ \t]\w{1,64}|-(?!u[ \t](?!claude\b)\w{1,64}[ \t])\S{1,32}(?:[ \t]{1,8}(?:\d{1,8}|\{\}))?|\/\S{1,32}|g?timeout(?:[ \t]-\S{1,32}){0,3}[ \t][\d.]{1,8}[smhd]?|if|while|until|do|then|else|eval|exec|command(?![ \t]{1,8}-)|nice|nohup|setsid|time|xargs|parallel|caffeinate|stdbuf|uv[ \t]run(?![ \t]{1,8}-)|cmd|pwsh|powershell|env|(?:ba|z)?sh)[ \t]{1,8}){0,8}(?:["']?(?:[^\s;&|"']{0,256}[\\/])?claude(?:\.exe|\.cmd|\.ps1)?|["'][^"'\n]{0,256}[\\/]claude(?:\.exe|\.cmd|\.ps1)?["']|"?\$\(which claude\)"?)(?![^\s;<>&])(?![ \t]{0,8}=)|\b(?:p?npx|bunx|dlx|npm exec|bun x)\s[^\n;&|]{0,64}anthropic-ai\/claude-code(?![\w-])|claude-code\/cli\.js/,
  L = 32000,
  Ve = /\s--(?:bg|background|routine)(?![\w-])|[^\s;&|<>][ \t]{0,8}&(?=[\s)]|$)/,
  qe =
    /[\\/:%]temp%?(\\{1,4})claude(?=\1(?:[a-mo-qsu-z]--|(?!0{0,2}(?:1[125]|40))[\da-f]{16}\b|s\1\d{12}\b))/gi,
  ze = /claude-code\\{1,4}cli\.js/,
  tva = /<\/bash-input><bash-stdout>[^<]*<\/bash-stdout><bash-stderr>[^<]*<\/bash-stderr>/g;
function D(e) {
  return e.includes("claude") ? C([e, e.replace(/\\\n[ \t]*/g, " ")]) : [];
}
function D6r(e) {
  for (let o of D(e))
    if (Be.test(o)) A(o, "cloud_flag");
    else if (Ge.test(o) && (o.length > L || U.test(o))) A(o, "job_output");
    else if (He.test(o)) A(o, "listed_program");
}
function nva(e, o = !1) {
  let t = [...pOn().keys()],
    n = e.length > L,
    a = (t.length > 0 ? D(e) : []).filter((r) => n || U.test(r.replace(F, " "))),
    g = a.at(-1);
  if (g !== void 0 && !t.some(Qe)) {
    let r = Ve.test(g.slice(g.indexOf("claude"))),
      u = o ? "no_note_running" : r ? "no_note_background" : "no_note";
    a.forEach((T) => A(T, n ? "no_note_long" : u));
  }
}
var Ke = 1000,
  I = se(new Set(), (e) => e.clear());
function Cad(e, o) {
  let t = { text: e, startedAt: Date.now(), printedAt: o };
  if (!We()) I.add(t);
  return () => I.delete(t);
}
async function Rad() {
  for (let e of [...I]) {
    let o = await e.printedAt();
    if (o !== void 0 && o - e.startedAt > Ke && I.delete(e)) nva(e.text, !0);
  }
}
function X(e) {
  let o = e.replace(/\/home\/claude(?![\w./-])/g, "/home");
  D6r(o),
    D(o)
      .filter((t) => o.length > L || U.test(t.replace(F, " ")))
      .forEach((t) => A(t, "no_note"));
}
function Qe(e) {
  try {
    if (!fOn(e).every((t) => Le(t).isDirectory())) return !1;
    let o = Ne(e);
    try {
      return o.readSync() !== null;
    } finally {
      o.closeSync();
    }
  } catch {
    return !1;
  }
}
var Ye =
  /\b(?:cd|brew[ ]\w+)[ ]["']?(?:\S{0,256}[\\/])?claude(?:\.exe|\.cmd|\.ps1)?["']?[ ]-(?!-version|-help|[vh]\b)/;
function xad(e) {
  A(e.length < _ && !Ye.test(e) ? e : "claude", "no_note");
}
function L6r(e) {
  let o = e.indexOf(`<${S6}>`);
  if (o !== -1)
    D(
      e.slice(o).replace(
        tva,
        `
`,
      ),
    ).forEach((t) => A(t, "bash_input"));
}
function A(e, o) {
  try {
    let t = e.replace(F, " ").replace(qe, " ");
    if (!je.test(t) && !ze.test(t)) return;
    let n = Ct(),
      a = n.records(void 0).length;
    if (
      (n.recordSessionEvent(void 0, { source: { type: "unknown", id: null } }),
      n.records(void 0).length > a && !We() && Hv(sYo) && (Uh() || !o.startsWith("no_note")))
    )
      c("api_data_flow_unlinked_claude", { reason: p(o) });
  } catch (t) {
    i(t);
  }
}
var Je = /\/\.claude[^/]*\/projects\/[^/]+\//i,
  Ze = /\/\.claude[^/]*\/plans\/[^/]+\.md$/i,
  eo = /^[^:\n]{1,4096}?\.(?:jsonl|md)(?=[:-])/gim,
  oo = 262144,
  to = 1000;
function w() {
  Ct().recordSessionEvent(void 0, { source: { type: "unknown", id: null } });
}
function no(e) {
  return /\.jsonl$/i.test(e) ? Je.test(e) : Ze.test(e);
}
function J(e) {
  let o = r_(),
    t = o?.shell ?? o?.directory?.path ?? "/";
  if (
    e.some((a) => {
      let g = Xe.resolve(t, a.trim()),
        r = ren(g);
      return r === void 0 ? no(g) : r !== B().toLowerCase();
    })
  )
    w();
}
function Pad() {
  try {
    if (We()) w();
  } catch (e) {
    Gf(e);
  }
}
function Z(e, o) {
  try {
    if (!We()) return;
    if (TT()) {
      w();
      return;
    }
    let t = e === xe ? o.file_path : e === vo ? o.path : void 0;
    if (Rk(t)) J([t]);
    if (typeof o.command === "string") X(o.command);
  } catch (t) {
    Gf(t);
  }
}
function ee(e, o) {
  try {
    if (e === vo && k(o) && We()) {
      let { content: t, filenames: n } = o,
        a = typeof t === "string" ? t : "",
        g = Array.isArray(n) ? n.filter(Rk) : [];
      if (g.reduce((T, f) => T + f.length, a.length) > oo) {
        w();
        return;
      }
      let u = new Set([...(a.match(eo) ?? []), ...g]);
      if (u.size > to) {
        w();
        return;
      }
      J([...u]);
    }
  } catch (t) {
    Gf(t);
  }
}
var vPe = "GitStatusCheck";
function Qbt(e) {
  return e.name === "GitStatusCheck" && e.mcpInfo === void 0;
}
var Oad =
    "When auto mode's server needs the git state, Claude Code runs it for you. Don't use it yourself: to read the status, use git in the shell.",
  ova = "Read the git state that auto mode's requests carry, for the session's current folder",
  Iad =
    "Reads the git state of the session's current folder, in the form auto mode's requests carry it: the folder, the repository root, whether the tree is clean and, when they were read, counts of changed files, a list of them, the branch and the remotes. Claude Code runs this tool when auto mode asks for it, so don't call it yourself. A result with status null says nothing about the working tree.";
var oe = [Ee, kt, xe, Bt, st, si, sr, vo, nl, is, vPe];
var H6r = Symbol("check does not decide"),
  Roo = "toolu_plugin_check";
function Mad(e) {
  return (
    e?.behavior === "deny" &&
    (e.invalidInput === !0 ||
      (e.decisionReason.type === "other" &&
        [BVe, "permission check failed"].includes(e.decisionReason.reason)))
  );
}
var ro = new Ue(() => new Map()),
  te = new Ue(() => new Map()),
  re = new Ue(() => new Set()),
  so = 256;
function rva(e, o) {
  if (e === void 0 || o === "") return;
  let t = re.of(e);
  if ((t.add(o), t.size > so)) {
    let [n] = t;
    if (n !== void 0) t.delete(n);
  }
}
function ie(e, o) {
  return e !== void 0 && (te.peek(e)?.has(o) ?? !1);
}
function Dad(e, o) {
  return e !== void 0 && (re.peek(e)?.delete(o) ?? !1);
}
function Cge(e, o) {
  let t = e && te.peek(e)?.get(o);
  return t && VO(e, o) === t.runner ? t.check : void 0;
}
function VO(e, o) {
  return e && ro.peek(e)?.get(o);
}
var io = new Set(oe);
function Yk(e) {
  return io.has(e) && K();
}
function ae(e, o) {
  if (!Yk(e)) return;
  throw (
    m("native_tool_never_runs_here", e, { has_session: o !== void 0 }),
    new de(
      `${e} is unavailable: this session runs file and shell tools only in its cloud environment, and this call could not be sent there. Retrying will not help.`,
    )
  );
}
var le = { result: !0 };
class V8e extends Error {
  code;
  noteBehindResult;
  constructor(e, o) {
    super(e);
    this.code = o;
    this.name = "NativeToolElsewhereError";
  }
}
class de extends Error {
  constructor(e) {
    super(e);
    this.name = "NeverRunsInThisProcessError";
  }
}
function ao(e) {
  if (e instanceof V8e || $e(e)) return e;
  let o = oie(um(d(e), 2000));
  if (e instanceof Error && Object.isExtensible(e))
    return (Object.defineProperty(e, "message", { value: o, writable: !0, configurable: !0 }), e);
  return new V8e(o);
}
async function ue(e, o, t, n, a, g, r) {
  let u;
  Z(e.name, t);
  try {
    u = (await o(e.name, t, n, a)) ?? {};
  } catch (x) {
    throw ao(x);
  }
  let { output: T, afterRead: f, subagentFrameResult: h, fieldsFromThisSide: R } = u,
    P = (e.outputSchemaAcrossProcesses ?? e.outputSchema)?.safeParse(T);
  if (P?.success !== !0) {
    f?.unreadable();
    let x = e.isReadOnly?.(t) === !0 && e.name !== nl;
    throw new V8e(
      x
        ? `${e.name} ran, but its result could not be read. It changes nothing, so it is safe to run again.`
        : `${e.name} ran, but its result could not be read. Check its effect before running it again.`,
      "ANSWER_LOST",
    );
  }
  f?.ok(), ee(e.name, P.data);
  let b = R === void 0 ? P.data : { ...P.data, ...R },
    v = e.fromAnotherProcess?.(b, t, g, r, a.agentId, a.options?.tools) ?? {},
    O = [...(v.newMessages ?? []), ...(u.newMessages ?? [])],
    z = h ?? v.subagentFrameResult;
  return {
    data: v.data ?? b,
    ...(O.length > 0 && { newMessages: O }),
    ...(z !== void 0 && { subagentFrameResult: z }),
  };
}
function Zbt({ loopModel: e, availabilityFallback: o }) {
  return o !== void 0 && o.fallbackModel === e ? o.primaryModel : e;
}
function xc(e) {
  return e.options.refreshMcpClients?.() ?? e.getMcp?.().clients ?? e.options.mcpClients;
}
function Zse(e) {
  if (!e) return;
  let o = e.find((t) => t.type === "connected" && t.name === "ide");
  return o?.type === "connected" ? o : void 0;
}
function AB() {
  return N() && bpi();
}
function BNe() {
  return !1;
}
function Lad(e) {
  return e === "proactive" && AB();
}
function EPe() {
  return N() && W4a();
}
function N() {
  return !Zn() && !s.CLAUDE_CODE_DISABLE_ATTACHMENTS;
}
function tOn() {
  if (!N()) return "session_excluded";
  return bpi() ? void 0 : "gate_off";
}
function N6r() {
  return "bare, or attachments disabled";
}
function Had({ level: e, source: o, entryMode: t, entryModeDecidedByLevel: n }) {
  l("tengu_proactivity_startup", {
    level: p(e),
    source: p(o),
    entry_mode: p(t),
    entry_mode_decided_by_level: n,
  });
}
function Uke({ getProactivityLevel: e }) {
  if (AB()) return e();
  return;
}
function sen(e) {
  let o = {
    get agentId() {
      return e.agentId;
    },
    get session() {
      return e.session;
    },
    get storageV5() {
      return e.storageV5;
    },
    get credentials() {
      return e.credentials;
    },
    get queuedNotificationsRegistry() {
      return e.queuedNotificationsRegistry;
    },
    get messageQueue() {
      return e.messageQueue;
    },
    get taskRegistry() {
      return e.taskRegistry;
    },
    get toolState() {
      return e.toolState;
    },
    runTaskHooks: (t, ...n) => t(...n, void 0, e),
    get agentContext() {
      return kvt(e);
    },
    get hookOrigin() {
      return e.hookOrigin;
    },
    get hookCaller() {
      return e.hookCaller;
    },
    get agentCall() {
      return e.agentCall;
    },
    get pluginSteered() {
      return e.pluginSteered;
    },
    get modShaped() {
      return e.modShaped;
    },
    get forRemoteExecution() {
      return e.forRemoteExecution;
    },
    get spawnedByWorkflowRunId() {
      return e.spawnedByWorkflowRunId;
    },
    get hookServesModel() {
      return e.hookServesModel;
    },
    get pluginUnnamed() {
      return e.pluginUnnamed;
    },
    get innerCall() {
      return e.innerCall;
    },
    get agentWorktree() {
      return e.agentWorktree;
    },
    get readFileState() {
      return e.readFileState;
    },
    get getFileHistoryState() {
      return e.getFileHistoryState;
    },
    get applyFileHistoryOp() {
      return e.applyFileHistoryOp;
    },
    get dynamicSkillDirTriggers() {
      return e.dynamicSkillDirTriggers;
    },
    get nestedMemoryAttachmentTriggers() {
      return e.nestedMemoryAttachmentTriggers;
    },
    get setArtifactReadVersion() {
      return e.setArtifactReadVersion;
    },
    get getArtifactReadObservation() {
      return e.getArtifactReadObservation;
    },
    get tools() {
      return e.options.tools;
    },
    baseTools: () => e.options.toolCatalog.getAllBaseTools(),
    get isNonInteractiveSession() {
      return e.options.isNonInteractiveSession;
    },
    get hasSpendCap() {
      return e.options.maxBudgetUsd !== void 0;
    },
    get messageClientPlatform() {
      return e.options.messageClientPlatform;
    },
    mcpClients: () => [...xc(e)],
    get turnMcpClients() {
      return e.options.mcpClients;
    },
    get isolationLatch() {
      return e.isolationLatch;
    },
    permissions: () => Y(e),
    get setToolPermissionContext() {
      return e.setToolPermissionContext;
    },
    get appendSystemMessage() {
      return e.appendSystemMessage;
    },
    modelFacts: () => e.modelFacts,
    loopModel: () => e.loopModel,
    modelBeforeFallback: () => Zbt(e),
    modelNamedForLoop: () => zke(e),
    autoCompactWindow: () => e.options.autoCompactWindow,
    contextRoom: () => e.contextRoom,
    appliedEffort: () => qoo(e, { model: e.modelFacts }),
    effortLevel: () => jN(e),
    helperEffortFor: (t) => t4o(e, t),
    thinkingConfig: () => t9e(e),
    resolverState: () => {
      let { teamContext: t, agentNameRegistry: n, tasks: a, sendMessagePins: g } = e.getAppState();
      return { teamContext: t, agentNameRegistry: n, tasks: a, sendMessagePins: g };
    },
    inboxMessages: () => e.getAppState().inbox.messages,
    setSendMessagePins: (t) =>
      e.setAppState((n) => {
        let a = t(n);
        return a.sendMessagePins === n.sendMessagePins
          ? n
          : { ...n, sendMessagePins: a.sendMessagePins };
      }),
    get teammateContext() {
      return e.teammateContext;
    },
    get agentLifecycle() {
      return e.agentLifecycle;
    },
    get toolAliases() {
      return e.options.toolAliases;
    },
    proactivitySetting: () => e.getProactivityLevel(),
    get sessionHooksRegistry() {
      return e.sessionHooksRegistry;
    },
    get refreshTools() {
      return e.options.refreshTools;
    },
    get admitsMcpTool() {
      return e.options.admitsMcpTool;
    },
    get refreshMcpClients() {
      return e.options.refreshMcpClients;
    },
    get stickyBetas() {
      return e.stickyBetas;
    },
    get agentDefinitions() {
      return e.options.agentDefinitions;
    },
    get appendSystemPrompt() {
      return e.options.appendSystemPrompt;
    },
    proactivityLevel: () => Uke(e),
    replBridgeEnabled: () => e.getAppState().replBridgeEnabled,
    todos: {
      get: (t) => e.getAppState().todos[t],
      set: (t, n) => e.setAppState((a) => ({ ...a, todos: { ...a.todos, [t]: n } })),
    },
    markEndedByModel: () => e.setAppState((t) => ({ ...t, endedByModel: !0 })),
    get persistedToolResultFiles() {
      return e.persistedToolResultFiles;
    },
    artifactRead: {
      getAppState: () => e.getAppState(),
      get permissionLayers() {
        return e.permissionLayers;
      },
      get toolDecisions() {
        return e.toolDecisions;
      },
      get agentCall() {
        return e.agentCall;
      },
      get allowGivenBy() {
        return e.allowGivenBy;
      },
      get forRemoteExecution() {
        return e.forRemoteExecution;
      },
      get forPromptShellCommand() {
        return e.forPromptShellCommand;
      },
      get permissionModeAtRequest() {
        return e.permissionModeAtRequest;
      },
      get agentContext() {
        return kvt(e);
      },
      get sessionFallback() {
        return e.sessionFallback;
      },
      get agentId() {
        return e.agentId;
      },
      get artifactRegistries() {
        return e.artifactRegistries;
      },
      get credentials() {
        return e.credentials;
      },
      get messages() {
        return e.messages;
      },
      get persistedToolResultFiles() {
        return e.persistedToolResultFiles;
      },
      get toolUseId() {
        return e.toolUseId;
      },
      get setArtifactContractTarget() {
        return e.setArtifactContractTarget;
      },
      get setArtifactReadVersion() {
        return e.setArtifactReadVersion;
      },
      get getArtifactReadObservation() {
        return e.getArtifactReadObservation;
      },
      get storageV5() {
        return e.storageV5;
      },
      get loopModel() {
        return e.loopModel;
      },
      get options() {
        return { isNonInteractiveSession: e.options.isNonInteractiveSession };
      },
    },
    webBrowser: () => e.getWebBrowser(),
    get setWebBrowserSlice() {
      return e.setWebBrowserSlice;
    },
    shellPermission: {
      getAppState: () => e.getAppState(),
      get permissionLayers() {
        return e.permissionLayers;
      },
      get forRemoteExecution() {
        return e.forRemoteExecution;
      },
      get forPromptShellCommand() {
        return e.forPromptShellCommand;
      },
      get permissionModeAtRequest() {
        return e.permissionModeAtRequest;
      },
      get sessionEnvVars() {
        return e.sessionEnvVars;
      },
      get toolState() {
        return e.toolState;
      },
      get options() {
        return { isNonInteractiveSession: e.options.isNonInteractiveSession };
      },
      get asksNoHost() {
        return e.asksNoHost;
      },
      get agentId() {
        return e.agentId;
      },
    },
    unlayeredPermissions: () => e.getAppState().toolPermissionContext,
    get sessionEnvVars() {
      return e.sessionEnvVars;
    },
    markPrResolvedThisSession: () => e.markPrResolvedThisSession(),
    get emitToolProgress() {
      return e.emitToolProgress;
    },
    mcpState: () => e.getMcp(),
    get turnStartIndex() {
      return e.turnStartIndex;
    },
    get queryTracking() {
      return e.queryTracking;
    },
    get spawnedBySkill() {
      return e.options.spawnedBySkill;
    },
    get spawnedByForkedSkill() {
      return e.options.spawnedByForkedSkill;
    },
    mcpCommands: () => e.getAppState().mcp.commands,
    tasks: () => e.getAppState().tasks,
    namedAgents: () => ({ agentNameRegistry: e.getAppState().agentNameRegistry }),
    setTaskKillState: (t) =>
      e.setAppState((n) => {
        let a = t(n);
        if (a.teamContext === n.teamContext && a.ultraplanSessionUrl === n.ultraplanSessionUrl)
          return n;
        return { ...n, teamContext: a.teamContext, ultraplanSessionUrl: a.ultraplanSessionUrl };
      }),
    messages: () => e.messages,
    sentToolDescription: (t) => e.sentToolDescription?.(t),
    inheritedMcpSkillMessages: () => e.inheritedMcpSkillMessages,
    waitsBeside: (t) =>
      e.sessionState?.getPendingActionDetails?.().some((n) => n.tool_use_id !== t) === !0 ||
      e.messageQueue.peek(Fl) !== void 0,
    get requestDialog() {
      return e.requestDialog;
    },
    get setActiveGoal() {
      let { applyMessageOp: t } = e;
      return t === void 0
        ? void 0
        : (n, a) =>
            dOn(
              n,
              {
                getAppState: e.getAppState,
                setAppState: e.setAppState,
                sessionHooksRegistry: e.sessionHooksRegistry,
                applyMessageOp: t,
              },
              a,
            );
    },
    activeGoal: () => e.getAppState().activeGoal,
    turnStartGoal: () => e.options.activeGoal,
    pauseActiveGoal: (t) =>
      e.setAppState((n) =>
        n.activeGoal === void 0
          ? n
          : { ...n, activeGoal: { ...n.activeGoal, paused: { reason: t } } },
      ),
  };
  if (pe())
    Object.defineProperty(o, "primitiveToolGrant", {
      get: () => e.primitiveToolGrant,
      enumerable: !0,
    }),
      Object.defineProperty(o, "replScriptCall", { get: () => e.replScriptCall, enumerable: !0 }),
      Object.defineProperty(o, "deliveryTurn", {
        value: () => {
          let t = e.getAppState();
          return {
            chainId: e.queryTracking?.chainId,
            mode: t.toolPermissionContext.mode,
            fastMode: t.fastMode ?? !1,
          };
        },
        enumerable: !0,
      });
  return o;
}
function KG() {
  return yn().markersModsRead;
}
function rat(e) {
  let o = KG(),
    t = o.size;
  if (e === "cleared") o.clear();
  else e.forEach((n) => o.add(n));
  if (o.size !== t) yn().saveMarkersModsRead?.();
}
function me(e) {
  return e.agentId !== void 0 || KG().size === 0
    ? e.scriptMarkers
    : C([...(e.scriptMarkers ?? []), ...KG()]);
}
import { createHash as uo } from "crypto";
function xqo(e) {
  return (
    !!e &&
    (e.startsWith(z8o.slice(0, -2)) || e.startsWith(K8o.slice(0, -2))) &&
    !e.includes("..") &&
    e.endsWith("/**")
  );
}
function ce(e) {
  let o = [z8o, K8o].map((n) => `${n.slice(0, -2)}skills/`).find((n) => e.startsWith(n));
  if (o === void 0 || !e.endsWith("/**")) return !1;
  let t = e.slice(o.length, -3);
  return /^[A-Za-z0-9_-][A-Za-z0-9._-]*$/.test(t) && !t.includes("..") && Aa(t) !== "synced";
}
var ge = "approvalSurface",
  fe = "approvalCard";
function po(e) {
  return (
    typeof e === "object" &&
    e !== null &&
    "behavior" in e &&
    e.behavior === "allow" &&
    ge in e &&
    e[ge] === "host_dialog"
  );
}
var mo = { messageCard: !1 };
function sva(e) {
  if (!po(e)) return;
  return typeof e === "object" && e !== null && fe in e && e[fe] === "project_message"
    ? { messageCard: !0 }
    : mo;
}
function ye(e, o) {
  let { file_path: t } = o;
  if (typeof t !== "string") return;
  let n;
  if (e === st) {
    let { old_string: a, new_string: g } = o;
    if (typeof a !== "string" || typeof g !== "string") return;
    n = [e, Dt(t), a, g, oA(o.replace_all) === !0];
  } else if (e === Bt) {
    let { content: a } = o;
    if (typeof a !== "string") return;
    n = [e, Dt(t), a];
  } else return;
  return uo("sha256").update(y(n)).digest("hex");
}
var M = new Ue(() => ({ calls: new Map(), hostAttests: !1 }));
function v9s() {
  return !1;
}
function iva() {
  return Ts() && S("tengu_vscode_card_message_approval", !0) === !0;
}
function ava() {
  return iPd() && S("tengu_desktop_card_message_approval", !0) === !0;
}
function Nad(e, o, t, n) {
  let a = v9s(),
    g = n.messageCard && ava() ? "desktop_message" : a ? "desktop" : iva() ? "vscode" : void 0;
  if (o !== "" && g !== void 0) {
    let r = M.of(e),
      u = t.input.file_path;
    if (
      (r.calls.set(o, {
        card: g,
        toolName: t.toolName,
        filePath: typeof u === "string" ? Dt(u) : void 0,
        writeDigest: ye(t.toolName, t.input),
      }),
      a)
    )
      r.hostAttests = !0;
  }
}
function Fad(e) {
  return M.peek(e)?.hostAttests === !0 && v9s();
}
var j = new Ue(() => ({ byToolUse: new Map() }));
function ekt(e, o, t) {
  let { byToolUse: n } = j.of(e);
  n.set(o, [...(n.get(o) ?? []), t]);
}
function TPe(e, o) {
  if (e !== void 0) {
    M.peek(e)?.calls.delete(o);
    let t = j.peek(e)?.byToolUse.get(o);
    if (t !== void 0) {
      j.peek(e)?.byToolUse.delete(o);
      for (let n of t) n();
    }
  }
}
function $ad(e, o) {
  return lva(e, o) === "desktop" ? "host_dialog" : void 0;
}
function lva(e, o) {
  return M.peek(e)?.calls.get(o)?.card;
}
function Uad(e, o, t) {
  if (o === void 0 || (t.toolName !== Bt && t.toolName !== st)) return !1;
  let n = M.peek(e)?.calls.get(o);
  return (
    n !== void 0 &&
    n.card === "desktop" &&
    n.toolName === t.toolName &&
    n.filePath === t.absolutePath &&
    n.writeDigest !== void 0 &&
    n.writeDigest === ye(t.toolName, t.input)
  );
}
var H = new Set(),
  G = new Ue(() => {
    let e = new Set();
    return (H.add(new WeakRef(e)), { editRuleContents: e });
  });
function W(e) {
  return e.flatMap((o) =>
    (o.type === "addRules" || o.type === "replaceRules") &&
    o.destination === "session" &&
    o.behavior === "allow"
      ? o.rules.flatMap((t) =>
          t.toolName === st && t.ruleContent !== void 0 ? [t.ruleContent] : [],
        )
      : [],
  );
}
function Te() {
  return !1;
}
function Se(e) {
  let o = dr(e);
  return o.toolName === st && o.ruleContent !== void 0 && xqo(o.ruleContent) && !ce(o.ruleContent);
}
function Bad(e) {
  if (
    Te() &&
    (e.type === "addRules" || e.type === "replaceRules") &&
    e.destination === "session" &&
    e.behavior === "allow"
  ) {
    let o = e.rules.filter((t) => !Se(An(t)));
    if (o.length === e.rules.length) return e;
    return o.length === 0 && e.type === "addRules" ? void 0 : { ...e, rules: o };
  }
  return e;
}
function jad(e) {
  return Te() ? e.filter((o) => !Se(o)) : e;
}
function Wad(e, o) {
  for (let t of W(o)) G.of(e).editRuleContents.add(t);
}
function Gad(e, o) {
  let t = G.peek(e)?.editRuleContents;
  if (t === void 0) return;
  for (let n of W(o)) t.delete(n);
}
function zad(e) {
  let o = W(e);
  if (o.length === 0) return;
  for (let t of H) {
    let n = t.deref();
    if (n === void 0) {
      H.delete(t);
      continue;
    }
    for (let a of o) n.delete(a);
  }
}
function F6r(e, o, t) {
  let n = G.peek(e)?.editRuleContents;
  if (n === void 0 || n.size === 0) return;
  let a = new Set(
    (t.alwaysAllowRules.session ?? []).flatMap((g) => {
      let r = dr(g);
      return r.toolName === st && r.ruleContent !== void 0 ? [r.ruleContent] : [];
    }),
  );
  for (let g of n) if (!a.has(g)) n.delete(g);
  if (
    o?.type !== "rule" ||
    o.rule.source !== "session" ||
    o.rule.ruleBehavior !== "allow" ||
    o.rule.ruleValue.toolName !== st ||
    o.rule.ruleValue.ruleContent === void 0
  )
    return;
  return n.has(o.rule.ruleValue.ruleContent) ? "host_dialog" : void 0;
}
async function ke(e, o, t, n, a, { toolUseId: g, forceDecision: r, reentry: u }) {
  if (u === void 0) return e(o, a, t, n, g, r);
  let T = t.toolDecisions?.has(g) === !0,
    f = t.toolUseId;
  if (f !== void 0) t.markToolCallRunning?.(f, !1, !0);
  try {
    let h = await e(o, a, { ...t, permissionPhase: u }, n, g, r);
    if (f !== void 0 && h.behavior === "allow") t.markToolCallRunning?.(f, !0, !0);
    return h;
  } finally {
    if (!T && t.toolDecisions !== void 0) t.toolDecisions.delete(g);
  }
}
var Bd = () => ({
  mode: "default",
  additionalWorkingDirectories: new Map(),
  alwaysAllowRules: {},
  alwaysDenyRules: {},
  alwaysAskRules: {},
  isBypassPermissionsModeAvailable: !1,
  mcpPermissionModeOverrides: {},
});
function wQ(e) {
  return e.filter((o) => o.data?.type !== "hook_progress");
}
function ien(e) {
  return (
    e !== null &&
    typeof e === "object" &&
    "afterResultCommitted" in e &&
    typeof e.afterResultCommitted === "function"
  );
}
function q8e(e, o, t) {
  if (o || !ien(e)) return;
  try {
    e.afterResultCommitted();
  } catch (n) {
    t(n);
  }
}
function mt(e, o) {
  return e.name === o || (e.aliases?.includes(o) ?? !1);
}
function Bke(e, o) {
  return e.name.localeCompare(o.name);
}
var ve;
function Kad(e, o) {
  (ve = e), (Me = o);
}
function VG() {
  return ve?.();
}
var Ae;
function Vad(e) {
  Ae = e;
}
function $6r() {
  return Ae?.();
}
var we;
function qad(e) {
  we = e;
}
function Yad(...e) {
  return we?.(...e);
}
var Me;
function f$t() {
  return Me?.();
}
var Oe;
function Xad(e) {
  Oe = e;
}
function Jad(e, o) {
  return Oe?.(e, o);
}
var Ie;
function Qad(e) {
  Ie = e;
}
function E9s(e) {
  if (e?.checkedMcpCallToolUseId !== void 0)
    return {
      advice:
        "A widget's call runs only after this hook has answered. Fix the hook, or ask whoever set it up.",
      gateIgnoresSwitch: !1,
      failuresToo: "unlessForAnyInput",
    };
  return Ie?.(e);
}
var Ce = new WeakMap(),
  Re = new WeakSet(),
  he = new WeakMap(),
  Pe = new WeakMap();
function eie(e) {
  let o = he.get(e);
  if (o === void 0) (o = new Set(e.map((t) => t.name))), he.set(e, o);
  return o;
}
function Zad(e) {
  let o = Pe.get(e);
  if (o === void 0) (o = new Set(e.flatMap((t) => t.mcpInfo?.serverName ?? []))), Pe.set(e, o);
  return o;
}
function De(e, o) {
  return o === _ie && e.name === fr;
}
function co(e) {
  let o = new Map();
  for (let t of e) {
    let n = o.get(t.name);
    if (n === void 0 || De(n, t.name)) o.set(t.name, t);
    if (t.aliases) {
      for (let a of t.aliases) if (!o.has(a)) o.set(a, t);
    }
  }
  return o;
}
function U6r(e, o) {
  if (e.isMcp !== !0 || e.readOnlyHint === !0 || o.is_error === !0) return;
  return e.readOnlyHint === !1 ? "declared" : "no_hint";
}
function tn(e, o, t) {
  let n = t && Object.hasOwn(t, o) ? t[o] : void 0;
  if (n !== void 0 && n !== o) return tn(e, n);
  let a = Ce.get(e);
  if (a) return a.get(o);
  if (Re.has(e)) {
    let r = co(e);
    return (Ce.set(e, r), r.get(o));
  }
  Re.add(e);
  let g = e.find((r) => mt(r, o));
  if (g !== void 0 && De(g, o)) return e.find((r) => r.name === o) ?? g;
  return g;
}
function WA(e, o) {
  let t = e.coerceInput?.(o) ?? null;
  return e.inputSchema.safeParse(t === null ? o : t.input);
}
var Y8e = "unregistered",
  T9s = Object.freeze({ supported: !1 });
function VP(e) {
  return e.remoteExecution ?? T9s;
}
function eld(e) {
  return e.backgrounding ?? "never";
}
var go = {
  isEnabled: () => !0,
  isConcurrencySafe: (e) => !1,
  isReadOnly: (e) => !1,
  isDestructive: (e) => !1,
  remoteExecution: T9s,
  toAutoClassifierInput: (e) => "",
  userFacingName: (e) => "",
};
function be(e, o) {
  let t = new Proxy(
    {},
    {
      get: () => {
        return;
      },
    },
  );
  return o in e(t);
}
function Cn(e) {
  let o = e.create,
    t = (r, u) => (ae(e.name, u), o.call(e, r)),
    n = (r, u, T, f, h) => ({
      tool: t(sen(r), r?.session),
      call: {
        parentMessage: T,
        userModified: h?.userModified,
        globLimits: h?.globLimits,
        userTypedShellDispatch: h?.userTypedShellDispatch,
        pdfRenderSignal: h?.pdfRenderSignal,
        gitDiffRead: h?.gitDiffRead,
        outsideResultReader: h?.outsideResultReader,
        enclosingToolUseId: pe() ? h?.enclosingToolUseId : void 0,
        smallResultAsked: h?.smallResultAsked,
        callerLogsSharedEvents: h?.callerLogsSharedEvents,
        timing: h?.timing,
        runEngine: (R, P) =>
          R({
            ...P,
            toolUseContext:
              r.permissionRound === void 0 && r.rewriteProbe === void 0
                ? r
                : { ...r, permissionRound: void 0, rewriteProbe: void 0 },
            canUseTool: f,
          }),
        ask:
          f && T
            ? (R, P) => {
                let b = P.withdraw && BAd(r.abortController, P.withdraw),
                  v = Mae(
                    r.session.host,
                    b,
                    ke(f, g, b ? { ...r, abortController: b } : r, T, R, P),
                  );
                return P.toolUseId === r.toolUseId
                  ? v
                  : v.finally(() => TPe(r.session, P.toolUseId));
              }
            : void 0,
        get toolUseId() {
          return r.toolUseId;
        },
        get signal() {
          return r.abortController.signal;
        },
        get permissionPhase() {
          return r.permissionPhase;
        },
        get allowGivenBy() {
          return r.allowGivenBy;
        },
        get permissionRound() {
          return r.permissionRound;
        },
        get rewriteProbe() {
          return r.rewriteProbe;
        },
        abort: (R) => r.abortController.abort(R),
        abortTurn: (R) => JR(r.abortController).abort(R),
        onProgress: u,
        get innerCall() {
          return r.innerCall;
        },
        get innerCallHostToolUseId() {
          return r.innerCallHostToolUseId;
        },
        get scriptMarkers() {
          return me(r);
        },
        get innerCallIndex() {
          return r.innerCallIndex;
        },
        get keepsSandboxOn() {
          return r.keepsSandboxOn;
        },
        get shellWallCapMs() {
          return r.shellWallCapMs;
        },
        get promptShellPluginId() {
          return r.promptShellPluginId;
        },
        get markToolCallAnswered() {
          return r.markToolCallAnswered;
        },
        get fileReadingLimits() {
          return r.fileReadingLimits;
        },
        get sameTurnToolUses() {
          return r.sameTurnToolUses;
        },
        get sameTurnErroredToolUseIds() {
          return r.sameTurnErroredToolUseIds;
        },
        get sameTurnEndRequested() {
          return r.sameTurnEndRequested;
        },
        get remoteCall() {
          return r.remoteCall;
        },
        get carriedReadBaseline() {
          return r.carriedReadBaseline;
        },
        get carriedStartOnlyFiles() {
          return r.carriedStartOnlyFiles;
        },
        get keptBackgroundShells() {
          return r.keptBackgroundShells;
        },
        get inputFromAnotherMachine() {
          return r.inputFromAnotherMachine;
        },
        get permissionSurface() {
          return r.toolUseId === void 0 ? void 0 : r.toolDecisions.get(r.toolUseId)?.surface;
        },
      },
    }),
    a = {
      create: (r) => t(r, r.session),
      call: (r, u, T, f, h, R) => {
        let P = VO(u?.session, e.name),
          b =
            R?.runnerCheckedHere !== void 0 && P !== void 0 && ie(u?.session, e.name)
              ? R.runnerCheckedHere
              : P;
        if (R?.permissionCheckedFor !== void 0 && R.permissionCheckedFor !== b)
          return Promise.reject(
            new V8e(
              `${e.name} was not run: where it runs changed after its permission was checked. Send the call again.`,
              "NOT_RUN",
            ),
          );
        if (b) return ue(e, b, r, u.abortController.signal, u, R, f?.message.model);
        let { tool: v, call: O } = n(u, h, f, T, R);
        return v.call(r, O);
      },
      validateInput: async (r, u) => {
        let T = VO(u?.session, e.name);
        if (T) {
          let R = e.refusedWhereverItRuns?.(r) ?? T.refusedUnasked?.(r, u);
          return R === void 0 ? le : { result: !1, message: R, errorCode: 1 };
        }
        let { tool: f, call: h } = n(u);
        return f.validateInput ? f.validateInput(r, h) : { result: !0 };
      },
      checkPermissions: (r, u) => {
        let T = VO(u?.session, e.name);
        if (T) {
          let R = { behavior: "passthrough", message: `${e.name} requires permission.` };
          return T.checkPermissions === void 0 || u.toolUseId === void 0
            ? Promise.resolve(R)
            : T.checkPermissions(g, r, u).then((P) => P ?? R);
        }
        let { tool: f, call: h } = n(u);
        return f.checkPermissions
          ? f.checkPermissions(r, h)
          : Promise.resolve({ behavior: "allow", updatedInput: r });
      },
      permissionCheckFailureDecision: (r, u) => {
        if (VO(u?.session, e.name))
          return {
            behavior: "deny",
            message: `${e.name} was not run: its permission check could not be completed.`,
            decisionReason: { type: "other", reason: "permission check failed" },
          };
        if (!be(o, "permissionCheckFailureDecision")) return;
        let { tool: T, call: f } = n(u);
        return T.permissionCheckFailureDecision?.(r, f);
      },
      deriveObservableInput: async (r, u) => {
        if (VO(u?.session, e.name) || !be(o, "deriveObservableInput")) return;
        let { tool: T, call: f } = n(u);
        return T.deriveObservableInput?.(r, f);
      },
    },
    g = Object.assign(
      Object.defineProperties(
        { ...go, userFacingName: () => e.name },
        Object.getOwnPropertyDescriptors(e),
      ),
      a,
    );
  return g;
}
function uD(e) {
  return (
    typeof e.underlyingV1ToolName === "string" &&
    typeof e.entryFieldName === "string" &&
    typeof e.perEntryHookInputs === "function" &&
    typeof e.reassemble === "function"
  );
}
function GA(e, o) {
  return (
    V(o, e.name) ||
    (e.underlyingV1ToolName !== void 0 && V(o, e.underlyingV1ToolName)) ||
    (e.familyParentToolName !== void 0 && V(o, e.familyParentToolName))
  );
}
function V(e, o) {
  return "has" in e ? e.has(o) : e.includes(o);
}
export {
  Coo,
  M6r,
  ren,
  Gf,
  Jbt,
  WI,
  tva,
  D6r,
  nva,
  Cad,
  Rad,
  xad,
  L6r,
  Pad,
  vPe,
  Qbt,
  Oad,
  ova,
  Iad,
  H6r,
  Roo,
  Mad,
  rva,
  Dad,
  Cge,
  VO,
  Yk,
  V8e,
  Zbt,
  xc,
  Zse,
  AB,
  BNe,
  Lad,
  EPe,
  tOn,
  N6r,
  Had,
  Uke,
  sen,
  KG,
  rat,
  xqo,
  sva,
  v9s,
  iva,
  ava,
  Nad,
  Fad,
  ekt,
  TPe,
  $ad,
  lva,
  Uad,
  Bad,
  jad,
  Wad,
  Gad,
  zad,
  F6r,
  Bd,
  wQ,
  ien,
  q8e,
  mt,
  Bke,
  Kad,
  VG,
  Vad,
  $6r,
  qad,
  Yad,
  f$t,
  Xad,
  Jad,
  Qad,
  E9s,
  eie,
  Zad,
  U6r,
  tn,
  WA,
  Y8e,
  T9s,
  VP,
  eld,
  Cn,
  uD,
  GA,
};
