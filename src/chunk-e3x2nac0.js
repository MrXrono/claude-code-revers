// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { obe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { yU, RV } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { L7e, wue, Ub, mY, Qp } from "/$bunfs/root/chunk-1qref4py.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Mp } from "/$bunfs/root/chunk-3z3czdbc.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { lstat as l, readFile as u, rename as f, rm as k, unlink as d } from "fs/promises";
import { uptime as h } from "os";
import { join as D } from "path";
async function zVt(e, r = {}) {
  if (!wue(e)) return "eperm";
  try {
    process.kill(e, r.signal ?? "SIGTERM");
  } catch (n) {
    if (b(n) === "EPERM") return "eperm";
    return "exited";
  }
  let o = Date.now() + (r.gracefulMs ?? 2000);
  while (!0) {
    let n = Date.now() >= o;
    try {
      process.kill(e, 0);
    } catch {
      return "exited";
    }
    if (await L7e(e)) return "exited";
    if (n) return "timed-out";
    await G(50);
  }
}
var S = "daemon.lock";
function iq() {
  return D(ot(), S);
}
function KVt() {
  return ut.state("daemon-lock");
}
function I(e) {
  return e === "EISDIR" || e === "ENXIO";
}
class g {
  logged = !1;
  markLogged() {
    if (this.logged) return !1;
    return ((this.logged = !0), !0);
  }
}
var E = new W(() => new g());
function C() {
  return E.of(F().host);
}
async function v() {
  let e = await l(iq()).catch(() => {
    return;
  });
  return e !== void 0 && e.isSymbolicLink();
}
async function w(e) {
  let r = iq(),
    o = await l(r).catch(() => {
      return;
    });
  if (o === void 0 || o.isFile()) return;
  let n = o.isDirectory()
    ? "directory"
    : o.isFIFO()
      ? "fifo"
      : o.isSocket()
        ? "socket"
        : o.isSymbolicLink()
          ? "symlink"
          : "other non-regular node";
  if (C().markLogged())
    t(`[DaemonLock] ${n} at the lock path (${e}) \u2014 removing it as the legacy path does`, {
      level: "warn",
    });
  await k(r, { recursive: !0, force: !0 }).catch(() => {});
}
var x = 65536;
async function Rul(e, r) {
  if (ae() && r !== void 0) {
    let o = () =>
        r.write(KVt(), y(e, null, 2), {
          precondition: { type: "ifAbsent" },
          mode: 438 & ~process.umask(),
        }),
      n = await o();
    for (let i of [0, 1]) {
      if (n.ok) return !0;
      if (n.error.code === "AlreadyExists") return !1;
      let a = "telemetryCode" in n.error ? n.error.telemetryCode : void 0;
      if (n.error.code !== "Failed" || !obe(a)) break;
      if (a === "ELOOP") {
        if (await v()) return !1;
        break;
      }
      if (i === 1) break;
      await w(a), (n = await o());
    }
    if (n.ok) return !0;
    throw new A(
      `[DaemonLock] Failed to acquire daemon lock: ${n.error.code}${"telemetryCode" in n.error && n.error.telemetryCode ? ` (${n.error.telemetryCode})` : ""}`,
      "[DaemonLock] v5 acquire write failed",
    );
  }
  try {
    return (await RV(iq(), y(e, null, 2)), !0);
  } catch (o) {
    if (b(o) === "EEXIST") return !1;
    throw o;
  }
}
async function xul(e, r) {
  let o = await rre(r);
  if (!o || o.pid !== e.pid || o.startedAt !== e.startedAt) return;
  await sws({ ...o, bgDisabled: !0 }, r);
}
async function rre(e) {
  let r;
  if (e) {
    let n = await e.read([KVt()]);
    if (!n.ok) {
      if (
        !(
          n.error.code === "Failed" &&
          (n.error.telemetryCode === "ENXIO" ||
            n.error.telemetryCode === "EFBIG" ||
            n.error.telemetryCode === "ELOOP" ||
            n.error.telemetryCode === "ENAMETOOLONG")
        )
      )
        throw new A(
          `[DaemonLock] Failed to read daemon lock: ${n.error.code}${"telemetryCode" in n.error && n.error.telemetryCode ? ` (${n.error.telemetryCode})` : ""}`,
          "[DaemonLock] v5 lock read failed",
        );
      let s = await e.delete(KVt());
      if (!s.ok && s.error.code === "Failed") {
        let m = "telemetryCode" in s.error ? s.error.telemetryCode : void 0;
        if (I(m)) await w(m);
      }
      return null;
    }
    let i = n.value.items[0];
    if (!i.found) return null;
    if (i.totalBytes > x) return (await e.delete(KVt()), null);
    r = Buffer.from(i.value).toString("utf8");
    let a = tt(r, !1);
    if (De(a)) {
      if (typeof a.pid === "number" && typeof a.version === "string") return a;
    }
    return null;
  }
  try {
    let n = await l(iq());
    if (!n.isFile() || n.size > 65536)
      return (await k(iq(), { recursive: !0, force: !0 }).catch(() => {}), null);
    r = await u(iq(), "utf8");
  } catch (n) {
    if (q(n)) return null;
    throw n;
  }
  let o = tt(r, !1);
  if (De(o)) {
    if (typeof o.pid === "number" && typeof o.version === "string") return o;
  }
  return null;
}
async function sws(e, r) {
  if (r) {
    let i = await r.write(KVt(), y(e, null, 2), { mode: 438 & ~process.umask() });
    if (!i.ok) {
      let c = "telemetryCode" in i.error ? i.error.telemetryCode : void 0;
      if (c === "LockContended" || c === "LockSuspect") {
        let s = await rre(r);
        if (s?.pid !== e.pid || s?.startedAt !== e.startedAt) return !1;
        i = await r.write(KVt(), y(e, null, 2), { mode: 438 & ~process.umask() });
      }
      if (!i.ok)
        throw new A(
          `[DaemonLock] Failed to replace daemon lock: ${i.error.code}${"telemetryCode" in i.error && i.error.telemetryCode ? ` (${i.error.telemetryCode})` : ""}`,
          "[DaemonLock] v5 replace write failed",
        );
    }
    let a = await rre(r);
    return a?.pid === e.pid && a?.startedAt === e.startedAt;
  }
  let o = await yU(iq(), y(e, null, 2));
  try {
    await f(o, iq());
  } catch (i) {
    let a = b(i);
    if (a === "EEXIST" || a === "EPERM") {
      await d(iq()).catch(() => {});
      try {
        await f(o, iq());
      } catch (c) {
        await d(o).catch(() => {});
        let s = b(c);
        if (s === "EEXIST" || s === "EPERM") return !1;
        throw c;
      }
    } else throw (await d(o).catch(() => {}), i);
  }
  let n = await rre(r);
  return n?.pid === e.pid && n?.startedAt === e.startedAt;
}
async function Pul(e) {
  if (e) {
    let r = await e.delete(KVt());
    if (!r.ok)
      throw new A(
        `[DaemonLock] Failed to remove daemon lock: ${r.error.code}${"telemetryCode" in r.error && r.error.telemetryCode ? ` (${r.error.telemetryCode})` : ""}`,
        "[DaemonLock] v5 lock delete failed",
      );
    return;
  }
  try {
    await d(iq());
  } catch (r) {
    if (!q(r)) throw r;
  }
}
async function ygr(e) {
  let r;
  try {
    r = await u(`/proc/${e}/cmdline`, "utf8");
  } catch {
    return !0;
  }
  let o = r.split("\x00");
  return o[0] === "claude daemon" || o.slice(1, 4).includes("daemon");
}
function p(e) {
  return (
    e !== void 0 &&
    (/(^|\/)claude(\.exe)?$|\/claude-code\/cli\.js$|\/claude\/versions\/[^/\s]+$/.test(e) ||
      e === Mp().target)
  );
}
async function Oul(e) {
  let r = await ue(
    u(`/proc/${e}/cmdline`, "utf8").catch(() => {
      return;
    }),
    1000,
  );
  if (r !== void 0) {
    let n = r.split("\x00"),
      i = /(^|\/)(node|bun)$/.test(L(n, 0)) ? 1 : 0;
    return (
      n[0] === "claude daemon" ||
      (p(n[i]) &&
        /^daemon\0(run\0|--json-path\0[^\0]+\0--log-file\0[^\0]+\0--origin\0service\0$)/.test(
          n.slice(i + 1).join("\x00"),
        ))
    );
  }
  let o = await At("ps", ["-ww", "-o", "args=", "-p", String(e)], { timeout: 1000, useCwd: !1 });
  return p(
    /^(?:(?:\S*\/)?(?:node|bun)\s+)?(\/\S+)\sdaemon\s(?:run(?:\s|$)|--json-path\s\S+\s--log-file\s\S+\s--origin\sservice\s*$)/.exec(
      o.code === 0 ? o.stdout : "",
    )?.[1],
  );
}
var Upn = 2,
  iws = 250;
