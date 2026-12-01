// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { j, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { mCi } from "/$bunfs/root/chunk-a5j1cese.js";
import { UU } from "/$bunfs/root/chunk-y81psww5.js";
import { lbl } from "/$bunfs/root/chunk-z2akfq16.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var Z = 2000,
  ee = 1e4,
  K = 2000,
  B7a = K,
  ne = "Sending this machine's settings \u2014 Esc cancels the message\u2026",
  te = (e) => `Still sending this machine's settings (${Math.round(e / 1000)} s)\u2026`,
  se =
    "That message was not sent; this machine's settings are still on their way to the cloud session, and your next message waits for them too.",
  re =
    "you stopped waiting for this machine's settings to reach the cloud session; they are still uploading, and a message sent now waits for them again",
  ie = "withdrawn before it was sent",
  oe = `this machine's settings were not sent (see above); send it again to run it ${lbl}`,
  ae =
    "this machine's settings may not have reached the cloud session (see above); send it again to run it anyway";
function j7a(
  e,
  {
    retire: n,
    noticeAfterMs: g = Z,
    progressEveryMs: V = ee,
    typedAheadGraceMs: C = K,
    now: i = Date.now,
  },
) {
  let P = (s) => e.failureAnsweredAtMs !== void 0 && s - e.failureAnsweredAtMs >= C,
    y = e.outcome();
  if (y !== void 0 && (T(y) === void 0 || P(i()))) {
    if (T(y) !== void 0)
      O(x(y) === "hold_unsure" ? "ungated_after_timeout" : "ungated_after_failure");
    return null;
  }
  let D = !1,
    R = 0,
    b,
    I = !1;
  e.completion.then(
    (s) => {
      if (T(s) !== void 0) e.failureAnsweredAtMs ??= i();
    },
    () => {},
  );
  let H = (s, o, r, F, U) => {
      let E = s === void 0 ? void 0 : T(s);
      if (E !== void 0 && (o || !P(r)))
        return (
          (e.failureAnsweredAtMs ??= i()),
          (D = !0),
          O(
            F
              ? "came_back_at_exit"
              : o
                ? "came_back_waited"
                : i() - (e.settledAtMs() ?? i()) < C
                  ? "came_back_early"
                  : "came_back_late",
          ),
          E
        );
      O(z(s, D ? "resent" : "unasked")), n();
      return;
    },
    Q = async (s) => {
      let o = i();
      await G(g, s);
      for (let r = !1; !s.aborted; r = !0)
        e.status.publish(r ? te(i() - o) : ne, "progress"), await G(V, s);
    },
    L = () => {
      if (((R += 1), b === void 0)) {
        let s = new AbortController();
        (b = s),
          e.completion.then(
            () => s.abort(),
            () => s.abort(),
          ),
          Q(s.signal);
      }
      return () => {
        if (((R -= 1), R === 0 && e.outcome() === void 0)) b?.abort(), (b = void 0);
      };
    },
    X = (s) => {
      let o = s.then((r) => (r ? L() : void 0));
      return () => void o.then((r) => r?.());
    };
  return async (s) => {
    let { released: o, withdrawn: r, exiting: F, final: U, decided: E } = s,
      M = i(),
      q = e.outcome();
    if (q !== void 0) {
      let A = H(q, !1, M, !1, !1);
      if (A !== void 0) S(0, "upload_failed", !1);
      return A;
    }
    let N = void 0,
      h = N !== void 0,
      w = () => i() - M,
      W = e.completion.then(
        (A) => ({ settled: A }),
        () => ({ settled: void 0 }),
      ),
      J = N === void 0 ? L() : X(N.passed),
      _ = await Promise.race([
        W,
        o.then(() => "released"),
        r.then(() => "withdrawn"),
        E.then(() => "decided"),
      ]);
    J();
    let B = _ === "released" && F();
    if (B) {
      if (
        ((_ = await Promise.race([W, r.then(() => "withdrawn"), E.then(() => "decided")])),
        typeof _ === "object" && !U())
      ) {
        S(w(), "upload_settled", h), O(z(_.settled, "handover")), n();
        return;
      }
    }
    if (_ === "decided") {
      S(w(), "decided", h);
      return;
    }
    if (_ === "released") {
      if (!I && !h)
        (I = !0),
          setTimeout(() => {
            I = !1;
          }, 0),
          e.status.publish(se, "info");
      return (S(w(), "released", h), { go: !1, reason: re });
    }
    if (_ === "withdrawn") return (S(w(), "withdrawn", h), { go: !1, reason: ie });
    let Y = H(_.settled, !0, M, B, h);
    return (S(w(), Y === void 0 ? "upload_settled" : "upload_failed", h), Y);
  };
}
function x(e) {
  if (e.kind !== "uploaded") return "go";
  switch (e.outcome) {
    case "failed":
    case "lane_full":
    case "unavailable":
    case "unauthorized":
      return "hold_failed";
    case "deadline":
      return "hold_unsure";
    case "sent":
    case "unchanged":
    case "conflict_resolved":
    case "raced":
    case "not_forwarded_at_create":
    case "aborted":
      return "go";
  }
}
function T(e) {
  switch (x(e)) {
    case "go":
      return;
    case "hold_failed":
      return { go: !1, reason: oe };
    case "hold_unsure":
      return { go: !1, reason: ae };
  }
}
function z(e, n) {
  if (e === void 0) return "upload_rejected";
  switch (x(e)) {
    case "go":
      return "went";
    case "hold_failed":
      return `ran_without_settings_${n}`;
    case "hold_unsure":
      return `ran_unsure_${n}`;
  }
}
function O(e) {
  if (e === "went") c("ccr_home_seed_first_message");
  else if (e === "upload_rejected") m("ccr_home_seed_first_message", e);
  else a("ccr_home_seed_first_message", e);
}
function S(e, n, g) {
  l("tengu_home_seed_first_send_wait", { held_ms: e, release: p(n), ...{} });
}
var DMe = 300000;
function yir(e, n) {
  if (n !== void 0) return n;
  return e === "side_question" ? 600000 : 75000;
}
var de = "device_ask_",
  ue = new RegExp(`^${de}[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$`);
function _ir(e) {
  let n = k(e) ? e.value : e;
  return typeof n === "string" ? n : void 0;
}
function fBn(e) {
  let n =
    e.type === "control_request" || e.type === "control_cancel_request"
      ? e.request_id
      : e.type === "control_response" && k(e.response)
        ? e.response.request_id
        : void 0;
  return typeof n === "string" && ue.test(n) ? n : void 0;
}
var ce = f(() =>
  u({
    send_now: j(["stopped", "delivering", "nothing_waiting"])
      .optional()
      .catch(void 0),
  }),
);
function Sir(e) {
  return Array.isArray(e.capabilities) && e.capabilities.includes(mCi);
}
async function W7a(e, n) {
  try {
    let g = await e({
      subtype: "interrupt",
      send_now: !0,
      ...(n !== void 0 && { message_uuid: n }),
    });
    return UU("interrupt", ce(), g ?? {})?.send_now ?? "interrupted";
  } catch (g) {
    return (t(`[thin-client] send-now request failed: ${d(g)}`, { level: "error" }), "failed");
  }
}
export { DMe, yir, B7a, j7a, _ir, fBn, Sir, W7a };
