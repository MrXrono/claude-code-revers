// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nr, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { yn, zR, ZXr } from "/$bunfs/root/chunk-amve48s7.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { dMn, n9r, DRa, Js, Bpd, hE } from "/$bunfs/root/chunk-jcvt2azr.js";
import { zma } from "/$bunfs/root/chunk-xej8keg9.js";
import { z2 } from "/$bunfs/root/chunk-8t66h71h.js";
import { ns } from "/$bunfs/root/chunk-806ccjhe.js";
import { lHe, N7t, hf, PJn, OJn, s1o, hj, LSt } from "/$bunfs/root/chunk-px5mn7p7.js";
import { $Ne } from "/$bunfs/root/chunk-va8axssx.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
class R {
  liveProcessesByAgentId = new Map();
  leftoversByAgentId = new Map();
  stopPendingAgentIds = new Set();
  everRegisteredTaskIds = new Set();
  loopsByTaskId = new Map();
  pendingEscalationsByTaskId = new Map();
  inFlightProcessSweeps = new Set();
  dispose() {
    for (let e of this.pendingEscalationsByTaskId.values()) for (let n of e.timers) clearTimeout(n);
    this.pendingEscalationsByTaskId.clear(),
      this.inFlightProcessSweeps.clear(),
      this.loopsByTaskId.clear(),
      this.everRegisteredTaskIds.clear(),
      this.liveProcessesByAgentId.clear(),
      this.leftoversByAgentId.clear(),
      this.stopPendingAgentIds.clear();
  }
}
var M = new W(() => new R());
function Pq() {
  return nr(M);
}
function l0r(e) {
  return Pq().everRegisteredTaskIds.has(e);
}
function tkn(e, n, r = {}) {
  let { everRegisteredTaskIds: o, loopsByTaskId: u } = Pq();
  o.add(e);
  let a = u.get(e);
  if (a) u.delete(e), T(a);
  let c = {
    killController: n,
    agentControllersByAgentId: new Map(),
    settleCallbacks: [],
    settleRequiresEmptyAgentAssociations: r.settleRequiresEmptyAgentAssociations ?? !1,
    chainSettled: !1,
  };
  return (
    u.set(e, c),
    () => {
      if (u.get(e) !== c) return;
      if (
        ((c.chainSettled = !0),
        c.settleRequiresEmptyAgentAssociations && c.agentControllersByAgentId.size > 0)
      )
        return;
      u.delete(e), T(c);
    }
  );
}
function T(e) {
  for (let n of e.settleCallbacks)
    try {
      n();
    } catch (r) {
      i(r);
    }
}
function cN(e) {
  return !Pq().loopsByTaskId.has(e);
}
function NYt(e) {
  return Pq().loopsByTaskId.get(e);
}
function B8n(e, n) {
  let r = Pq().loopsByTaskId.get(e);
  if (!r) {
    try {
      n();
    } catch (o) {
      i(o);
    }
    return;
  }
  r.settleCallbacks.push(n);
}
function d0r(e) {
  return Pq().loopsByTaskId.get(e)?.killController;
}
function c0r(e, n, r) {
  Pq().loopsByTaskId.get(e)?.agentControllersByAgentId.set(n, r);
}
function rUl(e, n) {
  let { loopsByTaskId: r } = Pq(),
    o = r.get(e);
  if (!o) return;
  if (
    (o.agentControllersByAgentId.delete(n),
    o.chainSettled &&
      o.settleRequiresEmptyAgentAssociations &&
      o.agentControllersByAgentId.size === 0)
  )
    r.delete(e), T(o);
}
function gLt(e) {
  let n = Pq().loopsByTaskId.get(e);
  return n ? [...n.agentControllersByAgentId.keys()] : [];
}
function nkn(e) {
  let n = Pq().loopsByTaskId.get(e);
  if (!n) return [];
  let r = [];
  for (let o of n.agentControllersByAgentId.values()) if (o && !o.signal.aborted) r.push(o);
  return r;
}
var O = 200,
  k = 100,
  w = "tengu_memoized_turtle",
  E = 3600;
