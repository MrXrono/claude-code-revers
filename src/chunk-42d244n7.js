// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { sP } from "/$bunfs/root/chunk-h74qjyr6.js";
import { isAbsolute as v, normalize as N } from "path";
import { inflateRawSync as P } from "zlib";
var E = {
  MAX_FILE_SIZE: 536870912,
  MAX_TOTAL_SIZE: 1073741824,
  MAX_FILE_COUNT: 1e5,
  MAX_COMPRESSION_RATIO: 50,
};
function JSt(e) {
  if (sP(e)) return !1;
  for (let r of e.split(/[/\\]/)) if (/^\.\. [ .]*$/.test(r)) return !1;
  let n = N(e);
  if (v(n)) return !1;
  return !0;
}
function D(e, n) {
  n.fileCount++;
  let r;
  if (n.fileCount > E.MAX_FILE_COUNT)
    r = `Archive contains too many files: ${n.fileCount} (max: ${E.MAX_FILE_COUNT})`;
  let i = Xt(e.name, 120);
  if (!JSt(e.name))
    r = `Unsafe file path detected: "${i}". Path traversal or absolute paths are not allowed.`;
  let s = e.originalSize || 0;
  if (s > E.MAX_FILE_SIZE)
    r = `File "${i}" is too large: ${Math.round(s / 1024 / 1024)}MB (max: ${Math.round(E.MAX_FILE_SIZE / 1024 / 1024)}MB)`;
  if (((n.totalUncompressedSize += s), n.totalUncompressedSize > E.MAX_TOTAL_SIZE))
    r = `Archive total size is too large: ${Math.round(n.totalUncompressedSize / 1024 / 1024)}MB (max: ${Math.round(E.MAX_TOTAL_SIZE / 1024 / 1024)}MB)`;
  let o = n.totalUncompressedSize / n.compressedSize;
  if (o > E.MAX_COMPRESSION_RATIO)
    r = `Suspicious compression ratio detected: ${o.toFixed(1)}:1 (max: ${E.MAX_COMPRESSION_RATIO}:1). This may be a zip bomb.`;
  return r ? { isValid: !1, error: r } : { isValid: !0 };
}
async function QSt(e) {
  let n = { fileCount: 0, totalUncompressedSize: 0, compressedSize: e.length },
    r = ist(new Uint8Array(e.buffer, e.byteOffset, e.byteLength), (i) => B(i, n));
  return (
    t(
      `Zip extraction completed: ${n.fileCount} files, ${Math.round(n.totalUncompressedSize / 1024)}KB uncompressed`,
    ),
    r
  );
}
function S8l(e) {
  let n = { fileCount: 0, totalUncompressedSize: 0, compressedSize: e.length };
  return new Map(X(new Uint8Array(e.buffer, e.byteOffset, e.byteLength), (r) => B(r, n), !1));
}
var k = 101010256,
  H = 101075792,
  z = 117853008,
  F = 33639248,
  G = 65557,
  K = 2048,
  W = 28789,
  L = 0,
  Y = 8;
