// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { kis } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { B, Pr, cd, zr, OUe, oS, mP, tpi, Su, But, _X } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, Zz, b, GUe, dn, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { t, y, Tut, GD, _U, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { TMe } from "/$bunfs/root/chunk-6w9kfknr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { gAt, Fci } from "/$bunfs/root/chunk-km97xqf9.js";
import { DH } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { $er, UD } from "/$bunfs/root/chunk-fec5znh0.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { tKe } from "/$bunfs/root/chunk-1qref4py.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Pct } from "/$bunfs/root/chunk-92yg74mg.js";
import { D0n } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Glt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { _Je } from "/$bunfs/root/chunk-0xbq7p7z.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var _ = 256;
var DRe = (e) => typeof e === "string" && e !== "" && e.length <= _ && !gAt.test(e);
import { randomUUID as k } from "crypto";
import { mkdir as j } from "fs/promises";
import { join as S } from "path";
var D = "bot_protected_tengu_unified_haven";
function a9() {
  return Ir(D, !0) ? !0 : void 0;
}
var N = [
    { min: 0, max: 59 },
    { min: 0, max: 23 },
    { min: 1, max: 31 },
    { min: 1, max: 12 },
    { min: 0, max: 6 },
  ],
  O = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function v(e, n) {
  let { min: s, max: o } = n,
    a = new Set();
  for (let u of e.split(",")) {
    let d = u.match(/^\*(?:\/(\d+))?$/);
    if (d) {
      let l = d[1] ? parseInt(d[1], 10) : 1;
      if (l < 1) return null;
      for (let f = s; f <= o; f += l) a.add(f);
      continue;
    }
    let r = u.match(/^(\d+)-(\d+)(?:\/(\d+))?$/);
    if (r?.[1] !== void 0 && r[2] !== void 0) {
      let l = parseInt(r[1], 10),
        f = parseInt(r[2], 10),
        c = r[3] ? parseInt(r[3], 10) : 1,
        h = s === 0 && o === 6,
        g = h ? 7 : o;
      if (l > f || c < 1 || l < s || f > g) return null;
      for (let p = l; p <= f; p += c) a.add(h && p === 7 ? 0 : p);
      continue;
    }
    if (u.match(/^\d+$/)) {
      let l = parseInt(u, 10);
      if (s === 0 && o === 6 && l === 7) l = 0;
      if (l < s || l > o) return null;
      a.add(l);
      continue;
    }
    return null;
  }
  if (a.size === 0) return null;
  return Array.from(a).sort((u, d) => u - d);
}
function N0e(e) {
  let n = e.trim().split(/\s+/);
  if (n.length !== 5) return null;
  let s = [];
  for (let o = 0; o < 5; o++) {
    let a = v(n[o], N[o]);
    if (!a) return null;
    s.push(a);
  }
  return { minute: s[0], hour: s[1], dayOfMonth: s[2], month: s[3], dayOfWeek: s[4] };
}
function L(e) {
  let n = new Date(e.getTime());
  return (n.setMinutes(n.getMinutes()), n.getTime() !== e.getTime());
}
function uXn(e, n, { oneShot: s = !1 } = {}) {
  let o = new Set(e.minute),
    a = new Set(e.hour),
    u = new Set(e.dayOfMonth),
    d = new Set(e.month),
    r = new Set(e.dayOfWeek),
    m = e.dayOfMonth.length === 31,
    l = e.dayOfWeek.length === 7,
    f = (g) =>
      m && l
        ? !0
        : m
          ? r.has(g.getDay())
          : l
            ? u.has(g.getDate())
            : u.has(g.getDate()) || r.has(g.getDay()),
    c = new Date(Math.floor(n.getTime() / 60000) * 60000 + 60000);
  if (Number.isNaN(c.getTime())) return null;
  if (l && !m) {
    let g = Math.min(...e.dayOfMonth);
    if (O.every((p, F) => p < g || !d.has(F + 1))) return null;
  }
  let h = 527040;
  for (let g = 0; g < h; g++) {
    if (L(c)) {
      if (s && d.has(c.getMonth() + 1) && f(c) && a.has(c.getHours()) && o.has(c.getMinutes()))
        return c;
      c.setTime(c.getTime() + 60000);
      continue;
    }
    let p = c.getMonth() + 1;
    if (!d.has(p)) {
      c.setMonth(c.getMonth() + 1, 1), c.setHours(0, 0, 0, 0);
      continue;
    }
    if (!f(c)) {
      c.setHours(24, 0, 0, 0);
      continue;
    }
    if (!a.has(c.getHours()) || !o.has(c.getMinutes())) {
      if (s) c.setTime(c.getTime() + 60000);
      else if (!a.has(c.getHours())) c.setHours(c.getHours() + 1, 0, 0, 0);
      else c.setMinutes(c.getMinutes() + 1);
      continue;
    }
    return c;
  }
  return null;
}
var H = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function M(e, n) {
  return new Date(2000, 0, 1, n, e).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}
