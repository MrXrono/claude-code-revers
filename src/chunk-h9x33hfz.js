// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { hRa, mpd, kn, _o, Ve, _e, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
var u = 14;
function PSi() {
  return kn()?.claudeCodeTrialDurationDays ?? null;
}
var l = { status: "ineligible", daysRemaining: null };
function YRt() {
  let r = hRa();
  if (r) return o(!0, r.endsAt);
  let e = kn();
  if (!e || _o() !== "pro") return l;
  let a = e.ccOnboardingFlags?.e10 === !0;
  return o(a, e.claudeCodeTrialEndsAt ?? null);
}
async function OSi(r, e) {
  return ps("api_pro_trial_start", async () => {
    if (hRa()) {
      let s = new Date(Date.now() + u * 24 * 60 * 60 * 1000).toISOString();
      return (mpd({ endsAt: s }), o(!0, s));
    }
    let n = await Qt.post(
      "/api/oauth/organizations/:orgUUID/claude_code/pro_trial",
      {},
      { auth: "teleport-org", credentials: e },
    );
    if (!n.ok)
      throw Error(n.reason === "no-auth" ? n.detail : `Pro trial start unavailable: ${n.reason}`);
    return (
      t("Pro trial started", { level: "debug" }), d(n.data.ends_at, r), o(!0, n.data.ends_at)
    );
  });
}
function vJa() {
  if (YRt().status !== "expired") return !1;
  return _e().cachedExtraUsageDisabledReason !== null;
}
function ISi(r) {
  switch (r.status) {
    case "active": {
      let e = r.daysRemaining ?? 0;
      return `Trial: ${e} ${e === 1 ? "day" : "days"} left`;
    }
    case "expired":
      return "Usage credits";
    case "ineligible":
    case "not_started":
      return null;
  }
}
function o(r, e) {
  if (!r) return l;
  if (!e) return { status: "not_started", daysRemaining: null };
  let a = new Date(e);
  if (Number.isNaN(a.getTime())) return (i(Error(`Invalid claude_code_trial_ends_at: ${e}`)), l);
  let n = a.getTime() - Date.now();
  if (n <= 0) return { status: "expired", daysRemaining: 0 };
  return { status: "active", daysRemaining: Math.ceil(n / 86400000) };
}
function d(r, e) {
  Ve((a) => {
    if (!a.oauthAccount || a.oauthAccount.claudeCodeTrialEndsAt === r) return a;
    return { ...a, oauthAccount: { ...a.oauthAccount, claudeCodeTrialEndsAt: r } };
  }, e);
}
export { PSi, YRt, OSi, vJa, ISi };
