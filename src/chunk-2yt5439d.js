// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, ce, x, j, Te, u, Fn, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { w, p, Ik } from "/$bunfs/root/chunk-8q86f8bc.js";
import { cce } from "/$bunfs/root/chunk-gtvpf8q6.js";
import { a6t } from "/$bunfs/root/chunk-g9z5rq5x.js";
import { i6e, ePo, wWi } from "/$bunfs/root/chunk-me5ss86f.js";
import { iwe } from "/$bunfs/root/chunk-pmpqrf6z.js";
import { OTr } from "/$bunfs/root/chunk-4gmvx4g2.js";
import { _jr, oAn } from "/$bunfs/root/chunk-864bqnpc.js";
import { FYe, xse, zGe } from "/$bunfs/root/chunk-ww2n23v7.js";
import { iIn } from "/$bunfs/root/chunk-npy2k0zt.js";
import { A9e } from "/$bunfs/root/chunk-x7z8903y.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var Qxo = "Mcp-Name",
  F = 250,
  ue = 30000,
  le = 2000,
  V = 5,
  fe = f(() => u({ reason: j(["response_too_large", "sse_line_too_large"]) })),
  W = 16,
  pe = _jr([
    "taskId",
    "status",
    "statusMessage",
    "createdAt",
    "lastUpdatedAt",
    "ttlMs",
    "pollIntervalMs",
    "inputRequests",
    "method",
    "params",
    "result",
    "error",
    "code",
    "message",
  ]),
  v = f(() =>
    Fn({
      taskId: o().min(1).max(FYe).regex(xse),
      status: j(["working", "input_required", "completed", "failed", "cancelled"]),
      statusMessage: o()
        .nullish()
        .transform((e) => e ?? void 0)
        .optional(),
      createdAt: o()
        .nullish()
        .transform((e) => e ?? void 0)
        .optional(),
      lastUpdatedAt: o()
        .nullish()
        .transform((e) => e ?? void 0)
        .optional(),
      ttlMs: T()
        .nullish()
        .transform((e) => e ?? void 0)
        .optional(),
      pollIntervalMs: T()
        .nullish()
        .transform((e) => e ?? void 0)
        .optional(),
    }),
  ),
  _Wi = f(() => v().extend({ resultType: x("task") })),
  Zxo = "com.anthropic/agent-task",
  me = 20000,
  ke = 64,
  B = 128,
  ge = f(() =>
    Fn({
      sessionId: o()
        .max(B)
        .regex(xse)
        .nullish()
        .transform((e) => e ?? void 0)
        .optional(),
      modelImmediateResponse: o()
        .max(me)
        .nullish()
        .transform((e) => e ?? void 0)
        .optional(),
      taskId: o()
        .max(FYe)
        .regex(xse)
        .nullish()
        .transform((e) => e ?? void 0)
        .optional(),
      merged: M()
        .nullish()
        .transform((e) => e ?? void 0)
        .optional(),
      stillRunning: M()
        .nullish()
        .transform((e) => e ?? void 0)
        .optional(),
      kind: o()
        .max(ke)
        .regex(xse)
        .nullish()
        .transform((e) => e ?? void 0)
        .optional(),
    }),
  );
function $2d(e) {
  let r = RTr(e);
  if (r === void 0) return;
  let a = {
    ...(r.sessionId !== void 0 && { sessionId: r.sessionId }),
    ...(r.taskId !== void 0 && { taskId: r.taskId }),
    ...(r.kind !== void 0 && { kind: r.kind }),
    ...(r.merged !== void 0 && { merged: r.merged }),
  };
  return Object.keys(a).length > 0 ? { [Zxo]: a } : void 0;
}
function RTr(e) {
  if (!De(e)) return;
  let r = e[Zxo];
  if (r === void 0) return;
  let a = ge().safeParse(r);
  return a.success ? a.data : void 0;
}
var he = f(() =>
    Fn({
      method: o().min(1).max(B).regex(xse),
      params: Te(o(), ce())
        .nullish()
        .transform((e) => e ?? void 0)
        .optional(),
    }),
  ),
  xTr = f(() =>
    jo("status", [
      v().extend({ status: x("working") }),
      v().extend({
        status: x("input_required"),
        inputRequests: Te(o().min(1).max(512), he())
          .nullish()
          .transform((e) => e ?? {}),
      }),
      v().extend({
        status: x("completed"),
        result: Te(o(), ce())
          .nullish()
          .transform((e) => e ?? {}),
      }),
      v().extend({
        status: x("failed"),
        error: Fn({
          code: T()
            .nullish()
            .transform((e) => e ?? void 0)
            .optional(),
          message: o()
            .nullish()
            .transform((e) => e ?? void 0)
            .optional(),
          data: ce().optional(),
        })
          .nullish()
          .transform((e) => e ?? {}),
      }),
      v().extend({ status: x("cancelled") }),
    ]),
  );
