// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { kb, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Ep } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { Hr, PH, ut } from "/$bunfs/root/chunk-damdrea3.js";
import { uk } from "/$bunfs/root/chunk-6jg5rae5.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { lstatSync as T, statSync as x } from "fs";
import {
  lstat as k,
  lutimes as A,
  mkdir as F,
  readFile as R,
  stat as W,
  writeFile as B,
} from "fs/promises";
import { basename as a, dirname as c, join as S, resolve as g, sep as h } from "path";
function uBs() {
  return S(ot(), "state", "deleted-transcripts");
}
function VXi() {
  return Ir("tengu_drifting_fiddle", !0);
}
function b(e) {
  return S(uBs(), Qe(e.toLowerCase()));
}
function p(e) {
  return b(`${a(c(e))}/${a(e)}`);
}
function w(e) {
  return b(a(e));
}
async function xUl(e) {
  if (e.length === 0 || K()) return;
  await F(uBs(), { recursive: !0, mode: 448 }).catch(() => {});
  for (let n of e.flatMap((r) => [p(r), w(r)])) {
    await B(n, "", { flag: "wx", mode: 384 }).catch(() => {});
    let r = new Date();
    await A(n, r, r).catch(() => {});
  }
}
async function l(e) {
  return K()
    ? void 0
    : k(p(e)).then(
        ({ mtimeMs: n }) => n,
        () => {
          return;
        },
      );
}
async function GYt(e, n) {
  if (K() || !VXi()) return !1;
  let r = await k(w(e)).then(
    ({ mtimeMs: i }) => i,
    () => l(e),
  );
  return r !== void 0 && !(Math.round(r) < n);
}
function I(e) {
  try {
    return T(p(e)).mtimeMs;
  } catch {
    return;
  }
}
var V = 5000;
class qXi {
  isOn;
  sessions = new Map();
  appends = new Map();
  constructor(e) {
    this.isOn = e;
  }
  noteOpened(e, n = Date.now()) {
    let r = a(e, ".jsonl"),
      i = this.sessions.get(r);
    if (K() || c(c(e)) !== Ep()) this.sessions.delete(r);
    else if (i === void 0) {
      if (ct(r) !== null) this.sessions.set(r, { path: e, openedAtMs: n });
    } else if (i.path !== e) (i.path = e), (i.openedAtMs = n);
  }
  noteResumed(e) {
    if (K()) return;
    let n = !y(e);
    if (n) this.sessions.delete(a(e, ".jsonl"));
    this.noteOpened(e, n ? Date.now() : performance.timeOrigin), this.noteWritten(e);
  }
  async whileAppending(e, n, r) {
    let i = this.appends.get(e) ?? { open: 0, blocks: [] };
    this.appends.set(e, i), i.open++, i.blocks.push(n);
    try {
      return await r(i.blocks);
    } finally {
      if (--i.open === 0) this.appends.delete(e);
    }
  }
  noteWritten(e) {
    let n = this.sessions.get(a(e, ".jsonl"));
    if (n !== void 0) n.hadFile = !0;
  }
  isOpenedAt(e) {
    return this.sessionOf(e)?.path === e;
  }
  readMark(e) {
    let n = this.sessionOf(e);
    return n?.hadFile && !n.isDeleted ? l(n.path).then((r) => f(n, r)) : void 0;
  }
  async isDeleted(e, n = []) {
    let r = this.sessionOf(e);
    if (
      r?.hadFile &&
      !r.isDeleted &&
      f(r, await l(r.path)) &&
      (await fBs(r.path, e === r.path ? n : []))
    )
      r.isDeleted = !0;
    return r?.isDeleted === !0;
  }
  isDeletedSync(e) {
    let n = this.sessionOf(e);
    if (n?.hadFile && !n.isDeleted && f(n, I(n.path)) && y(n.path)) n.isDeleted = !0;
    return n?.isDeleted === !0;
  }
  async removeFoldersOfDeleted(e) {
    for (let [n, { path: r }] of this.sessions)
      if ((await this.isDeleted(r)) && (await fBs(r))) {
        let i = await e(g(c(r), n), g(Ep(), "..")).catch((s) => ({ failed: d(s) }));
        if (typeof i === "object")
          t(`Kept the folder of deleted session ${n}: ${Object.values(i).join()}`, {
            level: "warn",
          });
      }
  }
  sessionOf(e) {
    if (K() || !this.isOn()) return;
    let n = Ep() + h,
      r = e.startsWith(n) && e.slice(n.length).split(h)[1];
    return r ? this.sessions.get(a(r, ".jsonl")) : void 0;
  }
}
async function fBs(e, n = []) {
  try {
    let { size: r } = await W(e);
    if (
      r === 0 ||
      r >
        Buffer.byteLength(
          n.join(`
`),
        ) +
          1
    )
      return r === 0;
    let i = (await R(e, "utf8")).split(`
`),
      s = new Set([
        "",
        ...n
          .join(`
`)
          .split(`
`),
      ]);
    return i.every((o) => s.has(o));
  } catch (r) {
    return dn(r);
  }
}
function y(e) {
  try {
    return x(e).size === 0;
  } catch (n) {
    return dn(n);
  }
}
function f(e, n) {
  if (n === void 0 || n === e.ignoredMarkMs) return !1;
  if (n > Date.now() + V) return ((e.ignoredMarkMs = n), !1);
  return Math.round(n) >= e.openedAtMs;
}
import {
  basename as j,
  dirname as v,
  isAbsolute as L,
  join as M,
  relative as _,
  sep as O,
} from "path";
import { isAbsolute as H, sep as D } from "path";
function C(e) {
  let n = process.cwd();
  return n.endsWith(D) ? n + e : n + D + e;
}
function t9n(e) {
  return (n) => e.hostFiles.realPath(kb.workspace(n === "" || H(n) ? n : C(n)), { native: !0 });
}
function HO(e) {
  return e === void 0 ? void 0 : { hoverRestOn: ae(), realPath: t9n(e) };
}
function P(e) {
  return e.namespace !== "transcript" || e.journal !== void 0 || e.sessionJournal !== void 0
    ? void 0
    : (e.agentId ?? null);
}
function CS(e, n) {
  if (!ae() || n === void 0) return;
  if (typeof e !== "string") return P(e.key) === null ? { backend: n, key: e.key } : void 0;
  if (!e.endsWith(".jsonl")) return;
  let r = v(e);
  if (v(r) !== Ep()) return;
  let i = j(r),
    s = j(e, ".jsonl");
  if (e !== M(Ep(), i, `${s}.jsonl`)) return;
  let o = ut.transcript(i, s);
  return uk(o) === void 0 ? { backend: n, key: o } : void 0;
}
function pBs(e, n) {
  if (!ae() || n === void 0) return;
  if (typeof e !== "string")
    return typeof P(e.key) === "string" ? { backend: n, key: e.key } : void 0;
  let r = _(Ep(), e);
  if (r === "" || r === ".." || r.startsWith(`..${O}`) || L(r)) return;
  let i = r.split(O);
  if (e !== M(Ep(), ...i)) return;
  let s = i.at(-1);
  if (
    i.length < 4 ||
    i[0] === void 0 ||
    i[1] === void 0 ||
    i[2] !== "subagents" ||
    s === void 0 ||
    !s.startsWith("agent-") ||
    !s.endsWith(".jsonl")
  )
    return;
  let o = s.slice(6, -6),
    u = i.slice(3, -1);
  if (!PH([i[0], i[1], o]) || (u.length > 0 && !PH(u))) return;
  let m = ut.transcript(i[0], i[1], o, u.length > 0 ? u : void 0);
  return uk(m) === void 0 ? { backend: n, key: m } : void 0;
}
function e$(e) {
  if (!ae() || e === void 0) return;
  return { backend: e, transcriptKey: ut.transcript, isKeySegment: Hr, realWorkspacePath: t9n(e) };
}
function qE(e) {
  return e === void 0 ? void 0 : { source: e, hoverRestOn: ae() };
}
export { uBs, VXi, xUl, GYt, qXi, fBs, t9n, HO, CS, pBs, e$, qE };
