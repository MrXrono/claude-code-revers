// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { oa } from "/$bunfs/root/chunk-xjthbgqx.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { o, T, M, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { xt, pr, sjt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Rt, Elt, _e, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var y = f(() => {
  let e = u({ enable_email: M().nullish(), enable_push: M().nullish() }),
    t = u({ bogosort: e.nullish(), code_requires_action: e.nullish() }),
    r = u({
      has_active_channel: M(),
      platforms: I(o())
        .nullish()
        .transform((n) => n ?? []),
      most_recent_token_refresh: o().nullish(),
    });
  return u({
    account_id: T().nullish(),
    organization_id: T().nullish(),
    preferences: u({ feature_preference: t.nullish() }).nullish(),
    push_reachability: r.nullish(),
  });
});
var g = 1e4,
  E = new W(() => ({ reachability: Br(void 0), hydrated: ze() }));
function s() {
  return E.of(F().host);
}
function $br() {
  return s().reachability.getState();
}
function Ubr(e) {
  return s().reachability.subscribe(e);
}
function NSl(e) {
  return s().hydrated.subscribe(e);
}
function N() {
  let e = xt(),
    t = _e();
  return {
    agentPushNotifEnabled:
      e.agentPushNotifEnabled ?? Elt("agentPushNotifEnabled", t.agentPushNotifEnabled),
    inputNeededNotifEnabled:
      e.inputNeededNotifEnabled ?? Elt("inputNeededNotifEnabled", t.inputNeededNotifEnabled),
  };
}
var S = "/api/claude_code/notification/preferences";
function _() {
  return Rt();
}
async function k() {
  if (!_()) return { ok: !1, reason: "no_auth" };
  try {
    let e = await Qt.get(S, { timeout: g });
    if (!e.ok) return { ok: !1, reason: "fetch_failed" };
    let t = y().safeParse(e.data);
    if (!t.success)
      return (
        J("warn", "notif_prefs_fetch_parse_failed", {
          issues: t.error.issues.map((r) => r.path.join(".")).join(","),
        }),
        { ok: !1, reason: "parse_failed" }
      );
    return { ok: !0, prefs: t.data };
  } catch (e) {
    let { kind: t } = oa(e);
    return (J("warn", "notif_prefs_fetch_failed", { kind: t }), { ok: !1, reason: "fetch_failed" });
  }
}
async function R(e) {
  if (!_()) return;
  try {
    if (!(await Qt.patch(S, e, { timeout: g })).ok) {
      a("notif_prefs_patch", "no_auth");
      return;
    }
    J("info", "notif_prefs_patch_ok", {}), c("notif_prefs_patch");
  } catch (t) {
    let { kind: r } = oa(t);
    J("warn", "notif_prefs_patch_failed", { kind: r }), m("notif_prefs_patch", "http_error");
  }
}
function qFi() {
  sjt()
    .then(() => {
      let e = N(),
        t = {};
      if (typeof e.agentPushNotifEnabled === "boolean")
        t.bogosort = { enable_push: e.agentPushNotifEnabled };
      if (typeof e.inputNeededNotifEnabled === "boolean")
        t.code_requires_action = { enable_push: e.inputNeededNotifEnabled };
      if (Object.keys(t).length === 0) return;
      return R({ preferences: { feature_preference: t } });
    })
    .catch(i);
}
async function FSl(e) {
  if (!_()) {
    a("notif_prefs_hydrate", "no_auth"),
      s().reachability.setState(() => null),
      J("info", "notif_prefs_hydrate_skipped", { reason: "no_auth" });
    return;
  }
  let t = await k();
  if (!t.ok) {
    m("notif_prefs_hydrate", t.reason),
      s().reachability.setState(() => null),
      J("info", "notif_prefs_hydrate_skipped", { reason: t.reason });
    return;
  }
  let r = t.prefs,
    n = r.push_reachability ?? null;
  if ((s().reachability.setState(() => n), n))
    l("tengu_push_reachability", {
      has_active_channel: n.has_active_channel,
      platform_count: n.platforms.length,
    });
  let b = r.preferences?.feature_preference,
    p = b?.bogosort?.enable_push,
    d = b?.code_requires_action?.enable_push,
    P = N(),
    h = {};
  if (P.agentPushNotifEnabled === void 0 && typeof p === "boolean") h.agentPushNotifEnabled = p;
  if (P.inputNeededNotifEnabled === void 0 && typeof d === "boolean") h.inputNeededNotifEnabled = d;
  if (
    (J("info", "notif_prefs_hydrate_result", {
      has_active_channel: n?.has_active_channel,
      server_bogosort: p,
      server_code_requires_action: d,
      seeded: Object.keys(h).length > 0,
    }),
    Object.keys(h).length === 0)
  ) {
    c("notif_prefs_hydrate");
    return;
  }
  await pr("userSettings", h, void 0, e), s().hydrated.emit(), c("notif_prefs_hydrate");
}
export { $br, Ubr, NSl, qFi, FSl };
