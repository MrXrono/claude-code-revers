// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { cln, t, vb, tee, Ao, re, wO, lfi } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { isUtf8 as E } from "buffer";
import { closeSync as x, fstatSync as S, openSync as R, readlinkSync as w } from "fs";
import { open as l, readlink as T } from "fs/promises";
function y(n, e) {
  if (!cln()) return;
  let { resolvedPath: r, isSymlink: i } = Ao(n, e);
  if (i) t(`Reading through symlink: ${e} -> ${r}`);
}
function L(n, e, r) {
  let i = n.statSync(e);
  return (aMe(i, e, r), i);
}
function aMe(n, e, r) {
  if (n.isDirectory())
    throw Object.assign(Error("EISDIR: illegal operation on a directory, read"), {
      code: "EISDIR",
      errno: -21,
      syscall: "read",
      path: e,
    });
  if (!n.isFile()) throw u(e);
  if (r !== void 0 && n.size > r)
    throw Object.assign(Error("File exceeds maxBytes limit"), {
      code: "ERR_FILE_TOO_LARGE",
      path: e,
      size: n.size,
      maxBytes: r,
    });
}
function u(n) {
  return Object.assign(Error("Not a regular file (device, FIFO, or socket)"), {
    code: "ERR_NOT_REGULAR_FILE",
    path: n,
  });
}
var $Fn = 10485760;
function m() {
  return !0;
}
function F(n, e) {
  let { resolvedPath: r, isCanonical: i } = Ao(re(), e);
  if (i) return r;
  return dn(n) ? e : void 0;
}
async function Ker(n, e) {
  if (e?.refusesName(n)) throw u(n);
  let r = await l(n, tee()).catch((i) => {
    if (b(i) !== "EAGAIN") throw i;
    return l(n, "r");
  });
  try {
    let i = await r.stat().catch(() => null);
    if (i !== null) {
      if ((aMe(i, n, e?.maxSizedBytes), i.size !== 0)) {
        if (e === void 0) return null;
        let o = await wO(r, e.maxSizedBytes + 1, "file", i.size);
        return (Opo(o.length, n, e.maxSizedBytes), o);
      }
    }
    if (e !== void 0 && m()) {
      let o = await T(`/proc/self/fd/${r.fd}`).catch((s) => F(s, n));
      if (e.refusesName(o)) throw u(n);
    }
    return await vss(r, n);
  } finally {
    await r.close().catch(() => {});
  }
}
function Kza(n, e) {
  using r = vb`readUnsizedFileBytesSync(${n})`;
  if (e?.(n)) throw u(n);
  let i = R(n, tee());
  try {
    let o;
    try {
      o = S(i);
    } catch {}
    if (o !== void 0) aMe(o, n, $Fn);
    if (e !== void 0 && m()) {
      let a;
      try {
        a = w(`/proc/self/fd/${i}`);
      } catch (f) {
        a = F(f, n);
      }
      if (e(a)) throw u(n);
    }
    let s = lfi(i, $Fn + 8, "stream");
    return (Opo(s.length, n, $Fn), s);
  } finally {
    try {
      x(i);
    } catch {}
  }
}
async function vss(n, e) {
  let r = await wO(n, $Fn + 8, "stream");
  return (Opo(r.length, e, $Fn), r);
}
function xxd(n, e) {
  if (n.isFile() && Number(n.nlink) > 1)
    throw Object.assign(Error("File has more than one hard link"), {
      code: "ERR_MULTIPLE_LINKS",
      path: e,
    });
}
function Opo(n, e, r) {
  if (r === void 0) return;
  if (n > r)
    throw Object.assign(Error("File exceeds maxBytes limit"), {
      code: "ERR_FILE_TOO_LARGE",
      path: e,
      size: n,
      maxBytes: r,
    });
}
function kfe(n) {
  return n != null && typeof n === "object" && "code" in n && n.code === "ERR_NOT_REGULAR_FILE";
}
function yF(n) {
  return n != null && typeof n === "object" && "code" in n && n.code === "ERR_FILE_TOO_LARGE";
}
function vTe(n) {
  if (n.byteLength === 0) return "utf8";
  if (n.byteLength >= 2) {
    if (n[0] === 255 && n[1] === 254) return "utf16le";
  }
  if (n.byteLength >= 3 && n[0] === 239 && n[1] === 187 && n[2] === 191) return "utf8";
  return "utf8";
}
var g = 4096,
  _ = 8000;
