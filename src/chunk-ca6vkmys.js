// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, Pm } from "/$bunfs/root/chunk-j1694q4f.js";
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import {
  dst,
  iCn,
  Ajo,
  AHe,
  Sj,
  kVs,
  NXt,
  aCn,
  V8l,
  q8l,
  Y8l,
  KJ,
} from "/$bunfs/root/chunk-g0dsy2b0.js";
import { $i } from "/$bunfs/root/chunk-nabj303b.js";
import { ket, Mee, k5, Qmt } from "/$bunfs/root/chunk-m1cbc0k6.js";
import { OSe, iqt, WZe, GZe } from "/$bunfs/root/chunk-wxkgxt0j.js";
import { GC } from "/$bunfs/root/chunk-y600pnpd.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var a = new W(() => ({
  notedWallResetsAt: null,
  shownWallResetsAt: null,
  withheldWallResetsAt: null,
  sessionSwitchSubscribed: !1,
}));
function i() {
  return a.of(F().host);
}
function dmn(t, e = Date.now()) {
  return (
    iqt(t) &&
    t.lowPriorityOffer === "treatment" &&
    t.resetsAt !== void 0 &&
    t.resetsAt * 1000 > e &&
    !kVs(e) &&
    NXt(e) === void 0 &&
    !Sj() &&
    iCn()
  );
}
function s(t, e = Date.now()) {
  let o = q8l(e);
  return (
    OSe() &&
    t.status !== "rejected" &&
    o !== void 0 &&
    !u(o) &&
    !kVs(e) &&
    NXt(e) === void 0 &&
    iCn()
  );
}
function u(t) {
  let e = ket();
  switch (e.phase) {
    case "idle":
      return !1;
    case "armed":
      return e.resetsAtSeconds !== t;
    case "stale":
      return !0;
  }
}
function Mpl(t) {
  if (t.lowPriorityOffer === void 0 || !iqt(t)) return;
  let e = t.resetsAt ?? null;
  if (e === null) return;
  let o = i();
  if (o.notedWallResetsAt !== e)
    (o.notedWallResetsAt = e),
      l("tengu_lowpri_offer_capable", {
        arm: p(t.lowPriorityOffer),
        tier: p(WZe()),
        limit_type: me(t.rateLimitType) ?? void 0,
        auto_armed: Mee(),
        client_enabled: iCn(),
        config_version: Ajo(),
      });
  if (t.lowPriorityOffer === "treatment" && NXt() !== void 0 && o.withheldWallResetsAt !== e)
    (o.withheldWallResetsAt = e),
      l("tengu_lowpri_offer_withheld", {
        arm: p(t.lowPriorityOffer),
        reason: p("cooloff"),
        client_enabled: iCn(),
        config_version: Ajo(),
      });
}
function VEo(t, e) {
  let o = t.resetsAt ?? null,
    r = i();
  if (o === null || r.shownWallResetsAt === o) return;
  (r.shownWallResetsAt = o),
    l("tengu_lowpri_offer_shown", {
      arm: me(t.lowPriorityOffer) ?? void 0,
      surface: p(e),
      config_version: Ajo(),
    });
}
function qEo(t) {
  let e = $i();
  if (dmn(e) && e.resetsAt !== void 0) {
    if (
      (k5("low_priority"),
      n(),
      !V8l({
        resetsAtSeconds: e.resetsAt,
        arm: e.lowPriorityOffer,
        entry: t,
        retryAfterSeconds: e.lowPriorityRetryAfterSeconds,
        maxWaitSeconds: e.lowPriorityMaxWaitSeconds,
      }))
    )
      return "unavailable";
    return (GZe(), "accepted");
  }
  if (s(e)) {
    let o = Mee();
    if (o) k5("low_priority");
    if ((n(), !Y8l(t))) return "unavailable";
    if (o) GZe();
    return "resumed";
  }
  return "unavailable";
}
function YEo(t) {
  let e = aCn(),
    o = e.phase === "active" ? GC(e.resetsAtSeconds) : void 0,
    r = o ? `until your limit resets at ${o}` : "until your limit resets";
  return `${t === "resumed" ? `Lower-priority mode is back on ${r}` : `Continuing now at lower priority ${r}`}. Your weekly limit still applies, and responses may pause while waiting for spare capacity. Run /${dst} to stop.`;
}
function XEo(t = Date.now()) {
  if (kVs(t))
    return `${AHe().budgetExhaustedCopy}. Lower-priority mode is offered again after your weekly limit resets.`;
  let e = NXt(t);
  if (e !== void 0)
    return `Lower-priority mode is taking a break until ${GC(Math.ceil(e / 1000)) ?? "later"}, after waiting too long for spare capacity. Try /${dst} again then.`;
  return "Lower-priority mode isn't available right now.";
}
function Dpl() {
  let t = $i();
  return `Lower-priority mode is off. New messages wait for your usage limit as usual${dmn(t) || s(t) ? `; run /${dst} again to turn it back on` : ""}.`;
}
function n() {
  let t = i();
  if (t.sessionSwitchSubscribed) return;
  (t.sessionSwitchSubscribed = !0),
    Pm((e, o) => {
      if (Qmt(o)) KJ("conversation_reset");
    });
}
export { dmn, Mpl, VEo, qEo, YEo, XEo, Dpl };