async function Wvo(e, r, o) {
  if (r === void 0) return !0;
  for (let n = 0; n < o; n++) {
    if (n > 0) await G(iws);
    let i = await Qp(e, { skipCache: n > 0 });
    if (i !== void 0) return i === r;
  }
  return !1;
}
var P = 120000;
function O(e, r = Date.now(), o = h()) {
  return e.startedAt < r - o * 1000 - P;
}
async function _gr(e) {
  let r = mY(e);
  if (r !== void 0) {
    let o = await Ub(e.pid, r);
    if (o === !0) return null;
    if (o === !1) return "pid_recycled";
  }
  return O(e) ? "predates_boot" : null;
}
function szn(e) {
  return mY(e) !== void 0;
}
function Iul() {
  return `Stop it with \`claude daemon stop --any\` (a graceful, socket-based stop); if nothing is running at that pid, delete ${iq()}`;
}
async function eL(e = 1, r) {
  let o = await rre(r);
  if (!o) return null;
  try {
    process.kill(o.pid, 0);
  } catch {
    return null;
  }
  if (!(await ygr(o.pid))) return null;
  if (!(await Wvo(o.pid, mY(o), e))) return null;
  return o;
}
async function Gvo(e) {
  let r = await eL(1, e).catch(() => null);
  if (!r) return { kind: "none" };
  switch (r.origin) {
    case "service":
      return { kind: "service", lock: r };
    case "foreground":
      return { kind: "foreground", lock: r };
    case "transient":
    case void 0: {
      if (!szn(r)) return { kind: "not-stopped", pid: r.pid, outcome: "unverified" };
      let o = await zVt(r.pid);
      return o === "exited"
        ? { kind: "stopped", pid: r.pid }
        : { kind: "not-stopped", pid: r.pid, outcome: o };
    }
    default:
      return (r.origin, { kind: "unknown-origin", lock: r });
  }
}
function xPt(e) {
  switch (e.outcome) {
    case "eperm":
      return `the daemon holding the lock (pid ${e.pid}) is owned by another user and cannot be signalled from this session`;
    case "unverified":
      return `pid ${e.pid} is holding the daemon lock but could not be verified as the daemon, so it was not signalled`;
    case "timed-out":
      return `the daemon holding the lock (pid ${e.pid}) was asked to stop but has not exited yet`;
  }
}
function Sgr(e) {
  return `a background daemon with an unrecognized origin (pid ${e}) holds the daemon lock \u2014 it may have been started by a newer Claude Code, so it was left untouched`;
}
async function Mul(e, r) {
  let o = await eL(1, r).catch(() => null);
  return !!o && o.version !== e;
}
export {
  zVt,
  iq,
  KVt,
  Rul,
  xul,
  rre,
  sws,
  Pul,
  ygr,
  Oul,
  Upn,
  iws,
  Wvo,
  _gr,
  szn,
  Iul,
  eL,
  Gvo,
  xPt,
  Sgr,
  Mul,
};
