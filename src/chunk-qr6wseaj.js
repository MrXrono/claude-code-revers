// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { dJn } from "/$bunfs/root/chunk-q3pm4hmh.js";
import { Qc, ht, LL, Ive, Sf } from "/$bunfs/root/chunk-jcvt2azr.js";
import { xo } from "/$bunfs/root/chunk-02075ryk.js";
import { fCn } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { XP } from "/$bunfs/root/chunk-51v8sggp.js";
import { HJt, pd } from "/$bunfs/root/chunk-7sm8z7yb.js";
import { dme, B1, Fc, wq, HDl } from "/$bunfs/root/chunk-80fdvzwc.js";
import { f0t } from "/$bunfs/root/chunk-nmxv13n0.js";
import { QS } from "/$bunfs/root/chunk-vtkgx540.js";
import { mmn } from "/$bunfs/root/chunk-d0zk8k82.js";
import { aqt } from "/$bunfs/root/chunk-54aawv3v.js";
import { Hpl } from "/$bunfs/root/chunk-j618pvsd.js";
import { i1e } from "/$bunfs/root/chunk-pw48cjcv.js";
import { umn } from "/$bunfs/root/chunk-5sa28a59.js";
import { Jdt } from "/$bunfs/root/chunk-yq9ppy7d.js";
async function Vbs({
  tools: e,
  mainLoopModel: l,
  customSystemPrompt: t,
  excludeDynamicSections: n,
  analysisOnly: r,
}) {
  return t !== void 0 ? [] : wq(e, l, { excludeDynamicSections: n, analysisOnly: r });
}
async function qbs({
  session: e,
  tools: l,
  mainLoopModel: t,
  customSystemPrompt: n,
  excludeDynamicSections: r,
  cacheBreakerPhrase: f,
  analysisOnly: d,
  sectionsInView: p,
  storageV5: g,
  credentials: u,
}) {
  let [c, o, s, i] = await Promise.all([
    Vbs({
      tools: l,
      mainLoopModel: t,
      customSystemPrompt: n,
      excludeDynamicSections: r,
      analysisOnly: d,
    }),
    B1(e, g, u),
    n !== void 0 ? Promise.resolve({}) : dme(e, f),
    r && n === void 0 ? Hpl(e, HDl(t, { analysisOnly: d }), p) : Promise.resolve({}),
  ]);
  if (r) return { defaultSystemPrompt: c, userContext: { ...s, ...o, ...i }, systemContext: {} };
  return { defaultSystemPrompt: c, userContext: o, systemContext: s };
}
async function oDi({
  session: e,
  messageQueue: l,
  tools: t,
  toolCatalog: n,
  commands: r,
  mcpClients: f,
  messages: d,
  turnInProgress: p,
  readFileState: g,
  toolState: u,
  sessionHooks: c,
  getAppState: o,
  setAppState: s,
  customSystemPrompt: i,
  appendSystemPrompt: C,
  excludeDynamicSections: M,
  thinkingConfig: T,
  agents: b,
  storageV5: S,
  credentials: x,
  runQuery: v,
  leavesContextUnbuilt: j,
}) {
  let a = o(),
    m = LL({ permissionMode: a.toolPermissionContext.mode, setting: Qc(), mainLoopModel: ht() }),
    k = dJn({ messages: d }, t),
    {
      defaultSystemPrompt: R,
      userContext: F,
      systemContext: w,
    } = j === !0
      ? { defaultSystemPrompt: [], userContext: {}, systemContext: {} }
      : await qbs({
          session: e,
          tools: k,
          mainLoopModel: m,
          customSystemPrompt: i,
          excludeDynamicSections: M,
          cacheBreakerPhrase: a.cacheBreakerPhrase,
          analysisOnly: !0,
          storageV5: S,
          credentials: x,
        }),
    B = pd(
      f0t(HJt(i, R), {
        model: m,
        tools: k,
        mcpClients: f,
        appendSystemPrompt: C,
        analysisOnly: !0,
      }),
    ),
    y = d.filter((L) => !XP(L)),
    P = y.at(-1),
    h = p && P?.type === "assistant" && P.message.stop_reason === null ? y.slice(0, -1) : y,
    H = {
      messageQueue: l,
      session: e,
      storageV5: S,
      credentials: x,
      agentContext: Sf(),
      sessionFallback: fCn,
      options: {
        commands: r,
        debug: !1,
        mainLoopModel: m,
        tools: t,
        toolCatalog: n,
        verbose: !1,
        thinkingConfig: T ?? (Ive() !== !1 ? { type: "adaptive" } : { type: "disabled" }),
        mcpClients: f,
        mcpResources: {},
        isNonInteractiveSession: !0,
        runQuery: v,
        getPlanModeSetting: void 0,
        agentDefinitions: { activeAgents: b, allAgents: [] },
        customSystemPrompt: i,
        ...(i !== void 0 && { omitGitStatus: !0 }),
        appendSystemPrompt: C,
        autoCompactWindow: a.autoCompactWindow,
        fastMode: a.fastMode,
        cacheBreakerPhrase: a.cacheBreakerPhrase,
      },
      abortController: xo(),
      readFileState: g,
      toolState: u,
      toolDecisions: new Map(),
      permissionRelays: i1e,
      getAppState: o,
      setAppState: s,
      ...umn(o, s),
      queuedNotificationsRegistry: mmn(o, s, e),
      taskRegistry: QS(o, s),
      sessionHooksRegistry: c,
      teammateColors: aqt(Jdt(o, s, "teammateColors")),
      rootToolSurface: { tools: t, mainLoopModel: m },
      messages: h,
      turnStartIndex: 0,
      modelFacts: Fc(m),
      loopModel: m,
      getFileHistoryState: () => {
        return;
      },
      applyFileHistoryOp: () => {},
      applyAttributionOp: () => {},
    };
  return {
    systemPrompt: B,
    userContext: F,
    systemContext: w,
    toolUseContext: H,
    forkContextMessages: h,
    advisorModel: a.advisorModel,
  };
}
export { Vbs, qbs, oDi };
