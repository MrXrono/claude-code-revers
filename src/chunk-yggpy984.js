// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { da } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Rtn, XO } from "/$bunfs/root/chunk-x38cttzz.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { hxt, $Qa } from "/$bunfs/root/chunk-gbnxb276.js";
import { _s } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ZK, J$ } from "/$bunfs/root/chunk-wpd5bq1b.js";
import { hv, gEn } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Vt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { DMe, B7a } from "/$bunfs/root/chunk-wac1ye0s.js";
import { XBn, aJa, lJa } from "/$bunfs/root/chunk-8y1c73q9.js";
import { gcr } from "/$bunfs/root/chunk-qc865dnd.js";
import { ZF } from "/$bunfs/root/chunk-hewyrh8x.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var O = /^[0-9a-f]{64}$/;
function A(e) {
  let { description: o } = e,
    n = e.input;
  if (typeof n !== "object" || n === null) return !1;
  let r = Object.keys(n),
    g = "content_digest" in n ? n.content_digest : void 0;
  return (
    typeof o === "string" && Rtn(o) && XO(o) && r.length === 1 && typeof g === "string" && O.test(g)
  );
}
function Fsr(e, o) {
  if (!A(e)) return "unshowable";
  return o === !1 ? "proves_no_device" : void 0;
}
function I() {
  let e = new Map();
  return {
    known(o) {
      let n = Math.max(e.get(o) ?? 0, 1);
      return (e.set(o, n), n);
    },
    next(o) {
      let n = (e.get(o) ?? 0) + 1;
      return (e.set(o, n), n);
    },
  };
}
function N() {
  return {
    consentPin: $Qa(),
    generations: I(),
    pointedToCommand: { shown: !1 },
    setAsideSessions: new Set(),
    decided: ze(),
  };
}
var Wdn = new W(N);
import { realpath as D } from "fs/promises";
function $sr(e) {
  let o = { realpath: D, repoRootOf: _s, consentPath: hxt, configHome: ot, ...e.deps },
    { launchDir: n, memory: r } = e,
    g = null,
    k = () =>
      (g ??= (async () => {
        let f = (u) => o.realpath(u).catch(() => u),
          R = await f(n),
          S = C([n, R].map((u) => o.repoRootOf(u)).filter((u) => u !== null)),
          E = C((await Promise.all(S.map(f))).concat(S)),
          [y = null] = S;
        return {
          tracker: lJa({
            launchDir: n,
            projectDir: n,
            repoRoot: y,
            configHome: o.configHome(),
            syncRoot: e.syncRoot,
            memory: r,
            ...(o.tracker !== void 0 && { deps: o.tracker }),
          }),
          launchRoots: C([n, R, ...E]),
          repoRoots: E,
        };
      })());
  return {
    async judge() {
      try {
        let { tracker: f, launchRoots: R, repoRoots: S } = await k(),
          E = await f.current();
        if (e.syncElsewhere !== !1) return "unknown";
        let y = [...XBn(E), ...S];
        if (y.some((b) => b === ZK || !J$(b))) return "unknown";
        let i = o.consentPath();
        if (!i.startsWith("/")) return "unknown";
        let u = await gEn(i, y, o.realpath);
        if (u === !1) return "outside";
        if (u === "unresolvable") return "unknown";
        let v = [i, await o.realpath(i).catch(() => i)];
        if (hv(v, R)) return "in_launch_dir";
        return hv(v, [...r.syncRoots]) ? "in_sync_root" : "in_other_root";
      } catch {
        return "unknown";
      }
    },
  };
}
function q() {
  let e = new Map();
  return {
    reachFor(o) {
      let n = e.get(o);
      if (n !== void 0) return n;
      let r = aJa();
      return (e.set(o, r), r);
    },
  };
}
var Usr = new W(q);
var F = [400, 1200],
  U = 5000,
  Myi =
    "Switch permission modes away and back once to keep this session's mode: it couldn't be saved on the server, so the session may fall back to default after idling.",
  H =
    "Switch permission modes away and back once: this session's mode couldn't be saved on the server.",
  j =
    "This session's permission mode couldn't be saved: the server says the session isn't active. Switch modes away and back once it is.";
