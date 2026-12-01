// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P, Xa, ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { T, M, u } from "/$bunfs/root/chunk-43ad939j.js";
import {
  S,
  sue,
  OBt,
  rXr,
  nti,
  Fve,
  $$,
  Dyd,
  ROa,
  Lyd,
  rti,
  Vao,
  DBt,
  ati,
  aXr,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { s, h0 } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import {
  kp,
  tF,
  V2e,
  yon,
  q2e,
  xye,
  I8o,
  M8o,
  NXr,
  Y2e,
  Slo,
  gb,
  A7,
  qlt,
  X2e,
  Ylt,
} from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Ig, ndt, odt, KR, Ub, Qp, ZFe } from "/$bunfs/root/chunk-1qref4py.js";
import { YB } from "/$bunfs/root/chunk-bshgsv3r.js";
import { Nxe, So } from "/$bunfs/root/chunk-canq8wx5.js";
import { CNt } from "/$bunfs/root/chunk-dtsq4y2q.js";
import { Qsn } from "/$bunfs/root/chunk-k6z046gp.js";
import { pge } from "/$bunfs/root/chunk-kbvkwzxe.js";
import { eLn, qSd, Llo, J8o, YSd, Oc } from "/$bunfs/root/chunk-d939eqp9.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { C, No } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
function H(e, n, r, i, d) {
  let l = Math.max(0, r - n) / 1000;
  return Math.min(i, e + l * d);
}
function W(e) {
  return e >= 1;
}
function fGo(e, n, r, i, d = () => !0) {
  let l = e.get(n);
  if (l !== void 0) return (e.delete(n), e.set(n, l), l);
  while (e.size >= Math.max(1, r)) {
    let m;
    for (let [c, o] of e)
      if (d(o)) {
        m = c;
        break;
      }
    if (((m ??= e.keys().next().value), m === void 0)) break;
    e.delete(m);
  }
  let g = i();
  return (e.set(n, g), g);
}
var Y = {
  bucketCapacity: 30,
  refillPerSecond: 0.5,
  dedupWindowMs: 30000,
  maxSelfHops: 10,
  maxChainLength: 28,
  maxTrackedSenders: 256,
};
function Q(e, n) {
  if (!e || n.size === 0) return 0;
  let r = 0;
  for (let i of e) if (n.has(i)) r++;
  return r;
}
function ppa(e = {}, n) {
  let r = { ...Y, now: () => Date.now(), ...e },
    i = () => (n ? { ...r, ...n() } : r),
    d = new Map();
  function l(c, o) {
    return fGo(d, c, o.maxTrackedSenders, () => ({
      tokens: o.bucketCapacity,
      lastRefill: o.now(),
      lastBody: void 0,
      lastBodyAt: 0,
    }));
  }
  function g(c, o) {
    let p = i();
    if (c !== void 0 && c.length > p.maxChainLength) return { admitted: !1, reason: "hop-runaway" };
    if (Q(c, o) >= p.maxSelfHops) return { admitted: !1, reason: "hop-loop" };
    return;
  }
  function m(c) {
    let o = i(),
      p = o.now(),
      I = g(c.hopChain, c.ownTokens);
    if (I) return I;
    let k = l(c.senderKey, o);
    if (k.lastBody !== void 0 && k.lastBody === c.body && p - k.lastBodyAt < o.dedupWindowMs)
      return { admitted: !1, reason: "duplicate" };
    if (
      ((k.tokens = H(k.tokens, k.lastRefill, p, o.bucketCapacity, o.refillPerSecond)),
      (k.lastRefill = p),
      !W(k.tokens))
    )
      return { admitted: !1, reason: "rate-limited" };
    return ((k.tokens -= 1), (k.lastBody = c.body), (k.lastBodyAt = p), { admitted: !0 });
  }
  return { admit: m, checkHopChain: g, trackedSenderCount: () => d.size };
}
var Oe = { "rate-limited": !0, duplicate: !0, "hop-loop": !0, "hop-runaway": !0, "queue-full": !0 };
function Te(e) {
  return typeof e === "string" && Object.hasOwn(Oe, e);
}
function DJl(e) {
  return Te(e) ? e : void 0;
}
var mpa = 256,
  z = 60000,
  fe = 256,
  Ce = 20;
