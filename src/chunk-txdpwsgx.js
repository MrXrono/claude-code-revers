// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, ce, j, I, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie, Ze, H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { OM, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Yti } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { UCo } from "/$bunfs/root/chunk-gy3w66hq.js";
import {
  B6r,
  R9s,
  K6r,
  len,
  xoo,
  V6r,
  Y6r,
  J6r,
  Mqo,
  Z6r,
  rOn,
  ikt,
  z9s,
  Eld,
  Xk,
} from "/$bunfs/root/chunk-xzkd689e.js";
import { vQ } from "/$bunfs/root/chunk-razd1qav.js";
import { Kge } from "/$bunfs/root/chunk-pwjrdk19.js";
import { fd } from "/$bunfs/root/chunk-jgkena3t.js";
import { JD } from "/$bunfs/root/chunk-0dxe3r5y.js";
import { t_i } from "/$bunfs/root/chunk-e9cqfgfq.js";
import { kpe } from "/$bunfs/root/chunk-0yf94mrh.js";
import { IBe, qqe } from "/$bunfs/root/chunk-3cpsydrk.js";
import { UU } from "/$bunfs/root/chunk-y81psww5.js";
import { J_l } from "/$bunfs/root/chunk-2bq15h6r.js";
import { Vm, pCo } from "/$bunfs/root/chunk-195kc071.js";
import { jDe } from "/$bunfs/root/chunk-hwn3r7w0.js";
import { SG, W5e } from "/$bunfs/root/chunk-hewyrh8x.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { Dl } from "/$bunfs/root/chunk-sd318h3n.js";
var Pe = f(() =>
    Fn({
      status: j(["announced", "withdrawn"]),
      passthrough_declined: j(["policy", "pending", "unavailable"])
        .optional()
        .catch(void 0),
      worker_epoch: T()
        .int()
        .positive()
        .max(Number.MAX_SAFE_INTEGER)
        .optional()
        .catch(void 0),
      protocol_version: T()
        .nullable()
        .optional()
        .catch(void 0),
      ignored_tools: I(o())
        .optional()
        .catch(void 0),
      passthrough_adopted: T()
        .int()
        .nonnegative()
        .optional()
        .catch(void 0),
      worker_capabilities: I(o())
        .optional()
        .catch(void 0),
      tool_host_interface: ce().optional().transform(R9s),
    }),
  ),
  Ne = 15000,
  wft = "unverified_sender",
  pe = ["aborted", "no_answer", "post_failed", "post_lost", "replaced", "unreadable_ack"];