function c(e) {
  return e === void 0
    ? Error("invalid zip data")
    : new A(`invalid zip data: ${e}`, "invalid zip data");
}
function a(e, n) {
  if (n + 2 > e.length) throw c();
  return e[n] | (e[n + 1] << 8);
}
function f(e, n) {
  if (n + 4 > e.length) throw c();
  return (e[n] | (e[n + 1] << 8) | (e[n + 2] << 16) | (e[n + 3] << 24)) >>> 0;
}
function C(e, n) {
  return f(e, n) + f(e, n + 4) * 4294967296;
}
function j(e) {
  let n = "";
  for (let r = 0; r < e.length; r += 16384) n += String.fromCharCode(...e.subarray(r, r + 16384));
  return n;
}
function ist(e, n, { refuseUnlisted: r = !1 } = {}) {
  let i = {};
  for (let [s, o] of X(e, n, r)) i[s] = yda(o);
  return i;
}
function* X(e, n, r) {
  let i = e.length - 22;
  while (i < 0 || f(e, i) !== k) {
    if (i <= 0 || e.length - i > G) throw c();
    i--;
  }
  let s = a(e, i + 8);
  if (s === 0) return;
  let o = f(e, i + 16),
    l = !1;
  if ((o === 4294967295 || s === 65535) && i >= 20 && f(e, i - 20) === z) {
    let p = f(e, i - 12);
    if (p + 56 <= e.length && f(e, p) === H) (l = !0), (s = f(e, p + 32)), (o = f(e, p + 48));
  }
  if (r && !l && i >= 20 && f(e, i - 20) === z) throw c();
  let m = new TextDecoder();
  for (let p = 0; p < s; p++) {
    if (f(e, o) !== F) throw c();
    let M = a(e, o + 8),
      h = a(e, o + 10),
      g = a(e, o + 28),
      _ = a(e, o + 30),
      T = a(e, o + 32),
      y = o + 46;
    if (y + g > e.length) throw c();
    let x = e.subarray(y, y + g),
      w = M & K ? m.decode(x) : j(x),
      S = f(e, o + 20),
      U = f(e, o + 24),
      O = f(e, o + 42),
      I = y + g;
    if (l && S === 4294967295) {
      let u = I + _,
        d = I;
      while (d + 4 <= u && a(e, d) !== 1) d += 4 + a(e, d + 2);
      if (d + 28 > u) throw c();
      (U = C(e, d + 4)), (S = C(e, d + 12)), (O = C(e, d + 20));
    }
    o = I + _ + T;
    let V = Math.min(I + _, e.length),
      R = !1;
    for (let u = I; u + 4 <= V; u += 4 + a(e, u + 2))
      R ||= a(e, u) === W && Buffer.compare(e.subarray(u + 9, u + 4 + a(e, u + 2)), x) !== 0;
    if (
      !n({
        name: w,
        originalSize: U,
        bytesToInflate: h === L ? 0 : S,
        nameBytes: x,
        hasOtherName: R,
      })
    )
      continue;
    let Z = O + 30 + a(e, O + 26) + a(e, O + 28);
    if (Z + S > e.length) throw c();
    if (h === L && S !== U) throw c("stored entry size mismatch");
    if (h !== L && h !== Y) throw c(`unsupported compression method ${h}`);
    yield [w, { raw: e.subarray(Z, Z + S), isStored: h === L, originalSize: U }];
  }
  if (r && f(e, o) === F) throw c();
}
function yda({ raw: e, isStored: n, originalSize: r }) {
  if (n) return e.slice();
  if (e.length === 0 && r === 0) return new Uint8Array(0);
  let i;
  try {
    i = P(e, {
      maxOutputLength: Math.max(r, 1),
      chunkSize: Math.min(Math.max(r + 1, 64), 1048576),
    });
  } catch (s) {
    let o = b(s);
    throw c(o?.startsWith("Z_") ? o : "entry larger than declared");
  }
  return new Uint8Array(i.buffer, i.byteOffset, i.byteLength);
}
var ZSt = 493;
function ewt(e) {
  let n = Buffer.from(e.buffer, e.byteOffset, e.byteLength),
    r = {},
    i = Math.max(0, n.length - 22 - 65535),
    s = -1;
  for (let m = n.length - 22; m >= i; m--)
    if (n.readUInt32LE(m) === 101010256) {
      s = m;
      break;
    }
  if (s < 0) return r;
  let o = n.readUInt16LE(s + 10),
    l = n.readUInt32LE(s + 16);
  for (let m = 0; m < o; m++) {
    if (l + 46 > n.length || n.readUInt32LE(l) !== 33639248) break;
    let p = n.readUInt16LE(l + 4),
      M = n.readUInt16LE(l + 28),
      h = n.readUInt16LE(l + 30),
      g = n.readUInt16LE(l + 32),
      _ = n.readUInt32LE(l + 38),
      T = n.toString("utf8", l + 46, l + 46 + M);
    if (p >> 8 === 3) {
      let y = (_ >>> 16) & 65535;
      if (y) r[T] = y;
    }
    l += 46 + M + h + g;
  }
  return r;
}
function B(e, n) {
  let r = D(e, n);
  if (!r.isValid) throw new A(r.error, "MCPB zip entry validation failed");
  return !0;
}
export { JSt, QSt, S8l, ist, yda, ZSt, ewt };