function n3(e) {
  let n = e.trim().split(/\s+/);
  if (n.length !== 5) return e;
  let [s, o, a, u, d] = n;
  if (o === "*" && a === "*" && u === "*" && d === "*") {
    if (s === "*") return "Every minute";
    let f = s.match(/^\*\/(\d+)$/);
    if (f?.[1] !== void 0) {
      let c = parseInt(f[1], 10);
      return c === 1 ? "Every minute" : `Every ${c} minutes`;
    }
  }
  if (s.match(/^\d+$/) && o === "*" && a === "*" && u === "*" && d === "*") {
    let f = parseInt(s, 10);
    if (f === 0) return "Every hour";
    return `Every hour at :${f.toString().padStart(2, "0")}`;
  }
  let r = o.match(/^\*\/(\d+)$/);
  if (s.match(/^\d+$/) && r?.[1] !== void 0 && a === "*" && u === "*" && d === "*") {
    let f = parseInt(r[1], 10),
      c = parseInt(s, 10),
      h = c === 0 ? "" : ` at :${c.toString().padStart(2, "0")}`;
    return f === 1 ? `Every hour${h}` : `Every ${f} hours${h}`;
  }
  if (!s.match(/^\d+$/) || !o.match(/^\d+$/)) return e;
  let m = parseInt(s, 10),
    l = parseInt(o, 10);
  if (a === "*" && u === "*" && d === "*") return `Every day at ${M(m, l)}`;
  if (a === "*" && u === "*" && d.match(/^\d$/)) {
    let f = parseInt(d, 10) % 7,
      c = H[f];
    if (c) return `Every ${c} at ${M(m, l)}`;
  }
  if (a === "*" && u === "*" && d === "1-5") return `Weekdays at ${M(m, l)}`;
  return e;
}
function k0t(e) {
  let n = e.trim();
  if (n === "") return { error: "required" };
  let s = n.match(/^(\d+)\s*([smhd])$/i);
  if (s?.[1] !== void 0 && s[2] !== void 0) {
    let o = parseInt(s[1], 10),
      a = s[2].toLowerCase();
    if (o < 1) return { error: "interval must be at least 1" };
    let u;
    switch (a) {
      case "s":
        return { error: "minimum interval is 1 minute" };
      case "m":
        if (o > 59) return { error: "minute interval must be 1\u201359 (use hours instead)" };
        u = o === 1 ? "* * * * *" : `*/${o} * * * *`;
        break;
      case "h":
        if (o > 23) return { error: "hour interval must be 1\u201323 (use days instead)" };
        u = o === 1 ? "0 * * * *" : `0 */${o} * * *`;
        break;
      case "d":
        if (o === 1) {
          u = "0 0 * * *";
          break;
        }
        if (o > 28) return { error: "day interval must be 1\u201328 (use a cron expression)" };
        u = `0 0 */${o} * *`;
        break;
      default:
        return { error: "unknown interval unit" };
    }
    return { cron: u, human: n3(u) };
  }
  if (N0e(n) !== null) return { cron: n, human: n3(n) };
  return { error: "use an interval (5m, 2h, 1d) or 5-field cron (*/5 * * * *)" };
}
var eUr = 300000,
  U = /^\*\/\d+ \* \* \* \*$/,
  W = S(".claude", "scheduled_tasks.json"),
  w = 1048576,
  G = 16;
