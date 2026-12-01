// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, ce, x, j, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ig, Ub } from "/$bunfs/root/chunk-1qref4py.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { oT, Ase, Jbe } from "/$bunfs/root/chunk-bky4p69x.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var k = 4000,
  _Ao = 16,
  h = 64,
  Cgl = f(() =>
    u({
      action: x("yield_artifact_replies"),
      from: o().max(512),
      msg_id: o().min(1).max(128),
      session_id: o().max(512),
      slugs: I(o().max(128)).max(_Ao),
      reason: j(["resume", "claim"]).catch("claim"),
      sent_at: T().finite(),
      claimed_at: T().finite().optional(),
      requester: u({ cwd: ce().optional(), tmux: ce().optional() }).optional(),
    }),
  ),
  Rgl = f(() =>
    u({
      action: x("artifact_replies_yielded"),
      orig_msg_id: o().max(128),
      yielded: ce().optional(),
      not_held: ce().optional(),
      refused: ce().optional(),
    }),
  ),
  xgl = f(() =>
    u({
      action: x("unyield_artifact_replies"),
      orig_msg_id: o().max(128),
      slugs: I(o().max(128)).max(_Ao),
      stopped: M().optional(),
    }),
  ),
  DSr = {
    setTimeout: (e, r) => {
      let n = setTimeout(e, r);
      return (n.unref?.(), n);
    },
    clearTimeout: (e) => clearTimeout(e),
  };
