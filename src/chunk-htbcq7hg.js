// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { lX } from "/$bunfs/root/chunk-2an4mg8z.js";
import { S4r } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { bTo, kmn } from "/$bunfs/root/chunk-tcna18gs.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { createHash as q, randomUUID as C, timingSafeEqual as Z } from "crypto";
var Q = "workflow_launch_result",
  b = 4194304,
  D = "/.workflow/",
  MGd = "CLAUDE_CODE_WORKFLOW_LAUNCH_SHA256",
  ee = /^(?!\.+$)[A-Za-z0-9._-]{1,128}$/;
function z(e) {
  let t = (h) => ({ ok: !1, error: h }),
    r = e.filestore_path;
  if (typeof r !== "string" || r.length === 0)
    return t("filestore_path is missing or not a non-empty string");
  if (!r.startsWith(D) || !ee.test(r.slice(D.length)))
    return t(`filestore_path must name one object directly under ${D}`);
  let n = e.artifact_sha256;
  if (typeof n !== "string" || !/^[0-9a-f]{64}$/.test(n))
    return t("artifact_sha256 is missing or not 64 lowercase hex chars");
  let i = e.bundle_size_bytes;
  if (typeof i !== "number" || !Number.isSafeInteger(i) || i <= 0)
    return t("bundle_size_bytes is missing or not a positive integer");
  if (i > b) return t(`bundle_size_bytes exceeds ${b}`);
  let u =
      typeof e.workflow_name === "string"
        ? e.workflow_name.replace(/[\x00-\x1f\x7f-\x9f\u2028\u2029]/g, "").slice(0, 200)
        : "",
    d = e.session_origin === void 0 ? void 0 : e.session_origin === "review" ? "review" : "other";
  return {
    ok: !0,
    pointer: {
      workflowName: u,
      filestorePath: r,
      artifactSha256: n,
      bundleSizeBytes: i,
      sessionOrigin: d,
    },
  };
}
function te(e, t) {
  let r = q("sha256").update(e).digest(),
    n = Buffer.from(t, "hex");
  return n.length === r.length && Z(r, n);
}
var F = 1;
function re(e) {
  let t = (d) => ({ ok: !1, error: d });
  if (e.length < 1) return t("bundle is empty");
  if (e[0] !== F) return t(`unsupported bundle format version ${e[0]} (expected ${F})`);
  let r = 1,
    n = (d, h) => {
      if (r + 8 > e.length) return { ok: !1, error: `bundle truncated in ${h} length frame` };
      let L = e.readBigUInt64BE(r);
      if (((r += 8), L > BigInt(d))) return { ok: !1, error: `${h} frame exceeds ${d} bytes` };
      let _ = Number(L);
      if (r + _ > e.length) return { ok: !1, error: `bundle truncated in ${h} frame` };
      let w = e.subarray(r, r + _);
      return ((r += _), { ok: !0, buf: w });
    },
    i = n(S4r, "script");
  if (!i.ok) return t(i.error);
  if (i.buf.length === 0) return t("script frame is empty");
  let u = n(b, "args_json");
  if (!u.ok) return t(u.error);
  if (r !== e.length) return t(`bundle has ${e.length - r} trailing bytes`);
  return { ok: !0, script: i.buf.toString("utf8"), argsJson: u.buf.toString("utf8") };
}
function DGd(e = null) {
  return { ledger: new Map(), firstLaunch: null, restoredRecord: e };
}
var H = 2,
  ne = f(() =>
    Fn({
      event_uuid: o().refine((e) => ct(e) !== null),
      dispatched_epoch: T().int().min(0).max(Number.MAX_SAFE_INTEGER),
      attempts: T().int().min(1).max(Number.MAX_SAFE_INTEGER),
      settled: M(),
    }),
  );
function LGd(e) {
  let t = ne().safeParse(e);
  if (!t.success) return null;
  let r = z(t.data);
  if (!r.ok) return null;
  return {
    event_uuid: t.data.event_uuid,
    filestore_path: r.pointer.filestorePath,
    artifact_sha256: r.pointer.artifactSha256,
    bundle_size_bytes: r.pointer.bundleSizeBytes,
    workflow_name: r.pointer.workflowName,
    dispatched_epoch: t.data.dispatched_epoch,
    attempts: t.data.attempts,
    settled: t.data.settled,
  };
}
class I {
  slots = new Map();
  stash(e, t) {
    this.slots.set(e, t);
  }
  take(e) {
    let t = this.slots.get(e);
    return (this.slots.delete(e), t);
  }
}
var lks = new W(() => new I()),
  oe = 5000;
async function B(e) {
  return (
    (await ue(
      Promise.resolve()
        .then(() => e.flushRecord())
        .catch(() => !1),
      e.recordFlushBoundMs ?? oe,
    )) === !0
  );
}
var se = [1000, 3000],
  ie = 1e4;