function hpa(e) {
  So().ingress.ownUdsHopToken = e === void 0 ? void 0 : CNt(e);
}
function pGo(e) {
  So().ingress.ownBridgePeerAddressResolver = e;
}
function a4s() {
  let { ownUdsHopToken: e, ownBridgePeerAddressResolver: n } = So().ingress,
    r = new Set();
  if (e) r.add(e);
  let i = n?.();
  if (i) r.add(CNt(i));
  let d = pge();
  if (d) r.add(CNt(q2e(d)));
  return r;
}
var Fe = {
  "rate-limited": "sender exceeded the peer message rate limit",
  duplicate: "identical to the previous message from this sender",
  "hop-loop": "message has already passed through this session (a peer messaging loop)",
  "hop-runaway": "peer relay chain is too long (runaway forwarding)",
  "queue-full": "this session has too many undelivered peer messages queued",
};
function ee(e) {
  return {
    from: M8o(e.from) ? e.from : "(unrenderable sender address)",
    name: e.name ? V2e(e.name) : "",
  };
}
function LJl(e) {
  let { from: n } = ee(e),
    { name: r } = ee(e),
    i = r ? `@${r} (${n})` : n,
    d = e.suppressed > 0 ? ` (+${e.suppressed} similar ${P(e.suppressed, "drop")} suppressed)` : "";
  return `Dropped a peer message from ${i}: ${Fe[e.reason]}.${d}`;
}
var Ne = 500,
  Me = 5000,
  He = 40;
function Z(e, n) {
  if (e.timer !== void 0) clearTimeout(e.timer), (e.timer = void 0);
  let { pending: r, pendingIds: i, pendingSend: d } = e;
  if (((e.pending = 0), (e.pendingIds = []), (e.pendingSend = void 0), r > 0 && d && n()))
    return d(i);
}
function gpa({ trailMs: e = Me } = {}) {
  let n = new Map(),
    r = 0,
    i = 0;
  function d(w = Date.now()) {
    if (w - r >= z) (r = w), (i = 0);
    if (i >= He) return !1;
    return (i++, !0);
  }
  function l(w, h, _, x = Date.now()) {
    let R = n.get(w);
    if (R === void 0)
      R = {
        lastImmediateAt: Number.NEGATIVE_INFINITY,
        pendingIds: [],
        pending: 0,
        timer: void 0,
        pendingSend: void 0,
      };
    if ((n.delete(w), n.set(w, R), n.size > fe)) {
      let v = n.keys().next().value;
      if (v !== void 0 && v !== w) {
        let O = n.get(v);
        if ((n.delete(v), O !== void 0)) Z(O, () => d(x));
      }
    }
    if (x - R.lastImmediateAt >= z && R.pending === 0) {
      if (((R.lastImmediateAt = x), d(x))) _([]);
      return;
    }
    if ((R.pending++, h !== void 0 && R.pendingIds.length < mpa)) R.pendingIds.push(h);
    if (((R.pendingSend = _), R.timer === void 0))
      (R.timer = setTimeout(Z, e, R, d)), R.timer.unref?.();
  }
  let g = new Map(),
    m = 0,
    c = 0,
    o = 0;
  function p(w, h = Date.now()) {
    So().ingress.anyMessageDropped.emit(w.reason);
    let _ = ee(w);
    t(`[peer-guard] drop ${w.reason} from ${_.from}${_.name ? ` (@${_.name})` : ""}`);
    let x = `${w.from}\x00${w.reason}`,
      R = g.get(x);
    if (R && h - R.lastReportAt < z) {
      R.suppressed++;
      return;
    }
    if (h - m >= z) (m = h), (c = 0);
    if (c >= Ce) {
      o++;
      return;
    }
    c++;
    let v = (R?.suppressed ?? 0) + o;
    if (((o = 0), g.delete(x), g.set(x, { lastReportAt: h, suppressed: 0 }), g.size > fe)) {
      let U = g.keys().next().value;
      if (U !== void 0) g.delete(U);
    }
    let O = { ...w, suppressed: v };
    t(
      `[peer-guard] Dropped peer message from ${_.from}${_.name ? ` (@${_.name})` : ""}: ${w.reason}${v > 0 ? ` (+${v} suppressed)` : ""}`,
      { level: "warn" },
    ),
      a("peer_loop_guard", w.reason),
      So().ingress.messageDropped.emit(O);
  }
  async function I(w = Ne) {
    let h = [];
    for (let _ of n.values())
      if (_.pending > 0) h.push(Z(_, d));
      else if (_.timer !== void 0) clearTimeout(_.timer), (_.timer = void 0);
    if (h.length === 0) return;
    await Promise.race([Promise.allSettled(h), G(w, void 0, { unref: !0 })]);
  }
  function k() {
    for (let w of n.values()) if (w.timer !== void 0) clearTimeout(w.timer);
    n.clear();
  }
  return { report: p, noteDropForReceipt: l, flushPendingReceipts: I, dispose: k };
}
var Ue = 50,
  re = {
    ...Y,
    maxQueuedPeerMessages: Ue,
    maxDesktopForwards: 1e5,
    maxLocalRelays: 1e5,
    countLocalHops: !1,
  },
  X = { maxDesktopForwards: 20, maxLocalRelays: 20, countLocalHops: !0 },
  D = re,
  Be = f(() =>
    u({
      bucketCapacity: T().min(5).max(500).catch(D.bucketCapacity),
      refillPerSecond: T().min(0.05).max(50).catch(D.refillPerSecond),
      dedupWindowMs: T().int().min(0).max(600000).catch(D.dedupWindowMs),
      maxSelfHops: T().int().min(3).max(I8o).catch(D.maxSelfHops),
      maxChainLength: T()
        .int()
        .min(8)
        .max(I8o - 1)
        .catch(D.maxChainLength),
      maxTrackedSenders: T().int().min(16).max(1e5).catch(D.maxTrackedSenders),
      maxQueuedPeerMessages: T().int().min(10).max(5000).catch(D.maxQueuedPeerMessages),
      maxDesktopForwards: T()
        .int()
        .min(1)
        .max(D.maxDesktopForwards)
        .default(D.maxDesktopForwards)
        .catch(X.maxDesktopForwards),
      maxLocalRelays: T()
        .int()
        .min(1)
        .max(D.maxLocalRelays)
        .default(D.maxLocalRelays)
        .catch(X.maxLocalRelays),
      countLocalHops: M().default(D.countLocalHops).catch(X.countLocalHops),
    }),
  ),
  $e = 300000;
