// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import {
  bU,
  NUe,
  Su,
  But,
  I4a,
  hpi,
  Vln,
  FTe,
  M$n,
  gpi,
  Cnr,
  qln,
  Dmo,
  las,
  _X,
  Lmo,
} from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Glt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { eUr } from "/$bunfs/root/chunk-m8g0ky5e.js";
import { w2 } from "/$bunfs/root/chunk-jp1p02vp.js";
import { gx } from "/$bunfs/root/chunk-k03gfhm8.js";
var C = import.meta.require("/$bunfs/root/chunk-sjt5c75a.js"),
  qhn = 60,
  zSe = 3600,
  T4t = ze(),
  lAs = ze(),
  F = 600000,
  x = 1200,
  D = 1;
function yRo(e, o) {
  l("tengu_loop_ended", { reason: p(e), ...o }), las(!0), Dmo();
}
function Hwl() {
  let e = s.CLAUDE_CODE_LOOP_KEEPALIVE;
  if (e !== void 0) return e;
  return S("tengu_kairos_loop_keepalive", !1);
}
function Akr(e, o, n, i, r) {
  return E(e, o, { viaKeepalive: !1, reason: n, toolUseId: i, owner: { caller: r } });
}
function Nwl(e, o) {
  if (gpi() >= D)
    return (
      t(
        "[loop] keepalive budget exhausted (model declined to reschedule twice) \u2014 ending loop",
      ),
      yRo("model_stopped", { via_keepalive: !0 }),
      null
    );
  return E(x, e, { viaKeepalive: !0, owner: { rearmedFor: o } });
}
function _Ro() {
  las(!1), Dmo(), lAs.emit();
}
function XAe() {
  let e = qln(),
    o = Su().filter((i) => i.kind === "loop"),
    n = FTe();
  if ((M$n(null), Cnr(0), _X(o.map((i) => i.id)), o.length === 0)) w();
  for (let i of o) Vln(i.prompt);
  if (n !== null) Vln(n);
  if ((lAs.emit(), e))
    return (
      t(
        "[loop] ScheduleWakeup({stop:true}) after loop already ended \u2014 cleanup only, terminal event suppressed",
      ),
      o.length
    );
  return (
    t(
      `[loop] model called ScheduleWakeup({stop:true}) \u2014 ending loop (${o.length} pending wakeup(s) cancelled${n !== null ? ", tick in flight" : ""})`,
    ),
    yRo("model_stopped", { via_keepalive: !1 }),
    c("loop_schedule_wakeup"),
    o.length
  );
}
function E(e, o, n) {
  let { viaKeepalive: i, reason: r, toolUseId: u, owner: d } = n;
  if (!i) Cnr(0);
  let m = T(),
    f = Date.now(),
    _ = I4a(o),
    v = _ !== void 0 && f > _.lastScheduledFor + zSe * 1000,
    g = _ === void 0 || v ? f : _.startedAt,
    L = w2().recurringMaxAgeMs;
  if (L > 0 && f - g >= L) {
    if (!_?.agedOut)
      hpi(o, { startedAt: g, lastScheduledFor: f - (zSe - qhn) * 1000, agedOut: !0 }),
        l("tengu_loop_dynamic_wakeup_aged_out", { loop_age_ms: f - g, max_age_ms: L }),
        yRo("aged_out", { via_keepalive: i }),
        a("loop_schedule_wakeup", "loop_wakeup_aged_out");
    return null;
  }
  let { clamped: h, wasClamped: k, targetMs: b, createdAt: M } = P(e);
  if (
    (A({
      targetMs: b,
      createdAt: M,
      prompt: o,
      reason: r,
      chainStartedAt: g,
      viaKeepalive: i,
      toolUseId: u,
      owner: d,
    }),
    i)
  )
    return (
      Cnr(gpi() + 1),
      t(`[loop] keepalive armed (model did not reschedule): ${h}s fallback`),
      l("tengu_loop_keepalive_fired", {
        clamped_delay_seconds: h,
        prompt_is_sentinel: C.isLoopDefaultSentinel(o),
      }),
      a("loop_schedule_wakeup", "model_no_reschedule"),
      { scheduledFor: b, clampedDelaySeconds: h, wasClamped: k }
    );
  return (
    t(
      `[loop] dynamic wakeup scheduled: ${h}s${k ? ` (clamped from ${e}s)` : ""}${r !== void 0 ? ` \u2014 ${r}` : ""}`,
    ),
    l("tengu_loop_dynamic_wakeup_scheduled", {
      chosen_delay_seconds: Number.isFinite(e) ? e : 0,
      clamped_delay_seconds: h,
      was_clamped: k,
      reason_length: r?.length ?? 0,
      superseded_count: m,
    }),
    c("loop_schedule_wakeup"),
    { scheduledFor: b, clampedDelaySeconds: h, wasClamped: k }
  );
}
function Fwl({ scheduledFor: e, prompt: o, reason: n, chainStartedAt: i, plugin: r }) {
  let u = Date.now();
  if (e <= u || O0()) return;
  A({
    targetMs: e,
    createdAt: Math.max(u, e - 60000),
    prompt: o,
    reason: n,
    chainStartedAt: Math.min(i, u),
    viaKeepalive: !1,
    toolUseId: void 0,
    owner: { rearmedFor: r },
  }),
    t(`[loop] re-armed pending wakeup for ${new Date(e).toISOString()} after resume`);
}
function A({
  targetMs: e,
  createdAt: o,
  prompt: n,
  reason: i,
  chainStartedAt: r,
  viaKeepalive: u,
  toolUseId: d,
  owner: m,
}) {
  let f = "rearmedFor" in m ? m.rearmedFor : Glt(m.caller);
  if (
    (But({
      id: O(),
      cron: Q$i(e),
      prompt: n,
      createdAt: o,
      kind: "loop",
      scheduledFor: e,
      reason: i,
      ...(u && { keepalive: !0 }),
      ...(f !== void 0 && { plugin: f }),
    }),
    hpi(n, { startedAt: r, lastScheduledFor: e }),
    NUe(!0),
    las(!1),
    d !== void 0)
  )
    Lmo({ toolUseId: d, scheduledFor: e, chainStartedAt: r });
}
function P(e) {
  let o;
  if (Number.isNaN(e)) o = qhn;
  else if (e === 1 / 0) o = zSe;
  else if (e === -1 / 0) o = qhn;
  else o = Math.round(e);
  let n = Math.max(qhn, Math.min(zSe, o)),
    i = !Number.isFinite(e) || o !== n,
    r = Date.now(),
    u = r + n * 1000,
    d = J$i(u),
    m = w2().cacheLeadMs;
  if (m > 0 && n * 1000 <= eUr) {
    let _ = eUr - m;
    while (d - r > _ && d - 60000 >= r + qhn * 1000) d -= 60000;
  }
  if (m > 0) {
    let _ = bU() ?? r,
      g = (r - _ <= F ? Math.min(r, _) : r) + gx - m;
    while (d > g && d - 60000 >= r + qhn * 1000) d -= 60000;
  }
  let f = u < d ? u : d - 1;
  return { clamped: n, wasClamped: i, targetMs: d, createdAt: f };
}
function J$i(e) {
  return Math.ceil(e / 60000) * 60000;
}
function Q$i(e) {
  let o = new Date(e);
  return `${o.getMinutes()} ${o.getHours()} * * *`;
}
function O() {
  return Math.floor(Math.random() * 4294967295)
    .toString(16)
    .padStart(8, "0");
}
function T() {
  let e = Su()
    .filter((o) => o.kind === "loop")
    .map((o) => o.id);
  if (e.length === 0) return 0;
  return _X(e);
}
function w() {
  Lmo(void 0);
}
function O0() {
  return Su().some((e) => e.kind === "loop");
}
function NOt() {
  let e = Su().filter((n) => n.kind === "loop"),
    o = FTe();
  if ((M$n(null), Cnr(0), e.length === 0)) w();
  if (e.length === 0 && o === null) return 0;
  _X(e.map((n) => n.id));
  for (let n of e) Vln(n.prompt);
  if (o !== null) Vln(o);
  return (
    t(
      `[loop/dynamic] cancelled ${e.length} pending loop wakeup(s) on user abort${o !== null ? " (tick in flight)" : ""}`,
    ),
    yRo("user_abort", { loops_cancelled: e.length }),
    c("loop_cancel_all"),
    T4t.emit(),
    e.length
  );
}
export { qhn, zSe, T4t, lAs, yRo, Hwl, Akr, Nwl, _Ro, XAe, Fwl, J$i, Q$i, O0, NOt };
