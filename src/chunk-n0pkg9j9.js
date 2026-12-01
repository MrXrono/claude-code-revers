// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, YGt } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, QW } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ut } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var d = 30000;
function f() {
  return {
    activityCallback: null,
    refcount: 0,
    mainLoopRefcount: 0,
    parkedOnUser: 0,
    parkGeneration: 0,
    activeReasons: new Map(),
    oldestActivityStartedAt: null,
    heartbeatTimer: null,
    idleTimer: null,
    cleanupHandle: null,
  };
}
var u = "cli",
  p = 1000;
class v {
  activityKey = () => u;
  mainLoopActivityListener = null;
  nestedChainDropListener = null;
  criticalPathWaitListener = null;
  workStarted = ze();
  processSlept = ze();
  statesByKey = new Map();
  evictedKeys = new Set();
  setActivityKey(e) {
    this.activityKey = e;
  }
  currentKey() {
    return this.activityKey();
  }
  stateCount() {
    return this.statesByKey.size;
  }
  currentStateOrCreate() {
    let e = this.activityKey();
    if (this.evictedKeys.has(e)) return null;
    let t = this.statesByKey.get(e);
    if (!t) (t = f()), this.statesByKey.set(e, t);
    return t;
  }
  currentStateOrNull() {
    return this.statesByKey.get(this.activityKey()) ?? null;
  }
  reset() {
    for (let e of [...this.statesByKey.keys()]) this.evictKey(e);
    this.evictedKeys.clear(),
      (this.activityKey = () => u),
      (this.mainLoopActivityListener = null),
      (this.nestedChainDropListener = null),
      (this.criticalPathWaitListener = null),
      this.workStarted.clear(),
      this.processSlept.clear();
  }
  evictKey(e) {
    if ((this.evictedKeys.add(e), this.evictedKeys.size > p)) {
      let o = this.evictedKeys.values().next().value;
      if (o !== void 0) this.evictedKeys.delete(o);
    }
    let t = this.statesByKey.get(e);
    if (!t) return;
    if (t.heartbeatTimer !== null) clearInterval(t.heartbeatTimer);
    if (t.idleTimer !== null) clearTimeout(t.idleTimer);
    t.cleanupHandle?.(), this.statesByKey.delete(e);
  }
}
var S = new W(() => new v());
function r() {
  return S.of(F().host);
}
function y(e) {
  c(e),
    (e.heartbeatTimer = setInterval(
      (t) => {
        if (l(t)) {
          J("debug", "session_keepalive_parked_on_user", {
            refcount: t.refcount,
            parked_on_user: t.parkedOnUser,
          });
          return;
        }
        if (
          (J("debug", "session_keepalive_heartbeat", {
            refcount: t.refcount,
            main_loop_refcount: t.mainLoopRefcount,
            active: Object.fromEntries(t.activeReasons),
          }),
          s.CLAUDE_CODE_REMOTE_SEND_KEEPALIVES)
        )
          t.activityCallback?.();
      },
      d,
      e,
    ));
}
function m(e) {
  if ((c(e), e.activityCallback === null)) return;
  e.idleTimer = setTimeout(
    (t) => {
      J("info", "session_idle_30s"), (t.idleTimer = null);
    },
    d,
    e,
  );
}
function c(e) {
  if (e.idleTimer !== null) clearTimeout(e.idleTimer), (e.idleTimer = null);
}
function Pud(e) {
  let t = r().currentStateOrCreate();
  if (!t) return;
  if (((t.activityCallback = e), t.refcount > 0 && t.heartbeatTimer === null)) y(t);
}
function Oud() {
  let e = r().currentStateOrNull();
  if (!e) return;
  if (((e.activityCallback = null), e.heartbeatTimer !== null))
    clearInterval(e.heartbeatTimer), (e.heartbeatTimer = null);
  c(e);
}
function hso() {
  let e = r().currentStateOrNull();
  if (e && s.CLAUDE_CODE_REMOTE_SEND_KEEPALIVES) e.activityCallback?.();
}
function Iud() {
  return (r().currentStateOrNull()?.activityCallback ?? null) !== null;
}
function FAa(e) {
  r().mainLoopActivityListener = e;
}
function $Aa(e) {
  r().nestedChainDropListener = e;
}
function Mud(e) {
  r().nestedChainDropListener?.(e);
}
function UAa(e) {
  r().criticalPathWaitListener = e;
}
function KXs(e, t) {
  try {
    r().criticalPathWaitListener?.(e, t);
  } catch (o) {
    i(
      new A(
        `critical-path wait listener threw ${QW(o) ?? "a value of unknown class"}`,
        "critical-path wait listener threw",
      ),
    );
  }
}
function o2e(e) {
  return (r().currentStateOrNull()?.activeReasons.get(e) ?? 0) > 0;
}
function K3() {
  for (let e of r().statesByKey.values()) if (e.refcount > 0 && !l(e)) return !0;
  return !1;
}
function kIn(e) {
  return r().workStarted.subscribe(e);
}
function Dud(e) {
  return r().processSlept.subscribe(e);
}
function Lud(e) {
  r().processSlept.emit(e);
}
function Nat() {
  return r().currentStateOrNull()?.mainLoopRefcount ?? 0;
}
function zge() {
  return YGt() || Nat() > 0;
}
function fE(e, t) {
  let o = r(),
    n = o.currentStateOrCreate();
  if (!n) return;
  if ((n.refcount++, t === void 0))
    n.mainLoopRefcount++, o.mainLoopActivityListener?.(n.mainLoopRefcount);
  if ((n.activeReasons.set(e, (n.activeReasons.get(e) ?? 0) + 1), n.refcount === 1)) {
    if (
      ((n.oldestActivityStartedAt = Date.now()),
      n.activityCallback !== null && n.heartbeatTimer === null)
    )
      y(n);
  }
  if (n.refcount - n.parkedOnUser === 1) o.workStarted.emit();
  if (n.cleanupHandle === null) {
    let a = o.activityKey();
    n.cleanupHandle = Ut(async () => {
      J("info", "session_activity_at_shutdown", {
        owner_key: a,
        refcount: n.refcount,
        active: Object.fromEntries(n.activeReasons),
        oldest_activity_ms:
          n.refcount > 0 && n.oldestActivityStartedAt !== null
            ? Date.now() - n.oldestActivityStartedAt
            : null,
      });
    });
  }
}
function pE(e, t) {
  let o = r(),
    n = o.currentStateOrNull();
  if (!n) return;
  if (n.refcount > 0) n.refcount--;
  if (t === void 0)
    if (n.mainLoopRefcount > 0)
      n.mainLoopRefcount--, o.mainLoopActivityListener?.(n.mainLoopRefcount);
    else J("warn", "session_activity_main_loop_underflow", { reason: e });
  let a = (n.activeReasons.get(e) ?? 0) - 1;
  if (a > 0) n.activeReasons.set(e, a);
  else n.activeReasons.delete(e);
  if (n.refcount === 0) {
    if (n.parkedOnUser > 0)
      J("warn", "session_activity_parked_leaked", { parked_on_user: n.parkedOnUser }),
        (n.parkedOnUser = 0),
        n.parkGeneration++;
    if (n.heartbeatTimer !== null) clearInterval(n.heartbeatTimer), (n.heartbeatTimer = null), m(n);
  }
}
function ez() {
  if (s.CLAUDE_CODE_DISABLE_AWAITING_USER_IDLE) return () => {};
  let e = r(),
    t = e.currentStateOrNull();
  if (!t) return () => {};
  if (t.parkedOnUser >= t.refcount)
    return (
      J("warn", "session_activity_parked_exceeds_refcount", {
        refcount: t.refcount,
        parked_on_user: t.parkedOnUser,
      }),
      () => {}
    );
  t.parkedOnUser++;
  let o = t.parkGeneration,
    n = !1;
  return () => {
    if (n) return;
    if (((n = !0), t.parkGeneration === o && t.parkedOnUser > 0)) {
      if ((t.parkedOnUser--, t.refcount - t.parkedOnUser === 1)) e.workStarted.emit();
    }
  };
}
function gso() {
  let e = r().currentStateOrNull();
  return e !== null && l(e);
}
function l(e) {
  return (
    !s.CLAUDE_CODE_DISABLE_AWAITING_USER_IDLE &&
    e.parkedOnUser > 0 &&
    e.refcount - e.parkedOnUser <= 0
  );
}
export {
  Pud,
  Oud,
  hso,
  Iud,
  FAa,
  $Aa,
  Mud,
  UAa,
  KXs,
  o2e,
  K3,
  kIn,
  Dud,
  Lud,
  Nat,
  zge,
  fE,
  pE,
  ez,
  gso,
};
