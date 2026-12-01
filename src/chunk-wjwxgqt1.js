// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sr } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B, at } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { le, cVo } from "/$bunfs/root/chunk-jzqawf6h.js";
import { pn } from "/$bunfs/root/chunk-bsm28qf6.js";
import { pV, tA, eWt, lin } from "/$bunfs/root/chunk-dp4gr656.js";
import { ol, Tu, yn } from "/$bunfs/root/chunk-amve48s7.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ca } from "/$bunfs/root/chunk-321vg657.js";
import { NPa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Glt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { $r } from "/$bunfs/root/chunk-146dcaqz.js";
import { une } from "/$bunfs/root/chunk-xqza341a.js";
import {
  wCe,
  wre,
  xCe,
  FDs,
  DMo,
  LMo,
  tDl,
  DPr,
  oDt,
  $Do,
  xC,
  sc,
  XS,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Yc, v$o } from "/$bunfs/root/chunk-nmxv13n0.js";
import { HGs, Mde } from "/$bunfs/root/chunk-y58dfkdm.js";
import { F0 } from "/$bunfs/root/chunk-vtkgx540.js";
import { FO, HRe } from "/$bunfs/root/chunk-cgb727be.js";
import { WO, mQt, atd } from "/$bunfs/root/chunk-eb9c54h2.js";
import { iet, aet, det } from "/$bunfs/root/chunk-bnzb6tfr.js";
import { _1e, KAo, VAo, IT, bC, y5 } from "/$bunfs/root/chunk-sqdfr8gs.js";
import { ns } from "/$bunfs/root/chunk-806ccjhe.js";
import { fHr } from "/$bunfs/root/chunk-va1dhz3w.js";
import { HKr } from "/$bunfs/root/chunk-qbpkgq6k.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { randomUUID as te } from "crypto";
var oe = 15000,
  ne = 60000,
  Q = 20;
function re(e, n, t, o) {
  return e === "auto-replied" ? DMo(n, t) : e === "auto-edited" ? LMo(n, t) : tDl(n, t, o);
}
function ie(e) {
  let n = le().noticeCoalesce,
    t = n.get(e);
  if (t === void 0) return;
  if ((n.delete(e), t.timer !== void 0)) clearTimeout(t.timer);
  let o = re(t.family, t.artifactName, t.count, t.suppressedPrior > 0),
    r =
      t.droppedDetails > 0
        ? `

(${t.droppedDetails} earlier ${t.droppedDetails === 1 ? "notice" : "notices"} in this burst omitted \u2014 newest ${Q} kept.)`
        : "";
  t.queue.enqueuePendingNotification({
    uuid:
      t.family === "artifact-changed"
        ? te()
        : HKr(void 0, t.ownGestureEpoch === le().accountEpoch ? t.slug : void 0),
    value: ca({
      taskType: t.family === "artifact-changed" ? FDs : "artifact-auto-react",
      summary: pn(o),
      body: `
${pn(
  t.details.join(`

`) + r,
)}`,
    }),
    mode: "task-notification",
    origin: {
      kind: "task-notification",
      source: t.family === "artifact-changed" ? "artifact-changed" : "artifact-auto-react",
      slug: t.slug,
      displayName: t.artifactName,
      coalesced: { family: t.family, count: t.count },
    },
    agentId: at(),
  });
}
function jyl(e) {
  let { queue: n, slug: t, family: o, artifactName: r, detail: s, mergeDetails: u } = e,
    h = (e.now ?? Date.now)(),
    y = e.settle?.settleMs ?? oe,
    S = e.settle?.maxSettleMs ?? ne,
    g = le().noticeCoalesce,
    l = `${o}
${t}`,
    k = le().accountEpoch,
    d = g.get(l);
  if (d === void 0)
    (d = {
      slug: t,
      family: o,
      artifactName: r,
      mergeDetails: u,
      count: 0,
      threadIds: new Set(),
      firstAt: h,
      details: [],
      droppedDetails: 0,
      suppressedPrior: 0,
      ownGestureEpoch: e.ownGesture ? k : void 0,
      queue: n,
      timer: void 0,
    }),
      g.set(l, d);
  else if (!e.ownGesture || d.ownGestureEpoch !== k) d.ownGestureEpoch = void 0;
  if (((d.artifactName = r), (d.queue = n), e.threadId !== void 0)) d.threadIds.add(e.threadId);
  if (
    ((d.count = d.threadIds.size > 0 ? d.threadIds.size : d.count + 1), d.mergeDetails === "latest")
  )
    d.details = [s];
  else if ((d.details.push(s), d.details.length > Q)) d.details.shift(), d.droppedDetails++;
  if (d.timer !== void 0) clearTimeout(d.timer);
  let b = d.firstAt + S,
    M = Math.max(0, Math.min(y, b - h)),
    v = setTimeout(ie, M, l);
  v.unref?.(), (d.timer = v);
}
function L(e) {
  let n = le().noticeCoalesce,
    t = [];
  for (let [o, r] of n) {
    if (e !== void 0 && r.slug !== e) continue;
    if (r.family === "artifact-changed") continue;
    if (r.timer !== void 0) clearTimeout(r.timer);
    n.delete(o),
      t.push({ slug: r.slug, family: r.family, artifactName: r.artifactName, count: r.count });
  }
  return t;
}
function q(e) {
  for (let n of le().noticeCoalesce.values())
    if (n.slug === e && n.family !== "artifact-changed") return !0;
  return !1;
}
var yEs = 3600000;
var Wyl = "4001",
  W2n = "4503",
  G2n = "4403",
  Cwr = 900000;
var Gyl = 300000,
  zyl = 3;
function Kyl(e) {
  let { transport: n, token: t, ver: o, accountEpoch: r, expUnixSeconds: s, receivedAtMs: u } = e;
  return {
    transport: n,
    token: t,
    expMs: j(n, s, u),
    ver: o,
    accountEpoch: r,
    opened: !1,
    failedDials: 0,
    probed: !1,
  };
}
function Vyl(e, n) {
  (e.token = n.token),
    (e.expMs = j(e.transport, n.expUnixSeconds, n.receivedAtMs)),
    (e.probed = !1),
    (e.failedDials = 0);
}
function j(e, n, t) {
  let o = e === "sync" ? 900000 : 3600000,
    r = e === "sync" ? 300000 : 1800000,
    s = n === void 0 ? o : n * 1000 - t;
  return t + Math.min(o, Math.max(r, s));
}
function ANi(e, n) {
  if (n.expired || n.refused) return !1;
  if (n.healthy) return ((e.failedDials = 0), !0);
  return (e.failedDials++, e.failedDials < 3);
}
var ae = 60000,
  ue = 60000;
function CNi(e, n, t, o = Date.now()) {
  let r = e.transport === "sync" ? ue : n.handshakeDeadlineMs + n.minUptimeMs + ae;
  return e.accountEpoch === t && e.expMs - o >= r;
}
function qyl(e) {
  let { timing: n, consecutiveFailures: t, leaseMode: o, spread: r, stalled: s } = e;
  if (s) return de(n, e.longStall === !0 ? "long" : "short");
  if (o && r) return Math.round(n.spreadMinMs + Math.random() * (n.spreadMaxMs - n.spreadMinMs));
  let u = Math.min(n.capMs, n.baseMs * 2 ** Math.min(t, 5)),
    f = o ? 0.5 : 0.25;
  return Math.max(0, Math.round(u * (1 - f + Math.random() * 2 * f)));
}
function de(e, n = "short") {
  let t = n === "long" ? e.longStallMinMs : e.stallMinMs,
    o = n === "long" ? e.longStallMaxMs : e.stallMaxMs;
  return Math.round(t + Math.random() * (o - t));
}
function Yyl(e) {
  return Math.round(Math.random() * e.seedDeferMaxMs);
}
import { createHmac as ce, randomUUID as me } from "crypto";
var fe = 3600000,
  pe = 64,
  ge = Number.MAX_SAFE_INTEGER;
function he(e, n, t) {
  return ce("sha256", NPa(t))
    .update(e + n, "utf8")
    .digest("hex")
    .slice(0, 16);
}
var Se = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;
function ye(e) {
  let n = Number(e.slice(0, 4)),
    t = Number(e.slice(5, 7)),
    o = Number(e.slice(8, 10)),
    r = Number(e.slice(11, 13)),
    s = Number(e.slice(14, 16)),
    u = Number(e.slice(17, 19));
  if (t < 1 || t > 12 || o < 1 || r > 23 || s > 59 || u > 59) return !1;
  return new Date(Date.UTC(n, t - 1, o)).getUTCDate() === o;
}
function RNi(e) {
  let n,
    t = -1 / 0;
  for (let o of e) {
    if (o == null || !mQt.test(o) || !Se.test(o) || !ye(o)) continue;
    let r = WO(o);
    if (r !== null && r > t) (t = r), (n = o);
  }
  return n;
}
function z2n(e) {
  let { handOffs: n } = le().summonStatus,
    t = me();
  if ((n.set(t, { ...e }), n.size > pe)) {
    let o = new Set(xC().map((s) => s.uuid)),
      r;
    for (let s of n.keys())
      if (s !== t && !o.has(s)) {
        r = s;
        break;
      }
    if (((r ??= n.keys().next().value), r !== void 0))
      n.delete(r), a("artifact_comments_autoreact", "handoff_evicted");
  }
  return t;
}
function C(e) {
  let { handOffs: n } = le().summonStatus;
  for (let t of e) {
    if (t.uuid === void 0) continue;
    let o = n.get(t.uuid);
    if (o === void 0) continue;
    n.delete(t.uuid);
    let r = Xv(o, { status: "declined", reason: "auto_reply_off" });
    a("artifact_comments_autoreact", r ? "handoff_swept" : "handoff_swept_unreported");
  }
}
function Kqt(e) {
  let { handOffs: n } = le().summonStatus;
  if (n.size === 0) return;
  let t = new Set(xC().map((o) => o.uuid));
  for (let [o, r] of n) if (r.slug === e && !t.has(o)) n.delete(o);
}
function WAo(e, n) {
  let { queuedWakes: t } = le().summonStatus;
  for (let [o, r] of t) if (r.slug === e && r.threadId === n) t.delete(o);
}
function Xv(e, n) {
  let { slug: t, threadId: o, gestureAt: r, suppressed: s } = e;
  if (s) return !1;
  let u = le().summonStatus;
  if (u.routeAbsentSince !== null) {
    if (Date.now() - u.routeAbsentSince < fe) return !1;
    u.routeAbsentSince = null;
  }
  let f = u.sidBySlug.get(t);
  if (f === void 0) (f = he(B(), t, e.storageV5)), u.sidBySlug.set(t, f);
  let h = n.reason,
    y = Math.max(u.seqBySid.get(f) ?? 0, Math.floor(Date.now() / 1000) * 1000);
  if (y > ge) return !1;
  u.seqBySid.set(f, y + 1);
  let S = e.coversReplyId !== void 0 && !$r.test(e.coversReplyId),
    g = {
      status: n.status,
      ...(h !== void 0 && { reason: h }),
      ...(e.coversReplyId !== void 0 && !S && { covers_reply_id: e.coversReplyId }),
      ...(r !== void 0 && { gesture_at: r }),
      sid: f,
      seq: y,
    };
  return (
    atd(t, o, g).then(
      (l) => {
        switch (l.kind) {
          case "accepted":
            if (S) a("artifact_summon_status_emit", "covers_id_rejected");
            else c("artifact_summon_status_emit");
            return;
          case "route_absent":
            (u.routeAbsentSince = Date.now()), a("artifact_summon_status_emit", "route_absent");
            return;
          case "skipped":
            if (l.reason === "no-auth") a("artifact_summon_status_emit", "no_auth");
            return;
          case "unsent":
            a("artifact_summon_status_emit", "relay_unavailable", { status: l.status });
            return;
          case "failed":
            m("artifact_summon_status_emit", l.reason, {
              ...(l.status !== void 0 && { status: l.status }),
            });
            return;
        }
      },
      () => {
        m("artifact_summon_status_emit", "request_error");
      },
    ),
    !0
  );
}
var SDd = 30000;
function Rwr(e) {
  let { description: n, agentId: t, taskRef: o } = e,
    r = e.now ?? Date.now,
    s = r(),
    u = 0,
    f = 0,
    h = [],
    y = 0,
    S = 0,
    g,
    l = s,
    k = !1;
  function d(T) {
    if (k) return;
    k = !0;
    try {
      let R = (x) => U(xC(), ({ monitorEvent: I }) => I?.kind === x && I.watchId === o.id),
        _ = {
          eventsQueued: u,
          eventsStillQueued: R("output"),
          eventsSuppressed: y,
          suppressionNoticesQueued: S,
          noticesStillQueued: R("notice"),
          elapsedMs: r() - s,
        };
      if (e.arm !== void 0)
        c("monitor_watch_closed", {
          arm: p(e.arm),
          closed_by: p(T),
          events_queued: _.eventsQueued,
          events_still_queued: _.eventsStillQueued,
          events_suppressed: _.eventsSuppressed,
          suppression_notices_queued: _.suppressionNoticesQueued,
          notices_still_queued: _.noticesStillQueued,
          elapsed_ms: _.elapsedMs,
          subagent_owned: t !== void 0,
        });
      e.onClosed?.(_);
    } catch (R) {
      i(R);
    }
  }
  let { capacity: b, refillMs: M } = e.bucket ?? { capacity: iet, refillMs: aet },
    v = det(b, M, r);
  function A(T) {
    if (r() - l > M * 3 || v.tokens() === b) g = void 0;
    if (((l = r()), !v.tryConsume())) {
      if (
        ((h = ol(
          [...h, T].join(`
`),
        )),
        f++,
        y++,
        g === void 0)
      )
        g = r();
      return !1;
    }
    if (f > 0)
      Ile(
        n,
        [ke(f), ...h].join(`
`),
        o.id,
        { isHousekeeping: !0, agentId: t },
      ),
        S++,
        (f = 0),
        (h = []);
    return (u++, !0);
  }
  let O = (T) => {
      if (k) return;
      if (A(T)) {
        Ile(n, T, o.id, { agentId: t });
        return;
      }
      if (g !== void 0 && r() - g > SDd) {
        if ((d("too_much_output"), e.killTask()))
          Ile(
            n,
            `[Monitor stopped \u2014 too much output (${f} events suppressed over ${Math.round((r() - g) / 1000)}s). Restart with a more selective source.]`,
            o.id,
            { isHousekeeping: !0, agentId: t },
          );
      }
    },
    E = SEs(O, e.schedule);
  function J() {
    E.flush(!0), d("flushed");
  }
  return {
    onData: E.onData,
    onBatch: O,
    isClosed: () => k,
    flush: () => E.flush(),
    eventCount: () => u,
    flushAndClose: J,
    dropAndClose: () => {
      E.drain(), d("dropped");
    },
    reportExit: async (T, R) => {
      let _ = k ? void 0 : E.drain();
      d("exited");
      let { terminalNotification: x } = await T.settled,
        I = _ !== void 0 && A(_);
      if (x !== void 0) {
        let W = [I ? _ : void 0, R, ...h]
          .filter((ee) => ee !== void 0)
          .join(`
`);
        _Es(W !== "" ? { ...x, body: V(W) } : x);
      } else if (I) Ile(n, _, o.id, { agentId: t });
    },
  };
}
function ke(e) {
  return `[${e} events suppressed \u2014 output rate too high. Consider using TaskStop to restart this monitor with a more selective filter.]`;
}
function _Es(e) {
  sc($Do(e), { turnAttribution: "inherit" });
}
var H = 500,
  G = 3000,
  be = 200,
  D = 1048576,
  ve = 64;
function V(e, n = !1, t) {
  let o =
      !n && HRe()
        ? `
If this event is something the user would act on now, send a ${FO}. Routine or benign output doesn't need one.`
        : "",
    r = pn(e),
    s = t ? r.replaceAll(pn(t), () => t) : r;
  return `
${Tu(ol(e), "")}<${lin}>${s}</${lin}>${o}`;
}
var _e =
    /^\[(?:Monitor (?:stopped|timed out|expired)|WebSocket (?:closed|error|upgrade rejected): |Dropped \d+-byte frame )/,
  w = se(new Set(), (e) => e.clear()),
  N = se(new Map(), (e) => e.clear());
function xwr(e, n, t) {
  let o = Glt(n);
  if (o === void 0) return;
  for (let r of N.keys()) {
    let s = t.get(r)?.status;
    if (s !== void 0 && ns(s)) N.delete(r);
  }
  N.set(e, o);
}
function Ile(e, n, t, o) {
  let r = (o?.agentId ?? at()) === at(),
    s = o?.keptFor ?? (r && t !== void 0 ? N.get(t) : void 0);
  if (s !== void 0 && wCe()) {
    if ((Yc(() => oDt(s)), o?.isHousekeeping && _e.test(n) && t !== void 0 && !w.has(t))) {
      let f = () => {
          w.delete(t);
        },
        h = () => {
          if (wCe()) {
            wre(h, void 0, f);
            return;
          }
          w.delete(t), Ile(e, n, t, { ...o, keptFor: s });
        };
      Yc(() => {
        wre(h, void 0, f), w.add(t);
      });
    }
    return;
  }
  sc(
    {
      value: ca({
        taskId: t ? pn(t) : void 0,
        summary: `${eWt}${pn(e)}"`,
        body: V(n, o?.isHousekeeping, o?.exactPath),
      }),
      mode: "task-notification",
      skipAttachments: !0,
      priority: "next",
      ...(o?.passive === !0 && r && { passive: !0 }),
      agentId: o?.agentId ?? at(),
      ...(o?.toolsUsed !== void 0 && { toolsUsed: o.toolsUsed }),
      ...(o?.rowSource !== void 0 && { rowSource: o.rowSource }),
      ...(s !== void 0 && { scheduledByPlugin: s }),
      ...(t !== void 0 && {
        monitorEvent: { watchId: t, kind: o?.isHousekeeping ? "notice" : "output" },
      }),
    },
    { turnAttribution: o?.turnAttribution ?? "inherit" },
  );
}
function xNi(e) {
  let { taskId: n, toolUseId: t, description: o, ownerAgentId: r, stopperAgentId: s } = e,
    u = `Task "${o}" was stopped by ${v$o(s)}`;
  sc({
    value: ca({
      taskId: pn(n),
      toolUseId: t ? pn(t) : void 0,
      status: "stopped",
      summary: pn(Mde(u)),
    }),
    mode: "task-notification",
    rowSource: "harness",
    skipAttachments: !0,
    priority: "next",
    agentId: Sr(r),
    taskId: n,
  });
}
var Me = {
  user: " by the user",
  client: " by the user or by the app connected to this session",
  service: "",
};
function K2n(e) {
  let {
    taskId: n,
    runId: t,
    toolUseId: o,
    description: r,
    source: s,
    outputFile: u,
    caveat: f,
    note: h,
    body: y,
    to: S = at(),
    ownTaskUseCase: g,
  } = e;
  sc({
    value: ca({
      taskId: pn(n),
      toolUseId: o ? pn(o) : void 0,
      outputFile: u,
      status: "killed",
      summary: pn(Mde(`Task "${r}" was stopped${Me[s]}${f ? `. ${f}` : ""}`)),
      body: `${
        h
          ? `
<${tA}>${pn(h)}</${tA}>`
          : ""
      }${y ?? ""}`,
    }),
    mode: "task-notification",
    rowSource: "harness",
    skipAttachments: !0,
    priority: "next",
    ...(S === at() && { passive: !0 }),
    agentId: S,
    taskId: n,
    runId: t,
    userStopNotice: !0,
    ownTaskUseCase: g,
  });
}
function SEs(
  e,
  n = (t) => {
    let o = setTimeout(t, be);
    return () => clearTimeout(o);
  },
) {
  let t = "",
    o = 0,
    r = [],
    s = 0,
    u = null;
  function f(S) {
    if (S) y("", !0);
    if (u) u(), (u = null);
    if (S && t.trim() && !HGs(t.trim())) r.push(F(t.trim(), H, "...(truncated)")), (t = "");
    if (r.length === 0) return;
    let g = F(
      r.join(`
`),
      G,
      `
...(truncated)`,
    );
    return ((r = []), (s = 0), g);
  }
  function h(S) {
    let g = f(S === !0);
    if (g !== void 0) e(g);
  }
  function y(S, g) {
    let l = S,
      k = t.length + l.length;
    if (
      k > 2 * D ||
      (k > D &&
        (g ||
          l.includes(`
`)))
    ) {
      let v = t + l,
        A = v.slice(-D);
      (l = `${Tu(ol(v), A)}${A}`), (t = "");
    }
    let d,
      b = 0,
      M;
    while (
      (M = l.indexOf(
        `
`,
        b,
      )) !== -1
    ) {
      if (b > 0 && s > G + 1) {
        if (((d ??= ol(l).length > 0), !d)) {
          b =
            l.lastIndexOf(`
`) + 1;
          break;
        }
      }
      let v = (t + l.slice(b, M)).trim();
      if (((t = ""), (b = M + 1), HGs(v))) continue;
      if (v) {
        let A = F(v, H, "...(truncated)");
        r.push(A), (s += A.length + 1);
      }
    }
    if (((t = ++o % ve === 0 ? [t, l.slice(b)].join("") : t + l.slice(b)), r.length > 0 && !u))
      u = n(h);
  }
  return { onData: (S) => y(S, !1), flush: h, drain: () => f(!0) };
}
function F(e, n, t) {
  if (e.length <= n) return e;
  let o = e.slice(0, n);
  return [`${o}${t}`, ...ol(e).filter((r) => !o.includes(r))].join(`
`);
}
function wEs(e, n, t) {
  let o = xCe(
    n,
    e,
    t?.endedAs?.status ?? "killed",
    (r) => (
      clearTimeout(r.timeoutId),
      {
        timeoutId: void 0,
        notified: !0,
        terminal: { summary: t?.endedAs?.summary ?? r.description },
      }
    ),
  );
  if ((t?.onKilled?.(), F0(o?.agentId, `monitor:${e}`, n), o !== void 0 && !t?.quiet))
    Ile(o.description, "[Monitor stopped]", e, {
      isHousekeeping: !0,
      agentId: o.agentId,
      passive: t?.passive,
    });
}
function K(e, n, t, o) {
  for (let [r, s] of Object.entries(n.all()))
    if (t(s) && s.agentId === e && s.status === "running") o(r, n);
}
var Xyl = ["publish", "attach", "watch", "resume", "session_resume", "mcp_write"];
function qX(e) {
  return typeof e === "object" && e !== null && "type" in e && e.type === "monitor_ws";
}
function Jyl(e, n) {
  yn().monitorSockets.set(e, n);
}
function bEs(e, n) {
  return yn().monitorSockets.get(e) === n;
}
function kEs(e, n, t) {
  return (
    qX(e) &&
    e.status === "running" &&
    e.autoReactArmed === !0 &&
    n() &&
    (t?.includeStopLatched === !0 || !(e.autoReactSlug !== void 0 && IT(e.autoReactSlug)))
  );
}
function KAe(e) {
  return kEs(e, () => le().autoReact.enabledMemo === !0);
}
function Ae(e) {
  let n = yn().monitorSockets.get(e);
  return n !== void 0 && n.readyState <= 1;
}
var Y = 300000,
  Te = yEs + Y;
function ghn(e, n = Date.now()) {
  let t = e.frameLive === void 0 ? void 0 : le().live.supervisors.get(e.frameLive.slug);
  if (!Ae(e.id) || (t?.transport !== "sync" && n - e.startTime > Te)) return !1;
  let o = t?.lease?.expMs;
  return o === void 0 || n <= o + Y;
}
function V2n(e) {
  let n = yn().monitorSockets.get(e);
  return n !== void 0 && n.readyState === 1;
}
var Qyl = {
  async kill(e, n, t, o) {
    rL(
      e,
      n,
      (o ?? "user") === "system" ? {} : { userStop: !0, taskStop: !0, modelOrigin: o === "parent" },
    );
  },
};
function Zyl(e) {
  yn().frameLiveUserStopObserver = e;
}
function e_l(e) {
  yn().autoReactHumanTurnObserver = e;
}
function t_l(e) {
  yn().artifactPresenceStopObserver = e;
}
function n_l(e) {
  yn().artifactRoomStopObserver?.leave(e);
}
function o_l() {
  return cVo()?.conns.size ?? 0;
}
function PNi(e) {
  let n = cVo(),
    t = yn().artifactRoomStopObserver?.disposeAll() ?? 0,
    o = n?.consentRevoke?.() ?? 0;
  if ((t <= 0 && o <= 0) || n?.consentGone?.() === !0) return t;
  let r = Owr(),
    s =
      "The next publish of such an artifact that declares a room will ask the user before joining again; do not republish to rejoin unless the user asks.",
    u = {
      agentId: at(),
      value: ca({
        taskType: pV,
        summary: pn(
          t > 0
            ? `Left the live ${P(t, "room")} of ${t} ${P(t, "artifact")} (the user stopped background activity)`
            : `Forgot the live-room ${P(o, "approval")} of ${o} ${P(o, "artifact")} (the user stopped background activity)`,
        ),
        body: `
<event>${pn(t > 0 ? `Page events from those artifacts' viewers will no longer arrive and room_send to them will report not_connected; every remembered room-join approval was forgotten too. ${s}` : `No room was open. ${s}`)}</event>`,
      }),
      mode: "task-notification",
      skipAttachments: !0,
      priority: r ? "next" : "later",
      ...(r && { passive: !0 }),
      origin: { kind: "task-notification", source: pV, roomLifecycle: !0 },
    };
  if (e !== void 0) e.enqueuePendingNotification(u);
  else sc(u);
  return t;
}
function r_l(e) {
  yn().autoReactDeliberateStopObserver = e;
}
function rL(e, n, t) {
  let o = n.all()[e];
  if (qX(o) && o.autoReactArmed === !0) {
    if ((_1e(o.autoReactSlug), o.autoReactSlug !== void 0 && t?.connectionLost !== !0))
      KAo(o.autoReactSlug);
    if (
      t?.userStop === !0 &&
      o.autoReactSlug !== void 0 &&
      (o.status === "running" || !bC(o.autoReactSlug))
    )
      Pwr(o.autoReactSlug);
  }
  if (t?.userStop === !0 && qX(o) && o.frameLive !== void 0) {
    if (
      yn().frameLiveUserStopObserver?.(o.frameLive.slug, {
        running: o.status === "running",
        taskId: e,
        taskStop: t?.taskStop === !0,
        modelOrigin: t?.modelOrigin === !0,
        taskRegistry: n,
      }) === !0
    )
      if (bC(o.frameLive.slug)) Pwr(o.frameLive.slug);
      else yn().autoReactDeliberateStopObserver?.(o.frameLive.slug);
  }
  let r = qX(o) && (o.frameLive !== void 0 || o.autoReactArmed === !0);
  if (t?.userStop === !0 && qX(o) && o.frameLive === void 0 && o.autoReactArmed !== !0) {
    let s = yn().artifactRoomStopObserver?.leaveByTaskId(e) === !0,
      u = yn().artifactPresenceStopObserver?.closeByTaskId(e) === !0;
    r = s || u;
  }
  wEs(e, n, {
    quiet: t?.quiet,
    passive: t?.userStop === !0 && r && Owr(),
    onKilled() {
      let s = yn().monitorSockets.get(e);
      if (s) yn().monitorSockets.delete(e), s.close();
    },
  });
}
function s_l(e) {
  _1e(e), KAo(e), Pwr(e);
}
function Pwr(e) {
  VAo(e), yn().autoReactDeliberateStopObserver?.(e), y5(le().live, e);
  let n = L(e);
  yn().artifactRoomStopObserver?.leave(e);
  let t = XS((o) => o.origin?.kind === "task-notification" && o.origin.slug === e && GAo(o));
  if ((z(t, n), C(t), t.some(Ee) || n.length > 0)) une(e);
  USe(0, n);
}
function z(e, n) {
  for (let t of e) {
    let o = t.origin;
    if (
      o?.kind === "task-notification" &&
      o.coalesced !== void 0 &&
      o.coalesced.family !== "artifact-changed" &&
      o.slug !== void 0 &&
      o.displayName !== void 0
    )
      n.push({
        slug: o.slug,
        family: o.coalesced.family,
        artifactName: o.displayName,
        count: o.coalesced.count,
      });
  }
}
var Re = "bot_protected_tengu_buzzing_pebble";
function Owr() {
  return X(Re, { safe: !0 });
}
function USe(e, n = [], t) {
  if (e <= 0 && n.length === 0) return;
  let o = t?.passive === !0 || Owr(),
    r = le().builtInArtifactHiddenForMcp,
    s = P(e, "it", "them"),
    u = P(e, "this artifact", "these artifacts"),
    f = P(e, "the watch is kept", "the watches are kept"),
    h =
      t?.catchUp === !1
        ? ""
        : r
          ? ` (comments you send to Claude meanwhile reach this session ${t?.nameChordGesture === !0 ? "then" : P(e, "once the watch resumes", "once the watches resume")})`
          : " (comments sent to Claude meanwhile are answered then)",
    y =
      t?.catchUp === !1
        ? ""
        : r
          ? ", and comments the user sent to Claude in the meantime reach you then"
          : ", and comments sent to Claude in the meantime are answered then",
    S =
      t?.catchUp === !1
        ? ""
        : r
          ? " (comments the user sent to Claude meanwhile reach you when that turn ends)"
          : " (comments sent to Claude meanwhile are being answered now)",
    g = r ? "" : ", or resume_replies if the user asks",
    l = `publishing without being asked, while handling a notification or a wake-up, leaves ${s} paused`,
    k = r
      ? `the user can stop ${s} for good in the tasks list (/tasks, often under System tasks), and the kill-all-agents gesture stops ${s} until Claude Code restarts`
      : `the user can stop ${s} for good with \u2715 on the watch in the tasks list or the kill-all-agents gesture`,
    d =
      t?.nameChordGesture === !0
        ? `this receipt reaches you with a later turn: if that turn is the user's own typed message it has already resumed ${s}${S}, otherwise the user's next message resumes ${s} (so does a publish of ${u} the user asks for${g}; ${l})${y}; ${k}`
        : o
          ? `this receipt reaches you with a later turn. On hosts that pass typed input through as the user's, the user's typed message resumes ${s}: if that turn is one, the pause has already lifted${S}; if not, the next one lifts it${y}. On those hosts a publish of ${u} the user asks for also resumes ${s}${r ? "" : ", as does resume_replies if the user asks"}; ${l}`
          : `when the user asks you to publish ${u} again, that publish resumes ${s}${g}, as does the user's next typed message \u2014 each only on hosts that pass typed input through as the user's${y}; ${l}`;
  sc({
    agentId: at(),
    value: ca({
      taskType: "artifact-auto-react",
      summary: pn(
        e > 0
          ? `${e} artifact ${r ? P(e, "comment watch", "comment watches") : `auto-reply ${P(e, "subscription")}`} paused ${t?.nameChordGesture === !0 ? "until your next message" : "by the interrupt"}${t?.nameChordGesture !== !0 && o ? `; a typed message resumes ${s}` : h}`
          : "Artifact auto-reply activity stopped",
      ),
      body: `
${pn(
  n
    .map(DPr)
    .concat(
      e > 0
        ? [
            `The user's interrupt paused ${s} and ${f}; ${d}. ${r ? `Do not republish just to resume ${s}` : "Do not republish or resume just to re-enable auto-replies"} unless the user asks.`,
          ]
        : [],
    )
    .join(`

`),
)}`,
    }),
    mode: "task-notification",
    skipAttachments: !0,
    ...(o && { passive: !0, priority: "next" }),
    origin: {
      kind: "task-notification",
      source: "artifact-auto-react-stop-disclosure",
      nonDurableStop: !0,
      ...(n.length > 0 && { carriesDiscardRecord: !0 }),
    },
  });
}
function Ee(e) {
  return e.origin?.kind === "task-notification" && e.origin.source === "artifact-auto-react";
}
function GAo(e) {
  return e.origin?.kind === "task-notification" && fHr(e.origin.source);
}
function set(e, n) {
  let t = L();
  for (let r of t) une(r.slug);
  if (n?.leaveArtifactRooms === !0) PNi(e);
  let o = e.removeByFilter(GAo);
  for (let r of o)
    if (
      r.origin?.kind === "task-notification" &&
      r.origin.source === "artifact-auto-react" &&
      r.origin.slug !== void 0
    )
      une(r.origin.slug);
  return (z(o, t), C(o), t);
}
function i_l(e = () => !1) {
  let { pendingNoticeSlugs: n } = le().shareStatus;
  if (n.size === 0) return 0;
  let t = new Set();
  for (let r of xC()) {
    let s = r.origin?.kind === "task-notification" ? r.origin.slug : void 0;
    if (s !== void 0 && GAo(r)) t.add(s);
  }
  let o = 0;
  for (let r of [...n.keys()]) {
    if (t.has(r) || q(r) || e(r)) continue;
    une(r), o++;
  }
  return o;
}
function zAo() {
  return { disclosures: [], staleRows: [], watchLifecycle: [] };
}
function Iwr(e) {
  C(e);
  let n = zAo();
  for (let t of e) {
    if (t.origin?.kind !== "task-notification") continue;
    if (t.origin.source === "artifact-auto-react-stop-disclosure") n.disclosures.push(t);
    else if (t.origin.source === "artifact-changed") n.staleRows.push(t);
    else if (t.origin.source === pV) n.watchLifecycle.push(t);
  }
  return n;
}
function Z(e) {
  return (
    e.origin?.kind === "task-notification" &&
    e.origin.source === "artifact-auto-react-stop-disclosure" &&
    e.origin.nonDurableStop === !0 &&
    e.origin.carriesDiscardRecord !== !0
  );
}
function a_l(e) {
  if (!le().autoReact.userDisarmed) return;
  e.removeByFilter(Z);
}
function Mwr(e, n, t) {
  let o = le().autoReact.userDisarmed;
  for (let r of n.disclosures) {
    let s = r.origin?.kind === "task-notification" && r.origin.carriesDiscardRecord === !0,
      u = o && Z(r);
    if (s || (t === 0 && !u)) e.enqueuePendingNotification(r);
  }
  for (let r of n.staleRows) e.enqueuePendingNotification(r);
  for (let r of n.watchLifecycle) e.enqueuePendingNotification(r);
}
function l_l() {
  for (let [e, n] of yn().monitorSockets) {
    try {
      n.close();
    } catch {}
    yn().monitorSockets.delete(e);
  }
}
function d_l(e, n) {
  K(e, n, qX, rL);
}
export {
  jyl,
  yEs,
  Wyl,
  W2n,
  G2n,
  Cwr,
  Gyl,
  zyl,
  Kyl,
  Vyl,
  ANi,
  CNi,
  qyl,
  Yyl,
  RNi,
  z2n,
  Kqt,
  WAo,
  Xv,
  SDd,
  Rwr,
  _Es,
  xwr,
  Ile,
  xNi,
  K2n,
  SEs,
  wEs,
  Xyl,
  qX,
  Jyl,
  bEs,
  kEs,
  KAe,
  ghn,
  V2n,
  Qyl,
  Zyl,
  e_l,
  t_l,
  n_l,
  o_l,
  PNi,
  r_l,
  rL,
  s_l,
  Pwr,
  Owr,
  USe,
  GAo,
  set,
  i_l,
  zAo,
  Iwr,
  a_l,
  Mwr,
  l_l,
  d_l,
};
