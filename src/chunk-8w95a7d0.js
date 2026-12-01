// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Up, li, __e, hM } from "/$bunfs/root/chunk-km97xqf9.js";
import { S$e, gW, jdo } from "/$bunfs/root/chunk-nkhw0hes.js";
import { Gdt, Nue, CNa, ge, uae, Zdo, iXe, A$e } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Nlo } from "/$bunfs/root/chunk-vc075rc8.js";
import { Xh, Ble, izi, azi, Nht } from "/$bunfs/root/chunk-5pwjqrpx.js";
import { Dqn, Lzi, Tyn } from "/$bunfs/root/chunk-49qpwfr0.js";
import { HKt } from "/$bunfs/root/chunk-xtexsnj2.js";
import { WJr } from "/$bunfs/root/chunk-5pf497zv.js";
var a =
  "Can't read this computer's managed settings, which may limit the organizations you can sign in to. Contact your administrator.";
async function s() {
  if (A$e()) return { ok: !1, message: a };
  let n = uae();
  if (n === "unreadable" || n === "unloaded")
    return {
      ok: !1,
      message:
        "Unable to read whether this computer's managed settings require a sign-in to Anthropic (enforceAnthropicSignIn), so you can't sign in to your organization here. Contact your administrator.",
    };
  if ((await Xh(), Ble() && li() === null))
    return {
      ok: !1,
      message:
        "Couldn't load your organization's managed settings, which may limit the organizations you can sign in to. Try again.",
    };
  if (iXe() || ve() === "gateway") {
    let o = Up()?.state;
    if (o === "ineligible") {
      let r = HKt();
      if (r !== void 0)
        return {
          ok: !1,
          message: `Your organization requires its managed settings to load, which may limit the organizations you can sign in to. ${r}`,
        };
    } else if (o !== "ok")
      return {
        ok: !1,
        message:
          "Couldn't load your organization's managed settings, which may limit the organizations you can sign in to. Check your network connection, sign in to claude.ai again if that login has expired, or contact your administrator.",
      };
  }
  let t = ge("policySettings");
  if (Gdt().lostSignInPins?.some((o) => t?.[o] === void 0))
    return {
      ok: !1,
      message:
        "This computer's managed settings may limit how you sign in, and this session can't apply them, so it can't sign in to your organization. Contact your administrator.",
    };
  let i = uae();
  if (A$e() || i === "unreadable" || i === "unloaded" || Zdo() !== void 0)
    return { ok: !1, message: a };
  let e = t?.forceLoginOrgUUID;
  return {
    ok: !0,
    allowedOrganizationUuids: e === void 0 ? null : typeof e === "string" ? [e] : e,
  };
}
function sSi() {
  if (CNa()) return !1;
  let n = S$e(),
    t = ve();
  if (
    n === void 0 ||
    n.includes("anthropic") ||
    jdo() !== void 0 ||
    t === "gateway" ||
    gW("firstParty") === void 0 ||
    (t === "firstParty" ? !Object.values(WJr).some((i) => n.includes(i)) : gW() !== void 0)
  )
    return !1;
  return Dqn() !== void 0;
}
async function iSi(n, t, i) {
  let e = await s();
  if (!e.ok) return Tyn(n, { ok: !1, reason: "organization_pin_unknown", message: e.message });
  return Lzi({
    tokens: n,
    allowedOrganizationUuids: e.allowedOrganizationUuids,
    getSettingsDocument: izi,
    signal: t,
    whyNoNewProcess: i,
  });
}
function J1d(n) {
  return __e() && (Nue(n) || Nlo(n) === void 0);
}
var aSi =
  "Signed in to the organization that your administrators manage in Anthropic's Enterprise Admin Console. This is an organization sign-in, not a claude.ai login.";
async function lSi(n) {
  let t = await azi(n),
    i = Nue(n),
    e = Nlo(n),
    o = i
      ? `${aSi} The organization's settings won't apply on this computer, because the computer's own managed settings take priority. The organization's settings apply here only if those managed settings name the organization (forceLoginOrgUUID). If you expected them to apply, ask your IT administrator.`
      : e !== void 0
        ? `Claude Code still uses the gateway at ${Nht(e)} and the gateway's settings, not the organization's settings. The organization sign-in is saved. To use the organization's settings, run \`claude auth logout\` at your shell prompt. This command signs out of all accounts on this computer, including the organization sign-in. Then run ${hM()}.`
        : t
          ? aSi
          : `${aSi} The organization's settings aren't saved yet. The next session that you start on your cloud provider gets them before it starts. It doesn't start without them.`;
  return {
    outcome: i ? "machine_priority" : e !== void 0 ? "gateway_in_use" : t ? "applied" : "not_saved",
    sentence: o,
  };
}
export { sSi, iSi, J1d, aSi, lSi };