class A {
  outstanding = new Map();
  pendingClaims = new Map();
  holder = null;
  reverter = null;
  sendAnswer = null;
  ownAddress = null;
  delivered = new Map();
  reset() {
    for (let e of this.outstanding.values()) e.timers.clearTimeout(e.timer);
    this.outstanding.clear(),
      this.pendingClaims.clear(),
      (this.holder = null),
      (this.reverter = null),
      (this.sendAnswer = null),
      (this.ownAddress = null),
      this.delivered.clear();
  }
}
var z = new W(() => new A());
function y() {
  return z.of(F().host);
}
function b(e, r) {
  while (e.size > h) {
    let n = e.keys().next().value;
    if (n === void 0) break;
    let s = e.get(n);
    e.delete(n), r?.(s, n);
  }
}
function Pgl(e, r, n) {
  let s = n.timers ?? DSr,
    l = y();
  return new Promise((p) => {
    let g = {
      asked: new Set(r),
      expectPid: n.expectPid,
      sentAt: n.sentAt,
      lost: new Map(),
      resolve: p,
      onLate: n.onLate,
      timer: void 0,
      timers: s,
    };
    (g.timer = s.setTimeout(() => {
      if (l.outstanding.get(e) !== g || g.resolve === null) return;
      if (
        ((g.resolve = null),
        p({ kind: "timeout", lost: [...g.lost.keys()], lostTo: [...g.lost] }),
        g.onLate === void 0)
      )
        l.outstanding.delete(e);
    }, n.timeoutMs ?? k)),
      l.outstanding.set(e, g),
      b(l.outstanding, (d) => {
        d.timers.clearTimeout(d.timer),
          d.resolve?.({ kind: "timeout", lost: [...d.lost.keys()], lostTo: [...d.lost] }),
          (d.resolve = null);
      });
  });
}
function Ogl(e, r) {
  let n = `claim-${r}-${Math.random().toString(36).slice(2)}`,
    s = y(),
    l = {
      id: n,
      slugs: new Set(e),
      sentAt: r,
      lost: new Map(),
      end: () => void s.pendingClaims.delete(n),
    };
  return (s.pendingClaims.set(n, l), l);
}
function Igl(e) {
  let r = y(),
    n = r.outstanding.get(e);
  if (n === void 0) return [];
  return (n.timers.clearTimeout(n.timer), r.outstanding.delete(e), [...n.lost]);
}
function Mgl(e) {
  return typeof e === "string" && y().outstanding.has(e);
}
function Dgl(e, r) {
  let n = y(),
    s = n.outstanding.get(e.orig_msg_id);
  if (s === void 0) return !1;
  if (s.expectPid !== void 0 && r !== void 0 && r !== s.expectPid)
    return (a("artifact_live_subscribe", "yield_answer_pid_mismatch"), !1);
  s.timers.clearTimeout(s.timer);
  let l = (g) => (Array.isArray(g) ? g.filter((d) => typeof d === "string" && s.asked.has(d)) : []),
    p =
      e.refused === !0
        ? { kind: "refused" }
        : { kind: "yielded", yielded: l(e.yielded), notHeld: l(e.not_held) };
  if (s.resolve !== null)
    n.outstanding.delete(e.orig_msg_id),
      s.resolve({ ...p, lost: [...s.lost.keys()], lostTo: [...s.lost] });
  else {
    n.outstanding.delete(e.orig_msg_id), c("artifact_live_subscribe", { yield_answer_late: !0 });
    try {
      s.onLate?.({ ...p, lost: [...s.lost.keys()], lostTo: [...s.lost] });
    } catch (g) {
      i(g);
    }
  }
  return !0;
}
function fHi(e, r = null) {
  let n = y();
  (n.holder = e), (n.reverter = r);
}
function P(e, r, n, s) {
  let l = e.delivered.get(r);
  e.delivered.delete(r);
  let p = s?.pid ?? l?.pid;
  e.delivered.set(r, {
    slugs: new Set([...(l?.slugs ?? []), ...n]),
    pid: p,
    procStart: s?.procStart ?? l?.procStart,
  });
  let g = (d, _) => {
    try {
      e.reverter?.(_, [...d.slugs]);
    } catch (m) {
      i(m);
    }
  };
  while (e.delivered.size > h) {
    let d = [...e.delivered].find(([_, m]) => _ !== r && p !== void 0 && m.pid === p);
    if (d === void 0) break;
    e.delivered.delete(d[0]), g(d[1], d[0]);
  }
  b(e.delivered, g);
}
function H(e, r) {
  if (e.delivered.size < h) return !1;
  if (r === void 0) return !0;
  for (let n of e.delivered.values()) if (n.pid === r) return !1;
  return !0;
}
function Lgl() {
  return Y(y());
}
function Y(e, r) {
  let n = [];
  for (let [s, l] of [...e.delivered])
    if (l.pid !== void 0 && Ig(l.pid)) n.push(...R(e, s, [...l.slugs], r));
  return (C(e), n);
}
function Hgl(e) {
  let r = y();
  for (let [n, s] of [...r.delivered])
    if (s.slugs.delete(e) && s.slugs.size === 0) r.delivered.delete(n);
}
async function C(e) {
  for (let [r, n] of [...e.delivered]) {
    if (n.pid === void 0 || n.procStart === void 0) continue;
    let s;
    try {
      s = await Ub(n.pid, n.procStart);
    } catch {
      s = void 0;
    }
    if (s === !1 && e.delivered.get(r) === n)
      c("artifact_comments_autoreact", { yield_taker_reused: !0 }), R(e, r, [...n.slugs]);
  }
}
function R(e, r, n, s) {
  let l = e.delivered.get(r);
  if (l === void 0) return [];
  let p = [...n].filter((g) => l.slugs.delete(g));
  if (l.slugs.size === 0) e.delivered.delete(r);
  if (p.length === 0) return [];
  try {
    return e.reverter?.(r, p, s) ?? [];
  } catch (g) {
    return (i(g), []);
  }
}
function pHi(e, r = null) {
  let n = y();
  (n.sendAnswer = e), (n.ownAddress = r);
}
function D(e, r) {
  let n = r.claimed_at ?? r.sent_at,
    s = !1,
    l = [...e.pendingClaims.values()];
  for (let [p, g] of e.outstanding)
    if (g.resolve !== null) l.push({ id: p, slugs: g.asked, sentAt: g.sentAt, lost: g.lost });
  for (let p of l) {
    if (!r.slugs.some((d) => p.slugs.has(d))) continue;
    if (n > p.sentAt || (n === p.sentAt && r.from > (e.ownAddress ?? ""))) {
      for (let d of r.slugs) if (p.slugs.has(d)) p.lost.set(d, r.from);
    } else s = !0;
  }
  return s ? "refuse" : "proceed";
}
function mHi(e, r, n, s, l) {
  let p = n?.pid,
    g = n?.writeToken,
    d = y(),
    _ = d.sendAnswer;
  if (_ === null) return;
  let m;
  if (l?.refuse === !0) m = "refused";
  else if (
    s - e.sent_at > k - 500 ||
    e.sent_at > s + 1000 ||
    (e.claimed_at !== void 0 && e.claimed_at > e.sent_at + 1000)
  )
    a("artifact_comments_autoreact", "yield_request_stale"), (m = "refused");
  else if (D(d, e) === "refuse") m = "refused";
  else if (d.holder === null) m = { yielded: [], notHeld: [...e.slugs] };
  else
    try {
      if ((Y(d, { transferring: new Set(e.slugs) }), H(d, n?.pid)))
        a("artifact_comments_autoreact", "yield_table_full"), (m = "refused");
      else
        m = d.holder({
          msgId: e.msg_id,
          slugs: e.slugs,
          reason: e.reason,
          requester: { cwd: e.requester?.cwd, tmux: e.requester?.tmux },
        });
    } catch (v) {
      i(v), a("artifact_comments_autoreact", "yield_handler_threw"), (m = "refused");
    }
  let S =
      m === "refused"
        ? { orig_msg_id: e.msg_id, yielded: [], not_held: [], refused: !0 }
        : {
            orig_msg_id: e.msg_id,
            yielded: m.yielded.slice(0, _Ao),
            not_held: m.notHeld.slice(0, _Ao),
          },
    w = m !== "refused" && m.yielded.length > 0 ? m : null;
  if (w !== null) P(d, e.msg_id, w.yielded, n);
  _(r, S, p, g).then(
    () => w?.onDelivered?.(),
    (v) => {
      if ((t(`[reply-yield] answer to ${oT(r)} failed: ${Ase(String(v))}`), w === null)) return;
      if (!Jbe(v)) {
        a("artifact_comments_autoreact", "yield_answer_send_ambiguous"),
          _(r, S, p, g).catch(() => {}),
          w.onDelivered?.();
        return;
      }
      a("artifact_comments_autoreact", "yield_answer_undelivered"), R(d, e.msg_id, w.yielded);
    },
  );
}
function Ngl(e, r) {
  let n = y(),
    s = n.delivered.get(e.orig_msg_id);
  if (s === void 0) return !1;
  if (s.pid !== void 0 && r !== void 0 && r !== s.pid)
    return (a("artifact_comments_autoreact", "unyield_pid_mismatch"), !1);
  let l = R(n, e.orig_msg_id, e.slugs, { ...(e.stopped === !0 && { stopped: new Set(e.slugs) }) });
  return (l.push(...Y(n)), c("artifact_comments_autoreact", { yield_handed_back: l.length }), !0);
}
export { _Ao, Cgl, Rgl, xgl, DSr, Pgl, Ogl, Igl, Mgl, Dgl, fHi, Lgl, Hgl, pHi, mHi, Ngl };
