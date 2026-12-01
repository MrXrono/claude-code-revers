// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { aee, Cl, gX, R$n } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ml } from "/$bunfs/root/chunk-16659z4r.js";
import { o, T, x, j, I, u, Ne, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { gnn } from "/$bunfs/root/chunk-jcvt2azr.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { jt, Wlt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import {
  Tr,
  W7e,
  Bwd,
  vLa,
  jwd,
  Eoi,
  Wwd,
  Gwd,
  Toi,
  zwd,
  Kwd,
} from "/$bunfs/root/chunk-47fzd4y3.js";
import { fr, hs } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Cn } from "/$bunfs/root/chunk-n8pccja5.js";
import { OTn } from "/$bunfs/root/chunk-annz7vqe.js";
import { ICl, sL, l2i, DCl, _Cr, Vqn, K8, Sde, SJ } from "/$bunfs/root/chunk-80fdvzwc.js";
import {
  rT,
  Nse,
  lbt,
  Ltd,
  NA,
  $td,
  dbt,
  fxn,
  Btd,
  pxn,
  Qxe,
  ubt,
  ike,
} from "/$bunfs/root/chunk-2rwddpb1.js";
import { Sv, h_, sxn } from "/$bunfs/root/chunk-qeqysmdn.js";
import { DC, nql, gUr, yUr, aql } from "/$bunfs/root/chunk-cgb727be.js";
import { Uxi, ohr } from "/$bunfs/root/chunk-9my6mk48.js";
import { CZe } from "/$bunfs/root/chunk-72m3w1rw.js";
import { ns } from "/$bunfs/root/chunk-806ccjhe.js";
import { Y2 } from "/$bunfs/root/chunk-k03gfhm8.js";
import { dHe, xrt, fGe, hj } from "/$bunfs/root/chunk-px5mn7p7.js";
import { Fl } from "/$bunfs/root/chunk-g094wmcq.js";
var re = 1000,
  K_s = f(() => Ne({})),
  ie = f(() =>
    pt([
      u({
        type: x("image"),
        source: u({
          type: x("base64"),
          media_type: j(["image/jpeg", "image/png", "image/gif", "image/webp"]),
          data: o(),
        }),
      }),
      u({
        type: x("document"),
        source: u({ type: x("base64"), media_type: x("application/pdf"), data: o() }),
      }),
    ]),
  );
