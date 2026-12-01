// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ie, A, H, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { tee } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ni } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { OE } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Pan, hF, SM, VAt } from "/$bunfs/root/chunk-fec5znh0.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { vse } from "/$bunfs/root/chunk-s47hvmxn.js";
import { eP, yV } from "/$bunfs/root/chunk-km97xqf9.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { jHt } from "/$bunfs/root/chunk-9jwz28cc.js";
import { Oj, X9, BA } from "/$bunfs/root/chunk-yw50bzga.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { vTe, JAt, CE } from "/$bunfs/root/chunk-7jg200t7.js";
import { isUtf8 as M } from "buffer";
import { StringDecoder as k } from "string_decoder";
import { Readable as P } from "stream";
import { createReadStream as D, fstat as W } from "fs";
import { stat as z, readFile as N } from "fs/promises";
var O = 10485760,
  R = 8192,
  vda = 134217728,
  R8l = 20000,
  F = 1,
  U = 30000,
  j = 50;
class UHt extends Error {
  sizeInBytes;
  maxSizeBytes;
  constructor(t, e, n = "") {
    super(
      `File content (${wn(t)}) exceeds maximum allowed size (${wn(e)}). Use offset and limit parameters to read specific portions of the file, or search for specific content instead of reading the whole file.${n}`,
    );
    this.sizeInBytes = t;
    this.maxSizeBytes = e;
    this.name = "FileTooLargeError";
  }
}
var Eda = "The requested line range contains over";
class BHt extends Error {
  selectedBytes;
  maxSelectedBytes;
  constructor(t, e, n = "") {
    super(
      `${Eda} ${wn(e)} of text, more than a read can return. Use a smaller limit \u2014 or, if a single line is this large, no limit will fit it: search for specific content instead.${n}`,
    );
    this.selectedBytes = t;
    this.maxSelectedBytes = e;
    this.name = "SelectedRangeTooLargeError";
  }
}
var I = "The operation was aborted",
  w = new WeakMap();
