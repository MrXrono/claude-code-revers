// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { b, Zo, i_ } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { iot } from "/$bunfs/root/chunk-qm5y7ft5.js";
import { Ho } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { closeSync as W, constants as g, fstatSync as M, openSync as A, writeSync as O } from "fs";
import { isatty as U } from "tty";
var F = 4194304,
  I = 25,
  P = 12,
  Q = 1000,
  D = 2,
  L = Buffer.from("\x1B[0m" + iot),
  f = new WeakMap(),
  v = se(new Set(), (e) => e.clear());
function EDi(e = 1) {
  if (!(e === 1 ? process.stdout.isTTY : U(e))) return { reason: "not_a_tty" };
  let n;
  switch (E()) {
    case "linux":
    case "wsl":
      n = `/proc/self/fd/${e}`;
      break;
    case "macos": {
      let r = K(e);
      if (r === void 0) return { reason: "ttyname_unavailable" };
      n = r;
      break;
    }
    default:
      return { reason: "unsupported_platform" };
  }
  let o;
  try {
    o = A(n, g.O_WRONLY | g.O_NONBLOCK | g.O_NOCTTY | Ho);
  } catch (r) {
    return { reason: "open_failed", errno: b(r) };
  }
  let d = { reason: "not_same_tty" };
  try {
    let r = M(o),
      u = M(e);
    if (r.rdev === u.rdev && r.ino === u.ino) return { fd: o };
  } catch (r) {
    d = { reason: "fstat_failed", errno: b(r) };
  }
  try {
    W(o);
  } catch {}
  return d;
}
function k(e, n, o) {
  if (
    (l("tengu_nonblocking_stdout", {
      result: p(e),
      reason: n === void 0 ? void 0 : p(n),
      errno: o,
    }),
    e === "installed")
  )
    c("terminal_nonblocking_stdout");
  else if (n !== "not_a_tty" && n !== "unsupported_platform")
    a("terminal_nonblocking_stdout", n ?? "write_failed", o === void 0 ? void 0 : { errno: o });
}
function K(e) {
  try {
    return Bun.ant.ttyName(e) ?? void 0;
  } catch {
    return;
  }
}
function iml(e, n = EDi) {
  let o = f.get(process.stdout);
  if (o?.installedWrite !== void 0) return ((o.onEpisodeEnd = e), N(o));
  let d = n();
  if (d.fd === void 0) {
    if (
      (t(`nonBlockingStdout: not installed (${d.reason}${d.errno ? `, ${d.errno}` : ""})`),
      !v.has(d.reason))
    )
      v.add(d.reason), k("skipped", d.reason, i_(d.errno));
    return null;
  }
  let r = {
      fd: d.fd,
      originalWrite: process.stdout.write,
      installedWrite: void 0,
      queue: [],
      queuedBytes: 0,
      dropping: !1,
      blocking: !1,
      timer: void 0,
      retryMs: 0,
      keepUp: { windowStartedMs: Number.NEGATIVE_INFINITY, spentMs: 0 },
      episode: { startedMs: 0, peakQueuedBytes: 0, droppedBytes: 0 },
      onEpisodeEnd: e,
      onExit: () => m(r),
    },
    u = (s, y, R) => {
      let w = typeof y === "string" ? y : void 0,
        q = typeof y === "function" ? y : R;
      if (r.installedWrite === void 0 || r.blocking)
        return r.originalWrite.call(process.stdout, s, w, q);
      return (Y(r, typeof s === "string" ? Buffer.from(s, w) : Buffer.from(s)), q?.(), !0);
    };
  return (
    (r.installedWrite = u),
    (process.stdout.write = u),
    f.set(process.stdout, r),
    process.on("exit", r.onExit),
    t("nonBlockingStdout: active"),
    k("installed"),
    N(r)
  );
}
function N(e) {
  return {
    flush: () => m(e),
    restore: () => h(e),
    isActive: () => e.installedWrite !== void 0,
    queuedBytes: () => e.queuedBytes,
  };
}
function aml({ envOverride: e, isAnt: n, remoteFlag: o }) {
  return e ?? (n || o());
}
function o_r() {
  return f.get(process.stdout)?.installedWrite !== void 0;
}
function r_r() {
  let e = f.get(process.stdout);
  if (e?.installedWrite !== void 0) h(e);
}
function iks() {
  let e = f.get(process.stdout);
  if (e?.installedWrite !== void 0) m(e);
}
function TDi(e) {
  let n = f.get(process.stdout);
  if (n?.installedWrite === void 0) return;
  if (e) m(n);
  n.blocking = e;
}
function S(e, n) {
  try {
    return O(e, n);
  } catch (o) {
    if (b(o) === "EAGAIN") return 0;
    throw o;
  }
}
function Y(e, n) {
  if (n.length === 0) return;
  if (e.queue.length === 0) {
    let o = 0,
      d = 0;
    try {
      if (((o = S(e.fd, n)), o === n.length)) return;
      if (((d = performance.now()), d - e.keepUp.windowStartedMs >= Q))
        e.keepUp = { windowStartedMs: d, spentMs: 0 };
      let r = d,
        u = d;
      while (o > 0 && o < n.length && e.keepUp.spentMs < P && r - u < D) {
        let s = S(e.fd, n.subarray(o));
        o += s;
        let y = r;
        if (((r = performance.now()), (e.keepUp.spentMs += r - y), s > 0)) u = r;
      }
    } catch (r) {
      if (o === 0) {
        _(e, r), process.stdout.write(n);
        return;
      }
    }
    if (o === n.length) return;
    (e.episode = { startedMs: d, peakQueuedBytes: 0, droppedBytes: 0 }),
      B(e, n.subarray(o)),
      T(e, o > 0);
    return;
  }
  if (e.dropping) {
    e.episode.droppedBytes += n.length;
    return;
  }
  if (e.queuedBytes + n.length > F) {
    (e.episode.droppedBytes += e.queuedBytes + n.length),
      (e.queue = []),
      (e.queuedBytes = 0),
      (e.dropping = !0),
      t(
        `nonBlockingStdout: terminal stopped reading; dropped ${e.episode.droppedBytes} queued bytes, will repaint when it resumes`,
        { level: "warn" },
      ),
      B(e, L);
    return;
  }
  B(e, n);
}
function B(e, n) {
  if ((e.queue.push(n), (e.queuedBytes += n.length), e.queuedBytes > e.episode.peakQueuedBytes))
    e.episode.peakQueuedBytes = e.queuedBytes;
}
function T(e, n) {
  (e.retryMs = n ? 0 : Math.min(Math.max(1, e.retryMs * 2), I)),
    (e.timer = setTimeout(C, e.retryMs, e)),
    e.timer.unref();
}
function C(e) {
  e.timer = void 0;
  let n = !1;
  try {
    while (e.queue.length > 0) {
      if (n && e.queue.length > 1) e.queue = [Buffer.concat(e.queue, e.queuedBytes)];
      let o = e.queue[0],
        d = S(e.fd, o);
      if (d === 0) {
        T(e, n);
        return;
      }
      if (((n = !0), (e.queuedBytes -= d), d < o.length)) e.queue[0] = o.subarray(d);
      else e.queue.shift();
    }
  } catch (o) {
    _(e, o);
    return;
  }
  x(e, "drain");
}
function x(e, n) {
  (e.dropping = !1), (e.retryMs = 0);
  try {
    e.onEpisodeEnd({
      durationMs: Math.round(performance.now() - e.episode.startedMs),
      peakQueuedBytes: e.episode.peakQueuedBytes,
      droppedBytes: e.episode.droppedBytes,
      endedBy: n,
    });
  } catch (o) {
    i(o);
  }
}
function m(e) {
  if (e.timer !== void 0) clearTimeout(e.timer), (e.timer = void 0);
  if (e.queue.length === 0) return;
  let n = e.queue;
  (e.queue = []), (e.queuedBytes = 0);
  try {
    for (let o of n) e.originalWrite.call(process.stdout, o);
  } catch (o) {
    _(e, o);
    return;
  }
  x(e, "flush");
}
function _(e, n) {
  t(`nonBlockingStdout: uninstalling (${n})`),
    (e.queue = []),
    (e.queuedBytes = 0),
    h(e),
    k("abandoned", void 0, Zo(n));
}
function h(e) {
  if (e.installedWrite === void 0) return;
  if (process.stdout.write === e.installedWrite) process.stdout.write = e.originalWrite;
  (e.installedWrite = void 0), f.delete(process.stdout), process.off("exit", e.onExit);
  try {
    W(e.fd);
  } catch {}
  m(e);
}
export { EDi, iml, aml, o_r, r_r, iks, TDi };
