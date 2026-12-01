// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { BP, TSt } from "/$bunfs/root/chunk-q3pm4hmh.js";
import { dme, B1, Fc, wq, LCe, Own } from "/$bunfs/root/chunk-80fdvzwc.js";
async function OEo({ toolUseContext: e, forkContextMessages: o, mainThreadAgentDefinition: t }) {
  await TSt(e);
  let { systemPrompt: s, userContext: m, systemContext: r } = Own() ?? (await a(e, t));
  return {
    systemPrompt: s,
    userContext: m,
    systemContext: r,
    toolUseContext: e.modelFacts.model === e.loopModel ? e : { ...e, modelFacts: Fc(e.loopModel) },
    forkContextMessages: o,
    advisorModel: e.getAdvisorSetting(),
  };
}
async function a(e, o) {
  let [t, s, m] = await Promise.all([
    e.renderedSystemPrompt ?? i(e, o),
    B1(e.session, e.storageV5, e.credentials),
    dme(e.session, e.options.cacheBreakerPhrase),
  ]);
  return { systemPrompt: t, userContext: s, systemContext: m };
}
async function i(e, o) {
  let t = await wq(BP(e), e.modelFacts.model);
  return LCe({
    mainThreadAgentDefinition: o,
    toolUseContext: e,
    customSystemPrompt: e.options.customSystemPrompt,
    defaultSystemPrompt: t,
    appendSystemPrompt: e.options.appendSystemPrompt,
    model: e.modelFacts.model,
  });
}
export { OEo };
