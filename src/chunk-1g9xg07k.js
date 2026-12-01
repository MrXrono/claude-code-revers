// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import {
  pCe,
  r_n,
  Wht,
  Ght,
  QCl,
  iL,
  Sme,
  t3t,
  RMo,
  N8,
  $Mt,
  aL,
  VF,
  YPr,
  F5n,
  oWe,
  V1,
  nbn,
  mv,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Sr, Em } from "/$bunfs/root/chunk-cvwep0y9.js";
import { at } from "/$bunfs/root/chunk-j1694q4f.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Go, H, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { hE, Us } from "/$bunfs/root/chunk-jcvt2azr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { yn, zR } from "/$bunfs/root/chunk-amve48s7.js";
import { GEe } from "/$bunfs/root/chunk-km97xqf9.js";
import { Xt, Roe, zh } from "/$bunfs/root/chunk-2f28sjd2.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { ji } from "/$bunfs/root/chunk-02075ryk.js";
import { pn } from "/$bunfs/root/chunk-bsm28qf6.js";
import { PC, CR } from "/$bunfs/root/chunk-nabj303b.js";
import { _se } from "/$bunfs/root/chunk-321vg657.js";
import { Yc, pf, p9t, v$o } from "/$bunfs/root/chunk-nmxv13n0.js";
import { cN, NYt, d0r, gLt, nkn, Dn, Bk } from "/$bunfs/root/chunk-vtkgx540.js";
import { OGo } from "/$bunfs/root/chunk-j4fjspf9.js";
import { xNi, K2n, wEs, Qyl } from "/$bunfs/root/chunk-wjwxgqt1.js";
import { uOt, $pe, Nqt } from "/$bunfs/root/chunk-7t6284rp.js";
import { Mvs, Fqt, Pmt } from "/$bunfs/root/chunk-rb8wg6cy.js";
import { cVn } from "/$bunfs/root/chunk-cz59b3vy.js";
import { jVt } from "/$bunfs/root/chunk-s3ktjatn.js";
import { Lpn } from "/$bunfs/root/chunk-7ngh1f7x.js";
import { oul } from "/$bunfs/root/chunk-ejhvb9ky.js";
import { cgr, rul, Npn } from "/$bunfs/root/chunk-s8b9mk40.js";
import { A_r } from "/$bunfs/root/chunk-x1tzq644.js";
import { UKn } from "/$bunfs/root/chunk-dxf6c62z.js";
import { pTr } from "/$bunfs/root/chunk-z7hpgbv9.js";
import { ns, Z1 } from "/$bunfs/root/chunk-806ccjhe.js";
import { hf, F7t, S9, p_ } from "/$bunfs/root/chunk-px5mn7p7.js";
function B(e, s) {
  let o = Sme(s, e, "killed");
  return (o?.abortController?.abort(), o);
}
async function L(e, s) {
  B(e, s);
}
var O = { kill: L },
  j = { kill: L };
