// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $9n } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { Le, ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Sr } from "/$bunfs/root/chunk-cvwep0y9.js";
import { Qae, ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { w7t } from "/$bunfs/root/chunk-q3pm4hmh.js";
import { SOe, Xj, kvt, Kg } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { fF } from "/$bunfs/root/chunk-km97xqf9.js";
import { dr } from "/$bunfs/root/chunk-hh04f5zh.js";
import { xo } from "/$bunfs/root/chunk-02075ryk.js";
import { fW } from "/$bunfs/root/chunk-d7efc7v9.js";
import { QXr } from "/$bunfs/root/chunk-dkyakv15.js";
import { Y, GI, Tne, e4o } from "/$bunfs/root/chunk-t7bdwc06.js";
import { VCa } from "/$bunfs/root/chunk-51v8sggp.js";
import { a3 } from "/$bunfs/root/chunk-2bmszkt7.js";
import {
  gCe,
  XIt,
  mp,
  sN,
  ugt,
  EC,
  vLe,
  xCe,
  kme,
  vme,
  ztt,
  q6e,
  mG,
  Rre,
  BPr,
  WPr,
  jMo,
  s3t,
  y5n,
  y4i,
  wq,
  aDt,
  Yje,
  Hre,
  tte,
  fDt,
  tHs,
  vDt,
  knt,
  Zv,
  dte,
  ZDt,
  VYn,
  bi,
  Be,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { OPn, yQ, g4 } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { vge } from "/$bunfs/root/chunk-w7t30t52.js";
import { U_ } from "/$bunfs/root/chunk-xej8keg9.js";
import { tNt } from "/$bunfs/root/chunk-4g4070vf.js";
import { Wjr } from "/$bunfs/root/chunk-p5r3sb8n.js";
import { pd } from "/$bunfs/root/chunk-7sm8z7yb.js";
import { j8n, _G, okn, ZHo } from "/$bunfs/root/chunk-vtkgx540.js";
import {
  irt,
  wN,
  r4l,
  sBo,
  art,
  W0,
  lrt,
  _L,
  ZGs,
  drt,
  tK,
  mSt,
  iBo,
  N0t,
  $P,
  eBr,
  BXn,
  eTn,
  tTn,
  hSt,
  GXn,
  cBo,
  RG,
  VXn,
  qXn,
} from "/$bunfs/root/chunk-c0f92sje.js";
import { $Uo } from "/$bunfs/root/chunk-h783r0rr.js";
import { Bhr, qhr, Xhr, zcl, Opn, Jhr } from "/$bunfs/root/chunk-x7q3ggvg.js";
import { F4e, wyl } from "/$bunfs/root/chunk-qd8edq90.js";
import { BVt } from "/$bunfs/root/chunk-w6me3ans.js";
import { fOt, $vs, BU, N1 } from "/$bunfs/root/chunk-xaerbhn0.js";
import { B2n } from "/$bunfs/root/chunk-zh1836pe.js";
import { igr } from "/$bunfs/root/chunk-dg95ngyn.js";
import { GPi } from "/$bunfs/root/chunk-tyq99bec.js";
import { UVt } from "/$bunfs/root/chunk-f1xeg8dk.js";
import { CPt } from "/$bunfs/root/chunk-hy5q7m81.js";
import { DSs } from "/$bunfs/root/chunk-1t8m81se.js";
import { Tkr, hRo, gRo } from "/$bunfs/root/chunk-y7ddw1ee.js";
import { dm, Ym, U0 } from "/$bunfs/root/chunk-a5tssvjj.js";
import { eT } from "/$bunfs/root/chunk-atw621c3.js";
import { RXn, LUr, HUr } from "/$bunfs/root/chunk-zthbn3ym.js";
import { H1r, H7t, T5l } from "/$bunfs/root/chunk-px5mn7p7.js";
import { Mhe } from "/$bunfs/root/chunk-6vt8gh73.js";
import { nYe, _Ge } from "/$bunfs/root/chunk-5a3sfwdy.js";
import { Md, KHe } from "/$bunfs/root/chunk-9tghngef.js";
import { Pze } from "/$bunfs/root/chunk-yw50bzga.js";
import { vn } from "/$bunfs/root/chunk-tvkg5ts3.js";
import { KY } from "/$bunfs/root/chunk-n6wq2tta.js";
import { sl } from "/$bunfs/root/chunk-x83fnzv5.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { randomUUID as Xe } from "crypto";
var Qe = 500,
  ke = 500;
function Ze(n, e, o, M, u) {
  return async (b, P, R, f, L, j) => {
    let A = j ?? (await q6e(b, P, { ...R, asksNoHost: !0 }, f, L, gCe, void 0, M));
    if (A.behavior !== "ask") return A;
    if (A.hostDisplay !== void 0)
      return (
        m("permission_host_worded_ask", "teammate_lane"),
        nYe(b.name, "a teammate's permission request", {
          hostWorded: !0,
          remedy:
            "Ask the team lead to run this tool call itself. When the team lead runs it, the permission prompt shows the full disclosure.",
        })
      );
    let W = A.updatedInput ?? P;
    if (e.signal.aborted) return { behavior: "ask", message: dte };
    let k = Y(R),
      E = () =>
        b.description(W, {
          isNonInteractiveSession: R.options.isNonInteractiveSession,
          toolPermissionContext: k,
          tools: R.options.tools,
        });
    if (R.requestDialog !== void 0) {
      let d = Jhr.of(R.session).permissionContextSetter,
        T = qhr(b, P, R, f, L, M, (B) => {
          d?.((Q) =>
            yQ(
              Q,
              B.filter((K) => K.type !== "setMode"),
            ),
          );
        }),
        g = await Bhr({
          ctx: T,
          updatedInput: A.updatedInput,
          suggestions: A.suggestions,
          permissionMode: k.mode,
          askSuppressesAlwaysAllowRule: A.suppressAlwaysAllowRule === !0,
          askIsPersonOnly: A.personOnly === !0,
          askMetadata: A.metadata,
          orgLimit: A.orgLimit,
        });
      if (g) return g;
      if (e.signal.aborted) return { behavior: "ask", message: dte };
      let I = await E();
      if (e.signal.aborted) return { behavior: "ask", message: dte };
      let x = Date.now();
      try {
        return await new Promise((B, Q) => {
          Xhr(
            {
              ctx: T,
              description: I,
              result: A,
              awaitAutomatedChecksBeforeDialog: !0,
              terminalOnlyWaits: R.permissionRelays,
            },
            B,
          ).catch(Q);
        });
      } finally {
        o(Date.now() - x);
      }
    }
    if (_Ge(A) || A.forcedByCaller === !0)
      return nYe(b.name, "the teammate mailbox", { hostWorded: A.hostDisplay !== void 0 });
    let D = await E();
    if (e.signal.aborted) return { behavior: "ask", message: dte };
    let H = igr(b, W, R, A);
    return new Promise((d) => {
      let s = LUr({
        toolName: KY(b),
        toolUseId: L,
        input: W,
        description: D,
        permissionSuggestions: H,
        askMetadata: A.metadata,
        workerId: n.agentId,
        workerName: n.agentName,
        workerColor: n.color,
        teamName: n.teamName,
      });
      Tkr({
        requestId: s.id,
        toolUseId: L,
        toolName: s.toolName,
        inputDigest: RXn(s.toolName, W, {
          ...s.mcpSkillFields,
          description: s.description,
          permission_suggestions: s.permissionSuggestions,
        }),
        onAllow(x, B) {
          I();
          let Q = Mhe({ ...A, suggestions: H }),
            K = vge(Q === void 0 ? B : ztt(B, Q.rule), void 0, Y(R)),
            re =
              b.suppressesAllPermissionUpdates?.(W) === !0
                ? vme(K)
                : b.suppressesAlwaysAllowRule?.(W) === !0 || A.suppressAlwaysAllowRule === !0
                  ? kme(K, b, Y(R))
                  : K;
          g4(re, R.storageV5).catch(i);
          let oe = x && Object.keys(x).length > 0 ? x : W;
          d({ behavior: "allow", updatedInput: oe, userModified: !1, toolUseID: L });
        },
        onReject(x) {
          I();
          let B = x ? `${ZDt}${x}` : dte;
          d({ behavior: "ask", message: B });
        },
        onRefuse(x) {
          I(), d({ behavior: "ask", message: x });
        },
        onUnboundVerdict() {},
      }),
        HUr(s, R.storageV5).then((x) => {
          if (!x)
            I(),
              d({
                behavior: "ask",
                message:
                  "The permission request could not be delivered to the team lead (mailbox write failed). Retry the tool call.",
              });
        });
      let T = setInterval(
          async (x, B, Q, K, re, oe, le) => {
            if (x.signal.aborted) {
              B(), Q({ behavior: "ask", message: dte });
              return;
            }
            let ce = await lrt(K.agentName, K.teamName, oe),
              ge = art(
                ce.filter((F) => F && !F.read),
                W0(K.agentName, K.teamName),
                { roster: le(), isPaneTeammate: !1 },
              );
            for (let F of ce)
              if (F && !F.read && ge.get(F) !== "forged") {
                let q = tTn(F.text);
                if (q && q.request_id === re.id) {
                  if ((await ZGs(K.agentName, K.teamName, F, oe), F.from !== Md)) {
                    t(
                      `[InProcessRunner] Ignoring permission response from non-team-lead: ${F.from}`,
                      { level: "warn" },
                    );
                    continue;
                  }
                  if (q.subtype === "success")
                    gRo({
                      requestId: q.request_id,
                      toolUseId: q.tool_use_id,
                      approvedRequest: q.approved_request,
                      decision: "approved",
                      updatedInput: q.response?.updated_input,
                      permissionUpdates: q.response?.permission_updates,
                    });
                  else
                    gRo({
                      requestId: q.request_id,
                      toolUseId: q.tool_use_id,
                      approvedRequest: q.approved_request,
                      decision: "rejected",
                      feedback: q.error,
                    });
                  return;
                }
              }
          },
          Qe,
          e,
          I,
          d,
          n,
          s,
          R.storageV5,
          u,
        ),
        g = () => {
          I(), d({ behavior: "ask", message: dte });
        };
      e.signal.addEventListener("abort", g, { once: !0 });
      function I() {
        clearInterval(T), hRo(s.id), e.signal.removeEventListener("abort", g);
      }
    });
  };
}
function z(n, e, o) {
  o.update(n, (M) => (M.type === "in_process_teammate" ? e(M) : M));
}
async function et(n, e, o, M, u) {
  return _L(Md, { from: n, text: e, timestamp: new Date().toISOString(), color: o }, M, u);
}
async function Re(n, e, o, M, u) {
  let b = BXn(n, M),
    P;
  try {
    P = await et(n, y(b), e, o, u);
  } finally {
    eTn(b, M?.result, P);
  }
  return P !== void 0;
}
function tt(n) {
  let e = new Set(n.filter((o) => o.status !== "completed").map((o) => o.id));
  return n.find((o) => {
    if (o.status !== "pending") return !1;
    if (o.owner) return !1;
    return o.blockedBy.every((M) => !e.has(M));
  });
}
function nt(n) {
  let e = `Complete all open tasks. Start with task #${n.id}: 

 ${n.subject}`;
  if (n.description)
    e += `

${n.description}`;
  return e;
}
async function We(n, e, o, M) {
  if (!o) return;
  try {
    let u = await wN(n, M),
      b = tt(u);
    if (!b) return;
    let P = await r4l(n, b.id, e, void 0, M);
    if (!P.success) {
      t(`[inProcessRunner] Failed to claim task #${b.id}: ${P.reason}`);
      return;
    }
    return (
      await irt(n, b.id, { status: "in_progress" }, M),
      t(`[inProcessRunner] Claimed task #${b.id}: ${b.subject}`),
      nt(b)
    );
  } catch (u) {
    t(`[inProcessRunner] Error checking task list: ${u}`);
    return;
  }
}
var st = 1e4;
function Fe({ count: n, readFailures: e }) {
  return n > 0 && e < drt && (n < drt || e > 0);
}
async function Se(n, e, o, M, u, b) {
  let P;
  try {
    (P = await lrt(n.agentName, n.teamName, M, { throwOnUnknownReadError: !0 })),
      (u.readFailures = 0);
  } catch (d) {
    return (
      u.readFailures++,
      t(
        `[inProcessRunner] ${n.agentName} could not read mailbox (${u.readFailures} consecutive): ${d}`,
        { level: "warn" },
      ),
      null
    );
  }
  let R = art(
      P.filter((d) => d && !d.read),
      W0(n.agentName, n.teamName),
      { roster: b, isPaneTeammate: !1 },
    ),
    f = (d) => R.get(d) === "forged",
    L = new Set(P.filter((d) => d && !d.read).map(tK));
  for (let d of [u.consumedUnmarked, u.deliveredUnmarked, u.shutdownsHandedOver])
    for (let s of d) if (!L.has(s)) d.delete(s);
  let j = async (d) => {
      let s = await vDt(d, {
          provenanceOf: (g) => R.get(g) ?? "unverifiable",
          agentId: n.resumableAgentId ?? n.agentId,
        }),
        T = new Set(s.map(tK));
      for (let g of d) {
        let I = tK(g);
        if (!T.has(I)) u.consumedUnmarked.add(I);
      }
      return s;
    },
    A = -1,
    W = null;
  for (let d = 0; d < P.length; d++) {
    let s = P[d];
    if (s && !s.read && !f(s) && !u.shutdownsHandedOver.has(tK(s))) {
      let T = hSt(s.text),
        I =
          (R.get(s) === "verified" || s.from === Md || sBo(s.from, b) !== void 0) &&
          T?.from === s.from
            ? T
            : null;
      if (I) {
        (A = d), (W = I);
        break;
      }
    }
  }
  if (A !== -1) {
    if (u.count > 0) {
      let T = P.filter(
        (g, I) =>
          !g.read &&
          I !== A &&
          (f(g) || !RG(g.text)) &&
          !u.deliveredUnmarked.has(tK(g)) &&
          !u.consumedUnmarked.has(tK(g)),
      );
      if (T.length > 0) {
        let g = await mSt(n.agentName, n.teamName, T, M);
        if (g) (u.count = 0), (u.reported = !1);
        else if (!u.reported)
          (u.reported = !0), a("swarm_inbox_poll", "worker_mark_read_failed_streak");
        t(
          `[inProcessRunner] ${n.agentName} delivering ${T.length} held message(s) ahead of a shutdown_request${g ? "" : " (mark still not landed)"}`,
          { level: g ? "debug" : "warn" },
        );
        let I = await j(T);
        for (let x of T) u.deliveredUnmarked.add(tK(x));
        if (I.length > 0) return { type: "new_messages", messages: I };
      }
    }
    let d = P[A],
      s = U(P.slice(0, A), (T) => !T.read);
    if (
      (t(
        `[inProcessRunner] ${n.agentName} received shutdown request from ${W?.from} (prioritized over ${s} unread messages)`,
      ),
      await ZGs(n.agentName, n.teamName, d, M),
      u.shutdownsHandedOver.add(tK(d)),
      KHe(R.get(d) ?? "unverifiable"))
    )
      a3();
    return { type: "shutdown_request", originalMessage: d.text, entryFrom: d.from };
  }
  let k = [],
    E = [],
    D = Date.now() >= u.staleMarkDueAt;
  if (D) u.staleMarkDueAt = Date.now() + st;
  for (let d of P) {
    if (!d || d.read || (!D && u.shutdownsHandedOver.has(tK(d)))) continue;
    if (!f(d) && RG(d.text)) k.push(d);
    else if (!u.consumedUnmarked.has(tK(d))) E.push(d);
  }
  let H = null;
  if (k.length > 0) {
    for (let s of k) {
      let T = GXn(s.text);
      if (T && s.from === Md) {
        let g = wyl(e, T, o, M);
        if (g)
          t(
            `[inProcessRunner] ${n.agentName} applied lead plan_approval_response: approved=${g.approved}`,
          ),
            (H = VXn(g));
        else
          t(
            `[inProcessRunner] ${n.agentName} ignoring stale plan_approval_response (not awaiting approval)`,
          );
        continue;
      }
      if (cBo(s.text)) {
        t(
          `[inProcessRunner] ${n.agentName} dropping mode_set_request message: permission mode changes are never accepted from the inbox`,
          { level: "warn" },
        );
        continue;
      }
      t(
        `[inProcessRunner] ${n.agentName} dropping protocol frame from ${s.from}: ${s.text.substring(0, 80)}`,
        { level: "warn" },
      );
    }
    if (!(await mSt(n.agentName, n.teamName, k, M)))
      t(
        `[inProcessRunner] ${n.agentName} could not mark ${k.length} protocol frame(s) read; retrying on a later poll`,
        { level: "warn" },
      );
  }
  if (H) return { type: "new_message", message: H, from: Md };
  if (E.length > 0) {
    let d = E.filter((g) => !u.deliveredUnmarked.has(tK(g)));
    if (d.length === 0 && u.count >= drt && !D) return null;
    let s = await mSt(n.agentName, n.teamName, E, M);
    if (s) (u.count = 0), (u.reported = !1), u.deliveredUnmarked.clear();
    else {
      let g = ++u.count;
      if (g < drt)
        return (
          t(
            `[inProcessRunner] ${n.agentName} could not mark ${E.length} message(s) read (${g}/${drt}); delivery retried next poll`,
            { level: "warn" },
          ),
          null
        );
    }
    if (d.length === 0) return null;
    if (!s) {
      if (
        (t(
          `[inProcessRunner] ${n.agentName} could not mark ${E.length} message(s) read for ${u.count} poll(s); delivering the batch unmarked`,
          { level: "warn" },
        ),
        !u.reported)
      )
        (u.reported = !0), a("swarm_inbox_poll", "worker_mark_read_failed_streak");
    }
    t(
      `[inProcessRunner] ${n.agentName} draining ${d.length} message(s) from ${C(d.map((g) => g.from)).join(", ")}`,
    );
    let T = await j(d);
    if (!s) for (let g of d) u.deliveredUnmarked.add(tK(g));
    if (T.length === 0) return null;
    return { type: "new_messages", messages: T };
  }
  if (u.count > 0) (u.count = 0), (u.reported = !1), u.deliveredUnmarked.clear();
  return null;
}
async function rt(n, e, o, M, u, b, P, R, f, L = !1, j) {
  t(`[inProcessRunner] ${n.agentName} starting poll loop (abort=${e.signal.aborted})`);
  let A = Date.now(),
    W = !1,
    k = 0;
  while (!e.signal.aborted) {
    if (k > 0) await G(ke);
    k++;
    let E = M(),
      D = E.tasks[o];
    if (D && D.type === "in_process_teammate" && D.pendingUserMessages[0] !== void 0) {
      let T = D.pendingUserMessages[0];
      return (
        z(o, (g) => ({ ...g, pendingUserMessages: g.pendingUserMessages.slice(1) }), u),
        t(`[inProcessRunner] ${n.agentName} found pending user message (poll #${k})`),
        { type: "new_message", message: T.text, origin: T.origin, from: "user" }
      );
    }
    let H = n.resumableAgentId !== void 0 && aDt(n.resumableAgentId, u),
      d =
        L ||
        (D?.type === "in_process_teammate" && D.awaitingPlanApproval) ||
        E.viewingAgentTaskId === o ||
        ZHo(E.tasks, o) ||
        H;
    if (d) A = Date.now();
    if (L && D?.type === "in_process_teammate" && D.evictAfter !== void 0)
      z(o, (T) => ({ ...T, evictAfter: void 0 }), u);
    if (
      D?.type === "in_process_teammate" &&
      D.evictAfter !== void 0 &&
      ((H && D.evictAfter <= Date.now() + ke) || (W && !H))
    )
      z(o, (T) => ({ ...T, evictAfter: Date.now() + _G }), u);
    if (((W = H), e.signal.aborted))
      return (
        t(`[inProcessRunner] ${n.agentName} aborted while waiting (poll #${k})`),
        { type: "aborted" }
      );
    if (P) {
      if (mG()) {
        if (!d && Date.now() - A >= okn)
          return (
            t(`[inProcessRunner] ${n.agentName} idle timeout after ${okn}ms (poll #${k})`),
            { type: "idle_timeout" }
          );
      }
      continue;
    }
    t(`[inProcessRunner] ${n.agentName} poll #${k}: checking mailbox`);
    try {
      let T = await Se(n, o, u, j, f, M().teamContext?.teammates);
      if (T) return T;
      if (Fe(f)) {
        A = Date.now();
        let g = M().tasks[o];
        if (g?.type === "in_process_teammate" && g.evictAfter !== void 0)
          z(o, (I) => ({ ...I, evictAfter: Date.now() + _G }), u);
        continue;
      }
    } catch (T) {
      t(`[inProcessRunner] ${n.agentName} poll error: ${T}`);
    }
    let s = await We(b, n.agentName, R, j);
    if (s) return { type: "new_message", message: s, from: "task-list" };
    if (mG()) {
      if (!d && Date.now() - A >= okn)
        return (
          t(`[inProcessRunner] ${n.agentName} idle timeout after ${okn}ms (poll #${k})`),
          { type: "idle_timeout" }
        );
    }
  }
  return (
    t(`[inProcessRunner] ${n.agentName} exiting poll loop (abort=${e.signal.aborted}, polls=${k})`),
    { type: "aborted" }
  );
}
async function ot(n) {
  let {
      identity: e,
      taskId: o,
      prompt: M,
      description: u,
      spawnedAgentType: b,
      agentDefinition: P,
      teammateContext: R,
      toolUseContext: f,
      abortController: L,
      model: j,
      effort: A,
      invokingRequestId: W,
      standalone: k = !1,
      resumeMessages: E,
      resumeReplacementState: D,
      initialFrom: H,
    } = n,
    { setAppState: d, taskRegistry: s } = f,
    T = () =>
      C([
        ...(f.scriptMarkers ?? []),
        ...(e.resumableAgentId !== void 0 ? Rre(e.resumableAgentId) : []),
      ]),
    g = XIt(o),
    I = {
      count: 0,
      reported: !1,
      deliveredUnmarked: new Set(),
      consumedUnmarked: new Set(),
      shutdownsHandedOver: new Set(),
      staleMarkDueAt: 0,
      readFailures: 0,
    };
  t(`[inProcessRunner] Starting agent loop for ${e.agentId}`);
  let x = {
      agentId: e.agentId,
      loopId: e.resumableAgentId,
      parentAgentId: f.agentId,
      depth: Kg(f.agentContext),
      parentSessionId: e.parentSessionId,
      agentName: e.agentName,
      teamName: e.teamName,
      agentColor: e.color,
      planModeRequired: e.planModeRequired,
      agentType: "teammate",
      invokingRequestId: W,
      invocationKind: "spawn",
      invocationEmitted: !1,
      isBackgroundAgent: !0,
    },
    { tools: B, mainLoopModel: Q } = f.rootToolSurface,
    re = [...(await wq(B, Q, { teammate: !0 })).filter((_) => _ !== fF), GPi];
  if (P) {
    let _ = P.getSystemPrompt({ toolUseContext: f, primedAgentMemory: await OPn(P, f.storageV5) });
    if (_)
      re.push(`
# Custom Agent Instructions
${_}`);
    if (P.memory)
      l("tengu_agent_memory_loaded", {
        ...!1,
        scope: p(P.memory),
        source: w("in-process-teammate"),
      });
  }
  let oe = re.join(`
`),
    le = R.hasTaskListTools && BVt(Ym, f.agentId) === null,
    ce = [vn, ...(le ? [dm, U0, eT, Ym] : [])],
    ge = P?.disallowedTools?.filter((_) => !ce.includes(dr(_).toolName)),
    F = A ?? P?.effort,
    q = {
      agentType: e.agentName,
      whenToUse: `In-process teammate: ${e.agentName}`,
      getSystemPrompt: () => oe,
      tools: P?.tools ? C([...P.tools, ...ce]) : ["*"],
      ...(ge?.length && { disallowedTools: ge }),
      source: "projectSettings",
      permissionMode: "default",
      ...(P?.model && { model: P.model }),
      ...(F !== void 0 && { effort: F }),
      ...(P?.omitClaudeMd && { omitClaudeMd: !0 }),
      ...(P?.autoCompactWindow !== void 0 && { autoCompactWindow: P.autoCompactWindow }),
    },
    S = E ? [...E] : [],
    Ee = new Set(E?.map((_) => _.uuid)),
    je = {
      taskKind: "in_process_teammate",
      teamName: e.teamName,
      color: e.color,
      planModeRequired: e.planModeRequired,
      ...(P && { customAgentType: P.agentType }),
      ...(b !== void 0 && { spawnedAgentType: b }),
      ...(j && { model: j }),
    },
    Ne = iBo({ from: H ?? Md, text: M, summary: u }),
    Z = Ne,
    ae = void 0,
    Te = !1,
    ie = !1,
    Ce = (E?.length ?? 0) > 0,
    $e = !1,
    we = E ? Opn(E, { priorCarriedMarkers: T() }).result : void 0,
    Pe = !1,
    Oe = async (_) => {
      switch (((ie = !1), _.type)) {
        case "shutdown_request":
          t(`[inProcessRunner] ${e.agentId} received shutdown request - passing to model`),
            (Z = iBo({
              from: typeof _.entryFrom === "string" && _.entryFrom !== "" ? _.entryFrom : $P,
              text: qXn(eBr(_.originalMessage, _.entryFrom) ?? _.originalMessage, _.entryFrom),
            })),
            (ae = void 0),
            DSs(o, Be({ rowSource: "recorded", content: Z }), s);
          break;
        case "new_message":
          if (
            (t(`[inProcessRunner] ${e.agentId} received new message from ${_.from}`),
            _.from === "user")
          )
            (Z = _.message), (ae = _.origin);
          else
            (Z = iBo({ from: _.from, text: _.message })),
              (ae = void 0),
              DSs(o, Be({ rowSource: "recorded", content: Z }), s);
          break;
        case "new_messages":
          t(`[inProcessRunner] ${e.agentId} received ${_.messages.length} drained message(s)`),
            (Z = N0t(_.messages, { recipientIsLead: !1 })),
            (ae = void 0),
            DSs(o, Be({ rowSource: "recorded", content: Z }), s);
          break;
        case "aborted":
          t(`[inProcessRunner] ${e.agentId} aborted while waiting`), (Te = !0);
          break;
        case "idle_timeout":
          if ((t(`[inProcessRunner] ${e.agentId} idle timeout \u2014 exiting loop`), !k))
            f.agentLifecycle.setTeammate(e.agentId, void 0),
              await $Uo(e.teamName, e.agentId, { onlyIfJoinedBefore: Date.now() }, f.storageV5);
          Te = !0;
          break;
      }
    };
  if (!k) await We(e.parentSessionId, e.agentName, le, f.storageV5);
  try {
    s.updateTranscript(o, (N) => {
      let te = N.messages;
      if (E) for (let Me of E.slice(-H1r)) te = H7t(te, Me);
      return { ...N, messages: H7t(te, Be({ rowSource: "recorded", content: Ne })) };
    });
    let _ = f.contentReplacementState ? (D ?? Wjr()) : void 0,
      ee = Qae(),
      ve = ze();
    while (!L.signal.aborted && !Te) {
      t(`[inProcessRunner] ${e.agentId} processing prompt (${Z.length} chars)`);
      let N = xo();
      N.signal.addEventListener("abort", () => {
        Pe = !0;
      }),
        z(o, (r) => ({ ...r, currentWorkAbortController: N, retryWake: ve }), s);
      let te = Be({ content: Z, origin: ae, rowSource: ae ? void 0 : "recorded" }),
        Me = [te],
        ne = await N1({
          agentDefinition: q,
          model: j,
          toolUseContext: { ...f, abortController: N },
          run: "teammate_turn",
          detached: !1,
          onModelRestricted: void 0,
        }),
        pe = S,
        xe = mp(S, sN(ne.bytesPerToken));
      if (
        !Le(process.env.DISABLE_COMPACT) &&
        xe > EC(ne, CPt($vs(f.options.autoCompactWindow, q.autoCompactWindow), ne, S, "estimate"))
      ) {
        t(`[inProcessRunner] ${e.agentId} compacting history (${xe} tokens)`),
          (ee.toolOffers ??= w7t(void 0, S, void 0));
        let r = w7t(ee.toolOffers, S, void 0, ee.toolOffers?.unasked),
          v = {
            ...f,
            agentContext: kvt(f),
            modelFacts: ne,
            loopModel: ne.model,
            modelsAfterRefusal: void 0,
            ...(r && { stickyBetas: { ...ee, toolOffers: r } }),
            hookOrigin: $9n(f.hookOrigin, Kg(x)),
            abortController: L,
            agentId: e.resumableAgentId ?? Sr(e.agentId),
            spendingLoopId: e.resumableAgentId,
            readFileState: Pze(f.readFileState, { stripSeededFromContext: !0 }),
            memorySelector: vLe(),
            onCompactEvent: void 0,
            onRetryStatus: g.setRetryStatus,
            compactTranscriptUnavailable: !0,
          };
        try {
          let h = await tHs(
              S,
              v,
              {
                systemPrompt: pd([]),
                userContext: {},
                systemContext: {},
                toolUseContext: v,
                forkContextMessages: S,
                advisorModel: v.getAppState().advisorModel,
                model: ne.model,
              },
              !0,
              { isAutoCompact: !0 },
            ),
            O = tte(h);
          using J = UVt(fDt(h), O, {
            agentId: v.agentId,
            isHookable: f.options.settingsHooksOff !== !0,
            answerOrigin: v.hookOrigin,
          });
          if (J !== void 0) await J.stands;
          if (((pe = [...O, ...VCa(S).map((X) => ({ ...X, uuid: Xe() }))]), _)) _ = Wjr();
          (S.length = 0),
            S.push(...pe),
            Ee.clear(),
            s.updateTranscript(o, (X) => ({ ...X, messages: [...pe, te] }));
        } catch (h) {
          if (h instanceof Error && h.message.startsWith(Hre))
            t(
              `[inProcessRunner] ${e.agentId} compaction blocked by PreCompact hook; continuing uncompacted`,
            ),
              ($e = !0);
          else if (L.signal.aborted || (h instanceof Error && h.message === fW)) {
            t(`[inProcessRunner] ${e.agentId} aborted during compaction`), (Te = !0);
            break;
          } else throw h;
        }
      }
      let He = pe.length > 0 ? [...pe] : void 0;
      S.push(te), (we = void 0), (Pe = N.signal.aborted);
      let ue = BPr(),
        Ae = s.get(o);
      if (Ae !== void 0 && "progress" in Ae && Ae.progress !== void 0)
        ue.latestInputTokens = Ae.progress.tokenCount;
      let Ge = y5n(B),
        he = [],
        fe = f.getAppState().tasks[o],
        be = fe && fe.type === "in_process_teammate" ? fe.permissionMode : "default",
        Ke = fe?.type === "in_process_teammate" ? fe.modePickedByPerson : void 0,
        Ve = F4e()
          ? () => {
              let r = f.getAppState().tasks[o];
              return r?.type === "in_process_teammate" &&
                (r.modePickedByPerson || r.permissionMode !== be)
                ? r.permissionMode
                : void 0;
            }
          : void 0,
        Ye = { ...q, permissionMode: be },
        De = !1,
        de = null;
      if (
        (await QXr(R, async () =>
          Xj(x, async () => {
            if (
              (z(
                o,
                (r) => ({
                  ...r,
                  status: "running",
                  isIdle: !1,
                  idleNotificationOwedToLead: void 0,
                  evictAfter: void 0,
                  evictAfterHeldBySibling: void 0,
                  ...(F !== void 0 && { effort: F }),
                }),
                s,
              ),
              s.updateTranscript(o, (r) => ({ ...r, turnStartTime: Date.now() })),
              g.setMode("responding"),
              j !== void 0 && q.effort === void 0 && GI(f.permissionLayers) === void 0)
            ) {
              let r = SOe(j);
              g.setTurnEffort(e4o(f, r, Tne(f)) ?? null, r);
            }
            for await (let r of BU({
              agentDefinition: Ye,
              promptMessages: Me,
              turnPrompt: Z,
              toolUseContext: f,
              canUseTool: Ze(
                e,
                N,
                (v) => {
                  z(o, (h) => ({ ...h, totalPausedMs: (h.totalPausedMs ?? 0) + v }), s);
                },
                ugt(d),
                () => f.getAppState().teamContext?.teammates,
              ),
              isAsync: !0,
              canShowPermissionPrompts: !0,
              forkContextMessages: He,
              querySource: "agent:custom",
              override: {
                abortController: N,
                agentContext: x,
                onRetryStatus: g.setRetryStatus,
                subscribeRetryWake: ve.subscribe,
                ...(e.resumableAgentId && { agentId: e.resumableAgentId }),
              },
              ...(e.resumableAgentId && {
                recordedUuids: Ee,
                name: e.agentName,
                description: u,
                extraMetadata: { ...je, permissionMode: be, modePickedByPerson: Ke },
              }),
              onStreamTokenEstimate: (v) => {
                jMo(ue, v);
                let h = s3t(ue);
                z(
                  o,
                  (O) => (O.progress?.tokenCount === h.tokenCount ? O : { ...O, progress: h }),
                  s,
                );
              },
              model: j,
              modelFacts: ne,
              ...(A && { effort: A }),
              preserveToolUseResults: !0,
              availableTools: B,
              contentReplacementState: _,
              stickyBetas: ee,
              isTeammate: !0,
              personPickedMode: Ve,
              teammateContext: R,
              onNotesHeld: (v) => S.push(...v),
            })) {
              if (L.signal.aborted) {
                t(`[inProcessRunner] ${e.agentId} lifecycle aborted`);
                break;
              }
              if (N.signal.aborted) {
                if (
                  (t(`[inProcessRunner] ${e.agentId} current work aborted (Escape pressed)`),
                  r.type === "assistant" || r.type === "user" || (r.type === "attachment" && Zv(r)))
                )
                  he.push(r), S.push(r), (de = Yje(S, r, de));
                De = !0;
                break;
              }
              if (r.type === "spinner_mode") {
                g.setMode(r.mode);
                continue;
              }
              if (r.type === "api_metrics") continue;
              if (r.type === "query_model_change") continue;
              if (r.type === "set_in_progress_tool_use_ids") {
                if (r.op.action !== "remove") continue;
                let h = r.op.ids;
                s.updateTranscript(o, (O) => {
                  let J = new Set(O.inProgressToolUseIDs),
                    X = !1;
                  for (let _e of h) if (J.delete(_e)) X = !0;
                  return X ? { ...O, inProgressToolUseIDs: J } : O;
                });
                continue;
              }
              if (r.type === "system" && r.subtype === "api_error") continue;
              if (!B2n(r, S)) he.push(r), S.push(r);
              (de = Yje(S, r, de)), WPr(ue, r, Ge, B);
              let v = s3t(ue);
              z(
                o,
                (h) =>
                  h.progress !== void 0 && h.progress.summary === void 0 && y4i(h.progress, v)
                    ? h
                    : { ...h, progress: v },
                s,
              ),
                s.updateTranscript(o, (h) => {
                  let O = h.inProgressToolUseIDs;
                  if (r.type === "assistant") {
                    for (let J of r.message.content)
                      if (J.type === "tool_use") O = new Set([...O, J.id]);
                  } else if (r.type === "user") {
                    let J = r.message.content;
                    if (Array.isArray(J)) {
                      for (let X of J)
                        if (typeof X === "object" && "type" in X && X.type === "tool_result") {
                          let _e = new Set(O);
                          _e.delete(X.tool_use_id), (O = _e);
                        }
                    }
                  }
                  return {
                    ...h,
                    messages:
                      r.type === "progress" && knt(r.data.type)
                        ? fOt(h.messages, {
                            type: "replace-last-ephemeral-progress",
                            message: r,
                          }).slice(-H1r)
                        : T5l(h.messages, r),
                    ...j8n(h.inProgressToolUseIDs, O),
                  };
                });
            }
          }),
        ).finally(() => {
          if (de) S.push(...de.preserved);
        }),
        z(o, (r) => ({ ...r, currentWorkAbortController: void 0 }), s),
        L.signal.aborted)
      )
        break;
      let me = De || N.signal.aborted;
      if (me) {
        (Pe = !0), t(`[inProcessRunner] ${e.agentId} work interrupted, returning to idle`);
        let r = bi({ content: fW });
        s.updateTranscript(o, (v) => ({ ...v, messages: H7t(v.messages, r) }));
      }
      Ce ||= he.some(
        (r) => (r.type === "assistant" && !r.isApiErrorMessage) || (r.type === "user" && !r.isMeta),
      );
      let se = !me ? VYn(he) : void 0;
      if (((ie = se?.isTransient === !0 && !k && Ce), !k && !me)) {
        let r = null;
        try {
          r = await Se(e, o, s, f.storageV5, I, f.getAppState().teamContext?.teammates);
          while (r === null && Fe(I) && !L.signal.aborted)
            await G(ke),
              (r = await Se(e, o, s, f.storageV5, I, f.getAppState().teamContext?.teammates));
        } catch (v) {
          t(`[inProcessRunner] ${e.agentName} turn-end mailbox check failed: ${v}`);
        }
        if (r) {
          try {
            let { result: v, summary: h } = Opn(S, { emitTelemetry: !0, priorCarriedMarkers: T() });
            if (v !== void 0 || se !== void 0) {
              if (
                (await Re(
                  e.agentName,
                  e.color,
                  e.teamName,
                  {
                    idleReason: se !== void 0 ? "failed" : void 0,
                    summary: h,
                    failureReason: se?.reason,
                    result: v,
                    senderReachable: !0,
                  },
                  f.storageV5,
                )) &&
                v !== void 0
              )
                we = v;
            }
          } catch (v) {
            t(`[inProcessRunner] ${e.agentName} turn-end result delivery failed: ${v}`);
          }
          await Oe(r);
          continue;
        }
      }
      if (se?.isTransient)
        l("tengu_teammate_transient_turn_failure", {
          error_kind: p(se.errorKind ?? "unknown"),
          hold_evict: ie,
        });
      let Ue = f.getAppState().tasks[o],
        qe = !(Ue?.type === "in_process_teammate" && Ue.isIdle) && !k;
      z(
        o,
        (r) => (
          r.onIdleCallbacks?.forEach((v) => v()),
          {
            ...r,
            isIdle: !0,
            idleNotificationOwedToLead: (qe && ye()) || r.idleNotificationOwedToLead,
            evictAfter: ie ? void 0 : Date.now() + _G,
            onIdleCallbacks: [],
          }
        ),
        s,
      );
      let Ie = se?.reason;
      if (qe) {
        let r = Opn(S, { emitTelemetry: !me, priorCarriedMarkers: T() }),
          v = me ? void 0 : r.result,
          h = await Re(
            e.agentName,
            e.color,
            e.teamName,
            {
              idleReason: me ? "interrupted" : Ie !== void 0 ? "failed" : "available",
              summary: r.summary,
              failureReason: Ie,
              result: v,
              senderReachable: Ie === void 0 || ie,
            },
            f.storageV5,
          );
        if (v !== void 0 && h) we = v;
        if (!h)
          z(
            o,
            (O) =>
              O.idleNotificationOwedToLead ? { ...O, idleNotificationOwedToLead: void 0 } : O,
            s,
          );
      } else t(`[inProcessRunner] Skipping duplicate idle notification for ${e.agentName}`);
      t(`[inProcessRunner] ${e.agentId} finished prompt, waiting for next`);
      let Je = await rt(e, L, o, f.getAppState, s, e.parentSessionId, k, le, I, ie, f.storageV5);
      await Oe(Je);
    }
    if (
      xCe(
        s,
        o,
        "completed",
        (N) => (
          N.onIdleCallbacks?.forEach((te) => te()),
          {
            notified: !0,
            pendingUserMessages: [],
            abortController: void 0,
            currentWorkAbortController: void 0,
            retryWake: void 0,
            onIdleCallbacks: [],
          }
        ),
      )
    )
      s.updateTranscript(o, (N) => ({
        ...N,
        messages: N.messages.length ? [sl(N.messages)] : [],
        inProgressToolUseIDs: new Set(),
      }));
    if ((U_(o), s.evictTerminal(o), tNt(e.agentId), $e))
      a("swarm_in_process_run", "compact_blocked_by_hook");
    else c("swarm_in_process_run");
    return { success: !0, messages: S };
  } catch (_) {
    let ee = _ instanceof Error ? _.message : "Unknown error";
    if (
      (t(`[inProcessRunner] Agent ${e.agentId} failed: ${ee}`),
      xCe(
        s,
        o,
        "failed",
        (V) => (
          V.onIdleCallbacks?.forEach((N) => N()),
          {
            notified: !0,
            error: ee,
            isIdle: !0,
            onIdleCallbacks: [],
            pendingUserMessages: [],
            abortController: void 0,
            currentWorkAbortController: void 0,
            retryWake: void 0,
          }
        ),
      ))
    )
      s.updateTranscript(o, (V) => ({
        ...V,
        messages: V.messages.length ? [sl(V.messages)] : [],
        inProgressToolUseIDs: new Set(),
      }));
    if ((U_(o), s.evictTerminal(o), !k)) {
      let V;
      try {
        V = Pe ? void 0 : zcl(S, { priorCarriedMarkers: T() });
      } catch (N) {
        t(`[inProcessRunner] ${e.agentName} failed to extract partial result: ${N}`);
      }
      if (V !== void 0 && V === we) V = void 0;
      await Re(
        e.agentName,
        e.color,
        e.teamName,
        { idleReason: "failed", completedStatus: "failed", failureReason: ee, result: V },
        f.storageV5,
      );
    }
    return (
      tNt(e.agentId),
      m("swarm_in_process_run", "agent_loop_failed"),
      { success: !1, error: ee, messages: S }
    );
  }
}
function UPi(n) {
  let e = n.identity.agentId;
  ot(n).catch((o) => {
    t(`[inProcessRunner] Unhandled error in ${e}: ${o}`);
  });
}
export { UPi };
