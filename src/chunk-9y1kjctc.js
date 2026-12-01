// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, sv, ye, om, We, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { S, ri, Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { tTt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Uen, KEa, lh, Yke } from "/$bunfs/root/chunk-88t0xg7c.js";
import { Old, lkt } from "/$bunfs/root/chunk-s65x7fs6.js";
import { cE, FOn } from "/$bunfs/root/chunk-wg26yxyc.js";
import { randomUUID as m } from "crypto";
function h5r() {
  return S("tengu_propose_goal", !1);
}
function p$t() {
  if (ye() || jn()) return;
  if (om()) return;
  if (Zt()) return;
  if (!h5r()) return;
  let e = tTt();
  return e === "disabled" ? void 0 : e;
}
function aOn(e, t) {
  return { type: "goal_status", met: e, sentinel: !0, condition: t };
}
function Bqo(e) {
  if (!e) return null;
  for (let t = e.length - 1; t >= 0; t--) {
    let s = e[t];
    if (s?.type !== "attachment" || s.attachment.type !== "goal_status") continue;
    if (s.attachment.met || s.attachment.failed) return null;
    let o = s.attachment.condition;
    return typeof o === "string" && o.length > 0 ? o : null;
  }
  return null;
}
function zNe(e, t) {
  l("tengu_goal_cleared", {
    reason: p(t),
    iterations: e.iterations,
    durationMs: Date.now() - e.setAt,
    origin: me(e.origin),
  });
}
var Noo = 4000,
  g = new Set(["clear", "stop", "off", "reset", "none", "cancel"]);
function lOn(e) {
  return g.has(e.toLowerCase());
}
function Eva(e) {
  for (let t = e.length - 1; t >= 0; t--) {
    let s = e[t];
    if (s?.type !== "attachment" || s.attachment.type !== "goal_status") continue;
    let o = s.attachment;
    if (!o.met || o.sentinel) continue;
    return {
      condition: o.condition,
      iterations: o.iterations,
      durationMs: o.durationMs,
      tokens: o.tokens,
    };
  }
  return null;
}
var g5r = (e) =>
  `A session-scoped Stop hook is now active with condition: "${e}". Briefly acknowledge the goal, then immediately start (or continue) working toward it \u2014 treat the condition itself as your directive and do not pause to ask the user what to do. The hook will block stopping until the condition holds. It auto-clears once the condition is met \u2014 do not tell the user to run \`/goal clear\` after success; that's only for clearing a goal early.`;
function sat(e, t) {
  let s = [];
  for (let o of e.get(t, "Stop").get("Stop") ?? []) {
    if (o.matcher !== "" || o.skillRoot !== void 0) continue;
    for (let n of o.hooks) if (n.type === "prompt") s.push(n);
  }
  return s;
}
var f =
    "/goal is only available in trusted workspaces. Restart, accept the trust dialog, and try again.",
  h =
    "/goal can't run yet: your organization's settings haven't been read, so it isn't known whether it allows hooks.",
  y =
    "/goal can't run while hooks are restricted (disableAllHooks or allowManagedHooksOnly is set in settings or by policy).",
  xld =
    "This message was relayed from Slack, Teams or a project thread and may be someone else's, so /goal didn't set, clear or show the goal. To use /goal, send it yourself from the terminal, the Claude app, claude.ai/code or your own Remote Control app.";
function u() {
  return We() ? lh() || Uen() || KEa() : Yke();
}
function Tva(e) {
  let t = { type: "prompt", prompt: e };
  return (Old(t, () => !u()), t);
}
function KNe(e, t) {
  return t !== void 0 && t.prompt === e?.condition && lkt(t);
}
function y5r(e, t) {
  if (!KNe(e, t)) return !1;
  switch (e.origin) {
    case "user":
    case "proposal_approved":
      return !1;
    case "proposal_direct":
      return !0;
    case "restored":
    case void 0:
      return h5r();
  }
}
function jqo() {
  if (u()) return { message: y, code: "hooks_gate" };
  if (cE()) return (FOn(), { message: h, code: "hooks_held" });
  if (!ye() && !ri()) return { message: f, code: "trust_gate" };
  return null;
}
function dOn(e, t, s = "user") {
  let o = jqo();
  if (o !== null) return (a("goal_set", o.code, { origin: p(s) }), o.message);
  let n = B(),
    r = t.getAppState().activeGoal;
  if (r !== void 0) zNe(r, "superseded");
  for (let i of sat(t.sessionHooksRegistry, n)) t.sessionHooksRegistry.remove(n, "Stop", i);
  t.sessionHooksRegistry.add(n, "Stop", "", Tva(e));
  let d = { condition: e, iterations: 0, setAt: Date.now(), origin: s, tokensAtStart: sv() };
  return (
    t.setAppState((i) => ({ ...i, activeGoal: d })),
    t.applyMessageOp({ type: "append", messages: [q9s(!1, e)] }),
    l("tengu_stop_hook_added", { promptLength: e.length, via: w("goal"), origin: p(s) }),
    c("goal_set"),
    null
  );
}
function cOn(e) {
  let t = B(),
    s = sat(e.sessionHooksRegistry, t),
    o = e.getAppState().activeGoal,
    n = o?.condition ?? s[0]?.prompt;
  if (n === void 0) return null;
  for (let r of s) e.sessionHooksRegistry.remove(t, "Stop", r);
  if (o !== void 0) zNe(o, "user_clear");
  return (
    e.setAppState((r) => (r.activeGoal === void 0 ? r : { ...r, activeGoal: void 0 })),
    e.applyMessageOp({ type: "append", messages: [q9s(!0, n)] }),
    l("tengu_stop_hook_removed", { via: w("goal") }),
    n
  );
}
function q9s(e, t) {
  return {
    type: "attachment",
    uuid: m(),
    timestamp: new Date().toISOString(),
    attachment: aOn(e, t),
  };
}
export { h5r, p$t, aOn, Bqo, zNe, Noo, lOn, Eva, g5r, sat, xld, Tva, KNe, y5r, jqo, dOn, cOn, q9s };