function Jot(e) {
  return S(e ?? Pr(), W);
}
function fUo(e) {
  let n = zr();
  return e === void 0 && n !== null && !(OUe() && n === cd());
}
function T(e) {
  return e ?? (cd() === null ? void 0 : Pr());
}
function C(e) {
  return !TMe(S(e ?? Pr(), ".claude"));
}
var fGs =
  "The scheduled tasks file (.claude/scheduled_tasks.json) could not be read as a list of tasks, so it was not changed. Check or repair that file, then try again.";
async function pGs(e, n) {
  let s = await tUr(e, n);
  return s === "unreadable" ? [] : s;
}
async function tUr(e, n) {
  if (fUo(e) || (e === void 0 && cd() === null)) return [];
  let s = re(),
    o;
  try {
    let r = Jot(e),
      m = C(e) ? (await _U(s, r)).resolvedPath : r;
    o = await s.readFile(m, { encoding: "utf-8" });
  } catch (r) {
    if (dn(r)) return [];
    if (!_n(r) && b(r) !== Tut) i(r);
    return "unreadable";
  }
  if (o.trim() === "") return [];
  let a = tt(o, !1);
  if (!a || typeof a !== "object") return "unreadable";
  let u = a;
  if (!Array.isArray(u.tasks)) return "unreadable";
  let d = [];
  for (let r of u.tasks) {
    let m = r?.plugin !== void 0 && !DRe(r.plugin),
      l = m ? void 0 : n;
    if (
      !r ||
      typeof r.id !== "string" ||
      typeof r.cron !== "string" ||
      typeof r.prompt !== "string" ||
      typeof r.createdAt !== "number"
    ) {
      t("[ScheduledTasks] skipping malformed task"), l?.push(r);
      continue;
    }
    if (!N0e(r.cron)) {
      t(`[ScheduledTasks] skipping task ${r.id} with invalid cron '${r.cron}'`), l?.push(r);
      continue;
    }
    if (m) {
      t(`[ScheduledTasks] skipping task ${r.id}: its plugin name fails the rule for a stored name`);
      continue;
    }
    d.push({
      id: r.id,
      cron: r.cron,
      prompt: r.prompt,
      createdAt: r.createdAt,
      ...(typeof r.lastFiredAt === "number" && { lastFiredAt: r.lastFiredAt }),
      ...(r.recurring && { recurring: !0 }),
      ...(r.permanent && { permanent: !0 }),
      ...(typeof r.createdBySessionId === "string" && { createdBySessionId: r.createdBySessionId }),
      ...(typeof r.createdByPid === "number" && { createdByPid: r.createdByPid }),
      ...(typeof r.createdByProcStart === "string" && { createdByProcStart: r.createdByProcStart }),
      ...(typeof r.createdInProject === "string" && { createdInProject: r.createdInProject }),
      ...(r.createdUnderSignIn !== void 0 && {
        createdUnderSignIn: typeof r.createdUnderSignIn === "string" ? r.createdUnderSignIn : "",
      }),
      ...(typeof r.plugin === "string" && { plugin: r.plugin }),
      ...(typeof r.maxAgeMs === "number" && { maxAgeMs: r.maxAgeMs }),
    });
  }
  return d;
}
var J = "tengu_sprightly_quilt",
  x = se({ held: !1 }, (e) => {
    e.held = !1;
  });