var V_s = f(() =>
    u({
      content: o().describe(`Rendered event envelopes, or "${W7e}"`),
      eventCount: T().int().describe("Number of events delivered in this result"),
      remainingWakeCount: T()
        .int()
        .describe("Wake events still queued after this chunk; they follow in the next delivery"),
      media: I(I(ie()))
        .optional()
        .describe(
          "Each delivered event's images and documents, 1:1 with the events. Absent when none has any",
        ),
      toolsUsed: I(o()).optional(),
      ...{},
      provenance: I(
        u({ authority: j(lbt), senderId: o().optional(), senderText: o().optional() }).nullable(),
      ).optional(),
      declared: I(ICl().nullable()).optional(),
      rows: I(o().nullable()).optional(),
    }),
  ),
  QWd = Cn({
    registryToolId: "a0b1dc01-4837-5be1-b545-3b6e0c621b82",
    name: Tr,
    searchHint: "wait for and receive queued harness events",
    backgrounding: "never",
    maxResultSizeChars: 200000,
    persistenceThresholdCeiling: 200000,
    skipAggregateToolResultBudget: !0,
    get inputSchema() {
      return K_s();
    },
    get outputSchema() {
      return V_s();
    },
    isEnabled() {
      return NA();
    },
    isConcurrencySafe() {
      return !0;
    },
    isReadOnly() {
      return !0;
    },
    async description() {
      return "Wait for pending harness events";
    },
    async prompt() {
      let e = l2i(sL()),
        n = s.CLAUDE_CODE_QUEUED_NOTIFICATIONS_BY_POLL ? Bwd() : "",
        r =
          e === void 0 || n === ""
            ? e
            : `${e}

${n}`;
      if (pe()) {
        let { isReplSpliceWaitEnabled: g } = import.meta.require("/$bunfs/root/chunk-t8qefw75.js"),
          _ = _Cr() ? DCl() : void 0,
          O =
            r === void 0 || _ === void 0
              ? (r ?? _)
              : `${r}

${_}`;
        if (g() && O === void 0) return zwd();
        return Toi(g() ? jwd() : Eoi, Wwd(), O, _ === void 0 ? void 0 : Gwd());
      }
      return r === void 0 ? Kwd : Toi(Eoi, void 0, r);
    },
    isTransparentWrapper() {
      return pe() && h_();
    },
    mapToolResultToToolResultBlockParam(e, n) {
      return { tool_use_id: n, type: "tool_result", content: ubt(e.content, e.media) };
    },
    stripForStorage(e) {
      return e;
    },
    renderToolUseMessage() {
      return "";
    },
    extractSearchText() {
      return "";
    },
    create(e) {
      let {
        agentId: n,
        messageQueue: r,
        toolState: g,
        taskRegistry: _,
        unlayeredPermissions: O,
      } = e;
      return {
        async call(L, D) {
          let { signal: i, parentMessage: M, onProgress: y } = D,
            E =
              pe() &&
              h_() &&
              n !== void 0 &&
              gnn({ agentId: n, agentContext: e.agentContext, teammateContext: e.teammateContext })
                ? n
                : void 0;
          if (n !== void 0 && E === void 0)
            throw new A(
              pe() && h_()
                ? `${Tr} isn't available here and isn't needed: each ${fr} call you make here waits for its script to finish and returns the result.`
                : "Poll is available on the main thread only",
              "Poll refused for this agent",
            );
          let C = E ?? Sv,
            z = r,
            N = D.sameTurnEndRequested === !0;
          if (N || !z.tryBeginPollCall(E)) {
            if ((J(N ? "turn_end_requested" : "duplicate_call", 0, 0), pe() && h_()))
              return { data: { content: W7e, eventCount: 0, remainingWakeCount: 0 }, hideRow: !0 };
            return { data: { content: W7e, eventCount: 0, remainingWakeCount: 0 } };
          }
          let W = pe() && h_(),
            K =
              pe() &&
              import.meta.require("/$bunfs/root/chunk-t8qefw75.js").isReplSpliceWaitEnabled(),
            a;
          try {
            let v = pe()
              ? import.meta
                  .require("/$bunfs/root/chunk-sxxzg3nx.js")
                  .getReplSessions({ toolState: g })
              : void 0;
            if (pe() && W && Cl() && v !== void 0 && y !== void 0 && !K) {
              let d = ({ startedAt: m, tick: w }) =>
                y({ type: "progress", toolUseID: w.toolUseId, data: { ...w, scriptStartedAt: m } });
              for (let m of v.ticks(C)) d(m);
              a = v.onTick(C, d);
            }
            let H = Date.now(),
              F = await q_s(z, i, v, {
                messages: e.messages,
                ...le({
                  ingress: R$n(),
                  permissionMode: O().mode,
                  cacheTtlMs: E === void 0 ? aee() : null,
                  ...(pe()
                    ? {
                        codeModeExperiment: W,
                        besideReplCall: [
                          M,
                          ...(D.sameTurnToolUses ?? []).filter(
                            (d) => d.message.id === M?.message.id,
                          ),
                        ].some(
                          (d) =>
                            Array.isArray(d?.message.content) &&
                            d.message.content.some((m) => m.type === "tool_use" && hs(m.name)),
                        ),
                        printInputClosed: gX(),
                        selfArmed: $td(),
                      }
                    : {}),
                }),
                ...(E !== void 0 && {
                  ownWorkOnly: !0,
                  inputClosed: !1,
                  idleWaitMs: void 0,
                  agentId: E,
                }),
                liveTasks:
                  pe() && W
                    ? () =>
                        Object.values(_.all())
                          .filter((d) => se(d) && (E === void 0 || ae(d, E)))
                          .map((d) => d.description)
                    : () => [],
                ...(pe() && {
                  deliveryTurn: e.deliveryTurn,
                  onNoDelivered: (d) => ohr({ toolState: g }, d),
                }),
              }),
              { endReason: h, ...b } = F;
            if (
              (J(h, Date.now() - H, h === "delivered" ? b.data.eventCount : 0),
              pe() && K && v !== void 0)
            ) {
              if (b.data.eventCount > 0) v.takeUnwaited(C);
              else if (h === "queued_input_for_turn_end") {
                let d = new Set(v.pending(C).map((m) => m.id));
                if (d.size > 0) v.takeUnwaited(C, d), v.noteStatusLine(C);
              }
            }
            if (
              pe() &&
              W &&
              h === "queued_input_for_turn_end" &&
              v?.outstanding(C) === 0 &&
              D.sameTurnToolUses?.length === 0 &&
              z.peek((d) => d.endsIdleTurn === !0 && Fl(d)) !== void 0
            )
              return { ...b, hideRow: !0, mcpMeta: OTn };
            return pe() && W && b.data.eventCount === 0 ? { ...b, hideRow: !0 } : b;
          } finally {
            if (pe()) a?.();
            z.endPollCall(E);
          }
        },
      };
    },
  });