function xe(e) {
  if (e instanceof W5e) return { kind: "failed", reason: "post_failed" };
  if (e instanceof SG) return { kind: "failed", reason: "no_answer" };
  if (e instanceof Ie) return { kind: "failed", reason: "aborted" };
  let u = d(e);
  if (u.startsWith("Unsupported control request subtype")) return { kind: "unsupported" };
  if (u.startsWith("remote_tools_disabled:") || u.startsWith("invalid_announce:"))
    return { kind: "refused", reason: u };
  if (u.startsWith("remote_tools_not_ready:")) return { kind: "retry", reason: u };
  if (u.startsWith("stale_worker_epoch")) return { kind: "retry", reason: "stale_worker_epoch" };
  return { kind: "failed", reason: u };
}
async function we(e, u, r = {}) {
  UCo();
  let _ = new AbortController(),
    k,
    R = (E) => {
      (k ??= E), _.abort();
    },
    D = "none",
    g = Date.now(),
    v = (E) => {
      if (D !== "none") {
        let L = Date.now(),
          C = D === "waiting" ? L : D.endedAt;
        l("tengu_remote_tools_announce_waited_for_worker", {
          waited_ms: C - g,
          after_wait_ms: L - C,
          outcome: p(E.kind),
          reason: me(pe.find((b) => E.kind === "failed" && b === E.reason)),
        });
      }
      return E;
    };
  try {
    let { posted: E, response: L } = e.postControlRequest(fe(u), {
      signal: r.signal ? AbortSignal.any([r.signal, _.signal]) : _.signal,
      ...(r.timeoutMs !== void 0 && { timeoutMs: r.timeoutMs }),
      ...(r.answerExpected === !1
        ? { answerExpected: !1 }
        : {
            awaitWorkerStart: {
              onChange: (q) => {
                D = q ? "waiting" : { endedAt: Date.now() };
              },
            },
          }),
      background: !0,
      onEchoed: (q) => {
        if (q === "unverified") R({ kind: "refused", reason: wft });
      },
    });
    E.then(({ outcome: q }) =>
      q === "accepted" ? r.replaced?.then(() => "replaced") : "post_lost",
    ).then((q) => {
      if (q !== void 0 && D === "waiting") R({ kind: "failed", reason: q });
    });
    let C = await L,
      b = UU("remote_tools_announce", Pe(), C);
    if (b === null) return v({ kind: "failed", reason: "unreadable_ack" });
    return v({
      kind: "announced",
      status: b.status,
      ...(b.passthrough_declined !== void 0 && { passthroughDeclined: b.passthrough_declined }),
      workerEpoch: b.worker_epoch,
      protocolVersion: b.protocol_version,
      ignoredTools: b.ignored_tools ?? [],
      ...(b.passthrough_adopted !== void 0 && { passthroughAdopted: b.passthrough_adopted }),
      ...(b.worker_capabilities !== void 0 && { workerCapabilities: b.worker_capabilities }),
      ...(b.tool_host_interface.kind !== "none" && { sessionInterface: b.tool_host_interface }),
    });
  } catch (E) {
    return v((E instanceof Ie ? k : void 0) ?? xe(E));
  }
}
function fe(e) {
  return {
    subtype: "remote_tools_announce",
    instance_id: e.instance_id,
    ...(e.worker_epoch !== void 0 && { worker_epoch: e.worker_epoch }),
    host: e.host,
    tools: e.tools.map((u) => ({
      ...u,
      refused_input_fields: [...u.refused_input_fields],
      protocol_versions: [...u.protocol_versions],
    })),
    passthrough: [...e.passthrough],
    plumbing: [...e.plumbing],
  };
}
function Le(e) {
  return e.slice(0, 200).replace(/[^\x20-\x7e]/g, "?");
}
var He = 4,
  Re = 2000,
  Ae = 1048576;
function De(e) {
  if (e.passthrough.length === 0 || y(fe(e)).length <= Ae) return { body: e, trimmed: !1 };
  return { body: { ...e, passthrough: [] }, trimmed: !0 };
}
function Ue(e) {
  let { passthroughAdopted: u, ...r } = e;
  return r;
}
var We = 60000,
  Fe = 6,
  ve = 3600000,
  Se = 1000,
  Be = 6,
  $e = 6,
  Ve = 60000,
  Ke = 5000,
  be = 1500;