function G(t, e) {
  let n = w.get(t);
  if (n === void 0) {
    let a = new Set();
    (n = { stops: a, stopAll: () => a.forEach((s) => s()) }),
      w.set(t, n),
      t.addEventListener("abort", n.stopAll, { once: !0 });
  }
  let { stops: i, stopAll: r } = n;
  return (
    i.add(e),
    () => {
      if ((i.delete(e), i.size === 0)) w.delete(t), t.removeEventListener("abort", r);
    }
  );
}
async function Sjo(t, e) {
  if (t === void 0) return e();
  if (t.aborted) throw new Ie(I);
  let { promise: n, reject: i } = Promise.withResolvers(),
    r = G(t, () => i(new Ie(I)));
  try {
    return await Promise.race([e(), n]);
  } finally {
    r();
  }
}
async function lst(t, e = 0, n, i, r, a) {
  r?.throwIfAborted();
  let s = a?.truncateOnByteLimit ?? !1,
    l = a?.maxSelectedBytes,
    d = a?.handle,
    o = (d && a?.handleStats) ?? (await Sjo(r, () => (d ? d.stat() : z(t))));
  if (l !== void 0 && o.isFile() && o.size < O && o.size <= l) l = void 0;
  if (o.isDirectory())
    throw Object.assign(Error(`EISDIR: illegal operation on a directory, read '${t}'`), {
      code: "EISDIR",
      errno: -21,
      syscall: "read",
      path: t,
    });
  if (o.isFile() && o.size < O) {
    if (!s && i !== void 0 && o.size > i) throw new UHt(o.size, i);
    let c = await Sjo(r, () => (d ? d.readFile({ signal: r }) : N(t, { signal: r })));
    if (!s && i !== void 0) {
      if (c.length > i) throw new UHt(c.length, i);
    }
    let { encoding: m, notText: u } = JAt(c);
    if (
      m === "utf8" &&
      n !== void 0 &&
      Number.isInteger(e) &&
      Number.isInteger(n) &&
      e >= 0 &&
      n > 0
    ) {
      let f = T(c, 0, e),
        y = T(c, f, n),
        h = e > 0 && c[0] === 239 && c[1] === 187 && c[2] === 191;
      return {
        ...PWr(
          e > 0 ? c.toString("utf8", f - 1, y) : c.toString("utf8", 0, y),
          h ? o.size - 3 : o.size,
          o.mtimeMs,
          Math.min(e, 1),
          n,
          s ? i : void 0,
          l,
        ),
        totalLines: y > c.length ? jHt(c) + 1 : e + n + jHt(c.subarray(y)) + 1,
        ...(u && { notText: u }),
      };
    }
    return {
      ...PWr(c.toString(m), o.size, o.mtimeMs, e, n, s ? i : void 0, l),
      ...(u && { notText: u }),
    };
  }
  return Y(
    t,
    e,
    n,
    i,
    l,
    o.isFile() ? void 0 : vda,
    o.isFile() ? o.size : 0,
    s,
    r,
    d
      ? {
          handle: d,
          mtimeMs: o.mtimeMs,
          positional: o.isFile(),
          polledPipe: o.isFIFO() ? a?.polledPipe : void 0,
        }
      : void 0,
  );
}
function iVs(t) {
  let e = t.join(`
`);
  return t.length === 1 ? OE(e) : e;
}
function T(t, e, n) {
  let i = e,
    r = n;
  while (i < t.length) {
    let a = jHt(t.subarray(i, i + R));
    if (a >= r) break;
    (r -= a), (i += R);
  }
  for (; r > 0; r--) if (((i = t.indexOf(10, i) + 1), i === 0)) return t.length + 1;
  return i;
}
function PWr(t, e, n, i, r, a, s) {
  let l = t.charCodeAt(0) === 65279;
  if (l) e -= 3;
  let d = l ? t.slice(1) : t;
  if (i === 0 && r === void 0 && a === void 0 && s === void 0) {
    let p = d.includes("\r")
      ? d.replaceAll(
          `\r
`,
          `
`,
        )
      : d;
    if (p.endsWith("\r")) p = p.slice(0, -1);
    let x = 1,
      S = p.indexOf(`
`);
    while (S !== -1)
      x++,
        (S = p.indexOf(
          `
`,
          S + 1,
        ));
    return {
      content: p,
      lineCount: x,
      totalLines: x,
      totalBytes: e,
      readBytes: Buffer.byteLength(p, "utf8"),
      mtimeMs: n,
      truncatedByBytes: !1,
    };
  }
  let o = r !== void 0 ? i + r : 1 / 0,
    c = [],
    m = 0,
    u = 0,
    f,
    y = 0,
    h = !1;
  function g(p) {
    if (s !== void 0 || a !== void 0) {
      let x = c.length > 0 ? 1 : 0,
        S = y + x + Buffer.byteLength(p);
      if (a !== void 0 && S > a) {
        h = !0;
        return;
      }
      if (s !== void 0 && S > s) throw new BHt(S, s);
      y = S;
    }
    c.push(p);
  }
  while (
    (f = d.indexOf(
      `
`,
      u,
    )) !== -1
  ) {
    if (m >= i && m < o && !h) {
      let p = d.slice(u, f);
      if (p.endsWith("\r")) p = p.slice(0, -1);
      g(p);
    }
    m++, (u = f + 1);
  }
  if (m >= i && m < o && !h) {
    let p = d.slice(u);
    if (p.endsWith("\r")) p = p.slice(0, -1);
    g(p);
  }
  m++;
  let B = iVs(c);
  return {
    content: B,
    lineCount: c.length,
    totalLines: m,
    totalBytes: e,
    readBytes: Buffer.byteLength(B, "utf8"),
    mtimeMs: n,
    truncatedByBytes: h,
  };
}
function V(t) {
  W(t, (e, n) => {
    this.resolveMtime(e ? 0 : n.mtimeMs);
  });
}
function q(t) {
  if (this.isFirstChunk && vTe(t) === "utf16le")
    (this.decoder = new k("utf16le")), (this.maySkipDecoding = !1);
  let e =
      this.maySkipDecoding &&
      (this.currentLineIndex < this.offset || this.currentLineIndex >= this.endLine)
        ? t.indexOf(10) + 1
        : 0,
    n = e > 0 ? t.lastIndexOf(10) + 1 : 0,
    i = t.subarray(e, n);
  if (i.length === 0 || !M(i)) {
    L.call(this, t);
    return;
  }
  if ((L.call(this, t.subarray(0, e)), this.stream.destroyed)) return;
  let r = jHt(i);
  if (this.currentLineIndex < this.endLine && this.currentLineIndex + r > this.offset) {
    L.call(this, t.subarray(e));
    return;
  }
  (this.currentLineIndex += r), (this.totalBytesRead += i.length), L.call(this, t.subarray(n));
}
function L(t) {
  let e = this.decoder.write(t);
  if (e.length > 0) C.call(this, e);
}
function C(t) {
  let e = t;
  if (this.isFirstChunk) {
    if (((this.isFirstChunk = !1), e.charCodeAt(0) === 65279)) e = e.slice(1);
  }
  let n = Buffer.byteLength(e);
  if (
    ((this.totalBytesRead += n),
    this.hardCapBytes !== void 0 && this.totalBytesRead > this.hardCapBytes)
  ) {
    this.stream.destroy(new UHt(this.totalBytesRead, this.hardCapBytes));
    return;
  }
  if (
    !this.truncateOnByteLimit &&
    this.maxBytes !== void 0 &&
    this.totalBytesRead > this.maxBytes
  ) {
    this.stream.destroy(new UHt(Math.max(this.sizeOnDisk, this.totalBytesRead), this.maxBytes));
    return;
  }
  let i = this.partial,
    r = this.partialBytes + n;
  (this.partial = ""), (this.partialBytes = 0);
  let a = 0,
    s;
  while (
    (s = e.indexOf(
      `
`,
      a,
    )) !== -1
  ) {
    if (this.currentLineIndex >= this.offset && this.currentLineIndex < this.endLine) {
      let l = (a === 0 ? i : "") + e.slice(a, s);
      if (l.endsWith("\r")) l = l.slice(0, -1);
      let d = this.truncateOnByteLimit ? this.maxBytes : void 0;
      if (d !== void 0 || this.maxSelectedBytes !== void 0) {
        let o = this.selectedLines.length > 0 ? 1 : 0,
          c = this.selectedBytes + o + Buffer.byteLength(l);
        if (d !== void 0 && c > d)
          (this.truncatedByBytes = !0), (this.endLine = this.currentLineIndex);
        else if (this.maxSelectedBytes !== void 0 && c > this.maxSelectedBytes) {
          this.stream.destroy(new BHt(c, this.maxSelectedBytes));
          return;
        } else (this.selectedBytes = c), this.selectedLines.push(l);
      } else this.selectedLines.push(l);
    }
    this.currentLineIndex++, (a = s + 1);
  }
  if (a < e.length) {
    if (this.currentLineIndex >= this.offset && this.currentLineIndex < this.endLine) {
      let l = a === 0 ? i + e : e.slice(a),
        d = a === 0 ? r : Buffer.byteLength(l),
        o = this.truncateOnByteLimit ? this.maxBytes : void 0;
      if (o !== void 0 || this.maxSelectedBytes !== void 0) {
        let c = this.selectedLines.length > 0 ? 1 : 0,
          m = this.selectedBytes + c + d;
        if (o !== void 0 && m > o) {
          (this.truncatedByBytes = !0), (this.endLine = this.currentLineIndex);
          return;
        }
        if (this.maxSelectedBytes !== void 0 && m > this.maxSelectedBytes) {
          this.stream.destroy(new BHt(m, this.maxSelectedBytes));
          return;
        }
      }
      (this.partial = l), (this.partialBytes = d);
    }
  }
}
function X() {
  let t = this.decoder.end();
  if (t.length > 0) {
    if ((C.call(this, t), this.stream.destroyed)) return;
  }
  let e = this.partial;
  if (e.endsWith("\r")) e = e.slice(0, -1);
  if (this.currentLineIndex >= this.offset && this.currentLineIndex < this.endLine)
    if (this.truncateOnByteLimit && this.maxBytes !== void 0) {
      let r = this.selectedLines.length > 0 ? 1 : 0;
      if (this.selectedBytes + r + Buffer.byteLength(e) > this.maxBytes) this.truncatedByBytes = !0;
      else this.selectedLines.push(e);
    } else this.selectedLines.push(e);
  this.currentLineIndex++;
  let n = iVs(this.selectedLines),
    i = this.truncatedByBytes;
  this.mtimeReady.then((r) => {
    this.resolve({
      content: n,
      lineCount: this.selectedLines.length,
      totalLines: this.currentLineIndex,
      totalBytes: this.totalBytesRead,
      readBytes: Buffer.byteLength(n, "utf8"),
      mtimeMs: r,
      truncatedByBytes: i,
    });
  });
}
function Y(t, e, n, i, r, a, s, l, d, o) {
  return new Promise((c, m) => {
    let u = {
      stream: o
        ? Tda(o.handle, o.positional, d, "lent", o.polledPipe)
        : D(t, { highWaterMark: 524288, ...(d ? { signal: d } : void 0) }),
      decoder: new k("utf8"),
      offset: e,
      endLine: n !== void 0 ? e + n : 1 / 0,
      maxBytes: i,
      maxSelectedBytes: r,
      hardCapBytes: a,
      sizeOnDisk: s,
      truncateOnByteLimit: l,
      resolve: c,
      totalBytesRead: 0,
      selectedBytes: 0,
      truncatedByBytes: !1,
      currentLineIndex: 0,
      selectedLines: [],
      partial: "",
      partialBytes: 0,
      isFirstChunk: !0,
      maySkipDecoding: a === void 0 && (l || i === void 0),
      resolveMtime: () => {},
      mtimeReady: null,
    };
    if (
      ((u.mtimeReady = new Promise((f) => {
        u.resolveMtime = f;
      })),
      o)
    )
      u.resolveMtime(o.mtimeMs);
    else u.stream.once("open", V.bind(u));
    u.stream.on("data", Q.bind(u)), u.stream.once("end", Z.bind(u)), u.stream.once("error", m);
  });
}
function v(t) {
  return function (...e) {
    try {
      t.apply(this, e);
    } catch (n) {
      this.stream.destroy(H(n));
    }
  };
}
var Q = v(q),
  Z = v(X);