function K(e, t, r) {
  let n = { type: "system", subtype: Q, artifact_line: t, uuid: C(), session_id: e.getSessionId() };
  if (r.launchUuid !== void 0) n.launch_uuid = r.launchUuid;
  if (r.artifactSha256 !== void 0) n.artifact_sha256 = r.artifactSha256;
  e.postEvent(n);
}
function Y(e, t, r, n) {
  K(e, bTo(t, r), n),
    J("warn", "workflow_launch_failed", { layer: t }),
    l("tengu_workflow_launch_event", { ok: !1, layer: p(t) });
}
function O(e, t, r, n) {
  Y(e, t, r, n), m("workflow_event_launch", t);
}
function S(e, t, r, n, i) {
  O(e, r, n, i),
    e.state.ledger.set(t, { eventUuid: t, outcome: "failed-final" }),
    e.ackProcessed(t);
}
async function x(e, t, r, n, i) {
  let u = t.event_uuid;
  e.state.ledger.set(u, { eventUuid: u, outcome: "failed-final" }),
    e.persistRecord({ ...t, settled: !0 }),
    await B(e),
    O(e, r, n, i),
    e.ackProcessed(u);
}
async function X(e, t, r, n, i) {
  let { ledger: u } = e.state,
    d = t.eventUuid,
    h = (i?.attempts ?? 0) + 1,
    L = (g) => ({
      event_uuid: d,
      filestore_path: r.filestorePath,
      artifact_sha256: r.artifactSha256,
      bundle_size_bytes: r.bundleSizeBytes,
      workflow_name: r.workflowName,
      dispatched_epoch: e.getWorkerEpoch() ?? 0,
      attempts: h,
      settled: g,
    }),
    _ = () => {
      if (e.state.firstLaunch === t) e.state.firstLaunch = null;
    },
    w = async (g, N) => {
      if ((_(), i)) {
        await x(e, i, g, N, n);
        return;
      }
      S(e, d, g, N, n);
    },
    v = Date.now(),
    R = e.fetchRetryWindowMs ?? ie,
    k = await e.fetchBundle(r.filestorePath),
    U = 1;
  for (let g of e.fetchRetryDelaysMs ?? se) {
    if (k.ok || k.gated || Date.now() - v + g >= R) break;
    U++,
      J("warn", "workflow_launch_bundle_fetch_retry", { attempt: U }),
      await G(g),
      (k = await e.fetchBundle(r.filestorePath));
  }
  if (!k.ok) {
    if (k.gated) {
      await w("bundle-fetch", `bundle fetch gated: ${k.error}`);
      return;
    }
    if ((u.delete(d), _(), i)) {
      J("warn", "workflow_launch_rescue_fetch_failed", {}),
        a("workflow_event_launch", "rescue_fetch_transient");
      return;
    }
    Y(e, "bundle-fetch", `bundle fetch failed: ${k.error}`, n),
      a("workflow_event_launch", "bundle_fetch_transient");
    return;
  }
  let y = k.buf;
  if (y.byteLength > b || y.byteLength !== r.bundleSizeBytes) {
    await w(
      "payload-digest-mismatch",
      `staged bundle is ${y.byteLength} bytes, event pinned ${r.bundleSizeBytes}`,
    );
    return;
  }
  if (!te(y, r.artifactSha256)) {
    await w(
      "payload-digest-mismatch",
      "staged bundle sha256 does not match the artifact_sha256 the event pinned",
    );
    return;
  }
  let E = re(y);
  if (!E.ok) {
    await w("launch-payload", E.error);
    return;
  }
  let P;
  if (E.argsJson !== "")
    try {
      P = JSON.parse(E.argsJson);
    } catch (g) {
      await w(
        "args-parse",
        `args_json is not valid JSON: ${g instanceof Error ? g.message : String(g)}`,
      );
      return;
    }
  (e.state.firstLaunch = t), e.persistRecord(L(!1));
  let V = await B(e);
  if (i && !V) {
    u.delete(d),
      _(),
      J("warn", "workflow_launch_rescue_uncounted", {}),
      a("workflow_event_launch", "rescue_record_unconfirmed");
    return;
  }
  let A = C();
  lks.of(e.host).stash(A, {
    script: E.script,
    args: P,
    eventSessionOrigin: r.sessionOrigin,
    postResultLine: (g) => K(e, g, n),
    onRunSettled: async (g) => {
      if (((t.outcome = g ? "executed" : "run-failed"), e.persistRecord(L(!0)), !(await B(e))))
        e.persistRecord(L(!0));
    },
  }),
    e.prependLaunchDispatch(`/workflow-launch-exec ${A}`),
    e.ackProcessed(d),
    l("tengu_workflow_launch_event", { ok: !0, attempt: h }),
    c("workflow_event_launch"),
    J("info", "workflow_launch_dispatched", { attempt: h });
}
function j(e, t) {
  let r = { eventUuid: t.event_uuid, outcome: "failed-final" };
  e.state.ledger.set(t.event_uuid, r),
    (e.state.firstLaunch ??= r),
    e.persistRecord({ ...t, settled: !0 }),
    e.ackProcessed(t.event_uuid),
    J("warn", "workflow_launch_attempts_spent", { attempts: t.attempts }),
    a("workflow_event_launch", "attempts_spent");
}
async function HGd(e, t) {
  let r = typeof e.uuid === "string" ? e.uuid : void 0;
  if (!r) {
    O(t, "launch-payload", "event has no uuid", {});
    return;
  }
  let { ledger: n } = t.state,
    i = n.get(r);
  if (i) {
    if (i.outcome !== "pending") t.ackProcessed(r);
    return;
  }
  if (!t.isRemoteTransport() || !s.CLAUDE_CODE_REMOTE || !s.CLAUDE_CODE_REMOTE_SESSION_ID) {
    O(t, "not-remote-session", "workflow_launch received outside a remote (CCR) session", {
      launchUuid: r,
    });
    return;
  }
  let u = z(e);
  if (!u.ok) {
    S(t, r, "launch-payload", u.error, { launchUuid: r });
    return;
  }
  let d = u.pointer,
    h = { launchUuid: r, artifactSha256: d.artifactSha256 },
    L = t.state.restoredRecord,
    _ = L && L.event_uuid === r ? L : null;
  if (_) {
    if (_.settled) {
      let k = { eventUuid: r, outcome: "executed" };
      n.set(r, k),
        (t.state.firstLaunch ??= k),
        t.ackProcessed(r),
        J("info", "workflow_launch_redelivery_settled", {});
      return;
    }
    if (_.attempts >= H) {
      j(t, _);
      return;
    }
  }
  let w = kmn({ serverAuthoredCarrier: !0, eventSessionOrigin: d.sessionOrigin });
  if (w) {
    if (_) {
      await x(t, _, "policy-gate", w, h);
      return;
    }
    S(t, r, "policy-gate", w, h);
    return;
  }
  let { firstLaunch: v } = t.state;
  if (v && v.eventUuid !== r) {
    S(
      t,
      r,
      "launch-protocol",
      "a second distinct workflow_launch event arrived in this session; at most one launch per session is permitted",
      h,
    );
    return;
  }
  let R = { eventUuid: r, outcome: "pending" };
  n.set(r, R), (t.state.firstLaunch = R), await X(t, R, d, h, _);
}
async function NGd(e) {
  let t = e.state.restoredRecord;
  if (!t) return;
  if (!e.isRemoteTransport() || !s.CLAUDE_CODE_REMOTE || !s.CLAUDE_CODE_REMOTE_SESSION_ID) return;
  if (t.settled) {
    J("info", "workflow_launch_resume_skipped", { reason: "settled" });
    return;
  }
  let r = e.getWorkerEpoch();
  if (r === void 0 || t.dispatched_epoch >= r) {
    J("info", "workflow_launch_resume_skipped", { reason: "not_a_later_epoch" });
    return;
  }
  let n = e.getDispatchedDigest();
  if (n === void 0 || !/^[0-9a-f]{64}$/.test(n) || n !== t.artifact_sha256) {
    J("info", "workflow_launch_resume_skipped", {
      reason: n === void 0 ? "no_server_digest" : "digest_differs",
    });
    return;
  }
  let { ledger: i } = e.state;
  if (i.has(t.event_uuid) || e.state.firstLaunch) return;
  if (t.attempts >= H) {
    j(e, t);
    return;
  }
  let u = { launchUuid: t.event_uuid, artifactSha256: t.artifact_sha256 },
    d = kmn({ serverAuthoredCarrier: !0 });
  if (d) {
    if (
      !e.isAccountLaunchedReview() &&
      lX() &&
      kmn({ serverAuthoredCarrier: !0, eventSessionOrigin: "review" }) === null
    ) {
      J("info", "workflow_launch_resume_skipped", { reason: "needs_event_origin" });
      return;
    }
    await x(e, t, "policy-gate", d, u);
    return;
  }
  let h = { eventUuid: t.event_uuid, outcome: "pending" };
  i.set(t.event_uuid, h),
    (e.state.firstLaunch = h),
    J("info", "workflow_launch_resuming", { attempt: t.attempts + 1 }),
    await X(
      e,
      h,
      {
        workflowName: t.workflow_name,
        filestorePath: t.filestore_path,
        artifactSha256: t.artifact_sha256,
        bundleSizeBytes: t.bundle_size_bytes,
      },
      u,
      t,
    );
}
export { MGd, DGd, LGd, lks, HGd, NGd };
