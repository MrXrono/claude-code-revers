// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, Tf, M, ce, I, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { xd } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { zd, O0a, _do, Sdo } from "/$bunfs/root/chunk-4c2bzs43.js";
import { Gon, pW } from "/$bunfs/root/chunk-d7efc7v9.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { wt, fm } from "/$bunfs/root/chunk-e94tej22.js";
import { Yce, u2e, Fb, YCa } from "/$bunfs/root/chunk-51v8sggp.js";
import { Uc } from "/$bunfs/root/chunk-472q6bep.js";
import { N3e, K0t } from "/$bunfs/root/chunk-z85gxw0w.js";
import { H_ } from "/$bunfs/root/chunk-80fdvzwc.js";
import { PHe } from "/$bunfs/root/chunk-b1mykdmq.js";
import { dp, go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Ss } from "/$bunfs/root/chunk-b2bdezrg.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
var W = "tengu_rc_thread_reply_gate";
function kys() {
  return S(W, !0);
}
var z = "tengu_candid_wren",
  sWd = 5000,
  iWd = 1000,
  P = go(zd, "no_reply_needed"),
  H = "rc_owner",
  A = 4,
  C = 64,
  B = f(() => {
    let n = o().min(1).max(256),
      e = o().trim().min(1).max(4096),
      t = Tf().min(0).max(A);
    return u({
      terminal_tools: I(n).min(1).max(C),
      ask_text: e,
      max_asks_after_person: t,
      max_asks_after_server_event: t,
      max_asks_after_own_task: t.optional(),
      skip_while_worker_out: M().optional(),
      max_asks_after_error: t.optional(),
      ask_texts_after_error: Te(n, e)
        .refine((r) => Object.keys(r).length <= C)
        .optional(),
      skip_retry_while_server_down: M().optional(),
      status_nudge: ce().optional(),
      prompt_reminder: ce().optional(),
    });
  }),
  Y = 60,
  F = f(() =>
    u({
      seconds: Tf().min(1).max(86400),
      visible_tools: I(o().min(1).max(128)).min(1).max(32),
      text: o().trim().min(1).max(2048),
    }),
  ),
  K = f(() => o().trim().min(1).max(2048));
function ICi(n) {
  let e = B().safeParse(tt(n, !1));
  if (!e.success)
    return {
      invalidField: (e.error.issues[0]?.path ?? [])
        .filter((d, s) => s === 0 || typeof d === "number")
        .join("."),
    };
  let t = F().safeParse(e.data.status_nudge),
    r = K().safeParse(e.data.prompt_reminder);
  return {
    policy: {
      terminalTools: e.data.terminal_tools,
      askText: e.data.ask_text,
      maxAsksAfterPerson: e.data.max_asks_after_person,
      maxAsksAfterServerEvent: e.data.max_asks_after_server_event,
      ...(e.data.max_asks_after_own_task !== void 0 && {
        maxAsksAfterOwnTask: e.data.max_asks_after_own_task,
      }),
      ...(e.data.skip_while_worker_out !== void 0 && {
        skipWhileWorkerOut: e.data.skip_while_worker_out,
      }),
      ...(e.data.max_asks_after_error !== void 0 && {
        maxAsksAfterError: e.data.max_asks_after_error,
      }),
      ...(e.data.ask_texts_after_error !== void 0 && {
        askTextsAfterError: new Map(Object.entries(e.data.ask_texts_after_error)),
      }),
      ...(e.data.skip_retry_while_server_down !== void 0 && {
        skipRetryWhileServerDown: e.data.skip_retry_while_server_down,
      }),
      ...(t.success && {
        statusNudge: {
          seconds: Math.max(Y, t.data.seconds),
          visibleTools: t.data.visible_tools,
          text: t.data.text,
        },
      }),
      ...(r.success && { promptReminder: r.data }),
    },
    unreadBlocks: [
      ...(e.data.status_nudge !== void 0 && !t.success ? ["status_nudge"] : []),
      ...(e.data.prompt_reminder !== void 0 && !r.success ? ["prompt_reminder"] : []),
    ],
  };
}
function MCi(n, e) {
  let t =
    "longerThan" in e
      ? `its text is over the limit of ${e.longerThan} characters`
      : e.invalidField === ""
        ? "it is not a JSON object"
        : `its ${e.invalidField} is missing or invalid`;
  return `ignoring ${n}: ${t}, so Claude will not be re-prompted when a turn ends without a reply tool call`;
}
var J = [wt, fm, Uc],
  V = new Set(["max_tokens", "model_context_window_exceeded", "pause_turn", "refusal"]);
