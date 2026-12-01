// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, nr, lr, cd } from "/$bunfs/root/chunk-j1694q4f.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { sct } from "/$bunfs/root/chunk-fpen4vnx.js";
import { Afe, wut } from "/$bunfs/root/chunk-0y35wvft.js";
import { ges, At, dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { rU, Oz, sU } from "/$bunfs/root/chunk-3z8bwdme.js";
import { xe, xIe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { Si } from "/$bunfs/root/chunk-jtwnzrr9.js";
import { hw } from "/$bunfs/root/chunk-7j8074g4.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var Bt = "Write";
var si = "NotebookEdit";
var st = "Edit",
  Con = 1073741824,
  z8o = "/.claude/**",
  K8o = "~/.claude/**",
  Ron = "File has not been read yet. Read it first before writing to it.",
  aJr = "String to replace not found in file.",
  ISd = "String not found in file. Failed to apply edit.",
  TMa = `Nothing was written. Nothing shows that you have read all of this file in one call, so a ${Bt} could lose text that you have not seen. First ${xe} it in one call with no offset or limit. If ${xe} returns only a page or says the file is too large, ${xe} it again with ${xIe}: true. If that cannot return all of it, or a ${Bt} is still refused, use ${st}.`,
  MSd = `Only the start of this file was given in this session, so a Write could lose the rest. Nothing was written. To change it, use ${st}. If ${st} says that the path is a link, use it on the link's target.`,
  DSd = `Nothing was written. Only the start of a file was given in this session, and it could not be checked that this path is a different file. To change this file, use ${st}.`,
  Ani = "File is in a directory that is denied by your permission settings.",
  lJr = "File is covered by a Read deny rule in your permission settings and cannot be edited.",
  dJr = "File is covered by a Read deny rule in your permission settings and cannot be written.",
  xlo =
    "File content has changed since it was last read. This commonly happens when a linter or formatter run via Bash rewrites the file. Call Read on this file to refresh, then retry the edit.",
  LSd = "Cannot create new file - file already exists.",
  HSd = `File is a Jupyter Notebook. Use the ${si} to edit this file.`,
  d = {
    not_utf8:
      "is not valid UTF-8: it uses a legacy encoding such as Windows-1252, Shift-JIS or GBK, or it is binary",
    nul: "has NUL bytes in its first 8 KB: binary data, UTF-16/UTF-32 without a byte-order mark, or text with embedded NULs",
    utf16be: "is UTF-16 big-endian (it starts FE FF), which these tools cannot write",
    utf16le_odd_length:
      "starts with the UTF-16LE byte-order mark (FF FE) but has an odd number of bytes",
  };
function Plo(e) {
  switch (e) {
    case "utf16le_odd_length":
      return `File ${d[e]}. Saving it would drop its last byte, so nothing was written. Fix its length with a shell command, or ask the user, then ${xe} it again.`;
    case "utf16be":
    case "not_utf8":
    case "nul":
      return `File ${d[e]}. These tools write UTF-8 (or UTF-16LE behind its byte-order mark) and never convert a file's encoding on their own, so nothing was written. If the file is text, make the change with a shell command that reads and writes it in its own encoding (iconv, or PowerShell Get-Content/Set-Content -Encoding), or ask the user whether to convert it to UTF-8 first. To replace the whole file with new UTF-8 text anyway, delete it first, then Write it.`;
  }
}
function NSd(e) {
  switch (e) {
    case "utf16le_odd_length":
      return `[This file ${d[e]}. Its last byte is not shown above. ${st} will refuse it until its length is fixed; ${Bt} can replace it.]`;
    case "utf16be":
    case "not_utf8":
    case "nul": {
      let t = e === "not_utf8" ? " Its undecodable bytes show above as U+FFFD." : "";
      return `[This file ${d[e]}.${t} Edit and Write will refuse it: change it with a shell command that keeps its encoding, or ask the user whether to convert it to UTF-8.]`;
    }
  }
}
class fH extends Error {
  constructor(e) {
    super(e);
    this.name = "FileStateError";
  }
}
import { delimiter as p, join as O } from "path";
import { closeSync as k, constants as m, openSync as N, readSync as P } from "fs";
var h = 4096,
  v = m.O_RDONLY | Lr | m.O_NOCTTY;
function Z2e(e) {
  let t = N(e, v);
  try {
    let n = Buffer.allocUnsafe(h),
      r = P(t, n, 0, h, null);
    return n.toString("latin1", 0, r);
  } finally {
    k(t);
  }
}
function f() {
  return !1;
}
function kMa(e) {
  if (!Number.isInteger(e) || e <= 0) return;
  try {
    return Bun.ant.windowsProcessCreationTime(e) ?? void 0;
  } catch {
    return;
  }
}
async function Eni(e) {
  if (E() !== "linux" && E() !== "wsl") return;
  if (!wue(e)) return;
  try {
    let t = await re().readFile(`/proc/${e}/stat`, { encoding: "utf8" });
    return Oz(t);
  } catch {
    return;
  }
}
async function L7e(e) {
  return sU(await Eni(e));
}
async function edt(e) {
  if (!c(e)) return !1;
  if (E() !== "macos") return L7e(e);
  let { code: t, stdout: n } = await At("ps", ["-o", "stat=", "-p", String(e)], { timeout: 1000 });
  return t === 0 && n.trim().startsWith("Z");
}
var A = 2147483647;
function wue(e) {
  return Number.isInteger(e) && e > 1 && e <= A;
}
function c(e) {
  return typeof e === "number" && Number.isSafeInteger(e) && e > 0;
}
function Ig(e) {
  if (!wue(e)) return !1;
  try {
    return (process.kill(e, 0), !1);
  } catch (t) {
    return b(t) === "ESRCH";
  }
}
var L = 16;
async function o1t() {
  let e = E();
  if (e !== "linux" && e !== "wsl") return !0;
  let t = re(),
    n = await t.readlink("/proc/self").catch(() => null);
  if (n === null || n !== String(process.pid)) return !1;
  let r = await t.readdir("/proc").catch(() => null);
  if (!r) return !1;
  return r.filter((o) => /^\d+$/.test(o.name)).length >= L;
}
function tdt(e, t) {
  let n = e.filter((r) => Math.abs(r) > 1);
  for (let r of n) {
    try {
      process.kill(r, "SIGTERM");
    } catch {
      continue;
    }
    return (
      setTimeout(
        (s, o, a) => {
          if (!iJr(o, a)) return;
          try {
            process.kill(s, "SIGKILL");
          } catch {}
        },
        5000,
        r,
        Math.abs(n[0]),
        t,
      ).unref(),
      !0
    );
  }
  return !1;
}
async function H7e(e, t, n = "SIGTERM") {
  if (!e || e <= 1 || t === void 0) return !1;
  if ((await g(e, t)) === "other") return !1;
  try {
    process.kill(-e, n);
  } catch {
    return !1;
  }
  if (n !== "SIGKILL")
    setTimeout(
      (r, s) => {
        g(r, s).then((o) => {
          if (o === "other") return;
          try {
            process.kill(-r, "SIGKILL");
          } catch {}
        });
      },
      5000,
      e,
      t,
    ).unref();
  return !0;
}
async function g(e, t) {
  let n = await Yve(e);
  if (n !== void 0) return odt(t, n) ? "same" : "other";
  try {
    return (process.kill(e, 0), "other");
  } catch (r) {
    return b(r) === "ESRCH" ? "gone" : "other";
  }
}
function ndt(e) {
  try {
    let t = Z2e(`/proc/${e}/stat`),
      n = rU(t);
    return n && n.length > 0 ? n : void 0;
  } catch {
    return;
  }
}
function vMa(e, t = 12) {
  let n = [],
    r = e;
  for (let s = 0; s < t; s++) {
    let o = 0;
    try {
      let a = re().readFileSync(`/proc/${r}/stat`, { encoding: "utf8" }),
        u = a.lastIndexOf(")"),
        l = a.slice(u + 2).split(" ");
      o = Number(l[1]);
    } catch {
      break;
    }
    if (!Number.isInteger(o) || o < 1) break;
    if ((n.push(o), o === 1)) break;
    r = o;
  }
  return n;
}
async function Rlo(e, t = 10) {
  if (!c(e) || !Number.isSafeInteger(t)) return { ancestors: [], readFailed: !0, truncated: !1 };
  let n = `pid=${String(e)}; for i in $(seq 1 ${t}); do ppid=$(ps -o ppid= -p $pid 2>/dev/null | tr -d ' '); if [ -z "$ppid" ]; then echo FAIL; exit 0; fi; if [ "$ppid" = "0" ] || [ "$ppid" = "1" ]; then echo END; exit 0; fi; echo $ppid; pid=$ppid; done`,
    r = await dt("sh", ["-c", n], { timeout: 3000 }),
    s = (r.stdout ?? "")
      .trim()
      .split(`
`)
      .filter(Boolean);
  return {
    ancestors: s
      .filter((o) => o !== "END" && o !== "FAIL")
      .map((o) => parseInt(o, 10))
      .filter((o) => !isNaN(o)),
    readFailed: r.code !== 0 || s.at(-1) === "FAIL",
    truncated: r.code === 0 && s.at(-1) !== "END" && s.at(-1) !== "FAIL",
  };
}
function EMa(e) {
  if (!c(e)) return null;
  try {
    let n = `ps -o command= -p ${String(e)}`,
      r = ges(n, { timeout: 1000 });
    return r ? r.trim() : null;
  } catch {
    return null;
  }
}
function r1t(e) {
  if (!c(e)) return;
  try {
    {
      let n = re().readFileSync(`/proc/${e}/stat`, { encoding: "utf8" });
      return rU(n);
    }
    let t = ges(`LC_ALL=C TZ=UTC ps -o lstart= -p ${e}`, { timeout: 1000 });
    return t ? t.trim() : void 0;
  } catch {
    return;
  }
}
function iJr(e, t) {
  if (t === void 0) return !0;
  return y(t, r1t(e));
}
function odt(e, t) {
  if (t === e) return !0;
  return !1;
}
function y(e, t) {
  return t === void 0 || t === e || D(e, t);
}
function D(e, t) {
  if (!f()) return !1;
  let n = Number(e),
    r = Number(t);
  return (
    Number.isFinite(n) && Number.isFinite(r) && n > 300000000000000000 !== r > 300000000000000000
  );
}
async function KR(e, t) {
  if (t === void 0) return !0;
  return y(t, await Qp(e));
}
async function Ub(e, t) {
  let n = await Qp(e, { skipCache: !0 });
  return n === void 0 ? void 0 : odt(t, n);
}
class T {
  #e = void 0;
  get token() {
    return this.#e;
  }
  set(e) {
    return ((this.#e = e), e);
  }
  reset() {
    this.#e = void 0;
  }
}
var eKe = new T();
class x {
  #e = new Map();
  get(e) {
    return this.#e.get(e);
  }
  set(e, t) {
    this.#e.set(e, t);
  }
}
var U = new W(() => new x());
function tKe() {
  return eKe.token ?? eKe.set(r1t(process.pid));
}
var M = 1000;
async function YT() {
  return (
    eKe.token ??
    (await ue(
      Qp(process.pid).then((e) => eKe.token ?? eKe.set(e)),
      M,
    ))
  );
}
function mY(e) {
  if (f()) return e.procStart !== void 0 ? void 0 : e.procStartFt;
  return e.procStart;
}
function WOe(e) {
  return f() ? { procStart: void 0, procStartFt: e } : { procStart: e, procStartFt: void 0 };
}
var B = 60000,
  H = 5000;
async function Qp(e, t) {
  let n = Date.now(),
    r = U.of(F().host);
  if (t?.env !== void 0) return w(e, t.env);
  if (!t?.skipCache) {
    let u = r.get(e),
      l = u?.miss ? H : B;
    if (u && n - u.at < l) return u.p;
  }
  let s = w(e),
    o = { at: n, p: s };
  r.set(e, o);
  let a = await s;
  if (a === void 0 && r.get(e) === o) (o.miss = !0), (o.at = Date.now());
  return a;
}
var _ = 250,
  S = 2500;
async function Yve(e) {
  let t = Date.now() + S,
    n = !1,
    r = await ue(
      Qp(e, { skipCache: !0 }).finally(() => {
        n = !0;
      }),
      S,
    );
  if (r !== void 0 || !n) return r;
  let s = _ + Math.floor(Math.random() * _),
    o = t - Date.now() - s;
  if (o <= 0) return;
  return (await G(s), ue(Qp(e, { skipCache: !0 }), o));
}
function K(e) {
  let t = wut(Si(e, "PATH") ?? "").split(p);
  return t.filter((r) => /^\/bin\/*$/.test(r)).join(p);
}
async function w(e, t) {
  if (!c(e)) return;
  let n = t === void 0 ? {} : { env: t, extendEnv: !1 };
  try {
    {
      let o = await re().readFile(`/proc/${e}/stat`, { encoding: "utf8" });
      return rU(o);
    }
    let r = t === void 0 ? "ps" : Afe("ps", K(t));
    if (r === null) return;
    let s = await dt(r, ["-o", "lstart=", "-p", String(e)], {
      timeout: 1000,
      ...n,
      env: { ...(t ?? process.env), LC_ALL: "C", TZ: "UTC" },
    });
    return s.code === 0 && s.stdout ? s.stdout.trim() : void 0;
  } catch {
    return;
  }
}
async function ZFe(e) {
  if (!c(e)) return null;
  try {
    {
      let r = await re().readFile(`/proc/${e}/stat`, { encoding: "utf8" }),
        s = Number(rU(r)),
        o = await re().readFile("/proc/stat", { encoding: "utf8" }),
        a = Number(/^btime (\d+)/m.exec(o)?.[1]);
      if (!Number.isFinite(s) || !Number.isFinite(a)) return null;
      return a * 1000 + (s / 100) * 1000;
    }
    let t = await dt("/bin/ps", ["-o", "lstart=", "-p", String(e)], {
      timeout: 1000,
      env: { ...process.env, LC_ALL: "C", TZ: "UTC" },
    });
    if (t.code !== 0 || !t.stdout?.trim()) return null;
    let n = Date.parse(`${t.stdout.trim()} UTC`);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}
function Tni(e) {
  return sct(
    "/bin/sh",
    [
      "-c",
      `trap "" INT QUIT
groups() { read -r _ _ _ _ g _ _ t _ </proc/$$/stat && echo $t $g || ps -o tpgid= -o pgid= -p $$; }
until set -- $(groups); [ "$1" = "$2" ] || [ $1 -le 1 ]; do sleep 0.02; done
exec stty "$0"`,
      e,
    ],
    { cwd: "/", stdin: "inherit", reject: !1, timeout: 1000 },
  ).stdout;
}
function AMa(e) {
  switch (e) {
    case "sandbox_confines_writes":
      return "moving it to the current base would run outside the Bash sandbox, which is restricting file writes";
    case "sandbox_set_for_checkout":
      return "the worktree's or the repository's own settings files enable the Bash sandbox (or could not be read), and moving it to the current base would run outside that sandbox";
    case "ref_target_not_plain":
      return "git could write outside this repository through an entry in its git folder";
    case "new_base_changes_links":
      return "the current base may add or change a symbolic link that Claude Code could not show to be safe, and a command still running could write through it";
  }
}
function V(e) {
  return e === "ref_target_not_plain"
    ? "a different worktree name may be refused for the same reason, and that refusal names the entry"
    : "a different worktree name gives a fresh one from the current base";
}
function FSd(e) {
  return e === "ref_target_not_plain"
    ? "tell the user that updating it was refused and why, and leave the update to them"
    : "pass a different name for a fresh worktree, or tell the user and leave the update to them";
}
function XDn(e, t) {
  return `Resumed worktree "${e}" on its earlier base instead of updating it, because ${AMa(t)}; ${V(t)}.`;
}
var aEt = Symbol("sync copies"),
  lEt = Symbol("sync held"),
  JDn = Symbol("release note"),
  cJr = Symbol("resumed into");
function s1t(e) {
  return !e.hookBased && (!e.enteredExisting || e.madeElsewhere === "resumedByName");
}
class I {
  spawned = new Set();
  cleanlyRemoved = new Set();
  recordSpawned(e) {
    this.spawned.add(e);
  }
  recordCleanlyRemoved(e) {
    this.cleanlyRemoved.add(e);
  }
  clear() {
    this.spawned.clear(), this.cleanlyRemoved.clear();
  }
}
function CMa(e) {
  return e.vcsCopy?.madeBy === "mod" && e.realPath === void 0 && !e.enteredExisting;
}
function C(e) {
  return CMa(e) ? null : e.worktreeName;
}
class R {
  currentSession = null;
  resumeHintWorktreeName = null;
  hasBeenInWorktree = !1;
  movedOutOf = null;
  backgroundTakeover = null;
  agentIsolationEvidence = new I();
  isolationUnavailableCwd = null;
  ownCopies = { byPath: new Map(), turns: hw() };
  vcsCopies = new Map();
  listedCopies = new Set();
  isolateInputs = new Map();
  resumedCopies = new Set();
  coreCopies = new Map();
  inPlaceCopies = new Set();
  setCurrentSession(e) {
    if (
      ((this.currentSession = e), (this.hasBeenInWorktree ||= e !== null), e && !e.enteredExisting)
    )
      this.resumeHintWorktreeName = C(e);
  }
  getResumeHintWorktreeName() {
    if (this.currentSession)
      return this.currentSession.enteredExisting ? null : C(this.currentSession);
    return this.resumeHintWorktreeName;
  }
  clearResumeHintWorktreeName() {
    this.resumeHintWorktreeName = null;
  }
  setBackgroundTakeover(e) {
    this.backgroundTakeover = e;
  }
  markIsolationUnavailable(e) {
    this.isolationUnavailableCwd = e;
  }
}
var Y = new W(() => new R());
function i() {
  return nr(Y);
}
function Zs() {
  return i().currentSession;
}
function Olo(e) {
  i().setCurrentSession(e);
}
function $Sd() {
  return i().getResumeHintWorktreeName();
}
function R7() {
  i().clearResumeHintWorktreeName();
}
function nKe() {
  return i().hasBeenInWorktree;
}
function jx() {
  return QDn() ? cd() : lr();
}
function Ilo() {
  let { currentSession: e, movedOutOf: t } = i();
  return e !== null && e !== t;
}
function QDn() {
  return Ilo() && Zs()?.extensionRoot === cd();
}
function USd() {
  let e = i();
  e.movedOutOf = e.currentSession;
}
function Lv() {
  return i().backgroundTakeover;
}
function uJr(e) {
  i().agentIsolationEvidence.recordSpawned(e);
}
function RMa(e) {
  return i().agentIsolationEvidence.spawned.has(e);
}
function BSd(e) {
  i().agentIsolationEvidence.recordCleanlyRemoved(e);
}
function jSd(e) {
  return i().agentIsolationEvidence.cleanlyRemoved.has(e);
}
function WSd(e) {
  return i().isolationUnavailableCwd === e;
}
function V8o(e) {
  i().markIsolationUnavailable(e);
}
function xMa(e, t, n) {
  if ((i().vcsCopies.set(e, t), n)) i().isolateInputs.set(e, n);
}
function GSd(e) {
  return i().isolateInputs.get(e)?.input;
}
function Cni(e) {
  i().vcsCopies.delete(e),
    i().isolateInputs.delete(e),
    i().coreCopies.delete(e),
    i().listedCopies.delete(e);
}
function fJr(e, t) {
  let { isolateInputs: n, resumedCopies: r } = i(),
    s = [e, t ?? e],
    o = [...n].filter(([, a]) => s.some((u) => u === a.realPath)).map(([a]) => a);
  for (let a of [...s, ...o]) Cni(a), r.delete(a);
}
function e$e(e) {
  return e === void 0 ? void 0 : i().vcsCopies.get(e);
}
function Qne() {
  return i().inPlaceCopies;
}
function q8o() {
  return i().resumedCopies;
}
function Y8o(e, t) {
  if ((i().listedCopies.add(e), !e$e(e) && !Mlo(e))) xMa(e, t);
}
function PMa(e) {
  if (e && i().listedCopies.delete(e)) i().vcsCopies.delete(e);
}
function zSd(e) {
  let { listedCopies: t, currentSession: n } = i();
  return t.has(e) || (n?.enteredExisting === !0 && n.realPath === e);
}
function KSd(e) {
  PMa(e.realPath), Cni(e.worktreePath), i().coreCopies.set(e.worktreePath, e);
}
function Mlo(e) {
  return [...i().coreCopies.values()].find((t) => t.worktreePath === e || t.realPath === e);
}
function X8o() {
  return i().ownCopies;
}
export {
  Z2e,
  kMa,
  Eni,
  L7e,
  edt,
  wue,
  Ig,
  o1t,
  tdt,
  H7e,
  ndt,
  vMa,
  Rlo,
  EMa,
  r1t,
  iJr,
  odt,
  KR,
  Ub,
  eKe,
  tKe,
  YT,
  mY,
  WOe,
  Qp,
  Yve,
  ZFe,
  Tni,
  Bt,
  si,
  st,
  Con,
  z8o,
  K8o,
  Ron,
  aJr,
  ISd,
  TMa,
  MSd,
  DSd,
  Ani,
  lJr,
  dJr,
  xlo,
  LSd,
  HSd,
  Plo,
  NSd,
  fH,
  AMa,
  FSd,
  XDn,
  aEt,
  lEt,
  JDn,
  cJr,
  s1t,
  CMa,
  Zs,
  Olo,
  $Sd,
  R7,
  nKe,
  jx,
  Ilo,
  QDn,
  USd,
  Lv,
  uJr,
  RMa,
  BSd,
  jSd,
  WSd,
  V8o,
  xMa,
  GSd,
  Cni,
  fJr,
  e$e,
  Qne,
  q8o,
  Y8o,
  PMa,
  zSd,
  KSd,
  Mlo,
  X8o,
};
