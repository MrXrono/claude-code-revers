// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Vz, F } from "/$bunfs/root/chunk-j1694q4f.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie, A, Ze, O5a, H, b, dn, HE, Cb } from "/$bunfs/root/chunk-xjthbgqx.js";
import { gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Qo, wu } from "/$bunfs/root/chunk-8e8ebty4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y, Ao, Hi, gy, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P, ne, Hf, Co, It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { BW, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { u6 } from "/$bunfs/root/chunk-n2z8bn4h.js";
import { S, Vt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { El } from "/$bunfs/root/chunk-16659z4r.js";
import { ii, fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { JWt, rP } from "/$bunfs/root/chunk-fec5znh0.js";
import { Ho, iP } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { bW, ZL, eh } from "/$bunfs/root/chunk-fpen4vnx.js";
import { pTt, At } from "/$bunfs/root/chunk-abt44fpx.js";
import { xDn, jt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Ma, too, Iba, Mba } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Vd } from "/$bunfs/root/chunk-jwfhjdz9.js";
import { mR, aA } from "/$bunfs/root/chunk-j9cpn3ks.js";
import { rg } from "/$bunfs/root/chunk-4cbfq75c.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { sep as ye } from "path";
import { execFile as ur, spawn as pt } from "child_process";
import { constants as ie, realpathSync as fr, statSync as hr } from "fs";
import { open as ot, stat as ke, access as pr } from "fs/promises";
import { homedir as ve } from "os";
import * as v from "path";
import { StringDecoder as gt } from "string_decoder";
import { spawn as Wt } from "child_process";
import { EventEmitter as Te } from "events";
import { statSync as Gt } from "fs";
import * as me from "path";
var Ht = "--ant-search-server",
  Kt = 1,
  Xt = 0,
  Yt = 1,
  Jt = 2,
  xe = 1,
  zt = 3,
  qt = 0,
  de = 9,
  Zt = 1048576,
  Qt = 3,
  er = 5000,
  tr = 1e4,
  rr = { access: 1048608, disposition: 1, options: 33, share: 3 },
  nr = !1;
class we extends Error {
  thrown;
  constructor(e) {
    super("The child that was to take over a search did not start");
    this.thrown = e;
  }
}
var te,
  Xe = Qt,
  ue = !1,
  Ye = !1,
  Ce,
  ir = nr;
function ze() {
  let { XDG_CONFIG_HOME: e, HOME: r, USERPROFILE: n } = ZL();
  return y([e, r, n]);
}
function or(e) {
  let { mtimeMs: r, size: n } = Gt(e);
  return r + ":" + n;
}
function sr(e) {
  if (!/^[A-Za-z]:\\/.test(e)) return;
  try {
    return Bun.ant.windowsFsAt.open(0, "\\??\\" + e, rr);
  } catch (r) {
    t(
      "ripgrep search started a child process, because its folder could not be opened to keep it in place: " +
        (b(r) ?? r),
    );
    return;
  }
}
function Je(e, r, n) {
  let o = Buffer.alloc(de);
  return (
    o.writeUInt32LE(de - 4 + n.length, 0), (o[4] = e), o.writeUInt32LE(r, 5), Buffer.concat([o, n])
  );
}
function ar(e, r) {
  let n = Buffer.alloc(8);
  n.writeUInt32LE(r, 0), n.writeUInt32LE(e.length, 4);
  let o = [n];
  for (let d of e) {
    let f = Buffer.from(d),
      m = Buffer.alloc(4);
    m.writeUInt32LE(f.length), o.push(m, f);
  }
  return Buffer.concat(o);
}
class qe {
  environment = ze();
  child;
  open = new Map();
  nextId = 1;
  unread = Buffer.alloc(0);
  greeted = !1;
  retired = !1;
  helloTimer;
  constructor(e, r) {
    aA(),
      (this.child = Wt(e, [Ht], {
        argv0: r,
        cwd: me.parse(e).root,
        env: ZL(),
        stdio: ["pipe", "pipe", "ignore"],
        windowsHide: !0,
        detached: !0,
        ...eh("helper"),
      })),
      this.child.unref();
    let { stdin: n, stdout: o } = this.child;
    if (o && "unref" in o && typeof o.unref === "function") o.unref();
    n?.on("error", () => {}),
      o?.on("data", (d) => this.read(d)),
      this.child.on("error", () => this.lose("start")),
      this.child.on("close", () => this.lose("exit")),
      (this.helloTimer = setTimeout((d) => d.lookOnceMoreForHello(), tr, this)),
      this.helloTimer.unref();
  }
  lookOnceMoreForHello() {
    (this.helloTimer = setTimeout((e) => e.lose("no_hello"), 0, this)), this.helloTimer.unref();
  }
  read(e) {
    this.unread = this.unread.length ? Buffer.concat([this.unread, e]) : e;
    while (this.unread.length >= de && this.unread.length >= 4 + this.unread.readUInt32LE(0)) {
      let r = 4 + this.unread.readUInt32LE(0),
        n = this.unread.readUInt8(4),
        o = this.unread.readUInt32LE(5),
        d = this.unread.subarray(de, r);
      if (((this.unread = this.unread.subarray(r)), n === Xt)) this.greet(d);
      else this.open.get(o)?.receive(n, d);
    }
  }
  greet(e) {
    if (e.length !== 4 || e.readUInt32LE(0) !== Kt) {
      this.lose("version");
      return;
    }
    (this.greeted = !0),
      (Ye = !0),
      (ue = !1),
      clearTimeout(this.helloTimer),
      c("ripgrep_search_server");
    for (let r of this.open.values()) if (r.cancelled) r.waitForCancel();
    this.killIfDone();
  }
  lose(e) {
    if ((clearTimeout(this.helloTimer), (ue ||= !Ye), !this.retired))
      t("ripgrep search server stopped, searches now start child processes. Reason: " + e),
        a("ripgrep_search_server", this.greeted || e === "no_hello" ? e : "no_server"),
        this.retire();
    let r = [...this.open.values()];
    this.open.clear();
    for (let n of r) n.serverLost();
    this.child.kill();
  }
  retire() {
    if (((this.retired = !0), te === this)) te = void 0;
    this.killIfDone();
  }
  killIfDone() {
    if (this.retired && this.greeted && [...this.open.values()].every((e) => e.cancelled))
      this.child.kill();
  }
  start(e, r, n, o, d) {
    let f = this.nextId++,
      m = new Qe(this, f, r, n, o, d);
    return (this.open.set(f, m), this.child.stdin?.write(Je(Yt, f, e)), m);
  }
  cancel(e) {
    this.child.stdin?.write(Je(Jt, e, Buffer.alloc(0)));
  }
  ended(e) {
    this.open.delete(e), this.killIfDone();
  }
}
class Qe extends Te {
  server;
  id;
  limit;
  abortSignal;
  startChild;
  folder;
  stdin = null;
  stdout = new Te();
  stderr = new Te();
  held = [];
  stderrBytes = 0;
  cancelled = !1;
  over = !1;
  child;
  cancelTimer;
  onAbort = () => {
    this.kill(),
      this.emit(
        "error",
        Object.assign(Error("The operation was aborted"), {
          name: "AbortError",
          code: "ABORT_ERR",
        }),
      );
  };
  constructor(e, r, n, o, d, f) {
    super();
    this.server = e;
    this.id = r;
    this.limit = n;
    this.abortSignal = o;
    this.startChild = d;
    this.folder = f;
    o.addEventListener("abort", this.onAbort, { once: !0 });
  }
  get pid() {
    return this.child?.pid;
  }
  release() {
    let e = this.held;
    this.held = [];
    for (let { kind: r, bytes: n } of e) (r === xe ? this.stdout : this.stderr).emit("data", n);
  }
  finish(e) {
    (this.over = !0),
      clearTimeout(this.cancelTimer),
      this.abortSignal.removeEventListener("abort", this.onAbort),
      Bun.ant.windowsFsAt.close(this.folder),
      this.release(),
      this.emit("close", e, null);
  }
  fallBack() {
    clearTimeout(this.cancelTimer),
      this.abortSignal.removeEventListener("abort", this.onAbort),
      (this.held = []);
    try {
      this.child = this.startChild();
    } catch (e) {
      (this.over = !0), this.emit("error", new we(e));
      return;
    } finally {
      Bun.ant.windowsFsAt.close(this.folder);
    }
    this.child.stdout?.on("data", (e) => this.stdout.emit("data", e)),
      this.child.stderr?.on("data", (e) => this.stderr.emit("data", e)),
      this.child.on("error", (e) => this.emit("error", e)),
      this.child.on("close", (e, r) => this.emit("close", e, r));
  }
  receive(e, r) {
    if (e !== zt) {
      let n = e === xe ? r : r.subarray(0, this.limit - this.stderrBytes);
      if (
        ((this.stderrBytes += e === xe ? 0 : n.length),
        this.held.push({ kind: e, bytes: Buffer.from(n) }),
        this.cancelled)
      )
        this.release();
      return;
    }
    if ((this.server.ended(this.id), this.cancelled)) this.finish(null);
    else if (r[0] === qt) this.finish(r[1] ?? null);
    else this.fallBack();
  }
  serverLost() {
    if (this.cancelled) this.finish(null);
    else this.fallBack();
  }
  kill(e) {
    if (this.child) return this.child.kill(e);
    if (this.over || this.cancelled) return !1;
    if (((this.cancelled = !0), this.release(), this.server.cancel(this.id), this.server.greeted))
      this.waitForCancel();
    return !0;
  }
  waitForCancel() {
    this.cancelTimer = setTimeout((e) => e.retire(), er, this.server);
  }
}
function Ae() {
  return (
    ir &&
    E() === "windows" &&
    !ue &&
    !jt() &&
    S("tengu_snuggly_snail", !1) === !0 &&
    S("tengu_cuddly_swing", !0) !== !1
  );
}
function et(e, r) {
  if (te?.environment === ze()) return te;
  if ((te?.retire(), Xe === 0)) return;
  Xe--;
  try {
    let n = or(e);
    if (Ce !== void 0 && Ce !== n) {
      ue = !0;
      return;
    }
    (Ce = n), (te = new qe(e, r));
  } catch (n) {
    t("ripgrep search server did not start: " + n), (ue = !0);
  }
  return te;
}
function tt(e, r) {
  if (r !== void 0) et(e, r);
}
function rt({
  command: e,
  argv0: r,
  args: n,
  cwd: o,
  target: d,
  limit: f,
  abortSignal: m,
  startChild: p,
}) {
  if (
    !Ae() ||
    r === void 0 ||
    m.aborted ||
    !me.isAbsolute(d) ||
    Qo(o) ||
    Qo(d) ||
    !Hf(o) ||
    !n.every(Hf)
  )
    return;
  let _ = ar([o, ...n], f);
  if (_.length + de > Zt) return;
  let O = sr(o);
  if (O === void 0) return;
  let u = et(e, r);
  if (u === void 0) {
    Bun.ant.windowsFsAt.close(O);
    return;
  }
  return u.start(_, f, m, p, O);
}
function Ee(e, r) {
  return { cmd: BW(e) ?? e, args: r };
}
import { statfs as cr } from "fs/promises";
var lr = [
  26985, 4283649346, 4266872130, 12805120, 198183888, 1196443219, 428016422, 1397113167, 1799439955,
  1952539503,
];
async function kXt(e) {
  return Number((await cr(e)).type) >>> 0;
}
async function nt(e) {
  let r = E();
  if (r !== "linux" && r !== "wsl") return !1;
  try {
    return lr.includes(await kXt(e));
  } catch (n) {
    if (dn(n) || b(n) === "ERR_INVALID_ARG_VALUE") return !1;
    return (t(`Could not ask for the file system of ${e}: ${n}`), !0);
  }
}
var dr = "tengu_zippy_cocoa";
function it() {
  return X(dr, { safe: !0 });
}
class mt {
  config = void 0;
  roundedFileCounts = new Map();
  #e = null;
  firstUseProbe = void 0;
  heldDirectorySpawnUnavailableReported = !1;
  reopenRejectedReported = !1;
  get status() {
    return this.#e;
  }
  getConfig() {
    return ((this.config ??= wt()), this.config);
  }
  clearConfig() {
    this.config = void 0;
  }
  countFilesRounded(e, r, n) {
    let o = `${e}|${n.join(",")}`,
      d = this.roundedFileCounts.get(o);
    if (d === void 0) (d = Lr(e, r, n)), this.roundedFileCounts.set(o, d);
    return d;
  }
  setStatus(e) {
    this.#e = e;
  }
  testOnFirstUse() {
    return ((this.firstUseProbe ??= Dr()), this.firstUseProbe);
  }
  invalidate() {
    if ((this.clearConfig(), this.#e?.working !== !1))
      (this.firstUseProbe = void 0), (this.#e = null);
  }
  reset() {
    (this.config = void 0),
      this.roundedFileCounts.clear(),
      (this.firstUseProbe = void 0),
      (this.heldDirectorySpawnUnavailableReported = !1),
      (this.reopenRejectedReported = !1);
  }
}
var gr = new W(() => new mt());
function z() {
  return gr.of(F().host);
}
function FHt() {
  return z().getConfig();
}
function wt() {
  if (ui(s.USE_BUILTIN_RIPGREP)) {
    let { cmd: n } = Ee("rg", []);
    if (n !== "rg") return { mode: "system", command: n, args: [] };
  }
  if (rg()) {
    let n = { mode: "embedded", command: process.execPath, args: ["--no-config"], argv0: "rg" };
    if (BW(process.execPath)) return n;
    let { cmd: o } = Ee("rg", []);
    if (o !== "rg") return { mode: "system", command: o, args: [] };
    return n;
  }
  let { cmd: r } = Ee("rg", []);
  return { mode: "system", command: r, args: [] };
}
var mr =
    "ripgrep not found on PATH. Install it (brew install ripgrep / apt install ripgrep / winget install BurntSushi.ripgrep.MSVC) or use the native claude binary which embeds it.",
  wr = new Set(["spawn", "spawnSync", "posix_spawn", "uv_spawn"]);
function be(e) {
  if ("stdinSourceFailed" in e && e.stdinSourceFailed === !0)
    return (Reflect.deleteProperty(e, "cmd"), Reflect.deleteProperty(e, "spawnargs"), e);
  let { name: r, message: n, stack: o, code: d, errno: f, path: m, syscall: p } = e,
    _ = typeof p === "string" ? /^[A-Za-z_]+/.exec(p)?.[0] : void 0,
    O = Object.assign(Error(n), {
      name: r,
      stack: o,
      ...(d !== void 0 && { code: d }),
      ...(typeof f === "number" && { errno: f }),
      ...(_ !== void 0 && wr.has(_) && { syscall: _ }),
    });
  return typeof m === "string"
    ? Object.defineProperty(O, "path", { value: m, enumerable: !1, writable: !0, configurable: !0 })
    : O;
}
function $e(e) {
  if (e.code === "ENOENT" && FHt().mode === "system") {
    let r = Error(mr, { cause: e });
    return ((r.code = "ENOENT"), r);
  }
  return e;
}
function Lte() {
  let e = FHt();
  return { rgPath: e.command, rgArgs: e.args, argv0: e.argv0 };
}
var vXt = 20000000,
  st = 1048576;
class Fe {
  maxBytes;
  truncated = !1;
  decoder = new gt("utf8");
  pieces = [];
  byteLength = 0;
  constructor(e) {
    this.maxBytes = e;
  }
  append(e) {
    if (this.truncated) return !1;
    let r = this.maxBytes - this.byteLength,
      n = e.length <= r,
      o = n ? e : e.subarray(0, r);
    this.byteLength += o.length;
    for (let d = 0; d < o.length; d += st)
      this.pieces.push(this.decoder.write(o.subarray(d, d + st)));
    if (!n) this.truncated = !0;
    return !n;
  }
  takeText() {
    let e = this.pieces;
    return ((this.pieces = []), e.push(this.decoder.end()), e.join(""));
  }
  takeLines() {
    let e = this.pieces;
    (this.pieces = []), e.push(this.decoder.end());
    let r = [],
      n = "";
    for (let o of e) {
      let d = o.split(`
`);
      if (((n += d[0]), d.length > 1)) {
        (d[0] = Co(n)), (n = d.pop());
        for (let f of d) r.push(f);
      }
    }
    if (n !== "") r.push(Co(n));
    return r;
  }
  release() {
    this.pieces = [];
  }
}
class Me extends Error {
  name = "RipgrepOutputError";
}
function Et(e) {
  return Ze(
    new Me(
      `Failed to collect ripgrep output: ${e.message}. If the search matches a very large amount of text, try a more specific path or pattern.`,
      { cause: e },
    ),
    "ripgrep output collection failed",
  );
}
function Er(e, r) {
  let n = e.at(-1);
  if (
    n === void 0 ||
    r.endsWith(`
`)
  )
    return e;
  let o = n.lastIndexOf("\x00");
  return o === -1 ? e.slice(0, -1) : e.with(-1, n.slice(0, o + 1));
}
var yr = new Set(["SIGHUP", "SIGINT", "SIGPIPE"]);
function at(e) {
  return e.includes("os error 11") || e.includes("Resource temporarily unavailable");
}
var yt = new Set(["EAGAIN", "ENOMEM", "EMFILE", "ENFILE"]);
function Sr(e, r, n) {
  return (
    E() === "windows" &&
    e !== void 0 &&
    !Qo(r) &&
    !Qo(n) &&
    !jt() &&
    S("tengu_cuddly_swing", !0) !== !1
  );
}
function Se() {
  return E() !== "windows" && X("bot_protected_tengu_sprightly_pretzel", { safe: !0 });
}
function St(e) {
  if (e.pid === void 0) return;
  let r = bW(
    () => {
      try {
        e.kill();
      } catch {}
    },
    { alwaysLast: !0 },
  );
  e.once("close", r);
}
function Ue(e, r, n, o = Se()) {
  let d = pt(e, r, { ...n, ...(o && { detached: !0 }) });
  if (o) St(d);
  return d;
}
class XSt extends Error {
  partialResults;
  constructor(e, r) {
    super(e);
    this.partialResults = r;
    this.name = "RipgrepTimeoutError";
  }
}
function ajo() {
  let e = s.CLAUDE_CODE_GLOB_TIMEOUT_SECONDS || 0;
  return e > 0 ? Math.min(e * 1000, Vd) : E() === "wsl" ? 60000 : 20000;
}
function vt() {
  let e = ajo() / 1000;
  return `Ripgrep search timed out after ${e} ${P(e, "second")}`;
}
function Pe(e) {
  if (e.aborted && e.reason?.name !== "TimeoutError") return new Ie();
  return new XSt(
    `${vt()}. The search may have matched files but did not complete in time. Try searching a more specific path or pattern.`,
    [],
  );
}
class Le extends A {
  constructor() {
    super(
      'The search failed, so this is not a "no matches" result: matches may exist. What happened to the search program (ripgrep) is not known, and no results were read. Run the search once more. If it fails again, tell the user that searches are failing. Do not run a recursive search in the shell instead (for example grep -r, find or rg): it can reach what this tool is set to leave out.',
      "ripgrep unexpected exit with no results",
    );
    this.name = "RipgrepAbnormalExitError";
  }
}
var ct =
    /^rg: (?:regex parse error|error parsing glob|unrecognized file type|error parsing flag|compiled regex exceeds size limit|the literal|pattern contains)/m,
  lt = "--no-messages",
  dt = "error parsing glob '";
class bt extends A {
  constructor(e) {
    super(
      `Search failed \u2014 ripgrep rejected the pattern, glob, or file type without searching:
${ne(e.trim(), 2000)}`,
      "ripgrep usage error (input rejected, stderr redacted)",
    );
    this.name = "RipgrepUsageError";
  }
}
var ut = "Do not run a recursive search in the shell instead (for example grep -r, find or rg)";
class Rt extends A {
  constructor(e) {
    let r = E() === "windows",
      n = r ? e === xr : e === Rr || e === vr,
      o = n
        ? "permission denied"
        : !r && e === br
          ? "input/output error"
          : !r && e === _t
            ? "the file Claude Code opened was not passed to ripgrep"
            : "an operating system error",
      d = n
        ? `Tell the user that the path could not be read. ${ut}.`
        : `Run the search once more. If it fails again, tell the user that the search is failing. ${ut}: it can also reach other files, which this tool is set to leave out.`;
    super(
      `Search failed: ripgrep could not read the path it was given (${o}, os error ${e}), so nothing was searched. This is not a "no matches" result. ${d}`,
      "ripgrep could not read its target",
    );
    this.name = "RipgrepTargetUnreadableError";
  }
}
var vr = 1,
  _t = 2,
  br = 5,
  Rr = 13,
  _r = 20,
  Or = 2,
  Tr = 3,
  xr = 5;
class Ot extends A {
  constructor(e) {
    super(
      e === "stdout"
        ? `Ripgrep output passed the ${vXt / 1e6}MB limit before a single complete line was read, so there are no usable results: at least one matching line is extremely long. Try a more specific pattern or path, or exclude very large files.`
        : `Ripgrep produced more than ${vXt / 1e6}MB of error output (for example per-file permission warnings) before any result line, so the search is incomplete. Try a more specific path.`,
      "ripgrep output over cap before first complete line",
    );
    this.name = "RipgrepOutputTooLargeError";
  }
}
var Cr = new Map([
    [
      "EAGAIN",
      {
        reason: "a limit on processes or threads was reached",
        advice: "this machine has reached a limit on processes; closing other programs can help",
      },
    ],
    [
      "ENOMEM",
      {
        reason: "there is not enough memory",
        advice: "this machine is short of memory; closing other programs can help",
      },
    ],
    [
      "EMFILE",
      {
        reason: "this Claude Code process has too many files open",
        advice: "Claude Code needs a restart",
      },
    ],
    [
      "ENFILE",
      {
        reason: "the system has too many files open",
        advice: "this machine has too many files open; closing other programs can help",
      },
    ],
  ]),
  Ir = {
    reason: "the system ran out of a resource",
    advice: "this machine is short of a resource needed to start programs",
  };
class oe extends A {
  constructor(e) {
    let { reason: r, advice: n } = Cr.get(e) ?? Ir;
    super(
      `ripgrep could not start, so nothing was searched and matches may still exist: the operating system could not start it because ${r} (${e}). Retry in a moment. If it keeps failing, tell the user that ${n}.`,
      "ripgrep not started: the OS could not create another process",
      `rg_spawn_${e.toLowerCase()}`,
    );
    this.name = "RipgrepSpawnResourceError";
  }
  static from(e, r, n) {
    if (!r) return;
    let o = b(e),
      d =
        e instanceof Error &&
        "syscall" in e &&
        typeof e.syscall === "string" &&
        e.syscall.startsWith("spawn"),
      f = n === "emitted" || Cb(e) || HE(e);
    return o !== void 0 && yt.has(o) && d && f ? new oe(o) : void 0;
  }
}
class Tt extends Error {
  name = "RipgrepNullByteError";
}
function Re(e, r, n) {
  let o = e.findIndex((f) => f.includes("\x00")),
    d = n.includes("\x00")
      ? {
          local: "the session working directory",
          telemetry: "ripgrep spawn blocked: null byte in session cwd",
        }
      : r.includes("\x00")
        ? { local: "the target path", telemetry: "ripgrep spawn blocked: null byte in target path" }
        : o !== -1
          ? { local: `caller argument ${o}`, telemetry: "ripgrep spawn blocked: null byte in argv" }
          : null;
  if (d)
    throw Ze(new Tt(`Cannot spawn ripgrep: ${d.local} contains a null byte (\\0)`), d.telemetry);
}
async function Ar(e) {
  try {
    return (await ke(e), !0);
  } catch (r) {
    let n = b(r);
    if (n === "ENOENT" || n === "ENOTDIR") return !1;
    throw r;
  }
}
function xt(e) {
  return new rP(
    `Refusing to search ${e}: its symlink resolution changed after permission was checked. If a link in the working directory is being rewritten concurrently, stop that and retry.`,
  );
}
async function l8l(e, r, n) {
  let o = await gy(e.lexical, void 0, () => !n.aborted);
  if (
    !n.aborted &&
    (o.unresolved ||
      (o.landing !== e.canonical && o.spellings.at(-1) !== e.canonical) ||
      o.spellings.some((d) => !r.includes(d)))
  )
    throw xt(e.lexical);
}
async function YKs(e, r) {
  Re([], e, fe());
  let n = E(),
    o = new Set(r),
    d = () => xt(e),
    f = () => {
      let h = Hi(e);
      if (h.unresolved || h.spellings.some((g) => !o.has(g))) throw d();
    };
  f();
  let m = () => {
      let h = Ao(re(), e);
      if (!h.isCanonical) throw d();
      return h.resolvedPath;
    },
    p = !v.isAbsolute(Lte().rgPath),
    _ = () => {
      throw new rP(
        `Refusing to search ${e}: ripgrep was found only by name on PATH, and a search outside the working directory cannot apply your Read deny rules in that configuration. Install ripgrep at an absolute path or search under the working directory.`,
      );
    },
    O = async (h = e) => {
      let g = EXt(e, Lte().rgPath);
      if (p && !Ma(e, g)) _();
      let B;
      try {
        B = (await ke(e)).isDirectory();
      } catch (I) {
        let N = b(I);
        if (N === "ENOENT" || N === "ENOTDIR") return null;
        throw I;
      }
      return {
        lexical: e,
        canonical: h,
        spawnCwd: g,
        target: e,
        relativeOutput: !1,
        isDirectory: B,
        judgeEveryResult: !0,
        recheckBeforeSpawn: f,
        close: async () => {},
      };
    };
  if (JWt(e, n)) return O();
  if (n === "windows") {
    let h = Ao(re(), e);
    if (!h.isCanonical) {
      if (h.isSymlink) {
        if (o.has(h.resolvedPath) && Qo(h.resolvedPath) && !wu(h.resolvedPath))
          return O(h.resolvedPath);
        throw d();
      }
      if (!(await Ar(e))) return null;
      throw d();
    }
    let g = h.resolvedPath;
    if (!o.has(g)) throw d();
    let B = () => {
        if ((f(), m() !== g)) throw d();
      },
      I = EXt(g, Lte().rgPath),
      N;
    try {
      N = (await ke(g)).isDirectory();
    } catch (R) {
      let L = b(R);
      if (L === "ENOENT" || L === "ENOTDIR") return null;
      if (L === "EACCES" || L === "EPERM") throw d();
      throw R;
    }
    if (N && p && !Ma(g, I)) _();
    return {
      lexical: e,
      canonical: g,
      spawnCwd: I,
      target: g,
      relativeOutput: !1,
      isDirectory: N,
      ...(Qo(g) && { judgeEveryResult: !0 }),
      recheckBeforeSpawn: B,
      close: async () => {},
    };
  }
  let u;
  try {
    u = await ot(e, ie.O_RDONLY | ie.O_NONBLOCK);
  } catch (h) {
    let g = b(h);
    if (g === "ENOENT" || g === "ENOTDIR") return null;
    if (g === "EACCES" || g === "EPERM" || g === "ELOOP")
      throw new rP(
        `Refusing to search ${e}: it could not be opened (${g}) \u2014 it is unreadable, or is being replaced concurrently.`,
      );
    throw h;
  }
  let x;
  try {
    let h = await u.stat();
    if (!h.isFile() && !h.isDirectory())
      throw new rP(`Refusing to search ${e}: it is a pipe or a device, not a file or a folder.`);
    let { landed: g, foundAt: B, cause: I } = await xDn(e, u, n);
    if (I !== void 0)
      throw new rP(
        I === "file"
          ? `Refusing to search ${e}: it leads to a device or process file.`
          : `Refusing to search ${e}: what was opened is not what this path names now (a link on the way may lead into another process's view of the files, or to a deleted file), or this could not be checked. Give the file's or folder's own path, without links.`,
      );
    let N = g !== void 0,
      R = g ?? m();
    if (!o.has(R) || B !== g) throw d();
    let L = u,
      k = () => {
        if ((f(), m() !== R)) throw d();
      },
      Y = N ? () => {} : k;
    if (h.isDirectory())
      try {
        await pr(N ? `/proc/self/fd/${L.fd}` : R, ie.X_OK);
      } catch {
        throw new rP(
          `Cannot search ${e}: the directory is not traversable (no execute permission).`,
        );
      }
    if (h.isDirectory() && v.isAbsolute(Lte().rgPath)) {
      if (!N && iP !== 0 && it())
        if (typeof Bun < "u" && typeof Bun.ant?.withThreadWorkingDirectory === "function") {
          try {
            x = await ot(R, ie.O_RDONLY | ie.O_DIRECTORY | ie.O_NONBLOCK | iP | Ho);
          } catch (V) {
            let M = b(V);
            if (M === "ELOOP") throw d();
            if (M === "ENOENT" || M === "ENOTDIR" || M === "EACCES" || M === "EPERM")
              throw new rP(
                `Refusing to search ${e}: it was moved, replaced, or had its permissions changed (${M}) while the search was starting, so nothing was searched. Try again.`,
              );
            if (M === "EINVAL") {
              let J = z();
              if (!J.reopenRejectedReported)
                (J.reopenRejectedReported = !0),
                  i(
                    Error(
                      "Grep/Glob on macOS: opening an approved search directory with O_NOFOLLOW_ANY failed with EINVAL, so the search was refused (logged once per process)",
                    ),
                  ),
                  l("tengu_darwin_thread_cwd", { outcome: w("reopen_rejected") });
              throw new rP(
                `Refusing to search ${e}: the open that keeps symbolic links out of a search was rejected for this folder (EINVAL), so nothing was searched; other folders on the same volume may fail the same way. If this folder is on an ordinary local disk, report it with /bug.`,
              );
            }
            throw V;
          }
          let [D, G] = await Promise.all([L.stat({ bigint: !0 }), x.stat({ bigint: !0 })]);
          if (G.ino !== D.ino || G.dev !== D.dev)
            throw new rP(
              `Refusing to search ${e}: it was moved or replaced while the search was starting, so nothing was searched. Try again.`,
            );
        } else {
          let D = z();
          if (!D.heldDirectorySpawnUnavailableReported)
            (D.heldDirectorySpawnUnavailableReported = !0),
              t(
                "Grep/Glob on macOS: this runtime lacks Bun.ant.withThreadWorkingDirectory, so ripgrep starts at the search directory path, re-checked just before it starts, instead of inside the open directory (noted once per process)",
                { level: "warn" },
              ),
              l("tengu_darwin_thread_cwd", { outcome: w("unavailable") });
        }
      let K = x;
      return {
        lexical: e,
        canonical: R,
        spawnCwd: N ? `/proc/self/fd/${L.fd}` : R,
        spawnDirFd: K?.fd,
        target: ".",
        relativeOutput: !0,
        isDirectory: !0,
        recheckBeforeSpawn: K === void 0 ? Y : () => {},
        close:
          K === void 0
            ? () => L.close()
            : async () => {
                try {
                  await K.close();
                } finally {
                  await L.close();
                }
              },
      };
    }
    if (h.isDirectory()) {
      let K = EXt(R, Lte().rgPath);
      if (!Ma(R, K)) _();
      return {
        lexical: e,
        canonical: R,
        spawnCwd: K,
        target: R,
        relativeOutput: !1,
        isDirectory: !0,
        recheckBeforeSpawn: k,
        close: () => L.close(),
      };
    }
    return {
      lexical: e,
      canonical: R,
      spawnCwd: EXt(R, Lte().rgPath),
      target: N ? pTt : R,
      inheritFd: N ? L.fd : void 0,
      relativeOutput: !1,
      isDirectory: !1,
      recheckBeforeSpawn: Y,
      close: () => L.close(),
    };
  } catch (h) {
    throw (await x?.close().catch(() => {}), await u.close().catch(() => {}), h);
  }
}
function bWr(e, r) {
  if (!r.isDirectory && e === r.target) return r.lexical;
  if (v.isAbsolute(e)) {
    for (let n of [r.target, r.canonical]) {
      let o = n.endsWith(v.sep) ? n : n + v.sep;
      if (e.startsWith(o) && n !== r.lexical) return v.join(r.lexical, e.slice(o.length));
    }
    return e;
  }
  if (r.relativeOutput) {
    let n = e.startsWith("./") ? e.slice(2) : e;
    return n === "." || n === ""
      ? r.lexical + (e.endsWith("/") ? v.sep : "")
      : v.join(r.lexical, n);
  }
  return e;
}
function XKs(e, r, n) {
  let o = hQn(e, r);
  if (o.length !== n.length || o.some((d, f) => d !== n[f]))
    throw new rP(
      `Refusing to search ${r.lexical}: a path one of its Read deny rules is written through changed while the search was being prepared. Retry.`,
    );
}
function Ct(e) {
  return C(Pt(e) ? [e.canonical, e.lexical] : [e.spawnCwd, Q(e.spawnCwd)]);
}
function Pt(e) {
  return e.relativeOutput || e.spawnCwd === e.canonical;
}
function Nt(e) {
  return Pt(e) || !e.isDirectory ? "as written" : "looked up";
}
function ljo(e) {
  return e.relativeOutput || e.spawnCwd === e.canonical ? e.canonical : Q(e.spawnCwd);
}
function Q(e) {
  try {
    return fr(e);
  } catch {
    return e;
  }
}
function hQn(e, r) {
  let n = Ct(r),
    o = new Set(),
    d = [];
  if (r.isDirectory)
    for (let f of new Set([...n, r.canonical, r.lexical]))
      for (let [m, p] of e) {
        let _ = v.relative(m ?? fe(), f);
        if (_ === "" || _ === ".." || _.startsWith(`..${v.sep}`) || v.isAbsolute(_)) continue;
        let O = _.replaceAll("\\", "/"),
          u = Iba(p);
        if (u.ignores(O) || u.ignores(O + "/")) return ["!**"];
      }
  for (let f of new Set(n))
    for (let m of too(e, f, Nt(r))) {
      if (m.includes("[")) continue;
      let p = Pr(m);
      if (p === "/" || p === "") {
        if (!o.has("!**")) o.add("!**"), d.push("!**");
        continue;
      }
      let _ = p.startsWith("/") ? `!${p}` : `!**/${p}`;
      if (!o.has(_)) o.add(_), d.push(_);
      if (_.endsWith("/**") && _.length > 4) {
        let O = _.slice(0, -3);
        if (O !== "!**" && !o.has(O)) o.add(O), d.push(O);
      }
    }
  return d;
}
function djo(e, r) {
  if (r !== void 0) {
    let n = Ct(r);
    for (let o of new Set(n)) for (let d of too(e, o, Nt(r))) if (ft(d)) return !0;
  }
  for (let n of e.values()) for (let o of n) if (ft(o)) return !0;
  return !1;
}
function ft(e) {
  return e.includes("[") || e.includes("\\") || /\s$/.test(e);
}
function Pr(e) {
  let r = "",
    n = !1;
  for (let o = 0; o < e.length; o++) {
    let d = e[o];
    if (d === "\\" && o + 1 < e.length) {
      (r += d + e[o + 1]), o++;
      continue;
    }
    if (n) {
      if (d === "]") n = !1;
      r += d;
      continue;
    }
    if (d === "[") (n = !0), (r += d);
    else if (d === "{" || d === "}") r += `[${d}]`;
    else r += d;
  }
  return r;
}
function EXt(e, r) {
  let n = ii();
  if (n === null) {
    if (!v.isAbsolute(e) || !v.isAbsolute(r)) throw new Vz();
    return v.parse(v.resolve(e)).root;
  }
  if (!v.isAbsolute(e) || !v.isAbsolute(r)) return n;
  try {
    if (Ma(e, n)) {
      let d = e.slice(0, n.length);
      if (
        d !== n &&
        d.toLowerCase() === n.toLowerCase() &&
        (e.length === n.length || e[n.length] === v.sep || e[n.length] === "/")
      )
        return d;
      return n;
    }
  } catch {
    return n;
  }
  let o = v.resolve(e);
  try {
    if (hr(o).isDirectory()) return o;
  } catch {}
  return n;
}
function JKs(e) {
  return ae() && e !== void 0 ? (ii() ?? void 0) : void 0;
}
var kt = ["Containers", "Group Containers"],
  Nr = [...kt, "Mobile Documents"],
  kr = "tengu_vivid_harbor";
function kWr() {
  if (E() !== "macos" || !Vt(kr, !0)) return [];
  return C([ve(), Q(ve())].flatMap((e) => kt.map((r) => v.join(e, "Library", r))));
}
function Ft() {
  return El() ? kWr() : [];
}
function cjo() {
  return Ft().length > 0
    ? "\n- Skips `~/Library/Containers` and `~/Library/Group Containers` (other apps' data) when searching from a parent folder, unless the glob has `Containers` in it. To search one, set `path` to it."
    : "";
}
function QKs(e, r, n = []) {
  if (n.some((d) => /^[^!].*Containers|^Containers/.test(d))) return [];
  return Ft()
    .flatMap((d) => [d, v.join("/System/Volumes/Data", d)])
    .map((d) => d.normalize("NFC"))
    .filter((d) => he(v.relative(e, d)))
    .map((d) => v.relative(r, d))
    .map((d) => `!/${d.replace(/[\\*?[\]{}]/g, "\\$&")}`);
}
function We(e, r, n) {
  if (E() !== "macos") return e;
  try {
    let o = Q(n),
      d = v.isAbsolute(r),
      f = d ? v.resolve(r) : v.join(o, r),
      m = f === o ? o : Q(f),
      p = v.join(Q(ve()), "Library"),
      _ = Nr.flatMap((O) => {
        let u = v.relative(m, v.join(p, O));
        if (!he(u)) return [];
        let x = v.join(f, u),
          h = v.relative(o, x);
        if (!he(h) && !d) return [];
        return ["--glob", `!/${(he(h) ? h : x).replace(/[\\*?[\]{}]/g, "\\$&")}`];
      });
    if (_.length === 0) return e;
    return (
      t(`ripgrep: leaving other apps' data out of the walk of ${m}`),
      e.includes("--") ? [..._, ...e] : [...e, ..._]
    );
  } catch (o) {
    return (t(`ripgrep: other apps' data not excluded: ${o}`, { level: "error" }), e);
  }
}
function he(e) {
  return e !== "" && e !== ".." && !e.startsWith(`..${v.sep}`) && !v.isAbsolute(e);
}
function d8l() {
  if (Ae()) {
    let { command: e, argv0: r } = wt();
    tt(e, r);
  }
}
function ht(e, r, n, o, d = !1, f, m, p, _ = !1, O, u, x = !1, h = !1) {
  aA();
  let { rgPath: g, rgArgs: B, argv0: I } = Lte(),
    N = f ?? EXt(r, g);
  Re(e, r, N);
  let R = d ? ["-j", "1"] : [],
    L = [...B, ...R, ...(_ ? e : We(e, r, N)), r],
    k = ajo();
  if (I || p !== void 0 || O !== void 0 || Se()) {
    let V = {
        ...(I && { argv0: I }),
        ...(p !== void 0 && { stdio: ["pipe", "pipe", "pipe", p] }),
        cwd: O === void 0 ? N : ".",
        env: ZL(),
        signal: n,
        windowsHide: !0,
        ...eh("helper"),
      },
      M = () => Ue(g, L, V, Sr(I, N, r) || Se()),
      J,
      se = () => {
        clearTimeout(J), (J = setTimeout(Lt, k));
      },
      j;
    if (O === void 0)
      j =
        (m === void 0 && p === void 0
          ? rt({
              command: g,
              argv0: I,
              args: L,
              cwd: N,
              target: r,
              limit: vXt + 1,
              abortSignal: n,
              startChild: () => {
                u?.();
                let T = M();
                return (se(), T);
              },
            })
          : void 0) ?? M();
    else {
      let T,
        U = Se();
      if (!v.isAbsolute(g))
        throw Error(
          "The search did not run: ripgrep was found by name rather than at a full path, and starting it that way inside the search folder could run a program planted there. This is an internal error; report it with /bug.",
        );
      try {
        if (typeof Bun < "u")
          Bun.ant?.withThreadWorkingDirectory?.(O, () => {
            T = pt(g, L, { ...V, ...(U && { detached: !0 }) });
          });
      } catch (Z) {
        throw (T?.once("error", () => {}), T?.kill("SIGKILL"), Z);
      }
      if (T === void 0)
        throw Error(
          "The search did not run: this build of Claude Code cannot start ripgrep inside an open directory (Bun.ant.withThreadWorkingDirectory is missing). This is an internal error; report it with /bug.",
        );
      if (U) St(T);
      j = T;
    }
    if (m && j.stdin) {
      j.stdin.on("error", () => {});
      let T = m();
      T.on("error", (U) => {
        j.kill(), j.emit("error", Object.assign(U, { stdinSourceFailed: !0 }));
      }).pipe(j.stdin),
        j.once("close", () => T.destroy());
    }
    let q = new Fe(vXt),
      ce = new Fe(vXt),
      Ge,
      He,
      je = !1,
      Lt = () => {
        (je = !0),
          j.kill("SIGTERM"),
          (Ge = setTimeout(
            (T, U) => {
              U(), T.kill("SIGKILL");
            },
            5000,
            j,
            Mt,
          ));
      };
    se();
    let ee = !1,
      le = (T, U, Z, ge) => {
        if (ee) return;
        (ee = !0), clearTimeout(J), clearTimeout(Ge), clearTimeout(He), o(T, U, Z, ge);
      },
      Ke = () => {
        try {
          j.kill(De);
        } catch {}
      },
      pe = (T) => {
        if (ee) return;
        q.release(), ce.release(), le(Et(H(T)), "", ""), Ke();
      },
      _e = () => {
        let T = Error("stdout maxBuffer length exceeded");
        return ((T.code = "ERR_CHILD_PROCESS_STDIO_MAXBUFFER"), T);
      },
      Dt = (T) => {
        try {
          if (!ee && q.append(T)) Ke();
        } catch (U) {
          pe(U);
        }
      },
      Bt = (T) => {
        try {
          if (!ee) ce.append(T);
        } catch (U) {
          pe(U);
        }
      },
      Ve = (T, U) => {
        try {
          if (ee) return;
          if (x && (T === 0 || (T === 1 && !h)) && !q.truncated) {
            let Ut = q.takeLines();
            le(null, "", ce.takeText(), Ut);
            return;
          }
          let Z = q.takeText(),
            ge = ce.takeText();
          if (T === 0 || (T === 1 && !(h && Z !== ""))) {
            le(q.truncated ? _e() : null, Z, ge);
            return;
          }
          let Oe = Error(`ripgrep exited with code ${T}${U ? ` (signal ${U})` : ""}`);
          (Oe.code = T ?? void 0),
            (Oe.signal = U ?? (je ? "SIGTERM" : void 0)),
            le(q.truncated ? _e() : Oe, Z, ge);
        } catch (Z) {
          pe(Z);
        }
      },
      $t = (T) => {
        try {
          if (ee) return;
          if (T.code === "ENOENT") z().invalidate();
          le(q.truncated ? _e() : T, q.takeText(), ce.takeText());
        } catch (U) {
          pe(U);
        }
      },
      Mt = () => {
        He = setTimeout(
          (T) => {
            t("rg did not report close after the timeout kill; the search ends without it", {
              level: "error",
            }),
              T(null, null);
          },
          Be,
          Ve,
        );
      };
    j.stdout?.on("data", Dt), j.stderr?.on("data", Bt), j.on("close", Ve), j.on("error", $t);
    return;
  }
  let Y = {},
    K = !1,
    D = (V, M, J) => {
      if (K) return;
      (K = !0), clearTimeout(Y.id), o(V, M, J);
    },
    G = ur(
      g,
      L,
      {
        cwd: N,
        env: ZL(),
        maxBuffer: vXt,
        signal: n,
        timeout: k,
        killSignal: De,
        windowsHide: !0,
        ...eh("helper"),
      },
      D,
    );
  if (!K)
    Y.id = setTimeout(
      (V, M) => {
        V.id = setTimeout(
          (J) => {
            t("rg did not report close after the timeout kill; the search ends without it", {
              level: "error",
            });
            let se = Error("ripgrep did not exit after the timeout kill");
            (se.signal = "SIGTERM"), J(se, "", "");
          },
          Be,
          M,
        );
      },
      k,
      Y,
      D,
    );
  if (m && G.stdin) {
    G.stdin.on("error", () => {});
    let V = m();
    V.on("error", (M) => {
      G.kill(), G.emit("error", Object.assign(M, { stdinSourceFailed: !0 }));
    }).pipe(G.stdin),
      G.once("close", () => V.destroy());
  }
}
async function Fr(e, r, n) {
  aA();
  let { rgPath: o, rgArgs: d, argv0: f } = Lte();
  return new Promise((m, p) => {
    let _ = EXt(r, o);
    Re(e, r, _);
    let O = We(e, r, _),
      u = Ue(o, [...d, ...O, r], {
        argv0: f,
        cwd: _,
        env: ZL(),
        signal: n,
        windowsHide: !0,
        stdio: ["ignore", "pipe", "ignore"],
        ...eh("helper"),
      }),
      x = 0;
    u.stdout?.on("data", (g) => {
      x += It(
        g,
        `
`,
      );
    });
    let h = !1;
    u.on("close", (g) => {
      if (h) return;
      if (((h = !0), g === 0 || g === 1 || g === null)) m(x);
      else p(Error(`rg --files exited ${g}`));
    }),
      u.on("error", (g) => {
        if (h) return;
        h = !0;
        let B = $e(be(g));
        if (g.code === "ENOENT" && f) z().invalidate();
        p(B);
      });
  });
}
var De = "SIGKILL",
  Be = 5000;
async function vWr(e, r, n, o) {
  aA();
  let { rgPath: d, rgArgs: f, argv0: m } = Lte();
  return new Promise((p, _) => {
    let O = EXt(r, d);
    Re(e, r, O);
    let u = We(e, r, O),
      x = Ue(d, [...f, ...u, r], {
        argv0: m,
        cwd: O,
        env: ZL(),
        signal: n,
        killSignal: De,
        windowsHide: !0,
        stdio: ["ignore", "pipe", "ignore"],
        ...eh("helper"),
      }),
      h = (R) => (R.endsWith("\r") ? R.slice(0, -1) : R),
      g = new gt("utf8"),
      B = "";
    x.stdout?.on("data", (R) => {
      if (n.aborted) return;
      let k = (B + g.write(R)).split(`
`);
      if (((B = k.pop() ?? ""), k.length)) o(k.map(h));
    });
    let I = !1,
      N;
    x.on("close", (R) => {
      if ((clearTimeout(N), I)) return;
      if (n.aborted) {
        (I = !0), p("aborted");
        return;
      }
      if (((I = !0), (B += g.end()), R === 0 || R === 1)) {
        if (B) o([h(B)]);
        p("complete");
      } else if (R === 2) {
        if (B) o([h(B)]);
        p("error-exit-2");
      } else if (R === null) p("external-kill");
      else _(Error(`ripgrep exited with code ${R}`));
    }),
      x.on("error", (R) => {
        if (I) return;
        if (R.code === "ABORT_ERR" || R.name === "AbortError") {
          if (x.pid === void 0) {
            (I = !0), p("aborted");
            return;
          }
          (N = setTimeout(() => {
            if (!I) (I = !0), p("aborted");
          }, Be)),
            N.unref?.();
          return;
        }
        I = !0;
        let L = $e(be(R));
        if (R.code === "ENOENT" && m) z().invalidate();
        _(L);
      });
  });
}
function ujo(e, r, n = !1) {
  if (r.lexical === r.canonical) return [];
  let o = r.canonical.endsWith(ye) ? r.canonical : r.canonical + ye,
    d = r.lexical.endsWith(ye) ? r.lexical : r.lexical + ye,
    f = [];
  if (n || Mba()) {
    if (e === r.lexical) f.push(r.canonical);
    else if (e.startsWith(d)) f.push(o + e.slice(d.length));
  }
  if (e === r.canonical) f.push(r.lexical);
  else if (e.startsWith(o)) f.push(d + e.slice(o.length));
  return f;
}
async function ece(e, r, n, o) {
  let d = E() === "windows" && FHt().mode === "embedded" && S("tengu_toasty_robin", !0) !== !1;
  if (!d) Ne();
  let f = o?.rawLines === !0 && !o.rejectOnPartial;
  return new Promise((m, p) => {
    let _ = (u, x, h, g) => {
        if (!u) {
          if (o?.rejectOnPartial && x.length >= vXt) {
            p(new XSt("Ripgrep output exceeded the output buffer and was truncated.", []));
            return;
          }
          m(
            o?.rawLines
              ? x === ""
                ? []
                : x.replace(/\n$/, "").split(`
`)
              : x
                  .trim()
                  .split(`
`)
                  .map((D) => D.replace(/\r$/, ""))
                  .filter(Boolean),
          );
          return;
        }
        if (u.code === 1 && !(o?.rejectIfStoppedAfterOutput && x !== "")) {
          m([]);
          return;
        }
        if (u instanceof we) {
          p(oe.from(u.thrown, o?.rejectOnInputError, "thrown") ?? u.thrown);
          return;
        }
        if (u instanceof Me) {
          p(u);
          return;
        }
        if (["ENOENT", "EACCES", "EPERM"].includes(u.code)) {
          p($e(be(u)));
          return;
        }
        let I = u.code === "ERR_CHILD_PROCESS_STDIO_MAXBUFFER";
        if (!g && !I && at(h)) {
          t("rg EAGAIN error detected, retrying with single-threaded mode (-j 1)"),
            l("tengu_ripgrep_eagain_retry", {});
          try {
            o?.beforeSpawn?.(),
              ht(
                e,
                r,
                n,
                (D, G, V, M) => {
                  if (M !== void 0) {
                    m(M);
                    return;
                  }
                  O(D, G, V, !0);
                },
                !0,
                o?.cwd,
                o?.stdin,
                o?.inheritFd,
                o?.searchOtherAppsData,
                o?.spawnDirFd,
                o?.beforeSpawn,
                f,
                o?.rejectIfStoppedAfterOutput,
              );
          } catch (D) {
            p(oe.from(D, o?.rejectOnInputError, "thrown") ?? H(D));
          }
          return;
        }
        let N = x && x.trim().length > 0,
          R = u.signal === "SIGTERM" || u.signal === "SIGKILL" || u.code === "ABORT_ERR",
          L = u.code === void 0 && (u.signal === void 0 || yr.has(u.signal)),
          k = [];
        if (N) {
          if (
            ((k = o?.rawLines
              ? x === ""
                ? []
                : x.replace(/\n$/, "").split(`
`)
              : x
                  .trim()
                  .split(`
`)
                  .map((D) => D.replace(/\r$/, ""))
                  .filter(Boolean)),
            k.length > 0 && (R || I || L))
          )
            k = o?.rawLines ? Er(k, x) : k.slice(0, -1);
        }
        let Y = h.lastIndexOf(dt) > 4 || h.includes(`${dt}(?-u)`);
        if (
          (t(
            `rg error (signal=${u.signal}, code=${u.code}, stderr: ${Y ? "withheld: it may quote an ignore file" : h}), ${k.length} results`,
          ),
          o?.rejectOnPartial && (R || I || L))
        ) {
          p(
            n.aborted && n.reason?.name !== "TimeoutError"
              ? new Ie()
              : new XSt(
                  "Ripgrep listing is incomplete: it timed out, was killed or exceeded the output buffer.",
                  k,
                ),
          );
          return;
        }
        if (o?.rejectOnInputError && u.code === 2 && k.length === 0 && ct.test(h)) {
          if (e[0] !== lt) {
            m(ece([lt, ...e], r, n, o));
            return;
          }
          if (h.search(ct) === 0) {
            p(
              new bt(
                Y
                  ? "(ripgrep's explanation is withheld, because it may quote a file. Check the pattern, glob and file type for a syntax error.)"
                  : h,
              ),
            );
            return;
          }
        }
        if (
          o?.rejectOnInputError &&
          u.code === 2 &&
          k.every((D) => D.endsWith('"type":"summary"}')) &&
          h.startsWith(`rg: ${r}: `) &&
          !h.trimEnd().includes(`
`)
        ) {
          let D = Number(/\(os error (\d+)\)\s*$/.exec(h)?.[1]),
            G = r !== pTt && (E() === "windows" ? [Or, Tr] : [_t, _r]).includes(D);
          if (!Number.isNaN(D) && !G) {
            p(new Rt(D));
            return;
          }
        }
        if (o?.rejectOnInputError && "stdinSourceFailed" in u && u.stdinSourceFailed === !0) {
          p(be(u));
          return;
        }
        if (u.code !== 2 && u.code !== "ABORT_ERR") {
          let D = yt.has(b(u) ?? "");
          if (R || I || L || D || at(h))
            t(
              `rg failed (signal=${u.signal}, code=${u.code}): ${Y ? "message withheld: it may quote an ignore file" : u.message}`,
              { level: "error" },
            );
          else {
            let G =
              k.length === 0 && o?.rejectOnInputError && u.code !== "ECHILD"
                ? n.aborted
                  ? Pe(n)
                  : new Le()
                : void 0;
            if (
              (i(
                O5a(
                  Ze(
                    Y ? Error("ripgrep unexpected exit; its output is withheld") : H(u),
                    "ripgrep unexpected exit (signal or unmodeled code)",
                  ),
                  typeof u.code === "number" &&
                    !n.aborted &&
                    !("stdinSourceFailed" in u) &&
                    !(u instanceof DOMException)
                    ? u.code
                    : void 0,
                ),
              ),
              G !== void 0)
            ) {
              p(G);
              return;
            }
          }
          if (o?.rejectIfStoppedAfterOutput && N && !R && !I && u.code !== "ECHILD") {
            p(n.aborted ? Pe(n) : new Le());
            return;
          }
        }
        let K = k.length === 0 ? oe.from(u, o?.rejectOnInputError, "emitted") : void 0;
        if (K) {
          p(K);
          return;
        }
        if (I && k.length === 0 && o?.rejectOnInputError) {
          p(new Ot(u.message.startsWith("stderr") ? "stderr" : "stdout"));
          return;
        }
        if (R && k.length === 0) {
          p(Pe(n));
          return;
        }
        if (o?.rejectOnInputError && R && !(n.aborted && n.reason?.name !== "TimeoutError")) {
          p(
            new XSt(
              `${vt()}, so its results are incomplete: more matches may exist. Try searching a more specific path or pattern.`,
              k,
            ),
          );
          return;
        }
        m(k);
      },
      O = (u, x, h, g) => {
        try {
          _(u, x, h, g);
        } catch (B) {
          p(B instanceof RangeError ? Et(B) : H(B));
        }
      };
    try {
      o?.beforeSpawn?.(),
        ht(
          e,
          r,
          n,
          (u, x, h, g) => {
            if (g === void 0) O(u, x, h, !1);
            else m(g);
            if (d && !n.aborted && x === "" && !g?.length && (u === null ? h !== "" : u.code !== 2))
              Ne();
          },
          !1,
          o?.cwd,
          o?.stdin,
          o?.inheritFd,
          o?.searchOtherAppsData,
          o?.spawnDirFd,
          o?.beforeSpawn,
          f,
          o?.rejectIfStoppedAfterOutput,
        );
    } catch (u) {
      if ((p(oe.from(u, o?.rejectOnInputError, "thrown") ?? u), d && !n.aborted && b(u) !== void 0))
        Ne();
    }
  });
}
function Ne() {
  z()
    .testOnFirstUse()
    .catch((e) => {
      i(e);
    });
}
function EWr(e, r, n = []) {
  return z().countFilesRounded(e, r, n);
}
async function Lr(e, r, n) {
  let o = Q(e),
    d = v.relative(o, Q(ve()));
  if (d === "" || he(d)) return;
  for (let f = o; ; f = v.dirname(f)) {
    if (u6(f)) return;
    if (v.dirname(f) === f) break;
  }
  if (E() === "windows" && S("tengu_kind_barto", !0) !== !1 && FHt().mode === "embedded") return;
  try {
    if (await gn(nt(e), r, () => new Ie())) return;
    let m = ["--files", "--hidden"];
    n.forEach((u) => {
      m.push("--glob", `!${u}`);
    });
    let p = await Fr(m, e, r);
    if (p === 0) return 0;
    let _ = Math.floor(Math.log10(p)),
      O = Math.pow(10, _);
    return Math.round(p / O) * O;
  } catch (f) {
    if (f?.name !== "AbortError") t(`countFilesRoundedRg failed: ${f}`, { level: "error" });
  }
}
function c8l() {
  let e = FHt();
  return { mode: e.mode, path: e.command, working: z().status?.working ?? null };
}
async function Dr() {
  let e = z();
  if (e.status !== null) return;
  if (mR()) return;
  let r = FHt();
  try {
    let n;
    if (r.argv0) {
      let d = Bun.spawn([r.command, "--version"], {
          argv0: r.argv0,
          cwd: fe(),
          env: ZL(),
          stderr: "ignore",
          stdout: "pipe",
          windowsHide: !0,
          ...eh("helper"),
        }),
        [f, m] = await Promise.all([d.stdout.text(), d.exited]);
      n = { code: m, stdout: f };
    } else
      n = await At(r.command, [...r.args, "--version"], {
        timeout: 5000,
        env: ZL(),
        extendEnv: !1,
      });
    let o = n.code === 0 && !!n.stdout && n.stdout.startsWith("ripgrep ");
    e.setStatus({ working: o, lastTested: Date.now(), config: r }),
      t(`Ripgrep version check: ${o ? "PASSED" : "FAILED"} (mode=${r.mode}, path=${r.command})`),
      l("tengu_ripgrep_availability", {
        working: o ? 1 : 0,
        using_system: r.mode === "system" ? 1 : 0,
      });
  } catch (n) {
    e.setStatus({ working: !1, lastTested: Date.now(), config: r }),
      t(
        `Ripgrep version check threw (mode=${r.mode}, path=${r.command}): ${n instanceof Error ? n.message : String(n)}`,
        { level: "error" },
      );
  }
}
function ZKs(e, r) {
  let n = e.join(`
`);
  if (!n.includes("\x00")) return e;
  let o = [];
  if (r === "count") {
    let f = /([^\0]*)\0(\d+)(?:\n|$)/gy;
    for (let m = f.exec(n); m !== null; m = f.exec(n)) if (m[2] !== "0") o.push(`${m[1]}:${m[2]}`);
    return o;
  }
  let d = n.split("\x00");
  return (d.pop(), d.filter((f) => f !== ""));
}
export {
  kXt,
  FHt,
  Lte,
  vXt,
  XSt,
  ajo,
  l8l,
  YKs,
  bWr,
  XKs,
  ljo,
  hQn,
  djo,
  EXt,
  JKs,
  kWr,
  cjo,
  QKs,
  d8l,
  vWr,
  ujo,
  ece,
  EWr,
  c8l,
  ZKs,
};
