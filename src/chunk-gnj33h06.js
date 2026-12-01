// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sr } from "/$bunfs/root/chunk-cvwep0y9.js";
import { F, B } from "/$bunfs/root/chunk-j1694q4f.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ly } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { Ml } from "/$bunfs/root/chunk-02075ryk.js";
import { hE, Uh, Yu, QN } from "/$bunfs/root/chunk-jcvt2azr.js";
import { jt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { Lv } from "/$bunfs/root/chunk-1qref4py.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { xRl, vu } from "/$bunfs/root/chunk-80fdvzwc.js";
import { LR, Gqo, w5r } from "/$bunfs/root/chunk-rm6a714h.js";
import { pf } from "/$bunfs/root/chunk-nmxv13n0.js";
import { U_ } from "/$bunfs/root/chunk-xej8keg9.js";
import { K8n } from "/$bunfs/root/chunk-vtkgx540.js";
import { PAe } from "/$bunfs/root/chunk-yrbx4nk6.js";
import {
  aps,
  Glr,
  lps,
  dpe,
  zlr,
  dps,
  V2t,
  cps,
  Klr,
  Nbi,
  Fbi,
  gle,
  ups,
  qlr,
  Ylr,
} from "/$bunfs/root/chunk-gg8pb1d7.js";
import { are } from "/$bunfs/root/chunk-svfrkjwb.js";
import { SAo, Jmn, LSr } from "/$bunfs/root/chunk-q5hxh6tw.js";
import { IT } from "/$bunfs/root/chunk-sqdfr8gs.js";
import { N7t, hf, hj } from "/$bunfs/root/chunk-px5mn7p7.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function O(n) {
  let { bySlug: r } = LSr();
  if (r.size === 0) return n;
  return n.map((e) => {
    let f = Math.min((r.get(e.slug) ?? 0) + (e.unattendedReplies ?? 0), Jmn);
    return f > 0 ? { ...e, unattendedReplies: f } : e;
  });
}
var D = 2000,
  R = "exit-handoff agent flush timeout";