function Xbe() {
  let e = sue("tengu_harbor_kite_limits", re, $e),
    n = Be().safeParse(e);
  if (!n.success)
    return (
      t("[peer-guard] tengu_harbor_kite_limits is not an object; using fallbacks", {
        level: "warn",
      }),
      { ...re, ...X }
    );
  return n.data;
}
function Hzr(e) {
  return e.verifiedLocal === !0 && !Xbe().countLocalHops;
}
function RZn(e) {
  let { maxChainLength: n, maxSelfHops: r } = Xbe(),
    i = Slo(e);
  return i.length > n || Q(i, a4s()) >= r;
}
var je = /[0-9a-f]{32,}/gi;
function me(e) {
  return e.replace(je, (n) => `<hex:${po(n)}>`);
}
function oT(e, n = 120) {
  if (/token/i.test(e)) return "(withheld)";
  return Xa(me(e), n);
}
function Ase(e) {
  if (/token/i.test(e)) return "(redacted: fragment may carry an auth token)";
  return Xa(me(e), 200);
}
function Lzr(e) {
  if (E() === "windows") return null;
  let n = ge(e);
  if (n < 0) return null;
  try {
    return Bun.ant.getPeerUid(n);
  } catch (r) {
    return (
      t(`[daemon] peer uid lookup failed: ${r instanceof Error ? r.message : String(r)}`, {
        level: "warn",
      }),
      null
    );
  }
}
function MJl(e, n = Lzr) {
  let r = process.getuid?.();
  if (r == null) return null;
  let i = n(e);
  if (i == null) return null;
  if (i === r) return null;
  let d = `permission denied: connecting uid ${i} != daemon uid ${r} (retry without sudo, or as the daemon owner)`;
  return (t(`[daemon] rejecting control connection: ${d}`, { level: "error" }), d);
}
function ZCn(e) {
  if (E() === "windows") return;
  let n = ge(e);
  try {
    let r = n < 0 ? null : Bun.ant.getPeerPid(n);
    if (r !== null && r > 0) return r;
    t(`[peer-cred] peer pid unavailable (fd=${n}, got=${r})`, { level: "warn" });
    return;
  } catch (r) {
    t(`[peer-cred] peer pid lookup failed: ${r instanceof Error ? r.message : String(r)}`, {
      level: "warn",
    });
    return;
  }
}
function ge(e) {
  let n = e._handle;
  return typeof n?.fd === "number" ? n.fd : -1;
}
import { lstat as Ke, readdir as We, stat as ze, unlink as ke } from "fs/promises";
import { connect as xe } from "net";
import { basename as Xe, dirname as Re, join as Ve } from "path";
var uGo = 1048576;
function Se(e, n = Date.now) {
  let r = new Map();
  function i(m, c) {
    let { bucketCapacity: o, refillPerSecond: p, maxTrackedSenders: I } = e(),
      k = !1,
      w = fGo(
        r,
        m,
        I,
        () => ((k = !0), { tokens: o, updatedAt: c, sentInBurst: 0, burstStartedAt: c }),
        (h) => H(h.tokens, h.updatedAt, c, o, p) >= o,
      );
    if (!k) {
      (w.tokens = H(w.tokens, w.updatedAt, c, o, p)), (w.updatedAt = c);
      let h = (o / Math.max(p, 0.000000001)) * 1000;
      if (w.tokens >= o || c - w.burstStartedAt > h) (w.sentInBurst = 0), (w.burstStartedAt = c);
    }
    return w;
  }
  function d(m) {
    let c = i(m, n());
    if (!W(c.tokens)) return { ok: !1, sentInBurst: c.sentInBurst };
    (c.tokens -= 1), (c.sentInBurst += 1);
    let o = c,
      p = !1;
    return {
      ok: !0,
      refund: () => {
        if (p) return;
        (p = !0),
          (o.tokens = Math.min(e().bucketCapacity, o.tokens + 1)),
          (o.sentInBurst = Math.max(0, o.sentInBurst - 1));
      },
    };
  }
  function l(m) {
    let c = i(m, n());
    (c.tokens = Math.min(e().bucketCapacity, c.tokens + 1)),
      (c.sentInBurst = Math.max(0, c.sentInBurst - 1));
  }
  function g(m) {
    let c = i(m, n());
    (c.tokens = Math.max(0, c.tokens - 1)), (c.sentInBurst += 1);
  }
  return { reserve: d, credit: l, debit: g };
}
var be = "no_live_inbox",
  ye = "ENOINBOX",
  Pe = "message_too_large";