function se(e) {
  return (
    !ns(e.status) &&
    e.type !== "in_process_teammate" &&
    !fGe(e) &&
    !hj(e) &&
    !(e.type === "local_bash" && e.isBackgrounded === !1) &&
    !(pe() && xrt(e))
  );
}
function ae(e, n) {
  return (
    (e.type === "local_agent" || e.type === "local_workflow" ? e.ownerAgentId : dHe(e)) === n ||
    (e.type === "local_agent" && e.askers?.includes(n) === !0)
  );
}
function X(e) {
  return Math.min(e ?? Y2, Y2) - sxn;
}
function le(e) {
  let { ingress: n, permissionMode: r, cacheTtlMs: g } = e;
  return {
    ownWorkOnly:
      n === "evals" ||
      (pe() &&
        e.codeModeExperiment &&
        (n === "terminal" || (n === "host" && r !== "auto") || e.besideReplCall)),
    inputClosed: pe() && e.codeModeExperiment && e.printInputClosed,
    waitMs: (g ?? Y2) - sxn,
    idleWaitMs: pe() && e.codeModeExperiment && e.selfArmed ? X(g) : void 0,
  };
}
async function q_s(e, n, r, g) {
  let {
      ownWorkOnly: _,
      inputClosed: O,
      liveTasks: L,
      waitMs: D,
      idleWaitMs: i,
      agentId: M,
      yieldWait: y,
    } = g,
    E = M ?? Sv;
  if (pe()) r?.takeStatusLineGiven(E);
  let C = Date.now(),
    z = () =>
      (_ || (O && e.pollEventAdmissionsPending() === 0)) &&
      (pe() && r !== void 0 ? r.outstanding(E) === 0 : !0) &&
      L().length === 0,
    N = Math.min(D, X(null));
  function W() {
    return pe() && r !== void 0 && r.ledger(Sv).length > 0 && Date.now() - C < N;
  }
  function K() {
    return q(e, W(), M, (a) => a.endedAWait === !0 && Date.now() - C < N);
  }
  for (;;) {
    if (n.aborted) return k("aborted");
    let { commands: a, remainingWakeCount: v } = e.drainPollEventChunk(M);
    if (a.length > 0) {
      let m = a.map(dbt),
        w = fxn(a);
      c("poll_event_delivery"), Wlt(a), ike(a, "poll-call");
      let U = Vqn(a, g.messages?.() ?? []),
        S = {
          content: Qxe(m, v, U),
          eventCount: a.length,
          remainingWakeCount: v,
          ...(U.length > 0 && { toolsUsed: U }),
          ...(a.some((R) => R.pollEvent?.media !== void 0) && {
            media: a.map((R) => R.pollEvent?.media ?? []),
          }),
          provenance: a.map((R) => R.pollEvent?.provenance ?? null),
          ...(w !== void 0 && { declared: w }),
          ...pxn(a),
        };
      if (pe()) {
        let R = CZe(a),
          {
            clearPollEventFollowing: B,
            endTurnKeysOf: ee,
            pollEventFollowingOf: ne,
            reportsNoInTurn: te,
          } = import.meta.require("/$bunfs/root/chunk-vgc773g2.js"),
          Q = g.deliveryTurn?.(),
          { messages: oe, contextLayers: G } = ne(a, Q),
          V = ee(a, Q?.chainId);
        if (Q?.chainId !== void 0 && te(a, Q.chainId)) g.onNoDelivered?.(Q.chainId);
        B(a);
        let Z = [...R, ...oe];
        return {
          data: S,
          endReason: a.every((Y) => Y.pollEvent?.kind === Nse)
            ? "status_work_running"
            : "delivered",
          ...Btd(a),
          ...(Z.length > 0 && { newMessages: Z }),
          ...(G.length > 0 && { contextLayers: G }),
          ...(V !== void 0 && { mcpMeta: V }),
          ...(import.meta.require("/$bunfs/root/chunk-yj6ezgkz.js").clientsDrawScriptCalls() &&
            a.every(
              (Y) =>
                (Y.pollEvent?.kind === rT || Y.pollEvent?.kind === Nse) &&
                Y.pollEvent?.keepsRow !== !0,
            ) && { hideRow: !0 }),
        };
      }
      return { data: S, endReason: "delivered" };
    }
    if (K()) {
      if (q(e, !0, M)) return k("queued_input", y?.whatArrived());
      for (let m of e.getCommandQueue()) if (Fl(m) && Uxi(m)) m.endedAWait = !0;
      return k("queued_input_for_turn_end", y?.whatArrived());
    }
    if (y?.scheduledFireDue()) return k("scheduled_fire_due", yUr);
    if (y?.ownMessageArrived()) return k("own_message", gUr);
    if (y?.messageForTurnEnd !== void 0 && (await y.messageForTurnEnd()))
      return k("teammate_message", aql);
    if (z())
      return O && !_
        ? {
            data: { content: vLa(), eventCount: 0, remainingWakeCount: 0 },
            endReason: "nothing_to_wait_for_input_closed",
          }
        : k("nothing_to_wait_for", y && nql);
    let H = Date.now() - C,
      F = pe() && r !== void 0 ? r.ledger(E) : [],
      h = F.length > 0 ? [] : L(),
      b = y?.limitMs() ?? D;
    if (H >= b) {
      if (y !== void 0 && h.length > 0)
        return {
          data: {
            content: `nothing has reported yet; ${h.length} background ${P(h.length, "task")} still running. Call ${DC} again to keep waiting.`,
            eventCount: 0,
            remainingWakeCount: 0,
          },
          endReason: "status_work_running",
        };
      if (pe() && F.length > 0) {
        import.meta.require("/$bunfs/root/chunk-rtv33q13.js").enqueueReplStatus(e, F, M),
          r?.noteStatusLine(E);
        continue;
      }
      if (pe() && h.length > 0)
        return {
          data: {
            content: `No events yet \u2014 ${h.length} background ${P(h.length, "task")} still running: ${h.map((m) => Ltd(m)).join("; ")}. Poll again to keep waiting.`,
            eventCount: 0,
            remainingWakeCount: 0,
          },
          endReason: "status_work_running",
        };
    }
    let d = F.length === 0 && h.length === 0;
    if (d && i !== void 0 && H >= i) return k("wait_limit_nothing_running");
    await new Promise((m) => {
      let w = Math.min(d ? (i ?? 1 / 0) : b, q(e, !1, M) ? N : 1 / 0),
        U =
          w !== 1 / 0
            ? setTimeout(S, Math.min(Math.max(0, w - H), y === void 0 ? 1 / 0 : re))
            : void 0;
      function S() {
        if (U !== void 0) clearTimeout(U);
        R(), B(), n.removeEventListener("abort", S), m();
      }
      let R = e.subscribe(S),
        B = pe() && r !== void 0 ? r.onOutstandingChange(S) : () => {};
      if ((n.addEventListener("abort", S), n.aborted || K() || z())) S();
    });
  }
}
function q(e, n, r, g) {
  if (r !== void 0)
    return (
      !e.isMidTurnFoldSuspended() &&
      SJ(e.getCommandsByMaxPriority("next"), { isMainThread: !1, currentAgentId: r }).length > 0
    );
  let _ = e.isMidTurnFoldSuspended(),
    O = n && !_,
    L = e
      .getCommandsByMaxPriority("next")
      .findIndex((i) => i.drainOnly === !0 && i.waitsOutStop !== !0),
    D = new Set(
      L < 0
        ? []
        : e
            .getCommandsByMaxPriority("next")
            .slice(L)
            .filter((i) => i.drainOnly === !0 || i.mode === "prompt"),
    );
  return (
    e.peek(
      (i) =>
        Fl(i) &&
        !(!_ && g?.(i) === !0) &&
        !(
          O &&
          (i.priority === "later" ||
            (i.priority !== "now" && (i.mode === "bash" || (Sde(i) && !ml()))) ||
            D.has(i)) &&
          i.mode !== "poll-event"
        ),
    ) !== void 0 ||
    (_
      ? !jt() && e.peek(K8) !== void 0
      : SJ(e.getCommandsByMaxPriority("next"), { isMainThread: !0, currentAgentId: void 0 }).some(
          (i) => !D.has(i) && i.screeningPending !== !0 && i.mode !== "bash",
        ))
  );
}
function k(e, n = W7e) {
  return { data: { content: n, eventCount: 0, remainingWakeCount: 0 }, endReason: e };
}
function J(e, n, r) {
  l("tengu_poll_call_end", { reason: p(e), waitedMs: n, deliveredEventCount: r });
}
export { K_s, V_s, QWd, q_s };
