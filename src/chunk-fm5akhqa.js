// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ul } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, T, Tf, x, u } from "/$bunfs/root/chunk-43ad939j.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t, QY, di } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { yTe } from "/$bunfs/root/chunk-2f28sjd2.js";
import { lw } from "/$bunfs/root/chunk-1fvrae1a.js";
import { Ig, o1t, Ub, YT, Qp } from "/$bunfs/root/chunk-1qref4py.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { bue, YB } from "/$bunfs/root/chunk-bshgsv3r.js";
import { ise } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Oc } from "/$bunfs/root/chunk-d939eqp9.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { join as v } from "path";
var Svi = /^[A-Za-z0-9]{1,64}$/,
  B = /^background-[A-Za-z0-9]{1,64}\.jsonl$/,
  S = 80,
  _ = 64,
  L = 8192,
  z = 256,
  w = 32,
  C = 250,
  D = f(() =>
    u({
      v: x(1),
      id: o().regex(Svi),
      owner: Tf().positive().max(2147483647),
      owner_start: o().min(1).max(64).optional(),
      pid: Tf().positive().max(2147483647).optional(),
      pid_start: o().min(1).max(64).optional(),
      pids_in: o().min(1).max(1024).optional(),
      started_at: T().nonnegative(),
      command: o().max(4 * S),
      caller: o().max(4 * _),
      folder: o().min(1).max(4096),
    }),
  );
async function wvi(e) {
  if (!Svi.test(e.id)) return;
  try {
    let n = {
      v: 1,
      id: e.id,
      owner: process.pid,
      owner_start: await YT(),
      pid: e.pid,
      pid_start: e.pid === void 0 ? void 0 : await Qp(e.pid, { skipCache: !0 }),
      pids_in: await y(),
      started_at: Date.now(),
      command: c(e.command, S),
      caller: c(e.caller, _),
      folder: e.folder,
    };
    await Xn().mkdir(ise(), 448), await Xn().writeExclusive(p(e.id), QY(n), 384), await Oel();
  } catch (n) {
    t(`[remote-tools] background command record not written: ${d(n)}`, { level: "warn" });
  }
}
async function Oms(e) {
  await m(l(e)), await m(p(e));
}
function Ims(e) {
  return m(l(e));
}
async function Oel() {
  let e = [];
  try {
    let n = await Xn().list(ise());
    for (let i of n.filter((r) => B.test(r)).slice(0, z)) {
      let r = await sMd(i.slice(11, -6));
      if (r !== void 0 && r !== "ended") e.push(r);
    }
  } catch (n) {
    t(`served background records: ${d(n)}`);
  }
  return e.sort(
    (n, i) =>
      n.folder.localeCompare(i.folder) ||
      n.caller.localeCompare(i.caller) ||
      n.started_at - i.started_at ||
      n.id.localeCompare(i.id),
  );
}
async function sMd(e) {
  if (!Svi.test(e)) return;
  try {
    let n = await Xn().readTail(p(e), L, { noFollow: !0 }),
      i = D().safeParse(di(n.toString("utf8").trim()));
    if (!i.success || i.data.id !== e) return;
    let r = i.data,
      a =
        (r.owner === process.pid && r.owner_start !== void 0 && r.owner_start === (await YT())) ||
        (await k(r.owner, r.owner_start));
    if (a || (await k(r.pid, r.pid_start))) return { ...r, ownerGone: !a };
    if (await A(r)) return (await Oms(e), "ended");
  } catch {}
  return;
}
async function Rjd(e) {
  return U(await Oel(), (n) => !n.ownerGone && e.includes(n.folder));
}
async function xjd(e, n = 1e4) {
  let i = Xn();
  try {
    await i.writeExclusive(
      l(e),
      `{}
`,
      384,
    );
  } catch (a) {
    if (b(a) !== "EEXIST") return "not_asked";
  }
  let r = Date.now() + n;
  while (Date.now() < r)
    if ((await G(C), (await i.lstat(p(e)).catch(() => null)) === void 0))
      return (await Ims(e), "stopped");
  return (await m(l(e))) ? "unanswered" : "pending";
}
function Pjd(e, { now: n, stopHint: i }) {
  if (e.length === 0) return [];
  let r = ["background commands started by cloud sessions:"],
    a;
  for (let s of e.slice(0, w)) {
    let g = `  in ${c(s.folder, 200)}, cloud session ${c(s.caller, _ + 1)}:`;
    if (g !== a) (a = g), r.push(g);
    let P = s.pid === void 0 ? "pid unknown" : `pid ${s.pid}`,
      R = lw(Math.max(0, n - s.started_at));
    r.push(
      `    ${s.id}  ${P}  running ${R}  ${c(s.command, S + 1)}${s.ownerGone ? "  (its serving process is gone: nothing here will stop it)" : ""}`,
    );
  }
  if (e.length > w) r.push(`  and ${e.length - w} more`);
  if (i) r.push("  stop one: claude daemon remote-control stop-shell <id>");
  return r;
}
function p(e) {
  return v(ise(), `background-${e}.jsonl`);
}
function l(e) {
  return v(ise(), `background-${e}.stop.jsonl`);
}
async function k(e, n) {
  return e !== void 0 && Oc(e) && (n === void 0 || (await Ub(e, n)) !== !1);
}
async function A(e) {
  if (
    e.pids_in === void 0 ||
    e.pids_in !== (await y()) ||
    !(await o1t()) ||
    !(await h(e.owner, e.owner_start))
  )
    return !1;
  let { pid: n } = e;
  if (n === void 0 || !(await h(n, e.pid_start))) return !1;
  if (!Ig(n) || E() === "windows") return !0;
  try {
    return (process.kill(-n, 0), !1);
  } catch (i) {
    return b(i) === "ESRCH";
  }
}
async function h(e, n) {
  return Ig(e) || (n !== void 0 && (await Ub(e, n)) === !1);
}
async function y() {
  try {
    return `${await YB()} ${bue()}`;
  } catch {
    return;
  }
}
async function m(e) {
  try {
    return (await Xn().delete(e), !0);
  } catch {
    return !1;
  }
}
function c(e, n) {
  return yTe(ul(e), n);
}
export { Svi, wvi, Oms, Ims, Oel, sMd, Rjd, xjd, Pjd };
