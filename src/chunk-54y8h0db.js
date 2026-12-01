// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P, ul } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, Tf, u } from "/$bunfs/root/chunk-43ad939j.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { yTe } from "/$bunfs/root/chunk-2f28sjd2.js";
import { KR, tKe } from "/$bunfs/root/chunk-1qref4py.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { join as l } from "path";
function Bvo() {
  return l(ot(), "daemon.status.json");
}
function jvo() {
  return ut.state("daemon-status");
}
async function DOi(s, r) {
  let e = {
    supervisorPid: process.pid,
    supervisorProcStart: tKe(),
    writtenAt: Date.now(),
    workers: s,
  };
  if (ae() && r !== void 0)
    try {
      let n = await r.write(jvo(), y(e, null, 2), { mode: 438 & ~process.umask() });
      if (!n.ok) t(`writeDaemonStatus: ${n.error.code}`);
      return n.ok;
    } catch (n) {
      return (t(`writeDaemonStatus: ${d(n)}`), !1);
    }
  try {
    return (await Xn().atomicWrite(Bvo(), y(e, null, 2)), !0);
  } catch (n) {
    return (t(`writeDaemonStatus: ${d(n)}`), !1);
  }
}
async function LOi(s) {
  if (ae() && s !== void 0) {
    try {
      let r = await s.delete(jvo());
      if (!r.ok) t(`removeDaemonStatus: ${r.error.code}`);
    } catch (r) {
      t(`removeDaemonStatus: ${d(r)}`);
    }
    return;
  }
  try {
    await Xn().delete(Bvo());
  } catch {}
}
async function ows(s) {
  let r;
  if (ae() && s !== void 0) {
    let a;
    try {
      a = await s.readText([jvo()]);
    } catch {
      return null;
    }
    if (!a.ok) return null;
    let i = a.value.items[0];
    if (!i.found) return null;
    r = i.value;
  } else
    try {
      r = await Xn().read(Bvo());
    } catch {
      return null;
    }
  let e = tt(r, !1);
  if (!De(e)) return null;
  if (typeof e.supervisorPid !== "number" || typeof e.workers !== "object" || e.workers === null)
    return null;
  try {
    process.kill(e.supervisorPid, 0);
  } catch {
    return null;
  }
  let n = typeof e.supervisorProcStart === "string" ? e.supervisorProcStart : void 0;
  if (!(await KR(e.supervisorPid, n))) return null;
  return e;
}
var c = 4096,
  m = 200,
  rws = 64,
  p = 32;
function f(s) {
  let r = [],
    e = u({ servedFolder: u({ dir: o().min(1).max(c), sessions: Tf().positive().max(rws) }) });
  for (let n of Object.values(s?.workers ?? {})) {
    let a = e.safeParse(n);
    if (a.success) r.push(a.data.servedFolder);
  }
  return r;
}
async function HOi(s, r) {
  try {
    let e = await ows(r);
    return e?.supervisorPid === s ? f(e) : [];
  } catch (e) {
    t(`readServedFolders: ${d(e)}`);
  }
  return [];
}
function NOi(s) {
  let e = s
      .slice(0, p)
      .map(
        ({ dir: a, sessions: i }) =>
          `serving tools: ${i} ${P(i, "cloud session")} in ${yTe(ul(a), m)}`,
      ),
    n = s.length - e.length;
  return n > 0 ? e.concat(`serving tools: and ${n} more ${P(n, "folder")}`) : e;
}
export { Bvo, jvo, DOi, LOi, ows, rws, HOi, NOi };