var E = {
  async kill(e, s) {
    let o = B(e, s);
    if (o !== void 0) await Lpn(o.priorMtime, o.storageV5);
  },
};
var D = {
  async kill(e, s, o, d) {
    aL(e, s, d);
  },
};
var F = {
  async kill(e, s, o, d, p, n) {
    N8(e, s, { by: n === "client" ? "client" : d });
  },
};
var x = {
  async kill(e, s) {
    Y(e, s);
  },
};
function Y(e, s, o) {
  wEs(e, s, {
    ...o,
    onKilled: () => {
      o?.onKilled?.();
      let { streamedMonitorStops: d } = yn(),
        p = d.get(e);
      d.delete(e);
      try {
        p?.();
      } catch (n) {
        i(H(n));
      }
    },
  });
}
function FZe(e) {
  switch (e) {
    case "local_bash":
      return F;
    case "local_agent":
      return D;
    case "remote_agent":
      return F5n;
    case "in_process_teammate":
      return oul;
    case "local_workflow":
      return import.meta.require("/$bunfs/root/chunk-mjcrw8t9.js").LocalWorkflowTask;
    case "monitor_mcp":
      return x;
    case "monitor_ws":
      return Qyl;
    case "mcp_task":
      return import.meta.require("/$bunfs/root/chunk-15y0avsc.js").MCP_TASK;
    case "dream":
      return E;
    case "auto_mode_scan":
      return O;
    case "post_turn_memory":
      return j;
    default:
      return pe() && e === "local_script"
        ? import.meta.require("/$bunfs/root/chunk-a1bf1a8c.js").ScriptTask
        : void 0;
  }
}
function A(e) {
  return !ns(e.status) || PC(e);
}
function PSs(e, s, o) {
  let d = s.all(),
    p = cgr(e, d),
    n = V((r) => r === e, s, o);
  if (p.status !== "not_found" && n) {
    let r = p.status === "found" ? [p.task.identity.agentId] : p.candidates,
      y = p.status === "found" ? A(p.task) : p.anyLive;
    return { status: "ambiguous", message: K(e, r, n.id), anyLiveCandidate: y || A(n) };
  }
  if (p.status === "ambiguous")
    return { status: "ambiguous", message: W(e, p.candidates), anyLiveCandidate: p.anyLive };
  if (p.status === "found") return { status: "found", task: p.task };
  if (n) return { status: "found", task: n };
  let l = Us(e),
    u = te(l, d),
    a = V((r) => Us(r) === l, s, o);
  if (u.length > 0 && a)
    return {
      status: "ambiguous",
      message: K(
        e,
        u.map((r) => r.identity.agentId),
        a.id,
      ),
      anyLiveCandidate: u.some(A) || A(a),
    };
  if (u.length > 1)
    return {
      status: "ambiguous",
      message: W(
        e,
        u.map((r) => r.identity.agentId),
      ),
      anyLiveCandidate: u.some(A),
    };
  if (u.length === 1 && u[0] !== void 0) return { status: "found", task: u[0] };
  if (a) return { status: "found", task: a };
  return { status: "not_found", suggestion: ee(l, s, o) };
}
function W(e, s) {
  return `Multiple teammates match "${Roe(e)}": ${s.map((o) => Roe(o)).join(", ")}. Use the full address (name@team).`;
}
function K(e, s, o) {
  return `"${Roe(e)}" matches both teammate ${s.map((d) => Roe(d)).join(", ")} and background agent ${Roe(o)}. Use the full address (name@team) for the teammate or the task ID for the background agent.`;
}
function ee(e, s, o) {
  let d = new Map();
  for (let l of Npn(s.all())) {
    if (l.status !== "running") continue;
    d.set(Us(l.identity.agentName), l.identity.agentId);
  }
  let p = o?.().agentNameRegistry;
  if (p)
    for (let [l, u] of p) {
      let a = s.get(u);
      if (a?.type === "local_agent" && CR(a)) d.set(Us(l), l);
    }
  let n = GEe(e, [...d.keys()], 1)[0];
  return n === void 0 ? void 0 : d.get(n);
}
function te(e, s) {
  let o = new Map();
  for (let n of Npn(s)) {
    if (Us(n.identity.agentName) !== e) continue;
    let l = o.get(n.identity.agentId);
    if (!l || (l.status !== "running" && n.status === "running")) o.set(n.identity.agentId, n);
  }
  let d = [...o.values()],
    p = d.filter((n) => n.status === "running");
  return p.length > 0 ? p : d;
}
function V(e, s, o) {
  let d = o?.().agentNameRegistry;
  if (!d) return;
  for (let [p, n] of d) {
    if (!e(p)) continue;
    let l = s.get(n);
    if (l?.type === "local_agent") return l;
  }
  return;
}
function z(e, s, o) {
  let d = new Set(s?.().agentNameRegistry?.values() ?? []),
    p = Object.values(e.all())
      .filter(
        (n) =>
          n.type === "local_agent" &&
          n.id !== o &&
          n.agentType !== "main-session" &&
          n.isBackgrounded &&
          n.isObserver !== !0 &&
          !d.has(n.id) &&
          CR(n),
      )
      .map((n) => (n.description ? `${n.id} (${Xt(n.description)})` : n.id));
  return p.length > 0 ? `. Background agents running or waiting: ${p.join(", ")}` : "";
}
function Mpn(e) {
  for (let s of yn().cascadeStopExemptions) if (s(e)) return !0;
  return !1;
}
function OSs(e, s, o) {
  let d = "agentId" in e && typeof e.agentId === "string" ? e.agentId : void 0;
  return d !== void 0 && Mpn(d) && F7t(e, s, o, (p) => p !== d && Mpn(p));
}
function ISs(e, s, o, d) {
  if (s.length === 0) return;
  yn().cascadeSpared.emit({ stoppedAgentId: e, sparedAgentIds: s, killedBy: o, taskRegistry: d });
}
function MSs(e, s) {
  let o = s.all(),
    d = o[e];
  if (!Bk(d) || hf(d) || d.status !== "killed") return Promise.resolve(0);
  let p = new Set(
    Object.values(o)
      .filter((n) => Dn(n) && n.isBackgrounded && (!ns(n.status) || PC(n)))
      .map((n) => n.id),
  );
  return QCl([
    e,
    ...Object.values(o)
      .filter((n) => Dn(n) && F7t(n, e, o, (l) => p.has(l) || Mpn(l)))
      .map((n) => n.id),
  ]);
}
class k extends Go {
  code;
  taskStatus;
  constructor(e, s, o) {
    super(e, `StopTask: ${s}`, "stop_task_refused");
    this.code = s;
    this.taskStatus = o;
    this.name = "StopTaskError";
  }
}
function se(e, s) {
  let o = s?.().agentNameRegistry?.entries();
  if (!o) return [];
  let d = [];
  for (let [p, n] of o) {
    let l = e.get(n);
    if (l?.type === "local_agent" && CR(l)) d.push(p);
  }
  return d;
}
var oe = 20;
function zPi(e, s, o, d, p) {
  let n = rul(s.all()),
    l = se(s, o),
    u = `No task found with ID: ${Roe(e)}`;
  if (d !== void 0) u += `. Did you mean: ${Roe(d)}?`;
  if (n.length > 0) u += `. Running teammates: ${n.map((r) => Roe(r)).join(", ")}`;
  if (l.length > 0) u += `. Named agents running or waiting: ${l.map((r) => Roe(r)).join(", ")}`;
  u += z(s, o, p);
  let a =
    p === void 0
      ? Mvs(s)
          .filter(({ workflow: r }) => !r.withholdScriptFromSdkEvents)
          .slice(0, oe)
      : [];
  if (a.length > 0)
    u += `. Workflow agents running: ${a.map(({ agentId: r, label: y }) => (y ? `${r} (${Xt(y)})` : r)).join(", ")}`;
  return u;
}
var R = "It is no longer running and no result will follow.",
  G = `${R} Do not start it again unless the user asks.`,
  ne = `${R} The stop came before this turn began. Do not start it again unless the user asks. If the user asks, send it a message to resume it from its saved transcript.`,
  re = `${R} The stop came before this turn began. If its work is still needed, send it a message to resume it from its saved transcript.`,
  ae = "It had not read your latest messages. If you resume it, repeat what still applies.";
