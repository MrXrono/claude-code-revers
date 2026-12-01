// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { F, B, at } from "/$bunfs/root/chunk-j1694q4f.js";
import { CT, d, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Ut, t, di } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { s, h0 } from "/$bunfs/root/chunk-0y35wvft.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ndt, vMa, Rlo, Qp } from "/$bunfs/root/chunk-1qref4py.js";
import {
  M7e,
  q_d,
  xye,
  pni,
  M8o,
  Pye,
  D7e,
  NOe,
  gb,
  A7,
  XIa,
} from "/$bunfs/root/chunk-t4e3ct0t.js";
import {
  eti,
  Pyd,
  tXr,
  uDn,
  hm,
  rXr,
  Iyd,
  Fve,
  $$,
  oti,
  Myd,
  COa,
  Hyd,
  Nyd,
  OOa,
  DBt,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { Yo, j_n, hx, G9i } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { Fp } from "/$bunfs/root/chunk-y3ygk339.js";
import { Cs } from "/$bunfs/root/chunk-j85bstts.js";
import { cs } from "/$bunfs/root/chunk-qfz87zr9.js";
import { oRn, So } from "/$bunfs/root/chunk-canq8wx5.js";
import {
  oT,
  Ase,
  ZCn,
  uGo,
  DJl,
  mpa,
  hpa,
  Xbe,
  _pa,
  c4s,
  wpa,
  bpa,
  ANt,
  mGo,
  kpa,
} from "/$bunfs/root/chunk-bky4p69x.js";
import { hN, KQi } from "/$bunfs/root/chunk-vqmffrbc.js";
import { zXl, KXl, zWo } from "/$bunfs/root/chunk-spf5v72s.js";
import { z0t } from "/$bunfs/root/chunk-gd4qmfay.js";
import { wAl } from "/$bunfs/root/chunk-2jqvr7er.js";
import { Yzn, uDi, qpl, fDi, aTo, _mn, mDi, Xyr, k4e, mmt } from "/$bunfs/root/chunk-2t4x9qwt.js";
import { Cgl, Rgl, xgl, Mgl, Dgl, pHi, mHi, Ngl } from "/$bunfs/root/chunk-nf21jp9s.js";
import { zxi, Kxi, Vxi, oSs, ivo, Yxi, iSs, lSs, Qxi, ihr } from "/$bunfs/root/chunk-8qwc4bwv.js";
import { jkn } from "/$bunfs/root/chunk-va1dhz3w.js";
import { Cr } from "/$bunfs/root/chunk-4pavbvss.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { randomBytes as be, randomUUID as Ge } from "crypto";
import { unlinkSync as He } from "fs";
import {
  chmod as Ie,
  lstat as H,
  mkdir as oe,
  readdir as Xe,
  readlink as Be,
  realpath as fe,
  unlink as ce,
} from "fs/promises";
import { createServer as Ve, Socket as je } from "net";
import {
  basename as he,
  dirname as M,
  isAbsolute as ae,
  join as K,
  normalize as Ye,
  resolve as pe,
} from "path";
var Fe = 500,
  Ne = 32;
class we {
  verdicts = new Map();
  lookup(e) {
    let n = this.verdicts.get(e);
    if (n !== void 0) this.verdicts.delete(e), this.verdicts.set(e, n);
    return n;
  }
  remember(e, n) {
    if (this.verdicts.size >= Fe) {
      let r = this.verdicts.keys().next().value;
      if (r !== void 0) this.verdicts.delete(r);
    }
    this.verdicts.set(e, n);
  }
}
var Le = new W(() => new we()),
  Ke = {
    readAncestors: async (e) => {
      let { ancestors: n, readFailed: r, truncated: u } = await Rlo(e);
      if (u && !r && !n.includes(process.pid))
        ({ ancestors: n, readFailed: r, truncated: u } = await Rlo(e, Ne));
      if (!n.includes(process.pid)) {
        if (r) throw Error("ancestry walk failed");
        if (u) throw Error("ancestry walk truncated (maxDepth) above the prefix");
      }
      return n;
    },
    readStartToken: (e) => Qp(e, { skipCache: !0 }),
  };
function We(e, n = process.pid) {
  if (n === 1) return !1;
  return Array.isArray(e) && e.includes(n);
}
async function qe(e, n = Ke) {
  if (e === void 0 || !Number.isInteger(e) || e <= 0) return "no-evidence";
  let r;
  try {
    r = await n.readStartToken(e);
  } catch {
    r = void 0;
  }
  if (r === void 0) return "no-evidence";
  let u = `${e}:${r}`,
    f = Le.of(F().host),
    o = f.lookup(u);
  if (o !== void 0) return o ? "self" : "not-self";
  let p;
  try {
    p = await n.readAncestors(e);
  } catch {
    return "no-evidence";
  }
  let w;
  try {
    w = await n.readStartToken(e);
  } catch {
    w = void 0;
  }
  if (w !== r) return "no-evidence";
  let S = process.pid !== 1 && p.includes(process.pid);
  return (f.remember(u, S), S ? "self" : "not-self");
}
async function Se(e) {
  let n = e.selfPid ?? process.pid;
  if (e.selfSentAncestry !== void 0 && n !== 1) return We(e.selfSentAncestry, n);
  if (!e.needsVerdict) return !1;
  if (n === 1 || e.platform === "windows") return e.childTokenPresented;
  if (e.platform !== "macos") return !1;
  let r = await (e.verdictOf ?? qe)(e.verifiedPeerPid);
  return r === "self" || (r === "no-evidence" && e.childTokenPresented);
}
function l() {
  return uDn.of(F().host);
}
function ZWd() {
  return l().lastStartFailureCause;
}
function eGd() {
  return l().lastStartDegradedCause;
}
async function tGd() {
  return l().keyPublish;
}
function me(e) {
  let n = l();
  if (e === "key_publish_failed" && n.lastStartDegradedCause === "primary_dir_refused_fell_back")
    return;
  n.lastStartDegradedCause = e;
}
function J_s() {
  return tXr(l());
}
function Q_s() {
  return Pyd(l());
}
function ye(e) {
  if (typeof e !== "object" || e === null) return !1;
  if (!("type" in e)) return !1;
  return typeof e.type === "string";
}
function Z_s(e) {
  l().onRename = e;
}
function nGd(e) {
  l().onEnableRemoteControl = e;
}
function Ee(e) {
  return oRn(e) ? e : e === void 0 ? "(none)" : "(malformed)";
}
function ze(e) {
  if (!Array.isArray(e)) return [];
  let n = [];
  for (let r of e) {
    if (n.length >= mpa) break;
    if (oRn(r)) n.push(r);
  }
  return n;
}
function eSs(e) {
  l().onPeerMessageStatus = e;
}
function Wxi() {
  return l().onPeerMessageStatus !== null;
}
function Gxi(e) {
  l().onPeerMessageStatus?.(e);
}
function oGd(e) {
  l().onEnqueue = e;
}
function Oe(e) {
  if (e.session_id !== void 0 && e.session_id !== B())
    return (
      t(
        `[uds-messaging] Dropping ${oT(e.type)} message: session_id mismatch (got "${oT(String(e.session_id))}", expected "${B()}")`,
        { level: "warn" },
      ),
      !1
    );
  return !0;
}
async function Qe(e, n, r, u, f) {
  let o = e.message?.content;
  if (typeof o !== "string" || o.length === 0) {
    t("[uds-messaging] Ignoring user message with missing or non-string content", {
      level: "warn",
    });
    return;
  }
  if (!Oe(e)) return;
  let p = l().hostNamedSocket ? ct(e.uuid) : null;
  if (p === null && e.uuid !== void 0)
    t(
      "[uds-messaging] The line's uuid was not kept; this session minted the message's id (a well-formed uuid is kept only with --messaging-socket-path)",
    );
  let w = p ?? Ge(),
    h = k4e();
  if (h !== void 0) {
    mmt("uds: dropped before attachment materialization", h),
      qpl(
        {
          kind: "peer",
          from: e.from ?? "unknown",
          ...(n !== void 0 && { verifiedPeerPid: n }),
          ...(oRn(e.msg_id) && { msg_id: e.msg_id }),
        },
        "refused",
      );
    return;
  }
  let y = jkn(e.priority) ?? "next",
    C = wAl(o),
    I = M7e(e.from_plugin),
    _ = await j_n({ origin: { kind: "peer", ...(I !== void 0 && { plugin: I }) }, content: C });
  if (_.consumed !== void 0) return;
  using D = _.queueing;
  let O = typeof _.content === "string" ? _.content : C,
    k = O;
  if (e.file_attachments !== void 0 && z0t())
    try {
      let {
          emitPeerFileReceiveTelemetry: R,
          injectPeerFilePrefix: P,
          materializeLocalPeerFiles: j,
        } = await import("/$bunfs/root/chunk-386pn47w.js"),
        X = await j(e.file_attachments);
      if (X.received > 0) (k = P(O, X.prefix)), R("uds", X.received, X.verified);
    } catch (R) {
      t(`[uds-messaging] Failed to materialize file_attachments: ${Ase(String(R))}`, {
        level: "warn",
      });
    }
  let x = await ge(n, u, f),
    v = !hm() && f === "peer" && M8o(e.from ?? "") && (n !== void 0 || l().authRequired),
    T =
      typeof e.local_chain === "string" && pni.test(e.local_chain)
        ? e.local_chain.split(",")
        : void 0,
    g = Pye(
      {
        kind: "peer",
        from: e.from ?? "unknown",
        ...(n !== void 0 && { verifiedPeerPid: n }),
        ...(r !== void 0 && { verifiedPeerProcStart: r }),
        ...(x && { selfSent: x }),
        ...(oRn(e.msg_id) && { msg_id: e.msg_id }),
        ...(I !== void 0 && { plugin: I }),
        ...D7e(o),
        ...{},
        ...(v && { verifiedLocal: !0 }),
        ...(v && T !== void 0 && (Xbe().countLocalHops ? { hopChain: T } : { fullHopChain: T })),
      },
      k,
      o,
    ),
    A = {
      mode: "prompt",
      agentId: at(),
      value: k,
      uuid: w,
      priority: y,
      origin: g,
      skipSlashCommands: !0,
      isMeta: !0,
      skipAttachments: !0,
      overSocket: !0,
    };
  if (Xyr(A, v ? "mine" : "other") !== "accept") return;
  hx(A),
    D.queued(),
    t(`[uds-messaging] Routed user message to queue (priority=${y}): ${oT(k, 80)}`),
    l().onEnqueue?.(),
    xe(A);
}
function xe(e) {
  let n = e.origin?.kind === "peer" ? e.origin : void 0,
    r = l().activeSocketPath;
  if (
    n !== void 0 &&
    n.selfSent !== !0 &&
    n.verifiedPeerPid !== void 0 &&
    typeof n.from === "string" &&
    r !== void 0 &&
    tSs(n.from, r, n.verifiedPeerPid) !== void 0
  )
    KQi(n.from, n.verifiedPeerPid, n.verifiedPeerProcStart);
}
function tSs(e, n, r) {
  if (!e.startsWith("uds:") || !NOe(e)) return;
  let u = gb(e).target;
  return u && XIa(u, n, { verifiedPeerPid: r, ownerUids: l().peerDirOwnerUids }) ? u : void 0;
}
async function ke(e, n, r, u, f) {
  if (!ye(e)) {
    t("[uds-messaging] Ignoring message without valid type field", { level: "warn" });
    return;
  }
  if (e.type === "user") await Qe(e, n, r, u, f);
  else if (e.type === "control") {
    if (!Oe(e) || hm()) return;
    if (e.action === "rename" && typeof e.name === "string") l().onRename?.(e.name);
    else if (
      e.action === "peer_message_status" &&
      (e.status === "held" ||
        e.status === "denied" ||
        e.status === "expired" ||
        e.status === "delivered" ||
        e.status === "refused" ||
        e.status === "dropped")
    ) {
      let o = e.status === "expired" && e.status_detail === "refused" ? "refused" : e.status,
        p = wpa(e.orig_msg_id, o);
      if (o === "dropped") {
        let w = DJl(e.drop_reason),
          S = bpa(ze(e.dropped_msg_ids));
        if (p !== void 0) {
          let h = S.get(p.sent.to) ?? { sends: [], wereHeld: 0 };
          if ((h.sends.push(p.sent), p.wasHeld)) h.wereHeld++;
          S.set(p.sent.to, h);
        }
        if (w === "queue-full")
          for (let [h, { wereHeld: y }] of S) for (let C = 0; C < y; C++) c4s(h);
        if (S.size === 0)
          t(
            `[uds-messaging] peer_message_status dropped: neither orig_msg_id=${Ee(e.orig_msg_id)} nor any named id matches an outstanding send`,
          );
        for (let { sends: h } of S.values())
          l().onPeerMessageStatus?.({ status: o, sends: h, dropReason: w });
      } else if (p === void 0)
        t(
          `[uds-messaging] peer_message_status dropped: no outstanding send matches orig_msg_id=${Ee(e.orig_msg_id)}`,
        );
      else {
        if (o === "held") _pa(p.sent.to);
        else if (o === "delivered" && p.wasHeld) c4s(p.sent.to);
        l().onPeerMessageStatus?.({ status: o, sent: p.sent });
      }
    } else if (e.action === "notify_when_idle") {
      let o = zxi().safeParse(e);
      if (!o.success) {
        t("[uds-messaging] notify_when_idle dropped: malformed frame"),
          a("cross_session_notify_idle", "malformed_frame");
        return;
      }
      let p = l().activeSocketPath,
        w = o.data.from,
        S = p !== void 0 ? tSs(w, p, n) : void 0;
      if (p === void 0)
        t("[uds-messaging] notify_when_idle dropped: own inbox not bound (shutting down)"),
          a("cross_session_notify_idle", "own_inbox_unbound");
      else if (S === void 0)
        t(
          `[uds-messaging] notify_when_idle dropped: reply address unshaped or outside our socket namespace (${oT(w)})`,
        ),
          a("cross_session_notify_idle", "unvettable_reply_target");
      else if ($$(S) === $$(p))
        t("[uds-messaging] notify_when_idle dropped: reply target is this session (self-target)"),
          a("cross_session_notify_idle", "self_target_frame");
      else {
        let h = await ge(n, u, f),
          y = Vxi(w, S, o.data.msg_id, n, r, f === "peer", Te(o.data.from_mode), h);
        if ((t(`[uds-messaging] notify_when_idle from ${oT(w)}: ${y}`), y === "full"))
          ihr(S, o.data.msg_id, n, f === "peer", r);
      }
    } else if (e.action === "peer_idle_notice") {
      let o = Kxi().safeParse(e);
      if (!o.success) {
        t("[uds-messaging] peer_idle_notice dropped: malformed frame"),
          a("cross_session_notify_idle", "malformed_notice");
        return;
      }
      if (!ivo(o.data.orig_msg_id)) {
        t("[uds-messaging] peer_idle_notice: dropped (uncorrelated / already delivered / expired)");
        return;
      }
      let p = await ge(n, u, f);
      if (
        !Yxi(
          o.data.orig_msg_id,
          o.data.state,
          o.data.finished_at,
          o.data.detail,
          Te(o.data.from_mode),
          p,
        )
      )
        t(
          `[uds-messaging] peer_idle_notice not admitted: subscription for orig_msg_id=${oT(o.data.orig_msg_id)} was already consumed`,
        );
    } else if (e.action === "yield_artifact_replies") {
      let o = Cgl().safeParse(e);
      if (!o.success) {
        t("[uds-messaging] yield_artifact_replies dropped: malformed frame"),
          a("artifact_comments_autoreact", "yield_malformed_frame");
        return;
      }
      let p = l().activeSocketPath,
        w = p !== void 0 ? tSs(o.data.from, p, n) : void 0;
      if (p === void 0 || w === void 0) {
        t(
          `[uds-messaging] yield_artifact_replies dropped: ${p === void 0 ? "own inbox not bound" : "reply address unshaped or outside our socket namespace"} (${oT(o.data.from)})`,
        ),
          a("artifact_comments_autoreact", "yield_unvettable_target");
        return;
      }
      if ($$(w) === $$(p)) {
        t("[uds-messaging] yield_artifact_replies dropped: reply target is this session");
        return;
      }
      let S = await mGo(w);
      if (S === void 0 || S.sessionId !== B() || (n !== void 0 && S.pid !== n)) {
        t(
          `[uds-messaging] yield_artifact_replies refused: requester is not a verified live session of this conversation (${oT(o.data.from)})`,
        ),
          a("artifact_comments_autoreact", "yield_requester_unverified"),
          mHi(o.data, w, n === void 0 ? void 0 : { pid: n, writeToken: r }, Date.now(), {
            refuse: !0,
          });
        return;
      }
      mHi(
        o.data,
        w,
        {
          pid: n ?? S.pid,
          procStart: r ?? (n === void 0 || n === S.pid ? S.procStart : void 0),
          writeToken: r,
        },
        Date.now(),
      );
    } else if (e.action === "unyield_artifact_replies") {
      let o = xgl().safeParse(e);
      if (!o.success || !Ngl(o.data, n))
        t(
          "[uds-messaging] unyield_artifact_replies dropped: malformed, uncorrelated or already handed back",
        );
    } else if (e.action === "artifact_replies_yielded") {
      let o = Rgl().safeParse(e);
      if (!o.success) {
        t("[uds-messaging] artifact_replies_yielded dropped: malformed frame"),
          a("artifact_live_subscribe", "yield_malformed_answer");
        return;
      }
      if (!Mgl(o.data.orig_msg_id)) {
        t("[uds-messaging] artifact_replies_yielded dropped: uncorrelated or already settled");
        return;
      }
      Dgl(o.data, n);
    } else t(`[uds-messaging] Unhandled control action: ${oT(String(e.action))}`);
  } else t(`[uds-messaging] Received unhandled message type: ${oT(e.type)}`);
}
function Je(e, n, r, u, f) {
  if (
    ye(e) &&
    ((e.type === "control" && e.action !== "notify_when_idle") ||
      (e.type === "user" && e.priority === "now" && e.file_attachments === void 0))
  ) {
    ke(e, n, r, u, f).catch((o) => {
      t(`[uds-messaging] Failed to process message: ${o}`, { level: "warn" });
    });
    return;
  }
  l().processingChain = l()
    .processingChain.then(() => ke(e, n, r, u, f))
    .catch((o) => {
      t(`[uds-messaging] Failed to process message: ${o}`, { level: "warn" });
    });
}
var Ze = 3000;
function en(e = 3000) {
  return Promise.race([l().processingChain, G(e, void 0, { unref: !0 })]);
}
function nn(e) {
  e.setEncoding("utf8");
  let n = l().firstLineDeadlineMs,
    r = setTimeout(() => {
      r = void 0;
      try {
        if (
          (t(`[uds-messaging] Closing a connection that sent no complete line within ${n} ms`),
          !l().silentDropReported)
        )
          (l().silentDropReported = !0),
            a("cross_session_inbox_auth", "silent_connection_deadline");
        e.destroy();
      } catch (k) {
        t(`[uds-messaging] Failed to close a silent connection: ${k}`, { level: "warn" });
      }
    }, n);
  r.unref();
  let u = () => {
    if (r !== void 0) clearTimeout(r), (r = void 0);
  };
  e.once("close", u), e.once("error", u);
  let f,
    o,
    p = !1,
    w,
    S,
    h = process.pid !== 1 && mDi();
  if (h) {
    let k = ZCn(e),
      x = k !== void 0 ? ndt(k) : void 0;
    if (k !== void 0 && x !== void 0) S = { pid: k, token: x };
  }
  let y = "",
    C,
    I = !1,
    _ = (k) => {
      if (
        (t(`[uds-messaging] Dropped ${k} from a connection that did not authenticate; closing it`, {
          level: "warn",
        }),
        !l().authDropReported)
      )
        (l().authDropReported = !0), m("cross_session_inbox_auth", "unauthed_drop");
      e.destroy();
    },
    D = (k) => {
      let x = !I;
      if (((I = !0), Hyd(k))) {
        if (x) {
          if (((C = Nyd(k.token, l().activeTokens)), C !== void 0 && !l().authOkReported))
            (l().authOkReported = !0), c("cross_session_inbox_auth");
          if (C === void 0 && l().authRequired) _("a bad auth frame");
        }
        return;
      }
      if (l().authRequired && C === void 0) {
        _(ye(k) ? `a '${oT(k.type)}' line` : "a line");
        return;
      }
      if (!p) {
        if (
          ((f = ZCn(e)),
          (o = f === void 0 ? void 0 : S !== void 0 ? (S.pid === f ? S.token : void 0) : ndt(f)),
          (p = !0),
          f !== void 0 && h)
        )
          w = S !== void 0 && S.pid === f && ndt(f) === S.token ? vMa(f) : [];
      }
      Je(k, f, o, w, C);
    },
    O = (k) => {
      try {
        D(k);
      } catch (x) {
        t(`[uds-messaging] Failed to handle line: ${x}`, { level: "warn" });
      }
    };
  e.on("data", (k) => {
    if (((y += k), y.length > uGo)) {
      t(`[uds-messaging] Line exceeded ${uGo} chars; dropping connection`, { level: "warn" }),
        e.destroy(),
        (y = "");
      return;
    }
    let x;
    while (
      (x = y.indexOf(`
`)) !== -1
    ) {
      let v = y.slice(0, x);
      if (((y = y.slice(x + 1)), u(), !v.trim())) {
        if (l().authRequired && C === void 0) {
          (I = !0), _("a blank line"), (y = "");
          return;
        }
        continue;
      }
      let T;
      try {
        T = di(v);
      } catch {
        if (
          (t(`[uds-messaging] Failed to parse JSON line: ${Ase(v)}`, { level: "warn" }),
          l().authRequired && C === void 0)
        ) {
          (I = !0), _("an unparseable line"), (y = "");
          return;
        }
        continue;
      }
      if ((O(T), e.destroyed)) {
        y = "";
        return;
      }
    }
  }),
    e.on("end", () => {
      if (y.trim() && !e.destroyed) {
        let k,
          x = !1;
        try {
          (k = di(y)), (x = !0);
        } catch {
          if (
            (t(`[uds-messaging] Failed to parse final buffer: ${Ase(y)}`, { level: "warn" }),
            l().authRequired && C === void 0)
          )
            _("an unparseable final fragment");
        }
        if (x) O(k);
      }
      e.end();
    }),
    e.on("error", (k) => {
      t(`[uds-messaging] Connection error: ${k.message}`, { level: "warn" });
    });
}
function rGd() {
  return l().activeSocketPath;
}
var ne = 103;
function LMd() {
  let e = s.XDG_RUNTIME_DIR || Fp(),
    n = pe(K(e, "cc-socks", `${process.pid}.sock`));
  if (Buffer.byteLength(n) <= ne) return n;
  return zdl();
}
function zdl(e = process.getuid?.() ?? 0) {
  let n = s.TERMUX_VERSION ? s.PREFIX : void 0,
    r = n ? K(n, "tmp") : "/tmp";
  return K(r, `cc-socks-${e}`, `${process.pid}.sock`);
}
async function Z(e, n, r, { settleHeld: u = !0 } = {}) {
  for (let w of l().connectedClients) w.destroy();
  if ((l().connectedClients.clear(), e.close(), u)) Qxi();
  let f = u ? aTo() : void 0;
  await en();
  let o = u ? ue(oSs("exited"), Ze) : void 0;
  if ((await f, await o, u)) await G9i();
  try {
    await ce(n);
  } catch {}
  let p = l();
  if (p.keyPublish !== void 0)
    await ue(
      p.keyPublish.catch(() => {}),
      p.keyPublishSettleTimeoutMs,
    );
  if (p.activeKeyFile !== void 0) await COa(p.activeKeyFile, r), (p.activeKeyFile = void 0);
  ee();
}
function ee() {
  (l().activeSocketPath = void 0),
    (l().hostNamedSocket = !1),
    (l().activeTokens = void 0),
    h0.unset("CLAUDE_CODE_MESSAGING_SOCKET"),
    h0.unset("CLAUDE_CODE_MESSAGING_TOKEN"),
    hpa(void 0),
    uDi(null),
    fDi(null),
    iSs(null),
    pHi(null),
    lSs(null),
    (hN().senderMode = null);
}
function tn(e, n, r, u) {
  return async () => {
    await Z(e, n, r), u();
  };
}
function _e(e) {
  return new Promise((n) => {
    let r = new je(),
      u = (f) => {
        r.destroy(), n(f);
      };
    r.on("connect", () => u("live")),
      r.on("error", () => u("dead")),
      r.setTimeout(250, () => u("dead")),
      r.connect({ path: e });
  });
}
function re(e, n) {
  return new Promise((r, u) => {
    function f(o) {
      if (b(o) === "EADDRINUSE") r(!1);
      else u(o);
    }
    e.once("error", f),
      e.listen(n, () => {
        e.removeListener("error", f), r(!0);
      });
  });
}
function sn(e) {
  let n = `${e.replace(/\.sock$/, "")}-${be(4).toString("hex")}.sock`;
  if (Buffer.byteLength(n) <= ne) return n;
  let r = K(e, ".."),
    u = ne - Buffer.byteLength(K(r, ".sock"));
  return K(r, `${be(8).toString("hex").slice(0, Math.max(1, u))}.sock`);
}
async function rn(e) {
  let n = `${he(e).replace(/\.sock$/, "")}-`,
    r;
  try {
    r = await Xe(M(e));
  } catch {
    return;
  }
  for (let u of r) {
    if (!u.startsWith(n) || !/^[0-9a-f]{8}\.sock$/.test(u.slice(n.length))) continue;
    let f = K(M(e), u);
    if ((await _e(f)) === "live") continue;
    try {
      await ce(f), t(`[uds-messaging] Reaped stale moved-aside socket ${f}`);
    } catch {}
  }
}
async function on(e, n) {
  if ((await rn(n), await re(e, n))) return n;
  if ((await _e(n)) !== "live") {
    try {
      await ce(n);
    } catch {}
    if (await re(e, n)) return n;
  }
  for (let r = 0; r < 3; r++) {
    let u = sn(n);
    if (
      (t(
        `[uds-messaging] Auto socket path ${n} is another session's live socket (sibling pid namespace?); binding at ${u} instead`,
        { level: "warn" },
      ),
      await re(e, u))
    )
      return u;
  }
  throw Error("listen EADDRINUSE on the auto socket path and its moved-aside siblings");
}
function sGd(e, n, r = {}) {
  return NMd(e ?? LMd(), n, { isExplicit: e !== void 0, profileStartup: r.profileStartup });
}
function V() {
  h0.unset("CLAUDE_CODE_MESSAGING_SOCKET"), h0.unset("CLAUDE_CODE_MESSAGING_TOKEN");
}
var an = [
  "directory_rule",
  "foreign_owner",
  "leaf_shape",
  "dangling_link",
  "raced",
  "not_directory",
  "symlink_loop",
  "uid_collapse",
  "internal",
];
function L(e, n, r) {
  return Object.assign(n, { socketsDirVetKind: e, ...(r && { refusedComponent: r }) });
}
function dn(e) {
  if (!(e instanceof Error) || !("refusedComponent" in e)) return;
  let n = e.refusedComponent;
  return typeof n === "object" &&
    n !== null &&
    "path" in n &&
    typeof n.path === "string" &&
    "uid" in n &&
    typeof n.uid === "number" &&
    "gid" in n &&
    typeof n.gid === "number" &&
    "mode" in n &&
    typeof n.mode === "number"
    ? {
        path: n.path,
        uid: n.uid,
        gid: n.gid,
        mode: n.mode,
        ownerRefused:
          "ownerRefused" in n && typeof n.ownerRefused === "boolean" ? n.ownerRefused : void 0,
      }
    : void 0;
}
function z(e, n, r) {
  return {
    path: e,
    uid: n.uid,
    gid: n.gid,
    mode: n.mode & 4095,
    ...(r !== void 0 && { ownerRefused: r }),
  };
}
function Pe(e) {
  if (de(e) === "uid_collapse")
    return "this process runs in a user namespace without a uid mapping, so file ownership cannot be verified \u2014 start it with a uid map (e.g. unshare -Ur), or pass --messaging-socket-path";
  let n = dn(e);
  if (n === void 0) return;
  let r = n.mode.toString(8).padStart(4, "0"),
    u = `(owner ${n.uid}:${n.gid}, mode ${r})`,
    f = "or pass --messaging-socket-path",
    o = Xt(n.path),
    p = o === n.path,
    w = `'${Array.from(o, (y) => {
      if (un.test(y)) return y;
      return ((p = !1), "?");
    }).join("")}'`,
    S = p,
    h = (y, C) =>
      S
        ? `chmod ${y} ${Cr([n.path])}${C}`
        : `clear its ${y === "o-w" ? "other" : "group"}-write bit${C}`;
  switch (de(e)) {
    case "directory_rule": {
      if (n.ownerRefused === !0)
        return `${w} is not owned by you or root ${u} \u2014 use a private directory (XDG_RUNTIME_DIR / CLAUDE_CODE_TMPDIR), ${f}`;
      let y = (n.mode & 512) !== 0;
      if (!y && (n.mode & 2) !== 0)
        return `${w} is world-writable without the sticky bit ${u} \u2014 ${h("o-w", " (or chmod +t)")}, ${f}`;
      if (!y && (n.mode & 16) !== 0)
        return `${w} is group-writable without the sticky bit ${u} \u2014 ${h("g-w", "")}, ${f}`;
      return `${w} is not owned by you or root ${u} \u2014 use a private directory (XDG_RUNTIME_DIR / CLAUDE_CODE_TMPDIR), ${f}`;
    }
    case "foreign_owner":
      return `${w} is owned by another user ${u} \u2014 use a private directory (XDG_RUNTIME_DIR / CLAUDE_CODE_TMPDIR), ${f}`;
    case "not_directory":
    case "leaf_shape":
      return `${w} is not a directory ${u} \u2014 remove it or use a private directory (XDG_RUNTIME_DIR / CLAUDE_CODE_TMPDIR), ${f}`;
    case "dangling_link":
    case "raced":
    case "symlink_loop":
    case "uid_collapse":
    case "internal":
    case void 0:
      return;
  }
}
var un = /^[A-Za-z0-9._\/ ~+=:@,#%-]$/,
  cn = new Set(["EACCES", "EPERM", "EROFS", "ENOSPC", "EDQUOT", "ENOTDIR"]);
function ln(e) {
  switch (de(e)) {
    case "directory_rule":
    case "foreign_owner":
    case "leaf_shape":
    case "not_directory":
      return !0;
    case "dangling_link":
    case "symlink_loop":
    case "raced":
    case "uid_collapse":
    case "internal":
      return !1;
    case void 0:
      break;
  }
  let n = b(e);
  return n !== void 0 && cn.has(n);
}
function de(e) {
  if (!(e instanceof Error) || !("socketsDirVetKind" in e)) return;
  let n = e.socketsDirVetKind;
  return an.find((r) => r === n);
}
function ve() {
  return L(
    "dangling_link",
    Error(
      "a component of the sockets path is a symlink whose target does not exist \u2014 create the target (0700) or repoint the link",
    ),
  );
}
var Q =
    "Point XDG_RUNTIME_DIR or CLAUDE_CODE_TMPDIR at a private (0700) directory you own to use a different location.",
  Re = `A component of the sockets path is not a directory (a regular file is in the way). ${Q}`,
  De = `The sockets path runs through a symlink loop. ${Q}`,
  fn =
    "This process runs in a user namespace without a uid mapping (its own uid reads as the kernel overflow uid), so file ownership cannot be verified. Start it with a uid map (e.g. `unshare -Ur` / `--map-current-user`), or pass --messaging-socket-path.";
function $e(e) {
  switch (de(e)) {
    case "directory_rule":
      return `A directory on the sockets path is shared (world- or group-writable without the sticky bit, e.g. a container volume mounted at /tmp) or not owned by you or root. ${Q}`;
    case "foreign_owner":
    case "leaf_shape":
      return Q;
    case "not_directory":
      return Re;
    case "symlink_loop":
      return De;
    case "uid_collapse":
      return fn;
    case "dangling_link":
    case "raced":
    case "internal":
      return "";
    case void 0:
      break;
  }
  switch (b(e)) {
    case "ENOTDIR":
      return Re;
    case "ELOOP":
      return De;
    case "EACCES":
    case "EPERM":
      return `This user lacks permission on part of the sockets path (an ancestor is not searchable, or the parent is not writable). ${Q}`;
    case "ENOENT":
      return `An ancestor of the sockets path does not exist. ${Q}`;
    default:
      return "";
  }
}
function Ce(e, n, r) {
  l().lastStartFailureCause = "socket_dir_refused";
  let u = Pe(n);
  (l().lastStartFailureDetail = u),
    ee(),
    t(
      `[uds-messaging] Failed to set up sockets directory ${e} (refusing to bind \u2014 cross-session messaging is OFF for this session): ${d(n)}.${u ? ` Refused component: ${u}.` : ""}${r ? ` ${r}` : ""}`,
      { level: "error" },
    ),
    V();
  return;
}
async function Ae(e) {
  if (!ae(e)) throw L("internal", Error("sockets directory must be absolute here"));
  let n = process.getuid?.(),
    r = (g) => {
      if (g.isSymbolicLink())
        throw L(
          "leaf_shape",
          Error("sockets directory is a symlink \u2014 refusing to use it"),
          z(e, g),
        );
      if (!g.isDirectory())
        throw L("leaf_shape", Error("sockets directory exists but is not a directory"), z(e, g));
      if (n !== void 0 && !u(g.uid))
        throw L(
          "foreign_owner",
          Error("sockets directory is owned by another user \u2014 refusing to use it"),
          z(e, g),
        );
    },
    u = (g) => g === n,
    f = process.getgid?.(),
    o = await KXl();
  if (o?.uidCollapses)
    throw L(
      "uid_collapse",
      Error(
        "this process reads as the kernel overflow uid (user namespace without a uid mapping) \u2014 ownership cannot be verified; refusing to use the sockets directory",
      ),
    );
  u = (g) => g === n && !o?.uidCollapses;
  let p = zXl(),
    w = async (g, A) => {
      try {
        let R = A.isSymbolicLink() ? K(await fe(M(g)), he(g)) : await fe(g),
          P = await H(R);
        return P.dev === A.dev && P.ino === A.ino ? R : void 0;
      } catch {
        return;
      }
    },
    S = (g) =>
      o !== void 0 &&
      ((o.unmappedOwnerUid !== void 0 && g === o.unmappedOwnerUid) ||
        (g === 0 && o.rootUidAmbiguous)),
    h = S,
    y = (g) => g !== void 0 && p.has(g),
    C = (g, A, R) => n === void 0 || u(g) || (!A && (S(g) ? y(R) : g === 0)),
    I = (g, A, R) => {
      if (!C(g.uid, A, R)) return !1;
      if ((g.mode & 512) !== 0) return !0;
      if ((g.mode & 2) !== 0) return !1;
      if ((g.mode & 16) !== 0) return u(g.uid) && f !== void 0 && g.gid === f && f === n;
      return !0;
    },
    _ = s.TERMUX_VERSION && s.PREFIX ? M(M(s.PREFIX)) : void 0,
    D = (g) => M(g) === g || g === _,
    O = async (g, A, R = 0) => {
      if (R > 16)
        throw L("symlink_loop", Error("sockets-directory chain: too many levels of symlinks"));
      let P = !1,
        j,
        X = !1;
      for (let N = g, te = !0; ; N = M(N), te = !1) {
        let U;
        try {
          U = await H(N);
        } catch (Y) {
          if (!q(Y)) throw Y;
        }
        if (U !== void 0) {
          j ??= N;
          let Y = te && A;
          if (U.isSymbolicLink()) {
            X = !0;
            let ie = h(U.uid) ? await w(N, U) : void 0;
            if (!C(U.uid, !1, ie))
              throw L(
                "foreign_owner",
                Error(
                  "a sockets-directory component is a symlink owned by another user \u2014 refusing to use it",
                ),
                z(N, U),
              );
            let se = (await Be(N)).replace(/\/{2,}/g, "/"),
              le = se.length > 1 && se.endsWith("/") ? se.slice(0, -1) : se,
              Me = ae(le) ? le : `${await fe(M(N))}/${le}`,
              { startExists: Ue } = await O(Me, Y, R + 1);
            if (te) P = Ue;
          } else {
            if (!U.isDirectory())
              throw L(
                "not_directory",
                Error(
                  "a sockets-directory component exists but is not a directory \u2014 refusing to use it",
                ),
                z(N, U),
              );
            let ie = h(U.uid) ? await w(N, U) : void 0;
            if (!I(U, Y, ie))
              throw L(
                "directory_rule",
                Error(
                  "a sockets-directory component is not a private-or-sticky directory owned by us or root \u2014 refusing to use it",
                ),
                z(N, U, !C(U.uid, Y, ie)),
              );
            if (te) P = !0;
          }
        }
        if (D(N)) break;
      }
      return { startExists: P, deepestExisting: j, sawSymlink: X };
    },
    k = M(e),
    x = await O(k, !1),
    v = !x.startExists,
    T;
  try {
    T = await H(e);
  } catch (g) {
    if (!q(g)) throw g;
  }
  if (v && x.deepestExisting === k) throw ve();
  if (v) {
    let g = [],
      A = (R) => {
        if (!R.isDirectory() || (n !== void 0 && !u(R.uid)))
          throw L(
            "raced",
            Error(
              "a sockets-directory component appeared while being created and is not our directory \u2014 refusing to use it",
            ),
          );
      };
    for (let R = k; R !== x.deepestExisting && !D(R); R = M(R)) g.unshift(R);
    for (let R of g)
      try {
        await oe(R, { mode: 448 });
      } catch (P) {
        if (q(P) && x.sawSymlink) throw ve();
        if (b(P) !== "EEXIST") throw P;
        A(await H(R));
      }
    if (!(await O(k, !0)).startExists)
      throw L("raced", Error("sockets base directory vanished while being set up"));
  }
  if (T === void 0) {
    try {
      await oe(e, { mode: 448 });
    } catch (g) {
      if (b(g) !== "EEXIST") throw g;
    }
    T = await H(e);
  }
  if ((r(T), (T.mode & 511) !== 448)) await Ie(e, 448);
}
async function HMd(e) {
  if (!ae(e))
    throw new CT(
      e === ""
        ? "--messaging-socket-path was given an empty value (an unset shell variable?). Pass an absolute socket path."
        : `--messaging-socket-path must be an absolute path, got: ${e}`,
    );
  if (e.split("/").includes(".."))
    throw new CT(`--messaging-socket-path must not contain '..' segments, got: ${e}`);
  let r = e.split("/").at(-1);
  if (r === "" || r === ".")
    throw new CT(`--messaging-socket-path must name a socket file inside a directory, got: ${e}`);
  let u = Ye(e).replace(/\/+$/, "");
  if (u === "" || !u.startsWith("/") || he(u) === "")
    throw new CT(`--messaging-socket-path must name a socket file inside a directory, got: ${e}`);
  if (!A7(u) || !A7(e))
    throw new CT(`--messaging-socket-path must be a local socket path, got: ${e}`);
  if (Buffer.byteLength(u) > ne)
    throw new CT(
      `--messaging-socket-path is too long for a Unix socket (${Buffer.byteLength(u)} bytes, max ${ne}): ${u}. Choose a shorter path, e.g. under $XDG_RUNTIME_DIR or /tmp/<private-dir>.`,
    );
  let f = M(u),
    o =
      "Use a private directory you own that only you use, e.g. mkdir -m 700 <dir> (or chmod 700 an existing one).",
    p = (_) => {
      if (_.isSymbolicLink())
        throw new CT(
          `--messaging-socket-path directory must be a real directory, not a symlink: ${f}. ${o}`,
        );
      if (!_.isDirectory())
        throw new CT(`--messaging-socket-path parent is not a directory: ${f}.`);
      let D = process.getuid?.();
      if (D !== void 0 && _.uid !== D)
        throw new CT(
          `--messaging-socket-path directory ${f} is not owned by you (uid ${_.uid}). ${o}`,
        );
      if ((_.mode & 63) !== 0)
        throw new CT(
          `--messaging-socket-path directory ${f} is not private (mode ${(_.mode & 4095).toString(8)}); the socket directory must be mode 0700 so no other user or group can reach or replace the socket. ${o}`,
        );
    },
    w = async () => {
      try {
        return await H(f);
      } catch (_) {
        let D = b(_);
        if (q(_)) return;
        if (D === "ENOTDIR" || D === "EACCES" || D === "ELOOP" || D === "ENAMETOOLONG")
          throw new CT(
            `--messaging-socket-path directory is not usable: ${f} (${D}). Fix the path or its permissions, or choose another path. ${o}`,
          );
        throw new CT(
          `--messaging-socket-path directory could not be examined: ${f} (${D ?? String(_)}). ${o}`,
        );
      }
    },
    S = await w();
  if (S !== void 0) return (p(S), u);
  let h = process.getuid?.(),
    y = [];
  for (let _ = M(f); ; _ = M(_)) {
    let D;
    try {
      D = await H(_);
    } catch (O) {
      if (!q(O)) throw new CT(`--messaging-socket-path: cannot inspect ${_} (${b(O) ?? O}). ${o}`);
      y.unshift(_);
    }
    if (D !== void 0) {
      if (h !== void 0 && D.uid !== h && D.uid !== 0)
        throw new CT(
          `--messaging-socket-path: ${_} ${D.isSymbolicLink() ? "is a symlink" : "is a directory"} owned by another user \u2014 refusing to create your sockets directory ${D.isSymbolicLink() ? "through" : "inside"} it. ${o}`,
        );
      break;
    }
    if (M(_) === _) break;
  }
  let C = !1;
  try {
    for (let _ of y)
      try {
        await oe(_, { mode: 448 });
      } catch (D) {
        if (b(D) !== "EEXIST") throw D;
        let O = await H(_);
        if (!O.isDirectory() || (h !== void 0 && O.uid !== h))
          throw new CT(
            `--messaging-socket-path: ${_} appeared while your sockets directory was being created and is not a directory you own \u2014 refusing to use it. ${o}`,
          );
      }
    try {
      await oe(f, { mode: 448 }), (C = !0);
    } catch (_) {
      if (b(_) !== "EEXIST") throw _;
    }
  } catch (_) {
    if (_ instanceof CT) throw _;
    throw new CT(
      `--messaging-socket-path directory ${f} does not exist and could not be created (${b(_) ?? _}). ${o}`,
    );
  }
  let I = await w();
  if (I === void 0)
    throw new CT(`--messaging-socket-path directory ${f} vanished while being set up. ${o}`);
  if (!C) return (p(I), u);
  return (p(I), u);
}
async function NMd(e, n, r = {}) {
  l().startInFlight = !0;
  try {
    return await mn(e, n, r);
  } finally {
    l().startInFlight = !1;
  }
}
async function mn(e, n, r = {}) {
  let f = r.profileStartup ? performance.now() : void 0,
    o = (h) => {
      if (f === void 0) return;
      let y = performance.now();
      cs(h, y - f, f), (f = y);
    };
  if (
    ((l().lastStartFailureCause = "bind_failed"), (l().lastStartDegradedCause = void 0), !A7(e))
  ) {
    if (
      (t(
        `[uds-messaging] Refusing socket path \u2014 ${"not a usable local socket address (a remote/UNC path, or a pipe name with extra segments or a trailing dot/space)"}: ${e}`,
        { level: "error" },
      ),
      V(),
      (l().lastStartFailureCause = "path_refused"),
      r.isExplicit)
    )
      throw new CT(
        `--messaging-socket-path ${e} is not a usable local socket address (a remote/UNC path, or a pipe name with extra segments or a trailing dot/space).`,
      );
    return;
  }
  if (!r.isExplicit && !0 && !ae(e)) e = pe(e);
  if (r.isExplicit) {
    if (((e = await HMd(e)), (await _e(e)) === "live"))
      throw new CT(
        `--messaging-socket-path points to a live socket: ${e}. Another process is listening there. Remove it or choose a different path.`,
      );
  } else {
    let h = M(e);
    try {
      await Ae(h);
    } catch (y) {
      let C = ln(y) ? await zWo() : void 0,
        I = C === void 0 ? void 0 : pe(zdl(C)),
        _ = I === void 0 ? void 0 : K(I, "..");
      if (I === void 0 || _ === void 0 || _ === h) return Ce(h, y, $e(y));
      let D = Pe(y);
      t(
        `[uds-messaging] sockets directory ${h} refused (${d(y)}${D ? `; refused component: ${D}` : ""}); trying the per-uid fallback ${_}`,
        { level: "warn" },
      );
      try {
        await Ae(_);
      } catch (O) {
        return Ce(_, O, $e(O));
      }
      (e = I), me("primary_dir_refused_fell_back");
    }
  }
  if (r.isExplicit)
    try {
      await ce(e);
    } catch {}
  if (((l().activeSocketPath = e), (l().hostNamedSocket = r.isExplicit === !0), r.profileStartup))
    Cs("uds_inbox_dir_ready");
  o("setup_uds_dir_ms");
  let p, w;
  try {
    p = Ve({ allowHalfOpen: !0 }, (h) => {
      l().connectedClients.add(h),
        t("[uds-messaging] Client connected"),
        nn(h),
        h.on("close", () => {
          l().connectedClients.delete(h), t("[uds-messaging] Client disconnected");
        });
    });
  } catch (h) {
    ee(), t(`[uds-messaging] Failed to create server: ${String(h)}`, { level: "error" }), V();
    return;
  }
  p.on("error", (h) => {
    t(`[uds-messaging] Server error: ${h.message}`, { level: "error" });
  }),
    (l().authRequired = r.requireAuth ?? rXr()),
    (l().firstLineDeadlineMs = r.firstLineDeadlineMs ?? eti);
  let S = Iyd();
  l().activeTokens = S;
  try {
    if (r.isExplicit) {
      if (!(await re(p, e))) throw Error("listen EADDRINUSE on the requested socket path");
    } else (e = await on(p, e)), (l().activeSocketPath = e);
    if (r.profileStartup) Cs("uds_inbox_listening");
    o("setup_uds_listen_ms");
    {
      let v = await zWo(),
        T = process.getuid?.();
      l().peerDirOwnerUids = [
        ...(T !== void 0 ? [T] : []),
        ...(v !== void 0 && v !== T ? [v] : []),
      ];
    }
    p.unref();
    let h = Ut(async () => {
      t("[uds-messaging] Shutting down"), await Z(p, e, n);
    });
    (w = h), await Ie(e, 384);
    let y = void 0,
      C = performance.now(),
      I = l().keyPublish,
      _ = () => l().activeTokens === S,
      D = () => {
        if (performance.now() - C > l().keyPublishRegisterWaitMs && !Yo()) OOa(e, n).catch(i);
      },
      O = (async () => {
        try {
          await I?.catch(() => {}), (l().pendingKeyFile = K(Fve(), oti(process.pid, e))), hn();
          let v = await Myd(e, S.peerToken, n, {
            sweepPermitted: await DBt(),
            profileStartup: r.profileStartup,
            stillWanted: _,
          });
          if (!_()) return (await COa(v, n), "published");
          return ((l().activeKeyFile = v), D(), "published");
        } catch (v) {
          if (((y = v), !_())) return "published";
          if (l().authRequired)
            return (
              t(
                `[uds-messaging] Failed to publish the inbox auth key: no other session can authenticate, so this inbox is not advertised to them; this session's own children still reach it: ${Ase(d(v))}`,
                { level: "error" },
              ),
              me("key_publish_failed"),
              "unadvertised"
            );
          return (
            t(
              `[uds-messaging] Failed to publish the inbox auth key; peers will send unauthenticated (accepted: auth is optional on this platform): ${Ase(d(v))}`,
              { level: "warn" },
            ),
            me("key_publish_failed"),
            D(),
            "degraded"
          );
        } finally {
          if (((l().pendingKeyFile = void 0), r.profileStartup)) Cs("uds_inbox_key_published");
        }
      })();
    if (((l().keyPublish = O), r.isExplicit)) {
      let v = await O;
      if (!_()) return;
      if (v === "unadvertised")
        throw (
          (l().lastStartFailureCause = "key_publish_failed"),
          await Z(p, e, n, { settleHeld: !1 }),
          h(),
          V(),
          new CT(
            `--messaging-socket-path: bound ${e} but could not publish its auth key (${b(y) ?? y}); peers could not authenticate, so the inbox was closed. Check that the session registry directory is writable by you.`,
          )
        );
    }
    o("setup_uds_publish_ms"),
      h0.set("CLAUDE_CODE_MESSAGING_SOCKET", e),
      h0.set("CLAUDE_CODE_MESSAGING_TOKEN", S.childToken),
      hpa(xye(e));
    let k = xye(e);
    return (
      fDi(xe),
      (hN().senderMode = Kdl),
      iSs((v, T, g, A, R) =>
        ANt(
          v,
          { action: "peer_idle_notice", ...T, from: k, ...(A ? gn() : {}) },
          {
            ...(g !== void 0 && { expectPeerPid: g }),
            ...(R !== void 0 && { expectPeerProcStart: R }),
            storageV5: n,
          },
        ),
      ),
      pHi(
        (v, T, g, A) =>
          ANt(
            v,
            { action: "artifact_replies_yielded", ...T, from: k },
            {
              ...(g !== void 0 && { expectPeerPid: g }),
              ...(A !== void 0 && { expectPeerProcStart: A }),
              storageV5: n,
            },
          ),
        k,
      ),
      lSs((v) => kpa(v)),
      uDi((v, T, g) => {
        let A = v.origin?.kind === "peer" ? v.origin : void 0,
          R = A?.from;
        if (typeof R !== "string") return;
        let P = tSs(R, e, A?.verifiedPeerPid);
        if (P === void 0) {
          t(
            `[uds-messaging] hold-receipt skipped: reply address unshaped or outside our socket namespace (${oT(R)})`,
          );
          return;
        }
        return ANt(
          P,
          {
            action: "peer_message_status",
            ...(T === "refused" ? { status: "expired", status_detail: "refused" } : { status: T }),
            reason: pn(T),
            from: k,
            ...(typeof A?.msg_id === "string" && { orig_msg_id: A.msg_id }),
            ...(T === "dropped" &&
              g !== void 0 && { drop_reason: g.dropReason, dropped_msg_ids: g.droppedMsgIds }),
          },
          {
            ...(A?.verifiedPeerPid !== void 0 && { expectPeerPid: A.verifiedPeerPid }),
            ...(A?.verifiedPeerProcStart !== void 0 && {
              expectPeerProcStart: A.verifiedPeerProcStart,
            }),
            storageV5: n,
          },
        ).catch((j) =>
          t(`[uds-messaging] hold-receipt send failed to ${oT(R)}: ${Ase(String(j))}`),
        );
      }),
      t(`[uds-messaging] Listening: ${e}`, { level: "info" }),
      t(
        `[uds-messaging] Inject messages (auth line ${l().authRequired ? "REQUIRED" : "optional"} here): { echo '{"type":"auth","token":"'"$CLAUDE_CODE_MESSAGING_TOKEN"'"}'; echo '{"type":"user","message":{"role":"user","content":"hello"}}'; } | socat - UNIX-CONNECT:${e}`,
      ),
      t(
        `[uds-messaging] Connect when the data is ready (e.g. out=$(cmd); printf '%s\\n' "$out" | ${"nc -N -U"} "$CLAUDE_CODE_MESSAGING_SOCKET" \u2014 or the socat form above): a connection that sends no complete line within ${l().firstLineDeadlineMs} ms is closed`,
      ),
      (l().lastStartFailureCause = void 0),
      tn(p, e, n, h)
    );
  } catch (h) {
    if (h instanceof CT) throw h;
    if (r.isExplicit) {
      let y = b(h);
      if (w !== void 0)
        throw (
          await Z(p, e, n, { settleHeld: !1 }),
          w(),
          V(),
          (l().lastStartFailureCause = "post_bind_setup_failed"),
          new CT(
            `--messaging-socket-path: bound ${e} but could not finish setting the socket up (${y ?? String(h)}); the inbox was closed. The filesystem there may not support socket permissions \u2014 choose another directory.`,
          )
        );
      ee(), V();
      let C =
        y === "ENAMETOOLONG"
          ? "the path is too long for a Unix socket (max ~104 bytes); choose a shorter one"
          : y === "EADDRINUSE"
            ? "something already exists at that path and could not be replaced; remove it or choose another path"
            : y === "EACCES" || y === "EPERM"
              ? "permission denied in that directory"
              : "the socket could not be created there";
      throw new CT(`--messaging-socket-path: cannot bind at ${e} (${y ?? String(h)}): ${C}.`);
    }
    if (w !== void 0)
      await Z(p, e, n, { settleHeld: !1 }),
        w(),
        (l().lastStartFailureCause = "post_bind_setup_failed");
    if (b(h) === "ENAMETOOLONG")
      t(
        `[uds-messaging] Socket path too long (${e.length} bytes, max ~104): ${e}. Try a shorter --messaging-socket-path, or set CLAUDE_CODE_TMPDIR or $XDG_RUNTIME_DIR to a shorter directory.`,
        { level: "error" },
      );
    else t(`[uds-messaging] Failed to start: ${h}`, { level: "error" });
    ee(), V();
    return;
  }
}
function pn(e) {
  switch (e) {
    case "held":
      return "Your message is held for the recipient user's approval before it reaches their Claude session (permission-mode parity).";
    case "denied":
      return "The recipient user declined your message; it was not delivered to their Claude session.";
    case "expired":
      return "Your held message expired without approval and was not delivered to the recipient's Claude session.";
    case "delivered":
      return "Your previously-held message was approved and released to the recipient's Claude session.";
    case "refused":
      return "The recipient session is not accepting cross-session messages (the feature is off there, or a setting or policy there refuses them); your message was not delivered to its Claude.";
    case "dropped":
      return "The recipient's session dropped your message at its inbox (rate limit, duplicate, relay loop, or full queue); it was not delivered and will not be.";
  }
}
function gn() {
  let e = Kdl();
  return e === void 0 ? {} : { from_mode: e };
}
function Kdl() {
  if (!Yzn()) return;
  let e = So().inbound.getCurrentMode;
  if (e)
    try {
      return _mn(e());
    } catch {
      return;
    }
  let n = So().inbound.modeAtUnwire;
  return n !== void 0 ? _mn(n) : void 0;
}
function Te(e) {
  return q_d(e) ? e : void 0;
}
function ge(e, n, r) {
  return Se({
    selfSentAncestry: n,
    verifiedPeerPid: e,
    childTokenPresented: r === "child",
    needsVerdict: mDi(),
    platform: E(),
  });
}
function hn() {
  if (!process.listeners("exit").includes(Vdl)) process.on("exit", Vdl);
}
function Vdl() {
  try {
    let { activeKeyFile: e, pendingKeyFile: n } = l();
    for (let r of new Set([e, n])) {
      if (r === void 0) continue;
      try {
        He(r);
      } catch {}
    }
  } catch {}
}
export {
  ZWd,
  eGd,
  tGd,
  J_s,
  Q_s,
  Z_s,
  nGd,
  eSs,
  Wxi,
  Gxi,
  oGd,
  tSs,
  rGd,
  LMd,
  zdl,
  sGd,
  HMd,
  NMd,
  Kdl,
  Vdl,
};
