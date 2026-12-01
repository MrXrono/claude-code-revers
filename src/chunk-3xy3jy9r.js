// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sr, RF, Em } from "/$bunfs/root/chunk-cvwep0y9.js";
import { LCt, B, at, ye, Om, NUe, Su, But, FTe, K, s_, Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { hE, Yu, QN } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { dTe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Qli, Lf, Xx, lR, T_, tA } from "/$bunfs/root/chunk-dp4gr656.js";
import { ol, Tu, j8o } from "/$bunfs/root/chunk-amve48s7.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { wf, JA, Qa, tR } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { lw } from "/$bunfs/root/chunk-1fvrae1a.js";
import { pn, uw } from "/$bunfs/root/chunk-bsm28qf6.js";
import { DRe, PEn, Soa } from "/$bunfs/root/chunk-m8g0ky5e.js";
import { SN } from "/$bunfs/root/chunk-8jjnvs3z.js";
import { ly, Qit } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { M9 } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { $n } from "/$bunfs/root/chunk-swy8w906.js";
import { wt, fm } from "/$bunfs/root/chunk-e94tej22.js";
import { Yce, Gj, V3, u2e } from "/$bunfs/root/chunk-51v8sggp.js";
import {
  i2i,
  E6e,
  d4n,
  TDs,
  YMl,
  K4i,
  V4i,
  q4i,
  vq,
  lyt,
  mv,
  vu,
  Q3t,
  Cnt,
  Bme,
  $g,
  Jme,
  sc,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Ohe, ca } from "/$bunfs/root/chunk-321vg657.js";
import { zJt } from "/$bunfs/root/chunk-472q6bep.js";
import { yc } from "/$bunfs/root/chunk-02mj1kr1.js";
import { wv } from "/$bunfs/root/chunk-0m0jz756.js";
import { P3e } from "/$bunfs/root/chunk-pds458kp.js";
import { yl } from "/$bunfs/root/chunk-59ea3dz5.js";
import { hGo } from "/$bunfs/root/chunk-bky4p69x.js";
import { rot } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { FP } from "/$bunfs/root/chunk-vym0d09k.js";
import { ips, G1n, Wlr, Ubi, bxt, fun } from "/$bunfs/root/chunk-gg8pb1d7.js";
import { w2 } from "/$bunfs/root/chunk-jp1p02vp.js";
import { zSe, Fwl, O0 } from "/$bunfs/root/chunk-a2y15mh2.js";
import { Nwi } from "/$bunfs/root/chunk-cnszcgn2.js";
import { lq } from "/$bunfs/root/chunk-xhph73x6.js";
import { Jhl } from "/$bunfs/root/chunk-q8wp58tt.js";
import { xHi } from "/$bunfs/root/chunk-bkz1xnf8.js";
import { pBs } from "/$bunfs/root/chunk-k50fr7wn.js";
import { $a, LTn } from "/$bunfs/root/chunk-e2wt5w89.js";
import { vn } from "/$bunfs/root/chunk-tvkg5ts3.js";
import { Hz, Ons } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { lstat as xe, stat as Pe } from "fs/promises";
import { basename as Ue } from "path";
async function _e(e, o, l) {
  if (yl()) {
    let u = `<${Qli}>`;
    if (e.some((A) => De(A, u)) || Te(u)) return;
    let p = Date.parse(l);
    if (Number.isNaN(p)) return;
    let f = new Date(p).toISOString(),
      m = await hGo(o);
    if (m === null) {
      a("fork_source_note", "parent_gone");
      return;
    }
    let r = tR(m.name || Ue(m.cwd)),
      y = r && r !== "?" ? r : null,
      S = y
        ? `a session whose self-reported name is '${pn(y)}'`
        : "a session that was untitled when this note was written",
      h = y
        ? `find it in the ${yc} listing under that name (it may have been renamed since)`
        : `find it in the ${yc} listing`;
    if (Te(u)) return;
    c("fork_source_note"),
      sc({
        value: ca({
          body: `
<${Qli}>
This session began as a fork (copy) of another session that is still running: ${S}. The conversation up to ${f} is shared history with it; the two sessions have since diverged, and neither sees the other's new activity. To coordinate with it \u2014 hand results back, ask what it has done since, avoid duplicating its work \u2014 ${h} and message it with ${vn}.
</${Qli}>`,
        }),
        agentId: at(),
        mode: "task-notification",
        rowSource: "recorded",
        skipAttachments: !0,
        priority: "next",
        shouldQuery: !1,
      });
  }
}
function De(e, o) {
  if (e.type === "attachment") {
    let l = e.attachment;
    return l.type === "queued_command" && typeof l.prompt === "string" && l.prompt.includes(o);
  }
  return $g(e)?.includes(o) ?? !1;
}
function Te(e) {
  return Jme().some((o) => typeof o.value === "string" && o.value.includes(e));
}
async function CBn(e, o, l, u, p, f, m, r) {
  if (ae() && p !== void 0) await Ubi({ storageV5: p });
  let y = d4n(s.CLAUDE_CODE_RESUME_SOURCE_ALIVE),
    S = e;
  if (y !== null) {
    if (y.parentSessionId !== void 0 && y.parentSessionId === B()) return;
    if (y.sessionId === void 0 || y.sessionId === B()) {
      let h = /^\d{4}-\d{2}-\d{2}T/.test(y.boundaryAt) ? Date.parse(y.boundaryAt) : Number.NaN;
      if (Number.isNaN(h)) return;
      if (
        ((S = e.filter((A) => Date.parse(A.timestamp) > h)),
        yl() && y.sessionId !== void 0 && y.parentSessionId !== void 0)
      )
        _e(S, y.parentSessionId, y.boundaryAt).catch(i);
    }
  }
  if (f !== void 0) S = S.filter((h) => !f.has(h.uuid));
  try {
    let h = nSe(S, { carriedCrons: !0 });
    if ((Ze(h), l !== void 0))
      try {
        await tt(h);
      } catch (A) {
        i(A);
      }
    if ([...h.listedAgentIds].some((A) => !h.notifiedTaskIds.has(A) && !u?.has(A) && !o.get(A)))
      Ct().markIncomplete(void 0, LCt);
    if ((await ve(h, o, l, u, p, m), pe()))
      try {
        let A = new Set([...h.asyncAgents.keys(), ...h.notifiedTaskIds]),
          b = await import.meta
            .require("/$bunfs/root/chunk-tfb8z6c9.js")
            .listScriptLaunchedAgents(S, A, p),
          _ = new Map();
        for (let M of b) {
          if (_.size === Y) break;
          if (!D(M.agentId) && !u?.has(M.agentId) && !o.get(M.agentId))
            _.set(M.agentId, {
              ...M,
              canReadOutputFile: !1,
              canContinueAgent: !0,
              launchedByAgentTool: !1,
              foundThroughSidecar: !0,
            });
        }
        if (_.size > 0) await ve({ ...h, asyncAgents: _ }, o, void 0, u, p, m);
      } catch (A) {
        i(A);
      }
    if ((Je(h, o), Ve(h, o, r), pe()))
      import.meta
        .require("/$bunfs/root/chunk-yzmamqrm.js")
        .reportLostReplEvals(S, { startsTurn: ye() || Yu() || Om() !== void 0 });
    rot(lq(o.all()), p);
  } catch (h) {
    i(h);
  }
}
var We = new RegExp(`<${Xx}>([^<]+)</${Xx}>`, "g"),
  Be = `<${Lf}>`,
  je = `<${lR}>`,
  Ke = new RegExp(`${Ohe.source}killed</`),
  Y = 20,
  He = 172800000,
  ie = "__orphan_summary",
  fe = `${ie}__:`,
  me = `${ie}_live__:`;
function D(e) {
  return e.startsWith(ie);
}
var Ge = "Orphaned by a previous Claude Code process exit and reported in an aggregate summary.",
  Me = "stopped or paused (for example via the UI \u2014 this leaves no transcript marker)";
function j(e) {
  return `${e} didn't finish before the previous session ended`;
}
var ze = new Set([$a, ...LTn]);
function nSe(e, { carriedCrons: o = !1 } = {}) {
  let l = !K(),
    u = [],
    p = new Map(),
    f = new Set(),
    m = [],
    r = 0,
    y = new Map(),
    S = 0,
    h = new Map(),
    A = new Set(),
    b = new Set(),
    _ = new Set(),
    M = new Map(),
    J = (n) => {
      A.add(n), b.add(n);
    },
    x = new Map(),
    N = new Map(),
    P = new Set(),
    V = new Set(),
    g = new Map(),
    w = new Set(),
    v = new Set(),
    C = new Map(),
    Z = new Map(),
    ee = new Set(),
    H = new Set(),
    G = new Set(),
    z = new Set(),
    q = new Map();
  for (let n of e) {
    if (n.type !== "assistant" || !Array.isArray(n.message.content)) continue;
    for (let I of n.message.content) {
      if (I.type !== "tool_use") continue;
      if (ze.has(I.name)) z.add(I.id);
      else if (I.name === vn) q.set(I.id, ce(n));
      else if (I.name === wt || I.name === fm) {
        if ((ee.add(I.id), xHi(I))) H.add(I.id);
      } else if (I.name === $n) G.add(I.id);
    }
  }
  let re = [],
    Ie = { otherArmed: [], wakeup: void 0, tickPrompt: void 0, notedAt: NaN },
    Ee = (n) => {
      for (let I of n.summarizedKinds) {
        let T = I === "agent" ? h : I === "shell" ? x : N;
        for (let O of T.keys()) if (!n.liveExclusions.has(O)) P.add(O);
      }
    },
    we = !1,
    Le = (n, I) => !we && le(n, nt) && (I === void 0 || I === null || V3(I)),
    Ae = (n, I, T, { isOwn: O, isRewritten: E, runId: se }) => {
      we ||= O;
      let te = new Set();
      Ee(qe(I, te));
      for (let F of te) P.add(F);
      let d = E ? void 0 : Ke.exec(I)?.[1];
      if (d !== void 0 && (O || Le(n, T))) {
        let F = se === void 0 ? void 0 : j8o(se),
          X = uw(d),
          L = Z.get(X);
        if (!(F !== void 0 && L !== void 0 && Number.isFinite(L) && F < L))
          v.add(X), C.set(X, Math.min(F ?? Number.POSITIVE_INFINITY, ce(n)));
      }
    },
    de = (n) => {
      A.add(n), w.delete(n), v.delete(n), C.delete(n);
    },
    be = (n, I) => {
      let T = I === "none" ? void 0 : YMl(n);
      if (T === void 0 || Em(T) === null) return;
      if (I === "own") {
        de(T);
        return;
      }
      w.delete(T), v.delete(T), C.delete(T);
    },
    Se = (n, I) => {
      let T = Ohe.exec(n)?.[1];
      if (T !== void 0 && !D(uw(T))) V.add(uw(T)), g.set(uw(T), [...(g.get(uw(T)) ?? []), I]);
    };
  for (let n of e) {
    if (n.type === "system" && n.subtype === "scheduled_task_fire" && n.taskKind === "loop")
      S = m.length;
    if (n.type === "assistant") {
      let I = n.message.content;
      if (!Array.isArray(I)) continue;
      let T = Date.parse(n.timestamp);
      for (let O of I) {
        if (O.type !== "tool_use") continue;
        let E = ge(O.input) ? O.input : {};
        if (O.name === wf) u.push({ toolUseId: O.id, input: E, createdAt: T });
        else if (O.name === JA) {
          if ((y.set(O.id, T), typeof E.id === "string")) f.add(E.id);
        } else if (O.name === Qa) m.push({ toolUseId: O.id, input: E, createdAt: T });
      }
    } else if (n.type === "user") {
      let I = n.origin?.kind === "voice-call" ? "" : Xe(n.message.content),
        T = ot(I, n.joinedNoticeLengths),
        O = T.every((R, U) => R.length === n.joinedNoticeLengths?.[U]),
        E = O && n.joinedNoticeOwn?.length === T.length ? n.joinedNoticeOwn : [],
        se = O && n.joinedNoticeRunIds?.length === T.length ? n.joinedNoticeRunIds : [];
      for (let [R, U] of T.entries()) {
        let W = u2e(n.origin, n[Yce]) || E[R] === !0;
        if (
          (Ae(n, U, n.origin, {
            isOwn: W,
            isRewritten: n.promptRewritten === !0,
            runId: se[R] ?? (n.origin?.kind === "task-notification" ? n.origin.runId : void 0),
          }),
          Gj(n.origin))
        )
          Se(U, n.uuid);
        be(
          U,
          Re({
            isOwn: W,
            isBare: V3(n.origin) && le(n, Oe),
            isRewritten: n.promptRewritten === !0,
          }),
        );
      }
      let te = n.message.content;
      if (!Array.isArray(te)) continue;
      let d = n.toolUseResult;
      if (!ge(d)) continue;
      let F = !1,
        X = !1,
        L = !1;
      for (let R of te)
        if (R.type === "tool_result" && !R.is_error) {
          if ((p.set(R.tool_use_id, d), d.endedLoopWakeup === !0)) {
            let ne = y.get(R.tool_use_id) ?? Date.parse(n.timestamp);
            r = Math.max(r, Number.isFinite(ne) ? ne : 1 / 0);
          }
          if (ee.has(R.tool_use_id)) (F = !0), (X ||= H.has(R.tool_use_id));
          if (G.has(R.tool_use_id)) L = !0;
          if (
            d.success === !0 &&
            typeof d.message === "string" &&
            typeof d.resumedAgentId === "string" &&
            Em(d.resumedAgentId) !== null
          ) {
            P.delete(d.resumedAgentId), V.delete(d.resumedAgentId), g.delete(d.resumedAgentId);
            let ne = q.get(R.tool_use_id);
            if (ne !== void 0) de(d.resumedAgentId), Z.set(d.resumedAgentId, ne);
            let ue = h.get(d.resumedAgentId);
            if (ue) (ue.redispatched = !0), (ue.canContinueAgent = !0);
            else
              h.set(d.resumedAgentId, {
                agentId: d.resumedAgentId,
                description: d.message,
                isWebFetchLaunch: !1,
                canReadOutputFile: l,
                canContinueAgent: !0,
                redispatched: !0,
              });
          }
          let U = q.get(R.tool_use_id);
          if (
            d.success === !0 &&
            typeof d.revivedAgentId === "string" &&
            Em(d.revivedAgentId) !== null &&
            U !== void 0
          )
            de(d.revivedAgentId), Z.set(d.revivedAgentId, U);
          let W =
            typeof d.backgroundTaskId === "string" && typeof d.stdout === "string"
              ? d.backgroundTaskId
              : typeof d.taskId === "string" && typeof d.timeoutMs === "number"
                ? d.taskId
                : void 0;
          if (W !== void 0 && !D(W)) x.set(W, { taskId: W, toolUseId: R.tool_use_id });
          if (
            z.has(R.tool_use_id) &&
            typeof d.task_id === "string" &&
            typeof d.task_type === "string"
          )
            w.add(d.task_id), C.set(d.task_id, ce(n));
          if (
            d.status === "async_launched" &&
            d.taskType === "local_workflow" &&
            typeof d.taskId === "string" &&
            ips.test(d.taskId) &&
            d.taskId.length <= G1n &&
            !D(d.taskId) &&
            typeof d.error !== "string"
          )
            N.set(d.taskId, {
              taskId: d.taskId,
              toolUseId: R.tool_use_id,
              workflowName: typeof d.workflowName === "string" ? d.workflowName : void 0,
              runId: typeof d.runId === "string" ? d.runId : void 0,
            });
        }
      if (
        typeof d.agentId === "string" &&
        (F || (L && d.status === "forked" && d.background === !0))
      )
        J(d.agentId);
      if (
        typeof d.agentId === "string" &&
        typeof d.commandName === "string" &&
        L &&
        d.status === "forked"
      )
        M.set(d.agentId, d.commandName);
      if (
        d.status === "async_launched" &&
        typeof d.agentId === "string" &&
        !D(d.agentId) &&
        typeof d.description === "string"
      )
        h.set(d.agentId, {
          agentId: d.agentId,
          description: d.description,
          outputFile: typeof d.outputFile === "string" ? d.outputFile : void 0,
          isWebFetchLaunch: X,
          canReadOutputFile: l && d.canReadOutputFile !== !1,
          canContinueAgent: d.canContinueAgent !== !1,
          launchedByAgentTool: F,
        });
      if (
        d.status === "forked" &&
        d.background === !0 &&
        typeof d.agentId === "string" &&
        !D(d.agentId) &&
        !h.has(d.agentId)
      )
        h.set(d.agentId, {
          agentId: d.agentId,
          description: typeof d.commandName === "string" ? d.commandName : d.agentId,
          isWebFetchLaunch: !1,
          canReadOutputFile: l,
          canContinueAgent: !0,
          launchedByForkedSkill: L,
        });
    } else if (n.type === "system" && n.subtype === "informational") {
      let I = Jhl(n);
      if (I !== void 0) J(I);
    } else if (
      n.type === "system" &&
      n.subtype === "local_command" &&
      typeof n.content === "string"
    ) {
      for (let I of i2i(n.content))
        if ((J(I.agentId), !D(I.agentId) && !h.has(I.agentId)))
          h.set(I.agentId, {
            agentId: I.agentId,
            description: I.description,
            isWebFetchLaunch: !1,
            canReadOutputFile: l,
            canContinueAgent: !0,
            launchedByForkedSkill: !0,
          });
    } else if (
      n.type === "attachment" &&
      n.attachment.type === "task_status" &&
      n.attachment.taskType === "local_bash" &&
      n.attachment.status === "running" &&
      n.attachment.shell !== void 0 &&
      !D(n.attachment.taskId)
    )
      x.set(n.attachment.taskId, {
        taskId: n.attachment.taskId,
        toolUseId: n.attachment.shell.toolUseId,
      });
    else if (
      n.type === "attachment" &&
      n.attachment.type === "task_status" &&
      n.attachment.taskType === "local_agent" &&
      n.attachment.status === "running"
    ) {
      if ((A.add(n.attachment.taskId), n.attachment.endsUnannounced !== !0))
        _.add(n.attachment.taskId);
    } else if (
      n.type === "attachment" &&
      n.attachment.type === "queued_command" &&
      typeof n.attachment.prompt === "string" &&
      n.attachment.origin?.kind !== "voice-call"
    ) {
      if (
        (Ae(n, n.attachment.prompt, n.attachment.origin, {
          isOwn: u2e(n.attachment.origin, n.attachment[Yce]),
          isRewritten: n.attachment.promptRewritten === !0,
          runId:
            n.attachment.runId ??
            (n.attachment.origin?.kind === "task-notification"
              ? n.attachment.origin.runId
              : void 0),
        }),
        Gj(n.attachment.origin))
      )
        Se(n.attachment.prompt, n.uuid);
      be(
        n.attachment.prompt,
        n.attachment.commandMode === "task-notification"
          ? Re({
              isOwn: u2e(n.attachment.origin, n.attachment[Yce]),
              isBare: (n.attachment.origin === void 0 || V3(n.attachment.origin)) && le(n, Oe),
              isRewritten: n.attachment.promptRewritten === !0,
            })
          : "none",
      );
    } else if (o) {
      re = V4i(n) ?? re;
      for (let T of q4i(n)) f.add(T);
      let I = K4i(n);
      if (I !== null) {
        let T = Date.parse(n.timestamp);
        Ie = { ...I, notedAt: Number.isFinite(T) ? T : 1 / 0 };
      }
    }
  }
  for (let n of re) {
    let I = `carried:${n.id}`;
    u.push({ toolUseId: I, input: { cron: n.cron, prompt: n.prompt }, createdAt: n.createdAt }),
      p.set(I, {
        id: n.id,
        recurring: n.recurring,
        durable: !1,
        ...(n.plugin !== void 0 && { plugin: n.plugin }),
        ...(n.maxAgeMs !== void 0 && { maxAgeMs: n.maxAgeMs }),
      });
  }
  return {
    calls: u,
    results: p,
    deletedCronIds: f,
    wakeupCalls: m,
    handoffRecord: Ie,
    loopWakeupEndedAt: r,
    wakeupCallsAtLastLoopFire: S,
    asyncAgents: h,
    launchedAgentIds: A,
    launchedHereAgentIds: b,
    listedAgentIds: _,
    forkedSkillAgentIds: M,
    bgShells: x,
    workflows: N,
    notifiedTaskIds: P,
    ownNotifiedTaskIds: V,
    ownNoticeRowUuids: g,
    stoppedTaskIds: w,
    endedTaskIds: v,
    stoppedAt: C,
  };
}
function ce(e) {
  let o = Date.parse(e.timestamp);
  return Number.isNaN(o) ? Number.POSITIVE_INFINITY : o;
}
function qe(e, o) {
  let l = { summarizedKinds: new Set(), liveExclusions: new Set() };
  if (!e.includes(Be) || !e.includes(je)) return l;
  for (let u of e.matchAll(We)) {
    if (!u[1]) continue;
    let p = uw(u[1]);
    if (p.startsWith(me)) {
      l.liveExclusions.add(p.slice(me.length));
      continue;
    }
    if ((o.add(p), p.startsWith(fe))) {
      let f = p.slice(fe.length);
      if (f === "agent" || f === "shell" || f === "workflow") l.summarizedKinds.add(f);
    }
  }
  return l;
}
function Xe(e) {
  if (typeof e === "string") return e;
  return e
    .map((o) => (ge(o) && typeof o.text === "string" ? o.text : ""))
    .join(`
`);
}
async function Ye(e, o, l) {
  let u = ly(e);
  if (ae() && o !== void 0)
    try {
      let f = pBs(u, o);
      if (f !== void 0) {
        let m = await f.backend.statMeta(f.key);
        if (m.ok && m.value.size > 0) return m.value.mtimeMs;
      }
    } catch {}
  if (l) {
    let f = await xe(u);
    return f.isFile() && f.size > 0 ? f.mtimeMs : null;
  }
  let p = await Pe(u);
  return p.size > 0 ? p.mtimeMs : null;
}
async function ve({ asyncAgents: e, notifiedTaskIds: o }, l, u, p, f, m) {
  let r = [],
    y = [];
  for (let g of e.values()) {
    if (o.has(g.agentId)) continue;
    if (p?.has(g.agentId)) continue;
    if (l.get(g.agentId)) {
      y.push(g.agentId);
      continue;
    }
    r.push(g);
  }
  let S = (g) => mv(g, f).catch(E6e("resume orphan probe")),
    h = (g) => g?.reportTaken === !0 && g.finished === !0,
    A =
      r.length > 0 && (TDs() || M9())
        ? (
            await wv(
              r,
              async (g) => {
                let w = Em(g.agentId);
                return w !== null && h(await S(w)) ? [] : [g];
              },
              { concurrency: Y },
            )
          ).flat()
        : r;
  if (A.length === 0) return;
  if (
    (a("task_local_agent", "orphaned_on_resume"),
    Ct().markIncomplete(void 0, LCt),
    t(`resume: ${A.length} background agent(s) orphaned by previous process exit`),
    A.length > Y)
  ) {
    for (let g of A) hE(g.agentId, "failed", { summary: Ge, outputFile: he(g) });
    ke("failed", "agent", "agent", A, (g) => pn(g.agentId), y);
    return;
  }
  let b = await Promise.all(
      A.map(async (g) => {
        let w = g.redispatched ? null : Em(g.agentId);
        if (w === null) return { mtimeMs: null, hasMeta: !1, fetchable: !1 };
        let v;
        try {
          v = await Ye(w, f, pe() && g.foundThroughSidecar === !0);
        } catch {
          v = null;
        }
        let C =
          u !== void 0 &&
          (g.launchedByAgentTool === !0 || g.launchedByForkedSkill === !0) &&
          v !== null
            ? await S(w)
            : null;
        return { mtimeMs: v, hasMeta: C !== null && !h(C), fetchable: v === null && Q3t() };
      }),
    ),
    _ = [],
    M = { stopped: [], failed: [] },
    J = Date.now(),
    x = A;
  try {
    let g = m?.();
    if (g) x = A.map((w) => lyo(w, g));
  } catch (g) {
    i(Error("restoreBackgroundTasksFromMessages: resuming-session verdicts threw", { cause: g }));
  }
  for (let [g, w] of x.entries()) {
    let {
      mtimeMs: v,
      hasMeta: C,
      fetchable: Z,
    } = b[g] ?? { mtimeMs: null, hasMeta: !1, fetchable: !1 };
    if (
      u !== void 0 &&
      (w.launchedByAgentTool === !0 || w.launchedByForkedSkill === !0) &&
      C &&
      v !== null &&
      J - v < He
    ) {
      _.push({
        agentId: w.agentId,
        description: w.description,
        outputFile: w.outputFile,
        isWebFetchLaunch: w.isWebFetchLaunch,
        canReadOutputFile: w.canReadOutputFile,
        canContinueAgent: w.canContinueAgent,
      });
      continue;
    }
    let ee = v !== null || Z,
      H = w.redispatched || ee ? "stopped" : "failed",
      G = j(`Background agent "${pn(w.description)}"`),
      z = $e(w),
      q = w.redispatched
        ? `No completion record was found for it after it was ${w.canContinueAgent ? `re-dispatched via ${vn}` : "sent a follow-up message"} in the previous session. It may have been stopped (via the UI, an SDK interrupt, or agent teardown \u2014 these leave no transcript marker), or it may have been running when the previous Claude Code process exited. ${w.canContinueAgent ? (w.isWebFetchLaunch ? `Send it another message with ${vn} to resume it and get its report before assuming the fetch landed.` : w.canReadOutputFile ? `Send it another message with ${vn} to resume it, or check its worktree/output for partial work before assuming the task landed.` : `Send it another message with ${vn} to resume it and ask for a status report before assuming the task landed.`) : z}`
        : ee
          ? `No completion record was found for it in the previous session. It may have been stopped, or it may have been running when the previous Claude Code process exited${w.canContinueAgent ? " \u2014 either way its transcript is saved, so its progress is not lost" : ""}. ${w.canContinueAgent ? (w.isWebFetchLaunch ? `Resume it by sending it a message with ${vn} to get its report.` : w.canReadOutputFile ? `Resume it by sending it a message with ${vn}, or check its worktree/output for partial work before assuming the task landed.` : `Resume it by sending it a message with ${vn} and ask for a status report before assuming the task landed.`) : z}`
          : `It was running when the previous Claude Code process exited and did not complete. Its in-process state was lost. ${z}`;
    if (w.redispatched) Q(w, H, G, q);
    else M[H].push({ agent: w, summary: G, note: q });
    hE(w.agentId, H, { summary: uw(G), outputFile: he(w) });
  }
  let N = M.stopped.filter((g) => !g.agent.canContinueAgent),
    P = N.some((g) => !g.agent.isWebFetchLaunch && g.agent.canReadOutputFile),
    V = [
      { status: "stopped", members: M.stopped.filter((g) => g.agent.canContinueAgent) },
      {
        status: "stopped",
        members: P ? N.filter((g) => g.agent.isWebFetchLaunch || g.agent.canReadOutputFile) : N,
      },
      {
        status: "stopped",
        members: P ? N.filter((g) => !g.agent.isWebFetchLaunch && !g.agent.canReadOutputFile) : [],
      },
      { status: "failed", members: M.failed },
    ];
  for (let { status: g, members: w } of V) {
    let v = w[0];
    if (w.length === 1 && v) Q(v.agent, g, v.summary, v.note);
    else if (w.length > 1)
      Qe(
        g,
        w.map((C) => C.agent),
      );
  }
  if (_.length > 0 && u !== void 0)
    t(`resume: handing ${_.length} disk-resumable orphaned agent(s) to the bg auto-resume path`),
      u(_);
}
function kXa(e) {
  Q(
    e,
    void 0,
    `Background agent "${pn(e.description)}" was restarted after the previous session ended`,
    "It had no completion record after the previous Claude Code process exited, and was automatically restarted from its saved transcript. It is running in the background again; its result will arrive as a separate task notification.",
  );
}
function vXa(e) {
  return s_() === void 0 && !s.CLAUDE_CODE_SIMPLE ? { kind: "startupStandIn", tools: e } : void 0;
}
function lyo(e, o) {
  let l = e.canReadOutputFile && !e.isWebFetchLaunch,
    u;
  switch (o.kind) {
    case "startupStandIn":
      u = l;
      break;
    case "runningPool":
      u = l && vq(o.tools);
      break;
  }
  return { ...e, canContinueAgent: FP(o.tools), canReadOutputFile: u };
}
function qir(e, o, l) {
  let u = o.get(e.agentId),
    p = e.isWebFetchLaunch || (u?.type === "local_agent" && u.webFetchSavedFiles !== void 0),
    f =
      !p && e.canReadOutputFile
        ? "Read its output file (and check its worktree, if any) for the result."
        : e.canContinueAgent
          ? `Send it a message with ${vn} to get its report.`
          : p
            ? "Its report cannot be retrieved from this session. If it only fetched web pages, launch it again if the report is still needed; otherwise launching it again could repeat work it already did: do so only if that is safe."
            : "Its report cannot be retrieved from this session. Its last turn had ended, so its work may already be done and launching it again could repeat it: do so only if its result is still needed and repeating the work is safe; otherwise tell your user its report could not be retrieved from this session.";
  Q(
    p ? { ...e, isWebFetchLaunch: !0 } : e,
    "completed",
    `Background agent "${pn(e.description)}" finished before the previous session ended, but its result was never reported`,
    `It had already completed before the previous Claude Code process exited \u2014 only its completion notification was lost, so it was not restarted and no further task notification will arrive. ${f}`,
    l,
  );
}
function Zzt(e, o, l) {
  Q(
    e,
    "stopped",
    `Background agent "${pn(e.description)}" ${e.stopUntold ? "was stopped by a restart of the container and" : "from the previous session"} couldn't be restarted: ${pn(o)}`,
    e.canContinueAgent
      ? `It could not be automatically restarted. Its transcript may still be resumable by sending it a message with ${vn}${e.isWebFetchLaunch ? ", which is the only way to get its report." : e.canReadOutputFile ? "; check its worktree/output for partial work before assuming the task landed." : " and asking for a status report before assuming the task landed."}`
      : e.canReadOutputFile && !e.isWebFetchLaunch
        ? `It could not be automatically restarted. ${$e(e)}`
        : "It could not be automatically restarted.",
    l,
  );
}
function EXa(e, o, l) {
  Q(
    e,
    "stopped",
    `Background agent "${pn(e.description)}" was stopped`,
    `${pn(o)} It may have done some of its work by then.`,
    l,
  );
}
function Q(e, o, l, u, p) {
  let f = e.canReadOutputFile ? he(e) : void 0,
    m = pe()
      ? import.meta.require("/$bunfs/root/chunk-tfb8z6c9.js").codeModeSendMessageNote(u, !1)
      : "";
  sc({
    value: ca({
      taskId: pn(e.agentId),
      outputFile: f ? pn(f) : void 0,
      status: o,
      summary: l,
      body: `
<${tA}>${u}${m}</${tA}>`,
    }),
    agentId: at(),
    mode: "task-notification",
    rowSource: "recorded",
    skipAttachments: !0,
    priority: "next",
    ...(p !== "starts_a_turn" && { shouldQuery: !1 }),
    ...(p === "waits_for_a_turn" && { passive: !0 }),
  });
}
function Qe(e, o) {
  let l = o
      .map((b) => `<${Xx}>${pn(b.agentId)}</${Xx}>`)
      .join(`
`),
    u = o.map((b) => `"${pn(b.description)}" (${pn(b.agentId)})`).join(", "),
    p = o.filter((b) => b.isWebFetchLaunch).map((b) => pn(b.agentId)),
    f = p.length === o.length,
    m = o.every((b) => b.isWebFetchLaunch || !b.canReadOutputFile),
    r = o.every((b) => b.canContinueAgent),
    y =
      p.length === 0 || f
        ? ""
        : e === "stopped" && r
          ? ` ${p.length === 1 ? "Agent" : "Agents"} ${p.join(", ")} fetched web content and ${p.length === 1 ? "has" : "have"} no worktree or output to check \u2014 resume ${p.length === 1 ? "it" : "them"} with ${vn} only.`
          : ` ${p.length === 1 ? "Agent" : "Agents"} ${p.join(", ")} fetched web content and ${p.length === 1 ? "has" : "have"} nothing to check \u2014 launch ${p.length === 1 ? "it" : "them"} again if still needed.`,
    S = f
      ? "Launch them again if their reports are still needed."
      : m
        ? "Do not assume the tasks landed; launch them again if their results are still needed."
        : "Check each agent's worktree/output for partial work before assuming the tasks landed.",
    h =
      e === "stopped"
        ? `No completion record was found for them in the previous session. They may have been stopped, or they may have been running when the previous Claude Code process exited${r ? " \u2014 either way their transcripts are saved, so their progress is not lost" : ""}. ${r ? (f ? `Resume any of them by sending a message to its id with ${vn} to get its report.` : m ? `Resume any of them by sending a message to its id with ${vn} and ask for a status report before assuming the task landed.` : `Resume any of them by sending a message to its id with ${vn}, or check its worktree/output for partial work before assuming the task landed.`) : S}`
        : `They were running when the previous Claude Code process exited and did not complete. Their in-process state was lost. ${S}`,
    A = pe()
      ? import.meta.require("/$bunfs/root/chunk-tfb8z6c9.js").codeModeSendMessageNote(h, !0)
      : "";
  sc({
    value: `<${Lf}>
${l}
<${lR}>${e}</${lR}>
<${T_}>${j(`${o.length} background agents`)}: ${u}.${y}</${T_}>
${Tu(
  ol(
    o
      .map((b) => b.description)
      .join(`
`),
  ),
  "",
)}<${tA}>${h}${A}</${tA}>
</${Lf}>`,
    agentId: at(),
    mode: "task-notification",
    rowSource: "harness",
    skipAttachments: !0,
    priority: "next",
    shouldQuery: !1,
  });
}
function Je({ bgShells: e, notifiedTaskIds: o, stoppedTaskIds: l }, u) {
  let p = [],
    f = [];
  for (let m of e.values()) {
    if (o.has(m.taskId) || l.has(m.taskId)) continue;
    if (u.get(m.taskId)) {
      f.push(m.taskId);
      continue;
    }
    p.push(m);
  }
  if (p.length === 0) return;
  if (
    (a("task_local_shell", "orphaned_on_resume"),
    t(`resume: ${p.length} background shell command(s) orphaned by previous process exit`),
    p.length > 1)
  ) {
    for (let m of p)
      hE(m.taskId, "stopped", { toolUseId: m.toolUseId, summary: j("Background shell command") });
    ke("stopped", "shell", "shell command", p, (m) => pn(m.taskId), f);
    return;
  }
  for (let m of p) {
    let r = j("Background shell command"),
      y = `No completion record was found for it in the previous session. It may have been stopped (via the UI, Monitor timeout, or agent teardown \u2014 these leave no transcript marker), or it may have been running when the previous Claude Code process exited.${K() ? "" : " Check the output file for partial results before assuming it completed."}`;
    sc({
      value: ca({
        taskId: pn(m.taskId),
        toolUseId: pn(m.toolUseId),
        status: "stopped",
        summary: r,
        body: `
<${tA}>${y}</${tA}>`,
      }),
      agentId: at(),
      mode: "task-notification",
      rowSource: "harness",
      skipAttachments: !0,
      priority: "next",
      shouldQuery: !1,
    }),
      hE(m.taskId, "stopped", { toolUseId: m.toolUseId, summary: r });
  }
}
function Ve({ workflows: e, notifiedTaskIds: o, stoppedTaskIds: l }, u, p) {
  let f = [],
    m = [];
  for (let r of e.values()) {
    if (o.has(r.taskId) || l.has(r.taskId) || p?.has(r.taskId)) continue;
    if (u.get(r.taskId)) {
      m.push(r.taskId);
      continue;
    }
    f.push(r);
  }
  if (f.length === 0) return;
  if (
    (a("task_local_workflow", "orphaned_on_resume"),
    Ct().markIncomplete(void 0, LCt),
    t(`resume: ${f.length} background workflow(s) orphaned by previous process exit`),
    f.length > Y)
  ) {
    for (let r of f)
      hE(r.taskId, "stopped", { toolUseId: r.toolUseId, summary: j("Background workflow") });
    ke("stopped", "workflow", "workflow", f, (r) => pn(r.taskId), m);
    return;
  }
  for (let r of f) {
    let y = r.workflowName ? ` "${fun(r.workflowName)}"` : "",
      S = r.runId !== void 0 && zJt.test(r.runId) ? bxt(r.runId, Wlr) : void 0,
      h = S ? ` (run ${S})` : "",
      A = !S
        ? ""
        : " To pick up where it left off, relaunch with Workflow({scriptPath, resumeFromRunId}) using the run id from the summary and the same args, if it had any \u2014 agent() calls return cached results up to the first one that failed, no longer matches or never started.",
      b = j(`Background workflow${y}${h}`),
      _ = `No completion record was found for it in the previous session. It may have been ${Me}, or it may have been running when the previous Claude Code process exited.${A}`;
    sc({
      value: ca({
        taskId: pn(r.taskId),
        toolUseId: pn(r.toolUseId),
        status: "stopped",
        summary: b,
        body: `
<${tA}>${pn(_)}</${tA}>`,
      }),
      agentId: at(),
      mode: "task-notification",
      rowSource: "harness",
      skipAttachments: !0,
      priority: "next",
      shouldQuery: !1,
    }),
      hE(r.taskId, "stopped", { toolUseId: r.toolUseId, summary: uw(b) });
  }
}
function ke(e, o, l, u, p, f) {
  let m = u.slice(0, Y).map(p),
    r = [...m, `${fe}${o}`, ...f.map((h) => `${me}${pn(h)}`)]
      .map((h) => `<${Xx}>${h}</${Xx}>`)
      .join(`
`),
    y =
      e === "failed"
        ? `They were running when the previous Claude Code process exited and did not complete; their in-process state was lost.${K() ? "" : " Check each worktree/output for partial work before assuming a task landed."} They have been marked failed.`
        : `They may have been ${o === "workflow" ? Me : "stopped (via the UI, Monitor timeout, or agent teardown \u2014 these leave no transcript marker)"}, or they may have been running when the previous Claude Code process exited. They have been marked stopped.`,
    S =
      m.length === u.length
        ? `Task ids: ${m.join(", ")}.`
        : `First ${Y} task ids: ${m.join(", ")}.`;
  sc({
    value: `<${Lf}>
${r}
<${lR}>${e}</${lR}>
<${T_}>${j(`${u.length} background ${l} tasks`)}. ${S}</${T_}>
<${tA}>No completion record was found for them in the previous session. ${y} Task ids in this notification beginning with "${ie}" are internal scan markers, not tasks.</${tA}>
</${Lf}>`,
    agentId: at(),
    mode: "task-notification",
    rowSource: "harness",
    skipAttachments: !0,
    priority: "next",
    shouldQuery: !1,
  });
}
function Ze(e) {
  if (!SN()) return;
  let o = new Set(Su().map((u) => u.id)),
    l = 0;
  for (let u of et(e, Date.now())) {
    if (o.has(u.id)) continue;
    o.add(u.id), But(u), l++;
  }
  if (l > 0) NUe(!0), t(`resume: resurrected ${l} session cron task(s)`);
}
function et({ calls: e, results: o, deletedCronIds: l }, u) {
  let p = w2(),
    f = [];
  for (let m of e) {
    let r = o.get(m.toolUseId);
    if (!r || typeof r.id !== "string") continue;
    if (r.durable === !0) continue;
    if (l.has(r.id)) continue;
    if (r.plugin !== void 0 && !DRe(r.plugin)) {
      t("resume: a session cron is left out: its plugin name fails the rule for a stored name");
      continue;
    }
    let y = m.input.cron,
      S = m.input.prompt;
    if (typeof y !== "string" || typeof S !== "string") continue;
    let h = r.recurring !== !1,
      A = typeof r.maxAgeMs === "number" ? r.maxAgeMs : void 0;
    if (h) {
      if (!(u - m.createdAt < PEn({ maxAgeMs: A }, p))) continue;
    } else {
      let b = Soa(y, m.createdAt, r.id, p);
      if (b === null || b < u) continue;
    }
    f.push({
      id: r.id,
      cron: y,
      prompt: S,
      createdAt: m.createdAt,
      recurring: h,
      ...(h && { lastFiredAt: u }),
      ...(typeof r.plugin === "string" && { plugin: r.plugin }),
      ...(A !== void 0 && { maxAgeMs: A }),
    });
  }
  return f;
}
async function tt({
  wakeupCalls: e,
  wakeupCallsAtLastLoopFire: o,
  results: l,
  notifiedTaskIds: u,
}) {
  if (!SN()) return;
  let p = QN();
  if (p === void 0) return;
  let f = await Nwi(p);
  if (f === null) return;
  let m = e.findLastIndex((_) => l.has(_.toolUseId)),
    r = e[m],
    y = r && l.get(r.toolUseId),
    S = r?.input.prompt,
    h = r?.input.reason,
    A = Date.now();
  if (
    !r ||
    !y ||
    r.toolUseId !== f.toolUseId ||
    y.stopped === !0 ||
    y.scheduledFor !== f.scheduledFor ||
    typeof S !== "string" ||
    !(f.scheduledFor - r.createdAt <= 2 * zSe * 1000)
  )
    return;
  if (f.scheduledFor <= A) {
    if (u.has(r.toolUseId) || o > m || O0() || FTe() !== null) return;
    let _ = A - f.scheduledFor;
    a("loop_schedule_wakeup", "past_due_on_resume"),
      sc({
        value: ca({
          taskId: pn(r.toolUseId),
          toolUseId: pn(r.toolUseId),
          status: "stopped",
          summary: `This session restarted ${_ < 60000 ? "less than a minute" : lw(_)} after its next /loop wakeup was due, so that wakeup will not fire. The loop stays stopped until Claude schedules it again: reply to continue it.`,
          body: `
<${tA}>The wakeup scheduled by the ${Qa} call this notification names was still pending when this session's process ended, and its fire time passed before a new process took the session over. It will not fire. A ${Qa} call made since the new process started is not affected. Otherwise nothing wakes this session for the loop: call ${Qa} again only if the loop is still wanted, and when the conversation does not make that clear, ask the user first.</${tA}>`,
        }),
        agentId: at(),
        mode: "task-notification",
        rowSource: "harness",
        skipAttachments: !0,
        priority: "next",
        shouldQuery: !1,
      });
    return;
  }
  if (y.plugin !== void 0 && !DRe(y.plugin)) {
    t(
      "resume: a pending wakeup is not armed again: its plugin name fails the rule for a stored name",
    );
    return;
  }
  let b = w2().recurringMaxAgeMs;
  Fwl({
    scheduledFor: f.scheduledFor,
    prompt: S,
    reason: typeof h === "string" ? h : void 0,
    chainStartedAt: b > 0 ? Math.max(f.chainStartedAt, r.createdAt - b) : f.chainStartedAt,
    plugin: typeof y.plugin === "string" ? y.plugin : void 0,
  });
}
function ge(e) {
  return typeof e === "object" && e !== null;
}
function he(e) {
  return e.isWebFetchLaunch ? void 0 : e.outputFile;
}
function $e(e) {
  return e.isWebFetchLaunch
    ? "Launch it again if its report is still needed."
    : e.canReadOutputFile
      ? "Check its worktree/output for partial work before assuming the task landed."
      : "Do not assume the task landed; launch it again if its result is still needed.";
}
var nt = "2.1.285",
  Oe = "2.1.300";
function ot(e, o) {
  if (!e.startsWith(P3e)) return [e];
  let l = e.slice(P3e.length);
  return st(l, o) ?? [l];
}
function st(e, o) {
  if (!Array.isArray(o) || !o.every((p) => Number.isInteger(p) && p >= 0)) return;
  let l = [],
    u = 0;
  for (let [p, f] of o.entries()) {
    let m = p === 0 ? "" : it;
    if (!e.startsWith(m, u)) return;
    (u += m.length), l.push(e.slice(u, u + f)), (u += f);
  }
  return u === e.length ? l : void 0;
}
var it = `

`;
function Re({ isOwn: e, isBare: o, isRewritten: l }) {
  if (l) return "none";
  if (e) return "own";
  return o ? "bare" : "none";
}
function le(e, o) {
  let l = "version" in e && typeof e.version === "string" ? Hz(e.version) : null;
  return l !== null && Ons(l, o);
}
import { open as rt } from "fs/promises";
var dt = 2000;
async function dcn(e, o) {
  let l = (await Fe(e, o)) ? await Bme(Sr(e), o, { trustLocal: !0 }) : null;
  return l ? l.messages.filter((u) => Ne(u, e)) : null;
}
async function TXa(e, o) {
  if (!(await Fe(e, o))) return null;
  let l = ly(e),
    u = pBs(l, o),
    p = u ? await ct(u) : await ut(l),
    { messages: f } = Cnt(
      p.filter((r) => k(r) && (r.type === "user" || r.type === "assistant")),
      { keepAllLeaves: !0 },
    ),
    m = [...f.values()].filter((r) => r.isSidechain && Ne(r, e));
  return m.length > 0 ? m : null;
}
async function ut(e) {
  await using o = await rt(e);
  return (Ce((await o.stat()).size), dTe(await o.readFile()));
}
async function ct({ backend: e, key: o }) {
  let l = await e.stat(o);
  if (!l.ok) throw Error("the agent transcript cannot be read");
  Ce(l.value.size);
  let u = await e.readText([o]),
    [p] = u.ok ? u.value.items : [];
  if (!p?.found) throw Error("the agent transcript cannot be read");
  return dTe(p.value);
}
function Ce(e) {
  if (e > lyt) throw Error("the agent transcript is too large to read");
}
async function Fe(e, o) {
  if (!RF(e)) return !1;
  return (
    await rn(vu(), dt, "saved agent transcript: flush wait").catch(() => {}),
    (await Qit(o)).includes(e)
  );
}
function Ne(e, o) {
  return "agentId" in e && e.agentId === o;
}
export { CBn, nSe, kXa, vXa, lyo, qir, Zzt, EXa, dcn, TXa };