function ye(e) {
  let u = (h) =>
      e.backoffMs !== void 0
        ? e.backoffMs[h]
        : h < He
          ? OM({ baseMs: Re, attempt: h, floorMs: (Re * 2 ** h) / 2 })
          : void 0,
    r =
      e.setTimer ??
      ((h, A) => {
        let S = setTimeout(h, A);
        return { clear: () => clearTimeout(S) };
      }),
    _ = !1,
    k = null,
    R = null,
    D = 0,
    g = null,
    v = null,
    E = null,
    L = !1,
    C,
    b = null,
    q = 0,
    Y = 0,
    z = [],
    F = !1,
    K = [],
    oe = null,
    te = !1,
    G = [],
    B = async (h) => {
      if (J(h) || h === "reconnected") Y = 0;
      if (oe !== null || e.hostAsleep?.() === !0) {
        R = N(R, h);
        return;
      }
      let A = e.session(),
        S = e.build();
      if (A === null || S === void 0 || !e.workerLive()) {
        R = N(R, h);
        return;
      }
      let { body: x, trimmed: V } = De(S);
      if (V && !L)
        (L = !0),
          a("remote_tools_client_announce", "passthrough_over_frame"),
          t(
            `[remoteToolsAnnounce] the announce with this machine's ${S.passthrough.length} MCP tools is larger than the worker reads (${Ae} chars); announcing without them \u2014 they are not offered to this worker`,
            { level: "warn" },
          );
      (R = null), ee();
      let { promise: X, resolve: O } = Promise.withResolvers();
      (k = { replace: O, reason: h }), (C = x);
      let ie = F;
      if (((F = !1), h === "returned")) z.push((e.now ?? Date.now)());
      let n = await we(A, x, { ...(e.signal && { signal: e.signal }), timeoutMs: Ne, replaced: X });
      if (((k = null), n.kind === "failed" && ie)) F = !0;
      if (_) return;
      let s = V && n.kind === "announced" ? Ue(n) : n,
        M = h === "returned",
        U = s.kind === "failed" && s.reason === "no_answer",
        W = s.kind === "refused" && s.reason === wft;
      Y = !M && (U || W) ? Y + 1 : 0;
      let P =
        M && W
          ? { kind: "failed", reason: wft }
          : U && Y > 1
            ? { kind: "refused", reason: "no_answer_parked" }
            : W && Y === 1
              ? { kind: "retry", reason: wft }
              : s;
      t(`[remoteToolsAnnounce] ${h}: ${P.kind}${"reason" in P ? ` (${Le(P.reason)})` : ""}`),
        e.onOutcome?.(P, h);
      let he = M || (h === "retry" && te);
      if (((te = M && P.kind === "retry" && P.reason === "stale_worker_epoch"), he && !te))
        if (P.kind === "announced") c("rtc_return_announce");
        else if (P.kind === "failed") {
          let ge = P.reason;
          if (M && (ge === "post_failed" || ge === "post_lost")) z.pop();
          a("rtc_return_announce", [...pe, wft].find((qe) => qe === ge) ?? "other");
        } else a("rtc_return_announce", P.kind);
      switch (P.kind) {
        case "announced":
          se(), (q = 0);
          break;
        case "refused":
        case "unsupported":
          se(),
            (q = 0),
            (b = P.kind === "refused" && P.reason === "no_answer_parked" ? "silence" : "refusal");
          break;
        case "retry":
          if ((P.reason === "stale_worker_epoch" && ++q === 1) || P.reason === wft) R ??= "retry";
          else le();
          break;
        case "failed":
          if (!M) le();
          break;
      }
      let _e = R;
      if (_e !== null) {
        if (((R = null), b === null || Z(_e))) (b = null), se(), B(_e);
      }
    },
    J = (h) => h === "worker_init" || h === "tools_changed" || h === "worker_asked",
    Z = (h) => J(h) || (b === "silence" && h === "reconnected"),
    N = (h, A) => (h !== null && J(h) && !J(A) ? h : A),
    se = () => {
      (D = 0), g?.clear(), (g = null);
    },
    ee = () => {
      E?.clear(), (E = null), (v = null);
    },
    ne = (h, A) => {
      if (v !== null && v.ms <= A) {
        v = { reason: N(v.reason, h), ms: v.ms };
        return;
      }
      let S = v?.reason ?? null;
      ee(),
        (v = { reason: N(S, h), ms: A }),
        (E = r(() => {
          let x = v;
          if (((E = null), (v = null), x !== null)) re.requestAnnounce(x.reason);
        }, A));
    },
    le = () => {
      let h = g === null ? u(D) : void 0;
      if (h === void 0) return;
      (D += 1),
        (g = r(() => {
          if (((g = null), !_)) B("retry");
        }, h));
    },
    ae = async (h) => {
      let A = e.session(),
        S = C === void 0 ? void 0 : (e.build() ?? C),
        x = e.workerLive();
      if (A === null || S === void 0 || (!x && h === void 0)) return;
      let V =
        h === void 0
          ? S.host
          : { ...S.host, capabilities: [Mqo(h), ...(S.host.capabilities ?? [])] };
      await we(
        A,
        {
          ...S,
          ...(!x && { worker_epoch: void 0 }),
          host: V,
          tools: [],
          passthrough: [],
          plumbing: [],
        },
        { signal: AbortSignal.timeout(be), timeoutMs: be, answerExpected: !1 },
      );
    },
    re = {
      requestAnnounce(h, A) {
        if (_) return;
        if (A?.coalesceMs !== void 0 && A.coalesceMs > 0) {
          ne(h, A.coalesceMs);
          return;
        }
        let S = v === null ? h : N(v.reason, h);
        if ((ee(), Z(S))) b = null;
        if (((D = 0), b !== null)) return;
        if (S === "returned" && !F) {
          let x = (e.now ?? Date.now)();
          z = z.filter((X) => X <= x && x - X < ve);
          let V = z.at(-1);
          if (z.length >= Fe || (V !== void 0 && x - V < We)) {
            a("rtc_return_announce", "rate_limited");
            return;
          }
        }
        if ((g?.clear(), (g = null), k)) {
          if (((R = N(R, S)), S === "tools_changed")) k.replace();
          return;
        }
        B(S);
      },
      outstanding: () =>
        (k !== null && k.reason !== "returned") || (R !== null && R !== "returned"),
      workerLive() {
        if (_ || k || R === null || b !== null) return;
        let h = R;
        (R = null), g?.clear(), (g = null), B(h);
      },
      async withdraw(h) {
        await re.disposeKeepingWithdraw(h)();
      },
      disposeKeepingWithdraw(h) {
        if (_) return () => Promise.resolve();
        return (re.dispose(), Dl(() => ae(h)));
      },
      sayAsleep(h) {
        let A = e.session();
        if (_ || A === null || C === void 0 || !e.workerLive()) return null;
        let S = (e.now ?? Date.now)();
        if (((K = K.filter((O) => O <= S && S - O < ve)), F || K.length >= Be))
          return (a("rtc_sleep_notice", F ? "already_said" : "rate_limited"), null);
        (F = !0), K.push(S);
        let { posted: x, response: V } = A.postControlRequest(
          fe({
            ...C,
            worker_epoch: h,
            host: { ...C.host, capabilities: [...(C.host.capabilities ?? []), Y6r] },
          }),
          { timeoutMs: Se, answerExpected: !1, background: !0 },
        );
        V.catch(() => {});
        let X = ue(
          x.then(({ outcome: O }) => {
            if (O === "accepted") return (c("rtc_sleep_notice"), !0);
            return (a("rtc_sleep_notice", "post_failed"), (F = !1), K.pop(), !1);
          }),
          Se,
          (O, ie) => r(O, ie).clear,
        ).then((O) => ((oe = null), re.workerLive(), O !== !1));
        return ((oe = X), X);
      },
      sayStillHere(h) {
        let A = e.session();
        if (
          _ ||
          A === null ||
          C === void 0 ||
          F ||
          oe !== null ||
          e.hostAsleep?.() === !0 ||
          !e.workerLive()
        )
          return !1;
        let S = (e.now ?? Date.now)();
        G = G.filter((O) => O <= S && S - O < ve);
        let x = G.at(-1);
        if (G.length >= $e || (x !== void 0 && S - x < Ve)) return !1;
        G.push(S);
        let { posted: V, response: X } = A.postControlRequest(
          fe({
            ...C,
            passthrough: [],
            worker_epoch: h,
            host: { ...C.host, capabilities: [J6r, ...(C.host.capabilities ?? [])] },
          }),
          { timeoutMs: Ke, answerExpected: !1, background: !0 },
        );
        return (
          X.catch(() => {}),
          V.then((O) => {
            if (O.outcome === "accepted") {
              c("rtc_still_here");
              return;
            }
            if (!(O.outcome === "failed" && (O.cause === "network" || O.cause === "timeout")))
              G = G.filter((n) => n !== S);
            if (O.outcome !== "failed" || O.cause !== "closed") a("rtc_still_here", "post_failed");
          }),
          !0
        );
      },
      dispose() {
        (_ = !0), g?.clear(), (g = null), ee();
      },
    };
  return re;
}
import { randomUUID as en } from "crypto";
var ze = ["v", "op", "call_id", "expires_in_ms", "caller"],
  je = 1000;