function we(e, n) {
  return new A(
    `Message too large for cross-session delivery: the serialized message is ${e.toLocaleString("en-US")} characters and the limit is ${n.toLocaleString("en-US")}. Shorten the message text \u2014 put bulk content in a file the recipient can read rather than in the message \u2014 or split it into smaller messages.`,
    "cross-session message exceeds the line cap",
    Pe,
  );
}
function eRn(e) {
  return e instanceof A && e.errorClass === Pe;
}
var he = "sender_paced";
function _e(e) {
  return new A(
    `Too many messages to this session just now: ${e} were sent recently and more would be dropped by its rate limit, so this one was not sent. Batch what remains into one message, or wait a little before sending more.`,
    "cross-session sends to one target outpaced its inbox rate limit",
    he,
  );
}
function tRn(e) {
  return e instanceof A && e.errorClass === he;
}
function l4s(e) {
  let n = b(e);
  return n === "ENOENT" || n === "ECONNREFUSED" || (e instanceof A && e.errorClass === be);
}
class V extends A {
  kind;
  constructor(e, n) {
    super(n, "no live inbox registered for the target pipe", be);
    (this.name = "NoLiveInboxError"), (this.kind = e);
  }
}
function d4s(e) {
  return e instanceof V && e.kind === "unusable";
}
function Ost(e) {
  if (d4s(e)) return "busy";
  if (l4s(e)) return "gone";
  let n = b(e);
  return n === "EBUSY" || n === "EAGAIN" ? "busy" : "other";
}
function nRn(e) {
  return ` \u2014 the peer process may have restarted, so this socket path is stale. Call ${e} to get the current address.`;
}
var ypa =
    " \u2014 the peer is alive but its pipe is momentarily busy. Retry the same address shortly.",
  Ge =
    " \u2014 this machine's session registry could not be read just now (a transient local condition). Retry the same address shortly.";