function Vza(n) {
  return n.subarray(0, _).includes(0);
}
function JAt(n) {
  let e = vTe(n.subarray(0, g));
  if (e === "utf16le" && n.byteLength % 2 !== 0)
    return { encoding: e, notText: "utf16le_odd_length" };
  if (e !== "utf8") return { encoding: e };
  if (n.byteLength >= 2 && n[0] === 254 && n[1] === 255) return { encoding: e, notText: "utf16be" };
  if (Vza(n)) return { encoding: e, notText: "nul" };
  return E(n) ? { encoding: e } : { encoding: e, notText: "not_utf8" };
}
function Nan(n, e) {
  return e !== "" && n?.charCodeAt(0) === 65279 && e.charCodeAt(0) !== 65279 ? `\uFEFF${e}` : e;
}
function AV(n) {
  let e = vTe(n.subarray(0, g));
  return Buffer.from(n.buffer, n.byteOffset, n.byteLength)
    .toString(e)
    .replaceAll(
      `\r
`,
      `
`,
    );
}
function qza(n) {
  let { buffer: e, bytesRead: r } = re().readSync(n, { length: g });
  return vTe(e.subarray(0, r));
}
function UFn(n) {
  let e = 0,
    r = 0;
  for (let i = 0; i < n.length; i++)
    if (
      n[i] ===
      `
`
    )
      if (i > 0 && n[i - 1] === "\r") e++;
      else r++;
  return e > r ? "CRLF" : "LF";
}
function Yza(n, e, r) {
  let i = re();
  y(i, n);
  let o = L(i, n, e);
  r?.(o);
  let s = e === void 0 && o.size === 0 ? Kza(n) : void 0,
    a = s === void 0 ? qza(n) : vTe(s),
    f;
  if (s !== void 0) f = s.toString(a);
  else if (e === void 0) f = i.readFileSync(n, { encoding: a });
  else {
    let { buffer: d, bytesRead: p } = i.readSync(n, { length: e + 1 });
    Opo(p, n, e), (f = d.subarray(0, p).toString(a));
  }
  let c = UFn(f.slice(0, 4096));
  return {
    content: f.replaceAll(
      `\r
`,
      `
`,
    ),
    encoding: a,
    lineEndings: c,
  };
}
function Bz(n, e, r) {
  return Yza(n, e, r).content;
}
async function CE(n, e, r) {
  let i = re();
  y(i, n), aMe(await i.stat(n), n, e);
  await using o = await l(n, tee());
  return await aut(o, n, e, r);
}
async function aut(n, e, r, i) {
  let o = await n.stat();
  aMe(o, e, r), i?.(o);
  let s;
  if (r !== void 0) (s = await wO(n, r + 1, "file", o.size)), Opo(s.length, e, r);
  else if (o.size === 0) s = await vss(n, e);
  else s = await n.readFile();
  let { encoding: a, notText: f } = JAt(s),
    c = s.toString(a),
    d = UFn(c.slice(0, 4096));
  return {
    content: c.replaceAll(
      `\r
`,
      `
`,
    ),
    encoding: a,
    lineEndings: d,
    ...(f && { notText: f }),
  };
}
export {
  aMe,
  $Fn,
  Ker,
  Kza,
  vss,
  xxd,
  Opo,
  kfe,
  yF,
  vTe,
  Vza,
  JAt,
  Nan,
  AV,
  qza,
  UFn,
  Yza,
  Bz,
  CE,
  aut,
};
