// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { rx, RCt } from "/$bunfs/root/chunk-43b9tehq.js";
import { rde } from "/$bunfs/root/chunk-80fdvzwc.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { l8e, N_a } from "/$bunfs/root/chunk-vdhp21md.js";
import { vmt } from "/$bunfs/root/chunk-gqvdekk2.js";
import { tke } from "/$bunfs/root/chunk-e61nr5tt.js";
var u = 32;
function b0i(n) {
  if (
    n.publishContext !== "subagent" ||
    n.context.agentId === void 0 ||
    n.context.teammateContext !== void 0
  )
    return null;
  let { publishContext: e } = l8e({ agentId: void 0, isNonInteractiveSession: ye() });
  return tke(e) ? e : null;
}
function Vks(n, e) {
  let t = le().live.pendingSubagentArms,
    o = t.get(n) ?? [],
    i = o.findIndex((s) => s.slug === e.slug);
  if (i === -1) o.push(e);
  else o[i] = { ...e, title: e.title ?? o[i]?.title };
  t.delete(n), t.set(n, o);
  let r = 0;
  for (let s of t.values()) r += s.length;
  while (r > u) {
    let [s, l] = RCt(t);
    if ((l.shift(), l.length === 0)) t.delete(s);
    r--, a("artifact_live_subscribe", "subagent_arm_evicted");
  }
}
function d(n) {
  let e = le().live.pendingSubagentArms,
    t = e.get(n) ?? [];
  return (e.delete(n), t);
}
var g = 256;
function m(n) {
  let e = le().live.finishedSubagentAdopters;
  e.delete(n), e.add(n);
  while (e.size > g) rx(e);
}
function KGd(n) {
  let { agentId: e, context: t } = n;
  m(e);
  let o = d(e);
  if (o.length === 0) return;
  let { publishContext: i } = l8e({
    agentId: t.agentId,
    agentType: t.agentContext?.agentType,
    isNonInteractiveSession: t.options.isNonInteractiveSession,
  });
  if (i === "subagent" && t.agentId !== void 0) {
    let s =
      rde(t.agentId, t.taskRegistry) === t.agentId ||
      !le().live.finishedSubagentAdopters.has(t.agentId);
    for (let l of o)
      if (s) Vks(t.agentId, l);
      else a("artifact_live_subscribe", "subagent_arm_orphaned");
    return;
  }
  if (!tke(i)) return;
  let r = { ...t, abortController: new AbortController() };
  for (let s of o)
    vmt({
      ...s,
      publishContext: i,
      getKnownVer: N_a(t.getArtifactReadObservation, s.slug),
      context: r,
      adoptedPublish: !0,
      announceArmlessEnd: !0,
    }).catch(() => {});
  c("artifact_live_subscribe", {
    subagent_publish_adopted: !0,
    count: o.length,
    publish_context: p(i),
  });
}
export { b0i, Vks, KGd };
