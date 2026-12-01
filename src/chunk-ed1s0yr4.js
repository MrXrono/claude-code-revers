// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { e2 } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { G, rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Uas } from "/$bunfs/root/chunk-e00a632f.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import {
  lstatSync as S,
  readFileSync as x,
  rmSync as g,
  unlinkSync as D,
  writeFileSync as b,
} from "fs";
import { join as d } from "path";
var a = "exit-cause",
  ytr = "session_in_use",
  _tr = "sign_in_unavailable",
  f = "exit-detail",
  _ = 20000;
function sx(e, t) {
  let n = t ?? process.env.CLAUDE_JOB_DIR;
  if (!n) return;
  try {
    m(d(n, a), e);
  } catch {}
}
function smo(e, t, n) {
  let r = n ?? process.env.CLAUDE_JOB_DIR,
    o = t.trim();
  if (!r || !o || o.length > _) return;
  try {
    m(
      d(r, f),
      `${e}
${o}`,
    );
  } catch {}
}
function m(e, t) {
  g(e, { force: !0 }), b(e, t, { mode: 384, flag: "wx" });
}
function imo(e) {
  c(d(e, a)), c(d(e, f));
}
function _Ka(e) {
  return c(d(e, a));
}
function SKa(e, t) {
  let n = c(d(e, f));
  if (!n) return;
  let r = n.indexOf(`
`);
  return r !== -1 && n.slice(0, r) === t ? n.slice(r + 1) : void 0;
}
function c(e) {
  try {
    let t = S(e);
    if (!t.isFile() || t.size > 65536) {
      try {
        g(e, { recursive: !0, force: !0 });
      } catch {}
      return;
    }
    let n = x(e, "utf8");
    return (D(e), n);
  } catch {
    return;
  }
}
var Str = new Set(["EPIPE", "EIO", "ENXIO", "EBADF"]),
  k = new Set(["EISDIR", "ENOTCONN", "ECONNRESET"]),
  T = new Set([...Str, "ECONNABORTED", "ECONNRESET", "ENOTCONN", "EOF"]);
function amo(e) {
  let t =
    e !== null && typeof e === "object" && "code" in e && typeof e.code === "string"
      ? e.code
      : void 0;
  return t !== void 0 && (k.has(t) || Str.has(t));
}
function xJe(e, t) {
  e.on("error", (n) => {
    if (n.code !== void 0 && Str.has(n.code)) {
      try {
        e.destroy?.();
      } catch {}
      t?.(n.code);
    }
  });
}
function wKa(e) {
  xJe(process.stdin, (t) => e("stdin", t)),
    xJe(process.stdout, (t) => e("stdout", t)),
    process.stdout.on("error", (t) => {
      Ife.markErrored(t.code);
    }),
    xJe(process.stderr),
    process.stderr.on("error", () => {
      E.giveUpOnUnflushed();
    });
}
function xis(e, t, n) {
  if (e.destroyed || e.writableEnded) return "dropped";
  return e.write(t, n) === !1 ? "backed-up" : "accepted";
}
class p {
  everWritten = !1;
  drainPromise = void 0;
  bytesQueued = 0;
  bytesFlushed = 0;
  notifyFlushProgress = void 0;
  notifyExternallyClocked = void 0;
  externallyClockedPromise = void 0;
  externallyClocked = !1;
  errored = !1;
  fullDiskCode = void 0;
  readerGoneAt = null;
  flushConfirmedPromise = void 0;
  flushCloseListener = void 0;
  frameBeingWritten = void 0;
  markEverWritten() {
    this.everWritten = !0;
  }
  recordQueued(e) {
    this.bytesQueued += e;
  }
  recordFlushed(e) {
    (this.bytesFlushed += e), this.notifyFlushProgress?.();
  }
  markErrored(e) {
    if (((this.errored = !0), e === "ENOSPC" || e === "EDQUOT")) this.fullDiskCode ??= e;
    if (e !== void 0 && T.has(e)) this.readerGoneAt ??= Date.now();
    this.notifyFlushProgress?.();
  }
  getFullDiskCode() {
    return this.fullDiskCode;
  }
  getReaderGoneAt() {
    return this.readerGoneAt;
  }
  outstandingBytes() {
    return process.stdout.destroyed || this.errored ? 0 : this.bytesQueued - this.bytesFlushed;
  }
  endStdoutOnce() {
    if (this.drainPromise === void 0) {
      let e = process.stdout;
      if (e.isTTY || e.destroyed || e.writableEnded || !this.everWritten) return;
      this.drainPromise = new Promise((t) => e.end(t));
    }
    return this.drainPromise;
  }
  fullyFlushed() {
    if (this.flushConfirmedPromise === void 0)
      this.flushConfirmedPromise = new Promise((e) => {
        let t = () => {
          if (this.outstandingBytes() <= 0) (this.notifyFlushProgress = void 0), e();
        };
        (this.notifyFlushProgress = t),
          (this.flushCloseListener = t),
          process.stdout.once("close", t),
          t();
      });
    return this.flushConfirmedPromise;
  }
  isExternallyClocked() {
    return this.externallyClocked;
  }
  ensureExternallyClockedPromise() {
    return (this.externallyClockedPromise ??= new Promise((e) => {
      this.notifyExternallyClocked = e;
    }));
  }
  markExternallyClocked() {
    (this.externallyClocked = !0),
      this.ensureExternallyClockedPromise(),
      this.notifyExternallyClocked?.(),
      (this.notifyExternallyClocked = void 0);
  }
  reset() {
    if (this.flushCloseListener !== void 0)
      process.stdout.removeListener("close", this.flushCloseListener);
    Object.assign(this, new p());
  }
}
var Ife = new p();
function Os(e) {
  Ife.markEverWritten();
  let t = Buffer.byteLength(e);
  if (
    xis(process.stdout, e, () => {
      Ife.recordFlushed(t);
    }) !== "dropped"
  )
    Ife.recordQueued(t);
}
async function lmo(e = 2000, { scaleBudgetToQueue: t = !0, isCleanExit: n = !1 } = {}) {
  let r = Ife.endStdoutOnce();
  if (r === void 0) return;
  let o = Promise.all([r, Ife.fullyFlushed()]),
    i = t ? yfi(e, n) : e;
  await rn(t ? Promise.race([o, O(e)]) : o, i, "stdout drain timeout (exit)")
    .catch(() => {
      if (n && !gfi() && xut() > 0)
        zb(`Warning: the end of the output was dropped, because the program reading it had not caught up after ${Math.round(i / 1000)} seconds.
`);
    })
    .catch(() => {});
}
function j_e() {
  Ife.markExternallyClocked();
}
function gfi() {
  return Ife.isExternallyClocked();
}
function O(e) {
  return Ife.ensureExternallyClockedPromise().then(() => G(e));
}
var P = 262144,
  C = 30000;
