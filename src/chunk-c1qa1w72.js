// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { at, ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { pV } from "/$bunfs/root/chunk-dp4gr656.js";
import { pn } from "/$bunfs/root/chunk-bsm28qf6.js";
import { ca } from "/$bunfs/root/chunk-321vg657.js";
import { $$, iti } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { xye } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { sc } from "/$bunfs/root/chunk-80fdvzwc.js";
import { yl } from "/$bunfs/root/chunk-59ea3dz5.js";
import { Nxe } from "/$bunfs/root/chunk-canq8wx5.js";
import { oT, Ase, Jbe, ANt, xZn, bJt, Hxe } from "/$bunfs/root/chunk-bky4p69x.js";
import { _Ao, DSr, Pgl, Igl, fHi } from "/$bunfs/root/chunk-nf21jp9s.js";
import { V2n } from "/$bunfs/root/chunk-wjwxgqt1.js";
import { CSr, iHi, I4e } from "/$bunfs/root/chunk-n8wm8c1e.js";
import { Ymn } from "/$bunfs/root/chunk-xktkx50m.js";
import { cOt } from "/$bunfs/root/chunk-q5hxh6tw.js";
import {
  cet,
  _1e,
  KAo,
  OT,
  bC,
  INi,
  f_l,
  p_l,
  m_l,
  g_l,
  y_l,
  Oee,
  Hmt,
  y5,
} from "/$bunfs/root/chunk-sqdfr8gs.js";
import { Oc } from "/$bunfs/root/chunk-d939eqp9.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
var j = 1000,
  Z = 200,
  w = { armable: new Set(), yielded: new Set(), undo: () => {} };
