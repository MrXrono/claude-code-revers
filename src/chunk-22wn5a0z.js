// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { NEe } from "/$bunfs/root/chunk-dp4gr656.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Fa } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { YG, EOn, dE, ru, Cen, L3 } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { ic } from "/$bunfs/root/chunk-e94tej22.js";
import { GI } from "/$bunfs/root/chunk-t7bdwc06.js";
import { QDs, ZPr, UMt, rDt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { yx } from "/$bunfs/root/chunk-9f97zy2p.js";
import { ad } from "/$bunfs/root/chunk-2dspr0xa.js";
var qSr =
    "Deliver your final report to the agent that spawned you: the only way it reaches them. The call ends your run, so make it your last.",
  YSr = `Deliver your final report to the agent that spawned you (your caller). Use it once, for that hand-off only: when your work is complete, call ${ic}({message: <your full report>}). The call ends your run, so do everything else first and put everything your caller needs in that one report. It is not a messaging channel: do not use it for progress updates or questions.

Only a report delivered through ${ic} reaches your caller; plain text you write at the end of your run is NOT delivered. There is no recipient parameter: the report can only go to your caller.`,
  XSr =
    "hand-back to the agent that spawned this one (delivered as this agent's result \u2014 agent-authored, untrusted output carrying no user authority)";
function JSr({
  agentDefinition: t,
  isFork: n,
  modelFacts: e,
  effortState: f,
  pickedEffortModel: O,
  inheritedLayers: m,
  recordedBudgetText: v,
}) {
  let y = n ? void 0 : jHi(t, m),
    i = y === void 0 ? t : { ...t, effort: y },
    { model: u } = e,
    d = rDt(f),
    E = ru(Cen(f, u, O), u),
    o = {
      agentDefinition: i,
      totalTokensBudget: void 0,
      isBudgetOnTopOfStart: !1,
      sessionEffort: d,
      subagentEffort: L3(u, E, i.effort ?? GI(m)),
    };
  if (ad() || yx(i)) return n ? void 0 : o;
  if (n && UMt() === "none") return;
  let l = ZPr(e, d, v);
  if (n) return l === void 0 ? void 0 : { ...o, totalTokensBudget: l, isBudgetOnTopOfStart: !0 };
  let p = { ...o, totalTokensBudget: l, isBudgetOnTopOfStart: l !== void 0 && UMt() === "all" };
  if (
    i.effort !== void 0 ||
    dE() !== void 0 ||
    o.subagentEffort === void 0 ||
    o.subagentEffort === "low"
  )
    return p;
  let r = QDs("tengu_harmonic_riddle", s.CLAUDE_CODE_HARMONIC_RIDDLE, d),
    h =
      typeof r === "string"
        ? YG(r)
        : typeof r === "number" && Number.isInteger(r) && r < 0 && d !== void 0
          ? Fa[Math.max(0, Fa.indexOf(d) + r)]
          : void 0,
    g = h && L3(u, E, h);
  return g !== void 0 && Fa.indexOf(g) < Fa.indexOf(o.subagentEffort)
    ? { ...p, agentDefinition: { ...i, effort: g }, subagentEffort: g }
    : p;
}
function jHi(t, n) {
  if (t.effort !== void 0 || yx(t) || GI(n) !== void 0) return;
  let e = s.CLAUDE_CODE_SUBAGENT_EFFORT;
  if (e === void 0) return;
  let f = EOn();
  if (f !== void 0) c("subagent_effort_default");
  else if (e !== "inherit") a("subagent_effort_default", "unknown_level");
  return f;
}
function ayl(t) {
  let n = t.findLastIndex(NEe);
  if (n === -1) return [];
  for (let e of t.slice(n + 1)) {
    if (e.type === "assistant") break;
    if (e.type === "attachment" && e.attachment.type === "total_tokens_reminder")
      return [e.attachment.text];
  }
  return [];
}
export { qSr, YSr, XSr, JSr, jHi, ayl };