function _(t) {
  t._read(0);
}
function Tda(t, e, n, i = "copied", r) {
  let s = Buffer.allocUnsafe(524288),
    l = e ? 0 : null,
    d = !1,
    o = r === void 0,
    c = !1,
    m = 0,
    u,
    f = new P({
      read() {
        if (d) return;
        (d = !0),
          t
            .read(s, 0, 524288, l)
            .then(({ bytesRead: h }) => {
              if (((d = !1), f.destroyed)) return;
              if (h === 0 && !o) {
                if (c)
                  throw new A(
                    "Nothing is writing to this pipe. Check that the app serving it is running and unlocked.",
                    "Named pipe has no writer",
                  );
                u = setTimeout(_, F, f);
                return;
              }
              if (((o = !0), (m = 0), h === 0)) {
                f.push(null);
                return;
              }
              if (l !== null) l += h;
              let g = s.subarray(0, h);
              if (i === "copied") {
                f.push(Buffer.from(g));
                return;
              }
              if ((f.push(g), f.readableLength > 0)) s = Buffer.allocUnsafe(524288);
            })
            .catch((h) => {
              if (((d = !1), r && !f.destroyed && b(h) === "EAGAIN")) {
                (o = !0), (u = setTimeout(_, ++m > U ? j : F, f));
                return;
              }
              f.destroy(H(h));
            });
      },
    }),
    y =
      r &&
      setTimeout(() => {
        c = !0;
      }, r.writerWaitMs);
  if (r)
    f.once("close", () => {
      clearTimeout(y), clearTimeout(u);
    });
  if (n) {
    let h = () => {
      f.destroy(n.reason instanceof Error ? n.reason : new Ie());
    };
    if (n.aborted) h();
    else
      n.addEventListener("abort", h, { once: !0 }),
        f.once("close", () => n.removeEventListener("abort", h));
  }
  return f;
}
import { constants as J } from "fs";
import { open as ee, readlink as te } from "fs/promises";
async function SQn(t, e, n = {}) {
  if (K()) {
    if (t.has(e)) vse("file_state_resync");
    return null;
  }
  let i = ne(t, e);
  if (!i) return null;
  try {
    let r = await hF(e);
    if (r <= i.timestamp) return null;
    let a = BA((await CE(e)).content);
    if (t.get(e) !== i) return null;
    return ie(t, e, i, r, a, n.requireReadBeforeWrite === !0);
  } catch {
    return null;
  }
}
function ne(t, e) {
  let n = t.get(e);
  if (!n) return null;
  let i = n.isPartialView === !0 && (n.offset ?? 1) <= 1 && n.limit === void 0;
  return Oj(n) || i ? n : null;
}
function ie(t, e, n, i, r, a) {
  let s = X9(n, r);
  return (
    t.set(e, {
      content: r,
      timestamp: i,
      offset: void 0,
      limit: void 0,
      ...((!s || n.contentNotInModelContext) && { contentNotInModelContext: !0 }),
      ...((n.isPartialView || (a && !s)) && { isPartialView: !0 }),
      ...(((a && !s) || n.refreshedBehindModel) && { refreshedBehindModel: !0 }),
      ...(n.startupMemorySeed && { startupMemorySeed: !0 }),
      ...(s && n.seededFromContext && { seededFromContext: !0 }),
    }),
    s ? "unchanged" : "changed"
  );
}
function re(t, e) {
  if (t.content === "" && t.contentHash !== void 0) {
    let r = t.contentLength ?? 0;
    return e < r || e > r * 4 + 3;
  }
  let n = Buffer.byteLength(t.content),
    i = 0;
  for (
    let r = t.content.indexOf(`
`);
    r !== -1;
  )
    i++,
      (r = t.content.indexOf(
        `
`,
        r + 1,
      ));
  return e < n || e > n + i + 3;
}
function Ada() {
  return Tn() ? { product: eP, attach: yV } : void 0;
}
function AGe(t, e, n) {
  let i = `${n.product}/`;
  if (!t.startsWith(i)) return !1;
  let r = t.slice(i.length);
  return r.split("/").every((s) => s !== "" && s !== "." && s !== "..") && e === `${n.attach}/${r}`;
}
function aVs(t, e, n) {
  let i = Ada();
  if (i === void 0) return !1;
  return AGe(t, e, i) || (n?.orTheLinkItself === !0 && t === i.product && e === i.attach);
}
async function x8l(t, e, n, i, r, a = {}) {
  let s = !1,
    l = (d, o) => {
      if (!s && !r.aborted) (s = !0), a.onOutcome?.(d, o);
    };
  try {
    return await se(t, e, n, i, r, l);
  } catch (d) {
    throw (l("other"), d);
  }
}
async function se(t, e, n, i, r, a) {
  let s = (u) => (a(u), !1);
  if (!Oj(n)) return s("partial_view");
  if (n.touchCompared) return s("already_compared");
  r.throwIfAborted();
  let l = tee(),
    d = E(),
    o = d === "linux" || d === "wsl",
    c = typeof l === "number" && (o || (d === "macos" && !(await Pan()))),
    m;
  try {
    if (!c && (await VAt(e)) === void 0) return s("other");
    m = typeof l === "number" ? await SM(e, l | J.O_NOFOLLOW, d) : await ee(e, l);
  } catch (u) {
    let f = b(u);
    if (f === "ENOENT" || f === "ELOOP") return s(f === "ENOENT" ? "enoent" : "leaf_link");
    throw u;
  }
  try {
    let u = await m.stat(),
      f = o
        ? await te(`/proc/self/fd/${m.fd}`).catch(() => {
            return;
          })
        : e;
    if (!u.isFile()) return s("not_regular");
    if (u.size > i) return s("oversize");
    if (u.nlink > 1) return s("nlink");
    if (f === void 0) return s("other");
    if (f !== e) return s("link_on_path");
    if (!c) {
      let g = await m.stat({ bigint: !0 }),
        B = await VAt(e);
      if (B === void 0 || B.dev !== g.dev || B.ino !== g.ino || Ni(B.ino)) return s("link_on_path");
    }
    let y = !1,
      h = !1;
    try {
      (y =
        !re(n, u.size) &&
        X9(n, (await lst(e, 0, void 0, i, r, { handle: m, handleStats: u })).content)),
        (h = !0);
    } finally {
      if (!r.aborted && t.get(e) === n) {
        if (
          (t.set(e, { ...n, ...(y && { timestamp: Math.floor(u.mtimeMs) }), touchCompared: !0 }), h)
        )
          a(y ? "same" : "differs", u.size);
      } else (y = !1), a("other");
    }
    return y;
  } finally {
    let u = m.close();
    if (r.aborted) t.noteReadUnderWay(e, u);
    else await u;
  }
}
export { vda, R8l, UHt, Eda, BHt, Sjo, lst, iVs, PWr, Tda, SQn, Ada, AGe, aVs, x8l };
