// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sr, qb } from "/$bunfs/root/chunk-cvwep0y9.js";
import { at } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ie } from "/$bunfs/root/chunk-xjthbgqx.js";
import { TSt } from "/$bunfs/root/chunk-q3pm4hmh.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import {
  eIo,
  D4n,
  Vee,
  WVi,
  pxr,
  sJ,
  NSn,
  i3t,
  aL,
  VF,
  Fje,
  wq,
  LCe,
  vq,
  TDt,
  Be,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { lMn, Xj, Kg, ynn, Fne, $ne } from "/$bunfs/root/chunk-jcvt2azr.js";
import { lEe } from "/$bunfs/root/chunk-nygg6d2r.js";
import { yn } from "/$bunfs/root/chunk-amve48s7.js";
import { nF } from "/$bunfs/root/chunk-dkyakv15.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { yEe } from "/$bunfs/root/chunk-0j6686rc.js";
import { twr, TAo, HDe } from "/$bunfs/root/chunk-na02s5x0.js";
import { FDe, BU, N1, zAe } from "/$bunfs/root/chunk-xaerbhn0.js";
import { Xhl } from "/$bunfs/root/chunk-q8wp58tt.js";
import { Omt } from "/$bunfs/root/chunk-cep7wzyg.js";
import { ad } from "/$bunfs/root/chunk-2dspr0xa.js";
import { $Q } from "/$bunfs/root/chunk-8t269xcn.js";
async function uAo(n, e, o, r = {}) {
  let {
      extraMessages: i,
      forkOrigin: u,
      narrowCanUseTool: d,
      runScope: a,
      runLimitKind: I,
      launchedByClient: p,
    } = r,
    G = e.session.id;
  if (K(e)) return null;
  let R = await TSt(e),
    S = e.renderedSystemPrompt;
  if (!S) {
    if (((S = await ee(e, R)), !S))
      return (m("subagent_launch", "subagent_fork_prompt_missing"), null);
  }
  let U = await N1({
      agentDefinition: Vee,
      model: "inherit",
      toolUseContext: a ? a(e) : e,
      run: "spawn",
      detached: !0,
      onModelRestricted: Omt(Vee.agentType, e.appendSystemMessage),
    }),
    T = U.model,
    N = te(r.nameHint ?? n),
    g = e.agentLifecycle.allocateName(N),
    M = r.description ?? n,
    w = j(M, g),
    P = r.signal ?? e.abortController.signal,
    s = r.raisesAgentSpawn ? await x({ prompt: n, description: w, name: g }, e, P) : void 0;
  using O = s?.starting;
  if (e.session.id !== G || (s !== void 0 && O !== twr && D4n(P, !0))) throw new Ie();
  if (s?.deny !== void 0) return (m("subagent_launch", "subagent_spawn_denied_by_hook"), s);
  if (K(e) || p?.turnRuns() === !0) return null;
  if (s) eIo({ toolUseContext: e }, s.isRewritten);
  let l = !s || e.agentLifecycle.allocateName(g) === g ? g : e.agentLifecycle.allocateName(N),
    k = s?.spawn.prompt ?? n,
    B = s?.spawn.description ?? w,
    A = B !== w ? B.replace(/\s+/g, " ").trim() : l === g ? w : j(M, l),
    D = p ? WVi : Vee,
    t = qb(p?.job ?? (r.nameHint !== void 0 && r.nameHintHoldsNoUserContent ? l : void 0)),
    { taskRegistry: f } = e,
    V = Date.now(),
    b = Kg(e.agentContext) + 1,
    v = at(),
    L = p ? !1 : i3t(e, v),
    h = sJ(),
    E = e.abortController.signal,
    C =
      h === void 0 || $Q()
        ? void 0
        : NSn(h, { toolUseId: void 0, callerAgentId: e.agentId, signal: E });
  if (h !== void 0 && (C === void 0 || C.confirm(E) !== void 0))
    return (m("subagent_launch", "subagent_background_launch_closed"), null);
  let { clientLaunches: H } = yn();
  if (p) H.add(t);
  let y = Fje({
      outputFileReadable: vq(R),
      ownerCanContinueAgents: L,
      agentId: t,
      ownerAgentId: v,
      spawnDepth: b,
      description: A,
      prompt: k,
      model: T,
      selectedAgent: D,
      taskRegistry: f,
      toolUseId: e.toolUseId,
      pluginRewrote: s?.isRewritten,
      sessionScratch: e.session.sessionScratch,
    }),
    _ = y.abortController;
  if (C !== void 0 && !C.handOver({ agentId: y.agentId, abortController: _ }))
    return (
      aL(y.agentId, f, "system", void 0, { lifecycleNotStarted: !0 }),
      VF(y.agentId, f),
      H.delete(t),
      m("subagent_launch", "subagent_background_launch_not_taken"),
      null
    );
  if ((e.appendSystemMessage?.(Xhl(t, A)), e.agentLifecycle.registerName(l, Sr(t)), d))
    yn().canUseToolNarrowings.set(t, d);
  if (a) yn().runScopes.set(t, a);
  if (I) yn().runLimitKinds.set(t, I);
  yn().agentSpawned.emit({
    agentId: t,
    agentType: Vee.agentType,
    parentAgentId: e.agentId,
    taskRegistry: f,
  });
  let W = {
      prompt: k,
      resolvedAgentModel: T,
      isBuiltInAgent: !0,
      startTime: V,
      agentType: Vee.agentType,
      isAsync: !0,
      agentDepth: b,
      callerCanContinueAgents: L,
      source: Vee.source,
    },
    F = {
      agentId: t,
      parentAgentId: e.agentId,
      depth: b,
      ...(ynn(e) && { spawnedByMainThread: !0 }),
      parentSessionId: nF(),
      agentType: "subagent",
      subagentName: Vee.agentType,
      displayName: l,
      isAsync: !0,
      isBackgroundAgent: !0,
      isBuiltIn: !0,
      ...(Fne(e.agentContext) && { forkOfMainConversation: !0 }),
      invocationKind: "spawn",
      invocationEmitted: !1,
      ...$ne(e.agentContext),
    },
    q = f.takeConcurrencySlot(),
    { onToolPool: z, reviewTools: Q } = FDe(e.options.tools);
  return (
    lEe(Xj, F, () =>
      zAe({
        taskId: y.agentId,
        abortController: _,
        makeStream: (J, X, Z) =>
          BU({
            onQueryProgress: X,
            onStreamTokenEstimate: Z,
            agentDefinition: D,
            turnPrompt: k,
            promptMessages: [
              ...(i ?? []),
              Be({ rowSource: "recorded", content: [{ type: "text", text: pxr(k) }] }),
            ],
            toolUseContext: a ? a(e) : e,
            canUseTool: d ? d(o) : o,
            isAsync: !0,
            querySource: HDe(Vee.agentType, !0),
            forkOrigin: u,
            spawnedBySkill: e.options.spawnedBySkill ?? e.options.activeSkill,
            spawnedByForkedSkill: e.options.spawnedByForkedSkill,
            model: "inherit",
            modelFacts: U,
            override: {
              systemPrompt: S,
              parentSystemPrompt: !0,
              agentId: Sr(y.agentId),
              agentContext: F,
              abortController: _,
              requireCanUseTool: d ? !0 : void 0,
            },
            availableTools: e.options.tools,
            forkContextMessages: e.messages,
            useExactTools: !0,
            onCacheSafeParams: J,
            onToolPool: z,
            description: A,
            name: l,
          }),
        metadata: { ...W, agentContext: F },
        definedBy: Vee,
        description: A,
        toolUseContext: e,
        reviewTools: Q,
        taskRegistry: f,
        agentIdForCleanup: t,
        enableSummarization: !p,
        getWorktreeResult: async () => ({}),
        onRunSettled: q,
      }),
    ),
    O?.started({ agentId: t, model: T }),
    c("subagent_launch"),
    { agentId: t, name: l }
  );
}
async function x(n, e, o) {
  let r = [],
    i = await TAo(
      {
        ...n,
        tool_use_id: "",
        agent: Vee,
        agents: [],
        model: void 0,
        parentModel: e.loopModel,
        parentAgentId: e.agentId,
        permissionMode: Y(e).mode,
        background: !0,
        fork: !0,
        cwd: void 0,
        signal: o,
        origin: e.hookOrigin,
      },
      (d) =>
        TDt({
          ...d,
          isUnfolded: !0,
          trace: (a) => {
            r = a;
          },
        }),
    );
  if (i.deny === void 0) return i;
  let u = yEe(r, "deny", i.deny)?.plugin;
  return { ...i, deniedBy: u === void 0 ? "A plugin" : `The ${u} plugin` };
}
function K(n) {
  if (n.getAppState().endedByModel)
    return (m("subagent_launch", "subagent_fork_ended_by_model"), !0);
  if (ad()) return (m("subagent_launch", "subagent_fork_coordinator_mode"), !0);
  if (lMn()) return (m("subagent_launch", "subagent_fork_session_starts_none"), !0);
  return !1;
}
function j(n, e) {
  let o = (typeof n === "function" ? n(e) : n).replace(/\s+/g, " ").trim();
  return o.length > 50 ? ne(o, 49) + "\u2026" : o;
}
async function ee(n, e) {
  let o = n.getAppState(),
    r = o.agent ? o.agentDefinitions.activeAgents.find((u) => u.agentType === o.agent) : void 0,
    i = await wq(e, n.modelFacts.model);
  return LCe({
    mainThreadAgentDefinition: r,
    toolUseContext: n,
    customSystemPrompt: n.options.customSystemPrompt,
    defaultSystemPrompt: i,
    appendSystemPrompt: n.options.appendSystemPrompt,
    model: n.modelFacts.model,
  });
}
function te(n) {
  return (
    n
      .trim()
      .split(/\s+/)
      .slice(0, 3)
      .join("-")
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 24) || "fork"
  );
}
export { uAo };