function Q(e) {
  return { ok: !1, why: "malformed", sharedRequestRefusal: e };
}
function Ee(e) {
  return Oe(e) && Object.hasOwn(e, "step");
}
function Ge(e, u) {
  let r = t_i(e, "compared_elsewhere", "attached_computer");
  switch (r.kind) {
    case "requested":
    case "declined": {
      let _ = J_l(r.request, u);
      return _.ok ? _ : Q({ what: "malformed" });
    }
    case "not_honoured":
      return Q({ what: "not_honoured", part: r.part });
    case "too_large":
    case "malformed":
      return Q({ what: r.kind });
    case "session_too_old":
    case "daemon_too_old":
    case "unlisted_restriction_on":
      return Q({ what: "malformed" });
    default:
      return r;
  }
}
function Te(e, u) {
  let r = u === jDe;
  if (!Oe(e)) return r ? void 0 : z9s(e);
  if (!r && !Ee(e.envelope)) return z9s(e);
  let _ = z9s(e, (k, R) => Xe(k, R, u));
  return _ && { ..._, isSharedRequest: !0 };
}
function Xe(e, u, r) {
  if (!Ee(e)) return Q({ what: "no_step" });
  if (ze.some((_) => Object.hasOwn(e, _))) return Q({ what: "both_formats" });
  if (r !== jDe) return Q({ what: "unmarked" });
  if (!ikt(e, je) || Xk(e) > rOn) return Q({ what: "too_large" });
  try {
    return Ge(e, { ...u, gate_mark: r });
  } catch (_) {
    return (
      i(Ze(H(_), "reading a ToolHost permission request from a cloud session threw")),
      Q({ what: "malformed" })
    );
  }
}
function Me({ serving: e, manager: u, observer: r }) {
  let _ = new Map();
  return {
    onServedChannelRequest: (k) => {
      let R = new AbortController();
      _.set(k.requestId, R), de(() => r?.requestStarted?.());
      let D = { ...k, signal: AbortSignal.any([k.signal, R.signal]) };
      Ye(D, e, u, r)
        .catch((g) => {
          i(g), u()?.releaseServedChannelRequest(k.requestId);
        })
        .finally(() => {
          _.delete(k.requestId), de(() => r?.requestEnded?.());
        });
    },
    onServedChannelRequestCancelled: () => {},
    onControlRequestRefused: (k) => e()?.noteUnlistedKind?.(k),
    abandonInHand: () => {
      for (let [k, R] of _) R.abort(), u()?.releaseServedChannelRequest(k);
      _.clear();
    },
  };
}
async function Ye(e, u, r, _) {
  let k = (b) => {
      t(`[servedChannel] ${e.subtype} ${JD(e.requestId)} not answered here: ${b}`),
        r()?.releaseServedChannelRequest(e.requestId);
    },
    R = u();
  if (R === null) return k("nothing serving");
  let D = performance.now(),
    g = e.subtype === "remote_tool_call" ? Te(e.request, e.modeStamp) : void 0;
  if (e.subtype === "remote_tool_call" && g === void 0 && e.modeStamp === jDe)
    return (
      m("remote_tool_serve", "shared_request_frame_unreadable"),
      k(
        "the session service vouched for this request's envelope, but the rest of the request could not be read",
      )
    );
  let v =
    g?.request.ok === !0 && g.instance_id === R.instanceId
      ? {
          callId: g.request.value.call_id,
          leg:
            g.request.kind === "outcome_query"
              ? "outcome_of"
              : g.request.value.approval === void 0
                ? 1
                : 2,
          approval:
            g.request.kind === "outcome_query"
              ? "none"
              : (g.request.value.approval?.decision ?? "none"),
        }
      : void 0;
  de(() => {
    if (v !== void 0)
      Vm(
        v.callId,
        "leg received",
        { leg: v.leg, age_ms: e.ageMs === void 0 ? void 0 : Math.round(e.ageMs) },
        pCo(v.leg),
      );
  });
  let E =
    _ !== void 0 && g !== void 0 && g.instance_id === R.instanceId
      ? { observer: _, leg: g }
      : void 0;
  de(() => E?.observer.legStarted(E.leg, e.ageMs));
  let L;
  try {
    L = await Je(e, R, g);
  } finally {
    de(() => E?.observer.legAnswered(E.leg, L?.result));
  }
  if (L === void 0) return k("not this client's to answer");
  if (e.signal.aborted) return;
  let C = Math.round(performance.now() - D);
  if (
    r()?.respondToServedChannelRequest(
      e.requestId,
      L,
      v === void 0 ? void 0 : (b, q) => Qe(v, C, b, q),
    ) !== !0
  )
    t(
      `[servedChannel] ${e.subtype} ${JD(e.requestId)} answered after it was withdrawn \u2014 result dropped`,
    );
}
function Qe(e, u, r, _) {
  let k = r.outcome === "accepted" ? r.signMs : void 0,
    R = r.outcome === "accepted" ? r.postMs : void 0;
  if (
    (Vm(
      e.callId,
      "reply posted",
      { leg: e.leg, serve_ms: u, reply_ms: _, sign_ms: k, post_ms: R, post_outcome: r.outcome },
      pCo(e.leg),
    ),
    e.leg === "outcome_of")
  )
    return;
  l("tengu_remote_tool_serve", {
    op: w("reply"),
    call_id: Ce(e.callId),
    transport: w("session"),
    second_leg: e.leg === 2,
    approval_decision: p(e.approval),
    serve_ms: u,
    reply_ms: _,
    reply_sign_ms: k,
    reply_post_ms: R,
    reply_accepted: r.outcome === "accepted",
  });
}
function de(e) {
  try {
    e();
  } catch (u) {
    i(u);
  }
}
async function Je(e, u, r) {
  let _ = {
    signal: e.signal,
    requestId: e.requestId,
    ageMs: e.ageMs,
    workerEpoch: e.workerEpoch,
    attestationStatus: e.attestationStatus,
    modeStamp: e.modeStamp,
  };
  switch (e.subtype) {
    case "remote_tool_call":
      return r === void 0 ? void 0 : u.serveSessionToolCall(r, _);
    case "remote_plumbing_call": {
      let k = Eld(e.request);
      return k === void 0 ? void 0 : u.servePlumbingCall(k, _);
    }
    case "remote_tools_probe":
      return e.request.instance_id === u.instanceId ? u.answerProbe() : void 0;
    case "remote_tools_reannounce":
      return;
  }
}
var ke = (e) => e.tools.length + e.plumbing.length + (e.passthrough?.length ?? 0) === 0,
  nn = 1e4,
  on = new Set([
    ...pe,
    "invalid_announce",
    "no_answer_parked",
    "remote_tools_disabled",
    "remote_tools_not_ready",
    "stale_worker_epoch",
    wft,
  ]);