function XUs() {
  return s.CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION ?? O;
}
function C({ refillsByDefault: e }) {
  let n = s.CLAUDE_CODE_WEB_SEARCH_REFILLS_PER_HOUR;
  if (n !== void 0) return n;
  if (!e) return 0;
  let { getFeatureValue_CACHED_MAY_BE_STALE: r } = import.meta.require(
      "/$bunfs/root/chunk-3jsk2z4y.js",
    ),
    o = r(w, k),
    u = typeof o === "string" && /^\d+$/.test(o) ? Number(o) : o;
  if (typeof u === "number" && Number.isInteger(u) && u >= 0 && u <= E) return u;
  return (
    t(
      `WebSearch budget: ignoring the served ${w} value ${y(o)} (not an integer from 0 to ${E}); using ${k} refills per hour`,
      { level: "warn" },
    ),
    k
  );
}
var F = 4,
  S = 3600000;
function P({ refillsByDefault: e, now: n = () => Date.now() }) {
  let r = 0,
    o = 0,
    u = n(),
    a = C({ refillsByDefault: e });
  function c() {
    let f = n(),
      d = C({ refillsByDefault: e }),
      p = Math.min(d, a);
    a = d;
    let l = Math.max(0, f - u);
    if (((u = f), r === 0)) {
      o = 0;
      return;
    }
    o += l * p;
    let g = Math.floor(o / S);
    if (g >= r) {
      (r = 0), (o = 0);
      return;
    }
    (r -= g), (o -= g * S);
  }
  return {
    tryConsume() {
      if ((c(), r >= XUs())) return !1;
      return (r++, !0);
    },
    msUntilNextCall() {
      c();
      let f = r - XUs();
      if (f < 0) return 0;
      if (a === 0) return 1 / 0;
      let d = (f + 1) * S - o;
      return Math.max(1, Math.ceil(d / a));
    },
    refillsPerHour() {
      return a;
    },
    acquireDirectSearchSlot: $Ne(F).acquire,
  };
}
var FYt = [],
  L = new Set(),
  yLt = { messages: FYt, inProgressToolUseIDs: L };
function j8n(e, n) {
  return e.size === 0 && n.size > 0
    ? { inProgressToolUseIDs: n, toolWindowStartTime: Date.now() }
    : { inProgressToolUseIDs: n };
}
function JUs(e, n, r) {
  let o = e[n] ?? yLt,
    u = o.inProgressToolUseIDs,
    a;
  switch (r.action) {
    case "add": {
      a = new Set(u);
      for (let c of r.ids) a.add(c);
      break;
    }
    case "remove": {
      a = new Set(u);
      for (let c of r.ids) a.delete(c);
      if (a.size === u.size) return e;
      break;
    }
    case "clear":
      if (u.size === 0) return e;
      a = new Set();
      break;
    default:
      return e;
  }
  return { ...e, [n]: { ...o, ...j8n(u, a) } };
}
function W8n(e) {
  return s1o(e) && !We();
}
var b = 16,
  G8n = 5000,
  v = 300;
function I(e, n) {
  let r = yn().tokenReadings.get(e.id) ?? { readings: [], dueAt: e.startTime + v },
    o = Math.floor((n - r.dueAt) / G8n) + 1;
  if (!(o > 0)) return r;
  return {
    readings: [...r.readings, ...Array(Math.min(o, b)).fill(e.progress?.tokenCount ?? 0)].slice(-b),
    dueAt: r.dueAt + o * G8n,
  };
}
function A(e, n, r) {
  if (e.evictAfter === 0 || n.evictAfter === 0 || z2(e)) h(n.id, r);
  else if (e.progress?.tokenCount !== n.progress?.tokenCount) yn().tokenReadings.set(n.id, I(e, r));
}
function h(e, n) {
  yn().tokenReadings.set(e, { readings: [], dueAt: n + v });
}
function u0r(e, n) {
  let { readings: r, dueAt: o } = I(e, n);
  return [...(n - (o - G8n) < G8n / 2 ? r.slice(0, -1) : r), e.progress?.tokenCount ?? 0].slice(-b);
}
var z8n = 3000,
  _G = 30000,
  okn = 30000;
