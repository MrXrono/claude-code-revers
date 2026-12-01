// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { cn, CMe, hl, wu } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Vz, F } from "/$bunfs/root/chunk-j1694q4f.js";
import { ii, fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { t, P_, kg, S1, F_e, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { BW, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { rfi } from "/$bunfs/root/chunk-53yfcdkr.js";
import { FW } from "/$bunfs/root/chunk-97d0q4ja.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { homedir as u } from "os";
import {
  dirname as m,
  extname as _,
  isAbsolute as S,
  join as y,
  normalize as c,
  parse as T,
  posix as f,
  relative as C,
  resolve as H,
  sep as w,
  win32 as B,
} from "path";
import * as l from "path/win32";
class p {
  shellConfig = null;
  pluginBinCheck = null;
  snapshotStartedAheadAt = null;
  snapshotHeadStartSkip = null;
  bashToolShellPath = null;
  resolvedBashToolShellPath = void 0;
  powerShellProvider = null;
  powerShellPluginBinPaths = null;
  powerShellPath = null;
  resolvedPowerShellPath = void 0;
  organizationsPowerShellPath = null;
  gitBashPath = void 0;
  windowsShellLauncherUsable = null;
  isPowerShellHeadStartAsked = !1;
  lastPowerShellLaunch = void 0;
  inheritedAtLastPowerShellLaunch = void 0;
  waitingPowerShell = void 0;
  isStartingWaitingPowerShell = !1;
  unfitWaitingPowerShells = 0;
  failedWaitingPowerShells = 0;
  onPowerShellCommandLost = void 0;
  idleWaitingPowerShells = 0;
  powerShellStartsToSkip = 0;
  commandsEnded = 0;
  lastBashStarted = !1;
  warnedShortTmpDir = !1;
}
var A = new W(() => new p());
function cX() {
  return A.of(F().host);
}
function Sss() {
  return cX().resolvedBashToolShellPath;
}
import { posix as d, win32 as g } from "path";
var x = "bot_protected_tengu_reactive_pearl";
function h(e) {
  return E() === "windows"
    ? g.isAbsolute(e)
    : d.isAbsolute(e) &&
        !e.split("/").includes("..") &&
        !/^\/(?:proc|dev\/fd)(?:\/|$)/.test(d.normalize(e));
}
function rGt(e) {
  let n = s[e];
  if (!n || h(n)) return n;
  let r = E() === "windows",
    o = (r ? g : d).basename(n) === n;
  if ((o && !r) || !Ir(x, !0)) return n;
  let i = o ? BW(n) : null;
  if (i !== null) return i;
  t(
    `Ignoring ${e}: it must be an absolute path or a program name on PATH, and ~ is not expanded here. Using another shell.`,
    { level: "warn" },
  );
  return;
}
function wss() {
  if (E() === "windows") {
    let e = YY();
    if (e) s.set("SHELL", e), t(`Using bash path: "${e}"`);
    else t("Git Bash not found; BashTool will be unavailable");
  }
}
function YY() {
  let e = cX();
  if (e.gitBashPath === void 0) e.gitBashPath = v();
  return e.gitBashPath;
}
function v() {
  let { existsSync: e } = re();
  if (s.CLAUDE_CODE_GIT_BASH_PATH) {
    let o = l.basename(s.CLAUDE_CODE_GIT_BASH_PATH).toLowerCase(),
      i = ["bash.exe", "sh.exe", "bash", "sh"].includes(o);
    if (i && h(s.CLAUDE_CODE_GIT_BASH_PATH) && e(s.CLAUDE_CODE_GIT_BASH_PATH))
      return s.CLAUDE_CODE_GIT_BASH_PATH;
    t(
      `CLAUDE_CODE_GIT_BASH_PATH "${s.CLAUDE_CODE_GIT_BASH_PATH}" ${i ? "not found, or not a fixed absolute path" : "is not a bash/sh binary"}; falling back to auto-detection`,
      { level: "warn" },
    );
  }
  let n = ["C:\\Program Files\\Git\\bin\\bash.exe", "C:\\Program Files (x86)\\Git\\bin\\bash.exe"];
  for (let o of n) if (e(o)) return o;
  let r = rfi("git");
  if (r) {
    let o = l.join(r, "..", "..", "bin", "bash.exe");
    if (e(o)) return o;
  }
  return null;
}
function bss(e, n) {
  if (!l.isAbsolute(n)) return;
  let r = l.dirname(n),
    o = Object.keys(e).find((a) => a.toUpperCase() === "PATH") ?? "PATH",
    i = e[o];
  e[o] = i ? r + l.delimiter + i : r;
}
function kss(e) {
  let n = e.trim(),
    r = "",
    o = 0;
  while (o < n.length) {
    let i = n.charAt(o);
    if (i === '"' || i === "'") {
      let a = n.indexOf(i, o + 1);
      if (a === -1) {
        r += n.slice(o + 1);
        break;
      }
      (r += n.slice(o + 1, a)), (o = a + 1);
    } else if (i === "\\" && o + 1 < n.length) (r += n[o + 1]), (o += 2);
    else if (/\s/.test(i)) break;
    else (r += i), o++;
  }
  return r.endsWith(".sh") ? `bash ${e}` : e;
}
var gF = FW(
    (e) => {
      if (e.startsWith("\\\\")) return e.replaceAll("\\", "/");
      let n = e.match(/^([A-Za-z]):[/\\]/);
      if (n) return "/" + L(n, 1).toLowerCase() + e.slice(2).replaceAll("\\", "/");
      return e.replaceAll("\\", "/");
    },
    (e) => e,
    500,
  ),
  wfe = FW(
    (e) => {
      if (e.startsWith("//")) return e.replaceAll("/", "\\");
      let n = e.match(/^\/cygdrive\/([A-Za-z])(\/|$)/);
      if (n) {
        let o = L(n, 1).toUpperCase(),
          i = e.slice(("/cygdrive/" + n[1]).length);
        return o + ":" + (i || "\\").replaceAll("/", "\\");
      }
      let r = e.match(/^\/([A-Za-z])(\/|$)/);
      if (r) {
        let o = L(r, 1).toUpperCase(),
          i = e.slice(2);
        return o + ":" + (i || "\\").replaceAll("/", "\\");
      }
      return e.replaceAll("/", "\\");
    },
    (e) => e,
    500,
  );
class uX extends Error {
  constructor() {
    super("Path contains null bytes");
    this.name = "NullBytePathError";
  }
}
function Wer(e) {
  if (e.includes("\x00")) throw new uX();
}
function Dt(e, n) {
  let r = sGt(e, n ?? ii());
  if (r === null) throw new Vz();
  return r;
}
function sGt(e, n) {
  if (typeof e !== "string") throw TypeError(`Path must be a string, received ${typeof e}`);
  if (n !== null && typeof n !== "string")
    throw TypeError(`Base directory must be a string, received ${typeof n}`);
  if ((Wer(e), n !== null)) Wer(n);
  let r = e.trim();
  if (!r) return n === null ? null : cn(c(n));
  if (r === "~") return cn(u());
  if (r.startsWith("~/")) return cn(y(u(), r.slice(2)));
  let o = r;
  if (E() === "windows" && r.match(/^\/[a-z]\//i))
    try {
      o = wfe(r);
    } catch {
      o = r;
    }
  if (S(o)) return cn(c(o));
  return n === null ? null : cn(H(n, o));
}
class A_e extends Error {
  constructor() {
    super('Path ends in white space once its "." and ".." are resolved');
    this.name = "UnstablePathError";
  }
}
function wT(e, n) {
  let r = Dt(e, n);
  if (Dt(r, n) !== r) throw new A_e();
  return r;
}
function Wae(e) {
  return S(e) && (w === f.sep || T(e).root.length > 1);
}
function Ca(e, n) {
  try {
    return sGt(e, n ?? ii());
  } catch {
    return null;
  }
}
function iGt(e) {
  let n = C(fe(), e);
  return n.startsWith("..") ? e : n;
}
function b(e, n) {
  return kg(e, n, { ...P_(), launchAncestry: S1(e) }) !== void 0;
}
function Pui(e) {
  let n = Dt(e);
  if (!hl(n) && b(re(), n)) return F_e(n);
  return F_e(SUe(e));
}
function SUe(e) {
  let n = Dt(e);
  if (hl(n)) {
    let o = m(n);
    return wu(n) || o === f.sep ? o : n;
  }
  let r = re();
  if (b(r, n)) return n;
  try {
    if (r.statSync(n).isDirectory()) return n;
  } catch {}
  return m(n);
}
function sP(e) {
  return /(?:^|[\\/])\.\.(?:[\\/]|$)/.test(e);
}
function Oui(e) {
  let n = e.trim(),
    r = n.startsWith("~/") ? n.slice(2) : n,
    o = !1;
  for (let i of r.split(/[\\/]/)) {
    if (o && (i === ".." || CMe(i))) return !0;
    if (i !== "" && i !== "." && i !== "..") o = !0;
  }
  return !1;
}
function Ms(e) {
  let n = u();
  if (e === n) return "~";
  if (e.startsWith(n + w)) return "~" + e.slice(n.length);
  return e;
}
function bfe(e) {
  let n = c(e);
  if (E() === "windows") return n.replaceAll("\\", "/");
  return n;
}
function BD(e) {
  return _(e).toLowerCase() === ".ipynb";
}
function Iui(e, n = "linux") {
  if ((n === "win32" ? B.isAbsolute : f.isAbsolute)(e)) return e;
  if (e === "~" || e.startsWith("~/") || (n === "win32" && e.startsWith("~\\")))
    return P(u(), e.slice(2), n);
  if (n === "win32" && /^[a-zA-Z]:/.test(e)) return e;
  return P(fe(), e, n);
}
function P(e, n, r) {
  if (n === "") return e;
  if (r === "win32" ? /[\\/]$/.test(e) : e.endsWith("/")) return e + n;
  return e + (r === "win32" ? "\\" : "/") + n;
}
export {
  cX,
  Sss,
  rGt,
  wss,
  YY,
  bss,
  kss,
  gF,
  wfe,
  uX,
  Wer,
  Dt,
  sGt,
  A_e,
  wT,
  Wae,
  Ca,
  iGt,
  Pui,
  SUe,
  sP,
  Oui,
  Ms,
  bfe,
  BD,
  Iui,
};