function rn(e) {
  let u = /^[a-z_]+(?=:|$)/.exec(e)?.[0];
  return u !== void 0 && on.has(u) ? u : "other";
}
function tn(e, u) {
  if (u.kind !== "announced" || u.status !== "announced") return;
  let r = u.sessionInterface ?? { kind: "none" },
    _ = K6r(e, r);
  return { stated: r, fit: _, misfit: xoo(_) };
}
function sn(e, u) {
  if (e.kind === "failed" && e.reason === "replaced") return;
  if (e.kind === "announced") {
    let r = u && V6r(u.stated, u.fit);
    if (u?.misfit === void 0) c("remote_tools_client_announce", r);
    else a("remote_tools_client_announce", len(u.misfit), r);
    return;
  }
  a(
    "remote_tools_client_announce",
    e.kind === "unsupported" ? "unsupported" : `${e.kind}_${rn(e.reason)}`,
  );
}
function Tcs(e) {
  let u = `cc-${en()}`,
    r = null,
    _ = !1,
    k = null,
    R = null,
    D = () => {},
    g,
    v,
    E,
    L,
    C,
    b,
    q,
    Y,
    z = !1,
    F = !1,
    K = !1,
    oe = !1,
    te = !1,
    G,
    B = !1,
    J,
    Z = new Map(),
    N = ye({
      hostAsleep: () => B,
      session: e.manager,
      workerLive: () => e.manager()?.workerLive() ?? !1,
      build: () => {
        let n = r?.servedTools?.();
        if (n === void 0) return;
        return ((F = ke(n)), (b = g ?? C), e.buildAnnounce(n, u, g));
      },
      onOutcome: (n, s) => {
        let M = b;
        C = void 0;
        let U = s === "returned" && n.kind === "failed",
          W = tn(e.interfaceRange ?? vQ, n);
        if (n.kind === "announced") {
          if (n.workerEpoch !== void 0) q = Math.max(q ?? 0, n.workerEpoch);
          if (n.workerEpoch !== void 0 && (g === void 0 || n.workerEpoch >= g)) g = n.workerEpoch;
          else if (n.workerEpoch !== g)
            Vm(void 0, "epoch ratchet ignored", { heard: n.workerEpoch, kept: g });
          if (
            ((v = n.passthroughDeclined === "pending" ? void 0 : n.workerEpoch),
            (E = void 0),
            (L = void 0),
            (z = !1),
            (K = F),
            (oe = n.workerCapabilities?.includes(Z6r) === !0),
            W !== void 0)
          )
            Vm(void 0, "session ToolHost interface versions", {
              stated: W.stated.kind,
              fit: W.fit.kind,
            });
          if (W?.misfit !== void 0 && (G === void 0 || (n.workerEpoch ?? 0) > G)) {
            G = n.workerEpoch ?? 0;
            let P = len(W.misfit);
            e.onNotice?.(P, fd[`serving_off.${P}`]);
          }
        } else if (!U) {
          if (
            ((v = void 0),
            (z =
              n.kind === "failed" ||
              n.kind === "retry" ||
              (n.kind === "refused" && n.reason === "no_answer_parked")),
            n.kind === "refused" && n.reason === "no_answer_parked")
          )
            L = M;
          else if (n.kind === "refused" || n.kind === "unsupported") {
            if (((E = M), n.kind === "refused" && n.reason === wft && !te))
              (te = !0), e.onNotice?.("announce_unverified", fd.announce_unverified(Kge()));
          } else if (n.kind === "retry" && n.reason === "stale_worker_epoch")
            (g = void 0), (q = void 0);
        }
        if (s !== "returned" || (!U && n.kind !== "announced")) sn(n, W);
        e.onAnnounceOutcome?.(n, s, W?.misfit);
      },
      ...(e.signal && { signal: e.signal }),
      ...e.announcer,
    }),
    se = (n) => {
      if (_) {
        n.dispose();
        return;
      }
      if (
        ((r = n),
        ee(),
        (D =
          n.onServedToolsChanged?.((s) => {
            ee(),
              ne("tools_changed", {
                coalesceMs: s === void 0 || s === "adopted" || s === "redescribed" ? 0 : B6r[s],
              });
          }) ?? D),
        k !== null)
      ) {
        let { reason: s, opts: M } = k;
        (k = null), ne(s, M);
      }
    },
    ee = () => {
      if (_) return;
      let n = r?.servedTools?.();
      e.manager()?.markServing(n !== void 0 && !ke(n));
    },
    ne = (n, s) => {
      if (r === null) {
        k = { reason: n, ...(s && { opts: s }) };
        return;
      }
      if (n === "attached") ee();
      if (n === "worker_asked") {
        (v = void 0), (E = void 0), (L = void 0), (C = void 0), N.requestAnnounce("worker_asked");
        return;
      }
      if (n === "returned") {
        if (v === void 0 || K) {
          ne("reconnected");
          return;
        }
        N.requestAnnounce("returned");
        return;
      }
      if (
        (n === "reconnected" && v !== void 0) ||
        (n === "attached" && (v !== void 0 || C !== void 0))
      ) {
        t(
          `[servedChannel] ${n}: nothing to announce \u2014 worker epoch ${v ?? C} already has (or is being told) this machine's tools`,
        );
        return;
      }
      if (
        n === "worker_init" &&
        s?.workerEpoch !== void 0 &&
        (s.workerEpoch === v ||
          s.workerEpoch === E ||
          s.workerEpoch === L ||
          s.workerEpoch === C ||
          (g !== void 0 && s.workerEpoch < g))
      )
        return;
      if (((v = void 0), n === "reconnected")) L = void 0;
      if (n === "worker_init") {
        if (s?.workerEpoch !== void 0) q = Math.max(q ?? 0, s.workerEpoch);
        C = s?.workerEpoch;
        let M = s?.workerEpoch === void 0 || g === void 0 || s.workerEpoch === g;
        if (s?.workerEpoch !== void 0) g = s.workerEpoch;
        if (M && N.outstanding()) return;
      } else if (n === "tools_changed") (E = void 0), (L = void 0);
      N.requestAnnounce(n, { ...(s?.coalesceMs !== void 0 && { coalesceMs: s.coalesceMs }) });
    },
    le = (n) => {
      e.manager()?.releaseServedChannelRequest(n.requestId);
      let s = Yti().safeParse(n.request),
        M = Date.now(),
        U =
          !s.success ||
          n.ageMs === void 0 ||
          n.ageMs > s.data.deadline_ms ||
          qqe(IBe(n.attestationStatus)) ||
          (q !== void 0 && s.data.worker_epoch < q) ||
          (Y?.epoch === s.data.worker_epoch && !z) ||
          (Y !== void 0 && M - Y.at < nn) ||
          N.outstanding();
      if (!s.success || U) {
        t(
          "[servedChannel] remote_tools_reannounce not honoured: unreadable, undated, past its wait, from a sender held back, from an older worker, already answered, rate limited, or an announce is already out",
        );
        return;
      }
      (Y = { epoch: s.data.worker_epoch, at: M }), (z = !1), ne("worker_asked");
    },
    ae = e.createServingContext({
      sessionId: e.sessionId,
      instanceId: u,
      streamLive: () => !_ && !B && (e.manager()?.isConnected() ?? !1),
      ...(e.onNotice && { onNotice: e.onNotice }),
    }),
    re =
      ae instanceof Promise
        ? ae.then(se).catch((n) => {
            i(n);
          })
        : Promise.resolve(se(ae)),
    h = () => {},
    A,
    S = (n) => {
      let s = A?.relaunchIsNext.aborted === !1 ? A.withdraw() : void 0,
        M = (R ??= (async () => {
          (_ = !0), h();
          for (let he of Z.keys()) e.manager()?.releaseServedChannelRequest(he);
          Z.clear();
          let U = r?.servedTools?.(),
            W = U === void 0 || ke(U),
            P = K && F && W ? Promise.resolve(N.dispose()) : N.withdraw(n);
          e.manager()?.markServing(!1), await re, D(), await P, r?.dispose(), N.dispose();
        })());
      return s === void 0 ? M : s.then(() => M);
    },
    {
      abandonInHand: x,
      onServedChannelRequest: V,
      ...X
    } = Me({ serving: () => (_ ? null : r), manager: e.manager, observer: e.onServedCall }),
    O = (n) => (n.subtype === "remote_tools_reannounce" ? le(n) : V?.(n)),
    ie = {
      instanceId: u,
      callbacks: {
        ...X,
        onServedChannelRequest: (n) => {
          let s =
            n.subtype === "remote_tools_reannounce" ? n : { ...n, workerEpoch: n.workerEpoch ?? g };
          if (
            s.subtype === "remote_tools_probe" &&
            (B || (J !== void 0 && s.ageMs !== void 0 && Date.now() - s.ageMs < J))
          )
            t(
              `[servedChannel] remote_tools_probe ${JD(s.requestId)} not answered: the host ${B ? "says this computer sleeps" : "had not yet said it woke when it was stored"}`,
            ),
              e.manager()?.releaseServedChannelRequest(s.requestId);
          else if (B && !_)
            t(
              `[servedChannel] ${s.subtype} ${JD(s.requestId)} held until the host says this computer woke`,
            ),
              Z.set(s.requestId, { request: s, at: Date.now() });
          else O(s);
        },
        onWorkerLive: () => N.workerLive(),
        onWorkerGone: () => {
          (v = void 0), r?.workerGone?.();
        },
      },
      requestAnnounce: ne,
      workerConnected: () => {
        if (!N.outstanding()) ne("reconnected");
      },
      sayAsleep: () => ((B = !0), _ || v === void 0 || K ? null : N.sayAsleep(v)),
      sayStillHere: () => !_ && !B && v !== void 0 && !K && oe && N.sayStillHere(v),
      hostWoke: (n) => {
        if (!B) return;
        B = !1;
        let s = Date.now();
        if (((J = s), !n)) N.workerLive();
        let M = [...Z.values()];
        Z.clear();
        for (let { request: U, at: W } of M) {
          if (U.signal.aborted) continue;
          try {
            O({ ...U, ageMs: U.ageMs === void 0 ? void 0 : U.ageMs + (s - W) });
          } catch (P) {
            i(P), e.manager()?.releaseServedChannelRequest(U.requestId);
          }
        }
      },
      heldServedCall: (n) => (_ || r === null ? kpe : (r.heldServedCall?.(n) ?? kpe)),
      servedHost: () => (_ ? void 0 : r?.servedTools?.()?.host),
      hasBackgroundWork: () => !_ && r?.hasBackgroundWork?.() === !0,
      close: S,
      leaveForRestart: (n) => {
        if (A !== void 0) return A.withdraw;
        x();
        let s = N.disposeKeepingWithdraw();
        S();
        let M = K && F ? () => Promise.resolve() : s;
        return ((A = { withdraw: M, relaunchIsNext: n }), M);
      },
    };
  if (
    ((h =
      e.onRevoked?.((n) => {
        t(`[servedChannel] serving revoked on this machine (${n}) \u2014 closing the channel`),
          x(),
          e.manager()?.giveUpKeptServedResults(),
          S();
      }) ?? h),
    _)
  )
    h();
  return ie;
}
export { wft, Tcs };
