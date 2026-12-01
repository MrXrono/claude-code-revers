// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { VJe } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Cc } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rf } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { O9o } from "/$bunfs/root/chunk-d7efc7v9.js";
import { pn, uM } from "/$bunfs/root/chunk-bsm28qf6.js";
import { MTn, Gde } from "/$bunfs/root/chunk-px5mn7p7.js";
import { cu, B4o } from "/$bunfs/root/chunk-g094wmcq.js";
import { Vd } from "/$bunfs/root/chunk-jwfhjdz9.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
var Q = 30,
  b = 60000,
  j = 2,
  B = 3,
  X = 120,
  H = " \xB7 idle check-ins paused until your next message",
  K =
    " Claude Code won't wake this session for another check-in until the user sends a message, so say clearly where things stand.";
function Y(e) {
  return e.mode === "task-notification" && cu(e) && e.passive !== !0;
}
function A() {
  if (!S("tengu_saffron_wren", !0)) return 0;
  return (s.CLAUDE_CODE_GOAL_CHECKIN_MINUTES ?? Q) * 60000;
}
function nCi() {
  return S("tengu_pewter_avocet", !0) && A() !== 0;
}
function T(e, n) {
  return e * 2 ** Math.min(n, j);
}
function w(e, n, o) {
  let r = Math.max(1, Math.round(n / 60000)),
    d = O(e);
  if (o.length === 0)
    return {
      summary: "Goal check-in: background work no longer running",
      body: `${d} is still active. Its evaluation was deferred for ${r} min while background work ran, and that work is no longer running (it finished or was stopped without reporting back). Continue toward the goal.`,
    };
  let u = o.map((f) => {
    let g = f.type === "local_bash" && !Gde(f) ? f.command : f.description;
    return pn(Cc(`- ${f.id} \xB7 ${MTn(f)} \xB7 ${N(g)}`, X));
  });
  return {
    summary: "Goal check-in: background work still running",
    body: `${d} is still active, and evaluation has been deferred for ${r} min because background work is still running:
${u.join(`
`)}
Check on their progress (e.g. read their output). If they are progressing, say so briefly and keep waiting; if they are stuck or no longer needed, fix or stop them and continue toward the goal.`,
  };
}
function W(e) {
  return { summary: e.summary + H, body: e.body + K };
}
function v(e) {
  return (e.idleCheckinCount ?? 0) >= B;
}
function R(e, n, o, r) {
  let d = U(r, (u) => u.type === "local_bash");
  if (
    (l("tengu_goal_checkin_injected", {
      trigger: p(e),
      deferredMs: n,
      activeShells: d,
      activeAgents: r.length - d,
      checkinCount: o.checkinCount ?? 0,
      idleCheckinCount: o.idleCheckinCount ?? 0,
    }),
    e === "idle_timer" && v(o))
  )
    a("goal_checkin", "idle_cap_reached");
  else c("goal_checkin");
  t(`[goal] check-in injected (${e}) after ${Math.round(n / 1000)}s deferred`);
}
function P(e, n, o, r) {
  if (e.deferredSince === void 0) return { deferredSince: o, checkinCount: 0, isNewRun: !0 };
  let d = Math.min(...n.map((f) => f.startTime)),
    u =
      e.lastDeferralPassAt !== void 0 &&
      Number.isFinite(d) &&
      d > e.lastDeferralPassAt &&
      o - e.lastDeferralPassAt > r;
  return u
    ? { deferredSince: o, checkinCount: 0, isNewRun: u }
    : { deferredSince: e.deferredSince, checkinCount: e.checkinCount ?? 0, isNewRun: u };
}
function Nsl(e, n, o) {
  let r = A();
  if (r === 0 || e.paused) return { nextGoal: e, checkinText: void 0 };
  let d = P(e, n, o, r),
    u = o - d.deferredSince;
  if (u < T(r, d.checkinCount))
    return {
      nextGoal: {
        ...e,
        deferredSince: d.deferredSince,
        checkinCount: d.checkinCount,
        lastDeferralPassAt: o,
      },
      checkinText: void 0,
    };
  let f = { ...e, deferredSince: o, checkinCount: d.checkinCount + 1, lastDeferralPassAt: o },
    g = w(e.condition, u, n).body;
  return (R("turn_end", u, f, n), { nextGoal: f, checkinText: g });
}
function zbo(e) {
  let n = e.pendingGoalIdleCheckin();
  if (n !== void 0) clearTimeout(n), e.replacePendingGoalIdleCheckin(void 0);
}
function Kbo(e) {
  zbo(e.sessionScratch);
  let n = A();
  if (n === 0 || e.goal.deferredSince === void 0) return;
  let o = T(n, e.goal.checkinCount ?? 0),
    r = v(e.goal) ? 0 : e.now - e.goal.deferredSince,
    d = Math.min(Vd, Math.max(b, o - r));
  x(e, d);
}
function x(e, n) {
  let o = setTimeout(z, n, e);
  o.unref(), e.sessionScratch.replacePendingGoalIdleCheckin(o);
}
function z(e) {
  e.sessionScratch.replacePendingGoalIdleCheckin(void 0);
  let {
      goal: n,
      getAppState: o,
      setAppState: r,
      getDeferringTasks: d,
      deliver: u,
      hasQueued: f,
    } = e,
    g = n;
  try {
    let h = o().activeGoal;
    if (!F(h, n) || h.deferredSince === void 0) return;
    let G = A();
    if (G === 0) return;
    if (v(h)) {
      t("[goal] idle check-in cap reached \u2014 tick re-armed only"),
        Kbo({ ...e, goal: h, now: Date.now() });
      return;
    }
    if (VJe() || f(B4o)) {
      x(e, b);
      return;
    }
    let y = d();
    if (y.length === 0 && f(Y)) {
      x(e, b);
      return;
    }
    let k = Date.now(),
      E = P(h, y, k, G);
    if (E.isNewRun) {
      let C = { ...h, deferredSince: k, checkinCount: 0, lastDeferralPassAt: k };
      r((I) => (I.activeGoal !== h ? I : { ...I, activeGoal: C })),
        (g = C),
        Kbo({ ...e, goal: C, now: k });
      return;
    }
    let D = k - E.deferredSince,
      _ = {
        ...h,
        deferredSince: k,
        checkinCount: E.checkinCount + 1,
        lastDeferralPassAt: k,
        idleCheckinCount: (h.idleCheckinCount ?? 0) + 1,
      };
    r((C) => (C.activeGoal !== h ? C : { ...C, activeGoal: _ })), (g = _);
    let M = w(h.condition, D, y);
    u(v(_) ? W(M) : M), R("idle_timer", D, _, y), Kbo({ ...e, goal: _, now: k });
  } catch (h) {
    i(h);
    try {
      Kbo({ ...e, goal: g, now: Date.now() });
    } catch (G) {
      i(G);
    }
    try {
      m("goal_checkin", "fire_failed");
    } catch (G) {
      i(G);
    }
  }
}
function qWn(e) {
  let n = e.pendingGoalReprompt();
  if (n !== void 0) clearTimeout(n), e.replacePendingGoalReprompt(void 0);
}
function Vbo(e) {
  qWn(e), e.replaceGoalInterruptionStreak(void 0);
}
function Fsl(e, n) {
  qWn(e.sessionScratch), L(e, n);
}
function L(e, n) {
  let o = setTimeout(V, n, e);
  o.unref(), e.sessionScratch.replacePendingGoalReprompt(o);
}
function V(e) {
  let { sessionScratch: n, getAppState: o } = e;
  n.replacePendingGoalReprompt(void 0);
  try {
    let r = o().activeGoal;
    if (!F(r, e.goal) || !nCi()) return;
    if (VJe() || e.hasQueued(B4o)) {
      L(e, b);
      return;
    }
    e.deliver({
      summary: "Goal check-in: continuing after the last turn ended early",
      body: `${O(r.condition)} is still active. The last turn ended before the goal could be evaluated: ${e.cause}. Continue toward the goal.`,
    }),
      c("goal_interruption"),
      t("[goal] re-prompt delivered after an unevaluated turn");
  } catch (r) {
    i(r);
    try {
      m("goal_interruption", "fire_failed");
    } catch (d) {
      i(d);
    }
  }
}
function qbo(e, n) {
  try {
    Vbo(n),
      e((o) => {
        if (o.activeGoal?.idleCheckinCount === void 0 && o.activeGoal?.paused === void 0) return o;
        let { idleCheckinCount: r, paused: d, ...u } = o.activeGoal;
        return { ...o, activeGoal: u };
      });
  } catch (o) {
    i(o);
  }
}
function N(e) {
  return uM(rf(e));
}
function O(e) {
  return `${O9o}${pn(N(e))}\xBB`;
}
function F(e, n) {
  return e !== void 0 && e.paused === void 0 && e.setAt === n.setAt && e.condition === n.condition;
}
export { nCi, Nsl, zbo, Kbo, qWn, Vbo, Fsl, qbo };
