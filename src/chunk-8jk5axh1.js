// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sr } from "/$bunfs/root/chunk-cvwep0y9.js";
import { nY } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ZZl } from "/$bunfs/root/chunk-js1t4nw2.js";
import { l$e } from "/$bunfs/root/chunk-47fzd4y3.js";
import { Dn } from "/$bunfs/root/chunk-vtkgx540.js";
import { gVi, aMt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { cu } from "/$bunfs/root/chunk-g094wmcq.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
function $Gn(e, t, s) {
  return () => {
    if (s?.aborted === !0) return;
    let n = t();
    return e.getCommandQueueSnapshot().some(u) ||
      e.someSubmissionInFlight((o) => m(o, n)) ||
      (s === void 0
        ? e.getInFlightDrainBatchStanding() !== "appended" &&
          e.someInFlightDrainCommand((o) => m(o, n))
        : e.getInFlightDrainBatchStanding() === "passed-over" && e.someInFlightDrainCommand(u))
      ? void 0
      : n;
  };
}
function m(e, t) {
  return u(e) && (e.uuid === void 0 || t.findLast((s) => s.uuid === e.uuid) === void 0);
}
function u(e) {
  if (!cu(e)) return !1;
  switch (e.mode) {
    case "task-notification":
      return !1;
    case "poll-event": {
      let t = e.pollEvent?.provenance?.authority;
      return (
        t !== void 0 && t !== "peer-agent" && t !== "world-event" && !l$e(e.pollEvent?.provenance)
      );
    }
    case "prompt":
    case "bash":
      return ZZl(e);
    case "orphaned-permission":
      return !0;
  }
  return !0;
}
var p = () => {};
function ahr(e, t, s) {
  let n = () => {
      let i = t.get(e);
      return Dn(i) ? i : void 0;
    },
    o = () => n()?.status === "running",
    r = () => g(n(), s);
  return {
    turn: {
      agentId: e,
      guard: {
        get isActive() {
          return o();
        },
        get isRunning() {
          return o();
        },
        isDispatchingForModel: !1,
        subscribe: () => p,
      },
      get abortController() {
        return n()?.abortController ?? null;
      },
      readEvidence: () => ({
        isHeldByDialog: !1,
        isToolCallStarting: (t.getTranscript(e)?.inProgressToolUseIDs.size ?? 0) > 0,
        isCompacting: !1,
        isAskUp: !1,
        isMainRequestAnnounced: !1,
      }),
      interruptForSubmit: void 0,
      endsUnmovableShells: !1,
    },
    messageQueue: {
      getCommandQueueSnapshot: r,
      getCommandQueue: r,
      subscribe: () => p,
      isFoldInFlight: () => !1,
      isMidTurnFoldSuspended: () => !1,
      promoteToNow: () => !1,
      demoteFromNow: () => !1,
    },
    transcript: { getSnapshot: () => l(t.getTranscript(e)?.messages ?? [], g(n())) },
  };
}
function g(e, t) {
  if (e === void 0) return [];
  let s = [];
  for (let n of e.pendingMessages) {
    let o = t !== void 0 ? t.get(n) : n.origin?.kind === "human" ? n.shownAs : void 0;
    if (o !== void 0)
      s.push({ value: n.text, mode: "prompt", uuid: o, agentId: Sr(e.agentId), origin: n.origin });
  }
  return s;
}
function l(e, t) {
  if (t.length === 0) return e;
  let s = new Set(t.map((n) => n.uuid));
  return e.filter((n) => !s.has(n.uuid));
}
var f = new Ue(() => new Map());
function lhr(e, t, s) {
  if (!aMt()) return !0;
  let n = nY(gVi),
    o = typeof n === "number" && n >= 1 ? n : 50,
    r = f.of(e),
    i = [t, s].sort().join(" ");
  for (let a of r.keys()) if (t !== s && a !== i && a.includes(s)) r.delete(a);
  let d = (r.get(i) ?? 0) + 1;
  return (r.set(i, d), t === void 0 || d <= o);
}
export { $Gn, ahr, lhr };