function cVl() {
  x.held = !0;
}
function mGs() {
  return (oS() || or("scheduledTasks")) && Ir(J, !0);
}
function F0e(e) {
  if (!x.held && !mGs()) return !1;
  let n = T(e);
  return n !== void 0 && C(n);
}
function uVl() {
  return mGs() && F0e() && !fUo(void 0) && !hGs() && !mP() && !tpi(Pr()) && I();
}
function pUo() {
  return x.held ? "started without workspace trust" : "started in restricted or safe mode";
}
function _oa(e) {
  return mP() || tpi(e ?? Pr()) || F0e(e);
}
function hGs(e) {
  return Fci(e ?? Pr());
}
function eSt(e) {
  if (fUo(e) || (e === void 0 && cd() === null)) return !1;
  if (_oa(e) || hGs(e)) return !1;
  return I(e);
}
function I(e) {
  let n;
  try {
    let a = Jot(e),
      u = C(e) ? GD(re(), a).resolvedPath : a;
    n = _Je(u, { maxBytes: w, regularFileOnly: !0 });
  } catch {
    return !1;
  }
  let s = tt(n, !1);
  if (!De(s)) return !1;
  let o = s.tasks;
  return Array.isArray(o) && o.length > 0;
}
async function nUr(e, n, s = [], o) {
  if (fUo(n))
    throw Error(
      "Durable scheduled tasks are unavailable in a session started with --project-config-root",
    );
  let a = n ?? Pr();
  if (o !== void 0 && o !== a)
    throw new A(
      "The project folder changed while the scheduled tasks were being saved, so nothing was saved. A retry uses the new folder.",
    );
  let u = !TMe(S(a, ".claude"));
  if (u) await $er(a, S(a, ".claude"));
  await j(S(a, ".claude"), { recursive: !0 });
  let d = e.map(({ durable: f, ...c }) => c),
    r = { tasks: [...d, ...s.filter((f) => !Pct(f, G))] },
    m = y(r),
    l = kis(m, 2, w - (Buffer.byteLength(m) - m.length) - 1) ? r : { tasks: d };
  await UD(
    Jot(a),
    y(l, null, 2) +
      `
`,
    {
      encoding: "utf-8",
      allowSymlink: !u,
      checkParentDir: u,
      stagingDir: S(a, ".claude", DH),
      refuseHardLinkedInPlace: a9(),
      sandboxMayBeOn: D0n,
      isJson: !0,
    },
  );
}
async function fVl(e, n, s, o, a, u = Date.now(), d, r, m) {
  let l = Glt(d),
    f = k().slice(0, 8),
    c = {
      id: f,
      cron: e,
      prompt: n,
      createdAt: u,
      ...(s && { recurring: !0 }),
      ...(l !== void 0 && { plugin: l }),
      ...(m !== void 0 && { maxAgeMs: m }),
    };
  if (!o) return (But({ ...c, ...(a && { agentId: a }) }), f);
  if (C()) await _U(re(), Jot());
  let h = [],
    g = Pr(),
    p = await tUr(void 0, h);
  if (p === "unreadable") throw new A(fGs, "Scheduled tasks file could not be read for an add");
  return (
    p.push({
      ...c,
      createdBySessionId: B(),
      createdByPid: process.pid,
      createdByProcStart: tKe(),
      createdInProject: g,
      ...(r !== void 0 && { createdUnderSignIn: P(r) }),
    }),
    await nUr(p, void 0, h, g),
    f
  );
}
var H9t = "none";
function P(e, n = k()) {
  return e === H9t ? e : `${n}:${Qe(`${n}:${e}`)}`;
}
function oUr(e, n) {
  return (
    e.createdByPid === process.pid &&
    (e.createdByProcStart === void 0
      ? e.createdAt >= performance.timeOrigin
      : e.createdByProcStart === n)
  );
}
function rUr(e, n, s) {
  return e.createdUnderSignIn === void 0
    ? n !== H9t && e.createdBySessionId !== void 0 && !e.permanent && !s
    : n === null || e.createdUnderSignIn !== P(n, qe(e.createdUnderSignIn, ":"));
}
async function N9t(e, n) {
  if (e.length === 0) return;
  if (n === void 0 && _X(e) === e.length) return;
  let s = new Set(e),
    o = [],
    a = T(n),
    u = await tUr(n, o);
  if (u === "unreadable") throw new A(fGs, "Scheduled tasks file could not be read for a delete");
  let d = u.filter((r) => !s.has(r.id));
  if (d.length === u.length) return;
  await nUr(d, n, o, a);
}
function mUo(e) {
  return Zz(e) ?? b(e) ?? GUe(e);
}
async function pVl(e, n, s) {
  if (e.length === 0) return;
  let o = new Set(e),
    a = [],
    u = T(s),
    d = await pGs(s, a),
    r = !1;
  for (let m of d) if (o.has(m.id)) (m.lastFiredAt = n), (r = !0);
  if (!r) return;
  await nUr(d, s, a, u);
}
async function sUr(e) {
  let n = await pGs(e);
  if (e !== void 0) return n;
  let s = Su().map((o) => ({ ...o, durable: !1 }));
  return [...n, ...s];
}
function fXn(e, n, s) {
  let o = N0e(e);
  if (!o) return null;
  let a = uXn(o, new Date(n), s);
  return a ? a.getTime() : null;
}
var She = {
    recurringFrac: 0.5,
    recurringCapMs: 1800000,
    oneShotMaxMs: 90000,
    oneShotFloorMs: 0,
    oneShotMinuteMod: 30,
    recurringMaxAgeMs: 2592000000,
    cacheLeadMs: 15000,
  },
  X = 604800000;
