// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Em } from "/$bunfs/root/chunk-cvwep0y9.js";
import { at, ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import {
  P2,
  SPs,
  nIs,
  UKi,
  I6e,
  yPl,
  N8,
  PLe,
  XPr,
  fL,
  uHo,
  H$s,
  dLr,
  K9i,
  cLr,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Dn, QUs } from "/$bunfs/root/chunk-vtkgx540.js";
import { yn } from "/$bunfs/root/chunk-amve48s7.js";
import { tF } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { pl } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { Lt } from "/$bunfs/root/chunk-km97xqf9.js";
import { Us } from "/$bunfs/root/chunk-jcvt2azr.js";
import { o, x, j, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { nl } from "/$bunfs/root/chunk-4011cz61.js";
import { Mf } from "/$bunfs/root/chunk-dkyakv15.js";
import { Jbt } from "/$bunfs/root/chunk-n8pccja5.js";
import { $n } from "/$bunfs/root/chunk-swy8w906.js";
import { wt, fm } from "/$bunfs/root/chunk-e94tej22.js";
import { pk } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { pf } from "/$bunfs/root/chunk-nmxv13n0.js";
import { O0t, Y9t } from "/$bunfs/root/chunk-y58dfkdm.js";
import { o2e, Nat } from "/$bunfs/root/chunk-n0pkg9j9.js";
import { J2, b_t, e9, Rde, gvn, I8t } from "/$bunfs/root/chunk-x1s1f3cm.js";
import { qLt } from "/$bunfs/root/chunk-j2eckxh2.js";
import { nT } from "/$bunfs/root/chunk-h783r0rr.js";
import { Nl } from "/$bunfs/root/chunk-vwpy417g.js";
import { Kze } from "/$bunfs/root/chunk-g094wmcq.js";
import { gg, qge } from "/$bunfs/root/chunk-8t269xcn.js";
import { vn } from "/$bunfs/root/chunk-tvkg5ts3.js";
var ne = 200,
  te = 1000,
  oe = 8,
  q = 2,
  se = 5000;
function ie(e) {
  if (e.head === "ended_by_hook" || e.hasFoldTakenPrompt || !e.isLocalTurnActive)
    return { action: "stand_by" };
  if (e.isHeldByDialog) return { action: "wait", reason: "held_by_dialog" };
  if (e.head === "not_ready" || !e.isLocalTurnRunning)
    return { action: "wait", reason: "not_ready" };
  if (e.head === "behind_earlier") return { action: "wait", reason: "behind_earlier" };
  if (e.holderCount > e.unmovableHolderCount) return { action: "background" };
  if (e.isCompacting) return { action: "wait", reason: "compacting" };
  if (e.isAwaitingMovedResult) return { action: "wait", reason: "moved_result" };
  if (e.holderCount > 0 || e.isExecuting) {
    if (!e.isUnmovableGraceOver) return { action: "wait", reason: "unmovable_grace" };
    return e.isBackgroundingDisabled ? { action: "cancel" } : { action: "interrupt" };
  }
  if (!e.isMainRequestInFlight) return { action: "wait", reason: "not_sampling" };
  return { action: "interrupt" };
}
function avo(e) {
  let n = new Map(),
    r = new Set();
  for (let s = e.length - 1; s >= 0; s--) {
    let l = e[s];
    if (l.type === "assistant") {
      for (let d of l.message.content) if (d.type === "tool_use") n.set(d.id, d.name);
      continue;
    }
    if (l.type !== "user") continue;
    let h = l.message.content;
    if (!P2(h)) {
      if (l.isMeta !== !0) break;
      continue;
    }
    for (let d of h) if (typeof d !== "string" && d.type === "tool_result") r.add(d.tool_use_id);
  }
  for (let s of r) n.delete(s);
  return n;
}
function Y(e, n, r, s, l = !1) {
  let h = e.findIndex((y) => y.uuid !== void 0 && n.has(y.uuid) && y.priority !== "now"),
    d = e[h],
    g = d?.uuid;
  if (d === void 0 || g === void 0) return null;
  let p = d.priority === "later" ? "later" : "next";
  if (d.drainOnly === !0 && d.promptSubmitted !== void 0)
    return { head: "ended_by_hook", uuid: g, priority: p };
  let b = e.slice(0, h);
  if (
    e.some((y) => y.screeningPending === !0 && y.agentId === s) ||
    r.isFoldInFlight(g) ||
    r.isMidTurnFoldSuspended() ||
    b.some((y) => y.priority === "now" && y.agentId === s)
  )
    return { head: "not_ready", uuid: g, priority: p };
  if (!l && b.some((y) => y.agentId === s && (y.mode === "prompt" || y.mode === "bash") && !Kze(y)))
    return { head: "behind_earlier", uuid: g, priority: p };
  return { head: "deliverable", uuid: g, priority: p };
}
class AVt {
  #n;
  #e = new Map();
  #o = null;
  #h = [];
  #y = !1;
  #S = "";
  #m = !1;
  #s = 0;
  #a = null;
  #d = !1;
  #i = new Set();
  #b = 0;
  #f = 0;
  #t = null;
  #l = !1;
  #p = 0;
  #_ = !1;
  constructor(e) {
    this.#n = e;
  }
  sendQueuedNow = () => ((this.#t = null), this.#v(fL));
  sendNow(e) {
    let n = !1;
    return (
      this.#r(() => {
        let { transcript: r, taskRegistry: s } = this.#n,
          l = avo(r.getSnapshot()),
          h = re(Object.values(s.all()), l);
        if (qge() && !SPs() && [...l.keys()].some((p) => !h.includes(p))) return;
        (this.#t = e), this.#k();
        let d = this.#e.size === 0,
          g = e();
        if (((n = this.#v((p) => g.has(p))), n && d)) h.forEach((p) => this.#i.add(p));
      }),
      n
    );
  }
  isSendingQueued() {
    let e = this.#d || this.#m;
    return (
      this.#t === null &&
      this.#n.messageQueue
        .getCommandQueueSnapshot()
        .some(({ uuid: n, priority: r }) => n !== void 0 && this.#e.has(n) && (!e || r === "now"))
    );
  }
  sendAgentMessageNow() {
    if (((this.#l = !0), (this.#p = 0), this.#v(() => !0))) this.#o?.(), this.#A();
    return this.#p;
  }
  #M(e, n) {
    let r = B(this.#n.turn.agentId);
    for (let s of e)
      if (
        s.uuid !== void 0 &&
        s.agentId === r &&
        s.mode === "prompt" &&
        n(s) &&
        !this.#e.has(s.uuid)
      )
        this.#e.set(s.uuid, { outcome: "undecided", raisedFrom: null });
  }
  #v(e) {
    let n = !1;
    return (
      this.#r(() => {
        if (this.#_) return;
        let { messageQueue: r, turn: s } = this.#n;
        if (!s.guard.isRunning && !s.guard.isDispatchingForModel) {
          this.#c();
          return;
        }
        let l = B(s.agentId);
        if ((this.#M(r.getCommandQueueSnapshot(), e), this.#e.size === 0)) return;
        let h = Y(r.getCommandQueue(), this.#e, r, l, this.#t !== null)?.head;
        if (h === "behind_earlier" || h === "ended_by_hook") {
          this.#c();
          return;
        }
        if (((n = !0), (this.#m = !1), (this.#d = !1), this.#h.length === 0))
          this.#h = [r.subscribe(this.#L), s.guard.subscribe(this.#E)];
        if (this.#o === null)
          this.#T(0),
            this.#a?.(),
            (this.#a = this.#n.clock.setTimeout(() => {
              this.#a = null;
            }, se));
      }),
      n
    );
  }
  moveHolders() {
    this.#r(() => {
      let { turn: e, transcript: n, taskRegistry: r } = this.#n;
      if (this.#_ || !Z(e) || gg()) return;
      let s = avo(n.getSnapshot()),
        l = Object.values(r.all());
      J(
        V(l, s, e.agentId),
        X(l, s, e.agentId).filter((h) => z(s, h)),
        r,
      );
    });
  }
  dispose() {
    (this.#_ = !0), this.#r(() => this.#c());
  }
  #T(e) {
    this.#o?.(), (this.#o = this.#n.clock.setTimeout(this.#A, e));
  }
  #u() {
    this.#o?.(),
      (this.#o = null),
      this.#a?.(),
      (this.#a = null),
      (this.#s = 0),
      this.#i.clear(),
      (this.#b = 0),
      (this.#f = 0);
  }
  #c() {
    this.#u();
    for (let e of this.#h.splice(0)) e();
    this.#I(),
      this.#e.clear(),
      (this.#t = null),
      (this.#y = !1),
      (this.#S = ""),
      (this.#m = !1),
      (this.#d = !1);
  }
  #g() {
    if (this.#e.size > 0) this.#T(this.#l ? te : ne);
  }
  #I() {
    for (let [e, n] of this.#e)
      if (n.raisedFrom !== null) {
        let r = n.raisedFrom;
        (n.raisedFrom = null), this.#n.messageQueue.demoteFromNow(e, r);
      }
  }
  #k() {
    let e = new Map(this.#n.messageQueue.getCommandQueueSnapshot().map((r) => [r.uuid, r])),
      n = this.#t?.();
    for (let [r, s] of this.#e) {
      let l = e.get(r);
      if (l !== void 0) {
        if (s.raisedFrom === null && n?.has(l) === !1) this.#e.delete(r);
        continue;
      }
      if ((this.#e.delete(r), this.#n.messageQueue.isFoldInFlight(r))) this.#d = !0;
      if (s.outcome !== "undecided" && s.outcome !== "delivered_early")
        a(this.#n.featureName, s.outcome);
    }
  }
  #L = () => {
    this.#r(() => {
      let [e] = this.#e.keys();
      if ((this.#k(), this.#e.size === 0)) {
        this.#c();
        return;
      }
      if (this.#d) {
        this.#u();
        return;
      }
      let [n] = this.#e.keys();
      if (n !== e && (this.#o !== null || this.#n.turn.guard.isActive)) this.#T(0);
    });
  };
  #E = () => {
    this.#r(() => {
      let { guard: e } = this.#n.turn;
      if (!e.isActive) {
        (this.#m = !0), this.#u();
        return;
      }
      if (this.#m) this.#c();
    });
  };
  #A = () => {
    (this.#o = null),
      this.#r(() => {
        this.#R();
      });
  };
  #r(e) {
    try {
      e();
    } catch (n) {
      if ((i(n), (this.#p = null), !this.#y)) (this.#y = !0), m(this.#n.featureName, "check_threw");
    }
  }
  #R() {
    let { messageQueue: e, turn: n, transcript: r, session: s, taskRegistry: l } = this.#n;
    if ((this.#k(), this.#e.size === 0)) {
      this.#c();
      return;
    }
    if (this.#t !== null) {
      let S = this.#t(),
        _ = e.getCommandQueueSnapshot(),
        T = _.findLastIndex(({ uuid: k }) => k !== void 0 && this.#e.has(k));
      this.#M(_.slice(0, T), (k) => S.has(k));
    }
    let h = Y(e.getCommandQueue(), this.#e, e, B(n.agentId), this.#t !== null),
      d = h === null ? void 0 : this.#e.get(h.uuid),
      g = r.getSnapshot(),
      p = avo(g),
      b = Object.values(l.all()),
      y = V(b, p, n.agentId),
      w = n.guard.isActive && [...this.#e.values()].some((S) => S.raisedFrom !== null);
    if (w && !gg()) {
      if (
        (cLr(y, l),
        (this.#f = p.size > 0 ? this.#f + 1 : 0),
        (n.endsUnmovableShells || this.#t !== null) && this.#f > q)
      )
        for (let S of ae(b, p, y, n.agentId)) N8(S.id, l);
    }
    if (h === null || d === void 0) {
      if (w) this.#g();
      else this.#u();
      return;
    }
    let { head: I, uuid: L, priority: O } = h,
      E = X(b, p, n.agentId),
      R = (I6e.peek(s)?.list() ?? []).filter((S) => N(p, S.toolUseId)),
      M = gg(),
      A = M
        ? []
        : y.filter((S) => {
            if (!this.#l) return !0;
            let _ = H(S),
              T = _ === void 0 ? void 0 : yn().exclusiveCallQueuedBehind.get(_);
            return K9i(S, n.agentId) && !T?.isQueued() && !T?.mayYetBeQueued();
          }),
      G = M || (this.#l && ye()) ? [] : E.filter((S) => z(p, S) && !(this.#l && XPr(S))),
      C = n.readEvidence(this.#t !== null),
      U = g.at(-1);
    for (let S of this.#i) if (!p.has(S)) this.#i.delete(S);
    let W = y.length + E.length + R.length,
      K = y.length - A.length + (E.length - G.length),
      P = {
        head: I,
        hasFoldTakenPrompt: this.#d,
        isLocalTurnActive: n.guard.isActive,
        isLocalTurnRunning: Z(n),
        isHeldByDialog: C.isHeldByDialog,
        holderCount: W,
        unmovableHolderCount: this.#l && K > 0 ? W : K,
        isExecuting: C.isToolCallStarting || p.size > 0,
        isAwaitingMovedResult: this.#i.size > 0,
        isBackgroundingDisabled: M,
        isCompacting: C.isCompacting,
        isUnmovableGraceOver:
          this.#s >= q &&
          !(
            this.#a !== null &&
            p.size > 0 &&
            [...p.values()].every((S) => S === nl || (S === Nl && !C.isAskUp))
          ),
        isMainRequestInFlight:
          C.isMainRequestAnnounced &&
          !(
            U?.type === "assistant" &&
            (U.message.stop_reason !== null || U.isApiErrorMessage === !0)
          ) &&
          o2e("api_call") &&
          Nat() > 0,
      },
      v = ie(P),
      Q = `${v.action}${v.action === "wait" ? ` ${v.reason}` : ""} head=${I} holders=${P.holderCount} executing=${P.isExecuting}`;
    if (Q !== this.#S) (this.#S = Q), t(`[low-latency-submit] ${Q} agent=${n.agentId ?? "main"}`);
    switch (v.action) {
      case "stand_by":
        this.#u();
        return;
      case "wait":
        if (
          ((this.#s = v.reason === "unmovable_grace" ? this.#s + 1 : 0),
          v.reason === "moved_result" && ++this.#b >= oe)
        )
          this.#i.clear();
        if (v.reason !== "not_ready" && d.outcome === "undecided") d.outcome = v.reason;
        this.#g();
        return;
      case "background": {
        let S = d.outcome;
        d.outcome = "delivered_early";
        let _ = J(A, G, l),
          T = _.length,
          k = yPl(R);
        if (((T += k), (this.#p = T), k > 0)) _.push(...R.map((D) => D.toolUseId));
        if (this.#e.size > 0) {
          this.#b = 0;
          for (let D of _) if (D !== void 0) this.#i.add(D);
        }
        if (T === 0) {
          if (((d.outcome = S === "undecided" ? "nothing_moved" : S), P.isUnmovableGraceOver)) {
            if (M) this.#x(d);
            else this.#w(d, L, O);
            return;
          }
          if (this.#e.size > 0) this.#s++;
        } else if (((this.#s = 0), S !== "delivered_early")) c(this.#n.featureName);
        this.#g();
        return;
      }
      case "interrupt":
        this.#w(d, L, O);
        return;
      case "cancel":
        this.#x(d);
    }
  }
  #x(e) {
    let { interruptForSubmit: n } = this.#n.turn;
    if (n === void 0) {
      if (e.outcome === "undecided") e.outcome = "nothing_moved";
    } else {
      if (e.outcome !== "delivered_early") e.outcome = "fell_back_to_cancel";
      n();
    }
    this.#u();
  }
  #w(e, n, r) {
    if (((this.#s = 0), (this.#f = 0), (e.raisedFrom = r), !this.#n.messageQueue.promoteToNow(n)))
      e.raisedFrom = null;
    else if (e.outcome !== "delivered_early")
      (e.outcome = "delivered_early"), c(this.#n.featureName);
    this.#g();
  }
}
function B(e) {
  return e ?? at();
}
function V(e, n, r) {
  return e
    .filter((s) => H$s(s, r))
    .filter(
      (s) =>
        s.status === "running" &&
        ((s.caller === "inner" && s.toolUseId?.includes(O0t) === !0) || dLr(s, r)) &&
        N(n, H(s)),
    );
}
function X(e, n, r) {
  return e.filter((s) => QUs(s, r)).filter((s) => N(n, s.toolUseId));
}
function z(e, { toolUseId: n, forkedSkillName: r }) {
  let s = n === void 0 ? void 0 : e.get(n);
  return s === wt || s === fm || (s === $n && r !== void 0);
}
function re(e, n) {
  return e
    .filter(Dn)
    .filter((r) => r.isBackgrounded && z(n, r))
    .flatMap(({ toolUseId: r }) => r ?? []);
}
function J(e, n, r) {
  return [...cLr(e, r).map(H), ...n.filter((s) => PLe(s.id, r)).map((s) => s.toolUseId)];
}
function Z(e) {
  return e.guard.isRunning && e.abortController?.signal.aborted === !1;
}
function H(e) {
  return e.toolUseId === void 0 ? void 0 : Y9t(e.toolUseId);
}
function ae(e, n, r, s) {
  let l = [...n.values()].some(pk),
    h = e.filter(Dn).filter((g) => g.status === "running" && !g.isBackgrounded),
    d = new Set(
      h.filter((g) => g.parentAgentId === s && (l || N(n, g.toolUseId))).map((g) => g.agentId),
    );
  for (let g = -1; g !== d.size; ) {
    g = d.size;
    for (let p of h) if (p.parentAgentId !== void 0 && d.has(p.parentAgentId)) d.add(p.agentId);
  }
  return e.filter(pf).filter((g) => {
    let p = dLr(g, s) || r.includes(g),
      b = uHo(g);
    if (g.status !== "running" || !b || p) return !1;
    if (g.agentId !== s) return g.agentId !== void 0 && d.has(g.agentId);
    let { toolUseId: y } = g;
    return l || (y !== void 0 && N(n, qe(y, ":")));
  });
}
function N(e, n) {
  return n !== void 0 && e.has(n);
}
var tPi = Object.freeze({
  delivered: () => {
    return;
  },
  refused: () => {
    return;
  },
  [Symbol.dispose]: () => {
    return;
  },
});
function le() {
  let e = pl();
  return {
    setSessionSendRunner: e.set,
    runSessionSend: (n) => {
      let r = e.get();
      return r ? r(n) : Promise.resolve({ send: n.raised, delivering: tPi });
    },
  };
}
var F = le();
var FMd = F.runSessionSend;
var $Md = "Delivered by a plugin hook; nothing else was sent.";
var UMd = F.setSessionSendRunner;
async function qdl({
  session: e,
  to: n,
  message: r,
  resolved: s,
  appState: l,
  agentLifecycle: h,
  storageV5: d,
  credentials: g,
}) {
  if (typeof r !== "string") return { kind: "proceed", pin: void 0 };
  let p = be(s);
  if (p === null) return { kind: "proceed", pin: void 0 };
  let b = Us(p.name),
    y = Object.hasOwn(l.sendMessagePins, b) ? l.sendMessagePins[b] : void 0;
  if (y !== void 0 && y.id === p.id) return { kind: "proceed", pin: y };
  if (y !== void 0) {
    let I = e9(n) !== null;
    if (!I && n === p.name && n !== y.name) return { kind: "proceed", pin: void 0 };
    if (!I) {
      let L = Mf(l.teamContext),
        [O, E, R] = await Promise.all([L ? nT(L, d) : null, nIs(), qLt(e, g)]),
        M = Rde(l, { teamFile: O, sessions: E, cloud: R.sessions, bridge: UKi(e) }),
        A = gvn(M.byName, b);
      return {
        kind: "rebound",
        name: p.name,
        previous: y,
        next: A?.kind === "one" && A.candidate.id === p.id ? A.candidate : void 0,
      };
    }
  }
  let w = { id: p.id, name: p.name, ref: I8t(p.kind, p.id) };
  return (h.setSendMessagePin(b, w), { kind: "proceed", pin: w });
}
function be(e) {
  switch (e.kind) {
    case "main":
    case "not-found":
    case "ambiguous":
    case "agent-stopped-by-user":
    case "mailbox":
    case "local-session":
    case "cloud-session":
      return null;
    case "agent-live":
    case "agent-stopped":
    case "agent-evicted":
      return { kind: "subagent", id: e.agentId, name: e.agentName };
  }
}
var _e = f(() =>
  u({
    success: x(!0),
    pin: u({
      name: o().min(1).max(tF),
      id: o()
        .max(1024)
        .refine((e) => Em(e) !== null),
      ref: o().regex(new RegExp(`^${b_t}$`)),
    }),
  }),
);
function ePi(e) {
  let n = new Map(),
    r = new Set();
  for (let s of e)
    if (s.type === "assistant") {
      let l = s.message.content;
      if (!Array.isArray(l)) continue;
      for (let h of l) if (h.type === "tool_use" && h.name === vn) r.add(h.id);
    } else if (s.type === "user") {
      let l = s.message.content;
      if (!Array.isArray(l)) continue;
      if (l.find((g) => g.type === "tool_result" && !g.is_error && r.has(g.tool_use_id)) === void 0)
        continue;
      let d = _e().safeParse(s.toolUseResult);
      if (!d.success) continue;
      n.set(Us(d.data.pin.name), { id: d.data.pin.id, name: d.data.pin.name, ref: d.data.pin.ref });
    }
  return Object.fromEntries(n);
}
function Ydl(e, n) {
  let r = ePi(e);
  return Lt(r, n) ? null : r;
}
var ve = f(() =>
    u({
      name: o()
        .regex(Jbt)
        .refine((e) => !J2(e)),
    }),
  ),
  Te = f(() => u({ status: j(["async_launched", "completed"]), agentId: o() }));
function dhr(e, n) {
  let r = new Map(),
    s = new Map();
  for (let l of e)
    if (l.type === "assistant" && Array.isArray(l.message.content)) {
      for (let h of l.message.content)
        if (h.type === "tool_use" && (h.name === wt || h.name === fm)) {
          let d = ve().safeParse(h.input);
          if (d.success && !n.has(d.data.name)) r.set(h.id, d.data.name);
        }
    } else if (l.type === "user" && Array.isArray(l.message.content)) {
      let [h, ...d] = l.message.content.filter((y) => y.type === "tool_result"),
        g = h !== void 0 && d.length === 0 && !h.is_error ? r.get(h.tool_use_id) : void 0;
      if (g === void 0) continue;
      let p = Te().safeParse(l.toolUseResult),
        b = p.success ? Em(p.data.agentId) : null;
      if (b !== null) s.set(g, b);
    }
  return s.size > 0 ? new Map([...n, ...s]) : null;
}
export { qdl, ePi, Ydl, dhr, avo, AVt, tPi, FMd, $Md, UMd };