async function ee() {
  let n = (await bJt()).find((r) => r.pid === process.pid);
  return n === void 0 ? void 0 : { sessionId: n.sessionId, tmux: n.tmux };
}
async function tzd(e) {
  let n = await te(e).finally(() => e.claim?.end());
  if (n.kind === "took_over")
    c("artifact_live_subscribe", {
      took_over: !0,
      holders: e.holders.length,
      armable_count: n.armable.size,
      yielded_count: n.yielded.size,
    });
  else a("artifact_live_subscribe", `takeover_${n.kind}`, { holders: e.holders.length });
  return n;
}
async function te(e) {
  if (!yl()) return { ...w, kind: "messaging_off" };
  let n = Hxe();
  if (n === void 0 || e.holders.length === 0) return { ...w, kind: "no_inbox" };
  let r = $$(n),
    l = e.transport?.ownRecord ?? ee,
    s = await l().catch(() => {
      return;
    });
  if (s?.sessionId !== e.conversationId) {
    let o = e.transport?.timers ?? DSr;
    await new Promise((d) => void o.setTimeout(d, Z)),
      (s = await l().catch(() => {
        return;
      }));
  }
  if (s?.sessionId !== e.conversationId) return { ...w, kind: "registry_stale" };
  let u = s.tmux;
  if (e.holdersIncomplete === !0 && !e.alreadyReplying) return { ...w, kind: "holder_unreachable" };
  let m = e.slugs.filter((o) => !(e.claim?.lost.has(o) ?? !1)).slice(0, _Ao);
  if (m.length === 0) return { ...w, kind: "nothing_freed" };
  let h = [];
  for (let o of e.holders) {
    if (
      o.sock === void 0 ||
      o.sock === "" ||
      !(o.peerFeatures?.includes(iti) ?? !1) ||
      $$(o.sock) === r ||
      CSr(o.kind)
    ) {
      if (e.alreadyReplying) continue;
      return { ...w, kind: "holder_unreachable" };
    }
    h.push({ sock: o.sock, pid: o.pid });
  }
  if (h.length === 0) return { ...w, kind: "holder_unreachable" };
  let f = e.transport?.send ?? xZn,
    p = e.transport?.sendControl ?? ANt,
    Y = e.transport?.timers ?? DSr,
    T = e.transport?.now ?? Date.now,
    X = xye(n),
    x = (o) => (E() !== "windows" ? { expectPeerPid: o } : {}),
    v = [],
    W = new Set(),
    { wakes: b, autoReact: V, durable: J } = le(),
    U = (o) => {
      for (let d of o.yielded) {
        let i = b.takenFrom.get(d) ?? [];
        if (!i.some((g) => g.msgId === o.msgId))
          b.takenFrom.set(d, [...i, { sock: o.sock, pid: o.pid, msgId: o.msgId }]);
        if (
          e.alreadyReplying &&
          (V.userDisarmed || J.stopLatches.isStopped(d) || (OT(d) && !bC(d)))
        )
          Qhl(d, p);
      }
    },
    N = e.claim?.sentAt ?? T(),
    A = (o, d, i) => {
      let g =
        i?.precautionary !== void 0
          ? [...i.precautionary]
          : [...o.yielded].filter((y) => d === void 0 || d.has(y));
      if (g.length === 0) return;
      for (let y of g) o.yielded.delete(y);
      c("artifact_live_subscribe", {
        [i?.precautionary !== void 0 ? "takeover_unyield_precautionary" : "takeover_handed_back"]:
          g.length,
      });
      let _ = {
        action: "unyield_artifact_replies",
        orig_msg_id: o.msgId,
        slugs: g,
        ...(i?.stopped === !0 && { stopped: !0 }),
      };
      p(o.sock, _, x(o.pid)).catch((y) => {
        if (
          (t(`[reply-yield] unyield to ${oT(o.sock)} failed: ${Ase(String(y))}`),
          Jbe(y) && !Oc(o.pid))
        ) {
          a("artifact_live_subscribe", "unyield_holder_gone");
          return;
        }
        let k = () =>
          void p(o.sock, _, x(o.pid)).catch(() => {
            a("artifact_live_subscribe", "unyield_send_failed");
          });
        if (Jbe(y)) Y.setTimeout(k, j);
        else k();
      });
    },
    B = [];
  for (let o of h) {
    let d = Nxe(),
      i = { sock: o.sock, pid: o.pid, msgId: d.msg_id, yielded: new Set() };
    v.push(i);
    let g = Pgl(d.msg_id, m, {
      sentAt: N,
      expectPid: o.pid,
      ...(e.transport?.timeoutMs !== void 0 && { timeoutMs: e.transport.timeoutMs }),
      ...(e.transport?.timers !== void 0 && { timers: e.transport.timers }),
      onLate: (_) => {
        if (_.kind !== "yielded") return;
        for (let k of _.yielded) i.yielded.add(k);
        let y = new Map([...(e.claim?.lost ?? []), ..._.lostTo]);
        A(
          i,
          new Set(
            [...i.yielded].filter((k) =>
              y.has(k) ? z(k, i, y, e.alreadyReplying === !0) : !e.alreadyReplying && !W.has(k),
            ),
          ),
        ),
          U(i);
      },
    });
    B.push(
      (async () => {
        try {
          await f(
            o.sock,
            {
              action: "yield_artifact_replies",
              from: X,
              session_id: e.conversationId,
              slugs: m,
              reason: e.reason,
              sent_at: T(),
              claimed_at: N,
              requester: { cwd: ke(), ...(u !== void 0 && { tmux: u }) },
            },
            d,
            x(o.pid),
          );
        } catch (_) {
          if (Jbe(_)) {
            let y = Igl(d.msg_id),
              k = y.map(([Q]) => Q);
            return Oc(o.pid)
              ? { kind: "unreachable", lost: k, lostTo: y }
              : { kind: "gone", lost: k, lostTo: y };
          }
        }
        return g;
      })(),
    );
  }
  let K = await Promise.all(B),
    P = new Map(),
    O = new Map(),
    C = new Map(),
    S = new Map(e.claim?.lost ?? []),
    F = !0,
    q = !1,
    M = 0;
  K.forEach((o, d) => {
    for (let [i, g] of o.lostTo) S.set(i, g);
    if (o.kind === "gone") return;
    if ((M++, o.kind === "unreachable")) {
      F = !1;
      return;
    }
    if (o.kind === "yielded") {
      for (let i of o.yielded) L(v, d).yielded.add(i), P.set(i, (P.get(i) ?? 0) + 1);
      for (let i of o.notHeld) O.set(i, (O.get(i) ?? 0) + 1);
      for (let i of new Set([...o.yielded, ...o.notHeld])) C.set(i, (C.get(i) ?? 0) + 1);
    } else if (((F = !1), o.kind === "refused")) q = !0;
  });
  let R = new Set(),
    H = new Set();
  if (F && !q)
    for (let o of m) {
      if (S.has(o) || (C.get(o) ?? 0) !== M) continue;
      if ((P.get(o) ?? 0) > 0) R.add(o), H.add(o);
      else if ((O.get(o) ?? 0) === M) R.add(o);
    }
  for (let o of R) W.add(o);
  if (e.alreadyReplying) {
    for (let o of v) for (let d of o.yielded) if (!S.has(d)) H.add(d);
  }
  for (let o of v) {
    let d = new Set(
      [...o.yielded].filter((i) =>
        S.has(i) ? z(i, o, S, e.alreadyReplying === !0) : !e.alreadyReplying && !R.has(i),
      ),
    );
    if (d.size > 0) A(o, d);
  }
  if (!e.alreadyReplying)
    K.forEach((o, d) => {
      if (o.kind === "timeout") A(v[d], void 0, { precautionary: m });
    });
  for (let o of v) U(o);
  return {
    armable: R,
    yielded: H,
    kind: R.size > 0 ? "took_over" : "nothing_freed",
    undo: (o) => {
      for (let i of v) A(i, o);
      let d = new Set(v.map((i) => i.msgId));
      for (let i of o ?? m) {
        let g = (b.takenFrom.get(i) ?? []).filter((_) => !d.has(_.msgId));
        if (g.length > 0) b.takenFrom.set(i, g);
        else b.takenFrom.delete(i);
      }
    },
  };
}
function z(e, n, r, l) {
  let s = r.get(e);
  return (s !== void 0 && s === xye(n.sock)) || (!l && !Oee(e));
}
function Qhl(e, n = ANt) {
  G(e, !0, n);
}
function hDd(e) {
  G(e, !1, ANt);
}
function G(e, n, r) {
  let { wakes: l } = le(),
    s = l.takenFrom.get(e);
  if (s === void 0 || Oee(e)) return;
  l.takenFrom.delete(e);
  for (let u of s) {
    let m = {
        action: "unyield_artifact_replies",
        orig_msg_id: u.msgId,
        slugs: [e],
        ...(n && { stopped: !0 }),
      },
      h = E() !== "windows" ? { expectPeerPid: u.pid } : {};
    r(u.sock, m, h).catch((f) => {
      if (
        (t(`[reply-yield] release to ${oT(u.sock)} failed: ${Ase(String(f))}`),
        Jbe(f) && !Oc(u.pid))
      )
        return;
      let p = () =>
        void r(u.sock, m, h).catch(() => {
          a("artifact_live_subscribe", "takeover_release_failed");
        });
      if (Jbe(f)) DSr.setTimeout(p, j);
      else p();
    });
  }
  c("artifact_live_subscribe", { [n ? "takeover_stop_notified" : "takeover_released"]: s.length });
}
function D(e) {
  let n = e.slice(0, 2),
    r = e.length - n.length;
  return `${n.join(", ")}${r > 0 ? ` and ${r} more` : ""}`;
}
function J0i(e, n, r, l) {
  let s = iHi(
      {
        kind: "interactive",
        ...(typeof r.cwd === "string" && { cwd: r.cwd }),
        ...(typeof r.tmux === "string" && { tmux: r.tmux }),
      },
      l,
    ),
    u =
      n === "resume"
        ? `the session that just resumed this conversation in ${s}`
        : `another session of this conversation (${s}), which just published or resumed them there`;
  return `Automatic replies to comments on ${D(e)} moved to ${u}; this session keeps watching for new versions only. To take them back here, publish the Artifact again or ask Claude to resume its replies.`;
}
function Q0i(e) {
  return `Automatic replies to comments on ${D(e)} are back in this session: the other session of this conversation did not keep them (it could not take them over, or it has since exited).`;
}
function Z0i(e) {
  return `Automatic replies to comments on ${D(e)} were stopped in the other session of this conversation, so they stay off here too. To turn them back on, publish the Artifact again or ask Claude to resume its replies.`;
}
var oe =
    "Automatic replies to comments on the Artifact(s) this session was answering moved to another session of this same conversation on this machine, at its request; this session keeps its version watch only. Nothing to do \u2014 do not stop or re-arm a watch on your own; a publish the user asks for here takes them back.",
  ne =
    "The automatic comment replies this session had handed to another session of this conversation were stopped by the user there; they stay stopped here too. Nothing to do unless the user asks to resume them or to publish again.",
  ie =
    "The automatic comment replies are back with this session: the other session of this conversation did not keep them (it could not take them over, or it has since exited).";
