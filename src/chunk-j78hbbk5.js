// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, rn, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import {
  jat,
  pT,
  ZZs,
  EOe,
  Er,
  $s,
  W4,
  eY,
  Ovt,
  Rd,
  ys,
  In,
  S,
  uh,
  ZP,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { jY, Up, g1, y_e } from "/$bunfs/root/chunk-km97xqf9.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { ej, LNo, p8t, qBs, Bkn, DA } from "/$bunfs/root/chunk-wwrqj8m6.js";
import { mad } from "/$bunfs/root/chunk-qfz87zr9.js";
import { Ww } from "/$bunfs/root/chunk-gxfgh1q1.js";
import { MG, TGo, VHe, lce } from "/$bunfs/root/chunk-0n058epa.js";
import { lie } from "/$bunfs/root/chunk-8m0jzpk6.js";
import { Wb } from "/$bunfs/root/chunk-qgt4bfek.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var H = (o) => Ovt() || jat(o);
var d8t = (o) => jat(o) && !Ovt();
var A = (o) => o.hasHeld || d8t(o);
var Ukn = (o) => ZZs.of(o).fetchHold;
function CJ() {
  return Ukn(F().host);
}
var N = () => (ye() || A(CJ())) && H(CJ()) && !$s() && !W4() && In(pT, ej).source === "fallback";
var Xyt = () => Rd() && In(pT, ej).source === "disk" && qBs();
var K = () => A(CJ()) && Xyt() && DA();
var v = () => H(CJ()) && Xyt() && !DA();
var z = () => v() && eY();
var MNo = () => W4() || uh(In(pT, ej).source);
function J5e() {
  try {
    return In(pT, ej).source === "disabled";
  } catch (o) {
    return (i(o), !1);
  }
}
var Dq = () => VHe() && Tn() && (!MNo() || J5e());
function AHd() {
  LNo.isFollowed = !0;
}
function c8t() {
  let o = Z();
  if (Dq() && o.hooksModulesWakeBound === "ahead")
    (o.hooksModulesWakeBound = "passed"),
      t(
        `the rollout flag (${pT}) is not answered within this wake's wait: the organization's hooks modules load at what the switch reads, a person's wait for the answer`,
      );
}
var R = 60000;
var C =
  "Mods you installed aren't running in this session. Your organization's settings couldn't be read, so it isn't known whether it allows them.";
var D = "the follow of the rollout switch did not end and is given up";
function V(o) {
  return o instanceof Error && o.message === D ? "timeout" : "load_failed";
}
var cHr =
  "installed mods are off for now: the rollout switch for them reads off; they load again when it reads on, and built-in mods keep running";
