// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, ce, x, j, I, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B, Pm } from "/$bunfs/root/chunk-j1694q4f.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { RCt } from "/$bunfs/root/chunk-43b9tehq.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { $r } from "/$bunfs/root/chunk-146dcaqz.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import {
  zu,
  Im,
  Ure,
  k5e,
  XCe,
  ZMr,
  JCe,
  bYi,
  vu,
  sDr,
  WYi,
  XF,
  _8i,
  S8i,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Yu, QN } from "/$bunfs/root/chunk-jcvt2azr.js";
import { eKe, YT, WOe } from "/$bunfs/root/chunk-1qref4py.js";
import { bue } from "/$bunfs/root/chunk-bshgsv3r.js";
import { le, b$ } from "/$bunfs/root/chunk-jzqawf6h.js";
import { Yp } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { qn, Hs } from "/$bunfs/root/chunk-c2tms4qc.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { basename as q } from "path";
var ot = { published: "published", comment: "comment" },
  z = 64,
  W = 16,
  it = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/,
  st = "",
  at = f(() => {
    let e = u({ v: x(1), rows: Te(o(), ce()) }),
      t = u({ v: T().gt(1) }),
      n = u({ stopped: Te(o(), ce()) }),
      i = j(ot),
      r = o().refine((g) => ct(g) !== null),
      c = u({
        orphans: I(ce()).transform((g) =>
          g.slice(0, W).flatMap((p) => {
            let l = r.safeParse(p);
            return l.success ? [l.data] : [];
          }),
        ),
      }),
      d = u({
        trigger_id: r,
        since: o().regex(it),
        events: I(o())
          .max(16)
          .transform((g) =>
            C(g).flatMap((p) => {
              let l = i.safeParse(p);
              return l.success ? [l.data] : [];
            }),
          )
          .refine((g) => g.length > 0),
        unreleased: I(ce())
          .catch([])
          .transform((g) =>
            g.slice(0, W).flatMap((p) => {
              let l = r.safeParse(p);
              return l.success ? [l.data] : [];
            }),
          ),
        claude_doc: x(!0)
          .optional()
          .catch(void 0),
      }),
      m = u({ at_ms: T().refine(Number.isFinite) });
    return {
      rowsEnvelope: e,
      newerEnvelope: t,
      stopsEnvelope: n,
      orphansEnvelope: c,
      row: d,
      stop: m,
    };
  });
