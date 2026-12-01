// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ns, P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, ce, I, u, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { $e, A, d, PM } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Ek } from "/$bunfs/root/chunk-m9h4vw38.js";
import { zv, Xu, Bn } from "/$bunfs/root/chunk-ttrycs6v.js";
import { En } from "/$bunfs/root/chunk-xs6bnakv.js";
import { qQ, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ll } from "/$bunfs/root/chunk-831b47zw.js";
import { vie } from "/$bunfs/root/chunk-bnbk8hg2.js";
import { cIt } from "/$bunfs/root/chunk-4np4qzbm.js";
import { h6t } from "/$bunfs/root/chunk-d1wpvxqa.js";
import { qKn, IUi } from "/$bunfs/root/chunk-z0tg9qzd.js";
import { GQ, Zkt } from "/$bunfs/root/chunk-7fpnmqhs.js";
import { Tv, s2e, O4, hve } from "/$bunfs/root/chunk-pwjrdk19.js";
import { YDe, R1e, ign, bbl } from "/$bunfs/root/chunk-jmbshynj.js";
import { O4t, Nle, VUi } from "/$bunfs/root/chunk-kh0n7db2.js";
import { EAs, ngn, z4e, mbl, UUi } from "/$bunfs/root/chunk-caak43f5.js";
import { Ukr } from "/$bunfs/root/chunk-qdzrs95k.js";
import { MUi, ERo, wAs } from "/$bunfs/root/chunk-p4r118rp.js";
import { fDs, pDs, Kqi, x5, jSn, Lgt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { NUi, Wkr, Gkr, zkr, kAs, vAs, FUi } from "/$bunfs/root/chunk-k5xvwzqp.js";
import { $Ot } from "/$bunfs/root/chunk-aj8rtwj2.js";
import { Bkr } from "/$bunfs/root/chunk-ytcrshsk.js";
import { TRo, dbl } from "/$bunfs/root/chunk-z2akfq16.js";
import { v5 } from "/$bunfs/root/chunk-a1bq82rd.js";
import { mq } from "/$bunfs/root/chunk-hmbsxxpm.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { createHash as ze } from "crypto";
var je = Buffer.from("anthropic.ccr.session_synced_file_put.v1", "utf8"),
  Ge = Buffer.from("anthropic.ccr.session_synced_file_upload_begin.v1", "utf8"),
  qe = Buffer.from("anthropic.ccr.session_synced_file_upload_commit.v1", "utf8"),
  We = 32;
function Ye({
  sessionUuid: e,
  boundDeviceUuid: n,
  issuedAtMs: r,
  contentSha256: s,
  path: _,
  ifMatchSha256: g,
}) {
  if (s.length !== We) throw Error("syncedFileRequestSigner: the content hash is not 32 bytes");
  return qKn(je, {
    sessionUuid: e,
    boundDeviceUuid: n,
    issuedAtMs: r,
    fixed: [s],
    strings: [_, g ?? ""],
  });
}
function Ke({
  sessionUuid: e,
  boundDeviceUuid: n,
  issuedAtMs: r,
  sizeBytes: s,
  path: _,
  ifMatchSha256: g,
}) {
  if (!Number.isSafeInteger(s) || s < 0)
    throw Error("syncedFileRequestSigner: the size is not a byte count");
  return qKn(Ge, {
    sessionUuid: e,
    boundDeviceUuid: n,
    issuedAtMs: r,
    fixed: [IUi(s)],
    strings: [_, g ?? ""],
  });
}
function Ve({
  sessionUuid: e,
  boundDeviceUuid: n,
  issuedAtMs: r,
  path: s,
  uploadPath: _,
  contentSha256: g,
  ifMatchSha256: h,
}) {
  return qKn(qe, {
    sessionUuid: e,
    boundDeviceUuid: n,
    issuedAtMs: r,
    fixed: [],
    strings: [s, _, g, h ?? ""],
  });
}
function Xe({ sessionUuid: e, deviceUuid: n, key: r, now: s = Date.now }) {
  let _ = cIt + n,
    g = async (S) => {
      let b = s(),
        k = await r.sign(S(b));
      return {
        device_attestation: { kid: _, signature: k.toString("base64") },
        device_attestation_issued_at: new Date(b).toISOString(),
      };
    },
    h = { sessionUuid: e, boundDeviceUuid: n };
  return {
    sign: ({ content: S, path: b, ifMatchSha256: k }) =>
      g((R) =>
        Ye({
          ...h,
          issuedAtMs: R,
          contentSha256: ze("sha256").update(S).digest(),
          path: b,
          ifMatchSha256: k,
        }),
      ),
    signBegin: ({ path: S, sizeBytes: b, ifMatchSha256: k }) =>
      g((R) => Ke({ ...h, issuedAtMs: R, sizeBytes: b, path: S, ifMatchSha256: k })),
    signCommit: ({ path: S, uploadPath: b, contentSha256: k, ifMatchSha256: R }) =>
      g((C) =>
        Ve({ ...h, issuedAtMs: C, path: S, uploadPath: b, contentSha256: k, ifMatchSha256: R }),
      ),
    ...{},
  };
}
async function ge({ sessionId: e, boundDeviceUuid: n, credentials: r, held: s }) {
  let _ = Ek(e);
  if (_ === void 0) return Y("bad_session_id");
  let g = await mq(r).catch(() => {
    return;
  });
  if (g?.status !== "resolved") return Y("no_account");
  let h = n.toLowerCase(),
    S = await h6t(g.accountUuid, r, s?.rowPk.toLowerCase() === h ? s : void 0);
  if (S.status !== "loaded") return Y(S.status);
  if (S.rowPk.toLowerCase() !== h) return Y("bound_elsewhere");
  return (c("client_request_signer"), Xe({ sessionUuid: _, deviceUuid: h, key: S.key }));
}
function Y(e) {
  a("client_request_signer", e);
  return;
}
import { posix as _e } from "path";
var K = 30000,
  Se = "synced_file_limit_exceeded",
  Qe = "synced_file_too_large_inline",
  ee = f(() =>
    u({
      error: u({
        type: o().optional(),
        reason: o().optional(),
        resource: o().optional(),
        sub_reason: ce().optional(),
      }),
    }),
  );
function Ze(e) {
  if (e !== _e.normalize(e) || e.includes("\\") || e.includes("\x00")) return !1;
  return !_e.isAbsolute(e) && (e === YDe || e.startsWith(`${YDe}/`));
}
function te(e) {
  if (Ze(e)) return !1;
  return (i(new A(`lane path escapes the lane root: ${e}`, "lane path escapes the lane root")), !0);
}
function V(e) {
  return `${O4t}/${e}`;
}
function ne(e) {
  return e >= 200 && e < 300;
}
function re(e, n) {
  return e.kind === "failed" ? { ...e, status: n } : e;
}
function Je(e) {
  return e === "compliance_restricted" || e === "zdr_restricted";
}
function W(e) {
  if (e === "aborted") return { kind: "aborted" };
  if (e === "failed") return { kind: "failed" };
  if (e === "timed_out") return { kind: "failed", timedOut: !0 };
  if (e === "too_large") return { kind: "failed", tooLarge: !0 };
  if (e === "gated") return { kind: "lane_unavailable" };
  if (e === "no_auth") return { kind: "unauthorized" };
  if (e === "unsigned") return { kind: "lane_unavailable", cause: "device_key_unavailable" };
  if (e.status === 501 || e.status === 404) return { kind: "lane_unavailable" };
  let n = ee().safeParse(e.data).data?.error;
  if (e.status === 400 && n?.reason === VUi)
    return { kind: "lane_unavailable", cause: "switched_off_by_anthropic" };
  if (e.status === 400 && n?.reason === Qe) return { kind: "failed", tooLarge: !0 };
  if (e.status === 403 && Je(n?.resource))
    return { kind: "lane_unavailable", cause: "compliance_restricted" };
  if (
    e.status === 403 &&
    n?.resource === "untrusted_device" &&
    n.sub_reason === "synced_file_write_unsigned"
  )
    return { kind: "unauthorized", cause: "write_signature_refused" };
  if (e.status === 401 || e.status === 403) return { kind: "unauthorized" };
  return { kind: "failed" };
}
var oe = 3;
var tt = 300,
  nt = 4,
  rt = 131072,
  ot = 1e5;
function be(e) {
  let n = rt / nt;
  return Math.min(ot, Math.max(K, Math.ceil((e / n) * 1000)));
}
var it = 67108864;
function at(e) {
  return Math.ceil((e * 4) / 3) + 1024;
}
var st = {
  beginUpload: async () => ({ kind: "lane_unavailable" }),
  commitUpload: async () => ({ kind: "lane_unavailable" }),
  getDownload: async () => ({ kind: "lane_unavailable" }),
};
class X extends Error {
  constructor() {
    super("this machine cannot sign the request as the bound device");
  }
}
var Re = 64,
  dt = f(() => u({ content_sha256: o().length(Re) })),
  ut = f(() => u({ content: o(), content_sha256: o().length(Re) }));
function ye(e) {
  return typeof e === "object" && e !== null && "code" in e && e.code === "ECONNABORTED";
}
function ct(e, n) {
  if (te(e)) return "failed";
  if (Array.from(V(e)).length > bbl) return "path_too_long";
  if (n.length > Nle) return "too_large";
  return null;
}
function ve({ sessionId: e, credentials: n, signer: r, signedOnly: s = !1 }) {
  zv(e, "seed upload session id");
  let _ = Xu(e),
    g = null,
    h;
  function S(O) {
    return (
      (g ??= hve(O)
        .then(
          (v) => {
            if (v !== void 0) h = v;
            return v;
          },
          () => {
            return;
          },
        )
        .finally(() => {
          g = null;
        })),
      g
    );
  }
  let b = null,
    k = !1;
  async function R(O) {
    let v = await r?.catch(() => {
      return;
    });
    if (v === void 0) {
      if (s) throw new X();
      return;
    }
    try {
      return await O(v);
    } catch (H) {
      if (!k)
        (k = !0),
          t(`lane: request not signed: ${d(H)}`, { level: "warn" }),
          a("client_request_signer", "sign_failed");
      if (s) throw new X();
      return;
    }
  }
  async function C(O, v, H = {}) {
    let F = H.heedsRetryAfter ? b?.trackRequest() : void 0,
      T = await D(O, v, H, F);
    return (F?.noteSettled(T), T);
  }
  async function D(O, v, { retryTimeouts: H = !1, attempts: F = oe }, T) {
    let M = !1;
    for (let y = 0; ; y++) {
      if (v5(v)) return "aborted";
      h ??= await Tv().catch(() => {
        return;
      });
      let x = h,
        w;
      try {
        w = await O(x === void 0 ? {} : { "X-Trusted-Device-Token": x });
      } catch (L) {
        if (L instanceof X) return "unsigned";
        if (v5(v)) return "aborted";
        if (await qQ(n)) return "no_auth";
        if (PM(L))
          return (
            t("lane: the response is larger than this request accepts; not retried", {
              level: "warn",
            }),
            "too_large"
          );
        if ((H || !ye(L)) && y + 1 < F) {
          await G(we(y), v);
          continue;
        }
        if (ye(L)) return (t("lane: request timed out", { level: "warn" }), "timed_out");
        return (i(L), "failed");
      }
      if (!w.ok) return w.reason === "no-auth" ? "no_auth" : "gated";
      if ((w.status === 429 || (w.status >= 500 && w.status !== 501)) && y + 1 < F) {
        let L = we(y);
        await G(
          (w.status === 429 ? T?.takeWaitMs(y, w.response?.headers?.["retry-after"], L) : void 0) ??
            L,
          v,
        );
        continue;
      }
      let B = w.status === 403 && !M ? GQ(w.data) : void 0;
      if (B !== void 0 && Zkt(B)) {
        M = !0;
        let L = await S(x);
        if (L !== void 0 && L !== x) continue;
      } else if (B !== void 0) s2e("lane:", B), (h = void 0), O4();
      return { status: w.status, data: w.data };
    }
  }
  async function q(O, v, { ifMatchSha256: H, signal: F, shouldAttemptOnceIfLong: T = !1 } = {}) {
    let M = ct(O, v);
    if (M !== null) return { kind: M };
    if (H === "") return { kind: "failed" };
    let y = be(ke(v.length));
    return mt(await E(O, v, H, F, T && y > K ? 1 : oe, y));
  }
  function E(O, v, H, F, T, M) {
    let y = V(O);
    return C(
      async (x) =>
        Qt.put(
          `/v1/code/sessions/${_}/synced_file`,
          {
            session_id: _,
            path: y,
            content: v.toString("base64"),
            ...(H !== void 0 && { if_match_sha256: H }),
            ...(await R((w) => w.sign({ content: v, path: y, ifMatchSha256: H }))),
          },
          {
            auth: "teleport-org",
            credentials: n,
            headers: x,
            timeout: M,
            validateStatus: () => !0,
            signal: F,
            maxBodyLength: it,
          },
        ),
      F,
      { attempts: T },
    );
  }
  async function j(O, v, H = 0, F = Nle) {
    if (te(O)) return { kind: "failed" };
    let T = new URLSearchParams({ path: V(O) }),
      M = be(ke(H)),
      y = !1,
      x = await C(
        async (w) => {
          let N = await Qt.get(`/v1/code/sessions/${_}/file?${T.toString()}`, {
            auth: "teleport-org",
            credentials: n,
            headers: w,
            timeout: M,
            validateStatus: () => !0,
            signal: v,
            maxContentLength: at(F),
          });
          return ((y ||= N.ok && N.status === 429), N);
        },
        v,
        { attempts: M > K ? 1 : oe },
      );
    return ft(lt(x, F), y);
  }
  return { putStoreRow: q, getStoreRow: j, ...st };
}
function lt(e, n) {
  if (typeof e === "string") return W(e);
  if (ne(e.status)) {
    let r = ut().safeParse(e.data);
    if (!r.success) return { kind: "failed", status: e.status };
    let s = Buffer.from(r.data.content, "base64");
    return s.length > n
      ? { kind: "failed", status: e.status, tooLarge: !0 }
      : { kind: "ok", content: s, etag: r.data.content_sha256 };
  }
  if (e.status === 404) return { kind: "not_found" };
  return re(W(e), e.status);
}
function ft(e, n) {
  return n && e.kind === "failed" && e.status !== 429 ? { ...e, hadA429: !0 } : e;
}
function mt(e) {
  if (typeof e === "string") return W(e);
  if (ne(e.status)) {
    let n = dt().safeParse(e.data);
    return n.success
      ? { kind: "ok", etag: n.data.content_sha256 }
      : { kind: "failed", status: e.status };
  }
  if (e.status === 409) return { kind: "conflict" };
  if (e.status === 400) {
    let n = ee().safeParse(e.data),
      { type: r, reason: s } = n.success ? n.data.error : { type: void 0, reason: void 0 };
    if ((t(`lane: put rejected (400): type=${r} reason=${s}`), s === Se))
      return { kind: "lane_full" };
  }
  return re(W(e), e.status);
}
function ke(e) {
  return Math.ceil(e / 3) * 4;
}
function we(e) {
  return tt * 2 ** e * (0.5 + Math.random() / 2);
}
var pt = 1e4;
async function ie(e, n) {
  return (
    vie(jSn(e).enabledNow()) &&
    Lgt(e) &&
    (!x5(e) ||
      (await Promise.resolve()
        .then(() => n?.() ?? !1)
        .catch(() => !1)))
  );
}
async function Pe({
  client: e,
  pack: n,
  generation: r,
  uploaded: s,
  status: _,
  launchConsent: g,
  isProjectStillSynced: h,
  signal: S,
  onReadBack: b,
  deadlineMs: k = pt,
}) {
  if (s.kind !== "uploaded" || !yt(s.outcome) || v5(S) || !(await ie(g, h))) return "skipped";
  let R = new AbortController(),
    C = () => R.abort();
  S?.addEventListener("abort", C, { once: !0 });
  try {
    let D,
      E = (await ue(
        gt({
          client: e,
          pack: n,
          generation: r,
          uploaded: s.outcome,
          signal: R.signal,
          onRead: (H) => {
            D = H;
          },
        }),
        k,
      )) ??
        D ?? { verdict: "unreadable", heal: "none", got: "deadline", ready: null };
    if (v5(S) || E.got === "aborted") return "skipped";
    let j = St(E.ready, r, n);
    l("tengu_home_seed_ready_seen", {
      outcome: p(E.verdict),
      got: p(E.got),
      heal: p(E.heal),
      ready_outcome: p(E.ready?.outcome ?? "none"),
      deny_or_ask_rules_missing: j,
      generation: r,
    });
    let O =
      E.verdict === "applied_before_first_ask" || E.verdict === "applied_late"
        ? { verdict: E.verdict, left: kt(E.ready, ht(n), j) }
        : { verdict: E.verdict, left: null };
    b?.(O);
    let v = wt(E.verdict, s.outcome, O.left, s.settingsRefused !== void 0, j);
    if (v !== null) _.publish(v.text, v.level);
    return E.verdict;
  } catch (D) {
    if ($e(D) || v5(S)) return "skipped";
    return (i(D), "unreadable");
  } finally {
    R.abort(), S?.removeEventListener("abort", C);
  }
}
async function gt({ client: e, pack: n, generation: r, uploaded: s, signal: _, onRead: g }) {
  let h = _t(await e.getStoreRow(ign, _));
  switch (h.kind) {
    case "aborted":
      return { verdict: "unreadable", got: "aborted", heal: "none", ready: null };
    case "unreadable":
      return { verdict: "unreadable", got: h.got, heal: "none", ready: null };
    case "ready":
      return {
        verdict:
          h.ready.generation < r
            ? s === "deadline"
              ? "not_seen"
              : "behind"
            : h.ready.generation !== r
              ? "stale"
              : bt(h.ready)
                ? "not_applied"
                : h.ready.appliedBeforeFirstAsk
                  ? "applied_before_first_ask"
                  : "applied_late",
        got: "ready",
        heal: "none",
        ready: h.ready,
      };
    case "absent": {
      if (s === "deadline")
        return { verdict: "not_seen", got: "absent", heal: "none", ready: null };
      return (
        g({ verdict: "not_seen", got: "absent", heal: "failed", ready: null }),
        {
          verdict: "not_seen",
          got: "absent",
          heal: (await e.putStoreRow(R1e, n, { signal: _ })).kind === "ok" ? "ok" : "failed",
          ready: null,
        }
      );
    }
  }
}
function _t(e) {
  switch (e.kind) {
    case "ok": {
      let n = Ukr(e.content);
      return n.ok ? { kind: "ready", ready: n.ready } : { kind: "unreadable", got: n.reason };
    }
    case "not_found":
      return { kind: "absent" };
    case "aborted":
      return { kind: "aborted" };
    case "failed":
    case "lane_unavailable":
    case "unauthorized":
      return { kind: "unreadable", got: e.kind };
  }
}
function ht(e) {
  let n = z4e(e);
  return n.ok && n.pack.settings !== null;
}
function St(e, n, r) {
  if (e?.generation !== n || e.outcome !== "partial" || e.settingsWritten) return !1;
  let s = z4e(r);
  return s.ok && s.pack.settings !== null && UUi(s.pack.settings) !== null;
}
function bt(e) {
  return e.outcome === "partial" && e.filesApplied === 0 && !e.settingsWritten;
}
function yt(e) {
  switch (e) {
    case "sent":
    case "unchanged":
    case "conflict_resolved":
    case "deadline":
      return !0;
    case "raced":
    case "not_forwarded_at_create":
    case "lane_full":
    case "unavailable":
    case "unauthorized":
    case "failed":
    case "aborted":
      return !1;
  }
}
function kt(e, n, r) {
  if (e === null || e.outcome !== "partial") return null;
  return !r && e.filesRefused > 0 ? "files" : n && !e.settingsWritten ? "settings" : "part";
}
function wt(e, n, r, s, _) {
  let g = s ? "the rest of your settings" : "your settings",
    h = r === null ? "" : ` (${Bkr[r]})`,
    S = n === "deadline" || _;
  switch (e) {
    case "applied_before_first_ask":
      return {
        text: `The cloud session applied ${g} before its first reply${h}`,
        level: S ? "info" : "debug",
      };
    case "applied_late":
      return {
        text: `${Ns(g)} reached the cloud session after its first reply${h}; they apply from the next turn (no /clear needed)`,
        level: r === null || S ? "info" : "debug",
      };
    case "not_applied":
      return {
        text: `The cloud session could not apply ${g} (everything it was sent was skipped there)`,
        level: S ? "warning" : "debug",
      };
    case "not_seen":
      return n === "deadline"
        ? {
            text: `The cloud session has not confirmed ${g} (the upload may not have reached it in time)`,
            level: "warning",
          }
        : {
            text: `The cloud session has not confirmed ${g} and may be running without them`,
            level: "info",
          };
    case "behind":
      return {
        text: "The cloud session still ran with the settings it had for this reply; the ones just sent apply from the next turn (no /clear needed)",
        level: "info",
      };
    case "stale":
      return {
        text: `The cloud session confirmed a different copy of ${g} than the one just sent`,
        level: "warning",
      };
    case "unreadable":
      return { text: `The cloud session's answer about ${g} could not be read`, level: "warning" };
  }
}
var Rt = 15000,
  vt = 30000;
function PUi(e) {
  return Pt(e).pendingSeed(Promise.resolve());
}
function Pt({
  sessionId: e,
  plan: n,
  bound: r,
  boundDeviceUuid: s,
  held: _,
  trigger: g,
  launchConsent: h,
  isProjectStillSynced: S,
  signal: b,
  credentials: k,
  storageV5: R,
  client: C,
  deadlineMs: D = Rt,
  planDeadlineMs: q = vt,
}) {
  let E = $Ot(),
    j = Promise.resolve(s).catch(() => {
      return;
    }),
    O = C === void 0 ? void 0 : Promise.resolve(C),
    v = () =>
      (O ??= j.then((y) =>
        ve({
          sessionId: e,
          credentials: k,
          ...(y !== void 0 && {
            signer: ge({
              sessionId: e,
              boundDeviceUuid: y,
              credentials: k,
              ...(_ !== void 0 && { held: _ }),
            }),
            signedOnly: !0,
          }),
        }),
      )),
    H = ue(
      Promise.resolve(n).catch((y) => {
        if (!$e(y)) i(y);
        return { kind: "none", reason: $e(y) ? "aborted" : "failed" };
      }),
      q,
    ).then((y) => y ?? { kind: "none", reason: "too_slow" }),
    F;
  H.then((y) => {
    F = y.kind === "ready" ? y.description : null;
  });
  let T = H.then((y) =>
    y.kind === "ready"
      ? {
          plan: y,
          attempts: Et(
            {
              sessionId: e,
              storageV5: R,
              plan: y,
              bound: r,
              trigger: g,
              signal: b,
              getStoreClient: v,
              deadlineMs: D,
            },
            () => ie(h, S),
          ),
        }
      : { plan: y, attempts: null },
  );
  return {
    ensureUploaded: (y) => T.then(({ attempts: x }) => x?.ensureUploaded(y) ?? "done"),
    pendingSeed: (y) => {
      let x = T.then(({ plan: w, attempts: N }) =>
        (N === null
          ? Promise.resolve().then(() => {
              for (let B of zt(w, g, q)) E.publish(B, Nt(w));
              return (
                ae(Ht(w.reason, g), g, "plan_"),
                { outcome: { kind: "none", reason: w.reason, ...Q(w) }, written: null }
              );
            })
          : N.endedOnce(y).then((B) => Ot(E, { sessionId: e, plan: w, bound: r, trigger: g }, B))
        ).catch(
          (B) => (
            i(B),
            ae({ is: "bad", code: "unexpected" }, g, ""),
            {
              outcome:
                w.kind === "ready"
                  ? {
                      kind: "uploaded",
                      outcome: "failed",
                      summary: w.summary,
                      bound: r,
                      ...Fe(w),
                      ...Q(w),
                    }
                  : { kind: "none", reason: w.reason, ...Q(w) },
              written: null,
            }
          ),
        ),
      );
      return dbl({
        completion: x.then(({ outcome: w }) => w),
        status: E,
        description: () => F,
        afterFirstReply: (w, N) =>
          x.then(({ outcome: B, written: L }) =>
            L === null
              ? "skipped"
              : v().then((Ne) =>
                  Pe({
                    client: Ne,
                    pack: L.pack,
                    generation: L.generation,
                    uploaded: B,
                    status: E,
                    launchConsent: h,
                    isProjectStillSynced: S,
                    signal: w,
                    onReadBack: N,
                  }),
                ),
          ),
      });
    },
  };
}
function Et(e, n) {
  let r = De(e, 1),
    s = {
      packUpload: e,
      mayStillForwardNow: n,
      ended: Promise.withResolvers(),
      isEnded: !1,
      attemptsMade: 1,
      latest: r,
      call: void 0,
    };
  return (
    s.ended.promise.catch(() => {}),
    He(s, r, null),
    {
      endedOnce: (_) => (
        _.then(() => ((s.isEnded = !0), s.latest)).then(
          (g) => le(s, g),
          (g) => fe(s, g),
        ),
        s.ended.promise
      ),
      ensureUploaded: (_) =>
        (s.call ??= At(s, _).finally(() => {
          s.call = void 0;
        })),
    }
  );
}
function le(e, n) {
  (e.isEnded = !0), e.ended.resolve(n);
}
function fe(e, n) {
  (e.isEnded = !0), e.ended.reject(n);
}
function He(e, n, r) {
  n.then(
    (s) => {
      if (!Ce(s)) le(e, Ue(r, s));
    },
    (s) => fe(e, s),
  );
}
function Ue(e, n) {
  return e !== null && e.written !== null && n.written === null && n.outcome !== "raced" ? e : n;
}
async function At(e, n) {
  try {
    let r = await e.latest;
    if (e.isEnded) return "done";
    let s = await e.mayStillForwardNow().catch((h) => (i(h), !1));
    if (e.isEnded) return "done";
    if (!s)
      return (
        l("tengu_home_seed_upload_no_longer_allowed", {
          trigger: p(e.packUpload.trigger),
          attempts_made: e.attemptsMade,
        }),
        le(e, r),
        "done"
      );
    if (n.aborted) return Ee(r);
    e.attemptsMade += 1;
    let _ = De({ ...e.packUpload, cut: n }, e.attemptsMade);
    He(e, _, r), (e.latest = _.then((h) => Ue(r, h))), e.latest.catch(() => {});
    let g = await _;
    return Ce(g) ? Ee(g) : "done";
  } catch (r) {
    return (fe(e, r), "done");
  }
}
function Ee({ outcome: e, cause: n, httpStatus: r }) {
  return {
    kind: "failed",
    ...(r !== void 0 && r >= 400 && { httpStatus: r }),
    ...(e === "unauthorized" && { remedy: n === "write_signature_refused" ? "clock" : "login" }),
  };
}
function Ce({ outcome: e, cause: n, isRefusedAsSent: r }) {
  switch (e) {
    case "deadline":
    case "unauthorized":
      return !0;
    case "unavailable":
      return n === void 0;
    case "failed":
      return r !== !0;
    case "sent":
    case "unchanged":
    case "conflict_resolved":
    case "raced":
    case "not_forwarded_at_create":
    case "lane_full":
    case "aborted":
      return !1;
  }
}
async function De(
  {
    sessionId: e,
    storageV5: n,
    plan: r,
    bound: s,
    trigger: _,
    signal: g,
    cut: h,
    getStoreClient: S,
    deadlineMs: b,
  },
  k,
) {
  let R = Date.now(),
    C = (k === 1 || _ !== "create") && ERo(e)?.tried === !0,
    D = await Ct(S, r.pack, _, { sessionId: e, storageV5: n }, g, h, b);
  return (
    l("tengu_home_seed_upload", {
      trigger: p(_),
      outcome: p(D.outcome),
      attempt: k,
      bytes: D.written?.pack.length ?? r.pack.length,
      generation: D.generation,
      bound: s,
      row_standing: D.standing === !0,
      allow_rules_cut: D.allowRulesCut ?? 0,
      allow_rules_recorded: ERo(e)?.allow.length ?? 0,
      after_failed_create: C,
      cause: me(D.cause),
      duration_ms: Date.now() - R,
    }),
    D
  );
}
function Ot(
  e,
  { sessionId: n, plan: r, bound: s, trigger: _ },
  { outcome: g, written: h, standing: S, allowRulesCut: b, cause: k },
) {
  ae(Ut(g, k), _, "");
  let R = ERo(n);
  return (
    Bt(
      e,
      r,
      g,
      { sessionId: n, trigger: _, bound: s, didCreateCarryAllowRules: (R?.allow.length ?? 0) > 0 },
      R?.tried === !0 && S !== !0 ? !1 : (S ?? !1),
      b ?? 0,
      k,
    ),
    {
      outcome: { kind: "uploaded", outcome: g, summary: r.summary, bound: s, ...Fe(r), ...Q(r) },
      written: h,
    }
  );
}
function Q(e) {
  if (e.kind === "none") return {};
  let n = vAs(e.leftBehind),
    r = FUi(e.leftBehind);
  return {
    ...((n.claudeMd || n.others > 0) && { keptForCredential: n }),
    ...(r.names.length > 0 && { keptAsLinks: r }),
  };
}
function Fe(e) {
  let n = e.settings;
  return n === "schema_rejected" ||
    n === "settings_too_large" ||
    n === "settings_unreadable" ||
    n === "self_hosted_runner"
    ? { settingsRefused: n }
    : {};
}
function Ht(e, n) {
  switch (e) {
    case "failed":
    case "home_unvettable":
    case "rules_unreadable":
      return { is: "bad", code: e };
    case "nothing_to_send":
    case "too_slow":
      return { is: "sad", code: e };
    case "unbound":
    case "flag_off":
    case "no_consent":
    case "user_settings_disabled":
    case "aborted":
    case "self_hosted_runner":
      return null;
    case "no_project_files":
      return null;
  }
}
function Ut(e, n) {
  switch (e) {
    case "sent":
    case "unchanged":
    case "conflict_resolved":
      return { is: "ok" };
    case "aborted":
    case "not_forwarded_at_create":
      return null;
    case "unavailable":
      return { is: "sad", code: n ?? e };
    case "lane_full":
    case "unauthorized":
    case "deadline":
    case "raced":
      return { is: "sad", code: e };
    case "failed":
      return { is: "bad", code: e };
  }
}
function ae(e, n, r) {
  if (e === null) return;
  let s = n === "create";
  switch (e.is) {
    case "ok":
      if ((c("ccr_home_seed"), s)) c("ccr_home_seed_create_upload");
      return;
    case "sad":
      if ((a("ccr_home_seed", e.code), s)) a("ccr_home_seed_create_upload", `${r}${e.code}`);
      return;
    case "bad":
      if ((m("ccr_home_seed", e.code), s)) m("ccr_home_seed_create_upload", `${r}${e.code}`);
      return;
  }
}
async function Ct(e, n, r, s, _, g, h) {
  if (v5(_)) return { outcome: "aborted", generation: 0, written: null };
  let S = new AbortController(),
    b = () => S.abort();
  _?.addEventListener("abort", b, { once: !0 }), g?.addEventListener("abort", b, { once: !0 });
  try {
    let k = await ue(
      e().then((R) => Dt(R, n, r, s, S.signal)),
      h,
    );
    if (k === void 0 || k.outcome === "aborted") {
      if (v5(_)) return { outcome: "aborted", generation: 0, written: null };
      if (r === "create")
        return (
          Z(s, n, 1, void 0),
          { outcome: "deadline", generation: 0, written: { pack: n, generation: 1 } }
        );
      return { outcome: "deadline", generation: 0, written: null, standing: "unknown" };
    }
    return k;
  } finally {
    S.abort(), _?.removeEventListener("abort", b), g?.removeEventListener("abort", b);
  }
}
async function Dt(e, n, r, s, _) {
  if (r !== "create") {
    let h = ERo(s.sessionId);
    if (h === void 0) return { outcome: "not_forwarded_at_create", generation: 0, written: null };
    let S = await e.getStoreRow(R1e, _);
    if (S.kind !== "ok" && S.kind !== "not_found")
      return { outcome: Be(S), generation: 0, written: null, standing: "unknown", ...J(S) };
    let b = Ft(n, h),
      k = (C) =>
        wAs(s.sessionId, { ...h, generation: C, etag: void 0, at: Date.now() }, s.storageV5),
      R =
        S.kind === "ok"
          ? await Le(e, b.pack, S, _, k)
          : { ...(await Ae(e, Te(b.pack, h.generation), _, k)), standing: "gone" };
    if (S.kind === "not_found")
      l("tengu_home_seed_stored_pack_gone", {
        outcome: p(R.outcome),
        generation: R.generation,
        record_generation: h.generation,
        after_failed_create: h.tried === !0,
      });
    if (R.written !== null)
      wAs(
        s.sessionId,
        { ...h, generation: R.generation, etag: R.etag, at: Date.now() },
        s.storageV5,
      );
    return b.cut === 0 ? R : { ...R, allowRulesCut: b.cut };
  }
  let g = await Ae(e, { pack: n, generation: 1 }, _, async (h) => {
    if (h > 1) Z(s, n, h, void 0);
  });
  if (g.written !== null) Z(s, g.written.pack, g.generation, g.etag);
  else if (g.outcome in Ie) Z(s, n, 1, void 0, { tried: !0 });
  return g;
}
async function Ae(e, { pack: n, generation: r }, s, _) {
  await _?.(r);
  let g = await e.putStoreRow(R1e, n, { signal: s });
  if (g.kind !== "conflict") {
    if (g.kind !== "ok") return { outcome: xe(g, "sent"), generation: 0, written: null, ...J(g) };
    return { outcome: "sent", generation: r, written: { pack: n, generation: r }, etag: g.etag };
  }
  let h = await e.getStoreRow(R1e, s);
  if (h.kind !== "ok")
    return { outcome: Be(h), generation: 0, written: null, standing: !0, ...J(h) };
  return Le(e, n, h, s, _);
}
function Z(e, n, r, s, _ = {}) {
  let g = z4e(n),
    h = g.ok ? (Lt(g.pack.settings) ?? []) : [];
  wAs(
    e.sessionId,
    { generation: r, ...(s !== void 0 && { etag: s }), ..._, allow: h.map(MUi), at: Date.now() },
    e.storageV5,
  );
}
async function Le(e, n, r, s, _) {
  let g = xt(n, r.content);
  await _?.(g.generation);
  let h = await e.putStoreRow(R1e, g.pack, { ifMatchSha256: r.etag, signal: s }),
    S = h.kind === "conflict" ? "raced" : xe(h, g.unchanged ? "unchanged" : "conflict_resolved");
  return h.kind === "ok"
    ? {
        outcome: S,
        generation: g.generation,
        written: { pack: g.pack, generation: g.generation },
        standing: !0,
        ...(h.etag !== void 0 && { etag: h.etag }),
      }
    : { outcome: S, generation: 0, written: null, standing: !0, ...J(h) };
}
function J(e) {
  switch (e.kind) {
    case "lane_unavailable":
    case "unauthorized":
      return e.cause !== void 0 ? { cause: e.cause } : {};
    case "path_too_long":
    case "too_large":
      return { isRefusedAsSent: !0 };
    case "failed":
      return e.status === void 0
        ? {}
        : {
            httpStatus: e.status,
            ...(e.status >= 400 && e.status < 500 && e.status !== 429 && { isRefusedAsSent: !0 }),
          };
    default:
      return {};
  }
}
function Ft(e, n) {
  let r = z4e(e);
  if (!r.ok) throw Error("the settings pack to re-send does not parse");
  if (r.pack.settings === null || r.pack.settings.permissions === void 0)
    return { pack: e, cut: 0 };
  let s = pe().safeParse(r.pack.settings.permissions);
  if (!s.success)
    throw Error("the settings pack to re-send carries permissions of an unknown shape");
  let _ = s.data.allow;
  if (_ === void 0) return { pack: e, cut: 0 };
  let g = new Set(n.allow),
    h = _.filter((b) => g.has(MUi(b))),
    S = _.length - h.length;
  return S === 0
    ? { pack: e, cut: S }
    : { pack: ngn({ ...r.pack, settings: Tt(r.pack.settings, h) }), cut: S };
}
var pe = f(() => Fn({ allow: I(o()).optional() }));
function Lt(e) {
  let n = pe().safeParse(e?.permissions);
  return n.success ? n.data.allow : void 0;
}
function Tt(e, n) {
  let r = pe().safeParse(e.permissions);
  return { ...e, permissions: { ...(r.success ? r.data : {}), allow: [...n] } };
}
function xt(e, n) {
  let r = z4e(e),
    s = z4e(n);
  if (r.ok && s.ok) {
    if (ngn({ ...r.pack, generation: s.pack.generation }).equals(n))
      return { pack: n, generation: s.pack.generation, unchanged: !0 };
  }
  if (n.equals(e)) return { pack: n, generation: 1, unchanged: !0 };
  return { ...Te(e, mbl(n) ?? 0), unchanged: !1 };
}
function Te(e, n) {
  let r = z4e(e);
  if (!r.ok) return { pack: e, generation: 1 };
  let s = Math.min(n + 1, EAs);
  return { pack: ngn({ ...r.pack, generation: s }), generation: s };
}
function xe(e, n) {
  switch (e.kind) {
    case "ok":
      return n;
    case "conflict":
    case "path_too_long":
    case "too_large":
    case "failed":
      return "failed";
    case "lane_full":
      return "lane_full";
    case "aborted":
      return "aborted";
    case "lane_unavailable":
      return "unavailable";
    case "unauthorized":
      return "unauthorized";
  }
}
function Be(e) {
  switch (e.kind) {
    case "not_found":
    case "failed":
      return "failed";
    case "aborted":
      return "aborted";
    case "lane_unavailable":
      return "unavailable";
    case "unauthorized":
      return "unauthorized";
  }
}
function Bt(e, n, r, { sessionId: s, trigger: _, bound: g, didCreateCarryAllowRules: h }, S, b, k) {
  let R = r === "unavailable" && k !== "device_key_unavailable" ? "" : se;
  switch (r) {
    case "sent":
    case "unchanged":
    case "conflict_resolved": {
      if (
        (e.publish(
          r === "unchanged" && _ !== "create"
            ? "Settings from this machine are already in this session"
            : NUi({ ...n.description, permissionRules: n.description.permissionRules - b }) +
                (g ? "" : " (this session cannot run commands on this machine)"),
          "debug",
        ),
        b > 0)
      )
        e.publish(
          `${b} ${P(b, "permission allow rule")} ${b === 1 ? "stays" : "stay"} on this machine, because ${b === 1 ? "it was" : "they were"} not in the settings prepared when this cloud session was created; a new session takes ${b === 1 ? "it" : "them"}`,
          "debug",
        );
      let C = kAs(n, {
        launch: _ === "create" ? "create" : h ? "reopen_sent" : "reopen_sent_no_allow_recorded",
        settingsFile: de(n.configHome),
      });
      if (C !== null) e.publish(C, Me(n));
      return;
    }
    case "aborted":
      return;
    case "deadline":
      e.publish(
        Oe(S, {
          ifNoneStood: zkr,
          otherwise: "The cloud session may not have your latest settings",
          why: "sending your settings took too long",
          wayOut: R,
        }),
        "warning",
      );
      return;
    case "raced":
      e.publish(
        `${zkr}: another launch of this session, or the session itself, wrote its settings first`,
        "warning",
      );
      return;
    case "not_forwarded_at_create":
      if (!ll().claim(`home_seed_not_sent_again:${Bn(s)}`)) return;
      e.publish(
        "Settings from this machine were not sent again: this machine has no record of sending them when this session was created (a session started without them, from another machine, by an earlier build, or older than this machine still tracks)",
        "debug",
      );
      return;
    case "lane_full":
    case "unavailable":
    case "unauthorized":
    case "failed": {
      let C =
        k === "write_signature_refused" ? Mt : r === "unavailable" && k !== void 0 ? It[k] : Ie[r];
      e.publish(Oe(S, { ifNoneStood: Wkr, otherwise: Gkr, why: C, wayOut: R }), "warning");
      return;
    }
  }
}
function Me(e) {
  let n = e.summary.overCap + e.unreadable + U(e.leftBehind, (_) => _.reason === "undefusable"),
    r =
      e.settings === "schema_rejected" ||
      e.settings === "settings_too_large" ||
      e.settings === "settings_unreadable",
    s = e.summary.droppedRules.credentialRestrictions > 0;
  return n > 0 || r || s ? "warning" : "debug";
}
var se = "; start a new cloud session to try again";
function de(e) {
  return Ms(En("userSettings") ?? e);
}
function Oe(e, { ifNoneStood: n, otherwise: r, why: s, wayOut: _ }) {
  return e === !1 ? `${n}: ${s}${_}` : `${e === "gone" ? zkr : r}: ${s}`;
}
function z(e, n, r) {
  return [e === "create" ? `${Wkr}: ${n}${r}` : `${Gkr}: ${n}`];
}
var Ie = {
    lane_full: "the session has reached its limit of uploaded files",
    unavailable: "sending your settings is not available",
    unauthorized: TRo,
    failed: "sending your settings failed",
  },
  Mt =
    "the cloud could not confirm where your settings came from (this machine's clock may be wrong)",
  It = {
    device_key_unavailable:
      "this machine could not prove it is the computer the session is bound to (you are signed out, or its device key is missing or unreadable)",
    compliance_restricted:
      "your organization's compliance policy does not allow sending your settings",
    switched_off_by_anthropic: "sending your settings was turned off by Anthropic for now",
    direct_sync_off: "sending your settings is turned off for your organization",
  };
function Nt(e) {
  if (e.kind === "empty" && e.reason === "nothing_to_send") return Me(e);
  return e.reason === "user_settings_disabled" ? "debug" : "warning";
}
function zt(e, n, r) {
  let s = Math.ceil(r / 1000);
  switch (e.reason) {
    case "unbound":
      return [];
    case "rules_unreadable": {
      if (e.settings === "settings_unreadable")
        return z(
          n,
          `${de(e.configHome)} has errors (see /status) or links to a missing file`,
          "; fix it and start a new cloud session",
        );
      let _ = e.unreadableSettingsFiles.length,
        g = fDs(e.unreadableSettingsFiles);
      if (pDs(e.unreadableSettingsFiles))
        return z(
          n,
          Kqi(e.unreadableSettingsFiles),
          "; start a new cloud session from a folder outside connector-downloads",
        );
      return g === ""
        ? z(n, Kqi([]), "")
        : z(
            n,
            `${g} ${P(_, "has", "have")} errors`,
            `; once ${P(_, "it is", "they are")} fixed, start a new cloud session`,
          );
    }
    case "failed":
      return z(n, "preparing your settings failed (see the debug log)", se);
    case "too_slow":
      return z(n, `preparing your settings took over ${s} ${P(s, "second")}`, se);
    case "home_unvettable":
      return e.cause === "too_many_links"
        ? z(
            n,
            `your memory files and what they @import, or the links under ${Ms(e.configHome)}, are too many to check`,
            "; remove some and start a new cloud session",
          )
        : z(
            n,
            `a link, an unreadable folder or an @import under ${Ms(e.configHome)} could not be checked`,
            "",
          );
    case "nothing_to_send": {
      let _ =
        e.kind === "empty"
          ? kAs(e, {
              launch: n === "create" ? "create" : "reopen_sent_nothing",
              settingsFile: de(e.configHome),
            })
          : null;
      return _ === null ? [] : [_];
    }
    case "user_settings_disabled":
      return [
        "Settings from this machine were not sent to the cloud session: this launch does not load your user settings (--setting-sources, or an SDK settingSources list, without user)",
      ];
    case "flag_off":
    case "no_consent":
    case "aborted":
    case "no_project_files":
    case "self_hosted_runner":
      return [];
  }
}
export { PUi };
