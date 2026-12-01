// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { b, q, oa } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Nf } from "/$bunfs/root/chunk-8e8ebty4.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { aP } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { YDe, I4t } from "/$bunfs/root/chunk-jmbshynj.js";
import { sgn } from "/$bunfs/root/chunk-2cefg9p5.js";
import { Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { hw } from "/$bunfs/root/chunk-7j8074g4.js";
import { WS } from "/$bunfs/root/chunk-x83fnzv5.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { constants as N, watch as He } from "fs";
import {
  lstat as ke,
  mkdir as Se,
  open as re,
  readdir as $e,
  realpath as ee,
  rename as Ye,
  stat as qe,
  unlink as Te,
  writeFile as Je,
} from "fs/promises";
import { posix as Xe } from "path";
var TAs = 384;
var {
    basename: ne,
    dirname: C,
    isAbsolute: Fe,
    join: Y,
    normalize: Ve,
    relative: se,
    sep: ue,
  } = Xe,
  PRo = "/mnt/user-data/working",
  O4t = "/working",
  Ykr = `${O4t}/${YDe} is reserved`,
  Nle = 26214400,
  We = 4096,
  Ze = 4,
  Le = 30000,
  Q = 5000,
  et = 60000,
  Ne = 1000,
  tt = 12,
  nt = 120000,
  rt = 5,
  st = 2000,
  ot = 3,
  de = 600000,
  Me = 3600000,
  at = We;
class Ie {
  seenState = new Map();
  evictedEtag = new Map();
  lastSeenMtime = new Map();
  terminalRejects = new Map();
  sessionFullUntilMs = 0;
  sessionFullSuppressed = 0;
  sessionFullNextOfferMs = 0;
  inFlight = hw();
  retryableTransportFailures = 0;
  sessionTerminalRejects = 0;
  syncer = null;
  lateStartRoot = null;
  startInFlight = null;
  recordSeen(e, n, t) {
    this.seenState.set(e, { etag: n, localHash: t }), this.evictedEtag.delete(e);
  }
  forgetSeen(e) {
    this.seenState.delete(e), this.evictedEtag.delete(e);
  }
  recordEvictedEtag(e, n) {
    if (n === void 0) return;
    if ((this.evictedEtag.delete(e), this.evictedEtag.set(e, n), this.evictedEtag.size > at)) {
      let t = this.evictedEtag.keys().next().value;
      if (t !== void 0) this.evictedEtag.delete(t);
    }
  }
  evictDeleted(e) {
    this.recordEvictedEtag(e, this.seenState.get(e)?.etag), this.seenState.delete(e);
  }
  recordSettledMtime(e, n) {
    this.lastSeenMtime.set(e, n);
  }
  reopenMtimeGate(e) {
    this.lastSeenMtime.delete(e);
  }
  recordTerminalReject(e, n = !1) {
    let t = this.terminalRejects.get(e) ?? {
      consecutive: 0,
      latchedUntilMs: 0,
      suppressed: 0,
      heldWhileFull: !1,
    };
    if (
      (t.consecutive++,
      (t.heldWhileFull ||= n),
      this.terminalRejects.set(e, t),
      t.consecutive >= ot)
    )
      (t.latchedUntilMs = Date.now() + de),
        m("ccr_synced_file_push", "push_parked_terminal", {
          consecutive_rejects: t.consecutive,
          suppressed_pushes: t.suppressed,
          held_while_full: t.heldWhileFull,
        }),
        (t.suppressed = 0),
        J("warn", "working_push_parked", { consecutive: t.consecutive });
  }
  resetTerminalRejectStreak(e) {
    let n = this.terminalRejects.get(e);
    if (n === void 0) return;
    if (n.suppressed === 0) {
      this.terminalRejects.delete(e);
      return;
    }
    (n.consecutive = 0), (n.latchedUntilMs = 0), (n.heldWhileFull = !1);
  }
  forgetTerminalReject(e) {
    this.terminalRejects.delete(e);
  }
  sessionFullGate() {
    if (this.sessionFullUntilMs === 0) return "open";
    let e = Date.now();
    if (e < this.sessionFullUntilMs) return (this.sessionFullSuppressed++, "skip");
    return ((this.sessionFullUntilMs = e + de), "probe");
  }
  recordSessionFull() {
    let e = this.sessionFullUntilMs !== 0,
      n = Date.now();
    if (
      ((this.sessionFullUntilMs = n + de),
      (this.sessionFullNextOfferMs = n + Me),
      e && this.sessionFullSuppressed === 0)
    )
      return;
    m("ccr_synced_file_push", "push_parked_session_full", {
      suppressed_pushes: this.sessionFullSuppressed,
    }),
      J("warn", "working_session_full", { suppressed_pushes: this.sessionFullSuppressed }),
      (this.sessionFullSuppressed = 0);
  }
  clearSessionFull() {
    this.sessionFullUntilMs = 0;
  }
  sessionFullReprobeNow() {
    if (this.sessionFullUntilMs !== 0) this.sessionFullUntilMs = Date.now();
  }
  releaseSessionFullHold(e) {
    let n = this.terminalRejects.get(e);
    if (n === void 0 || !n.heldWhileFull) return;
    if (this.sessionFullUntilMs !== 0) {
      let t = Date.now();
      if (
        t < this.sessionFullUntilMs + Q ||
        t < this.sessionFullNextOfferMs ||
        n.latchedUntilMs !== 0
      )
        return;
      this.sessionFullNextOfferMs = t + Me;
    }
    (n.heldWhileFull = !1), this.resetTerminalRejectStreak(e), this.reopenMtimeGate(e);
  }
  get transportFailureSeq() {
    return this.retryableTransportFailures;
  }
  get sessionTerminalRejectSeq() {
    return this.sessionTerminalRejects;
  }
  noteRetryableTransportFailure() {
    if ((this.retryableTransportFailures++, this.sessionFullUntilMs !== 0))
      this.sessionFullNextOfferMs = Math.max(this.sessionFullNextOfferMs, Date.now() + de);
  }
  noteSessionTerminalReject() {
    this.sessionTerminalRejects++;
  }
  get activeSyncer() {
    return this.syncer;
  }
  syncerStarted(e) {
    this.syncer = e;
  }
  syncerStopped(e) {
    if (this.syncer === e) this.syncer = null;
  }
  armLateStart(e) {
    this.lateStartRoot = e;
  }
  async flush() {
    if (this.syncer === null) {
      if (this.lateStartRoot !== null && this.startInFlight === null) {
        let e = $Dd(this.lateStartRoot);
        (this.startInFlight = e),
          e
            .finally(() => {
              if (this.startInFlight === e) this.startInFlight = null;
            })
            .catch(() => {});
      }
      await this.startInFlight?.catch(() => {});
    }
    await this.syncer?.flush();
  }
  sessionFullStateForTest() {
    return { armed: this.sessionFullUntilMs !== 0, suppressed: this.sessionFullSuppressed };
  }
}
var ct = new W(() => new Ie());
function A() {
  return ct.of(F().host);
}
function Z(e, n, t) {
  A().recordSeen(e, n, t);
}
function Re(e) {
  return A().seenState.get(e);
}
function Ee(e, n) {
  return A().inFlight.run(e, n);
}
function AAs(e, n) {
  if (!Fe(e)) throw Error("syncDir must be absolute");
  if (n.includes("\x00")) throw Error("path contains null bytes");
  if (!Fe(n)) throw Error("path must be absolute");
  let t = se(e, Ve(n));
  if (t === "" || t === "." || fe(t)) throw Error("path must be under the working sync dir");
  return t;
}
function fe(e) {
  return Fe(e) || e.split(ue).includes("..");
}
function V4e(e) {
  for (let n of e.split(ue))
    if (n.startsWith(".") || n.endsWith("~") || n.endsWith(".swp") || n.endsWith(".tmp")) return !0;
  return !1;
}
var xe = "synced_file_limit_exceeded",
  VUi = "synced_file_lane_denied",
  lt = f(() => u({ error: u({ reason: o().optional(), resource: o().optional() }) })),
  dt = f(() => u({ error: u({ type: o().optional(), resource_type: o().optional() }) }));
function ut(e, n) {
  if (e === "timeout" || e === "network") return !0;
  if (e === "auth" || e === "other") return !1;
  if (n === void 0) return !0;
  return n === 408 || n === 429 || n >= 500;
}
function Ae(e, n) {
  let t = A(),
    { kind: d, status: i } = oa(n),
    p = ut(d, i);
  if (p) t.noteRetryableTransportFailure();
  else if (d === "auth") t.noteSessionTerminalReject();
  let l = i === 400 || i === 403 ? ft(n) : void 0,
    h = i === 400 ? l?.reason : void 0,
    g = i === 403 ? l?.resource : void 0;
  return {
    kind: "error",
    message: `${e} failed: ${d}${i ? ` ${i}` : ""}`,
    retryable: p,
    errorKind: d,
    status: i,
    ...(h !== void 0 && { laneReason: h }),
    ...(g !== void 0 && { refusedResource: g }),
  };
}
function ft(e) {
  let n = it(it(e, "response"), "data");
  return lt().safeParse(n).data?.error;
}
function pt(e) {
  if (e.errorKind === "gated")
    return `put_gated_${(e.gateReason ?? "unknown").replaceAll("-", "_")}`;
  return e.status !== void 0 ? `put_rejected_${e.status}` : `put_rejected_${e.errorKind}`;
}
async function ZKn(e, n, t) {
  let d = A();
  try {
    let i = await Qt.put(
      "/worker/synced_file",
      {
        path: `${O4t}/${e}`,
        content: n.toString("base64"),
        ...(t && { if_match_sha256: t }),
        worker_epoch: s.CLAUDE_CODE_WORKER_EPOCH ?? 0,
      },
      {
        auth: "session-jwt",
        host: "ccr-session",
        headers: { "anthropic-version": "2023-06-01" },
        timeout: Le,
        validateStatus: (p) => (p >= 200 && p < 300) || p === 409,
        maxBodyLength: Math.ceil((Nle * 4) / 3) + 1024,
      },
    );
    if (!i.ok)
      return (
        d.noteSessionTerminalReject(),
        {
          kind: "error",
          message: `put gated: ${i.reason}`,
          retryable: !1,
          errorKind: "gated",
          status: void 0,
          gateReason: i.reason,
        }
      );
    if (i.status === 409) return { kind: "conflict" };
    return { kind: "ok", content_sha256: i.data.content_sha256 };
  } catch (i) {
    return Ae("put", i);
  }
}
async function sht(e) {
  let n = A();
  try {
    let t = await Qt.get(`/worker/synced_file?path=${encodeURIComponent(`${O4t}/${e}`)}`, {
      auth: "session-jwt",
      host: "ccr-session",
      headers: { "anthropic-version": "2023-06-01" },
      timeout: Le,
      maxContentLength: Math.ceil((Nle * 4) / 3) + 1024,
      validateStatus: (d) => (d >= 200 && d < 300) || d === 404,
    });
    if (!t.ok)
      return (
        n.noteSessionTerminalReject(),
        {
          kind: "error",
          message: `get gated: ${t.reason}`,
          retryable: !1,
          errorKind: "gated",
          status: void 0,
          gateReason: t.reason,
        }
      );
    if (t.status === 404) {
      let d = dt().safeParse(t.data);
      return { kind: "not_found", ...(d.success && { body: d.data.error }) };
    }
    return {
      kind: "ok",
      buf: Buffer.from(t.data.content, "base64"),
      content_sha256: t.data.content_sha256,
    };
  } catch (t) {
    return Ae("get", t);
  }
}
async function be(e, n) {
  je(e, n);
  let t = await ee(e),
    d = await ee(C(n)),
    i = se(t, d);
  if (fe(i)) {
    let l = Error("dest parent escaped working sync dir");
    throw ((l.code = "WORKING_PARENT_ESCAPE"), l);
  }
  let p = i === "" ? ne(n) : Y(i, ne(n));
  if (V4e(p)) {
    let l = Error("dest resolves into an ignored path");
    throw ((l.code = "WORKING_DEST_IGNORED"), l);
  }
  try {
    if ((await ke(n)).isSymbolicLink()) {
      let h = Error("dest is a symlink");
      throw ((h.code = "WORKING_DEST_SYMLINK"), h);
    }
  } catch (l) {
    if (!q(l)) throw l;
  }
}
function je(e, n) {
  if (Nf(e) || Nf(C(n))) {
    let t = Error("a folder on the way to dest has a backslash in its name");
    throw ((t.code = "WORKING_PATH_MISREAD"), t);
  }
}
async function eVn(e, n, t) {
  je(e, n),
    await Se(e).catch((l) => {
      if (b(l) !== "EEXIST") throw l;
    });
  let d = await ee(e),
    i = C(n);
  for (;;)
    try {
      let l = await ee(i),
        h = se(d, l);
      if (fe(h)) {
        let g = Error("dest ancestor escaped working sync dir");
        throw ((g.code = "WORKING_PARENT_ESCAPE"), g);
      }
      if (V4e(h)) {
        let g = Error("dest ancestor resolves into an ignored path");
        throw ((g.code = "WORKING_DEST_IGNORED"), g);
      }
      break;
    } catch (l) {
      if (!q(l)) throw l;
      let h = C(i);
      if (h === i) break;
      i = h;
    }
  await Se(C(n), { recursive: !0 }), await be(e, n);
  let p = `${n}.${process.hrtime.bigint().toString(36)}.tmp`;
  try {
    await aP(p);
  } catch (l) {
    throw (Pe(l), l);
  }
  try {
    await Je(p, t, { mode: TAs, flag: "wx" });
  } catch (l) {
    throw (Pe(l), await Te(p).catch(() => {}), l);
  }
  try {
    await Ye(p, n);
  } catch (l) {
    throw (await Te(p).catch(() => {}), l);
  }
}
function Pe(e) {
  if (b(e) !== "EEXIST") return;
  let n = Error("sibling tempfile name already taken", { cause: e });
  throw ((n.code = "WORKING_TMP_TAKEN"), n);
}
async function Hzd(e, n, t) {
  let d;
  try {
    d = AAs(t, e.mount_path);
  } catch (p) {
    return (
      m("ccr_synced_file_stage", "bad_mount_path"),
      { ok: !1, error: p instanceof Error ? p.message : String(p) }
    );
  }
  if (I4t(d)) return (sgn.emit(d, "stored"), { ok: !0, noop: "dir_sync_lane_row" });
  if (V4e(d))
    return (
      m("ccr_synced_file_stage", "ignored_path"), { ok: !1, error: "mount_path is an ignored path" }
    );
  let i = Y(t, d);
  return Ee(d, async () => {
    let p, l;
    try {
      try {
        await be(t, i);
      } catch (r) {
        if (!q(r))
          return (
            m(
              "ccr_synced_file_stage",
              b(r) === "WORKING_PATH_MISREAD" ? "backslash_in_path" : "containment_failed",
            ),
            { ok: !1, error: `mount_path failed containment: ${b(r) ?? "unknown"}` }
          );
      }
      let h = null;
      try {
        let r = await re(i, N.O_RDONLY | N.O_NOFOLLOW | N.O_NONBLOCK);
        try {
          let _ = await r.stat();
          if (_.isFile()) {
            if (_.size > Nle)
              return (
                m("ccr_synced_file_stage", "too_large"),
                { ok: !1, error: "local file too large to reconcile" }
              );
            h = await r.readFile();
          }
        } finally {
          await r.close();
        }
      } catch (r) {
        let _ = b(r);
        if (_ !== "ENOENT" && _ !== "ELOOP" && _ !== "EMLINK") throw r;
      }
      let g = h ? Qe(h) : void 0,
        w = Re(i);
      if (g && w && w.localHash === g && e.content_sha256 !== void 0 && w.etag === e.content_sha256)
        return (c("ccr_synced_file_stage"), { ok: !0, noop: "already_present" });
      let S = e.expected_local_sha256 || void 0,
        M = w && w.localHash === g && (S === void 0 || w.etag === S);
      if (h && !M) {
        let r = await ZKn(d, h, S);
        if (r.kind === "error")
          return (m("ccr_synced_file_stage", "push_failed"), { ok: !1, error: r.message });
        let _ = await sht(d);
        if (_.kind !== "ok")
          return (
            m("ccr_synced_file_stage", "reget_failed"),
            { ok: !1, error: _.kind === "error" ? _.message : "get not_found after put" }
          );
        (p = _.buf),
          (l = _.content_sha256),
          J("info", "working_stage_reconciled", { conflict: r.kind === "conflict" });
      } else {
        let r = await n(e.filestore_path);
        if (!r.ok) return (m("ccr_synced_file_stage", "fetch_failed"), { ok: !1, error: r.error });
        if (r.buf.length > Nle)
          return (
            m("ccr_synced_file_stage", "too_large"), { ok: !1, error: "staged content too large" }
          );
        (p = r.buf), (l = e.content_sha256);
      }
      let R = null;
      try {
        let r = await re(i, N.O_RDONLY | N.O_NOFOLLOW | N.O_NONBLOCK);
        try {
          let _ = await r.stat();
          if (_.isFile()) {
            if (_.size > Nle)
              return (
                m("ccr_synced_file_stage", "too_large"),
                { ok: !1, error: "local file too large to reconcile" }
              );
            R = await r.readFile();
          }
        } finally {
          await r.close();
        }
      } catch (r) {
        let _ = b(r);
        if (_ !== "ENOENT" && _ !== "ELOOP" && _ !== "EMLINK") throw r;
      }
      if (R && Qe(R) !== g) {
        let r = await ZKn(d, R, l);
        if (r.kind === "error")
          return (m("ccr_synced_file_stage", "push_failed"), { ok: !1, error: r.message });
        let _ = await sht(d);
        if (_.kind !== "ok")
          return (
            m("ccr_synced_file_stage", "reget_failed"),
            { ok: !1, error: _.kind === "error" ? _.message : "get not_found after put" }
          );
        (p = _.buf),
          (l = _.content_sha256),
          J("info", "working_stage_reconciled", {
            conflict: r.kind === "conflict",
            mid_window: !0,
          });
      }
    } catch (h) {
      return (
        m("ccr_synced_file_stage", "reconcile_threw"),
        { ok: !1, error: `reconcile failed: ${b(h) ?? "unknown"}` }
      );
    }
    try {
      await eVn(t, i, p);
    } catch (h) {
      return (
        m("ccr_synced_file_stage", "write_failed"),
        { ok: !1, error: `write failed: ${b(h) ?? "unknown"}` }
      );
    }
    return (
      Z(i, l, Qe(p)),
      c("ccr_synced_file_stage"),
      J("info", "working_stage_ok", { bytes: p.length }),
      { ok: !0 }
    );
  });
}
async function _t(e, n) {
  let t = A();
  if (I4t(n)) return (a("ccr_synced_file_push", "lane_path_reserved"), !0);
  let d = t.terminalRejects.get(n);
  if (d !== void 0 && d.latchedUntilMs !== 0) {
    if (Date.now() < d.latchedUntilMs) return (d.suppressed++, !0);
    d.latchedUntilMs = 0;
  }
  let i = Y(e, n);
  if (Nf(i)) return (a("ccr_synced_file_push", "backslash_in_path"), !0);
  let p;
  try {
    p = await ee(i);
  } catch (y) {
    if (q(y)) return !0;
    throw y;
  }
  let l;
  try {
    l = await ee(e);
  } catch {
    return !1;
  }
  let h = se(l, p);
  if (h !== n && (h === "" || fe(h))) return (a("ccr_synced_file_push", "symlink_escape"), !0);
  let g;
  try {
    let y = await re(i, N.O_RDONLY | N.O_NOFOLLOW | N.O_NONBLOCK);
    try {
      let L = await y.stat();
      if (!L.isFile()) return !0;
      if (L.size > Nle) return (a("ccr_synced_file_push", "too_large"), !0);
      g = await y.readFile();
    } finally {
      await y.close();
    }
  } catch (y) {
    let L = b(y);
    if (L === "ELOOP" || L === "EMLINK") return (a("ccr_synced_file_push", "symlink_escape"), !0);
    return (m("ccr_synced_file_push", "read_failed"), !1);
  }
  let w = Qe(g),
    S = Re(i);
  if (w === S?.localHash) return !0;
  let M = S === void 0 ? t.evictedEtag.get(i) : void 0,
    R = "open";
  if (S === void 0 && M === void 0) {
    let y = await sht(n);
    if (y.kind === "error") {
      if ((m("ccr_synced_file_push", "seed_get_failed"), !y.retryable)) t.recordTerminalReject(n);
      return !y.retryable;
    }
    if (y.kind === "ok") {
      t.resetTerminalRejectStreak(n);
      let L = Qe(y.buf);
      if (L === w) return (Z(i, y.content_sha256, w), !0);
      try {
        await eVn(e, i, y.buf);
      } catch {
        return (m("ccr_synced_file_push", "write_failed"), !1);
      }
      return (Z(i, y.content_sha256, L), a("ccr_synced_file_push", "cold_renderer_wins"), !0);
    }
    if (((R = t.sessionFullGate()), R === "skip")) return (t.recordTerminalReject(n, !0), !0);
  }
  let r = await ZKn(n, g, S?.etag ?? M);
  if (R === "probe") {
    if (r.kind === "ok") t.clearSessionFull();
    else if (r.kind === "conflict" || r.laneReason !== xe) t.sessionFullReprobeNow();
  }
  if (r.kind === "ok")
    return (
      t.resetTerminalRejectStreak(n), Z(i, r.content_sha256, w), c("ccr_synced_file_push"), !0
    );
  if (r.kind === "error") {
    if (r.retryable) t.resetTerminalRejectStreak(n), m("ccr_synced_file_push", "put_failed");
    else {
      m("ccr_synced_file_push", pt(r));
      let y = r.laneReason === xe;
      if ((t.recordTerminalReject(n, y), y)) t.recordSessionFull();
    }
    return (
      J("warn", "working_push_failed", { reason: r.message, retryable: r.retryable }), !r.retryable
    );
  }
  t.resetTerminalRejectStreak(n);
  let _ = await sht(n);
  if (_.kind === "error") {
    if ((m("ccr_synced_file_push", "reget_failed"), !_.retryable)) t.recordTerminalReject(n);
    return !_.retryable;
  }
  if (_.kind === "not_found")
    return (
      t.forgetSeen(i), t.sessionFullReprobeNow(), m("ccr_synced_file_push", "reget_failed"), !1
    );
  try {
    await eVn(e, i, _.buf);
  } catch {
    return (m("ccr_synced_file_push", "write_failed"), !1);
  }
  return (Z(i, _.content_sha256, Qe(_.buf)), a("ccr_synced_file_push", "conflict_overwritten"), !0);
}
function FDd() {
  return A().flush();
}
async function Nzd() {
  let e = A();
  await FDd();
  for (;;) {
    if (e.inFlight.size === 0 && (e.activeSyncer?.pendingCount() ?? 0) === 0) return;
    await e.inFlight.settle(), await new Promise((n) => setImmediate(n));
  }
}
async function $Dd(
  e,
  n = E() === "linux" && !s.CLAUDE_CODE_DISABLE_WORKING_SYNC_WATCH ? He : null,
) {
  let t = A();
  t.armLateStart(null);
  for (let v = 1; ; v++)
    try {
      await Se(e);
      break;
    } catch (P) {
      let T = b(P);
      if (T === "EEXIST") break;
      if (T === "ENOENT") {
        if (v < rt) {
          await G(st);
          continue;
        }
        return (J("info", "working_sync_parent_absent", {}), t.armLateStart(e), null);
      }
      return (
        a("ccr_synced_file_push", "sync_start_failed"),
        J("warn", "working_sync_start_failed", { code: T ?? "unknown" }),
        null
      );
    }
  let d = 0,
    i = [],
    p = () => (d < Ze ? (d++, Promise.resolve()) : new Promise((v) => i.push(v))),
    l = () => {
      let v = i.shift();
      if (v) v();
      else d--;
    },
    h = new Set(),
    g = !1,
    w = !1,
    S = 0,
    M = 0,
    R = n,
    r,
    _ = 0,
    y = 0,
    L = !1,
    te,
    oe = new Set(),
    ie = 0,
    U = !1,
    ve = new Set(),
    K = (v, P, T = {}) => {
      let j = [P, ...Object.values(T)].join(" ");
      if (!g && !ve.has(j)) ve.add(j), J(v, P, T);
    },
    z,
    Be = Date.now(),
    pe = (v) => {
      clearInterval(z), (z = setInterval(Oe, v)), z.unref?.();
    },
    De = () => {
      pe(Q), Oe();
    },
    D = () => {
      if ((r?.close(), (r = void 0), U))
        (U = !1),
          clearInterval(z),
          (z = setTimeout(De, Q - (Math.abs(Date.now() - Be) % Q))),
          z.unref?.();
    },
    Ce = () => {
      J("warn", "working_sync_watch_errored", {}), (R = null), D();
    },
    Ue = async (v) => {
      ie++;
      let P = [],
        T = {
          close: () => {
            for (let k of P) k.close();
          },
        },
        j = () => r === T,
        ae = (k, I, B) => {
          P.push(
            v(I, { persistent: !1 }, (ye, X) => {
              if (!j() || !B(X)) return;
              if (!(ye === "change" && X === ne(e) && oe.delete(k))) D();
            }),
          );
        };
      try {
        ae("root", e, () => !0),
          ae(
            "parent",
            C(e),
            (k) => typeof k !== "string" || k === "" || k === ne(e) || k === ne(C(e)),
          );
      } catch (k) {
        T.close(),
          K("warn", "working_sync_watch_open_failed", {
            code: b(k) ?? "unknown",
            watch: P.length === 0 ? "root" : "parent",
          });
        return;
      }
      (r = T), (y = _), (te = void 0), (oe = new Set(["root", "parent"])), (L = !0);
      let ce = "parent";
      try {
        for (let I of P)
          I.on("error", () => {
            if (j()) Ce();
          });
        if ((await ke(C(e))).isSymbolicLink())
          K("info", "working_sync_watch_test_skipped", { code: "parent_is_link" }), (R = null), D();
        if (!j()) return;
        ce = "root";
        let k = await re(e, N.O_RDONLY | N.O_DIRECTORY | N.O_NOFOLLOW);
        try {
          let { mode: I, gid: B } = await k.stat();
          if ((I & 1024) !== 0 && B !== process.getegid?.() && !process.getgroups?.().includes(B))
            K("info", "working_sync_watch_test_skipped", { code: "setgid_folder" }), D();
          else if (j()) await k.chmod(I & 4095);
        } finally {
          await k.close();
        }
        te = Date.now();
      } catch (k) {
        K("warn", "working_sync_watch_test_failed", { code: b(k) ?? "unknown", watch: ce }), D();
      } finally {
        L = !1;
      }
    },
    Ke = async () => {
      let v = [],
        P = [""],
        T = new Set(),
        j = [...t.seenState.keys()],
        { transportFailureSeq: ae, sessionTerminalRejectSeq: ce } = t,
        k = ++_,
        I = !1,
        B = !1,
        ye = 0,
        X = !1,
        le = !1;
      e: while (P.length && !g) {
        let H = WS(P),
          x;
        try {
          x = await $e(Y(e, H), { withFileTypes: !0 });
        } catch (V) {
          J("warn", "working_scan_readdir_failed", { code: b(V) ?? "unknown" }), (le = !0);
          continue;
        }
        for (let V of x) {
          if (++ye > We) {
            if (((X = !0), !w)) a("ccr_synced_file_push", "scan_cap_reached"), (w = !0);
            break e;
          }
          let O = H ? Y(H, V.name) : V.name;
          if ((T.add(O), V4e(O) || I4t(O))) continue;
          if (V.isDirectory()) {
            (B = !0), P.push(O);
            continue;
          }
          if (!V.isFile()) continue;
          I = !0;
          let me;
          try {
            me = (await ke(Y(e, O))).mtimeMs;
          } catch {
            continue;
          }
          let we = t.terminalRejects.get(O);
          if (we !== void 0 && we.latchedUntilMs !== 0 && Date.now() >= we.latchedUntilMs)
            t.reopenMtimeGate(O);
          if ((t.releaseSessionFullHold(O), me === t.lastSeenMtime.get(O))) continue;
          if (h.has(O) || t.inFlight.has(O)) continue;
          h.add(O),
            v.push(
              (async () => {
                await p();
                try {
                  if (await Ee(O, () => _t(e, O))) t.recordSettledMtime(O, me);
                } finally {
                  h.delete(O), l();
                }
              })().catch((ze) => J("warn", "working_push_threw", { code: b(ze) ?? "unknown" })),
            );
        }
      }
      if (!X && !le && !g) {
        for (let x of t.lastSeenMtime.keys()) if (!T.has(x)) t.reopenMtimeGate(x);
        for (let x of t.terminalRejects.keys()) if (!T.has(x)) t.forgetTerminalReject(x);
        let H = e.endsWith(ue) ? e : e + ue;
        for (let x of j) if (x.startsWith(H) && !T.has(se(e, x))) t.evictDeleted(x);
      }
      if (X || le || g || I || B || t.inFlight.size > 0 || R === null) {
        if (I || B) ie = 0;
        if (U && (I || B)) {
          let H = await qe(e).then(
            (x) => x.mtimeMs,
            () => Date.now(),
          );
          if (U && k > y && Date.now() - H > Ne)
            J("warn", "working_sync_watch_missed_change", {}), (R = null);
        }
        D();
      } else if (r === void 0) {
        if (ie >= tt) K("warn", "working_sync_watch_attempts_used_up");
        else if (!L) Ue(R);
      } else if (oe.size > 0) {
        if (te !== void 0 && Date.now() - te > Ne)
          K("warn", "working_sync_watch_test_unheard", { watch: [...oe].join("+") }),
            (R = null),
            D();
      } else if (k > y && !U)
        (U = !0), (ie = 0), pe(et), K("info", "working_sync_waiting_for_file_events");
      if (
        (await Promise.allSettled(v), t.transportFailureSeq > ae || t.sessionTerminalRejectSeq > ce)
      )
        (S = S === 0 ? 2 * Q : Math.min(S * 2, nt)), (M = Date.now() + S);
      else if (h.size === 0) (S = 0), (M = 0);
    },
    _e = 0,
    he = async () => {
      _e++;
      try {
        await Ke();
      } finally {
        _e--;
      }
    },
    Oe = () => {
      if (_e > 0 || Date.now() < M) return;
      he().catch((v) => J("warn", "working_push_threw", { code: b(v) ?? "unknown" }));
    },
    Ge = he();
  pe(Q), J("info", "working_sync_started", {});
  let ge = {
    initialReconcile: Ge,
    flush: he,
    pendingCount: () => h.size,
    pollBackoffUntilForTest: () => M,
    reliesOnRootWatchForTest: () => U,
    hasTestedRootWatchForTest: () => te !== void 0,
    stop() {
      (g = !0), D(), clearInterval(z), t.syncerStopped(ge);
    },
  };
  return (t.syncerStarted(ge), ge);
}
async function qUi(e) {
  if (I4t(e))
    return { kind: "error", message: Ykr, retryable: !1, errorKind: "other", status: void 0 };
  return sht(e);
}
async function YUi(e, n, t, d) {
  let i = A();
  if (I4t(n)) return { ok: !1, reason: "put_failed", error: Ykr, retryable: !1 };
  if (t.length > Nle) return { ok: !1, reason: "too_large", error: "content too large" };
  if (d !== void 0 && d.length === 0)
    return { ok: !1, reason: "put_failed", error: "empty if_match", retryable: !1 };
  return Ee(n, async () => {
    let p = await ZKn(n, t, d);
    if (p.kind === "conflict") {
      if (d !== void 0)
        return {
          ok: !1,
          reason: "conflict",
          error: "lane row changed since if_match",
          retryable: !1,
        };
      return {
        ok: !1,
        reason: "put_failed",
        error: "put rejected (409 without if_match)",
        retryable: !0,
      };
    }
    if (p.kind === "error")
      return { ok: !1, reason: "put_failed", error: p.message, retryable: p.retryable };
    if (!V4e(n)) {
      let l = Y(e, n),
        h = Re(l),
        g = !1;
      try {
        await be(e, l);
        let w = await re(l, N.O_RDONLY | N.O_NOFOLLOW | N.O_NONBLOCK);
        try {
          let S = await w.stat();
          if (S.isFile() && S.size <= Nle && h !== void 0) {
            let M = Number(S.size),
              R = Buffer.allocUnsafe(M + 1),
              r = 0;
            for (;;) {
              let { bytesRead: _ } = await w.read(R, r, M + 1 - r, r);
              if (_ === 0) break;
              if (((r += _), r > M)) break;
            }
            g = r <= M && h.localHash === Qe(R.subarray(0, r));
          }
        } finally {
          await w.close();
        }
      } catch (w) {
        g = q(w);
      }
      if (!g)
        return (
          i.recordEvictedEtag(l, p.content_sha256),
          J("info", "worker_lane_mirror_skipped"),
          { ok: !0, etag: p.content_sha256 }
        );
      try {
        await eVn(e, l, t);
      } catch (w) {
        return (
          i.recordEvictedEtag(l, p.content_sha256),
          J("warn", "worker_lane_mirror_skipped", { code: b(w) ?? "unknown" }),
          { ok: !0, etag: p.content_sha256 }
        );
      }
      Z(l, p.content_sha256, Qe(t));
    }
    return { ok: !0, etag: p.content_sha256 };
  });
}
export { TAs, PRo, O4t, Ykr, Nle, AAs, V4e, VUi, ZKn, sht, eVn, Hzd, FDd, Nzd, $Dd, qUi, YUi };