function hgl(e) {
  le().durable.registrySink = e;
}
function ggl() {
  le().durable.registryPublished = st;
}
function Cmt() {
  if (!s.CLAUDE_CODE_REMOTE) return;
  let e = le(),
    { durable: t } = e;
  if (t.registrySink === null) return;
  let n = {},
    i = [],
    r = new Set();
  for (let l of t.pendingRestoredRows.values()) {
    let h = t.rows.get(l.slug);
    if (h === void 0 && !t.unwatchedSlugs.has(l.slug)) {
      i.push(l);
      continue;
    }
    for (let S of [l.triggerId, ...(l.unreleased ?? [])]) if (S !== h?.triggerId) r.add(S);
  }
  for (let l of [...t.rows.values(), ...i].slice(0, z))
    n[l.slug] = {
      trigger_id: l.triggerId,
      since: l.since,
      events: [...l.events],
      ...(l.unreleased !== void 0 && l.unreleased.length > 0 && { unreleased: [...l.unreleased] }),
      ...((l.claudeDoc || t.pendingRestoredRows.get(l.slug)?.claudeDoc) && { claude_doc: !0 }),
    };
  let c = {},
    d = [...e.commentMonitorIntent.bySlug.entries()]
      .filter(([, l]) => l.state === "stopped")
      .sort(([, l], [, h]) => h.writtenAtMs - l.writtenAtMs)
      .slice(0, z);
  for (let [l, h] of d) c[l] = { at_ms: h.writtenAtMs };
  let m = C([...t.orphanTriggers, ...r]).slice(0, W),
    g =
      t.rows.size + i.length === 0 && d.length === 0 && m.length === 0
        ? null
        : { v: 1, rows: n, stopped: c, ...(m.length > 0 && { orphans: m }) },
    p = y(g);
  if (p === t.registryPublished) return;
  (t.registryPublished = p), t.registrySink({ artifact_durable_watches: g });
}
function ygl(e) {
  if (e === void 0 || e === null) return null;
  let t = at(),
    n = 0,
    i = [],
    r = t.rowsEnvelope.safeParse(e);
  if (r.success)
    for (let [p, l] of J(r.data.rows)) {
      let h = t.row.safeParse(l);
      if (!$r.test(p) || !h.success) {
        n++;
        continue;
      }
      i.push({
        slug: p,
        triggerId: h.data.trigger_id,
        since: h.data.since,
        events: h.data.events,
        ...(h.data.unreleased.length > 0 && { unreleased: h.data.unreleased }),
        ...(h.data.claude_doc && { claudeDoc: !0 }),
      });
    }
  let c = new Map(),
    d = t.stopsEnvelope.safeParse(e);
  if (d.success)
    for (let [p, l] of J(d.data.stopped)) {
      if (!$r.test(p)) {
        n++;
        continue;
      }
      let h = t.stop.safeParse(l);
      if ((c.set(p, h.success ? h.data.at_ms : Date.now()), !h.success)) n++;
    }
  if (!r.success || !d.success)
    a(
      "artifact_durable_subscribe",
      d.success && t.newerEnvelope.safeParse(e).success
        ? "registry_newer_version"
        : "registry_invalid",
    );
  else if (n > 0) a("artifact_durable_subscribe", "registry_entry_invalid");
  let m = t.orphansEnvelope.safeParse(e),
    g = m.success ? m.data.orphans : [];
  return { rows: i, stopped: c, orphans: g };
}
function J(e) {
  return Object.keys(e)
    .slice(0, z)
    .map((n) => [n, e[n]]);
}
function M4e(e) {
  let { live: t } = le(),
    n = t.supervisors.get(e);
  return (
    (n !== void 0 && !n.stopped && n.autoReactWiring !== void 0) || t.inFlightWiredIntent.has(e)
  );
}
var k = "\x00unwritten",
  H = 256,
  K = 32,
  D = 64,
  dt = f(() => {
    let e = T().refine(Number.isFinite),
      t = u({
        state: j(["armed", "stopped"]),
        writtenAtMs: e,
        title: o().min(1).max(H).optional(),
        holder: o()
          .optional()
          .transform((i) => (i === void 0 ? void 0 : "bg")),
        holderPid: T()
          .int()
          .positive()
          .optional()
          .catch(void 0),
        holderProcStart: o()
          .min(1)
          .max(64)
          .optional()
          .catch(void 0),
        holderProcStartFt: o()
          .min(1)
          .max(64)
          .optional()
          .catch(void 0),
        holderJob: o()
          .regex(/^[0-9a-f]{8}$/)
          .optional()
          .catch(void 0),
        holderPidSpace: o()
          .min(1)
          .max(160)
          .optional()
          .catch(void 0),
      }),
      n = u({
        type: x("artifact-comment-monitor"),
        v: x(1),
        sessionId: o(),
        artifacts: Te(o(), ce()),
        crossLineMerged: x(!0)
          .optional()
          .catch(void 0),
        tailTorn: x(!0)
          .optional()
          .catch(void 0),
      });
    return { record: t, envelope: n };
  });