function nzd(e, n) {
  let r =
      e === "yielded"
        ? `Comment replies on ${n} Artifact(s) moved to another session of this conversation`
        : e === "reverted"
          ? `Comment replies on ${n} Artifact(s) are back with this session`
          : `Comment replies on ${n} Artifact(s) were stopped in the other session`,
    l = e === "yielded" ? oe : e === "reverted" ? ie : ne;
  sc({
    value: ca({
      taskType: pV,
      summary: pn(r),
      body: `
<event>${pn(l)}</event>`,
    }),
    mode: "task-notification",
    passive: !0,
    priority: "next",
    origin: { kind: "task-notification", source: pV },
    agentId: at(),
  });
}
function eHi(e) {
  return (
    fHi(
      (n) => {
        let r = se(n.slugs, n.msgId),
          l = r.newlyYielded;
        if (l.length > 0) c("artifact_comments_autoreact", { yielded_to_other_session: l.length });
        return {
          yielded: r.yielded,
          notHeld: r.notHeld,
          ...(l.length > 0 && {
            onDelivered: () => {
              let s = l.filter((u) => Oee(u));
              for (let u of s) f_l(u);
              if (s.length > 0) e.yielded(s, n.reason, n.requester);
            },
          }),
        };
      },
      (n, r, l) => {
        for (let p of r) if (l?.stopped?.has(p) ?? !1) g_l(p, n);
        let s = new Set(r.filter((p) => y_l(p))),
          u = new Set(r.filter((p) => p_l(p))),
          m = re(n, r),
          h = m.filter((p) => u.has(p) && !OT(p) && I(p) && !(l?.transferring?.has(p) ?? !1));
        if (h.length > 0) e.reverted(h);
        let f = m.filter((p) => u.has(p) && s.has(p));
        if (f.length > 0) e.stoppedElsewhere(f);
        return m;
      },
    ),
    () => fHi(null)
  );
}
function se(e, n) {
  let { live: r, autoReact: l, durable: s } = le(),
    u = [],
    m = [],
    h = [];
  for (let f of e) {
    if (Oee(f)) {
      INi(f, n), u.push(f);
      continue;
    }
    let p = I(f),
      Y = bC(f) && !Hmt(f),
      T =
        l.wakeEnabledMemo !== !1 && !l.userDisarmed && !s.stopLatches.isStopped(f) && (!OT(f) || Y);
    if (!p || !T) {
      m.push(f);
      continue;
    }
    INi(f, n), _1e(f), KAo(f), y5(r, f), u.push(f), h.push(f);
  }
  return { yielded: u, notHeld: m, newlyYielded: h };
}
function I(e) {
  let { live: n } = le(),
    r = n.supervisors.get(e);
  return (
    (r !== void 0 && !r.stopped && r.autoReactWiring !== void 0) ||
    n.inFlightWiredIntent.has(e) ||
    cOt().has(e)
  );
}
function re(e, n) {
  let { live: r } = le(),
    l = [];
  for (let s of n) {
    if (!m_l(s, e)) continue;
    if ((y5(r, s), OT(s) && !bC(s))) Ymn(s), Qhl(s);
    l.push(s);
    let u = r.supervisors.get(s);
    if (!OT(s) && !I(s)) hDd(s);
    let m = cet(s).lastWakeArgs;
    if (!OT(s) && I(s) && u?.taskId !== void 0 && V2n(u.taskId) && m !== null)
      I4e({
        ...m,
        seed: !1,
        confirm: void 0,
        confirmBase: void 0,
        confirmAfter: void 0,
        reentry: void 0,
        idlePass: void 0,
        suppressSummonStatus: void 0,
      });
  }
  if (l.length > 0) c("artifact_comments_autoreact", { yield_reverted: l.length });
  return l;
}
export { tzd, Qhl, hDd, J0i, Q0i, Z0i, nzd, eHi };