function ZHo(e, n) {
  for (let r of Object.values(e))
    if (
      r.id !== n &&
      (r.type === "in_process_teammate" ||
        (r.type === "local_agent" && r.agentType !== "main-session")) &&
      !ns(r.status) &&
      !r.isIdle
    )
      return !0;
  return !1;
}
function QS(e, n, { refillWebSearchBudgetByDefault: r = !1 } = {}) {
  let o;
  return {
    register(u) {
      z(u, n);
    },
    update(u, a, c) {
      U(u, n, a, c);
    },
    updateTranscript(u, a) {
      n((c) => {
        let f = B(c.transcripts, u, a);
        return f === c.transcripts ? c : { ...c, transcripts: f };
      });
    },
    getTranscript(u) {
      return lHe(e().transcripts, u);
    },
    remove(u) {
      yn().taskEvicted.emit(u),
        n((a) => {
          if (!Object.hasOwn(a.tasks, u)) return a;
          let { [u]: c, ...f } = a.tasks,
            d = a.transcripts ?? {},
            { [u]: p, ...l } = d;
          return { ...a, tasks: f, transcripts: u in d ? l : d };
        });
    },
    evictTerminal(u) {
      K(u, n);
    },
    applyOffsetsAndEvict(u, a) {
      q(n, u, a);
    },
    get(u) {
      return lHe(e().tasks, u);
    },
    all() {
      return e().tasks;
    },
    getWebSearchBudget() {
      return (o ??= P({ refillsByDefault: r }));
    },
    resetWebSearchBudget() {
      o = void 0;
    },
    takeConcurrencySlot() {
      n((a) => ({ ...a, runningSubagents: a.runningSubagents + 1 }));
      let u = !1;
      return () => {
        if (u) return;
        (u = !0),
          n((a) => {
            let c = Math.max(0, a.runningSubagents - 1);
            if (c === a.runningSubagents) return a;
            return { ...a, runningSubagents: c };
          });
      };
    },
    getConcurrentSubagents() {
      return e().runningSubagents;
    },
  };
}
function m(e) {
  return e.type === "local_agent" || e.type === "in_process_teammate";
}
function yXi(e) {
  return "webFetchSavedFiles" in e && e.webFetchSavedFiles !== void 0
    ? void 0
    : (e.terminal?.output_file ?? e.outputFile);
}
function U(e, n, r, o) {
  let u = null,
    a = null,
    c = !1;
  using f = Bpd();
  if (
    (n((d) => {
      let p = lHe(d.tasks, e);
      if (!p) return d;
      let l = r(p);
      if (l === p) return d;
      let g = o ? B(d.transcripts, e, o) : d.transcripts;
      if (((u = N(p, l)), m(p) && m(l))) A(p, l, Date.now());
      if (((c = (pe() && N7t(l)) || hf(l)), !ns(p.status) && ns(l.status)))
        a = {
          status:
            l.status === "completed"
              ? "completed"
              : l.status === "failed" && !l.terminal?.hosts_read_stopped
                ? "failed"
                : "stopped",
          opts: {
            ownedBySubagent: K8n(l),
            description: l.terminal?.handback && l.description,
            toolUseId: l.toolUseId,
            summary: l.terminal?.summary ?? l.description,
            summaryIsReport: l.terminal?.summary_is_report,
            failureKind: n9r(l.terminal) ?? (l.terminal?.hosts_read_stopped ? "stopped" : void 0),
            outputFile: yXi(l),
            usage: l.terminal?.usage,
            resourceLinks: l.terminal?.resource_links,
            result: l.terminal?.result,
            handback: l.terminal?.handback,
            handbackReport: l.terminal?.handback_report,
            waitingOnAgents: l.terminal?.waiting_on_agents,
            workflowProgress: l.terminal?.workflow_progress,
            workflowProgressOmitted: l.terminal?.workflow_progress_omitted,
            mcpTaskTimes:
              l.type === "mcp_task" &&
              l.endTime !== void 0 &&
              l.workMayStillRun !== !0 &&
              !(p.type === "mcp_task" && p.endingGoesTo !== void 0)
                ? { startTime: l.startTime, endTime: l.endTime, serverElapsedMs: l.serverElapsedMs }
                : void 0,
            skipTranscript: l.skipTranscript,
            ambient: hj(l),
          },
        };
      return { ...d, tasks: { ...d.tasks, [e]: l }, transcripts: g };
    }),
    a === null)
  )
    f.release();
  if (u !== null && !c) {
    let d = { type: "system", subtype: "task_updated", task_id: e, run_id: zR(e), patch: u };
    Js(dMn(d, a?.opts?.failureKind));
  }
  if (a !== null && !c) hE(e, a.status, a.opts);
}
function N(e, n) {
  let r = {};
  if (n.status !== e.status) r.status = n.terminal?.hosts_read_stopped ? "killed" : n.status;
  if (n.description !== e.description) r.description = n.description;
  if (n.endTime !== e.endTime) r.end_time = n.endTime;
  if (n.totalPausedMs !== e.totalPausedMs) r.total_paused_ms = n.totalPausedMs;
  let o = "error" in e ? e.error : void 0,
    u = "error" in n ? n.error : void 0;
  if (u !== o && u !== void 0) r.error = u;
  let a = "isBackgrounded" in e ? e.isBackgrounded : void 0,
    c = "isBackgrounded" in n ? n.isBackgrounded : void 0;
  if (c !== a && c !== void 0) r.is_backgrounded = c;
  return Object.keys(r).length > 0 ? r : null;
}
function K8n(e) {
  if (e.type === "local_bash") return "agentId" in e && e.agentId !== void 0 ? !0 : void 0;
  return;
}
function H(e, n) {
  if (e.type !== "local_agent") return !1;
  for (let r of ["parentAgentId", "ownerAgentId"]) {
    let o = r in e ? it(e, r) : void 0;
    if (typeof o !== "string" || !Object.hasOwn(n, o)) continue;
    if (n[o].chatPinForfeited === !0) return !0;
  }
  return !1;
}
function j(e) {
  let n = e.type === "local_agent" && "agentId" in e ? e.agentId : void 0;
  return typeof n === "string" && yn().chatPinForfeitedAgentIds.has(n);
}
function _Xi(e, n) {
  return H(e, n) || j(e);
}
function z(e, n) {
  let o = DRa(e.id) && !ns(e.status);
  if (o || !yn().runIds.has(e.id)) ZXr(e.id);
  let u = !1,
    a = e,
    c;
  if (
    (n((f) => {
      let d = f.tasks[e.id];
      if (((u = d !== void 0), m(e)))
        if (d !== void 0 && m(d)) A(d, e, Date.now());
        else h(e.id, Date.now());
      let p =
        d && "retain" in d
          ? {
              ...e,
              retain: d.retain,
              startTime: d.startTime,
              diskLoaded: d.diskLoaded,
              pendingMessages: d.pendingMessages,
              keepaliveReasons: d.keepaliveReasons,
              ownerAgentId: d.ownerAgentId,
              parentAgentId: d.parentAgentId,
              ...(d.startedUnderUseCase !== e.startedUnderUseCase && {
                startedUnderUseCase: void 0,
              }),
              ...(d.spawnDepth !== void 0 && { spawnDepth: d.spawnDepth }),
              ...(d.isObserver !== void 0 && { isObserver: d.isObserver }),
              ...(d.forkedSkillName !== void 0 && { forkedSkillName: d.forkedSkillName }),
              ...(d.chatEngaged !== void 0 && { chatEngaged: d.chatEngaged }),
              ...(d.chatPinForfeited !== void 0 && { chatPinForfeited: d.chatPinForfeited }),
              ...(d.userStopCount !== void 0 && { userStopCount: d.userStopCount }),
              ...(d.handbackRecipient !== void 0 && { handbackRecipient: d.handbackRecipient }),
              ...(d.status === "completed" &&
                d.waitingNoticeRecipient !== void 0 && {
                  waitingNoticeRecipient: d.waitingNoticeRecipient,
                  waitingNoticeText: d.waitingNoticeText,
                }),
              ...(d.status === "completed" && d.askers !== void 0 && { askers: d.askers }),
              ...(d.ownerCanContinueAgents !== void 0 && {
                ownerCanContinueAgents: d.ownerCanContinueAgents,
              }),
              ...(d.handbackReport !== void 0 && { handbackReport: d.handbackReport }),
              ...(d.webFetchSavedFiles !== void 0 && { webFetchSavedFiles: d.webFetchSavedFiles }),
              ...(d.spawnedSubagent !== void 0 && { spawnedSubagent: d.spawnedSubagent }),
              ...("progress" in d && d.progress !== void 0 && { progress: d.progress }),
            }
          : _Xi(e, f.tasks)
            ? { ...e, chatPinForfeited: !0 }
            : e;
      return ((a = p), (c = PJn(p, f.tasks)), { ...f, tasks: { ...f.tasks, [e.id]: p } });
    }),
    u && !o)
  )
    return;
  if ((pe() && N7t(e)) || hf(e)) return;
  if (W8n(e)) return;
  Js({
    type: "system",
    subtype: "task_started",
    task_id: e.id,
    run_id: zR(e.id),
    owned_by_subagent: K8n(e),
    tool_use_id: e.toolUseId,
    description: e.description,
    subagent_type: LSt(e),
    is_backgrounded: "isBackgrounded" in a ? a.isBackgrounded : void 0,
    ...(OJn(a) && { awaited: !0 }),
    spawn_depth: "spawnDepth" in a ? a.spawnDepth : void 0,
    parent_task_id: c,
    task_type: e.type,
    workflow_name: "workflowName" in e ? e.workflowName : void 0,
    prompt: "prompt" in e && !(e.type === "local_agent" && e.promptIsNotice) ? e.prompt : void 0,
    skip_transcript: e.skipTranscript,
    ...(hj(e) && { ambient: !0 }),
  });
}
function x(e) {
  if (!ns(e.status) || !e.notified) return !1;
  let n = Date.now();
  if ("retain" in e) return (e.evictAfter ?? 1 / 0) <= n && !e.keepaliveReasons?.size;
  if (e.type === "local_workflow") return (e.evictAfter ?? 0) <= n && cN(e.id);
  if (e.type === "mcp_task") return (e.endTime ?? 0) + _G <= n;
  return !0;
}
function K(e, n) {
  let r = !1;
  if (
    (n((o) => {
      let u = lHe(o.tasks, e);
      if (!u || !x(u)) return o;
      r = !0;
      let { [e]: a, ...c } = o.tasks,
        f = o.transcripts ?? {},
        { [e]: d, ...p } = f;
      return { ...o, tasks: c, transcripts: e in f ? p : f };
    }),
    r)
  )
    t(`evictTerminalTask: evicted task ${e}`), yn().taskEvicted.emit(e);
}
function the(e) {
  let n = e.tasks ?? {};
  return Object.values(n).filter((r) => r.status === "running");
}
async function SXi(e) {
  let n = {},
    r = [];
  for (let o of Object.values(e)) {
    if (o.notified)
      switch (o.status) {
        case "completed":
        case "failed":
        case "killed":
          if (z2(o)) continue;
          r.push(o.id);
          continue;
        case "pending":
          continue;
        case "running":
          break;
      }
    if (
      o.status === "running" &&
      o.outputFile !== void 0 &&
      !(o.type === "local_bash" && o.elsewhere)
    ) {
      let u = await zma(o.id, o.outputOffset);
      if (u > o.outputOffset) n[o.id] = u;
    }
  }
  return { updatedTaskOffsets: n, evictedTaskIds: r };
}
var _ = new WeakSet();
async function sUl(e) {
  if (_.has(e)) return;
  _.add(e);
  try {
    let { updatedTaskOffsets: n } = await SXi(e.all());
    e.applyOffsetsAndEvict(n, []);
  } catch (n) {
    i(n);
  } finally {
    _.delete(e);
  }
}
function q(e, n, r) {
  let o = Object.keys(n);
  if (o.length === 0 && r.length === 0) return;
  let u = [];
  e((a) => {
    let c = !1,
      f = { ...a.tasks };
    for (let p of o) {
      let l = f[p];
      if (l?.status === "running") (f[p] = { ...l, outputOffset: n[p] }), (c = !0);
    }
    for (let p of r) {
      let l = f[p];
      if (!l || !x(l)) continue;
      delete f[p], DRa(p), u.push(p), (c = !0);
    }
    if (!c) return a;
    let d;
    for (let p of u)
      if (a.transcripts && p in a.transcripts) (d ??= { ...a.transcripts }), delete d[p];
    return { ...a, tasks: f, ...(d && { transcripts: d }) };
  });
  for (let a of u) t(`applyTaskOffsetsAndEvictions: evicted task ${a}`), yn().taskEvicted.emit(a);
}
function B(e, n, r) {
  let o = lHe(e, n) ?? yLt,
    u = r(o);
  return u === o ? e : { ...e, [n]: u };
}
function Dn(e) {
  return typeof e === "object" && e !== null && "type" in e && e.type === "local_agent";
}
function Bk(e) {
  return Dn(e) && e.agentType !== "main-session" && !e.forkWorker;
}
function V8n(e) {
  return Bk(e) && e.evictAfter !== 0;
}
function QUs(e, n) {
  return Dn(e) && e.status === "running" && !e.isBackgrounded && e.parentAgentId === n;
}
function _Lt(e) {
  return QUs(e, void 0);
}
function rkn(e) {
  return (
    Dn(e) &&
    e.status === "running" &&
    e.isBackgrounded &&
    e.awaitedByMainTurn === !0 &&
    e.autoBackgroundArmed === !0
  );
}
function wXi(e) {
  return (_Lt(e) || rkn(e)) && e.autoBackgroundArmed === !0 && e.directCall === !0;
}
function Xnt(e, { userInitiated: n = !1 } = {}) {
  if (!Dn(e)) return !1;
  if (n) return !0;
  return e.stoppedByUser !== !0 && (e.status === "running" || e.status === "completed");
}
function eNo(e) {
  return Dn(e) ? (e.userStopCount ?? 0) : 0;
}
function Nyt(e, n) {
  if (!Dn(e)) return !1;
  let r = eNo(e);
  return (n ?? e.pendingMessages).some((o) => o.userInitiatedAt === r);
}
var ZUs = "kill-unsettled";
function bXi(e) {
  return pe() ? `repl:${e}` : "";
}
function SLt(e) {
  return pe() && e.startsWith("repl:");
}
function Jnt(e) {
  let { parkedTeardowns: n, mainThreadContexts: r } = yn();
  r.delete(e);
  let o = n.get(e);
  if (o !== void 0) n.delete(e), o();
}
function skn(e, n) {
  let r = n.get(e);
  if (Dn(r) && mL(r).size === 0 && ns(r.status) && r.resuming !== !0 && r.finalizing !== !0) Jnt(e);
}
function mL(e) {
  return e.keepaliveReasons ?? new Set();
}
function uN(e, n, r) {
  if (!e) return;
  r.update(e, (o) => {
    if (!Dn(o) || mL(o).has(n)) return o;
    return { ...o, keepaliveReasons: new Set(mL(o)).add(n) };
  });
}
function F0(e, n, r) {
  if (e) eBs(e, [n], r);
}
function eBs(e, n, r) {
  let o = r.get(e),
    u = Dn(o) && n.some((a) => mL(o).has(a));
  if (
    (r.update(e, (a) => {
      if (!Dn(a) || !n.some((p) => mL(a).has(p))) return a;
      let c = new Set(mL(a));
      for (let p of n) c.delete(p);
      let f = z2(a),
        d = c.size === 0 && ns(a.status) && !a.retain && !f;
      return {
        ...a,
        keepaliveReasons: c,
        ...(c.size === 0 && f && a.quietlyParked === !0 && { quietlyParked: !1 }),
        ...(d && a.evictAfter === void 0 && { evictAfter: Date.now() + _G }),
      };
    }),
    u)
  )
    skn(e, r);
}
function tBs(e) {
  return z2(e) ? void 0 : Date.now() + _G;
}
export {
  Pq,
  l0r,
  tkn,
  cN,
  NYt,
  B8n,
  d0r,
  c0r,
  rUl,
  gLt,
  nkn,
  XUs,
  FYt,
  yLt,
  j8n,
  JUs,
  W8n,
  G8n,
  u0r,
  z8n,
  _G,
  okn,
  ZHo,
  QS,
  yXi,
  K8n,
  _Xi,
  the,
  SXi,
  sUl,
  Dn,
  Bk,
  V8n,
  QUs,
  _Lt,
  rkn,
  wXi,
  Xnt,
  eNo,
  Nyt,
  ZUs,
  bXi,
  SLt,
  Jnt,
  skn,
  mL,
  uN,
  F0,
  eBs,
  tBs,
};