function Y(e) {
  if (
    e.holderPid === void 0 ||
    e.holderJob === void 0 ||
    e.holderPidSpace === void 0 ||
    (e.holderProcStart === void 0 && e.holderProcStartFt === void 0)
  )
    return {};
  return {
    holderPid: e.holderPid,
    holderJob: e.holderJob,
    ...(e.holderProcStart !== void 0 && { holderProcStart: e.holderProcStart }),
    ...(e.holderProcStartFt !== void 0 && { holderProcStartFt: e.holderProcStartFt }),
    holderPidSpace: e.holderPidSpace,
  };
}
function Z() {
  let e = eKe.token;
  if (e === void 0) return (YT(), {});
  let t = QN();
  if (t === void 0 || !/^[0-9a-f]{8}$/.test(q(t))) return {};
  let { procStart: n, procStartFt: i } = WOe(e);
  return Y({
    holderPid: process.pid,
    holderJob: q(t),
    holderProcStart: n,
    holderProcStartFt: i,
    holderPidSpace: bue().slice(0, 160),
  });
}
function dHi() {
  return YT();
}
function OSr(e, t) {
  let n = dt(),
    i = n.envelope.safeParse(e);
  if (!i.success) return (a("artifact_live_subscribe", "comment_monitor_intent_invalid"), null);
  if (i.data.sessionId !== B())
    return (a("artifact_live_subscribe", "comment_monitor_intent_foreign"), null);
  if (i.data.crossLineMerged === !0) t?.onLossy?.();
  let r = i.data.tailTorn === !0;
  if (r) t?.onLossy?.();
  let c = new Map(),
    d = 0,
    m = 0,
    g = 0;
  for (let [p, l] of Object.entries(i.data.artifacts)) {
    if (m++ >= 2 * D) {
      t?.onLossy?.();
      break;
    }
    let h = n.record.safeParse(l);
    if (!$r.test(p)) {
      d++, t?.onLossy?.();
      continue;
    }
    if (!h.success) {
      if ((d++, t?.onLossy?.(), De(l) && l.state === "stopped"))
        c.set(p, { state: "stopped", writtenAtMs: Date.now() });
      continue;
    }
    if (r && h.data.state === "armed" && h.data.holder === void 0) {
      c.set(p, {
        state: "stopped",
        writtenAtMs: Date.now(),
        ...(h.data.title !== void 0 && { title: h.data.title }),
      }),
        t?.onTornStop?.(p);
      continue;
    }
    if (h.data.state === "armed" && g++ >= D) {
      t?.onLossy?.();
      continue;
    }
    let { state: S, writtenAtMs: w, title: M, holder: b } = h.data;
    c.set(p, {
      state: S,
      writtenAtMs: w,
      ...(M !== void 0 && { title: M }),
      ...(b !== void 0 && { holder: b, ...(r ? {} : Y(h.data)) }),
    });
  }
  if (d > 0) a("artifact_live_subscribe", "comment_monitor_intent_record_invalid");
  return c;
}
function gAo(e) {
  let t = A(e.storageV5),
    n = new Map([...(t.pendingRestore ?? []), ...t.bySlug]);
  t.pendingRestore = null;
  let { excludeSlug: i } = e;
  if (i !== void 0) n.delete(i);
  return (v(), n);
}
function ISr() {
  return le().commentMonitorIntent.tornStops;
}
function cHi() {
  return le().commentMonitorIntent.storageV5;
}
function Npe(e) {
  A(e?.storageV5);
}
function _gl(e, t) {
  if (e === void 0 && !b$()) return;
  let n = le().commentMonitorIntent;
  (n.earlySeed = e), (n.adoptPendingFor = B()), A(t?.storageV5);
}
function Sgl(e, t) {
  let n = A(t?.storageV5);
  if (le().durable.stopLatches.isStopped(e)) return;
  let i = t?.title,
    r = i !== void 0 && i.length >= 1 && i.length <= H,
    c = n.bySlug.get(e)?.title;
  n.forgottenAt.delete(e);
  let d = Date.now(),
    m = Yu() ? { holder: "bg", ...Z() } : void 0;
  if (
    (n.bySlug.set(e, {
      state: "armed",
      writtenAtMs: d,
      ...(r ? { title: i } : c !== void 0 && { title: c }),
      ...m,
    }),
    tt(n, e),
    v(),
    m !== void 0 && m.holderPid === void 0)
  )
    lt(e, d);
}
function lt(e, t) {
  YT()
    .then(() => {
      if (!b$() || !Yu()) return;
      let n = le().commentMonitorIntent,
        i = n.bySlug.get(e);
      if (
        n.sid !== B() ||
        i?.state !== "armed" ||
        i.holder !== "bg" ||
        i.holderPid !== void 0 ||
        i.writtenAtMs !== t
      )
        return;
      let r = Z();
      if (r.holderPid === void 0) return;
      n.bySlug.set(e, { ...i, ...r }), v();
    })
    .catch(() => {
      return;
    });
}
function Ymn(e, t) {
  let n = A(t?.storageV5),
    i = n.bySlug.get(e);
  n.bySlug.set(e, {
    state: "stopped",
    writtenAtMs: Date.now(),
    ...(i?.title !== void 0 && { title: i.title }),
  }),
    v({ durableNow: !0 });
  for (let [r, c] of n.parked) {
    let d = c.line[e];
    if (d?.state === "armed")
      (c.line[e] = {
        state: "stopped",
        writtenAtMs: Date.now(),
        ...(d.title !== void 0 && { title: d.title }),
      }),
        R(r, c.path, c.line, { durableNow: !0 });
  }
}
function wgl(e, t) {
  return A(t?.storageV5).bySlug.get(e)?.state;
}
function Dqt(e, t) {
  let n = A(t?.storageV5),
    i = !1,
    r = new Set(typeof e === "string" ? [e] : e),
    c = Date.now();
  for (let d of r) {
    if (((i = n.bySlug.delete(d) || i), n.forgottenAt.delete(d), n.forgottenAt.size >= mt)) {
      let m = n.forgottenAt.keys().next().value;
      if (m !== void 0) n.forgottenAt.delete(m);
    }
    n.forgottenAt.set(d, c);
  }
  if (i) v({ durableNow: !0 });
  for (let [d, m] of n.parked) {
    let g = !1;
    for (let p of r)
      if (m.traveling?.has(p) && m.line[p]?.state === "armed")
        delete m.line[p], m.traveling.delete(p), (g = !0);
    if (g) {
      if (
        (R(d, m.path, m.line, { durableNow: !0 }),
        !Object.values(m.line).some((p) => p.state === "armed"))
      )
        n.parked.delete(d);
    }
  }
}
function MSr(e, t) {
  let n = A(t?.storageV5),
    { stopLatches: i } = le().durable;
  for (let [r, c] of e) {
    if (i.wasClearedByRewatch(r)) continue;
    let d = n.bySlug.get(r);
    if (d === void 0 || d.state === "armed" || d.writtenAtMs <= c)
      n.bySlug.set(r, {
        state: "stopped",
        writtenAtMs: c,
        ...(d?.title !== void 0 && { title: d.title }),
      });
    i.reaffirmStop(r);
  }
  v();
}
function bgl(e) {
  let t = A(e?.storageV5),
    { yieldedSlugs: n } = le().wakes,
    i = Date.now(),
    r = !1;
  for (let [c, d] of t.bySlug)
    if (d.state === "armed" && !n.has(c))
      t.bySlug.set(c, {
        state: "stopped",
        writtenAtMs: i,
        ...(d.title !== void 0 && { title: d.title }),
      }),
        (r = !0);
  if (r) v({ durableNow: !0 });
  for (let [c, d] of t.parked) {
    let m = !1;
    for (let [g, p] of Object.entries(d.line))
      if (p.state === "armed")
        (d.line[g] = {
          state: "stopped",
          writtenAtMs: i,
          ...(p.title !== void 0 && { title: p.title }),
        }),
          (m = !0);
    if (m) R(c, d.path, d.line, { durableNow: !0 });
  }
}
function ut(e) {
  switch (e) {
    case "clear":
    case "resume":
    case "fork":
    case "remote_attach":
      return !0;
    case "cd":
    case "spare_claim":
    case "hydrate":
    case "startup_custom_id":
      return !1;
  }
}
function ft() {
  let e = le().commentMonitorIntent,
    t = e.sid;
  if (t === null || t === B()) {
    e.leftWith = null;
    return;
  }
  let n = new Set();
  for (let [i, r] of e.bySlug) if (r.state === "armed" && M4e(i)) n.add(i);
  e.leftWith = {
    sid: t,
    traveling: n,
    unwritten: !e.onFile && !JCe(t) && e.adoptPendingFor !== t,
    inWindow: e.adoptPendingFor === t,
  };
}
function _() {
  let e = le().commentMonitorIntent;
  if (!JCe(B())) return;
  for (let [t, n] of e.parked) {
    if (n.traveling === void 0 || t === B()) continue;
    let i = !1;
    for (let r of n.traveling) if (n.line[r]?.state === "armed") delete n.line[r], (i = !0);
    if (((n.traveling = void 0), i)) R(t, n.path, n.line);
    if (!Object.values(n.line).some((r) => r.state === "armed")) e.parked.delete(t);
  }
}
function O(e, t) {
  if (JCe(t)) {
    if (e.adoptPendingFor === t) e.adoptPendingFor = null;
    return !1;
  }
  return e.adoptPendingFor === t || zu() !== null;
}
function X(e, t, n, i, r) {
  if (t === null) return;
  let c = le().commentMonitorIntent,
    d = { path: t, line: Q(e, n) };
  c.pendingLines.set(e, d),
    ZMr(N),
    (c.writeChain = c.writeChain.then(async () => {
      if ((await vu().catch(() => {}), c.pendingLines.get(e) !== d)) return;
      if (c.exitStamped) return;
      if ((c.pendingLines.delete(e), !i && Ure() === r)) return;
      if (e === c.sid) {
        (c.lastWritten = k), v();
        return;
      }
      R(e, t, n);
    })),
    (c.writeChain = c.writeChain.catch(() => {}));
}
var mt = 1024;
function Q(e, t) {
  let n = le().commentMonitorIntent,
    i = n.parked.get(e);
  if (i?.unwritten === !0) {
    let { traveling: r } = i;
    return r === void 0 ? t : Hs(t, (c, d) => c.state === "armed" && r.has(d));
  }
  if (i?.leftInWindow === !0)
    return V(n, { type: "artifact-comment-monitor", v: 1, sessionId: e, artifacts: t }).artifacts;
  return t;
}
function R(e, t, n, i) {
  if (t === null) return;
  let r = le().commentMonitorIntent,
    { storageV5: c } = r,
    d = Q(e, { ...n }),
    m = { type: "artifact-comment-monitor", v: 1, sessionId: e, artifacts: d };
  r.owedLines.delete(e);
  let g = { path: t, line: d };
  if ((r.pendingLines.set(e, g), ZMr(N), i?.durableNow === !0)) sDr(m, t, E(m));
  r.writeChain = r.writeChain
    .then(async () => {
      if ((await vu().catch(() => {}), r.exitStamped)) return;
      if (e === r.sid) {
        if (r.pendingLines.get(e) === g) r.pendingLines.delete(e);
        (r.lastWritten = k), v();
        return;
      }
      if (
        (await XF(t, m, c, { onlyIfExists: !0, tornTailEntry: E(m) }), r.pendingLines.get(e) === g)
      )
        r.pendingLines.delete(e);
    })
    .catch(() => {
      if (r.pendingLines.get(e) !== g) {
        a("artifact_live_subscribe", "comment_monitor_intent_write_failed");
        return;
      }
      if ((r.pendingLines.delete(e), r.owedLines.size >= 2 * K)) {
        let p = r.owedLines.keys().next().value;
        if (p !== void 0) r.owedLines.delete(p);
      }
      r.owedLines.set(e, { path: t, line: d }),
        a("artifact_live_subscribe", "comment_monitor_intent_write_failed");
    });
}
function uHi(e, t) {
  tt(A(t?.storageV5), e);
}
function tt(e, t) {
  let n = !1;
  for (let [i, r] of e.parked) {
    if (i === B() || r.line[t]?.state !== "armed") continue;
    (r.traveling ??= new Set()).add(t), (n = !0);
  }
  if (n) _();
}
function G(e) {
  if (e.owedLines.size === 0) return;
  let t = [...e.owedLines.entries()];
  e.owedLines.clear();
  let n = !1;
  for (let [i, { path: r, line: c }] of t) {
    if (i === e.sid) {
      (e.lastWritten = k), (n = !0);
      continue;
    }
    if (e.pendingLines.has(i)) continue;
    let d = e.parked.get(i);
    R(i, d?.path ?? r, d?.line ?? c);
  }
  if (n) v();
}
function A(e) {
  let t = le().commentMonitorIntent;
  if (e !== void 0) t.storageV5 = e;
  let n = B(),
    i = !1,
    r = !1;
  if (t.sid !== n) {
    let d = t.leftWith !== null && t.leftWith.sid === t.sid ? t.leftWith : null,
      m = (S) => (d !== null ? d.traveling.has(S) : M4e(S));
    t.leftWith = null;
    let g = P(t),
      p = new Set(),
      l = 0;
    for (let [S, w] of t.bySlug) {
      if (w.state !== "armed") continue;
      if (m(S)) p.add(S);
      else t.bySlug.delete(S), l++;
    }
    let { stopLatches: h } = le().durable;
    for (let [S, w] of Object.entries(t.parked.get(n)?.line ?? {})) {
      let M = t.forgottenAt.get(S);
      if (w.state === "armed" && M !== void 0 && w.writtenAtMs <= M && !M4e(S)) {
        r = !0;
        continue;
      }
      let b = F(t.bySlug.get(S), w);
      if (b.state === "armed" && h.isStopped(S))
        b = {
          state: "stopped",
          writtenAtMs: Date.now(),
          ...(b.title !== void 0 && { title: b.title }),
        };
      if ((t.bySlug.set(S, b), b.state === "stopped")) h.confirmStop(S);
    }
    t.parked.delete(n);
    for (let S of [t.owedLines.get(n), t.pendingLines.get(n)])
      for (let [w, M] of Object.entries(S?.line ?? {})) {
        if (M.state !== "stopped") continue;
        let b = F(t.bySlug.get(w), M);
        if ((t.bySlug.set(w, b), b.state === "stopped")) h.confirmStop(w);
      }
    if (t.sid !== null && (l > 0 || p.size > 0)) {
      t.parked.set(t.sid, {
        path: t.transcriptPath,
        line: g,
        ...(p.size > 0 && { traveling: p }),
        ...(d?.unwritten === !0 && { unwritten: !0 }),
        ...(d?.inWindow === !0 && { leftInWindow: !0 }),
      });
      while (t.parked.size > K) {
        let [S, w] = RCt(t.parked);
        t.parked.delete(S);
        let M = Date.now();
        R(
          S,
          w.path,
          Object.fromEntries(
            Object.entries(w.line).flatMap(([b, L]) =>
              L.state !== "armed"
                ? [[b, L]]
                : w.traveling?.has(b)
                  ? []
                  : [
                      [
                        b,
                        {
                          state: "stopped",
                          writtenAtMs: M,
                          ...(L.title !== void 0 && { title: L.title }),
                        },
                      ],
                    ],
            ),
          ),
        );
      }
    }
    if (t.sid !== null && t.wroteCurrentLine)
      X(t.sid, t.transcriptPath, g, t.lastWritten === k, t.failureSeqAtWrite);
    else if (t.sid !== null && d?.inWindow === !0 && nt(t, g))
      X(t.sid, t.transcriptPath, g, !0, t.failureSeqAtWrite);
    if (
      (_(),
      (i = [...t.bySlug.values()].some((S) => S.state === "armed")),
      (t.sid = n),
      t.adoptPendingFor !== n)
    )
      t.adoptPendingFor = null;
    (t.lastWritten = r ? k : null),
      (t.wroteCurrentLine = !1),
      (t.pendingRestore = null),
      (t.transcriptPath = null),
      t.tornStops.clear(),
      (t.onFile = !1);
  }
  if (!t.onFile && JCe(n)) t.onFile = !0;
  if (((t.transcriptPath = O(t, n) ? Yp() : Im(n)), t.unsubscribeMaterialized === void 0))
    t.unsubscribeMaterialized = bYi(() => {
      if (t.sid !== null && JCe(t.sid)) t.onFile = !0;
      _();
    });
  if (t.unsubscribeSwitch === void 0)
    (t.unregisterExitDrain = XCe(() => (G(t), t.writeChain))),
      ZMr(N),
      (t.unsubscribeSwitch = Pm((d, m) => {
        if (m === "cd" && t.sid === d) t.transcriptPath = Im(d);
        if (ut(m)) ft();
        if (m === "clear") queueMicrotask(v);
      }));
  let c = t.earlySeed ?? S8i();
  if (((t.earlySeed = void 0), c !== void 0)) {
    let d = !1,
      m = OSr(c, {
        onLossy: () => {
          d = !0;
        },
        onTornStop: (g) => {
          t.tornStops.add(g);
        },
      });
    if (m !== null) {
      if (c.tailTorn === !0) WYi(t.transcriptPath ?? void 0);
      let { stopLatches: g } = le().durable,
        p = new Map();
      for (let [l, h] of m) {
        let S = t.forgottenAt.get(l);
        if (h.state === "armed" && S !== void 0 && h.writtenAtMs <= S && !M4e(l)) {
          d = !0;
          continue;
        }
        let w = t.bySlug.get(l);
        if (t.tornStops.has(l) && w?.state === "armed" && M4e(l)) {
          t.tornStops.delete(l), p.set(l, w), (d = !0);
          continue;
        }
        let M = F(w, h);
        if ((t.bySlug.set(l, M), p.set(l, M), M.state === "stopped")) g.confirmStop(l);
      }
      if (((t.pendingRestore = p), !d && t.lastWritten === null))
        (t.lastWritten = U(Object.fromEntries(m))), (t.failureSeqAtWrite = Ure());
      else if (d && t.lastWritten === null) t.lastWritten = k;
      Cmt();
    }
  }
  if ((G(t), i || r)) v();
  return t;
}
function F(e, t) {
  if (e === void 0) return t;
  if (t.state === "stopped" && e.state !== "stopped" && t.writtenAtMs >= e.writtenAtMs) return t;
  if (t.state === "armed" && e.state === "armed" && t.writtenAtMs > e.writtenAtMs) return t;
  return e;
}
function P(e) {
  return Object.fromEntries(
    [...e.bySlug.entries()]
      .sort(
        ([, t], [, n]) =>
          Number(n.state === "stopped") - Number(t.state === "stopped") ||
          n.writtenAtMs - t.writtenAtMs,
      )
      .slice(0, D),
  );
}
function et() {
  let { commentMonitorIntent: e, wakes: t } = le();
  if (
    !e.wroteCurrentLine ||
    e.sid !== B() ||
    [...e.bySlug.keys()].some((n) => t.yieldedSlugs.has(n))
  )
    return;
  return { type: "artifact-comment-monitor", v: 1, sessionId: B(), artifacts: P(e) };
}
function N() {
  let e = le().commentMonitorIntent,
    t = B(),
    n,
    i = () => nt(e, P(e)),
    r = !e.exitStamped && e.sid === t;
  if (r && JCe(t)) {
    if (e.wroteCurrentLine || i() || e.owedLines.has(t) || e.pendingLines.has(t))
      _(), (e.wroteCurrentLine = !0), k5e(et);
  } else if (r && O(e, t) && e.transcriptPath !== null && i()) {
    let d = V(e, { type: "artifact-comment-monitor", v: 1, sessionId: t, artifacts: P(e) });
    n = { path: e.transcriptPath, entry: d, tornTailEntry: E(d) };
    for (let m of [e.owedLines, e.pendingLines]) if (m.get(t)?.path === n.path) m.delete(t);
  }
  e.exitStamped = !0;
  let c = [...e.owedLines, ...e.pendingLines].map(([d, { path: m, line: g }]) => {
    let p = { type: "artifact-comment-monitor", v: 1, sessionId: d, artifacts: g };
    return { path: m, entry: p, tornTailEntry: E(p) };
  });
  return n === void 0 ? c : [...c, n];
}
function E(e) {
  let t = Date.now();
  return {
    ...e,
    artifacts: qn(e.artifacts, (n) =>
      n.state === "armed" && n.holder === void 0
        ? { state: "stopped", writtenAtMs: t, ...(n.title !== void 0 && { title: n.title }) }
        : n,
    ),
  };
}
function V(e, t) {
  let n = B(),
    i = new Set();
  for (let [r, c] of e.parked) {
    if (r === n || r === t.sessionId || c.unwritten) continue;
    for (let d of c.traveling ?? []) if (c.line[d]?.state === "armed") i.add(d);
  }
  if (i.size === 0) return t;
  return { ...t, artifacts: Hs(t.artifacts, (r, c) => r.state === "armed" && i.has(c)) };
}
function nt(e, t) {
  return e.lastWritten !== U(t) && !(e.lastWritten === null && Object.keys(t).length === 0);
}
function U(e) {
  return y(
    Object.entries(e)
      .map(([t, n]) => [
        t,
        n.state,
        n.writtenAtMs,
        n.title ?? null,
        n.holder ?? null,
        n.holderPid ?? null,
        n.holderProcStart ?? n.holderProcStartFt ?? null,
        n.holderJob ?? null,
        n.holderPidSpace ?? null,
      ])
      .sort(),
  );
}
function v(e) {
  let t = A();
  _(), Cmt();
  let n = P(t),
    i = U(n);
  if (i === t.lastWritten && Ure() === t.failureSeqAtWrite) return;
  if (((t.failureSeqAtWrite = Ure()), t.lastWritten === null && t.bySlug.size === 0)) {
    t.lastWritten = i;
    return;
  }
  let r = { type: "artifact-comment-monitor", v: 1, sessionId: B(), artifacts: n };
  if (O(t, B())) {
    if (((t.lastWritten = k), e?.durableNow === !0 && t.transcriptPath !== null)) {
      let c = V(t, r);
      sDr(c, t.transcriptPath, E(c));
    }
    return;
  }
  if (((t.lastWritten = i), (t.wroteCurrentLine = !0), k5e(et), e?.durableNow === !0)) sDr(r);
  _8i(r, t.storageV5).catch(() => {
    if (t.lastWritten === i) t.lastWritten = k;
    a("artifact_live_subscribe", "comment_monitor_intent_write_failed");
  });
}
export {
  hgl,
  ggl,
  Cmt,
  ygl,
  M4e,
  dHi,
  OSr,
  gAo,
  ISr,
  cHi,
  Npe,
  _gl,
  Sgl,
  Ymn,
  wgl,
  Dqt,
  MSr,
  bgl,
  uHi,
};