function vys(n) {
  let e = n.mcp.clients.find((t) => t.name === zd);
  return e !== void 0 && e.type === "connected" && xd(e.config);
}
async function aWd(n, e, t) {
  if (!kys()) return;
  let r = performance.now(),
    d = await ue(
      n.then(() => !0),
      t,
    );
  l("tengu_bridge_projects_mount_wait", {
    waited_ms: Math.round(performance.now() - r),
    settled: d === !0,
    connected: vys(e()),
  });
}
function DCi(n) {
  let e = Fb(n).decider,
    t = e === null ? void 0 : n[e.index];
  if (e === null || t === void 0) return !1;
  return (g(t)?.startsWith(Gon) === !0 || L(t)) && !k(n.slice(e.index + 1), Sdo).answered;
}
function lWd(n, e, t, r) {
  let d = Fb(n).decider,
    s = 0,
    i = d;
  while (i !== null) {
    let c = n[i.index];
    if (g(c)?.startsWith(Gon) === !0) s++;
    else if (t.kind !== "policy" || c === void 0 || !pW(c)) break;
    i = Fb(n.slice(0, i.index)).decider;
  }
  let p = i === null ? void 0 : n[i.index],
    a = q(p, i),
    w = a === "person",
    E = X(t, p, a);
  if (s === 0 && E === 0)
    return (r?.({ verdict: "skip", why: "not_held", opener: a }), { kind: "skip" });
  let T = [...n.slice(d === null ? 0 : d.index + 1), ...e];
  if (!T.some(G))
    return (r?.({ verdict: "skip", why: "no_completion", opener: a }), { kind: "skip" });
  let R = [...n.slice(i === null ? 0 : i.index + 1), ...e],
    m = t.kind === "policy" ? R : T,
    O =
      t.kind === "remote_control" &&
      (R.some(
        (c) =>
          c.type === "assistant" &&
          c.message.content.some((N) => N.type === "tool_use" && t.workOutFrom.has(N.id)),
      ) ||
        S(z, !1) === !0),
    {
      answered: j,
      noReplyOnly: D,
      erroredTerminalTool: b,
      firstErroredAt: v,
    } = k(m, t.kind === "policy" ? t.policy.terminalTools : O ? Sdo : O0a);
  if (j)
    return (
      r?.({ verdict: "answered", opener: a }), { kind: "answered", noReplyOnly: D, personOpened: w }
    );
  if (t.kind === "policy" && t.replMode === !0)
    return (r?.({ verdict: "skip", why: "repl_mode", opener: a }), { kind: "skip" });
  if (
    t.kind === "policy" &&
    (H_(e)?.isApiErrorMessage === !0 || V.has(T.findLast(G)?.message.stop_reason ?? null))
  )
    return (r?.({ verdict: "skip", why: "unclean_stop", opener: a }), { kind: "skip" });
  if (
    t.kind === "policy" &&
    t.policy.skipWhileWorkerOut === !0 &&
    t.coordinatorMode === !0 &&
    t.workerStillRunning === !0 &&
    (a === "own_task" || (i !== null && k(m, J).answered))
  )
    return (r?.({ verdict: "skip", why: "worker_out", opener: a }), { kind: "skip" });
  let _ = b !== void 0 ? "reply_errored" : "silent_turn",
    y =
      t.kind === "policy" && t.policy.maxAsksAfterError !== void 0 && v !== void 0
        ? {
            used: U(m.slice(v + 1), (c) => g(c)?.startsWith(Gon) === !0),
            cap: t.policy.maxAsksAfterError,
            cap_of: "after_error",
          }
        : { used: s, cap: E, cap_of: "opener" },
    h = y.used >= y.cap ? y : s >= A ? { used: s, cap: A, cap_of: "turn" } : void 0;
  if (h !== void 0 && s === 0)
    return (r?.({ verdict: "skip", why: "no_ask_after_error", opener: a }), { kind: "skip" });
  if (h !== void 0)
    return (
      r?.({ verdict: "still_silent", reason: _, opener: a, ...h }),
      { kind: "still_silent", reason: _, personOpened: w }
    );
  r?.({ verdict: "bounce", reason: _, opener: a, ...y });
  let x = t.kind === "remote_control" && _ === "silent_turn" && k(m, _do).answered;
  return {
    kind: "bounce",
    reason: _,
    text: `${Gon} ${Z(t, b, O, x)}`,
    personOpened: w,
    ...(x && { afterChecklist: x }),
  };
}
function X(n, e, t) {
  switch (n.kind) {
    case "remote_control":
      return e !== void 0 && L(e) ? 1 : 0;
    case "policy":
      switch (t) {
        case "person":
          return n.policy.maxAsksAfterPerson;
        case "own_task":
          return n.policy.maxAsksAfterOwnTask ?? n.policy.maxAsksAfterServerEvent;
        case "other":
          return n.policy.maxAsksAfterServerEvent;
      }
  }
}
function q(n, e) {
  if (n !== void 0 && (e?.userDriven === !0 || e?.joinedByPlugin?.wasUserDriven === !0 || YCa(n)))
    return "person";
  return u2e(e?.origin, n?.type === "user" ? n[Yce] : void 0) ? "own_task" : "other";
}
function dWd(n, e, t) {
  let r = t.filter((s) => s.type === "failed" || s.type === "needs-auth" || s.type === "disabled"),
    d = e.filter((s) => n.terminalTools.some((i) => mt(s, i)));
  return d.length > 0 && d.every((s) => s.isMcp === !0 && r.some((i) => dp(s, i.name)));
}
function Z(n, e, t, r) {
  switch (n.kind) {
    case "remote_control":
      return e !== void 0
        ? `Your \`${e}\` call this turn returned an error, so it did not reach the project thread. Call \`${n.toolNames.reply}\` again with what the thread should see, or \`${P}\` if no reply is warranted.`
        : `Your last turn ended without a reply to the project thread: plain text is not delivered there${r ? ", and a checklist is not a reply" : ""}. Call \`${n.toolNames.reply}\` now with what the thread should see, ${t ? `\`${n.toolNames.status}\` if you dispatched work that reports back later, ` : ""}or \`${P}\` if no reply is warranted.`;
    case "policy":
      return (e !== void 0 ? n.policy.askTextsAfterError?.get(e) : void 0) ?? n.policy.askText;
  }
}
function G(n) {
  return n.type === "assistant" && n.message.model !== Ss;
}
function g(n) {
  return n?.type === "user" && n.isMeta === !0 && typeof n.message.content === "string"
    ? n.message.content
    : void 0;
}
function L(n) {
  if (YCa(n)) return !0;
  if (n.type !== "user") return !1;
  let e = n.message.content,
    t = typeof e === "string" ? e : e[0]?.type === "text" ? e[0].text : void 0;
  if (t === void 0) return !1;
  let r = N3e(t);
  return r !== null && K0t(r) && r.data.sender_kind === H;
}
function k(n, e) {
  let t = new Set();
  for (let i of n) {
    if (i.type !== "user" || !Array.isArray(i.message.content)) continue;
    for (let p of i.message.content)
      if (p.type === "tool_result" && p.is_error === !0) t.add(p.tool_use_id);
  }
  let r = !1,
    d,
    s;
  for (let [i, p] of n.entries()) {
    if (p.type !== "assistant") continue;
    for (let a of p.message.content) {
      if (a.type !== "tool_use" || !e.includes(a.name)) continue;
      if (t.has(a.id)) {
        (d = a.name), (s ??= i);
        continue;
      }
      if (!a.name.endsWith(PHe))
        return {
          answered: !0,
          noReplyOnly: !1,
          erroredTerminalTool: void 0,
          firstErroredAt: void 0,
        };
      r = !0;
    }
  }
  return {
    answered: r,
    noReplyOnly: r,
    erroredTerminalTool: r ? void 0 : d,
    firstErroredAt: r ? void 0 : s,
  };
}
export { kys, sWd, iWd, ICi, MCi, vys, aWd, DCi, lWd, dWd };