class pTl extends Error {
  constructor(e) {
    super(e);
    this.name = "TaskInputUnservableError";
  }
}
class mTl extends Error {
  constructor(e) {
    super(e);
    this.name = "TaskInputRefusedError";
  }
}
function oyn(e) {
  return Math.min(ue, Math.max(F, e ?? le));
}
function _e(e) {
  return (
    i6e(e) ||
    (e instanceof Error &&
      (e.name === "UnauthorizedError" || ("status" in e && typeof e.status === "number")))
  );
}
function PTr(e) {
  return e === -32601 || wWi(e);
}
var W1e = Symbol("TASK_DRIVE_QUIET_STOP");
async function SWi({
  task: e,
  request: r,
  signal: a,
  onStatus: Y,
  resolveInputRequest: Z,
  log: h,
  errorText: R = cce,
  isSignInRefusal: ee,
  answeredKeys: te,
  outstandingInputKeys: se,
  sizeRefusal: q = { seen: !1 },
  endsAtFirstFailedPoll: re,
  isAnswerTooLarge: ne,
  holdsProcess: ae,
  wake: O,
  pollerWait: L,
  onPollSent: oe,
  pollHeaders: ie,
  questions: d,
}) {
  let { taskId: l } = e,
    H = { [Qxo]: l },
    y = zGe(l),
    N = te ?? new Set(),
    Q = new Set(),
    D = new Map(),
    P = se ?? { served: new Set(), capLogged: !1 },
    K = oyn(e.pollIntervalMs),
    S,
    E = 0,
    I = 0,
    k = () => {
      if (a.reason === W1e) return;
      r("tasks/cancel", { taskId: l }, { headers: H, signal: AbortSignal.timeout(A9e) }).then(
        () => h?.(`task ${l}: cancel sent`),
        (i) => h?.(`task ${l}: cancel failed: ${R(i)}`),
      );
    },
    J = !0;
  e: for (;;) {
    if (J) J = !1;
    else {
      let s = S ?? K;
      S = void 0;
      let n = ae === !1,
        c = O ? AbortSignal.any([a, O.by.signal]) : a;
      if ((await (d?.sleep(s, c, { unref: n }) ?? G(s, c, { unref: n })), O?.by.signal.aborted))
        O.by = new AbortController();
    }
    if (L !== void 0) await L.untilPoll(a), L.polled();
    if (a.aborted)
      return (k(), { status: "error", error: { kind: "cancelled", message: "Task cancelled" } });
    let i;
    try {
      oe?.();
      let s = await r("tasks/get", { taskId: l }, { headers: { ...H, ...ie?.() }, signal: a }),
        n = xTr().safeParse(s);
      if (!n.success) {
        k();
        let c = n.error.issues.slice(0, 3),
          g = n.error.issues.map((m) => m.code);
        return {
          status: "error",
          error: {
            kind: "malformed",
            message: `the server's answer about the task was not one this client can read (${g.length === 1 ? "1 fault" : `${g.length} faults`}: ${C(g).sort().join(", ")}), so Claude Code asked the server to cancel it`,
            faults: {
              issuePath: Ik(c.map((m) => oAn(m.path, () => pe) || w("root"))),
              issueCode: Ik(c.map((m) => p(m.code))),
              input_type: Ik(
                c.map((m) => {
                  let b = m.path.reduce(
                    (_, t) => (typeof _ === "object" && _ !== null ? Reflect.get(_, t) : void 0),
                    s,
                  );
                  return p(b === null ? "null" : Array.isArray(b) ? "array" : typeof b);
                }),
              ),
              count: g.length,
            },
          },
        };
      }
      (i = n.data), (E = 0), (q.seen = !1);
    } catch (s) {
      if (a.aborted)
        return (k(), { status: "error", error: { kind: "cancelled", message: "Task cancelled" } });
      let n = i6e(s) && fe().safeParse(s.data).success;
      if (i6e(s) && !ePo(s.code) && !n)
        return {
          status: "error",
          error: {
            kind: "poll_failed",
            message: `tasks/get failed for task ${y}: ${s.message}`,
            code: s.code,
            data: s.data,
          },
        };
      let c = s instanceof Error && s.name === "HttpBodyOverflowError";
      if (c || (n && q.seen) || ne?.(s) === !0)
        return (
          h?.(
            `task ${l}: the answer was too large (${c ? "over this client's size cap" : n ? "refused by Anthropic's MCP proxy" : "the connection closed over the size cap"})`,
          ),
          k(),
          {
            status: "error",
            error: {
              kind: "answer_too_large",
              message:
                "The answer to a status request for the task was too large, so it was not read. The tool may have run: check whether it did before running it again, and when you run it again, ask for less data.",
              ...(!c && !n && { connectionClosed: !0 }),
            },
          }
        );
      q.seen ||= n;
      let g = await ee?.(s).catch(
        (b) => (
          h?.(`task ${l}: could not tell whether the server asks for a sign-in: ${R(b)}`), !1
        ),
      );
      if (a.aborted)
        return (k(), { status: "error", error: { kind: "cancelled", message: "Task cancelled" } });
      if (g === !0)
        return {
          status: "error",
          error: {
            kind: "poll_failed",
            message: `a poll of task ${y} was refused: ${R(s)}`,
            signInRefused: !0,
          },
        };
      E += 1;
      let m = re?.() === !0 ? 1 : V;
      if ((h?.(`task ${l}: poll failure ${E}/${m}: ${R(s)}`), E >= m)) {
        if (i6e(s) && s.code === iIn && L?.isInForce() !== !0)
          return (
            k(),
            {
              status: "error",
              error: {
                kind: "poll_failed",
                message: `tasks/get failed for task ${y}: ${s.message} Claude Code asked the server to cancel the task.`,
                code: s.code,
              },
            }
          );
        return {
          status: "error",
          error: {
            kind: "poll_failed",
            ...(_e(s)
              ? {
                  message: `${E} polls of task ${y} failed in a row, the last with an error answer: ${R(s)}`,
                  answered: !0,
                }
              : { message: `Lost contact with task ${y} after ${E} failed polls: ${R(s)}` }),
          },
        };
      }
      continue;
    }
    if ((Y?.(i), (K = oyn(i.pollIntervalMs ?? K)), i.status !== "input_required"))
      (I = 0), d?.takeOpen(), d?.updateHold([]), d?.set(void 0);
    switch (i.status) {
      case "working":
        continue;
      case "completed":
        return { status: "completed", result: i.result, serverElapsedMs: X(i) };
      case "failed":
        return {
          status: "error",
          error: {
            kind: "failed",
            message: i.error.message ?? i.statusMessage ?? "Task failed",
            code: i.error.code,
            data: i.error.data,
            serverElapsedMs: X(i),
          },
        };
      case "cancelled":
        return {
          status: "error",
          error: {
            kind: "cancelled",
            message: i.statusMessage ?? "Task was cancelled by the server",
            serverElapsedMs: X(i),
          },
        };
      case "input_required": {
        let s = Object.entries(i.inputRequests),
          n = s.filter(([, { method: t }]) => t === "elicitation/create").map(([t]) => t),
          c = n.length > 0 && n.every((t) => N.has(t));
        if (d?.takeOpen() && c) n.forEach((t) => N.delete(t));
        if (d?.updateHold(n)) {
          d.set("off_screen");
          continue;
        }
        let g = s.filter(([t]) => !N.has(t)),
          m = g.filter(([t]) => !Q.has(t));
        if (g.length > 0 && m.length === 0)
          return (
            k(),
            {
              status: "error",
              error: {
                kind: "unsupported_input",
                message: `Task ${y}: the server rejected the submitted answer to ${g.map(([t]) => t).join(", ")} and still requires input`,
              },
            }
          );
        let b = m.filter(([t]) => {
          if (P.served.has(t)) return !0;
          if (P.served.size >= W) {
            if (!P.capLogged)
              h?.(`task ${l}: reached ${W} distinct input-request keys; ignoring new keys`),
                (P.capLogged = !0);
            return !1;
          }
          return (P.served.add(t), !0);
        });
        if (b.length === 0) {
          let t = d?.graceLeftMs() ?? 0;
          if (c && t > 0) S = Math.min(K, oyn(t));
          d?.set(c && t <= 0 ? "off_screen" : void 0);
          continue;
        }
        let _ = {};
        for (let [t, U] of b) {
          if (a.aborted) break;
          let z;
          if (D.has(t)) z = D.get(t);
          else {
            if (n.includes(t)) d?.set("asking");
            try {
              z = await Z(t, U);
            } catch (A) {
              if (A instanceof pTl)
                return (
                  k(),
                  {
                    status: "error",
                    error: {
                      kind: "input_unservable",
                      message:
                        "the task asked the user a question that this session cannot show yet, so Claude Code asked the server to cancel it",
                    },
                  }
                );
              if (A instanceof mTl)
                return (
                  k(), { status: "error", error: { kind: "unsupported_input", message: A.message } }
                );
              throw A;
            }
            if (d && z === a6t) {
              d.putAside(t);
              continue e;
            }
            if (z === void 0) {
              k();
              let A = OTr.find((de) => de === U.method);
              return {
                status: "error",
                error: {
                  kind: "unsupported_input",
                  message:
                    A === void 0
                      ? "the task asked for input of a kind this client does not serve, so Claude Code asked the server to cancel it"
                      : `the task's request for input (${A}) was not one this client could serve, so Claude Code asked the server to cancel it`,
                },
              };
            }
            D.set(t, z);
          }
          _[t] = z;
        }
        if ((d?.set(void 0), a.aborted))
          return (
            k(), { status: "error", error: { kind: "cancelled", message: "Task cancelled" } }
          );
        try {
          await r("tasks/update", { taskId: l, inputResponses: _ }, { headers: H, signal: a }),
            (I = 0);
          for (let t of Object.keys(_)) N.add(t), D.delete(t);
          d?.answered(), h?.(`task ${l}: answered ${Object.keys(_).join(", ")}`);
        } catch (t) {
          if (a.aborted)
            return (
              k(), { status: "error", error: { kind: "cancelled", message: "Task cancelled" } }
            );
          if (i6e(t) && PTr(t.code))
            return {
              status: "error",
              error: {
                kind: "poll_failed",
                message: `tasks/update failed for task ${y}: ${t.message}`,
                code: t.code,
                data: t.data,
              },
            };
          if (i6e(t) && !ePo(t.code)) {
            for (let U of Object.keys(_)) Q.add(U);
            h?.(
              `task ${l}: tasks/update JSON-RPC error ${t.code} (${t instanceof Error ? t.message : String(t)}); re-polling for real state`,
            ),
              (S = F);
            continue;
          }
          if (((I += 1), h?.(`task ${l}: tasks/update failure ${I}/${V}: ${R(t)}`), I >= V))
            return {
              status: "error",
              error: {
                kind: "poll_failed",
                message: `Lost contact with task ${y} after ${I} failed tasks/update attempts: ${R(t)}`,
                phase: "update",
              },
            };
          S = F;
          continue;
        }
        S = F;
        continue;
      }
    }
  }
}
function X(e) {
  let r = iwe(e.lastUpdatedAt ?? "") - iwe(e.createdAt ?? "");
  return Number.isFinite(r) && r > 0 ? r : void 0;
}
export { Qxo, _Wi, Zxo, $2d, RTr, xTr, pTl, mTl, oyn, PTr, W1e, SWi };