function x() {
  let o = Z().hooksModulesSwitchRead;
  return o !== void 0 && !Xyt() && !Dq() && (o.isLoadOwed || o.isOn !== DA());
}
function T() {
  let o = Z().hooksModulesSwitchRead;
  return o !== void 0 && o.isOn && x() && !DA();
}
function FLt(o, e, n) {
  let r = Z(),
    { hooksModulesSwitchRead: a, hooksModulesSwitchFollowing: l } = r;
  if (l !== void 0) return l.then(() => (T() ? (FLt(o, e, n) ?? void 0) : void 0)).catch(i);
  if (a === void 0 || !x()) return null;
  let f = DA(),
    h = r.loadedModules.length;
  t(
    `installed plugins' hooks modules ${f ? "load" : "unload"}: the rollout flag (${pT}) reads ${f ? "on" : "off"} in a running session`,
  );
  let p = () => {
      r.hooksModulesSwitchRead = { ...(r.hooksModulesSwitchRead ?? a), isOn: !1 };
    },
    g = (f ? Promise.resolve() : Promise.resolve().then(n).then(p, i)).then(o),
    L = () => {
      r.hooksModulesSwitchRead = { ...(r.hooksModulesSwitchRead ?? a), isLoadOwed: !0 };
    };
  g.catch(L);
  let M = rn(g, R, D)
    .then(
      () => {
        c("plugin_function_hooks_switch_followed", { is_turned_on: f });
      },
      (k) => {
        L(),
          m("plugin_function_hooks_switch_followed", V(k), { is_turned_on: f }),
          t(
            `installed plugins' hooks modules: the load that follows the rollout flag failed: ${d(k)}`,
            { level: "error" },
          );
      },
    )
    .then(() => {
      if (!f && r.loadedModules.length < h) e(cHr);
    })
    .catch(i)
    .finally(() => {
      r.hooksModulesSwitchFollowing = void 0;
    });
  return ((r.hooksModulesSwitchFollowing = M), M);
}
function dot() {
  let o = Z().hooksModulesSwitchRead?.isManagedPending === !0;
  try {
    let e = !DA() && In(pT, ej).source === "payload";
    return o && VHe() && Tn() && !e;
  } catch (e) {
    return (i(e), o);
  }
}
function w(o, e, n) {
  let r = Z();
  if (J5e()) c8t();
  let a = r.hooksModulesWakeBound === "taken",
    l = r.hooksModulesWakeBound === "passed" && Dq(),
    u = !(r.hooksModulesWakeBound === "ahead" && Dq()) && dot();
  if (
    !(
      r.hooksModulesSwitchRead !== void 0 &&
      r.hooksModulesSwitchFollowing === void 0 &&
      (l || u || a)
    )
  )
    return null;
  if (a && !u) {
    if (((r.hooksModulesWakeBound = "loaded"), r.hooksModulesSwitchRead?.isPersonsOut === !0)) e(C);
    return null;
  }
  let h = rn(o(), R, "the load at the end of the wake's wait did not end and is given up")
    .then(
      () => {
        let p = r.hooksModulesSwitchRead,
          E = p?.isManagedPending !== !0;
        if (E) r.hooksModulesWakeBound = "loaded";
        if (E && p?.isPersonsOut === !0) e(C);
      },
      (p) => {
        t(
          `the load of an organization's hooks modules at the end of the wake's wait failed: ${d(p)}`,
          { level: "error" },
        );
      },
    )
    .finally(() => {
      r.hooksModulesSwitchFollowing = void 0;
    });
  return (
    (r.hooksModulesSwitchFollowing = h),
    h.then(() => (T() ? (FLt(o, e, n) ?? void 0) : void 0)).catch(i)
  );
}
function CHd(o) {
  let { registry: e } = o,
    n = o.isSetKnown && o.isLoadFaultless && o.unmet.length === 0,
    r = !n && e.hooksModulesWakeBound === "taken",
    a = n && e.hooksModulesWakeBound === "passed" && Dq() && J5e();
  if (r) e.hooksModulesWakeBound = "passed";
  if (a) e.hooksModulesWakeBound = "taken";
}
async function Y() {
  return (
    await ys().catch(() => {
      return;
    }),
    z()
      ? ys().catch(() => {
          return;
        })
      : void 0
  );
}
function y() {
  return Dq() ? (s.CLAUDE_CODE_FLAG_FETCH_WAIT_MS ?? TGo) : MG;
}
var j = () => Math.max(0, y() - mad());
function A9n() {
  try {
    return $s() || W4() || In(pT, ej).source === "payload";
  } catch {
    return !1;
  }
}
function q(o) {
  let e = o.timedOut,
    n = !e && A9n();
  return e
    ? `no answer within ${y()}ms`
    : n
      ? "the flag payload landed"
      : "the fetch settled with no payload";
}
async function u8t(o = ys) {
  let e = await lce({ initialize: o, budgetMs: j() });
  t(
    `installed plugins' hooks modules held ${Math.round(e.waitMs)}ms for the rollout flag (${pT}): ` +
      q(e),
  );
}
async function RHd() {
  return MNo() ? void 0 : u8t();
}
var Q = 30000;
function X(o) {
  return d8t(o) && EOe() ? o.over.promise : Promise.resolve();
}
var DNo = (o) => ue(X(o), Q);
async function xHd() {
  await p8t();
  let o = v(),
    e = N() || K(),
    n = (o || e) && !Dq(),
    r = o ? Y : ys;
  if (n) await DNo(CJ());
  return n ? u8t(r) : void 0;
}
var J = {
  override: "from a local override",
  payload: "from GrowthBook (this session's payload)",
  disk: "from GrowthBook (the disk cache of an earlier session)",
  disabled:
    "from the default (GrowthBook is off for this session: a third-party provider, or telemetry opted out)",
  fallback: "from the default (a cold GrowthBook cache, no payload yet)",
};
var P = 60000;
function oo(o = Date.now()) {
  let e = Z(),
    n = e.hooksModulesSwitchRereading;
  if (n !== void 0) return n;
  let r = e.hooksModulesSwitchRead;
  if (!(r !== void 0 && Tn() && o - r.askedAt >= P)) return null;
  e.hooksModulesSwitchRead = { ...r, askedAt: o };
  let f = (
    r.askedAt === 0
      ? u8t()
      : lce({ initialize: () => ZP().then(ys), budgetMs: MG }).then(() => {
          return;
        })
  ).finally(() => {
    e.hooksModulesSwitchRereading = void 0;
  });
  return ((e.hooksModulesSwitchRereading = f), f);
}
function U(o, e, n) {
  let r = () => FLt(o, e, n) ?? w(o, e, n),
    a = oo();
  return a !== null ? a.catch(i).then(() => (c8t(), r() ?? void 0)) : r();
}
function PHd(o) {
  if (!(Xyt() && !DA())) return;
  let n = Er(() => {
    if (!A9n()) return;
    if ((n(), DA()))
      t(
        `installed plugins' hooks modules load late: the rollout flag (${pT}) answered on after the load went on over a saved off`,
      ),
        o();
  });
}
var f8t = {
  served: "the rollout switch served off",
  saved: "the rollout switch was saved off by an earlier session and is not refreshed yet",
  unanswered:
    "this wake's flag fetch has not answered the rollout switch; they load at a turn start once it reads on",
  unfetched:
    "this wake fetches no rollout switch; an organization's load at once, a person's once the organization's settings have been read",
  unfetchedOut:
    "this wake fetches no rollout switch and the organization's settings could not be read; an organization's load at once, a person's stay out for this wake",
};
function GBs() {
  let o = Dq() && DA(),
    e = Xyt(),
    n = o && J5e();
  if (n && Z().hooksModulesSwitchRead?.isPersonsOut === !0) return f8t.unfetchedOut;
  return n ? f8t.unfetched : o ? f8t.unanswered : e ? f8t.saved : f8t.served;
}
function eo(o, e, n) {
  let r = Z(),
    a = r.loadedModules.length;
  return Promise.resolve()
    .then(o)
    .then(() => {
      if (r.loadedModules.length < a) e(cHr);
      n();
    });
}
function OHd() {
  return J[In(pT, ej).source];
}
var CBl = [
  "NODE_ENV",
  "CLAUDE_CODE_DISABLE_FEATURE_FLAGS",
  "DISABLE_GROWTHBOOK",
  "DISABLE_TELEMETRY",
  "DO_NOT_TRACK",
  "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC",
  "CLAUDE_CODE_GB_DISK_CACHE_WHEN_TELEMETRY_OFF",
  "CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST",
  "CLAUDE_CODE_CUSTOM_OAUTH_URL",
  "CLAUDE_INTERNAL_FC_OVERRIDES",
  ...Wb,
];
function IHd(o, e, n) {
  let r = U(o, e, n);
  return r === null
    ? null
    : ue(r, lie)
        .then(() => {
          return;
        })
        .catch(i);
}
var ONo = 180000;
class to {
  busy = !1;
  running = null;
  key = null;
  edgeAt = 0;
  busySince = 0;
  idleWaiters = new Set();
  endWaiters = new Set();
  valveTimer = null;
}
var de = new Ue(() => new to());
function _() {
  return de.of(F());
}
function ro(o) {
  if (o.valveTimer !== null) clearTimeout(o.valveTimer), (o.valveTimer = null);
  let e = [...o.idleWaiters];
  o.idleWaiters.clear(), so(e);
}
function so(o) {
  for (let e of o) queueMicrotask(e);
}
function INo(o, e = null) {
  let n = _(),
    r = e === null || e === n.key;
  if (o ? n.busy && r : !n.busy || !r) return;
  if (n.busy) ro(n), so([...n.endWaiters]), n.endWaiters.clear();
  (n.busy = o),
    (n.running = o ? Symbol("foreground turn") : null),
    (n.key = o ? e : null),
    (n.busySince = o ? performance.now() : 0),
    (n.edgeAt = Date.now());
}
function HLt() {
  return _().busy;
}
function $kn() {
  return _().running;
}
function NLt(o) {
  let e = _();
  if (e.busy) e.endWaiters.add(o);
  else queueMicrotask(o);
}
function dHr() {
  return _().edgeAt;
}
function WBs(o = performance.now(), e = ONo) {
  let n = _();
  return n.busy && o - n.busySince < e;
}
function TBl(o = performance.now(), e = ONo) {
  let n = _();
  return n.busy && o - n.busySince >= e;
}
function ABl(o, e, n = ONo) {
  if (e.aborted) return () => {};
  let r = _(),
    a = !1,
    l = () => {
      if ((e.removeEventListener("abort", u), !a && !e.aborted)) o();
    },
    u = () => {
      (a = !0), r.idleWaiters.delete(l), e.removeEventListener("abort", u);
    };
  if (!WBs(performance.now(), n)) return (queueMicrotask(l), u);
  if ((r.idleWaiters.add(l), e.addEventListener("abort", u, { once: !0 }), r.valveTimer === null)) {
    let f = r.busySince + n - performance.now();
    (r.valveTimer = setTimeout(ro, Math.max(0, f), r)), r.valveTimer.unref?.();
  }
  return u;
}
function MHd(o) {
  let e = { isStopped: !1, isWaiting: !1 };
  function n() {
    if (((e.isWaiting = !1), !e.isStopped && x())) o();
  }
  let r = Er(() => {
    if (!e.isWaiting && x()) (e.isWaiting = !0), NLt(n);
  });
  return () => {
    (e.isStopped = !0), r();
  };
}
function DHd(o, e, n) {
  let r = Z();
  if (
    !(
      r.hooksModulesWakeBound === "ahead" &&
      r.hooksModulesSwitchRead !== void 0 &&
      r.hooksModulesSwitchFollowing === void 0 &&
      Dq()
    )
  )
    return null;
  let l = DNo(CJ())
    .then(() => u8t())
    .then(
      () => ((r.hooksModulesSwitchFollowing = void 0), c8t(), FLt(o, e, n) ?? w(o, e, n) ?? void 0),
    )
    .catch(i)
    .finally(() => {
      if (r.hooksModulesSwitchFollowing === l) r.hooksModulesSwitchFollowing = void 0;
    });
  return ((r.hooksModulesSwitchFollowing = l), l);
}
var zBs = () => Bkn() !== S(pT, ej);
function LHd(o) {
  let e = o.registry.hooksModulesSwitchRead;
  if (e?.isManagedPending !== !0) return !1;
  if (!(o.isSetKnown && o.isLoadFaultless && o.unmet.length === 0))
    return (
      t(
        `the load of an organization's hooks modules stays owed: its set ${o.isSetKnown ? "is known" : "is not known yet"}, the load ${o.isLoadFaultless ? "ran" : "did not run faultless"}, ${o.unmet.length} named plugin(s) not found or not loaded`,
      ),
      !1
    );
  return (
    (o.registry.hooksModulesSwitchRead = o.isDecided ? { ...e, isManagedPending: !1 } : void 0), !0
  );
}
var VJi = "Your organization's mods could not be loaded, so this turn was not run.";
async function io(o, e, n, r) {
  let a = Z(),
    l = { isEnded: !1 },
    u = { wake: () => {} },
    f = new Set(),
    h = new AbortController(),
    p = Er(() => u.wake()),
    E = a.hookRegistrationEnded.subscribe(() => u.wake()),
    g = { hasMoved: !1, passesBefore: 0 },
    L = y_e(() => {
      (g.hasMoved = !0), (g.passesBefore = a.hookRegistrationEpoch), u.wake();
    }),
    M = () => g.hasMoved && a.hookRegistrationEpoch === g.passesBefore,
    k = { isPassed: !1 },
    b = { isMet: !1 },
    B = () => !l.isEnded && !k.isPassed && !b.isMet && dot(),
    lo = G(n, h.signal).then(() => {
      k.isPassed = !0;
    });
  e.then(() => {
    l.isEnded = !0;
  });
  try {
    while (B()) {
      let I = { isOver: !1 },
        fo = G(P, h.signal, { unref: !0 }).then(() => {
          I.isOver = !0;
        }),
        mo = M(),
        W = Promise.resolve()
          .then(() => o(mo))
          .catch(i);
      g.hasMoved = !1;
      while (B() && !I.isOver && !(M() && f.has(W))) {
        let uo = new Promise((O) => {
            u.wake = O;
          }),
          po = [W, a.hooksModulesSwitchFollowing, ...a.hookRegistrationsInFlight]
            .flatMap((O) => (O === void 0 || f.has(O) ? [] : [O]))
            .map((O) => Promise.allSettled([O]).then(() => f.add(O)));
        await Promise.race([fo, lo, e, uo, ...po]),
          (b.isMet = !k.isPassed && f.has(W) && !M() && r());
      }
    }
    return k.isPassed ? "limit" : b.isMet ? "dead-end" : "released";
  } finally {
    h.abort(), p(), E(), L();
  }
}
var no = 300000;
var ao = "Waiting for your organization's mods to load.";
function KBs(o, e) {
  let n = Z(),
    a = `${g1() ? "ended" : "under way"} since reset ${jY()}`,
    l = Up() ?? a,
    u = n.organizationsStatusLoad;
  if (!e && u?.standing === l) return u.pass;
  let f = Promise.resolve().then(o),
    h = { standing: l, pass: f },
    p = () => {
      if (n.organizationsStatusLoad === h) n.organizationsStatusLoad = void 0;
    };
  return ((n.organizationsStatusLoad = h), f.then(p, p), f);
}
var VBs = "Your organization's policy could not be read, so this session cannot run a turn.";
function HHd(o, e, n, r, a) {
  if (!dot()) return null;
  let l = { isEnded: !1 },
    u = { end: "released" },
    f = () => Z().hooksModulesSwitchRead?.isManagedPending === !0,
    h = () => FLt(o, e, n) ?? w(o, e, n);
  return (
    r.then(() => {
      l.isEnded = !0;
    }),
    Promise.resolve()
      .then(() => e(ao))
      .catch(i)
      .then(() => io((p) => U(p ? () => KBs(o, !1) : o, e, n), r, no, a))
      .then((p) => {
        u.end = p;
      })
      .catch(i)
      .then(() => (!dot() && f() ? ue(eo(n, e, h), lie) : void 0))
      .catch(i)
      .then(() => {
        let p = u.end === "dead-end";
        if (!dot()) return { kind: "start" };
        return l.isEnded ? { kind: "ended" } : { kind: "failed", message: p ? VBs : VJi };
      })
  );
}
function RBl() {
  let o = Z();
  if (o.hooksModulesSwitchRead === void 0 && Me())
    o.hooksModulesSwitchRead = {
      isOn: !1,
      askedAt: 0,
      isLoadOwed: !0,
      isManagedPending: !0,
      isPersonsOut: !1,
    };
}
function Me() {
  try {
    return Ww() === void 0 && Dq();
  } catch {
    return !0;
  }
}
export {
  d8t,
  ONo,
  INo,
  HLt,
  $kn,
  NLt,
  dHr,
  WBs,
  TBl,
  ABl,
  Ukn,
  CJ,
  Xyt,
  MNo,
  J5e,
  Dq,
  AHd,
  c8t,
  cHr,
  FLt,
  dot,
  CHd,
  A9n,
  u8t,
  RHd,
  DNo,
  xHd,
  PHd,
  f8t,
  GBs,
  OHd,
  CBl,
  IHd,
  MHd,
  DHd,
  zBs,
  LHd,
  VJi,
  KBs,
  VBs,
  HHd,
  RBl,
};