function PEn(e, { recurringMaxAgeMs: n }) {
  let { maxAgeMs: s = X } = e;
  return Math.min(s || 1 / 0, n || 1 / 0);
}
function E(e) {
  let n = parseInt(e.slice(0, 8), 16) / 4294967296;
  return Number.isFinite(n) ? n : 0;
}
function hUo(e, n, s, o = She) {
  let a = fXn(e, n);
  if (a === null) return null;
  let u = fXn(e, a);
  if (u === null) return a;
  let d = u - a;
  if (U.test(e) && o.cacheLeadMs > 0 && o.cacheLeadMs < d && d >= eUr && d - o.cacheLeadMs < eUr)
    return n + d - o.cacheLeadMs;
  let r = Math.min(E(s) * o.recurringFrac * d, o.recurringCapMs);
  return a + r;
}
function Soa(e, n, s, o = She) {
  let a = fXn(e, n, { oneShot: !0 });
  if (a === null) return null;
  if (new Date(a).getMinutes() % o.oneShotMinuteMod !== 0) return a;
  let u = o.oneShotFloorMs + E(s) * (o.oneShotMaxMs - o.oneShotFloorMs);
  return Math.max(a - u, n);
}
function F9t(e, n) {
  return e.recurring
    ? hUo(e.cron, e.lastFiredAt ?? e.createdAt, e.id, n)
    : Soa(e.cron, e.createdAt, e.id, n);
}
function OEn(e) {
  return new Date(Math.round(e / 60000) * 60000);
}
function mVl(e, n) {
  return e.filter((s) => {
    let o = fXn(s.cron, s.createdAt, { oneShot: !s.recurring });
    return o !== null && o < n;
  });
}
export {
  a9,
  N0e,
  uXn,
  n3,
  k0t,
  DRe,
  eUr,
  Jot,
  fUo,
  fGs,
  pGs,
  tUr,
  cVl,
  mGs,
  F0e,
  uVl,
  pUo,
  _oa,
  hGs,
  eSt,
  nUr,
  fVl,
  H9t,
  oUr,
  rUr,
  N9t,
  mUo,
  pVl,
  sUr,
  fXn,
  She,
  PEn,
  hUo,
  Soa,
  F9t,
  OEn,
  mVl,
};
