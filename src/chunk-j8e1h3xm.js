// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { Y_e } from "/$bunfs/root/chunk-cvwep0y9.js";
import { s8, fqe, Utr } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Qo, wu } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { o, T, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Un } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Xr, Bn } from "/$bunfs/root/chunk-ttrycs6v.js";
import { Ve, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { qB } from "/$bunfs/root/chunk-z2nt9qcx.js";
import { Ig, KR, YT } from "/$bunfs/root/chunk-1qref4py.js";
import { Zvn } from "/$bunfs/root/chunk-nmxv13n0.js";
import { iwe } from "/$bunfs/root/chunk-pmpqrf6z.js";
import { Oc } from "/$bunfs/root/chunk-d939eqp9.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { E_ } from "/$bunfs/root/chunk-q2btnq5p.js";
import { stat as L } from "fs/promises";
var R = 5000,
  W = Y_e();
var j = { teardown: () => {}, pulseIfClientPresent: () => {} };
async function Y() {
  let e = s.CLAUDE_CLIENT_PRESENCE_FILE;
  if (!e) return !1;
  if (Qo(e) && !wu(e)) return !1;
  try {
    return (await L(e), !0);
  } catch (r) {
    if (!q(r)) t(`[presence] client-presence-marker stat failed: ${r}`);
    return !1;
  }
}
function Jsr(e, r, i, u = () => Promise.resolve(!1)) {
  if (gt()) return j;
  let h = { sessionId: e, baseUrl: r, getAuthHeaders: i, onUnauthorized: u },
    n = `[presence session=${e}]`,
    _ = null,
    S = 0,
    g = Promise.resolve(),
    v = async (P, y) => {
      let w = await h.getAuthHeaders();
      if (w === null) return (t(`${n} ${P} skipped (no credential to send under)`), null);
      if (!Un()) return (t(`${n} ${P} skipped (non-first-party provider)`), null);
      let E = `${h.baseUrl}/v1/code/sessions/${h.sessionId}/client/presence`;
      return (
        t(`${n} ${P} \u2192 ${E}`),
        On.post(
          E,
          { client_id: W, ...y },
          {
            headers: { ...w, "anthropic-version": "2023-06-01", "anthropic-client-platform": E_() },
            timeout: R,
            validateStatus: () => !0,
          },
        ).then(
          (A) => {
            if (A.status >= 400) t(`${n} ${P} got ${A.status}`);
            let I = A.config?.headers?.get?.("Authorization");
            return {
              status: A.status,
              sentHeaders:
                typeof I === "string" ? { ...w, Authorization: I } : qB(A.config) ? null : w,
            };
          },
          (A) => (
            t(`${n} ${P} failed: ${On.isAxiosError(A) ? (A.code ?? "request_error") : "error"}`),
            null
          ),
        )
      );
    },
    b = async (P) => {
      let y = P.clear === !0 ? "clear" : "pulse";
      if (!Un()) {
        t(`${n} ${y} skipped (non-first-party provider)`);
        return;
      }
      try {
        let w = await v(y, P);
        if (
          w?.status === 401 &&
          (w.sentHeaders === null || (await h.onUnauthorized(w.sentHeaders, "first")))
        ) {
          t(
            `${n} ${y} retrying ${w.sentHeaders === null ? "once: the first went with no credential" : "after credential refresh"}`,
          );
          let E = await v(y, P);
          if (E?.status === 401 && E.sentHeaders !== null)
            h.onUnauthorized(E.sentHeaders, "resend").catch(() => {});
        }
      } catch (w) {
        t(`${n} ${y} skipped (credential unavailable: ${w instanceof Error ? w.name : "error"})`);
      }
    },
    k = () => {
      let P = Date.now();
      (S = P), (_ ??= new Date(P).toISOString());
      let y = b({ connected_at: _ });
      return ((g = g.then(() => y)), y);
    },
    x = () => {
      if (fqe() === !1) {
        t(`${n} pulse skipped (terminal blurred)`);
        return;
      }
      if (Date.now() - S < R) return;
      k();
    },
    F = s8(x),
    H = Utr(() => {
      let P = fqe();
      if (
        (t(`${n} terminal focus \u2192 ${P === void 0 ? "unknown" : P ? "focused" : "blurred"}`),
        P === !0)
      )
        x();
    });
  t(`${n} wired`);
  let B = !1;
  return {
    teardown() {
      if (B) return;
      if (((B = !0), F?.(), (F = null), H?.(), (H = null), _ !== null))
        g.then(() => b({ clear: !0 }));
      _ = null;
    },
    pulseIfClientPresent() {
      if (B || Date.now() - S < R) return;
      Y().then((P) => {
        if (P && !B && Date.now() - S >= R)
          t(`${n} client-presence-marker active \u2192 pulse`), k();
      });
    },
  };
}
var V = f(() =>
  Fn({
    pid: T().int(),
    procStart: o()
      .optional()
      .catch(void 0),
    createdAt: T(),
    titleSha: o().optional(),
    usedAt: T().optional(),
  }),
);
function O(e) {
  if (typeof e !== "object" || e === null || Array.isArray(e)) return [];
  return Object.entries(e).flatMap(([r, i]) => {
    let u = V().safeParse(i);
    if (!u.success) return [];
    let { procStart: h, ...n } = u.data;
    return [[r, h === void 0 ? n : { ...n, procStart: h }]];
  });
}
var K = 300000,
  X = 2592000000,
  M = 20,
  Z = 15000,
  J = /^(session|cse)_[A-Za-z0-9_-]+$/;
async function z() {
  if (gt()) return !1;
  let { getFeatureValue_CACHED_MAY_BE_STALE: e } = await import("/$bunfs/root/chunk-3jsk2z4y.js");
  return e("tengu_bridge_placeholder_sweep", !0);
}
function D(e) {
  let r = Xr();
  return ((r.placeholderWriteChain = r.placeholderWriteChain.then(e, e)), r.placeholderWriteChain);
}
function Y9a(e, r, i) {
  return D(async () => {
    if (!(await z())) return;
    let u = await YT(),
      h = {
        pid: process.pid,
        procStart: u,
        createdAt: Date.now(),
        ...(r !== void 0 && { titleSha: po(r) }),
      };
    await Ve((n) => {
      let _ = O(n.replBridgePlaceholders),
        S = _.filter(([b]) => !C(b, e)),
        g = r === void 0 ? _.find(([b]) => C(b, e))?.[1] : void 0;
      S.push([
        e,
        {
          ...h,
          ...(g?.titleSha !== void 0 && { titleSha: g.titleSha }),
          ...(g?.usedAt !== void 0 && { usedAt: g.usedAt }),
        },
      ]),
        S.sort((b, k) => k[1].createdAt - b[1].createdAt);
      let v = S.slice(M);
      if (v.length > 0)
        t(
          `[bridge:placeholder] evicting ${v.length} record(s) past cap: ${v.map(([b]) => b).join(", ")}`,
        );
      return { ...n, replBridgePlaceholders: Object.fromEntries(S.slice(0, M)) };
    }, i);
  });
}
async function X9a() {
  try {
    let e = O(_e().replBridgePlaceholders).map(([, u]) => u),
      r = 1,
      i = new Set();
    for (let u of e) {
      if (u.pid === process.pid || i.has(u.pid)) continue;
      if (u.procStart !== void 0 ? Oc(u.pid) && (await KR(u.pid, u.procStart)) : Oc(u.pid))
        i.add(u.pid), r++;
    }
    return r;
  } catch {
    return 0;
  }
}
function Qsr(e, r) {
  return D(async () => {
    await Ve((i) => {
      let u = Object.keys(i.replBridgePlaceholders ?? {}).filter((n) => C(n, e));
      if (u.length === 0) return i;
      let h = { ...i.replBridgePlaceholders };
      for (let n of u) delete h[n];
      return { ...i, replBridgePlaceholders: h };
    }, r);
  });
}
function J9a(e, r) {
  return D(async () => {
    await Ve((i) => {
      let u = O(i.replBridgePlaceholders).filter(([n, _]) => C(n, e) && _.usedAt === void 0);
      if (u.length === 0) return i;
      let h = { ...i.replBridgePlaceholders };
      for (let [n, _] of u) h[n] = { ..._, usedAt: Date.now() };
      return { ...i, replBridgePlaceholders: h };
    }, r);
  }).catch((i) => {
    t(`[bridge:placeholder] use stamp failed: ${d(i)}`, { level: "error" });
  });
}
function C(e, r) {
  return Bn(e) === Bn(r);
}
async function Q(e) {
  if (Ig(e.pid)) return !0;
  return Oc(e.pid) && !(await KR(e.pid, e.procStart));
}
function ncs(e) {
  if (
    e === "invalid" ||
    e === "skipped_superseded" ||
    e === "skipped_owner_changed" ||
    e === "skipped_hybrid_organization"
  )
    return !0;
  return typeof e === "number" && e < 500 && e !== 401 && e !== 408 && e !== 429;
}
function U(e) {
  if (!e) return;
  let r = iwe(e.replace(/\.\d+/, ""));
  if (Number.isNaN(r)) return;
  let i = /\.(\d+)/.exec(e)?.[1] ?? "";
  return `${r}.${i.replace(/0+$/, "")}`;
}
async function ee(e, r, i) {
  if (!(await Q(r))) return "keep";
  if (r.usedAt !== void 0) return N("used_marker");
  let { session: u, notFound: h } = await Zvn(e, {
    baseUrl: i.baseUrl,
    getAccessToken: i.getAccessToken,
  });
  if (h) return "remove";
  if (!u) return "keep";
  if (r.titleSha !== void 0) {
    if (typeof u.title !== "string")
      return (t(`[bridge:placeholder] session GET carried no title for ${e}; keeping`), "keep");
    if (po(u.title) !== r.titleSha) return N("retitled");
  }
  let n = u.connection_status;
  if (n !== void 0 && n !== "disconnected")
    return n === "connected" ? "keep_connected" : "keep_unreadable";
  let _ = U(u.created_at),
    S = U(u.updated_at);
  if (_ === void 0 || S === void 0) return "keep_unreadable";
  if (S !== _)
    return (
      N("updated_at"),
      n === void 0 ? "remove_active_no_connection_state" : "remove_active_disconnected"
    );
  let g = O(_e().replBridgePlaceholders).find(([b]) => C(b, e))?.[1];
  if (g === void 0) return "remove";
  if (g.pid !== r.pid || g.procStart !== r.procStart || g.createdAt !== r.createdAt) return "keep";
  if (g.usedAt !== void 0) return N("used_marker");
  let v = await i.archive(e);
  if (!ncs(v))
    return (m("bridge_placeholder_sweep", typeof v === "number" ? `http_${v}` : v), "keep");
  return (
    c("bridge_placeholder_sweep"),
    t(`[bridge:placeholder] archived orphaned placeholder ${e} (status=${v})`),
    "remove"
  );
}
function Q9a(e) {
  let r = Xr();
  if (r.placeholderSweepStarted) return Promise.resolve();
  return (
    (r.placeholderSweepStarted = !0),
    (async () => {
      if ((await G(e.startDelayMs ?? Z), !(await z()))) return;
      let i = _e().replBridgePlaceholders;
      if (!i) return;
      let u = e.skipSessionId ? Bn(e.skipSessionId) : void 0,
        h = O(i),
        n = new Set(h.map(([g]) => g)),
        _ = Object.keys(i).filter((g) => !n.has(g)),
        S = {
          keep_connected: 0,
          keep_unreadable: 0,
          remove_active_disconnected: 0,
          remove_active_no_connection_state: 0,
        };
      for (let [g, v] of h) {
        let b = Date.now() - v.createdAt;
        if (Math.abs(b) < K || Bn(g) === u) continue;
        if (!J.test(g)) {
          _.push(g);
          continue;
        }
        let k = await ee(g, v, e);
        if (k !== "remove" && k !== "keep") S[k]++, t(`[bridge:placeholder] ${g}: ${k}`);
        if (!(k === "keep" || k === "keep_connected" || k === "keep_unreadable") || b > X)
          _.push(g);
      }
      if (Object.values(S).some((g) => g > 0))
        a("bridge_placeholder_sweep", "not_archived_on_server_state", S);
      if (_.length > 0)
        await Ve((g) => {
          if (!g.replBridgePlaceholders) return g;
          let v = { ...g.replBridgePlaceholders };
          for (let b of _) delete v[b];
          return { ...g, replBridgePlaceholders: v };
        }, e.storageV5);
    })().catch((i) => {
      t(`[bridge:placeholder] sweep failed: ${d(i)}`, { level: "error" });
    })
  );
}
function N(e) {
  return (l("tengu_bridge_placeholder_used_session", { signal: p(e) }), "remove");
}
async function Z9a() {
  return;
}
function Mgo(e) {}
function Dgo(e, r) {}
export { Jsr, Y9a, X9a, Qsr, J9a, ncs, Q9a, Z9a, Mgo, Dgo };
