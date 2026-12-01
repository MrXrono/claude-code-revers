// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Nr } from "/$bunfs/root/chunk-0y35wvft.js";
import { te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { S, Ve, _e, Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { gz } from "/$bunfs/root/chunk-dkyakv15.js";
import { mB, Vte, qbe } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { Kl } from "/$bunfs/root/chunk-br9k2f97.js";
import { V9t } from "/$bunfs/root/chunk-cgb727be.js";
import { Fhn } from "/$bunfs/root/chunk-5t2rrzxt.js";
var f = 3,
  b = 3,
  Ful = 20,
  $ul = "Your Claude Code session is ready \u2014 continue from your phone anytime.";
function Uul() {
  if (Nr.CLAUDE_CODE_FORCE_RC_LONG_TURN_NUDGE)
    return {
      thresholdSec: 5,
      probability: 1,
      maxImpressions: -1,
      impressionKey: "force",
      dayStartHour: 0,
      dayEndHour: 24,
    };
  let e = S("tengu_rc_long_turn_nudge", null);
  if (e === null || typeof e !== "object") return null;
  let o =
      typeof e.thresholdSec === "number" && Number.isFinite(e.thresholdSec)
        ? Math.min(3600, Math.max(5, e.thresholdSec))
        : 90,
    n =
      typeof e.probability === "number" && Number.isFinite(e.probability)
        ? Math.min(1, Math.max(0, e.probability))
        : 1,
    r =
      typeof e.maxImpressions === "number" && Number.isFinite(e.maxImpressions)
        ? Math.trunc(e.maxImpressions)
        : 3,
    t = typeof e.impressionKey === "string" ? e.impressionKey : "",
    a = (i, d) =>
      typeof i === "number" && Number.isFinite(i) ? Math.min(24, Math.max(0, Math.trunc(i))) : d,
    l = a(e.dayStartHour, 7),
    p = a(e.dayEndHour, 21);
  return {
    thresholdSec: o,
    probability: n,
    maxImpressions: r,
    impressionKey: t,
    dayStartHour: l,
    dayEndHour: p,
  };
}
function gws(e, o = new Date()) {
  if (e.dayStartHour >= e.dayEndHour) return !0;
  let n = o.getHours();
  return n >= e.dayStartHour && n < e.dayEndHour;
}
function m(e, o) {
  let n = (_e()[e] ?? 0) + 1;
  Ve((r) => ((r[e] ?? 0) >= n ? r : { ...r, [e]: n }), o);
}
var s = { afterPromptCount: 5, probability: 0, maxImpressions: 3 };
function Bul() {
  let e,
    o = Nr.CLAUDE_CODE_RC_PERMISSION_NUDGE;
  if (o)
    try {
      e = te(o);
    } catch {
      e = void 0;
    }
  e ??= S("tengu_rc_permission_nudge", s);
  let n = (r, t) => (typeof r === "number" && Number.isFinite(r) ? r : t);
  return {
    afterPromptCount: Math.max(1, n(e?.afterPromptCount, s.afterPromptCount)),
    probability: n(e?.probability, s.probability),
    maxImpressions: n(e?.maxImpressions, s.maxImpressions),
  };
}
function zOi() {
  if (!Vte()) return !1;
  let e = _e();
  return !e.hasUsedRemoteControl && !qbe() && (e.remoteControlUpsellSeenCount ?? 0) < f;
}
function jul(e) {
  m("remoteControlUpsellSeenCount", e), c("tips_rc_upsell_show");
}
function qvo() {
  return _e().hasUsedRemoteControl === !0 || qbe();
}
function KOi() {
  return VOi() && (_e().pushNotifUpsellSeenCount ?? 0) < b;
}
function VOi() {
  return Vte() && qvo() && Kl("agentPushNotifEnabled", !1).value !== !0 && Fhn();
}
function Wul(e) {
  m("pushNotifUpsellSeenCount", e), c("tips_push_upsell_show");
}
function Gul(e) {
  if (!mB()) return !1;
  if (e.maxImpressions === 0) return !1;
  if (e.maxImpressions < 0) return !0;
  let o = _e();
  return (
    ((o.rcLongTurnNudgeSeenKey ?? "") === e.impressionKey ? (o.rcLongTurnNudgeSeenCount ?? 0) : 0) <
    e.maxImpressions
  );
}
function zul(e, o) {
  if (e.maxImpressions >= 0)
    Ve((n) => {
      let r = (n.rcLongTurnNudgeSeenKey ?? "") === e.impressionKey;
      return {
        ...n,
        rcLongTurnNudgeSeenCount: r ? (n.rcLongTurnNudgeSeenCount ?? 0) + 1 : 1,
        rcLongTurnNudgeSeenKey: e.impressionKey,
      };
    }, o);
  c("tips_rc_long_turn_show");
}
function Kul(e) {
  if (!mB()) return !1;
  return (_e().rcPermissionNudgeSeenCount ?? 0) < e;
}
function Vul(e) {
  Ve((o) => ({ ...o, rcPermissionNudgeSeenCount: (o.rcPermissionNudgeSeenCount ?? 0) + 1 }), e),
    c("tips_rc_permission_nudge_show");
}
function qul() {
  if (!V9t()) return null;
  let e = S("tengu_kairos_ready_nudge", null);
  if (e === null || typeof e !== "object") return null;
  let o =
      typeof e.probability === "number" && Number.isFinite(e.probability)
        ? Math.min(1, Math.max(0, e.probability))
        : 1,
    n =
      typeof e.maxImpressions === "number" && Number.isFinite(e.maxImpressions)
        ? Math.trunc(e.maxImpressions)
        : 5,
    r = typeof e.impressionKey === "string" ? e.impressionKey : "";
  return { probability: o, maxImpressions: n, impressionKey: r };
}
function Yul(e, o, n) {
  if (!o || n) return !1;
  if (Zt() || gz() != null) return !1;
  if (e.maxImpressions === 0) return !1;
  if (e.maxImpressions < 0) return !0;
  let r = _e();
  return (
    ((r.remoteControlReadyPushKey ?? "") === e.impressionKey
      ? (r.remoteControlReadyPushCount ?? 0)
      : 0) < e.maxImpressions
  );
}
function Xul(e, o) {
  if (e.maxImpressions >= 0)
    Ve((n) => {
      let r = (n.remoteControlReadyPushKey ?? "") === e.impressionKey;
      return {
        ...n,
        remoteControlReadyPushCount: r ? (n.remoteControlReadyPushCount ?? 0) + 1 : 1,
        remoteControlReadyPushKey: e.impressionKey,
      };
    }, o);
  c("tips_rc_ready_push_send");
}
function kgr(e) {
  if (_e().hasUsedRemoteControl) return;
  Ve((o) => (o.hasUsedRemoteControl ? o : { ...o, hasUsedRemoteControl: !0 }), e);
}
var g = ["mobile", "web", "desktop"];
function C(e) {
  switch (e) {
    case "ios":
    case "android":
      return "mobile";
    case "web_claude_ai":
      return "web";
    case "desktop_app":
      return "desktop";
    default:
      return;
  }
}
function vgr(e, o) {
  let n = C(e);
  if (!n) return;
  if (u(_e()).includes(n)) return;
  Ve((r) => {
    let t = u(r);
    if (t.includes(n)) return r;
    return { ...r, remoteControlSurfacesSeen: [...t, n] };
  }, o);
}
function qOi() {
  let e = u(_e()),
    o = e.includes("mobile"),
    n = e.includes("web");
  if (o === n) return;
  return o ? "web" : "mobile";
}
function u(e) {
  let o = e.remoteControlSurfacesSeen;
  return Array.isArray(o) ? o.filter((n) => g.some((r) => r === n)) : [];
}
export {
  Ful,
  $ul,
  Uul,
  gws,
  Bul,
  zOi,
  jul,
  qvo,
  KOi,
  VOi,
  Wul,
  Gul,
  zul,
  Kul,
  Vul,
  qul,
  Yul,
  Xul,
  kgr,
  vgr,
  qOi,
};