function Nzr(e) {
  return d4s(e) ? Ge : ypa;
}
class Lxe extends Error {
  refusal;
  constructor(e, n) {
    super(n);
    (this.name = "UdsSendRefusedError"), (this.refusal = e);
  }
}
function Jbe(e) {
  if (e instanceof Lxe || l4s(e) || tRn(e) || eRn(e)) return !0;
  let n = b(e);
  return n === "EBUSY" || n === "EAGAIN" || n === "EACCES";
}
function qe(e) {
  if (!De(e)) return !1;
  let { name: n, until: r, sessionId: i } = e;
  return typeof n === "string" && Llo(r) && (i === void 0 || typeof i === "string");
}
function Je(e) {
  if (!Array.isArray(e)) return [];
  return e
    .filter(qe)
    .slice(0, rti)
    .map(({ name: n, until: r, sessionId: i }) => ({
      name: ne(n, tF),
      until: r,
      ...(i !== void 0 && { sessionId: ne(i, tF) }),
    }));
}
function Ye() {
  return (So().outbound.pacer ??= Se(Xbe));
}
var Qe = { ok: !0, refund: () => {} };
function Ze() {
  if (s.CLAUDE_CODE_HARBOR_KITE_PACING_OFF) return !1;
  return !S("tengu_harbor_kite_pacing_off", !1);
}
function _pa(e) {
  Ie(e, (n, r) => n.credit(r));
}
function c4s(e) {
  Ie(e, (n, r) => n.debit(r));
}
function Ie(e, n) {
  let r = So().outbound.pacer;
  if (!r) return;
  let { scheme: i, target: d } = gb(e);
  if (i !== "uds") return;
  n(r, $$(d) ?? d);
}
async function Spa(
  e,
  n,
  r,
  i,
  d,
  l,
  g,
  {
    trackReceipts: m = !0,
    expectPeerPid: c,
    expectPeerProcStart: o,
    fromPlugin: p,
    recipientName: I,
    team: k,
  } = {},
) {
  let w = Hxe(),
    h = k?.from ?? (w ? xye(w) : void 0),
    _ = S("tengu_tidy_fern", !0) ? Vao() : void 0,
    x = h ? CNt(h) : void 0,
    R = NXr(l && Slo(l), x),
    v = x && l && Hzr(l) ? l : void 0,
    O = R;
  if (v) {
    let N = v.hopChain ?? [];
    O = [...(v.fullHopChain ? N.slice(0, -1) : N), CNt(N.join())];
  }
  let U = Y2e(h, i, Qsn(n), _, O, g),
    B = Nxe(),
    le = {
      ...B,
      type: "user",
      message: { role: "user", content: U },
      priority: "next",
      from: h,
      pass: k?.pass,
      session_id: k?.session,
      ...(p !== void 0 && { from_plugin: p }),
      ...(v && { local_chain: R?.join() }),
      ...((d?.length ?? 0) > 0 && { file_attachments: d }),
    },
    Le = ve(le),
    j = (h !== void 0 || E() !== "windows") && Ze() ? Ye().reserve($$(e) ?? e) : Qe;
  if (!j.ok)
    throw (
      t(
        `[uds-client] paced: not sending to ${oT(e)} \u2014 ${j.sentInBurst} sent this burst; its inbox rate limit would drop more`,
      ),
      _e(j.sentInBurst)
    );
  if ((t(`[uds-client] Sending ${n.length} chars to ${oT(e)}`), m)) en(B.msg_id, xye(e), I);
  try {
    await Ae(e, le, r, {
      noFollowSymlink: !0,
      preflightedJson: Le,
      ...(c !== void 0 && { expectPeerPid: c }),
      ...(o !== void 0 && { expectPeerProcStart: o }),
    });
  } catch (N) {
    if (Jbe(N)) {
      if ((j.refund(), m)) nn(B.msg_id);
    }
    throw N;
  }
  return { msgId: B.msg_id };
}
var Ee = 200;
function en(e, n, r) {
  let i = So().receipts.outstandingSends;
  if (i.length >= Ee) i.shift();
  i.push({ msgId: e, to: n, handle: V2e(r ?? "", 1 / 0) || void 0 });
}
function nn(e) {
  let n = So().receipts.outstandingSends,
    r = n.findIndex((i) => i.msgId === e);
  if (r !== -1) n.splice(r, 1);
}
function wpa(e, n) {
  if (typeof e !== "string") return;
  let { outstandingSends: r, awaitingTerminal: i } = So().receipts,
    d = r.findIndex((g) => g.msgId === e);
  if (d !== -1) {
    let [g] = r.splice(d, 1);
    if (!g) return;
    if (n === "held") {
      if (i.length >= Ee) i.shift();
      i.push(g);
    }
    return { sent: g, wasHeld: !1 };
  }
  let l = i.findIndex((g) => g.msgId === e);
  if (l !== -1 && n !== "held") {
    let [g] = i.splice(l, 1);
    return g ? { sent: g, wasHeld: !0 } : void 0;
  }
  return;
}
function bpa(e) {
  let n = new Map();
  if (e.length === 0) return n;
  let r = new Set(e),
    { outstandingSends: i, awaitingTerminal: d } = So().receipts;
  for (let l of [i, d]) {
    let g = l === d;
    for (let m = 0; m < l.length; ) {
      let c = L(l, m);
      if (r.delete(c.msgId)) {
        l.splice(m, 1);
        let o = n.get(c.to) ?? { sends: [], wereHeld: 0 };
        if ((o.sends.push(c), g)) o.wereHeld++;
        n.set(c.to, o);
      } else m++;
    }
  }
  return n;
}
function ANt(e, n, r = {}) {
  return xZn(e, n, Nxe(), r).then(() => {});
}
async function xZn(
  e,
  n,
  r = Nxe(),
  { expectPeerPid: i, expectPeerProcStart: d, storageV5: l } = {},
) {
  return (
    t(`[uds-client] Sending control:${n.action} to ${oT(e)}`),
    await Ae(e, { type: "control", ...n, ...r }, l, {
      noFollowSymlink: !0,
      ...(i !== void 0 && { expectPeerPid: i }),
      ...(d !== void 0 && { expectPeerProcStart: d }),
    }),
    { msgId: r.msg_id }
  );
}
var tn = 150;
async function mGo(e) {
  let n = $$(e);
  if (n === void 0) return;
  for (let r of await F()) {
    if (!r.sock || $$(r.sock) !== n) continue;
    if (await se(r))
      return {
        pid: r.pid,
        features: r.peerFeatures,
        sessionId: r.sessionId,
        cwd: r.cwd,
        procStart: r.procStartFt ?? r.procStart,
      };
  }
  return;
}
async function kpa(e) {
  let n = C(e),
    r = new Map();
  if (n.length === 0) return r;
  let i = Fve(),
    l = (await Promise.all(n.map((m) => J(i, `${m}.json`)))).filter(
      (m) => m !== null && Boolean(m.sock),
    ),
    g = await Promise.all(l.map((m) => se(m)));
  return (
    l.forEach((m, c) => {
      if (g[c] && m.sock) r.set(m.pid, m.sock);
    }),
    r
  );
}
async function YVd(e, n) {
  let r = await J(Fve(), `${e}.json`, { rejectTornLiveRecord: !0 });
  return r?.jobId === n ? r.status : void 0;
}
async function se(e) {
  let n = e.procStartFt ?? e.procStart;
  if (n === void 0 || Ig(e.pid)) return !1;
  return (await Ub(e.pid, n)) === !0;
}
function ve(e) {
  let n = y(e),
    r = Lyd + n.length + 1;
  if (r > uGo) throw we(r, uGo);
  return n;
}
async function rn(e) {
  let n = $$(e);
  if (n === void 0) return !1;
  for (let r of await F()) {
    if (!r.sock || $$(r.sock) !== n) continue;
    if (Ig(r.pid)) continue;
    if ((r.procStartFt ?? r.procStart) !== void 0) {
      if (await se(r)) return !0;
      continue;
    }
    if (Oc(r.pid)) return !0;
  }
  return !1;
}
async function Ae(
  e,
  n,
  r,
  { noFollowSymlink: i = !1, expectPeerPid: d, expectPeerProcStart: l, preflightedJson: g } = {},
) {
  let m = g ?? ve(n);
  if (!A7(e))
    throw new Lxe(
      "non-local",
      `Refusing to connect: not a usable local IPC path (remote/UNC host, or a pipe name with extra segments or a trailing dot/space): ${e}`,
    );
  let c = rXr(),
    o = await Dyd(e, r, { requireLiveOwner: c }),
    p = o.kind === "token" ? o.token : void 0;
  if (c && o.kind !== "token") {
    if (!(o.kind === "no-key" && (await rn(e))))
      throw new V(
        o.kind,
        `No running session has registered an inbox at ${e} (${ye}: ${o.kind}) \u2014 refusing to send to an unvouched pipe`,
      );
    p = void 0;
  }
  let I = p !== void 0 ? ROa(p) : "";
  if (i && !(E() === "windows" && Ylt(e) !== void 0)) {
    let w;
    try {
      w = (await Ke(e)).isSymbolicLink();
    } catch (h) {
      if (q(h)) throw h;
      throw (
        t(`[uds-client] reply target unvettable: ${b(h) ?? "lstat failed"}`),
        new Lxe("unvettable", "Refusing to send: cannot vet reply target")
      );
    }
    if (w) throw new Lxe("symlink", "Refusing to send: reply target is a symlink");
  }
  let k =
    I +
    m +
    `
`;
  return new Promise((w, h) => {
    let _ = xe({ path: e }),
      x = !1;
    _.setTimeout(5000, () => {
      (x = !0), _.destroy(), h(Error(`Timed out sending to ${e}`));
    }),
      _.on("error", (R) => {
        (x = !0), h(R);
      }),
      _.on("connect", () => {
        if (d !== void 0 && E() !== "windows") {
          let R = ZCn(_);
          if (R === void 0) {
            (x = !0),
              _.destroy(),
              h(
                new Lxe(
                  "endpoint-unverifiable",
                  "Refusing to send: connected endpoint identity could not be read",
                ),
              );
            return;
          }
          if (R !== d) {
            (x = !0),
              _.destroy(),
              t(
                `[uds-client] connected endpoint is pid ${R}, expected ${d} \u2014 refusing to write`,
              ),
              h(
                new Lxe(
                  "wrong-endpoint",
                  "Refusing to send: connected endpoint is not the expected process",
                ),
              );
            return;
          }
          let v = process.getuid?.(),
            O = Lzr(_);
          if (v !== void 0 && O === null) {
            (x = !0),
              _.destroy(),
              h(
                new Lxe(
                  "endpoint-unverifiable",
                  "Refusing to send: connected endpoint owner could not be read",
                ),
              );
            return;
          }
          if (v !== void 0 && O !== v) {
            (x = !0),
              _.destroy(),
              t(
                `[uds-client] connected endpoint is owned by uid ${O}, not ours \u2014 refusing to write`,
              ),
              h(
                new Lxe(
                  "wrong-endpoint",
                  "Refusing to send: connected endpoint is not owned by this user",
                ),
              );
            return;
          }
          if (l !== void 0 && ndt(R) !== l) {
            (x = !0),
              _.destroy(),
              t(
                `[uds-client] connected endpoint pid ${R} is not the process that wrote to us (start token differs \u2014 recycled pid) \u2014 refusing to write`,
              ),
              h(
                new Lxe(
                  "wrong-endpoint",
                  "Refusing to send: connected endpoint is a different process with the expected pid",
                ),
              );
            return;
          }
        }
        if ((_.write(k), E() === "macos"))
          setTimeout(
            (R) => {
              if (!R.destroyed) R.end();
            },
            tn,
            _,
          );
        else _.end();
      }),
      _.on("close", () => {
        if (!x) t(`[uds-client] Sent to ${oT(e)}`);
        w();
      });
  });
}
function de(e) {
  return new Promise((n) => {
    if (!A7(e)) {
      n(!1);
      return;
    }
    let r = xe({ path: e }),
      i = (d) => {
        r.destroy(), n(d);
      };
    r.on("connect", () => i(!0)),
      r.on("error", (d) => i(b(d) === "EBUSY")),
      r.setTimeout(250, () => i(!1));
  });
}
class wJt extends Error {
  code;
  constructor(e) {
    super("session records directory unreadable");
    this.code = e;
    this.name = "SessionRecordsUnreadableError";
  }
}
async function F(e) {
  if (K()) return [];
  let n = Fve(),
    r;
  try {
    r = await We(n);
  } catch (d) {
    if (e?.rejectUnreadable && !q(d)) throw new wJt(b(d));
    return [];
  }
  return (
    await Promise.all(
      r
        .filter((d) => /^\d+\.json$/.test(d))
        .map((d) => J(n, d, { rejectTornLiveRecord: e?.rejectTornLiveRecord })),
    )
  ).filter((d) => d !== null);
}
async function J(e, n, r) {
  let i = !1,
    d,
    l = Ve(e, n);
  try {
    let g = qSd(n);
    if (g === null) return null;
    let { pid: m } = g;
    if (!g.canonical) return (ke(l).catch(() => {}), null);
    d = m;
    let c = await kp(l, eLn);
    if (c === null) return null;
    i = !0;
    let o = te(c),
      p = YSd(o);
    return {
      sock: typeof o.messagingSocketPath === "string" ? o.messagingSocketPath : "",
      ...{},
      cwd: p.cwd,
      startedAt: p.startedAt,
      ...(J8o(o.nameSince) !== void 0 && { nameSince: J8o(o.nameSince) }),
      procStart: p.procStart,
      ...(p.procStartFt !== void 0 && { procStartFt: p.procStartFt }),
      name: typeof o.name === "string" ? o.name : void 0,
      nameSource:
        o.nameSource === "user" ||
        o.nameSource === "peer" ||
        o.nameSource === "derived" ||
        o.nameSource === "collision" ||
        o.nameSource === "auto" ||
        o.nameSource === "hook"
          ? o.nameSource
          : void 0,
      formerNames: Je(o.formerNames),
      kind: p.kind,
      sessionId: p.sessionId,
      jobId: typeof o.jobId === "string" ? o.jobId : void 0,
      parkedJobId: typeof o.parkedJobId === "string" ? o.parkedJobId : void 0,
      spare: o.spare === !0,
      bridgeSessionId: typeof o.bridgeSessionId === "string" ? o.bridgeSessionId : void 0,
      logPath: typeof o.logPath === "string" ? o.logPath : void 0,
      status: p.status,
      waitingFor: typeof o.waitingFor === "string" ? o.waitingFor : void 0,
      ...{},
      updatedAt: J8o(o.updatedAt),
      statusUpdatedAt: J8o(o.statusUpdatedAt),
      entrypoint: p.entrypoint,
      ...(yon(o.hostSessionId) !== void 0 && { hostSessionId: yon(o.hostSessionId) }),
      ...(p.pidDomain !== void 0 && { pidDomain: p.pidDomain }),
      agent: typeof o.agent === "string" ? o.agent : void 0,
      state: typeof o.state === "string" ? o.state : void 0,
      detail: typeof o.detail === "string" ? o.detail : void 0,
      tempo: o.tempo === "active" || o.tempo === "idle" || o.tempo === "blocked" ? o.tempo : void 0,
      needs: typeof o.needs === "string" ? o.needs : void 0,
      peerProtocol: typeof o.peerProtocol === "number" ? o.peerProtocol : void 0,
      ...(Array.isArray(o.peerFeatures) && { peerFeatures: on(o.peerFeatures) }),
      ...{},
      ...((typeof o.asksForConvertedSkills === "boolean" || o.asksForConvertedSkills === null) && {
        asksForConvertedSkills: o.asksForConvertedSkills,
      }),
      tmux: typeof o.tmux === "string" ? o.tmux : void 0,
      pid: m,
      file: l,
    };
  } catch {
    if (r?.rejectTornLiveRecord && i && d !== void 0 && Oc(d)) {
      if (!r.isReread) return (await G(nti), J(e, n, { ...r, isReread: !0 }));
      let [g, m] = await Promise.all([
        ze(l).then(
          (c) => c.mtimeMs,
          () => {
            return;
          },
        ),
        ZFe(d),
      ]);
      if (g !== void 0 && m !== null && m > g + 2000) return null;
      if (m === null && !Oc(d)) return null;
      throw new wJt("EBADRECORD");
    }
    return null;
  }
}
function ue(e, n) {
  return e.pidDomain !== void 0 && e.pidDomain !== n;
}
async function XVd(e, n) {
  let r = await YB();
  return e.some((i) => i.sessionId === n && ue(i, r));
}
async function bJt(e) {
  return (await F({ rejectUnreadable: !0, rejectTornLiveRecord: e?.rejectTornLiveRecord })).map(
    ({ file: n, ...r }) => r,
  );
}
async function kJt(e) {
  let n = await F({ rejectUnreadable: !0, rejectTornLiveRecord: !0 }),
    r = await YB();
  for (let { file: i, ...d } of n)
    if (e(d) && (ue(d, r) || (Oc(d.pid) && (await KR(d.pid, d.procStartFt ?? d.procStart)))))
      return d;
  return;
}
function ie(e, n, r, i) {
  if (ae() && i !== void 0) {
    i.delete(ut.session(Xe(e)))
      .then((d) => (d.ok && d.value.existed ? ati(Re(e), n, r, i) : void 0))
      .catch(() => {});
    return;
  }
  ke(e)
    .then(() => ati(Re(e), n, r, i))
    .catch(() => {});
}
async function ice(e, n) {
  let r = await F({
      rejectUnreadable: n?.rejectUnreadable === !0,
      rejectTornLiveRecord: n?.rejectUnreadable === !0,
    }),
    i = n?.rejectUnreadable === !0 ? await YB() : void 0,
    d = (p) => i !== void 0 && ue(p, i),
    l = r.map((p) => d(p) || Oc(p.pid)),
    g = await Promise.all(
      r.map((p, I) => l[I] && (d(p) || KR(p.pid, p.procStartFt ?? p.procStart))),
    ),
    m = await DBt(),
    c = m ? await YB() : "",
    o = [];
  for (let [p, { file: I, ...k }] of r.entries())
    if (g[p]) o.push(k);
    else if (m && aXr(k, c) && Ig(k.pid)) ie(I, k.pid, c, e);
  return o;
}
function Hxe() {
  return h0.CLAUDE_CODE_MESSAGING_SOCKET;
}
async function vpa() {
  let e = Hxe();
  if (e === void 0) return !1;
  let n = await F(),
    r = await YB(),
    i = n.filter(
      (l) => l.sock && l.pid !== process.pid && !pe(l) && OBt({ sock: l.sock }) && X2e(l.sock, e),
    );
  return (
    await Promise.all(i.map(async (l) => (await ce(l, r)) === "present" && (await de(l.sock))))
  ).some(Boolean);
}
async function ce(e, n) {
  if (e.pidDomain !== n) return "present";
  if (Ig(e.pid)) return "gone";
  let r = e.procStartFt ?? e.procStart;
  if (r === void 0) return "present";
  let i = await Qp(e.pid);
  if (i === void 0 || odt(r, i)) return "present";
  return (await Ub(e.pid, r)) === !1 ? "recycled" : "present";
}
async function Epa(e) {
  let n = Hxe(),
    r = (await F({ rejectUnreadable: !0 })).filter(
      (c) => c.sock && !(n && qlt(c.sock, n)) && !pe(c),
    ),
    [i, d] = await Promise.all([DBt(), YB()]),
    [l, g] = await Promise.all([
      Promise.all(r.map((c) => de(c.sock))),
      Promise.all(r.map((c) => ce(c, d))),
    ]),
    m = [];
  for (let [c, { file: o, ...p }] of r.entries())
    if (g[c] === "gone") {
      if (i && Ig(p.pid)) ie(o, p.pid, d, e);
    } else if (g[c] === "recycled") continue;
    else if (l[c]) m.push(p);
    else if (i && aXr(p, d) && Ig(p.pid)) ie(o, p.pid, d, e);
  return m;
}
async function hGo(e) {
  let n = Hxe(),
    r = await F(),
    i = (o) => Boolean(o.sock) && !(n && qlt(o.sock, n)),
    d = new Set(
      r.filter((o) => o.sessionId === e && o.parkedJobId !== void 0).map((o) => o.parkedJobId),
    ),
    l = r.filter((o) => i(o) && !pe(o)),
    g = l.filter((o) => o.sessionId === e),
    m = l.filter((o) => o.sessionId !== e && o.jobId !== void 0 && d.has(o.jobId)),
    c = await YB();
  for (let o of g.concat(m)) {
    let { file: p, ...I } = o;
    if ((await ce(I, c)) === "present" && (await de(I.sock))) return I;
  }
  return null;
}
function pe(e) {
  return e.spare === !0 || e.parkedJobId !== void 0;
}
function on(e) {
  return No(e)
    .filter((n) => /^[a-z0-9_]{1,32}$/.test(n))
    .slice(0, 16);
}
export {
  oT,
  Ase,
  Lzr,
  MJl,
  ZCn,
  uGo,
  fGo,
  ppa,
  DJl,
  mpa,
  hpa,
  pGo,
  a4s,
  LJl,
  gpa,
  Xbe,
  Hzr,
  RZn,
  eRn,
  tRn,
  l4s,
  d4s,
  Ost,
  nRn,
  ypa,
  Nzr,
  Lxe,
  Jbe,
  _pa,
  c4s,
  Spa,
  wpa,
  bpa,
  ANt,
  xZn,
  mGo,
  kpa,
  YVd,
  wJt,
  XVd,
  bJt,
  kJt,
  ice,
  Hxe,
  vpa,
  Epa,
  hGo,
};