function V(e) {
  return (
    e.outcome === "failed" &&
    (e.cause === "network" || (e.cause === "http" && (e.status >= 500 || e.status === 429)))
  );
}
function Bsr({
  manager: e,
  mode: o,
  surface: n,
  sessionId: r,
  superseded: g,
  observedMode: k,
  seededModeReported: f,
  onRefused: R,
  onGaveUp: S,
  onTaken: E,
  linkDown: y,
}) {
  let i = (s) => {
      l("tengu_remote_create_permission_mode_push", {
        surface: p(n),
        mode: p(o),
        kind: p(s.kind),
        posted_mode: p(s.postedMode),
        outcome: p(s.outcome),
        ...("cause" in s && { cause: p(s.cause) }),
        ...("status" in s && { status: s.status }),
        ...(s.attempt !== void 0 && { attempt: s.attempt }),
        session_id: Ce(r),
      });
    },
    u = () => {
      let s = k?.();
      return g() || (s !== void 0 && s !== o && (s !== "default" || (f?.() ?? !1)));
    },
    v = async (s, h, P = Date.now(), T = 1) => {
      let M = new AbortController(),
        w = e.postControlRequest(
          { subtype: "set_permission_mode", mode: s },
          { answerExpected: !1, background: !0, timeoutMs: DMe, signal: M.signal },
        );
      w.response.catch(() => {});
      let _ = await w.posted;
      if ((i({ ..._, kind: h, postedMode: s, attempt: T }), _.outcome === "accepted"))
        return { result: _, response: w.response };
      if ((M.abort(), u()))
        return (
          i({ kind: h, postedMode: s, outcome: "superseded" }), { result: _, response: null }
        );
      let x = F[T - 1];
      if (x !== void 0 && V(_) && Date.now() - P < U) {
        if ((await G(x), !u())) return v(s, h, P, T + 1);
        return (
          i({ kind: h, postedMode: s, outcome: "superseded" }), { result: _, response: null }
        );
      }
      if (
        (i({ kind: h, postedMode: s, outcome: "gave_up" }),
        m("remote_create_mode_push", `${h}_gave_up`),
        !(_.outcome === "failed" && _.cause === "closed"))
      )
        S?.(_.outcome === "session_inactive" ? j : h === "push" ? Myi : H);
      return { result: _, response: null };
    },
    b = (s) => {
      s.then(
        () => {
          i({ kind: "push", postedMode: o, outcome: "taken" }),
            E?.(),
            c("remote_create_mode_push"),
            t(`[remote] The session took its create's ${o} permission mode as a live request`);
        },
        (h) => {
          let P = ZF(h);
          if (
            (t(
              `[remote] The create's ${o} permission mode push was not taken (${P}): ${da(d(h), { maxCodeUnits: 200 })}`,
            ),
            !(
              P === "server_error" ||
              ((P === "disconnected" || P === "not_connected") && y !== void 0 && !y())
            ))
          ) {
            i({ kind: "push", postedMode: o, outcome: "unanswered" }),
              a("remote_create_mode_push", "unanswered");
            return;
          }
          if (
            (i({ kind: "push", postedMode: o, outcome: "refused" }),
            a("remote_create_mode_push", "refused"),
            u() || o === "default")
          )
            return;
          let M = v("default", "converge");
          M.then(({ response: w }) =>
            w?.catch((_) => {
              t(
                `[remote] The default mode sent after that refusal was not taken either: ${da(d(_), { maxCodeUnits: 200 })}`,
              );
            }),
          ),
            R?.(M.then(({ result: w }) => w));
        },
      );
    };
  return v(o, "push").then(({ result: s, response: h }) => {
    if (h !== null) b(h);
    return s;
  });
}
function j9a({ posted: e, mode: o, latch: n, retire: r, now: g = Date.now }) {
  let k = e.then(
    (f) => f.outcome === "accepted",
    () => !1,
  );
  return (
    k.then((f) => {
      if (f) r();
      else n.notTakenAtMs ??= g();
    }),
    async ({ submittedAtMs: f }) => {
      let R = f ?? g();
      if (await k) return;
      if (R - (n.notTakenAtMs ?? R) < B7a)
        return {
          go: !1,
          reason: `the session's ${o} permission mode couldn't be saved on the server first`,
        };
      r();
      return;
    }
  );
}
var J = 60000,
  K = 180000,
  jsr = "Cloud session may be unresponsive. Attempting to reconnect\u2026",
  Wsr =
    "Claude is waiting for you to answer its request and will continue with this message once you do.";
function Gsr(e) {
  return e ? K : J;
}
class Pgo {
  holdsWhileAsked;
  openRequests = new Set();
  watched = null;
  watch(e, o) {
    let n = this.holds();
    if (n) this.clear();
    let r = { onSilent: e, schedule: o, cancel: null };
    if (((this.watched = r), n && this.openRequests.size > 0))
      return (c("remote_response_watch_hold"), !1);
    return (this.start(r), !0);
  }
  clear() {
    this.watched?.cancel?.(), (this.watched = null);
  }
  requestOpened(e) {
    if ((this.openRequests.add(e), this.holds() && this.watched?.cancel))
      this.watched.cancel(), (this.watched.cancel = null), c("remote_response_watch_hold");
  }
  requestClosed(e) {
    if (
      (this.openRequests.delete(e), this.openRequests.size === 0 && this.watched?.cancel === null)
    )
      this.start(this.watched);
  }
  holds() {
    return ((this.holdsWhileAsked ??= gcr()), this.holdsWhileAsked);
  }
  start(e) {
    e.cancel = e.schedule(() => {
      if (this.watched === e) this.watched = null;
      e.onSilent();
    });
  }
}
var Y = "tengu_violin_colophony";
function rBn() {
  try {
    return Vt(Y, !1) === !0;
  } catch {
    return !1;
  }
}
export { Wdn, Fsr, $sr, Usr, Myi, Bsr, j9a, jsr, Wsr, Gsr, Pgo, rBn };
