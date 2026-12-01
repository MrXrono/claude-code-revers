// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ge, zye } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Cs } from "/$bunfs/root/chunk-j85bstts.js";
import { xnn, Da } from "/$bunfs/root/chunk-jcvt2azr.js";
import {
  GEi,
  RAe,
  fur,
  tbo,
  $nl,
  VEi,
  qEi,
  Kxt,
  pur,
  Fhs,
  nbo,
  obo,
  mWn,
  mur,
  YEi,
} from "/$bunfs/root/chunk-wktga7am.js";
import { lur } from "/$bunfs/root/chunk-zrfkkbpd.js";
import { Otn } from "/$bunfs/root/chunk-mkxnexwf.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
async function C(e, t) {
  let { exitRefusingManagedConfig: n } = await import("/$bunfs/root/chunk-s77pe4j1.js");
  return n({
    message:
      e.message ??
      "Claude Code couldn't load your organization's settings, which it requires before a session can start.",
    reason: fur(e.decision),
    print: t,
    beforeExit: pur,
  });
}
function d(e, t) {
  return {
    surface: e ? "startup" : "noninteractive",
    authRecoveryCommand: !1,
    ...(t.afterSignIn === !0 && { afterSignIn: !0 }),
    ...(t.fetchFlag !== void 0 && { fetchFlag: t.fetchFlag }),
    ...(t.isFlagFetchHeld !== void 0 && { isFlagFetchHeld: t.isFlagFetchHeld }),
    ...(t.isFlagCacheEmpty !== void 0 && { isFlagCacheEmpty: t.isFlagCacheEmpty }),
  };
}
async function ebo(e = {}) {
  let t = e.interactive ?? !ye(),
    n = d(t, e),
    r = e.peek ?? tbo,
    a = r(n);
  if ((Cs("org_config_gate_phase_one"), a.decision.verdict !== "refused")) return;
  if (a.flagSource === "disk" || a.flagSource === "fallback") {
    let i = e.isFlagFetchHeld ?? mWn;
    if (i()) return;
    if (nbo(a.flagSource, i, e.isFlagCacheEmpty)) {
      if ((await mur(a.flag.budgetMs, e.fetchFlag), (a = r(n)), a.decision.verdict !== "refused"))
        return;
    }
  }
  return (await Kxt(a, a.outcomes), l(a, n, t, e));
}
async function hfn(e = {}) {
  let t = e.interactive ?? !ye(),
    n = d(t, e),
    r = await (e.evaluate ?? $nl)(n);
  if ((Cs("org_config_gate_phase_two"), !RAe(r.decision))) return;
  return l(r, n, t, e);
}
async function UEi(e, t, n) {
  if (n || !lur(t)) return;
  let [{ heldLauncherSignInRefusal: r }, { refuseHeadlessStart: a }] = await Promise.all([
    import("/$bunfs/root/chunk-44an60n0.js"),
    import("/$bunfs/root/chunk-s77pe4j1.js"),
  ]);
  return (r(t), a(e, t));
}
async function BEi(e, t = {}) {
  let n = d(!1, t),
    { armed: r } = await p(n, t);
  if (
    (Cs("org_config_gate_headless"),
    !r && (t.cloudArm === !0 || !zye() || xnn() || !X(Otn, { safe: !0 })))
  )
    return;
  let a = t.readPolicySlot ?? (() => ge("policySettings")),
    i = a(),
    o = await e();
  if (!o.valid && (r || lur(o))) return o;
  if (r) await hfn({ ...t, interactive: !1 });
  return (t.settingsInHand ?? (() => ["ok", "none_configured"].includes(GEi().reason)))() &&
    a() === i
    ? o
    : void 0;
}
async function Kjd(e = {}) {
  let t = d(!0, e),
    n = await p(t, e);
  if ((Cs("org_config_gate_launch_lane"), !n.armed)) return;
  if (!RAe(n.decision)) {
    Kxt(n, n.outcomes);
    return;
  }
  if (!(e.attended ?? !Da()) || e.showBlockedScreen === void 0)
    return (await (e.retryFetches ?? Fhs)(), hfn({ ...e, interactive: !0 }));
  return (await Kxt(n, n.outcomes), l(n, t, !0, { ...e, retryFirst: !0 }));
}
async function p(e, t) {
  let n = t.peek ?? tbo,
    r = n(e);
  if (obo(r, t.isFlagFetchHeld, t.isFlagCacheEmpty)) await YEi(t.fetchFlag), (r = n(e));
  return VEi(r, () => n(e), t.primeSettingsCacheAge);
}
async function l(e, t, n, r) {
  let a = r.exit ?? ((c) => C(c, r.printMessage)),
    i = r.reportFinal ?? Kxt;
  if (!n || !(r.attended ?? !Da())) {
    let c = e;
    if (!n) {
      let f = await h(e, t, r);
      if (f !== void 0) {
        if (!RAe(f.decision)) {
          await i(f, void 0, { outcome: "passed", recoveredAfterMs: f.decision.blockedMs });
          return;
        }
        c = f;
      }
    }
    return (await i(c, void 0, { outcome: "exit" }), a(c));
  }
  let o = await r.showBlockedScreen?.();
  if (o === void 0) return (await i(e, void 0, { outcome: "exit" }), a(e));
  let s = r.now ?? (() => performance.now()),
    u = s() - e.decision.blockedMs,
    g = e,
    m = 0,
    O = await o(
      e,
      async () => (
        await (r.retryFetches ?? Fhs)(),
        (m += 1),
        (g = (r.reevaluate ?? qEi)(t, Math.max(0, Math.round(s() - u)), m)),
        g
      ),
      { retryNow: r.retryFirst === !0 },
    );
  if (O === "passed") {
    await i(g, void 0, { outcome: "passed", recoveredAfterMs: Math.max(0, Math.round(s() - u)) });
    return;
  }
  return (await i(g, void 0, { outcome: O }), a(g));
}
async function h(e, t, n) {
  let { decision: r, flag: a } = e;
  if (r.verdict !== "blocked" || r.reason !== "unavailable_credential_refresh") return;
  let i = a.budgetMs - r.blockedMs;
  if (i <= 0) return;
  let o = n.now ?? (() => performance.now()),
    s = o();
  await ue(
    (n.retryFetches ?? Fhs)().catch(() => {}),
    i,
  );
  let u = Math.max(0, Math.round(o() - s));
  return (n.reevaluate ?? qEi)(t, r.blockedMs + u, 1);
}
export { ebo, hfn, UEi, BEi, Kjd };