function xut() {
  return Ife.outstandingBytes();
}
function bKa() {
  return Ife.getFullDiskCode();
}
function kKa() {
  return Ife.getReaderGoneAt();
}
function yfi(e = 2000, t = !1) {
  if (t && !0 && xut() > 0) return C;
  return Math.min(C, Math.max(e, Math.ceil((xut() * 1000) / P)));
}
var v = 1048576,
  w = 1e4,
  A = e2((e) => e());
class h {
  unflushed = { length: 0, since: 0 };
  droppedCount = 0;
  droppedTotal = 0;
  write(e, t) {
    let n = this.unflushed;
    if (t && n.length >= v && (this.droppedCount > 0 || Date.now() - n.since >= w)) {
      this.droppedCount++, this.droppedTotal++;
      return;
    }
    let r = "writing",
      o = () => {
        let s = r === "unflushed";
        if (((r = "flushed"), s)) (n.length -= e.length), this.reportDropped();
      };
    if (A(() => xis(process.stderr, e, o)) === "backed-up" && r === "writing") {
      if (((r = "unflushed"), n.length === 0)) n.since = Date.now();
      n.length += e.length;
    }
  }
  giveUpOnUnflushed() {
    (this.unflushed = { length: 0, since: 0 }), this.reportDropped();
  }
  getDroppedTotal() {
    return this.droppedTotal;
  }
  reset() {
    Object.assign(this, new h());
  }
  reportDropped() {
    if (this.droppedCount > 0 && this.unflushed.length < v) {
      let e = this.droppedCount;
      (this.droppedCount = 0),
        this.write(
          `[stderr messages dropped before this line: ${e}. Whatever reads this stderr had not caught up for over 10 s and 1 MiB of output.]
`,
          !1,
        );
    }
  }
}
var E = se(new h(), (e) => e.reset());
function zb(e, { mayDrop: t = !1 } = {}) {
  E.write(e, t);
}
function vKa() {
  return E.getDroppedTotal();
}
function Put(e, t = 1) {
  if ((console.error(e), !Uas())) sx("exit_with_error");
  process.exit(t);
}
function wtr(e, t) {
  let n = e;
  if (n.readableEnded || n.destroyed) return Promise.resolve(!1);
  return new Promise((r) => {
    let o = (u) => {
        clearTimeout(l), e.off("end", i), e.off("close", i), e.off("data", s), r(u);
      },
      i = () => o(!1),
      s = () => {
        if ((clearTimeout(l), n.readableEnded || n.destroyed)) o(!1);
      },
      l = setTimeout(o, t, !0);
    e.once("end", i), e.once("close", i), e.once("data", s);
  });
}
async function* btr(e) {
  if (e.readableEnded || e.destroyed) return;
  let t = Symbol("stream-closed"),
    n = !1,
    r = null,
    o = () => {
      (n = !0), r?.();
    };
  e.once("close", o);
  let i = e[Symbol.asyncIterator]();
  try {
    while (!n) {
      let s = i.next();
      s.catch(() => {});
      let l = new Promise((y) => {
          r = () => y(t);
        }),
        u = await Promise.race([s, l]);
      if (((r = null), u === t || u.done)) return;
      yield String(u.value);
    }
  } finally {
    e.off("close", o), i.return?.().catch(() => {});
  }
}
export {
  ytr,
  _tr,
  sx,
  smo,
  imo,
  _Ka,
  SKa,
  Str,
  amo,
  xJe,
  wKa,
  xis,
  Ife,
  Os,
  lmo,
  j_e,
  gfi,
  xut,
  bKa,
  kKa,
  yfi,
  zb,
  vKa,
  Put,
  wtr,
  btr,
};