function KPi(e, s) {
  if (e.type !== "local_workflow" || e.toolUseId === void 0 || !pCe()) return;
  let o = e.ownerAgentId === void 0 ? void 0 : s.get(e.ownerAgentId);
  return Dn(o) && o.status === "running" ? Sr(o.id) : at();
}
function VPi(e, s, o) {
  if (pCe())
    K2n({
      taskId: e,
      toolUseId: s.toolUseId,
      description: s.description,
      source: o,
      outputFile: s.elsewhere ? pn(s.outputFile) : s.outputFile,
    });
}
function qPi(e, s, o) {
  let d = KPi(e, s);
  if (d === void 0 || e.type !== "local_workflow") return;
  q(e, o, d);
}
function q(e, s, o) {
  try {
    K2n({
      taskId: e.id,
      toolUseId: e.toolUseId,
      description: e.description,
      source: s,
      note: "No result will follow unless the user has it resumed.",
      body: A_r(e),
      to: o,
    }),
      c("task_local_workflow_notice", { reason: w("stop") });
  } catch (d) {
    i(d), m("task_local_workflow_notice", "enqueue_failed");
  }
}
function X(e, s) {
  if (s.source !== void 0 && Em(e) !== null) {
    $pe.of(s.session).closed.add(e);
    let { resumesInFlight: o, stoppedWithNoRecord: d } = yn();
    d.set(e, "writing"),
      nbn(
        Sr(e),
        "stoppedByUser",
        () => V1(Sr(e), { stoppedByUser: !0 }, s.storageV5, dn),
        s.storageV5,
      ).then(() => {
        if (!o.has(e)) d.delete(e);
        else if (d.has(e)) d.set(e, "written");
      });
  }
}
async function vvo(e, s) {
  let {
      taskRegistry: o,
      setAppState: d,
      getAppState: p,
      callerAgentId: n,
      killedBy: l = "user",
      storageV5: u,
    } = s,
    a = e,
    r = o.get(a);
  if (!r && s.source === "client" && Z1("local_bash", e))
    throw new k(
      `No task found with ID: ${e}. An ID of this shape is not looked up as an agent's name: send the agent's task ID.`,
      "not_found",
    );
  let y = r ? void 0 : Fqt(e, o);
  if (y) {
    let { agentId: f, controller: S, label: h, workflow: g } = y;
    if (n !== void 0)
      throw new k(
        `The main session or the user can stop workflow agent ${f}; agent ${Roe(n)} cannot stop it.`,
        "not_owner",
      );
    if (g.withholdScriptFromSdkEvents)
      throw new k(
        `Workflow agent ${f} cannot be stopped alone. Stop the whole run with task ID ${g.id}.`,
        "unsupported_type",
      );
    if ((X(f, s), Pmt(g.id, f, o, s.source ?? "model"), ji(S.signal.reason) !== "user-skip"))
      throw new k(
        `Workflow agent ${f} is already ending. If the workflow retries it, the retry has a new ID.`,
        "not_running",
      );
    return {
      taskId: f,
      taskType: "workflow_agent",
      command: h ?? f,
      note: `is being stopped. Workflow ${g.id} keeps running, and its script gets null for this agent.`,
    };
  }
  let M;
  if (!r) {
    let f = PSs(e, o, p);
    if (f.status === "ambiguous") {
      if (!f.anyLiveCandidate) throw new k(f.message, "not_running", "completed");
      throw new k(f.message, "ambiguous");
    }
    if (f.status === "found") (r = f.task), (a = f.task.id);
    else M = f.suggestion;
  }
  if (!r) throw new k(zPi(e, o, p, M, n), "not_found");
  let _ = a === e ? a : `${Roe(e)} (${a})`;
  if (hf(r)) {
    if (n !== void 0 && n === r.agentId)
      throw new k(
        `Observer ${_} cannot stop itself; use the task UI or a main-session TaskStop.`,
        "not_owner",
      );
    if (!p9t(n, r.agentId))
      throw new k(
        `Task ${_} is owned by ${Roe(v$o(r.agentId))}; agent ${Roe(String(n))} cannot stop it.`,
        "not_owner",
      );
    if (s.source !== void 0) UKn(s.session, a, { agentType: r.agentType }, u);
    if (r.status !== "running" && !(ns(r.status) && !cN(a)))
      return (aL(a, o), { taskId: a, taskType: r.type, command: r.description });
  }
  let Q = r.status !== "running" && r.type === "monitor_ws" && s.source !== void 0,
    v = XPi(r, a),
    N = v ? NYt(a) : void 0;
  if (s.source !== void 0 && r.sweptByStop) $pe.of(s.session).closed.add(a);
  if (!CR(r) && !Q && !v) {
    if (
      s.source !== void 0 &&
      Dn(r) &&
      ((r.status === "killed" && (!r.stoppedByUser || r.sweptByStop)) ||
        yn().resumesInFlight.has(a))
    )
      tmt(a, o, u);
    throw new k(`Task ${_} is not running (status: ${r.status})`, "not_running", r.status);
  }
  if (!hf(r) && !p9t(n, r.agentId)) {
    let f = Dn(r)
      ? `The main session, the user or the agent itself can stop task ${_}`
      : `Task ${_} is owned by ${Roe(v$o(r.agentId))}`;
    throw new k(`${f}; agent ${Roe(String(n))} cannot stop it.`, "not_owner");
  }
  let b = FZe(r.type);
  if (!b) throw new k(`Unsupported task type: ${r.type}`, "unsupported_type");
  if (s.source !== void 0) tmt(a, o, u);
  if (v) {
    let f = d0r(a);
    if (f && !f.signal.aborted) f.abort();
    for (let g of nkn(a)) g.abort(new DOMException("workflow-abort", "AbortError"));
    let S = new Set(gLt(a));
    if (r.type === "local_agent") S.add(a);
    let h = 0;
    for (let g of S) {
      if (NYt(a) !== N) break;
      let P = r_n(g);
      Ght(P), (h += (await P).length);
    }
    return (
      Wht(a, r.type === "local_agent" ? [a] : [], { expectedLoopToken: N }),
      {
        taskId: a,
        taskType: r.type,
        command: pf(r) ? r.command : r.description,
        note: `had already ended (${r.status}) but its loop had not exited; re-signalled it and killed ${h} process group(s). The record remains listed while the loop is still live.`,
      }
    );
  }
  let I = s.mcpTaskStopIsAPress && r.type === "mcp_task" ? "user" : s.source,
    J = PC(r);
  if ((await b.kill(a, o, d, l, u, I), J)) {
    let f = r.agentId ?? a,
      S = o.all(),
      h = [];
    for (let g of Object.values(S)) {
      if (g.type !== "local_agent" || g.id === a || !CR(g)) continue;
      if (OSs(g, f, S)) {
        h.push(g.id);
        continue;
      }
      if (F7t(g, f, S, Mpn)) {
        if ((VF(g.id, o), !hf(g)))
          hE(g.id, "stopped", { toolUseId: g.toolUseId, summary: g.description });
        if (s.source !== void 0) tmt(g.id, o, u);
        await b.kill(g.id, o, d, l, u);
      }
    }
    ISs(f, h, l, o);
  }
  let C = await MSs(a, o);
  if (pf(r)) _se(a, o);
  if (pf(r) && r.agentId !== void 0 && n !== r.agentId)
    xNi({ taskId: a, toolUseId: r.toolUseId, description: r.description, ownerAgentId: r.agentId });
  if (pf(r) && r.agentId === void 0 && s.source !== void 0) VPi(a, r, s.source);
  let T = o.get(a);
  if (r.type === "mcp_task" && I !== void 0 && pCe() && T?.status === "killed")
    K2n({
      taskId: a,
      toolUseId: r.toolUseId,
      description: r.description,
      source: I,
      caveat: pTr(
        T.type === "mcp_task" && T.protocol === "sep2663" && !T.isStartUnknown
          ? (T.endTime ?? Date.now()) - T.startTime
          : void 0,
      ),
    });
  if (s.source !== void 0 && T?.status === "killed") qPi(T, o, s.source);
  let U = pf(r) ? r.command : r.description;
  if (r.type === "mcp_task" && pCe() && o.get(a)?.status === "killed")
    return {
      taskId: a,
      taskType: r.type,
      command: U,
      note: `(${zh(r.description)}) is stopped. Cancellations are fire and forget, so there is no confirmation from the MCP server, and it may already have done some of the work. Only check on it if the user asks${T?.type === "mcp_task" && T.protocol === "sep2663" && OGo() ? `; ${cVn} then tells what the server says` : ""}.`,
    };
  return { taskId: a, taskType: r.type, command: U, ...(C > 0 && { endedLeftovers: C }) };
}
async function emt(e, s) {
  try {
    await vvo(e, s), c("task_stop_user");
  } catch (o) {
    if (o instanceof k) {
      if (o.code === "not_found") {
        if (Z1("mcp_task", e)) {
          let n = jVt.peek(s.session)?.restore;
          if (n !== void 0) return (await n, emt(e, s));
        }
        let d = uOt.peek(s.session),
          p = d?.descriptions.get(e);
        if (
          s.source !== void 0 &&
          d !== void 0 &&
          p !== void 0 &&
          !d.stopped.has(e) &&
          zR(e) === void 0 &&
          pCe()
        )
          d.stopped.add(e), d.replanWake(), YPi(e, p, s.source);
        X(e, s), c("task_stop_user");
        return;
      }
      if (o.code === "not_running" && o.taskStatus !== void 0 && ns(o.taskStatus)) {
        c("task_stop_user");
        return;
      }
      throw (m("task_stop_user", o.code), o);
    }
    throw (m("task_stop_user", "unexpected"), o);
  }
}
function RSe(e) {
  let { taskRegistry: s, setAppState: o, shouldStop: d, leaveUnmarked: p, storageV5: n } = e,
    l = [];
  Evo(e);
  let u = s.all();
  for (let a of Object.values(u)) {
    let r = PC(a) && S9(a);
    if (hf(a) || (!r && (a.status !== "running" || !p_(a) || !S9(a))) || (d !== void 0 && !d(a)))
      continue;
    if (p !== !0) tmt(a.id, s, n, e.leaveResumable);
    else if (a.type === "local_agent")
      V1(Sr(a.id), { finished: !0 }, n, dn).catch((y) => {
        t(`failed to record the end of ${a.id}: ${iL(y)}`, { level: "warn" });
      });
    if (a.type === "local_agent") VF(a.id, s), YPr(a.id);
    if ((FZe(a.type)?.kill(a.id, s, o, "system", n), a.type === "local_agent"))
      hE(a.id, "stopped", { toolUseId: a.toolUseId, summary: a.description });
    if (a.type === "local_agent" || (a.type === "local_workflow" && a.toolUseId !== void 0)) {
      let y = a.ownerAgentId && u[a.ownerAgentId];
      if ($Mt(a.ownerAgentId, y, !0) === void 0)
        l.push({ ...a, sweptByStop: s.get(a.id)?.sweptByStop });
    }
  }
  return l;
}
function YPi(e, s, o) {
  if (pCe()) K2n({ taskId: e, description: s, source: o, note: o === "service" ? R : G });
}
function RPt(e, s) {
  if (!pCe()) return;
  let o = Nqt(),
    d = o ? re : ne;
  for (let p of e) {
    if (p.type === "local_workflow") {
      q(p, s, at());
      continue;
    }
    let n;
    Yc(() => {
      if (t3t(p.id)?.hookCaller === void 0 && !RMo(p.id)) n = p.startedUnderUseCase;
    });
    try {
      let l = Dn(p) && p.sweptByStop && p.ownerCanContinueAgents !== !1,
        u = l
          ? p.pendingMessages.some(
              ({ origin: a }) => a?.kind === "coordinator" && a.plugin === void 0,
            )
            ? `${d} ${ae}`
            : d
          : s === "client"
            ? G
            : R;
      K2n({
        taskId: p.id,
        toolUseId: p.toolUseId,
        description: p.description,
        source: s,
        ...(l && o ? { caveat: u } : { note: u }),
        ownTaskUseCase: n,
      }),
        c("task_swept_agent_notice");
    } catch (l) {
      i(l), m("task_swept_agent_notice", "enqueue_failed");
    }
  }
}
function Evo(e) {
  for (let s of Object.values(e.taskRegistry.all()))
    if (hf(s) && s.status === "running")
      FZe(s.type)?.kill(s.id, e.taskRegistry, e.setAppState, "system");
}
function tmt(e, s, o, d = !1) {
  s.update(e, (n) =>
    Dn(n)
      ? {
          ...n,
          stoppedByUser: !0,
          sweptByStop: (d && !n.stoppedByUser && n.agentType !== "main-session") || void 0,
          userStopCount: (n.userStopCount ?? 0) + 1,
        }
      : n.stoppedByUser
        ? n
        : { ...n, stoppedByUser: !0 },
  );
  let p = s.get(e);
  if (p?.type === "local_agent") {
    let n = "agentType" in p && typeof p.agentType === "string" ? p.agentType : "general-purpose";
    ie(e, n, s, o);
  }
}
function XPi(e, s) {
  return ns(e.status) && (e.type === "local_agent" || e.type === "local_workflow") && !cN(s);
}
async function ie(e, s, o, d) {
  await nbn(
    Sr(e),
    "stoppedByUser",
    async () => {
      let p = await mv(Sr(e), d, dn),
        n = p === null ? void 0 : o.get(e)?.sweptByStop;
      if (p?.stoppedByUser && (n || !p.sweptByStop)) return;
      await oWe(Sr(e), { ...(p ?? { agentType: s }), stoppedByUser: !0, sweptByStop: n }, d);
    },
    d,
  );
}
export { FZe, PSs, Mpn, OSs, ISs, MSs, zPi, KPi, VPi, qPi, vvo, emt, RSe, YPi, RPt, Evo, tmt, XPi };