function L() {
  let n = PAe.of(F().host).last,
    r = Lv()?.adoptShellOutputReadRoot;
  return [...(r ? [r] : []), ...(n ? [Gqo(w5r(n.worktreePath))] : [])];
}
function E(n) {
  let r = Yu() ? QN() : void 0,
    e =
      r && le().builtInArtifactHiddenForMcp
        ? C([
            ...Array.from(le().live.supervisors.values())
              .filter((o) => o.autoReactWiring !== void 0)
              .map((o) => o.slug),
            ...Object.values(n).flatMap((o) =>
              o.type === "monitor_ws" &&
              o.status === "running" &&
              o.autoReactArmed === !0 &&
              o.frameLive !== void 0
                ? [o.frameLive.slug]
                : [],
            ),
          ])
        : [];
  if (!r || s.CLAUDE_CODE_DISABLE_BG_EXIT_HANDOFF) {
    if (r) {
      let o = le().live;
      if ((Klr(r), o.bootingWiredArms.size > 0))
        a("artifact_live_subscribe", "booting_consent_uncarried");
      SAo(new Set([...o.inFlightSubscribes, ...e]));
    }
    return {
      shells: [],
      workflows: [],
      agents: [],
      unresumedAgents: [],
      unresumedWorkflows: [],
      frameLive: [],
      frameLiveTaskIds: [],
      wakeOnlyFrameLiveSlugs: e,
      jobDir: void 0,
      agentTranscriptPaths: {},
      workflowTranscriptDirs: {},
      projectTempDir: Lv()?.adoptShellOutputRoot ?? LR(),
      mergeShellOutputReadRoots: L(),
    };
  }
  let f = gle(n),
    g = Object.values(n),
    p = g.filter((o) => Ylr(o, f)),
    k = g.filter((o) => qlr(o, f)),
    S = cps(r),
    T = (o) => !le().autoReact.userDisarmed && !IT(o.slug),
    b = Klr(r),
    v = O(
      dps([
        { entries: zlr(n), fallbackBasis: Date.now() },
        { entries: b.filter(T), fallbackBasis: Date.now() },
        { entries: Fbi(r).filter(T), fallbackBasis: Date.now() },
      ]),
    ),
    h = new Set(v.map((o) => o.slug)),
    A = le().live;
  if ([...A.bootingWiredArms.keys()].some((o) => !h.has(o)))
    a("artifact_live_subscribe", "booting_consent_uncarried");
  return (
    SAo(new Set([...h, ...A.inFlightSubscribes, ...e])),
    {
      shells: g.filter((o) => ups(o, f) && o.agentId === void 0),
      workflows: p,
      agents: k,
      unresumedAgents: S.agents,
      unresumedWorkflows: S.workflows,
      frameLive: v,
      frameLiveTaskIds: Object.values(n)
        .filter((o) => dpe(o) && o.frameLive !== void 0 && h.has(o.frameLive.slug))
        .map((o) => o.id),
      wakeOnlyFrameLiveSlugs: e,
      jobDir: r,
      agentTranscriptPaths: Object.fromEntries(k.map((o) => [o.agentId, ly(Sr(o.agentId))])),
      workflowTranscriptDirs: Object.fromEntries(
        p.map((o) => [o.workflowRunId, are(o.workflowRunId)]),
      ),
      projectTempDir: Lv()?.adoptShellOutputRoot ?? LR(),
      mergeShellOutputReadRoots: L(),
      sessionId: Uh() ? B() : void 0,
    }
  );
}
function x(
  {
    shells: n,
    workflows: r,
    agents: e,
    unresumedAgents: f,
    unresumedWorkflows: g,
    frameLive: p,
    jobDir: k,
    agentTranscriptPaths: S,
    workflowTranscriptDirs: T,
    projectTempDir: b,
    mergeShellOutputReadRoots: v,
    sessionId: h,
  },
  A,
) {
  for (let u of r) u.abortController?.abort(Ml("background"));
  for (let u of e) u.abortController?.abort(Ml("background"));
  let o = (async () => {
    let u = [];
    if (e.length > 0) {
      try {
        await rn(
          (async () => {
            await ei(), await vu();
          })(),
          D,
          R,
        );
      } catch (d) {
        let y = d instanceof Error && d.message === R;
        a("task_local_agent_exit_handoff", y ? "flush_timeout" : "flush_failed"),
          t(`exit handoff: agent transcript flush failed: ${d}`, { level: "warn" });
      }
      u = await Promise.all(e.map((d) => Glr(d, { derivedTranscriptPath: S[d.agentId] })));
    }
    u.push(...f);
    let w = (await Promise.all(n.map((d) => aps(d, { rerootOutputsTo: b })))).filter(
        (d) => d !== null,
      ),
      _ = [
        ...(await Promise.all(r.map((d) => lps(d, { derivedTranscriptDir: T[d.workflowRunId] })))),
        ...g,
      ];
    if ((w.length === 0 && _.length === 0 && u.length === 0 && p.length === 0) || !k) return;
    try {
      if (
        (await V2t(
          k,
          {
            writtenAtMs: Date.now(),
            origin: "exit",
            ...(h !== void 0 && { sessionIds: [h] }),
            shells: w,
            cron: [],
            workflows: _,
            agents: u,
            ...(p.length > 0 && { frameLive: p }),
          },
          { mergeShellOutputRoot: [b, ...(v ?? [])] },
          A,
        ),
        l("tengu_adopt_exit_handoff", {
          adopted_shells: w.length,
          adopted_workflows: _.length,
          adopted_agents: u.length,
          adopted_frame_live: p.length,
        }),
        w.length > 0)
      )
        c("task_local_shell_exit_handoff");
      if (_.length > 0) c("task_local_workflow_exit_handoff");
      if (u.length > 0) c("task_local_agent_exit_handoff");
      t(
        `exit handoff: ${w.length} background shell(s), ${_.length} workflow(s), ${u.length} agent(s), and ${p.length} comment-monitoring consent record(s) handed to the next wake of this session`,
      );
    } catch (d) {
      for (let y of n)
        try {
          y.shellCommand?.kill();
        } catch {}
      if (n.length > 0) m("task_local_shell_exit_handoff", "write_failed");
      if (r.length > 0) m("task_local_workflow_exit_handoff", "write_failed");
      if (u.length > 0) m("task_local_agent_exit_handoff", "write_failed");
      if (p.length > 0 && k !== void 0)
        Nbi(k, p), m("artifact_live_subscribe", "consent_exit_write_failed");
      t(`exit handoff: adopt.json write failed: ${d}`, { level: "warn" });
    }
  })();
  return (xRl(o), o);
}
function sSo(n, r) {
  let e = E(n),
    f =
      e.shells.length > 0 ||
      e.workflows.length > 0 ||
      e.agents.length > 0 ||
      e.unresumedAgents.length > 0 ||
      e.unresumedWorkflows.length > 0 ||
      e.frameLive.length > 0
        ? x(e, r)
        : void 0,
    g = new Set([...e.shells, ...e.workflows, ...e.agents].map((p) => p.id));
  return (rps(n, g), f);
}
function rps(n, r = new Set()) {
  for (let e of Object.values(n)) {
    if (e.status !== "running" || r.has(e.id)) continue;
    try {
      if (pf(e))
        e.shellCommand?.kill(jt() ? { cause: "session_exit" } : void 0), e.shellCommand?.cleanup();
      else if (jt()) {
        U_(e.id);
        continue;
      } else if ("abortController" in e) e.abortController?.abort();
      if (!(pe() && N7t(e)) && !hf(e))
        hE(e.id, "stopped", {
          ownedBySubagent: K8n(e),
          toolUseId: e.toolUseId,
          summary: e.description,
          ambient: hj(e),
        });
      U_(e.id);
    } catch (f) {
      i(f);
    }
  }
}
export { sSo, rps };
