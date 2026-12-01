// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, ce, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Gye, i6 } from "/$bunfs/root/chunk-xs6bnakv.js";
import { $b, ja, fT, rp, pT, Ovt, ys, wao, Mvt, hye } from "/$bunfs/root/chunk-jcvt2azr.js";
import { kfn } from "/$bunfs/root/chunk-a1t20b69.js";
import { ej, p8t, DA, C9n } from "/$bunfs/root/chunk-wwrqj8m6.js";
import { Xyt, MNo, AHd, RHd, f8t, zBs } from "/$bunfs/root/chunk-j78hbbk5.js";
import { jC } from "/$bunfs/root/chunk-gxfgh1q1.js";
import { MG } from "/$bunfs/root/chunk-0n058epa.js";
import { Ez } from "/$bunfs/root/chunk-mc37xbez.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var fTi = {};
yo(fTi, {
  IS_WORKTREE_LAUNCH: () => Eur,
  SAVE_FAILURE: () => Mur,
  SIGN_IN_MARGIN_MS: () => Cur,
  default: () => fTi,
  earlyFetchVetoed: () => Aur,
  fetchRefreshesSignIn: () => xur,
  flagClientQuieted: () => Pur,
  isSavedSwitchOf: () => Iur,
  pluginTestFormOf: () => dTi,
  pluginTestGatesOf: () => cTi,
  pluginTestRefusal: () => uTi,
  savedFlags: () => Our,
  sessionHoldsEarlyFetch: () => Tur,
  signInNearsExpiry: () => Rur,
  switchFetched: () => Lur,
  switchSaveSettled: () => Dur,
});
var vur = "--";
function dTi(e) {
  let r = e[0] === "--file",
    s = e[0] !== vur && e.some((i) => i.startsWith("-"));
  return r ? "file" : s ? "other" : "run";
}
var Eur = !1;
async function Tur() {
  let e = i6();
  return (
    Gye() ||
    e?.policyHelpers != null ||
    e?.policyHelper != null ||
    import("/$bunfs/root/chunk-0dzetzep.js").then((r) =>
      r.pendingSettingsEnvBlocksEarlyFlagFetch(Eur),
    )
  );
}
var Aur = () =>
  Promise.resolve()
    .then(Tur)
    .catch(() => !0);
var Cur = 60000;
async function Rur() {
  let e = await rp();
  return e !== null && $b(e.expiresAt, Date.now() + Cur);
}
var xur = () =>
  Promise.resolve()
    .then(() => fT(ja) || Rur())
    .catch(() => !0);
function Pur() {
  if (Ovt()) ys().then(wao, wao);
}
var Our = f(() =>
  u({
    cachedFeatureFlags: Te(o(), ce()).optional(),
    cachedGrowthBookFeatures: Te(o(), ce()).optional(),
  }),
);
function Iur(e) {
  let r = Our().safeParse(e),
    s = r.success ? Ez(r.data)?.[pT] : void 0;
  return typeof s === "boolean" ? s : ej;
}
var Mur =
  "the rollout switch was fetched, but its value could not be saved for the test files to read: the settings file is busy or cannot be written. Run the tests again";
async function Dur() {
  return (await ue(Mvt(), MG), MNo() && DA() && !zBs() && !Iur(await hye(void 0)) ? Mur : null);
}
var Lur = () =>
  RHd()
    .finally(Pur)
    .then(Dur)
    .catch(
      (e) => (
        t("claude plugin test: the hold for the rollout flag failed: " + d(e), { level: "error" }),
        null
      ),
    );
async function cTi({ helperError: e, form: r, envPin: s }) {
  if (r === "file") AHd();
  let i = e === null && r === "run",
    n = i ? ((await kfn(s))?.reason ?? null) : e,
    a = i && n === null && !MNo() && !(await Aur()) && !(await xur()) ? await Lur() : null;
  return (
    await p8t(),
    {
      helperError: n ?? a,
      isRolloutOn: DA(),
      isSwitchSaved: Xyt(),
      canLoadUserModules: !jC() && C9n(),
    }
  );
}
function uTi({ helperError: e, isRolloutOn: r, isSwitchSaved: s, canLoadUserModules: i }) {
  if (e !== null) return e;
  if (!r)
    return s
      ? `hooks modules are turned off in this process: ${f8t.saved}. Start \`claude\` once with network access, then run the tests again; if this message returns, installed mods are turned off remotely`
      : `hooks modules are turned off in this process: ${f8t.served}, and a plugin's tests run only while it is on`;
  return i
    ? void 0
    : "hooks modules are turned off here (disableAllHooks, allowManagedHooksOnly or a policy)";
}
export { vur, dTi, Eur, Tur, Aur, Cur, Rur, xur, Pur, Our, Iur, Mur, Dur, Lur, cTi, uTi, fTi };
