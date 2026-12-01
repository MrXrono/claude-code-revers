// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Iut, F, nr, K, Ed, Fnr } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, d, b, q, dn, G6, _n, HE } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Qo, Td, hl, wu, Oa, BV } from "/$bunfs/root/chunk-8e8ebty4.js";
import { m } from "/$bunfs/root/chunk-a897rq0n.js";
import { MH, Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { Ni, kI } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { UW, fe, oln, rln, tis } from "/$bunfs/root/chunk-wzbbvanm.js";
import {
  o$n,
  r$n,
  jS,
  xm,
  Ut,
  t,
  y,
  Qpo,
  P_,
  kg,
  Ao,
  S1,
  Hi,
  Xi,
  M6,
  re,
  wO,
} from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import {
  Ho,
  iP,
  gU,
  Ipo,
  Ess,
  Tss,
  Xza,
  bT,
  Jza,
  Qza,
  Css,
  BFn,
  Fui,
  $ui,
  x_e,
  RV,
  aP,
  Rss,
  n2a,
  o2a,
  Dxd,
} from "/$bunfs/root/chunk-jrsqz6tb.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ca } from "/$bunfs/root/chunk-h74qjyr6.js";
import { aMe, Opo, AV, qza, aut } from "/$bunfs/root/chunk-7jg200t7.js";
import { hw } from "/$bunfs/root/chunk-7j8074g4.js";
import { gtr, aqe, ICt, d$n } from "/$bunfs/root/chunk-hyt2v425.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { randomBytes as xn } from "crypto";
import {
  closeSync as de,
  fchmodSync as xt,
  constants as Y,
  fstatSync as Te,
  writeFileSync as vn,
  fsyncSync as Fn,
  ftruncateSync as Rn,
  lstatSync as In,
  openSync as ye,
  statSync as It,
} from "fs";
import { lstat as Ze, open as Ee, readlink as Tt, realpath as Tn, stat as Qe } from "fs/promises";
import { homedir as Pn } from "os";
import {
  basename as ue,
  dirname as X,
  extname as ze,
  isAbsolute as qe,
  join as pe,
  normalize as Pt,
  parse as At,
  relative as Ae,
  resolve as Ce,
  sep as Se,
} from "path";
import {
  closeSync as kt,
  fstatSync as bt,
  fsyncSync as Et,
  ftruncateSync as St,
  openSync as vt,
  readSync as Ft,
  unlinkSync as Rt,
  writeSync as Lt,
} from "fs";
import { open as _t, unlink as Nt } from "fs/promises";
function be(e) {
  return x_e(e) || b(e) === "EBADF";
}
function Re(e) {
  switch (e) {
    case "replaced":
      return "another writer has replaced the file";
    case "torn":
      return "the file may be damaged, or hold another writer's save";
    case "unflushed":
      return "its old content is back but may not have reached the disk";
  }
}
async function mn(e, n, r) {
  let o = On(n, r);
  if (o !== void 0) return o;
  try {
    let a = Buffer.allocUnsafe(Number(n.size)),
      l = await Ve(e, a);
    return { kind: "putBack", oldBytes: a.subarray(0, l), dev: n.dev, ino: n.ino };
  } catch (a) {
    return (t(`In-place fallback has no copy of the file: ${a}`), { kind: "none" });
  }
}
var ln = 5;
async function pn(e, n, r) {
  for (let o = 1; ; o++) {
    let a = await cn(e, n);
    if (a === "mix" && o === ln) throw Error("another program may be saving it at the same time");
    if (a === "whole" || o === ln) return;
    if ((await G(Math.random() * Math.min(Math.max(r, 20), 200)), (await cn(e, n)) === "whole"))
      return;
    let { size: l } = await e.stat();
    if ((await kn(e, Ge(n, l)), (await e.stat()).size > n.length)) await e.truncate(n.length);
    await e.sync().catch((c) => {
      if (!be(c)) throw c;
    });
  }
}
function Ge(e, n) {
  let r = Math.min(n, BFn) - e.length;
  return r > 0 ? Buffer.concat([e, Buffer.alloc(r, " ")]) : e;
}
async function cn(e, n) {
  let r;
  try {
    let { size: o } = await e.stat(),
      a = Buffer.allocUnsafe(Math.max(Math.min(o, BFn), n.length + 1));
    r = a.subarray(0, await Ve(e, a));
  } catch (o) {
    return (t(`In-place save could not read the file back: ${o}`), "whole");
  }
  try {
    if (r.length > 0 && !r.equals(n))
      JSON.parse(new TextDecoder().decode(r)), t("In-place save: another program's text stands");
    return "whole";
  } catch {
    return r.equals(n.subarray(0, r.length)) ? "short" : "mix";
  }
}
async function wn(e, n, r, o, a, l, c = () => Nt(r)) {
  if (e.kind !== "putBack") {
    let f = e.kind === "remove" && (await Fui(r, e, a, l));
    switch ((await je(n), e.kind)) {
      case "nothing":
        return "clear";
      case "none":
        return "torn";
      case "remove":
        if (f) return "replaced";
        try {
          return (await c(), "clear");
        } catch (u) {
          return q(u) ? "clear" : "torn";
        }
    }
  }
  if (n !== void 0)
    try {
      return (await Fui(r, e, a, void 0)) ? "replaced" : await un(n, e.oldBytes, a);
    } catch (f) {
      t(`In-place fallback could not put the file back: ${f}`);
    } finally {
      await je(n);
    }
  try {
    let f = await _t(r, o);
    try {
      return yn(await f.stat({ bigint: !0 }), e) ? await un(f, e.oldBytes, a) : "torn";
    } finally {
      await je(f);
    }
  } catch (f) {
    return (t(`In-place fallback could not put the file back: ${f}`, { level: "error" }), "torn");
  }
}
function gn(e, n, r) {
  let o = On(n, r);
  if (o !== void 0) return o;
  try {
    let a = Buffer.allocUnsafe(Number(n.size)),
      l = Sn(e, a);
    return { kind: "putBack", oldBytes: a.subarray(0, l), dev: n.dev, ino: n.ino };
  } catch (a) {
    return (t(`In-place fallback has no copy of the file: ${a}`), { kind: "none" });
  }
}
function hn(e, n, r, o, a, l) {
  if (e.kind !== "putBack") {
    let c = e.kind === "remove" && $ui(r, e, a, l);
    switch ((Ke(n), e.kind)) {
      case "nothing":
        return "clear";
      case "none":
        return "torn";
      case "remove":
        if (c) return "replaced";
        try {
          return (Rt(r), "clear");
        } catch (f) {
          return q(f) ? "clear" : "torn";
        }
    }
  }
  if (n !== void 0)
    try {
      return $ui(r, e, a, void 0) ? "replaced" : fn(n, e.oldBytes, a);
    } catch (c) {
      t(`In-place fallback could not put the file back: ${c}`);
    } finally {
      Ke(n);
    }
  try {
    let c = vt(r, o);
    try {
      return yn(bt(c, { bigint: !0 }), e) ? fn(c, e.oldBytes, a) : "torn";
    } finally {
      Ke(c);
    }
  } catch (c) {
    return (t(`In-place fallback could not put the file back: ${c}`, { level: "error" }), "torn");
  }
}
function yn(e, n) {
  return e.dev === n.dev && e.ino === n.ino;
}
function On(e, n) {
  if (!e.isFile()) return { kind: "nothing" };
  if (n && e.size === 0n) return { kind: "remove", ino: e.ino };
  return e.size > BigInt(BFn) ? { kind: "none" } : void 0;
}
async function je(e) {
  try {
    await e?.close();
  } catch (n) {
    t(`Failed to close the file: ${n}`);
  }
}
async function Ve(e, n) {
  let r = 0;
  while (r < n.length) {
    let { bytesRead: o } = await e.read(n, r, n.length - r, r);
    if (o === 0) break;
    r += o;
  }
  return r;
}
async function kn(e, n) {
  let r = 0;
  while (r < n.length) {
    let { bytesWritten: o } = await e.write(n, r, n.length - r, r);
    if (o === 0) throw Error("write made no progress");
    r += o;
  }
}
function bn(e, n) {
  return Buffer.allocUnsafe(Math.max(e.length, n.length) + 1);
}
function En(e, n, r) {
  if (r.equals(e)) return "clear";
  return r.some((o, a) => o !== 0 && o !== e[a] && o !== n[a]) ? "torn" : void 0;
}
async function un(e, n, r) {
  let o = bn(n, r),
    a;
  try {
    a = await Ve(e, o);
    let l = En(n, r, o.subarray(0, a));
    if (l !== void 0) return l;
  } catch (l) {
    t(`In-place fallback could not read the file back: ${l}`);
  }
  if ((await kn(e, n), a === void 0 || a > n.length)) await e.truncate(n.length);
  try {
    return (await e.sync(), "clear");
  } catch (l) {
    return (t(`fsync of the restored file failed: ${l}`), be(l) ? "clear" : "unflushed");
  }
}
function Ke(e) {
  if (e === void 0) return;
  try {
    kt(e);
  } catch (n) {
    t(`Failed to close the file: ${n}`);
  }
}
function Sn(e, n) {
  let r = 0;
  while (r < n.length) {
    let o = Ft(e, n, r, n.length - r, r);
    if (o === 0) break;
    r += o;
  }
  return r;
}
function fn(e, n, r) {
  let o = bn(n, r),
    a;
  try {
    a = Sn(e, o);
    let c = En(n, r, o.subarray(0, a));
    if (c !== void 0) return c;
  } catch (c) {
    t(`In-place fallback could not read the file back: ${c}`);
  }
  let l = 0;
  while (l < n.length) {
    let c = Lt(e, n, l, n.length - l, l);
    if (c === 0) throw Error("write made no progress");
    l += c;
  }
  if (a === void 0 || a > n.length) St(e, n.length);
  try {
    return (Et(e), "clear");
  } catch (c) {
    return (t(`fsync of the restored file failed: ${c}`), be(c) ? "clear" : "unflushed");
  }
}
var QWt = 4096;
function Rk(e) {
  return typeof e === "string" && e.length <= 4096;
}
var css = "bot_protected_tengu_adaptive_deer";
function uss() {
  return Ir(css, !0);
}
class An {
  identities = new Map();
  record(e, n, r, o) {
    let a = Ln(e),
      l = this.identities.get(a);
    if (l)
      try {
        de(l.fd);
      } catch {}
    this.identities.set(a, { dev: n, ino: r, fd: o });
  }
  identity(e) {
    return this.identities.get(Ln(e));
  }
  reset() {
    for (let { fd: e } of this.identities.values())
      try {
        de(e);
      } catch {}
    this.identities.clear();
  }
}
var Ct = new W(() => new An());
function De() {
  return Ct.of(F().host);
}
function Ln(e) {
  return Ce(e);
}
function Hza(e, n, r, o) {
  De().record(e, n, r, o);
}
function Ian(e) {
  if (!e) return;
  let n = De().identity(e);
  if (!n) return;
  let r;
  try {
    r = ye(e, Y.O_RDONLY | Y.O_DIRECTORY | Y.O_NOFOLLOW);
  } catch (o) {
    let a = b(o);
    if (a === "ENOENT" || a === "ENOTDIR" || a === "ELOOP" || a === "EACCES")
      Man(
        `Staging dir ${e} was established for a sandboxed command but is now unopenable (${a}) \u2014 refusing atomic write`,
      );
    throw o;
  }
  try {
    let o = Te(r);
    if (o.dev !== n.dev || o.ino !== n.ino)
      Man(
        `Staging dir ${e} identity changed (expected ${n.dev}/${n.ino}, found ${o.dev}/${o.ino}) \u2014 refusing atomic write`,
      );
  } finally {
    de(r);
  }
}
function fss(e) {
  return e !== void 0 && De().identity(e) !== void 0;
}
function Fer(e, n, r, o, a = !0) {
  let l = `${n}${r}`;
  if (!e) return l;
  let c = De().identity(e),
    f = o && X(n) !== X(e);
  if (f) {
    if ((Ian(e), !a || !uss())) return l;
  }
  let u = Y.O_RDONLY | Y.O_DIRECTORY | Y.O_NOFOLLOW;
  try {
    de(ye(X(e), u));
  } catch (p) {
    let S = b(p);
    if (S === "ELOOP" || S === "ENOTDIR") {
      if (c)
        Man(
          `Staging dir parent ${X(e)} is ${S} but a sandboxed command established ${e} \u2014 refusing sibling fallback`,
        );
      if (o) return l;
      throw new tm(`Refusing to stage atomic write under non-directory parent: ${X(e)}`);
    }
    if (!q(p)) {
      if (f && !c && Nn(S, X(e))) return l;
      throw p;
    }
    if (c)
      Man(
        `Staging dir parent ${X(e)} is absent but a sandboxed command established ${e} \u2014 refusing sibling fallback`,
      );
    return l;
  }
  let h;
  try {
    h = ye(e, u);
  } catch (p) {
    let S = b(p);
    if (S === "ENOENT" || S === "ENOTDIR" || S === "ELOOP") {
      if (c)
        Man(
          `Staging dir ${e} is ${S} but a sandboxed command established it \u2014 refusing sibling fallback`,
        );
      return l;
    }
    if (f && !c && Nn(S, e)) return l;
    throw p;
  }
  try {
    if (c) {
      let p = Te(h);
      if (p.dev !== c.dev || p.ino !== c.ino)
        Man(
          `Staging dir ${e} identity changed (expected ${c.dev}/${c.ino}, found ${p.dev}/${p.ino}) \u2014 refusing atomic write`,
        );
    }
  } finally {
    de(h);
  }
  return pe(e, `${ue(n)}${r}`);
}
function Nn(e, n) {
  if (e !== "EACCES" && e !== "EPERM") return !1;
  try {
    return In(n).uid !== process.getuid?.();
  } catch {
    return !1;
  }
}
class tm extends Error {
  constructor(e) {
    super(e);
    this.name = "SymlinkWriteRefusedError";
  }
}
class Tpo extends tm {
  constructor(e, n) {
    super(Xza(e, n));
    this.name = "HardLinkWriteRefusedError";
  }
}
function Cn(e, n, r) {
  if (r === void 0 || !r.isFile() || kI(r, n) || (E() !== "windows" && r.dev !== n.dev))
    throw new tm(
      `Could not rewrite ${e} in place: could not confirm that this path still leads to the file that was opened. The file was not changed. If another program has this file open, close it and try again. Otherwise, save to another path.`,
    );
  if (r.nlink > 1n) throw new Tpo(e, Number(r.nlink));
}
function Dn(e, n) {
  return new tm(
    `Could not rewrite ${e} in place: could not confirm that this path still leads to the file that was opened. This save had just created that file, so an empty file may now be there. The new content was preserved at ${n}. Save it to another path.`,
  );
}
function $n(e, n) {
  let r = Y.O_WRONLY | Y.O_CREAT | e;
  return {
    flags: n ? Y.O_RDWR | Y.O_CREAT | e : r,
    flagsIfMissing: void 0,
    flagsIfRefused: n ? r : void 0,
    flagsToReopen: Y.O_RDWR | e,
  };
}
function Wn(e) {
  return e !== void 0 && (e & Y.S_IFMT) === Y.S_IFREG;
}
class rP extends Error {
  constructor(e) {
    super(e);
    this.name = "SymlinkReadRefusedError";
  }
}
async function $er(e, n) {
  let r = Ae(e, n);
  if (r === "" || r.startsWith("..") || qe(r))
    throw new A(
      `assertDirChainReal: dir must be strictly inside base (rel: ${r})`,
      "assertDirChainReal: dir must be strictly inside base",
    );
  let o = e;
  for (let a of r.split(Se)) {
    o = pe(o, a);
    try {
      await (await Ee(o, Y.O_RDONLY | Y.O_DIRECTORY | Y.O_NOFOLLOW)).close();
    } catch (l) {
      let c = b(l);
      if (c === "ELOOP" || c === "ENOTDIR")
        throw new tm(`Refusing to write under symlinked or non-directory path: ${o}`);
      if (c === "ENOENT") return;
      throw l;
    }
  }
}
class pss extends Error {
  constructor(e) {
    super(e);
    this.name = "StagingDirTamperedError";
  }
}
function Man(e) {
  throw (m("sandbox_exec", "atomic_write_staging_dir_tampered"), new pss(e));
}
function hJe(e, n, r = "write") {
  return Bn(e, n, r) ?? Xi(n);
}
function Bn(e, n, r) {
  let o = e.session.writePermissionStash.consume(e.toolUseId, n, r);
  if (o === Iut)
    throw new (r === "read" ? rP : tm)(
      `Refusing to ${r === "read" ? "read" : "write"} ${n}: its permission check expired before it ran (too many concurrent file operations). Retry.`,
    );
  if (o !== void 0) return o;
  if (e.toolUseId)
    t(
      `takeApprovedPathsForWrite: no check-time stash for toolUseId=${e.toolUseId}; using fresh resolution`,
    );
  return;
}
function Uer(e, n) {
  return hJe(e, n, "read");
}
function mss(e, n) {
  let r = Bn(e, n, "read");
  if (r !== void 0) return { spellings: r, unresolved: !1 };
  let o = Hi(n);
  return { spellings: M6(o), unresolved: o.unresolved };
}
async function Tp(e) {
  try {
    return (await Qe(e), !0);
  } catch {
    return !1;
  }
}
async function wb(e) {
  return Ze(e).then(
    () => "present",
    (n) => (q(n) || b(n) === "ENOTDIR" ? "gone" : "unreadable"),
  );
}
var ZWt = 262144;
function Nza(e) {
  let n = re();
  return Math.floor(n.statSync(e).mtimeMs);
}
async function hF(e) {
  let n = await re().stat(e);
  return Math.floor(n.mtimeMs);
}
function Apo() {
  return Le(s.CLAUDE_CODE_PERFORCE_MODE);
}
var eGt =
  "File is read-only \u2014 it has not been opened for edit in Perforce. Run `p4 edit <file>` to check it out, then retry. Do not chmod the file writable; that bypasses Perforce tracking.";
function tGt(e) {
  return Apo() && (e & 128) === 0;
}
var Dt = hw();
function GZ(e, n) {
  return Dt.run(e, n);
}
function gJe(e, n) {
  if (n !== "CRLF") return e;
  return e
    .replaceAll(
      `\r
`,
      `
`,
    )
    .split(`
`)
    .join(`\r
`);
}
async function LFn(e, n, r, o, a, l) {
  let c = gJe(n, o),
    f = await UD(e, c, { encoding: r, heldDirectory: a, refuseHardLinkedInPlace: l }),
    u = typeof f === "object" ? f : void 0,
    h = f === "inPlace" || u?.inPlace === !0 ? "inPlace" : void 0,
    p = Buffer.byteLength(c, r),
    S,
    T;
  if (a?.at?.lstat !== void 0) S = await a.at.lstat(ue(e));
  else if (u !== void 0) S = u;
  else (T = await re().stat(e)), (S = T);
  if (S.size !== p)
    throw new A(
      `Write verification failed: ${e} is ${S.size} bytes on disk, expected ${p}. The filesystem may have silently truncated the write (network drive / cloud sync).`,
      "writeTextContent: on-disk size mismatch after write",
    );
  if (h === "inPlace" && (u !== void 0 ? u.isFile : T?.isFile() === !0) && p <= BFn) {
    let R;
    try {
      await using M = await Ee(e, Y.O_RDONLY | (a !== void 0 && iP !== 0 ? iP | MH : Lr));
      R = await wO(M, p + 1, "file");
    } catch (M) {
      t(`Could not read the file back after saving it: ${M}`);
    }
    if (R !== void 0 && !R.equals(Buffer.from(c, r)))
      throw new A(
        `Write verification failed: ${e} does not hold what was written. The filesystem may have silently kept only part of the write, or another process may have changed the file.`,
        "writeTextContent: on-disk bytes differ after write",
        "write_bytes_differ",
      );
  }
  return Math.floor(S.mtimeMs);
}
function Fza(e) {
  try {
    let n = re(),
      { resolvedPath: r } = Ao(n, e);
    return qza(r);
  } catch (n) {
    if (_n(n) || G6(n) || HE(n))
      t(`detectFileEncoding failed for expected reason: ${b(n)}`, { level: "debug" });
    else i(n);
    return "utf8";
  }
}
function wTe(e) {
  if (!e.includes("\t")) return e;
  return e.replace(/^\t+/gm, (n) => "  ".repeat(n.length));
}
function $t(e) {
  let n = e ? (tis() ?? void 0) : void 0,
    r = e && Rk(e) ? (Ca(e, n) ?? void 0) : void 0,
    o = r && n !== void 0 ? Ae(n, r) : void 0;
  return { absolutePath: r, relativePath: o };
}
var Dan = "Path hidden (unsupported characters)";
function jr(e) {
  if (e.includes("\x00")) return Dan;
  let { relativePath: n } = $t(e);
  if (n && !n.startsWith("..")) return n;
  if (Ed()) return e;
  let r = Pn();
  if (e.startsWith(r + Se)) return "~" + e.slice(r.length);
  return e;
}
function HFn(e, n) {
  let r = n === void 0 ? rln() : oln(n),
    o = (n !== void 0 || !UW()) && r === Fnr();
  return Ae(r, o ? Ce(r, e) : e);
}
var Wt = /^(\.[\p{L}\p{N}_+~#-]{1,32})?$/u;
async function iut(e) {
  let n = re();
  try {
    let r = X(e),
      o = ue(e, ze(e));
    return (await n.readdir(r)).find(
      (l) =>
        l.name.startsWith(o) &&
        Wt.test(ze(l.name).normalize("NFC")) &&
        ue(l.name, ze(l.name)) === o &&
        pe(r, l.name) !== e,
    )?.name;
  } catch (r) {
    if (!q(r)) t(`findSimilarFile failed for ${e}: ${r}`, { level: "error" });
    return;
  }
}
var E_e = "Note: your current working directory is",
  hss = `File does not exist. ${E_e}`;
async function _Ue(e) {
  let n = fe(),
    r = X(n),
    o = e;
  try {
    let p = await Tn(X(e));
    o = pe(p, ue(e));
  } catch {}
  let a = r === Se ? Se : r + Se,
    c = E() === "windows" ? (p) => p.toLowerCase() : (p) => p,
    f = c(o);
  if (!f.startsWith(c(a)) || f.startsWith(c(n + Se)) || f === c(n)) return;
  let u = Ae(r, o),
    h = pe(n, u);
  try {
    return (await Qe(h), h);
  } catch {
    return;
  }
}
function nGt({ content: e, startLine: n, tabAwareSeparator: r = !1 }) {
  if (!e) return "";
  let o =
      r &&
      (e.startsWith("\t") ||
        e.includes(`
	`))
        ? ":"
        : "\t",
    a = [],
    l = n,
    c = 0,
    f = e.indexOf(`
`);
  while (f !== -1)
    a.push(Cpo(e.slice(c, f), l++, o)),
      (c = f + 1),
      (f = e.indexOf(
        `
`,
        c,
      ));
  return (
    a.push(Cpo(e.slice(c), l, o)),
    a.join(`
`)
  );
}
function Cpo(e, n, r) {
  let o = e.endsWith("\r") ? e.slice(0, -1) : e;
  return `${n}${r}${o}`;
}
function $za(e) {
  return e.match(/^\s*\d+[\u2192\t:](.*)$/)?.[1] ?? e;
}
function Pe(e, n, r = "") {
  if (e instanceof Error && !(e instanceof tm) && e !== n)
    try {
      if (e.cause === void 0)
        (e.message += `${r} (atomic write failed first: ${d(n)})`),
          Object.defineProperty(e, "cause", {
            value: n,
            writable: !0,
            configurable: !0,
            enumerable: !1,
          });
    } catch {}
  throw e;
}
function Hn(e) {
  return e === void 0 ? void 0 : (e & 511) | 128;
}
function Rpo(e, n, r = { encoding: "utf-8" }) {
  Xe(e, n, r, !1);
}
function Xe(e, n, r, o) {
  let a = re(),
    l = r.allowSymlink ? 0 : Y.O_NOFOLLOW,
    c = e,
    f,
    u = !1;
  if (r.allowSymlink)
    try {
      let R = a.readlinkSync(e);
      (c = qe(R) ? R : Ce(Ao(a, X(e)).resolvedPath, R)), t(`Writing through symlink: ${e} -> ${c}`);
    } catch {}
  else {
    if (r.checkParentDir)
      try {
        de(ye(X(e), Y.O_RDONLY | Y.O_DIRECTORY | Y.O_NOFOLLOW));
      } catch (R) {
        let M = b(R);
        if (M === "ELOOP" || M === "ENOTDIR")
          throw new tm(`Refusing to write into symlinked directory: ${X(e)}`);
      }
    try {
      let R = a.lstatSync(e);
      if (R.isSymbolicLink())
        throw new tm(
          `Refusing to write through symlink: ${e}. Resolve the symlink and pass the real target path explicitly.`,
        );
      (f = R.mode), (u = !0);
    } catch (R) {
      if (!q(R)) throw R;
    }
  }
  let h = `.tmp.${process.pid}.${xn(6).toString("hex")}`,
    p = Fer(r.stagingDir, c, h, r.allowSymlink ?? !1, r.stagesBesideLink),
    S = !1,
    T = !1;
  if (r.allowSymlink && !u)
    try {
      (f = a.statSync(c).mode), (u = !0);
    } catch (R) {
      if (!q(R)) throw R;
    }
  if (u && f !== void 0) t(`Preserving file permissions: ${f.toString(8)}`);
  else if (r.mode !== void 0) (f = r.mode), t(`Setting permissions for new file: ${f.toString(8)}`);
  try {
    t(`Writing to temp file: ${p}`);
    let R = ye(p, Y.O_WRONLY | Y.O_CREAT | Y.O_EXCL | l, u ? Hn(f) : r.mode),
      M = !1,
      I;
    try {
      if (X(p) !== X(c)) Ian(r.stagingDir);
      if ((vn(R, n, { encoding: r.encoding }), u && f !== void 0))
        try {
          xt(R, f), t("Applied original permissions to temp file");
        } catch (x) {
          if (!x_e(x)) throw x;
          t(`fchmod unsupported on this filesystem: ${x}`);
        }
      try {
        Fn(R);
      } catch (x) {
        if (!x_e(x)) throw x;
        t(`fsync unsupported on this filesystem: ${x}`);
      }
      S = !0;
    } catch (x) {
      (M = !0), (I = x);
    }
    try {
      de(R);
    } catch (x) {
      if (!M) throw x;
      t(`closeSync also failed after temp write error: ${x}`, { level: "error" });
    }
    if (M) throw I;
    if ((t(`Temp file written successfully, size: ${n.length} bytes`), X(p) !== X(c)))
      Ian(r.stagingDir);
    t(`Renaming ${p} to ${c}`),
      (T = !0),
      Qza(p, c, (x, U) => a.renameSync(x, U)),
      Rss(c),
      t(`File ${c} written atomically`);
  } catch (R) {
    if ((t(`Failed to write file atomically: ${R}`, { level: "error" }), T && o2a(R, p, c, o))) {
      t(`EBUSY in an NFS folder: saving ${c} once more`), Xe(e, n, r, !0);
      return;
    }
    let M = b(R),
      I = T && c !== e && Ess(p, c, r.stagingDir);
    if (I && M === "EXDEV" && !fss(r.stagingDir) && r.sandboxMayBeOn?.() === !1) {
      try {
        a.unlinkSync(p);
      } catch (V) {
        t(`Failed to clean up temp file: ${V}`);
      }
      Xe(e, n, { ...r, stagingDir: void 0 }, o);
      return;
    }
    let x = I && u && Ipo(M, c),
      U = S && M !== void 0 && (gU.has(M) || x || (o && T && !Css.has(M))),
      _ = !S && u && Ipo(M, c);
    if (U || _) {
      let { flags: V, flagsIfMissing: Z, flagsIfRefused: O, flagsToReopen: g } = $n(l, !u || Wn(f)),
        v = !u && r.mode !== void 0 ? r.mode : void 0,
        w,
        N = !1;
      try {
        try {
          w = ye(c, V, v);
        } catch (k) {
          let D = Z !== void 0 && q(k),
            Q = D ? Z : O;
          if (Q === void 0) throw k;
          if (D) Dxd(c);
          (w = ye(c, Q, v)), (N = D);
        }
      } catch (k) {
        try {
          a.unlinkSync(p);
        } catch (D) {
          t(`Failed to clean up temp file: ${D}`);
        }
        if (b(k) === "ELOOP") throw new tm(`Refusing to write through symlink: ${c} (O_NOFOLLOW)`);
        throw M === "EXDEV" || x ? k : R;
      }
      let C, ne;
      try {
        let k = Te(w, { bigint: !0 }),
          D = r.refuseHardLinkedInPlace ?? Tss();
        if (D && k.nlink > 1n) throw new Tpo(c, Number(k.nlink));
        if (D && k.isFile())
          Cn(c, k, (r.allowSymlink ? It : In)(c, { bigint: !0, throwIfNoEntry: !1 }));
        if (((ne = Buffer.from(n, r.encoding)), (C = gn(w, k, !u)), C.kind === "none")) Rn(w, 0);
      } catch (k) {
        try {
          de(w);
        } catch {}
        if (N && S && k instanceof tm) throw Dn(c, p);
        try {
          a.unlinkSync(p);
        } catch (D) {
          t(`Failed to clean up temp file: ${D}`);
        }
        Pe(k, R);
      }
      let P = !0;
      try {
        if ((vn(w, ne), C.kind === "putBack" && Te(w).size > ne.length)) Rn(w, ne.length);
        try {
          Fn(w);
        } catch (k) {
          if (!be(k)) throw k;
          t(`fsync failed, and the write stands: ${k}`);
        }
        (P = !1), de(w);
        try {
          a.unlinkSync(p);
        } catch (k) {
          t(`Failed to clean up temp file: ${k}`);
        }
        t(`File ${c} written via in-place fallback`);
        return;
      } catch (k) {
        let D = hn(C, P ? w : void 0, c, g, ne, k);
        if (D !== "clear" && S)
          throw Object.assign(
            new A(
              `Write to ${c} failed (${b(k) ?? k}); ${Re(D)}. The new content was preserved at ${p}.`,
              "writeFileSyncAndFlush: in-place fallback write failed; content preserved at temp path",
            ),
            { code: b(k) },
          );
        try {
          a.unlinkSync(p);
        } catch (Q) {
          t(`Failed to clean up temp file: ${Q}`);
        }
        Pe(k, R, D === "clear" ? "" : `; ${Re(D)}`);
      }
    }
    try {
      a.unlinkSync(p);
    } catch (V) {
      t(`Failed to clean up temp file: ${V}`);
    }
    throw R;
  }
}
async function Bt(e, n, r) {
  try {
    return r?.at?.lstatEntry !== void 0
      ? r.at.lstatEntry(ue(e))
      : await (n ? Qe : Ze)(e, { bigint: !0 });
  } catch (o) {
    if (q(o)) return;
    throw o;
  }
}
async function he(e, n, r) {
  if (n?.at !== void 0) {
    await n.at.unlink(ue(e));
    return;
  }
  await r.unlink(e);
}
function UD(e, n, r = { encoding: "utf-8" }) {
  return Je(e, n, r, !1);
}
async function Je(e, n, r, o) {
  let a = re(),
    l = r.heldDirectory,
    c;
  if (l !== void 0 && (r.allowSymlink || r.stagingDir !== void 0 || r.createOnly))
    throw Error(
      "writeFileAndFlush: heldDirectory cannot be combined with allowSymlink, stagingDir or createOnly",
    );
  let f = r.allowSymlink ? 0 : l !== void 0 && iP !== 0 ? iP : Y.O_NOFOLLOW,
    u = e,
    h,
    p = !1;
  if (r.allowSymlink)
    try {
      let I = await Tt(e);
      (u = qe(I) ? I : Ce(await Tn(X(e)), I)), t(`Writing through symlink: ${e} -> ${u}`);
    } catch {}
  else {
    if (r.checkParentDir)
      try {
        await (await Ee(X(e), Y.O_RDONLY | Y.O_DIRECTORY | Y.O_NOFOLLOW)).close();
      } catch (I) {
        let x = b(I);
        if (x === "ELOOP" || x === "ENOTDIR")
          throw new tm(`Refusing to write into symlinked directory: ${X(e)}`);
      }
    try {
      let I = await Ze(e);
      if (I.isSymbolicLink())
        throw new tm(
          `Refusing to write through symlink: ${e}. Resolve the symlink and pass the real target path explicitly.`,
        );
      (h = I.mode), (p = !0);
    } catch (I) {
      if (!q(I)) throw I;
    }
  }
  let S = `.tmp.${process.pid}.${xn(6).toString("hex")}`,
    T = Fer(r.stagingDir, u, S, r.allowSymlink ?? !1, r.stagesBesideLink),
    R = !1,
    M = !1;
  if (r.allowSymlink && !p)
    try {
      (h = (await a.stat(u)).mode), (p = !0);
    } catch (I) {
      if (!q(I)) throw I;
    }
  if (p && h !== void 0) t(`Preserving file permissions: ${h.toString(8)}`);
  else if (r.mode !== void 0) (h = r.mode), t(`Setting permissions for new file: ${h.toString(8)}`);
  try {
    t(`Writing to temp file: ${T}`);
    let I = await Ee(T, Y.O_WRONLY | Y.O_CREAT | Y.O_EXCL | f, p ? Hn(h) : r.mode),
      x = !1,
      U;
    try {
      if (X(T) !== X(u)) Ian(r.stagingDir);
      if ((await I.writeFile(n, { encoding: r.encoding }), p && h !== void 0))
        try {
          await I.chmod(h), t("Applied original permissions to temp file");
        } catch (_) {
          if (!x_e(_)) throw _;
          t(`fchmod unsupported on this filesystem: ${_}`);
        }
      try {
        await I.sync();
      } catch (_) {
        if (!x_e(_)) throw _;
        t(`fsync unsupported on this filesystem: ${_}`);
      }
      if (l !== void 0) {
        let _ = await I.stat();
        c = { size: _.size, mtimeMs: _.mtimeMs, isFile: _.isFile(), inPlace: !1 };
      }
      R = !0;
    } catch (_) {
      (x = !0), (U = _);
    }
    try {
      await I.close();
    } catch (_) {
      if (!x) throw _;
      t(`close also failed after temp write error: ${_}`, { level: "error" });
    }
    if (x) throw U;
    if ((t(`Temp file written successfully, size: ${n.length} bytes`), X(T) !== X(u)))
      Ian(r.stagingDir);
    if (r.createOnly) {
      if (r.beforeRename) await r.beforeRename();
      try {
        await bT(() => a.link(T, u), u);
      } catch (_) {
        if (b(_) === "EEXIST") throw _;
        await RV(u, n, r.mode);
      }
      await a.unlink(T).catch((_) => {
        t(`Failed to clean up temp file: ${_}`);
      }),
        t(`Created ${u}`);
      return;
    }
    if ((t(`Renaming ${T} to ${u}`), l?.at !== void 0)) {
      if (r.beforeRename) await r.beforeRename();
      (M = !0), await l.at.rename(ue(T), ue(u));
    } else
      await Jza(
        T,
        u,
        async (_, V) => {
          if (r.beforeRename) await r.beforeRename();
          return ((M = !0), a.rename(_, V));
        },
        r.shortRenameWaits,
      );
    return (Rss(u), t(`File ${u} written atomically`), c);
  } catch (I) {
    let x = b(I);
    if (!r.createOnly || x !== "EEXIST")
      t(`Failed to write file atomically: ${I}`, { level: "error" });
    if (M && (await n2a(I, T, u, o)))
      return (t(`EBUSY in an NFS folder: saving ${u} once more`), Je(e, n, r, !0));
    let U = M && u !== e && Ess(T, u, r.stagingDir);
    if (U && x === "EXDEV" && !fss(r.stagingDir) && r.sandboxMayBeOn?.() === !1)
      return (
        await a.unlink(T).catch((O) => {
          t(`Failed to clean up temp file: ${O}`);
        }),
        Je(e, n, { ...r, stagingDir: void 0 }, o)
      );
    let _ = U && p && Ipo(x, u),
      V = R && x !== void 0 && (gU.has(x) || _ || (o && M && !Css.has(x))) && !r.createOnly,
      Z = !R && p && Ipo(x, u) && !r.createOnly;
    if (V || Z)
      try {
        if (r.beforeRename) await r.beforeRename();
      } catch (O) {
        throw (await he(T, l, a).catch(() => {}), O);
      }
    if (V || Z) {
      let { flags: O, flagsIfMissing: g, flagsIfRefused: v, flagsToReopen: w } = $n(f, !p || Wn(h)),
        N = !p && r.mode !== void 0 ? r.mode : void 0,
        C,
        ne = !1;
      try {
        try {
          C = await Ee(u, O, N);
        } catch (B) {
          let H = g !== void 0 && q(B),
            ke = H ? g : v;
          if (ke === void 0) throw B;
          if (H) await aP(u);
          (C = await Ee(u, ke, N)), (ne = H);
        }
      } catch (B) {
        try {
          await he(T, l, a);
        } catch (H) {
          t(`Failed to clean up temp file: ${H}`);
        }
        if (b(B) === "ELOOP")
          throw new tm(
            l !== void 0
              ? `Refusing to write ${u}: a symbolic link is on its path (the file itself, or a directory replaced during the write). Nothing was written there; check where the path leads now and retry.`
              : `Refusing to write through symlink: ${u} (O_NOFOLLOW)`,
          );
        throw x === "EXDEV" || _ ? B : I;
      }
      let P,
        k,
        D,
        Q = r.isJson && M && Ess(T, u, r.stagingDir);
      try {
        let B = await C.stat({ bigint: !0 }),
          H = r.refuseHardLinkedInPlace ?? Tss();
        if (H && B.nlink > 1n) throw new Tpo(u, Number(B.nlink));
        if (H && B.isFile()) Cn(u, B, await Bt(u, r.allowSymlink, l));
        if (
          ((k = Buffer.from(n, r.encoding)),
          (D = k.length),
          (P = await mn(C, B, !p)),
          Q && P.kind === "putBack")
        )
          k = Ge(k, P.oldBytes.length);
        if (P.kind === "none") await C.truncate(0);
      } catch (B) {
        if ((await C.close().catch(() => {}), ne && R && B instanceof tm)) throw Dn(u, T);
        try {
          await he(T, l, a);
        } catch (H) {
          t(`Failed to clean up temp file: ${H}`);
        }
        Pe(B, I);
      }
      let ie = !0,
        me = performance.now();
      try {
        if ((await C.writeFile(k), P.kind === "putBack" && (await C.stat()).size > D))
          await C.truncate(D);
        try {
          await C.sync();
        } catch (H) {
          if (!be(H)) throw H;
          t(`fsync failed, and the write stands: ${H}`);
        }
        if (Q && P.kind === "putBack") {
          let H = performance.now() - me;
          await pn(C, k.subarray(0, D), H);
        }
        let B;
        if (l !== void 0)
          try {
            let H = await C.stat();
            B = { size: H.size, mtimeMs: H.mtimeMs, isFile: H.isFile(), inPlace: !0 };
          } catch (H) {
            t(`Could not stat ${u} after writing it in place; the write stands: ${H}`);
          }
        (ie = !1), await C.close();
        try {
          await he(T, l, a);
        } catch (H) {
          t(`Failed to clean up temp file: ${H}`);
        }
        return (t(`File ${u} written via in-place fallback`), B ?? "inPlace");
      } catch (B) {
        let H = await wn(
          P,
          ie ? C : void 0,
          u,
          w,
          k,
          B,
          l?.at !== void 0 ? () => he(u, l, a) : void 0,
        );
        if (H !== "clear" && R)
          throw Object.assign(
            new A(
              `Write to ${u} failed (${b(B) ?? B}); ${Re(H)}. The new content was preserved at ${T}.`,
              "writeFileAndFlush: in-place fallback write failed; content preserved at temp path",
            ),
            { code: b(B) },
          );
        try {
          await he(T, l, a);
        } catch (ke) {
          t(`Failed to clean up temp file: ${ke}`);
        }
        Pe(B, I, H === "clear" ? "" : `; ${Re(H)}`);
      }
    }
    if (l !== void 0 && x === "ELOOP" && !R)
      throw new tm(
        `Refusing to write ${u}: a directory on its path was replaced by a symbolic link during the write. Nothing was written there; check where the path leads now and retry.`,
      );
    try {
      await he(T, l, a);
    } catch (O) {
      t(`Failed to clean up temp file: ${O}`);
    }
    throw I;
  }
}
var Ht = new Set(["Public", "Default", "Default User", "All Users"]);
async function Uza() {
  let e = E(),
    n = Pn(),
    r = re();
  if (e === "macos") return pe(n, "Desktop");
  if (e === "windows") {
    let a = s.USERPROFILE ? s.USERPROFILE.replaceAll("\\", "/") : null;
    if (a) {
      let c = `/mnt/c${a.replace(/^[A-Z]:/, "")}/Desktop`;
      if (await Tp(c)) return c;
    }
    try {
      let c = await r.readdir("/mnt/c/Users");
      for (let f of c) {
        if (Ht.has(f.name)) continue;
        let u = pe("/mnt/c/Users", f.name, "Desktop");
        if (await Tp(u)) return u;
      }
    } catch (l) {
      t(`Failed to enumerate /mnt/c/Users for Windows desktop path: ${l}`, { level: "error" });
    }
  }
  let o = pe(n, "Desktop");
  if (await Tp(o)) return o;
  return n;
}
async function Ber(e, n = ZWt) {
  try {
    return (await re().stat(e)).size <= n;
  } catch {
    return !1;
  }
}
function th(e) {
  let n = E() === "windows",
    r = Pt(e),
    o = n ? /(?<![\\/])[\\/]+$/ : /(?<!\/)\/+$/,
    a = r.length > At(r).root.length ? r.replace(o, "") : r;
  return n ? a.replaceAll("/", "\\").toLowerCase() : a;
}
function iA(e, n) {
  return th(e) === th(n);
}
import { dirname as Pr } from "path";
var Mt = new Set(["ENOENT", "ENOTDIR"]),
  Yt = new Set(["EAGAIN", "EBUSY", "EMFILE", "ENFILE", "ENOSPC", "EDQUOT", "ENOMEM"]);
function jt(e) {
  let n = b(e);
  return n !== void 0 && Mt.has(n);
}
function KVe(e, n) {
  return b(e) === n;
}
function DFn(e) {
  let n = b(e);
  return n !== void 0 && Yt.has(n);
}
function Kt(e) {
  return jt(e) ? { kind: "absent" } : { kind: "fs", error: e };
}
function WZ(e) {
  return e.kind === "fs" ? (b(e.error) ?? "unknown") : e.kind;
}
async function AE(e) {
  try {
    return jS(await e);
  } catch (n) {
    return xm(Kt(n));
  }
}
async function Tui(e) {
  try {
    return jS(await e);
  } catch (n) {
    return xm({ kind: "fs", error: n });
  }
}
import {
  appendFileSync as rt,
  closeSync as mr,
  constants as ce,
  fstatSync as pr,
  lstatSync as wr,
  openSync as gr,
} from "fs";
import {
  appendFile as hr,
  link as yr,
  lstat as ge,
  open as Ue,
  readlink as Or,
  realpath as kr,
  stat as br,
  unlink as Er,
} from "fs/promises";
import { basename as Fo, dirname as it, isAbsolute as Ro, join as Lo, parse as _o } from "path";
import { constants as j } from "fs";
import { lstat as le, mkdir as ir, open as Fe, readlink as or } from "fs/promises";
import { basename as Ne, dirname as ee, isAbsolute as et, join as z } from "path";
import {
  closeSync as _e,
  constants as oe,
  fstatSync as We,
  lstatSync as ve,
  openSync as nn,
  readlinkSync as Un,
  readSync as Gt,
  statSync as Vt,
} from "fs";
import { open as zt } from "fs/promises";
import { dirname as Be, resolve as Xt } from "path";
var we = 536870912,
  te = se({ noFollowAny: "untried", localVolumes: void 0 }, (e) => {
    (e.noFollowAny = "untried"), (e.localVolumes = void 0);
  }),
  Jt = ["/", "/System/Volumes/Data"];
function Yn() {
  if (te.localVolumes !== void 0) return te.localVolumes;
  let e = !0,
    n = Jt.flatMap((o) => {
      try {
        return [Vt(o).dev];
      } catch (a) {
        if (b(a) !== "ENOENT") e = !1;
        return [];
      }
    }),
    r = new Set(n);
  if (e) te.localVolumes = r;
  return r;
}
function jn(e) {
  if (Zt() === "rejected") return "unsupported";
  let n;
  try {
    n = tn(Be(e));
  } catch (r) {
    let o = b(r);
    if (o === "ELOOP") return "link";
    if (o === "EINVAL") return "elsewhere";
    if (o === "EACCES" || o === "EPERM") return Kn(Be(e));
    throw r;
  }
  try {
    return Yn().has(We(n).dev) ? "local" : "elsewhere";
  } finally {
    _e(n);
  }
}
function Kn(e) {
  let n = Yn(),
    r = Be(e);
  if (r === e) return "elsewhere";
  let o;
  try {
    o = tn(r);
  } catch (a) {
    let l = b(a);
    if (l === "ELOOP") return "link";
    if (l === "EACCES" || l === "EPERM") {
      let c = Kn(r);
      return c === "local" && !n.has(Mn(e)) ? "elsewhere" : c;
    }
    if (l === "EINVAL") return "elsewhere";
    throw a;
  }
  try {
    let a = We(o).dev;
    return n.has(a) && n.has(Mn(e)) ? "local" : "elsewhere";
  } finally {
    _e(o);
  }
}
function Mn(e) {
  try {
    return ve(e).dev;
  } catch {
    return Number.NaN;
  }
}
function tn(e) {
  return nn(e, oe.O_RDONLY | oe.O_DIRECTORY | oe.O_NONBLOCK | we | Ho);
}
async function Pan() {
  if (te.noFollowAny === "untried")
    try {
      await (await zt("/", oe.O_RDONLY | oe.O_DIRECTORY | oe.O_NONBLOCK | we | Ho)).close(),
        (te.noFollowAny = "works");
    } catch (e) {
      te.noFollowAny = b(e) === "EINVAL" ? "rejected" : "works";
    }
  return te.noFollowAny === "rejected";
}
function Zt() {
  if (te.noFollowAny === "untried")
    try {
      _e(tn("/")), (te.noFollowAny = "works");
    } catch (e) {
      te.noFollowAny = b(e) === "EINVAL" ? "rejected" : "works";
    }
  return te.noFollowAny === "rejected" ? "rejected" : "works";
}
function JWt(e, n) {
  return (n === "windows" && Qo(e) && !wu(e)) || Td(e);
}
function sut(e) {
  return BV(e) || Td(e);
}
function He(e) {
  let n = re();
  return !Oa(e) && !Td(e) && kg(n, e, { ...P_(), launchAncestry: S1(n) }) === void 0;
}
function Qt() {
  return "linux";
}
function Oan(e, n, r, o, a, l) {
  let c = Qt(),
    f = Ho | (c === "windows" ? oe.O_RDONLY : oe.O_RDONLY | oe.O_NONBLOCK | oe.O_NOCTTY),
    u = !n && JWt(e, c) ? tr(e, f, c, r) : rr(e, n, o, f, c, r);
  if (u === null) return null;
  try {
    if (a === void 0) {
      let h = We(u);
      aMe(h, e, r), l?.(h);
    } else {
      let h = We(u, { bigint: !0 });
      if (h.ino !== a.ino || h.ctimeNs !== a.ctimeNs || (c !== "windows" && h.dev !== a.dev))
        return Oe(e, "the file was replaced or changed after its path was checked");
      aMe(
        { isDirectory: () => h.isDirectory(), isFile: () => h.isFile(), size: Number(h.size) },
        e,
        r,
      );
    }
    return AV(qt(u, e, r));
  } finally {
    _e(u);
  }
}
function qt(e, n, r) {
  let o = [],
    a = 0,
    l = o$n();
  try {
    while (a <= r) {
      let c = l.subarray(0, r + 1 - a),
        f = Gt(e, c, 0, c.length, a);
      if (f === 0) break;
      o.push(Buffer.from(c.subarray(0, f))), (a += f);
    }
  } finally {
    r$n(l, a);
  }
  return (Opo(a, n, r), Buffer.concat(o, a));
}
function Gn(e, n, r) {
  if (r === "macos" && te.noFollowAny !== "rejected")
    return { fd: nn(e, n | we), everyComponent: !0 };
  return { fd: nn(e, r === "windows" ? n : n | oe.O_NOFOLLOW), everyComponent: !1 };
}
var Me = Symbol("no procfs"),
  er = Symbol("descriptor path unreadable");
function Vn(e, n) {
  if (n !== "linux") return Me;
  try {
    return Un(`/proc/self/fd/${e}`);
  } catch {
    try {
      ve("/proc/self/fd");
    } catch {
      return Me;
    }
    return er;
  }
}
function tr(e, n, r, o) {
  if (r === "macos" && jn(e) === "link") return Oe(e, "a link stands above the spelled name");
  let a = ve(e);
  if (a.isSymbolicLink()) return (zn(e), Oe(e, "a link stands at the spelled name"));
  aMe(a, e, o);
  let l;
  try {
    l = Gn(e, n, r).fd;
  } catch (f) {
    if (b(f) !== "ELOOP") throw f;
    return Oe(e, "a link stands on the spelled route");
  }
  let c = Vn(l, r);
  return c === Me || c === e ? l : $e(l, e, `the descriptor is on ${String(c)}`);
}
function rr(e, n, r, o, a, l) {
  if (!n && !He(e)) return Oe(e, "its route could not be examined");
  let c = !1;
  if (a === "macos") {
    let p = jn(e);
    if (p === "link") return en(e, n);
    c = p === "local" && !r;
  }
  if (!c) {
    let p = ve(e);
    if (!p.isSymbolicLink()) aMe(p, e, l);
    else if (a === "windows") return en(e, n);
  }
  let f;
  try {
    f = Gn(e, o, a);
  } catch (p) {
    if (b(p) !== "ELOOP") throw p;
    return en(e, n);
  }
  let { fd: u, everyComponent: h } = f;
  try {
    if (h) return u;
    let p = Vn(u, a);
    if (p !== Me) return p === e ? u : $e(u, e, `the descriptor is on ${String(p)}`);
    let S = Ao(re(), e);
    return !S.isSymlink && S.resolvedPath === e && (S.isCanonical || (!n && He(e)))
      ? u
      : $e(u, e, "the route no longer resolves to it");
  } catch (p) {
    throw ($e(u, e, "the binding check threw"), p);
  }
}
function en(e, n) {
  if (!n && He(e)) zn(e);
  return Oe(e, "a link appeared on the route");
}
function zn(e) {
  if (!ve(e).isSymbolicLink()) return;
  let n = Xt(Be(e), Un(e));
  if (!He(n)) return;
  try {
    ve(n);
  } catch (r) {
    let o = b(r);
    if ((o === "ENOENT" || o === "ENOTDIR") && typeof r === "object" && r !== null)
      Object.defineProperty(r, Xn, { value: !0 });
    throw r;
  }
}
var Xn = Symbol("boundRead.linkToNothing");
function Sxd(e) {
  return typeof e === "object" && e !== null && Xn in e;
}
function $e(e, n, r) {
  return (_e(e), Oe(n, r));
}
function Oe(e, n) {
  return (t(`boundRead: not reading ${e}: ${n}`, { level: "warn" }), null);
}
async function NFn(e, n, r, o, a) {
  a?.throwIfAborted();
  let l = o ? SM(e, n, r) : Fe(e, n | Ho);
  if (!a) return l;
  let c,
    f = new Promise((u, h) => {
      (c = () => h(a.reason ?? Error("aborted"))), a.addEventListener("abort", c, { once: !0 });
    });
  try {
    return await Promise.race([l, f]);
  } catch (u) {
    throw (
      l.then(
        (h) => h.close(),
        () => {},
      ),
      u
    );
  } finally {
    if (c) a.removeEventListener("abort", c);
  }
}
var ar = /^(?:\/dev\/(?:stdin|stdout|stderr|fd\/\d+)|\/proc\/self\/fd\/\d+)$/;
function on(e) {
  return (
    ar.test(e) || (/^\/proc\/\d+\/fd\/\d+$/.test(e) && e.startsWith(`/proc/${process.pid}/fd/`))
  );
}
function zZ(e) {
  return `/proc/self/fd/${e}`;
}
var sr = 2097152;
async function SM(e, n, r, o) {
  if (r !== "macos" || (await Pan())) return Fe(e, n | Ho, o);
  return Fe(e, (n & ~j.O_NOFOLLOW) | we | Ho, o);
}
async function rn(e, n, r) {
  if (r !== "macos") return !1;
  for (let a = e; ; a = ee(a)) {
    try {
      if (!(await le(a)).isDirectory()) return !1;
    } catch {
      return !1;
    }
    if (ee(a) === a) break;
  }
  let o;
  try {
    o = await Fe(e, j.O_RDONLY | j.O_DIRECTORY | we | Ho);
  } catch {
    return !1;
  }
  try {
    let [a, l] = await Promise.all([o.stat({ bigint: !0 }), n.stat({ bigint: !0 })]);
    return a.ino === l.ino && a.dev === l.dev;
  } catch {
    return !1;
  } finally {
    await o.close();
  }
}
var lr = "tengu_declarative_glacier";
function Aui() {
  return Ir(lr, !0);
}
var cr = "bot_protected_tengu_parallel_whistle";
function nt(e) {
  return b(e) === "ENAMETOOLONG" && Ir(cr, !0);
}
function Cui(e) {
  let n = globalThis.Bun?.ant?.posixFsAt;
  if (typeof n?.renameat !== "function" || typeof n?.unlinkat !== "function") return;
  return {
    rename: (r, o) => n.renameat(e.fd, r, e.fd, o),
    unlink: (r) => n.unlinkat(e.fd, r),
    ...(typeof n.lstatat === "function" && {
      lstat: (r) => {
        let o = n.lstatat(e.fd, r),
          a = o.mtimeNs;
        return {
          size: Number(o.size),
          mtimeMs: Number(a / 1000000000n) * 1000 + Number(a % 1000000000n) / 1e6,
        };
      },
      lstatEntry: (r) => n.lstatat(e.fd, r),
    }),
  };
}
var dr = {
  chain: "a link on the way now leads somewhere the check did not see",
  networkLink: "a link now stands at the network path",
  junction: "the junction no longer leads to the approved share",
  unrenderable: "its real path can no longer be determined",
  rendering: "it now resolves to a path the check did not see",
  linkOnApproved: "a link now stands on the approved path",
  openedElsewhere: "it opened at a different path than approved",
  afterOpen: "it re-resolved elsewhere once opened",
};
async function KAt(e) {
  try {
    return await or(zZ(e));
  } catch (n) {
    if (dn(n)) return;
    throw n;
  }
}
async function Jn(e, n, r) {
  try {
    return await KAt(e.fd);
  } catch (o) {
    if (r === "by-spelling" && !nt(o)) return;
    throw new rP(
      `Refusing to read ${n}: the system would not say where it was opened (reading /proc/self/fd failed with ${b(o) ?? "an error"}), so it cannot be told apart from a path this session may not read.`,
    );
  }
}
function ae(e, n) {
  return new rP(
    `Refusing to read ${e}: its symlink resolution changed after permission was checked (${dr[n]}). If a link in the working directory is being rewritten concurrently, stop that and retry.`,
  );
}
var tt = !1;
async function VAt(e) {
  let n = [];
  for (let c = e; ; c = ee(c)) if ((n.unshift(c), ee(c) === c)) break;
  let r = re(),
    o,
    a = [],
    l = [];
  for (let c of n) {
    try {
      let f = await le(c, { bigint: !0 });
      if (!(c === e ? f.isFile() : f.isDirectory())) return;
      a.push(f), l.push("lstat");
      continue;
    } catch (f) {
      let u = b(f);
      if (c === e || (u !== "EPERM" && u !== "EACCES")) return;
    }
    {
      let f = await Zn(c);
      if (f === void 0) return;
      a.push(f), l.push("open");
      continue;
    }
    if (((o ??= S1(r)), o !== null && l.slice(1).every((f) => f === "passed") && Qpo(c, o))) {
      a.push(void 0), l.push("passed");
      continue;
    }
    return;
  }
  for (let c = 0; c < n.length - 1; c++) {
    let f = a[c];
    if (f === void 0) continue;
    let u;
    try {
      u = l[c] === "open" ? await Zn(L(n, c)) : await le(n[c], { bigint: !0 });
    } catch {
      return;
    }
    if (u === void 0 || !u.isDirectory() || u.dev !== f.dev || u.ino !== f.ino) return;
  }
  return a.at(-1);
}
async function Zn(e) {
  let n;
  try {
    n = await Fe(e, j.O_RDONLY | j.O_DIRECTORY | j.O_NOFOLLOW | Ho);
  } catch {
    return;
  }
  try {
    let r = await n.stat({ bigint: !0 });
    return r.isDirectory() ? r : void 0;
  } catch {
    return;
  } finally {
    await n.close().catch(() => {});
  }
}
function an(e) {
  return et(e) && !hl(e) && !on(e);
}
async function KZ(e) {
  for (let n of e.toReversed()) {
    if (!an(n)) continue;
    let r = await VAt(n);
    if (r) return { dev: r.dev, ino: r.ino };
  }
  return null;
}
async function Qn(e, n, r, o, a) {
  if (a == null) return;
  for (let l of n.toReversed()) {
    if (!an(l) || (!tt && !(await VAt(l)))) continue;
    let c;
    try {
      c = await NFn(l, (r & ~j.O_NOFOLLOW) | we | j.O_NONBLOCK, "macos", !1, o);
    } catch (u) {
      if (o?.aborted) throw o.reason ?? u;
      continue;
    }
    let f = await c.stat({ bigint: !0 }).catch(() => {
      return;
    });
    if (f?.isFile() && f.dev === a.dev && f.ino === a.ino)
      return (
        t(
          `openReadBoundToApproval: the fresh resolution of ${e} is not verbatim what the check approved (or realpath could not render it); reading approved ${l}, opened link-free`,
        ),
        { canonicalPath: l, ioPath: l, handle: c, close: () => c.close() }
      );
    await c.close().catch(() => {});
  }
  return;
}
async function _fe(e, n, r, o, a = "by-spelling", l = 0, c = "blocking") {
  let f = new Set(n),
    u = E(),
    h = u === "windows" ? j.O_RDONLY : j.O_RDONLY | j.O_NOCTTY | l,
    p = u === "windows" ? h : h | j.O_NOFOLLOW,
    S = Ao(re(), e),
    T = (g) => o != null && g.isFile() && g.dev === o.dev && g.ino === o.ino,
    R = async (g = S) => {
      let v = g.resolvedPath;
      if (o == null || !g.isCanonical || !an(v) || v.startsWith("/dev/")) return !1;
      if (!tt) {
        let N = await VAt(v);
        return N !== void 0 && T(N);
      }
      let w;
      try {
        w = await NFn(v, (p & ~j.O_NOFOLLOW) | we | j.O_NONBLOCK, "macos", !1, r);
      } catch (N) {
        if (r?.aborted) throw r.reason ?? N;
        return !1;
      }
      try {
        return await w.stat({ bigint: !0 }).then(T, () => !1);
      } finally {
        await w.close().catch(() => {});
      }
    },
    M = async (g) => {
      if (u === "macos" && (await R())) {
        let v = await Qn(e, n, p, r, o);
        if (v) return v;
      }
      throw ae(e, g);
    },
    I = Hi(e);
  if (I.unresolved) throw ae(e, "unrenderable");
  for (let g of I.spellings)
    if (!f.has(g)) return M(S.isCanonical && g === S.resolvedPath ? "rendering" : "chain");
  let x = async (g, v) => {
    if ((await le(g)).isSymbolicLink()) throw ae(e, "networkLink");
    let w = await NFn(g, p, u, !v, r);
    if (u === "linux" || u === "wsl") {
      let N = await Jn(w, e, a).catch(async (C) => {
        throw (await w.close().catch(() => {}), C);
      });
      if (N !== void 0 && N !== g && !f.has(N))
        throw (await w.close().catch(() => {}), ae(e, "openedElsewhere"));
      if (N !== void 0)
        return { ioPath: zZ(w.fd), canonicalPath: g, handle: w, close: () => w.close() };
    }
    return { ioPath: g, canonicalPath: g, handle: w, close: () => w.close() };
  };
  if (JWt(e, u)) return x(e, !1);
  let U =
    on(e) &&
    !et(S.resolvedPath) &&
    /^(?:pipe|socket|anon_inode):\[/.test(S.resolvedPath) &&
    Ne(I.landing) === S.resolvedPath;
  if (!S.isCanonical && !U) {
    if (S.isSymlink || S.resolvedPath !== e) {
      if (f.has(S.resolvedPath) && JWt(S.resolvedPath, u)) {
        let w = u === "macos" ? await x(S.resolvedPath, !1) : await x(e, !0),
          N = Ao(re(), e);
        if (N.isCanonical || N.resolvedPath !== S.resolvedPath)
          throw (await w.close().catch(() => {}), ae(e, "junction"));
        return w;
      }
      throw ae(e, "junction");
    }
    let g = await NFn(e, u === "macos" ? h | j.O_NONBLOCK : h, u, !1, r),
      v =
        u === "macos" && o != null
          ? await g.stat({ bigint: !0 }).catch(() => {
              return;
            })
          : void 0;
    if ((await g.close().catch(() => {}), v && T(v))) {
      let w = await Qn(e, n, p, r, o);
      if (w) return w;
    }
    throw ae(e, "unrenderable");
  }
  if (!U && !f.has(S.resolvedPath)) return M("rendering");
  let _ = U ? e : S.resolvedPath,
    V = U ? p & ~j.O_NOFOLLOW : p,
    Z,
    O = !1;
  try {
    let g =
      c === "polled" && u !== "windows" && !on(_)
        ? await NFn(_, V | j.O_NONBLOCK, u, !0, r).catch((w) => {
            if (b(w) === "EAGAIN") return;
            throw w;
          })
        : void 0;
    if (
      ((O =
        (
          await g?.stat().catch(() => {
            return;
          })
        )?.isFIFO() === !0),
      !O)
    )
      await g?.close().catch(() => {}), (g = void 0);
    Z = g ?? (await NFn(_, V, u, !U, r));
  } catch (g) {
    if (b(g) === "ELOOP") throw ae(e, "linkOnApproved");
    throw g;
  }
  try {
    let g = _;
    if (u === "linux" || u === "wsl") {
      let w = await Jn(Z, e, a);
      if (w !== void 0) {
        if (w !== (U ? S.resolvedPath : _)) throw ae(e, "openedElsewhere");
        g = zZ(Z.fd);
      }
    }
    if (g === _) {
      let w = Hi(e);
      if (w.unresolved) throw ae(e, "afterOpen");
      for (let N of w.spellings)
        if (!f.has(N)) {
          if (
            u === "macos" &&
            (await R(Ao(re(), e))) &&
            (await Z.stat({ bigint: !0 }).then(T, () => !1))
          )
            break;
          throw ae(e, "afterOpen");
        }
    }
    let v = Z;
    return {
      canonicalPath: _,
      ioPath: g,
      handle: v,
      ...(O && { polledPipe: O }),
      close: () => v.close(),
    };
  } catch (g) {
    throw (await Z.close().catch(() => {}), g);
  }
}
async function gss(e, n) {
  let r = await e.handle.stat({ bigint: !0 });
  if (n.some((a) => a.dev === r.dev && a.ino === r.ino)) return !1;
  if (r.nlink > 1n) return !0;
  if (e.ioPath === zZ(e.handle.fd)) {
    let a = await KAt(e.handle.fd).catch(() => {
      return;
    });
    return a === void 0 || a.endsWith(" (deleted)");
  }
  let o =
    E() === "windows"
      ? await le(e.canonicalPath, { bigint: !0 }).catch(() => {
          return;
        })
      : await VAt(e.canonicalPath);
  return o?.dev !== r.dev || o.ino !== r.ino || o.nlink > 1n;
}
class xe extends Error {
  dir;
  reported;
  constructor(e, n) {
    super("held directory vanished");
    this.dir = e;
    this.reported = n;
  }
}
var qn = 3;
function Poe(e) {
  return new tm(
    `Refusing to write ${e}: its parent-directory symlink resolution changed after permission was checked.`,
  );
}
async function Lan(e, n, r, o, a = !1) {
  let l = () =>
    new tm(
      `Refusing to write ${n}: it is a symbolic link. Write to the link's target path instead.`,
    );
  if (r === "windows")
    try {
      if ((await le(e)).isSymbolicLink()) throw l();
    } catch (u) {
      if (b(u) === "ENOENT") return null;
      throw u;
    }
  let c =
      r === "windows" ? j.O_RDONLY : j.O_RDONLY | j.O_NOFOLLOW | j.O_NONBLOCK | (j.O_NOCTTY ?? 0),
    f;
  try {
    f = a ? await Fe(e, c | Ho) : await SM(e, c, r);
  } catch (u) {
    let h = b(u);
    if (h === "ENOENT") return null;
    if (h === "ELOOP" || h === "EMLINK" || h === "EFTYPE") throw l();
    throw u;
  }
  try {
    return await aut(f, n, o);
  } finally {
    await f.close();
  }
}
async function e_(e, n, r) {
  for (let o = 1; ; o++)
    try {
      return await ur(e, n, r);
    } catch (a) {
      if (!(a instanceof xe)) throw a;
      if (
        (t(
          `pinWriteTarget: ${a.dir} was removed while held (attempt ${o}); ${o < qn ? "taking the pin again" : "refusing"}`,
          { level: "warn" },
        ),
        o >= qn)
      )
        throw a.reported ?? Poe(e);
    }
}
async function ur(e, n, r) {
  let o = new Set(n),
    a = Ne(e),
    l = E(),
    c = () => {
      let O = Hi(r?.leaf === "replace" ? ee(e) : e),
        g = r?.leaf === "replace" ? O.spellings.map((v) => z(v, a)) : O.spellings;
      return !O.unresolved && g.every((v) => o.has(v));
    },
    f = () => {
      if (!c()) throw Poe(e);
    },
    u = c();
  if (!u && !(l === "macos" && !JWt(e, l))) throw Poe(e);
  let h = async (O, g, v) => {
      if (!(await rn(O, v, l)))
        return (
          t(
            `pinWriteTarget: ${O} resolves to ${g}: not the same directory by a link-free route; refused`,
            { level: "warn" },
          ),
          !1
        );
      return (
        t(
          `pinWriteTarget: ${O} is rendered ${g} by realpath; same directory (device and inode), treated as an alias`,
        ),
        !0
      );
    },
    p = (O) => o.has(z(O, a)),
    S = async (O, g) => !!r?.mode && (await le(g)).ino === (await O.stat()).ino,
    T = (O) => {
      let g = Ao(re(), O);
      if (!g.isCanonical) throw Poe(e);
      return g.resolvedPath;
    },
    R = (O) => {
      let g = Ao(re(), O);
      return g.isCanonical ? g.resolvedPath : O;
    };
  if (!r?.mode && JWt(e, l) && l !== "linux" && l !== "wsl") {
    let O = async (v) => {
      if (l !== "macos") return;
      for (let w = v; ; w = ee(w))
        try {
          await (await SM(w, j.O_RDONLY | j.O_DIRECTORY, l)).close();
          return;
        } catch (N) {
          let C = b(N);
          if (C === "ELOOP") throw Poe(e);
          if (C !== "ENOENT" || ee(w) === w) throw N;
        }
    };
    if ((await O(ee(e)), r?.createParents)) await re().mkdir(ee(e)), await O(ee(e));
    let g = async () => {
      if ((f(), l !== "macos")) return;
      try {
        await (await SM(ee(e), j.O_RDONLY | j.O_DIRECTORY, l)).close();
      } catch (v) {
        throw b(v) === "ELOOP" ? Poe(e) : v;
      }
    };
    return {
      ioPath: e,
      canonicalPath: e,
      readExisting: async (v) => {
        await g();
        let w = await Lan(e, e, l, v, !1);
        return (await g(), w);
      },
      recheckBeforeWrite: g,
      close: async () => {},
    };
  }
  let M = async () => {
    if (r?.createParents) await re().mkdir(ee(e)), f();
    let O = Ao(re(), ee(e));
    if (!O.isCanonical && !(O.isSymlink && p(O.resolvedPath) && JWt(z(O.resolvedPath, a), l))) {
      if (!O.isSymlink) await le(ee(e));
      throw Poe(e);
    }
    let g = !O.isCanonical,
      v = O.resolvedPath;
    if (!p(v)) throw Poe(e);
    return {
      ioPath: e,
      canonicalPath: z(v, a),
      readExisting: async (w) => {
        f();
        let N = await Lan(e, e, l, w, g);
        if ((f(), g && Ao(re(), ee(e)).resolvedPath !== v)) throw Poe(e);
        return N;
      },
      recheckBeforeWrite: f,
      close: async () => {},
    };
  };
  if (l === "windows") return M();
  let x = l === "linux" || l === "wsl" ? sr | j.O_DIRECTORY : j.O_RDONLY | j.O_DIRECTORY,
    U = ee(e),
    _ = [],
    V,
    Z = "";
  for (;;)
    try {
      (Z = l === "macos" ? R(U) : U), (V = await SM(Z, x, l));
      break;
    } catch (O) {
      let g = b(O),
        v = ee(U),
        w = g === "ELOOP" && l === "macos" && Z === U && !Ao(re(), U).isCanonical;
      if (g === "ELOOP" && !w) {
        let N = Ao(re(), ee(e));
        if (
          !r?.mode &&
          u &&
          !N.isCanonical &&
          N.isSymlink &&
          p(N.resolvedPath) &&
          JWt(z(N.resolvedPath, a), l)
        )
          return M();
        throw Poe(e);
      }
      if (w && !r?.createParents) {
        let N = [Ne(U)];
        for (let C = v; ; C = ee(C)) {
          let ne = Ao(re(), C);
          if (ne.isCanonical) {
            await le(z(ne.resolvedPath, N[0]));
            break;
          }
          if (ee(C) === C) break;
          N.unshift(Ne(C));
        }
        throw Poe(e);
      }
      if ((g === "ENOENT" || w) && r?.createParents && v !== U) {
        _.unshift(Ne(U)), (U = v);
        continue;
      }
      throw O;
    }
  try {
    let O = !1,
      g = l === "macos" && r?.mode && Aui(),
      v = async (P, k) => {
        let D =
          l === "linux" || l === "wsl"
            ? await KAt(P.fd).catch((Q) => {
                if (nt(Q))
                  throw new tm(
                    `Refusing to write ${e}: its folder's real path is too long to check. If no link on the path changed, use a shorter path.`,
                  );
                return;
              })
            : void 0;
        if (D === void 0) {
          let Q = g && Cui(P);
          if (r?.mode && (!Q || (await Pan()))) throw Poe(e);
          return T(k);
        }
        if (((O = !0), D.endsWith(" (deleted)") && !(await S(P, D).catch(() => {}))))
          throw new xe(k);
        return D;
      },
      w = await v(V, U);
    if (!O && w !== U && !p(z(w, ..._)) && p(z(U, ..._)) && (await h(U, w, V))) w = U;
    let N = z(w, ..._);
    if (!p(N)) {
      if (
        _.length === 0 &&
        (await le(z(O ? `/proc/self/fd/${V.fd}` : w, a)).then(
          (k) => k.isSymbolicLink(),
          () => !1,
        ))
      )
        throw new tm(
          `Refusing to write ${e}: it is a symbolic link. Write to the link's target path instead.`,
        );
      throw Poe(e);
    }
    for (let P of _) {
      let k = O ? `/proc/self/fd/${V.fd}` : w,
        D = !O && r?.mode && globalThis.Bun?.ant?.posixFsAt;
      if (D && Z !== w && !(await h(w, Z, V))) throw Poe(e);
      let Q = null;
      try {
        await (D ? D.mkdirat(V.fd, P, r.mode) : ir(z(k, P), r?.mode));
      } catch (B) {
        if (((Q = B), b(B) === "ENOENT")) throw new xe(w);
        if (b(B) !== "EEXIST") hU(B, { ioPath: z(k, P), canonicalPath: z(w, P) }, z(w, P));
      }
      let ie;
      try {
        ie = await SM(z(k, P), x | j.O_NOFOLLOW, l);
      } catch (B) {
        if (b(B) === "ELOOP" || b(B) === "ENOTDIR") throw Poe(e);
        if (b(B) === "ENOENT") {
          let H;
          if (Q !== null)
            try {
              hU(Q, { ioPath: z(k, P), canonicalPath: z(w, P) }, z(w, P));
            } catch (ke) {
              H = ke;
            }
          throw new xe(z(w, P), H);
        }
        hU(Q !== null ? Q : B, { ioPath: z(k, P), canonicalPath: z(w, P) }, z(w, P));
      }
      await V.close(), (V = ie), (Z = z(k, P));
      let me = z(w, P);
      if (((w = await v(V, me)), w !== me)) {
        if (O || !(await h(me, w, V))) throw Poe(e);
        w = me;
      }
    }
    if (!O) {
      let P = V,
        k = async () => {
          if (c()) return;
          if (!(await rn(N, P, l))) throw Poe(e);
          if (
            r?.leaf !== "replace" &&
            (await le(z(N, a)).then(
              (ie) => ie.isSymbolicLink(),
              (ie) => b(ie) !== "ENOENT",
            ))
          )
            throw Poe(e);
        };
      await k();
      let D = z(N, a),
        Q;
      if (l === "macos" && !(await Pan()) && Aui()) {
        if (Z !== N && !(await rn(N, P, l))) throw Poe(e);
        Q = { at: void 0 };
      }
      return {
        ioPath: D,
        canonicalPath: D,
        heldDirectory: Q,
        readExisting: async (ie) => {
          await k();
          let me = await Lan(D, e, l, ie);
          return (await k(), me);
        },
        recheckBeforeWrite: k,
        close: () => P.close(),
      };
    }
    let C = V,
      ne = `/proc/self/fd/${C.fd}/${a}`;
    return {
      ioPath: ne,
      canonicalPath: z(N, a),
      readExisting: (P) => Lan(ne, e, l, P),
      recheckBeforeWrite: () => {},
      close: () => C.close(),
    };
  } catch (O) {
    throw (await V.close().catch(() => {}), O);
  }
}
function hU(e, n, r) {
  if (e instanceof Error) {
    let o = e.message;
    for (let a of [n.ioPath, n.canonicalPath]) if (a !== r) o = o.split(a).join(r);
    if (o !== e.message) e.message = o;
  }
  throw e;
}
var wxd = 448;
function Sfe(e, n) {
  return Object.assign(fr(n), { code: n, path: e });
}
function fr(e) {
  switch (e) {
    case "ELOOP":
      return Error("refusing a symlinked path");
    case "ENXIO":
      return Error("refusing a non-regular file");
    case "EISDIR":
      return Error("refusing a directory at the leaf");
    case "ENOTDIR":
      return Error("refusing a non-directory node on a write path");
    case "EFBIG":
      return Error("refusing a file over the size cap");
    case aqe:
      return Error("refusing a value that has a second name (hard link)");
    case ICt:
      return Error("refusing a value whose opened object is no longer at its key");
    case d$n:
      return Error("refusing a hardened read the host cannot verify");
  }
}
var Bza = 384,
  xpo = 438;
async function Rui(e, n, r = Bza) {
  let o = await AE(ge(e));
  if (!o.ok && o.error.kind !== "absent") return xm(o.error);
  if (o.ok && !o.value.isFile()) return xm(st(e, o.value));
  return AE(Ue(e, n | Lr, r));
}
async function hI(e) {
  if (Lr === 0) return Rui(e, ce.O_RDONLY);
  return at(e, await AE(Ue(e, ce.O_RDONLY | Lr)));
}
function at(e, n) {
  return !n.ok && n.error.kind === "fs" && KVe(n.error.error, "ELOOP")
    ? xm({ kind: "fs", error: Sfe(e, "ELOOP") })
    : n;
}
function jza(e) {
  return { kind: "fs", error: Sfe(e, aqe) };
}
function st(e, n) {
  return { kind: "fs", error: Sfe(e, n.isSymbolicLink() ? "ELOOP" : "ENXIO") };
}
async function yJe(e, n) {
  let r = await yss();
  if (!r.ok) return r;
  if (r.value) {
    let h = await AE(Or(`/proc/self/fd/${e.fd}`));
    if (h.ok) return jS(!h.value.endsWith(" (deleted)") && h.value === n);
    if (h.error.kind === "fs" && DFn(h.error.error)) return h;
    return h.error.kind === "fs" && KVe(h.error.error, "ENAMETOOLONG") ? jS(!1) : jS("unavailable");
  }
  vr();
  let [o, a] = await Promise.all([AE(ge(n, { bigint: !0 })), AE(e.stat({ bigint: !0 }))]);
  if (!a.ok) return a;
  let l = ot(o, a.value);
  if (!l.ok || l.value !== !0) return l;
  let c = await AE(kr(it(n)));
  if (!c.ok) return c.error.kind === "absent" ? jS(!1) : c;
  if (c.value !== it(n)) return jS(!1);
  let f = await AE(ge(n, { bigint: !0 })),
    u = ot(f, a.value);
  if (!u.ok || u.value !== !0) return u;
  return (o.ok && o.value.nlink > 1n) || (f.ok && f.value.nlink > 1n) || a.value.nlink > 1n
    ? jS("otherNames")
    : jS(!0);
}
async function bxd(e, n, r = xpo) {
  if (iP === 0) {
    let a = await yss();
    if (!a.ok || !a.value) return !1;
  }
  let o = await Ue(e, ce.O_WRONLY | ce.O_CREAT | MH | Ho | (iP || Lr), r).catch((a) => {
    if (KVe(a, "ELOOP") || KVe(a, "EINVAL")) return;
    throw a;
  });
  if (o === void 0) return !1;
  try {
    let a = await o.stat(),
      l = await yJe(o, e);
    if (!a.isFile() || a.nlink !== 1 || !l.ok || l.value !== !0) return !1;
    return (await o.truncate(0), await o.writeFile(n), !0);
  } finally {
    await o.close();
  }
}
async function lt(e, n, r) {
  return ct(await Rui(e, n | Ho, xpo), e, r);
}
async function ct(e, n, r) {
  if (!e.ok) return e;
  let o = await AE(e.value.stat());
  if (o.ok && o.value.isFile() && !(r && o.value.nlink > 1)) return e;
  if ((await AE(e.value.close()), !o.ok)) return o;
  return xm(o.value.isFile() ? jza(n) : st(n, o.value));
}
async function xui(e, n, r = !1) {
  let o = E() === "macos" ? await AE(SM(e, n | Lr, "macos", xpo)) : void 0,
    a =
      o === void 0 || (!o.ok && o.error.kind === "fs" && KVe(o.error.error, "EINVAL"))
        ? await lt(e, n, r)
        : await ct(at(e, o), e, r);
  if (!a.ok) return a;
  let l = await yss(),
    c = !l.ok || l.value;
  if (E() !== "macos" && !c) return a;
  let f = await yJe(a.value, e);
  if (!f.ok) return (await AE(a.value.close()), f);
  let u;
  if (f.value === !1) u = ICt;
  else if (f.value === "otherNames" && r) u = aqe;
  else if (f.value === "unavailable" && c) u = d$n;
  if (u === void 0) return a;
  return (await AE(a.value.close()), xm({ kind: "fs", error: Sfe(e, u) }));
}
async function Ppo(e, n, r = lt) {
  let o = await r(e, ce.O_WRONLY | ce.O_CREAT | ce.O_APPEND, !0);
  if (!o.ok) return o;
  let a = o.value;
  try {
    if (E() !== "windows") return await AE(a.appendFile(n));
    let l = await AE(a.stat());
    if (!l.ok) return l;
    let c = Buffer.from(n, "utf8"),
      f = 0;
    while (f < c.length) {
      let u = await AE(a.write(c, f, c.length - f, l.value.size + f));
      if (!u.ok) return u;
      if (u.value.bytesWritten <= 0)
        return xm({ kind: "fs", error: Error("the append stopped making progress") });
      f += u.value.bytesWritten;
    }
    return jS(void 0);
  } finally {
    await AE(a.close());
  }
}
async function dt(e, n) {
  let r = await AE(ge(e));
  if (!r.ok && r.error.kind !== "absent") return r;
  let o = r.ok ? sn(e, r.value) : void 0;
  return o === void 0 ? AE(hr(e, n)) : xm({ kind: "fs", error: o });
}
function ut(e, n) {
  if (E() === "windows") {
    let o = wr(e, { throwIfNoEntry: !1 }),
      a = o && sn(e, o);
    if (a) throw a;
    rt(e, n);
    return;
  }
  let r = gr(e, ce.O_WRONLY | ce.O_CREAT | ce.O_APPEND | Lr | Ho, xpo);
  try {
    let o = sn(e, pr(r));
    if (o) throw o;
    rt(r, n);
  } finally {
    mr(r);
  }
}
function sn(e, n) {
  if (!n.isFile()) return Sfe(e, n.isSymbolicLink() ? "ELOOP" : "ENXIO");
  return n.nlink > 1 ? Sfe(e, aqe) : void 0;
}
function ot(e, n) {
  if (!e.ok) return e.error.kind === "absent" ? jS(!1) : e;
  if (!e.value.isFile()) return jS(!1);
  if (!T_e(n.ino) || !T_e(e.value.ino) || n.nlink === 0n || e.value.nlink === 0n)
    return jS("unavailable");
  return jS(
    e.value.ino === n.ino &&
      (e.value.dev === n.dev || (E() === "windows" && e.value.ctimeNs === n.ctimeNs)),
  );
}
class ft {
  available = void 0;
  probing = void 0;
  procUnreadableLogged = !1;
}
var Sr = new W(() => new ft());
function mt() {
  return Sr.of(F().host);
}
async function yss() {
  let e = mt();
  if (e.available !== void 0) return jS(e.available);
  return (
    (e.probing ??= AE(ge("/proc/self/fd")).then((n) => {
      if (((e.probing = void 0), !n.ok && n.error.kind === "fs" && DFn(n.error.error))) return n;
      return ((e.available = n.ok), jS(e.available));
    })),
    e.probing
  );
}
function vr() {
  let e = mt();
  if (e.procUnreadableLogged) return;
  (e.procUnreadableLogged = !0),
    t(
      "storage: /proc descriptor record unreadable for hardened reads on this host; using the post-open recheck",
    );
}
function T_e(e) {
  return !Ni(e);
}
function Wza(e) {
  let n = e / 1000000000n;
  if (n * 1000000000n > e) n -= 1n;
  return Number(n) * 1000 + Number(e - n * 1000000000n) / 1e6;
}
var Gza = "LinkMisdirected",
  _ss = "LinkUnverified";
async function kxd(e, n, r) {
  if (!T_e(n.inode))
    return xm({ kind: "classified", error: gtr("unknown", { telemetryCode: _ss }) });
  let o = await AE(yr(e, r));
  if (!o.ok) return o;
  let a = await AE(ge(r, { bigint: !0 }));
  if (!a.ok)
    return a.error.kind === "absent"
      ? xm({ kind: "classified", error: gtr("unknown", { telemetryCode: _ss }) })
      : a;
  if (!T_e(a.value.ino))
    return xm({ kind: "classified", error: gtr("unknown", { telemetryCode: _ss }) });
  if (Ie(a.value, n) || (await Fr(r, n))) return jS(void 0);
  let l = { device: a.value.dev, inode: a.value.ino },
    [c, f] = await Promise.all([AE(ge(e, { bigint: !0 })), AE(br(e, { bigint: !0 }))]),
    u = (c.ok && Ie(c.value, l)) || (f.ok && Ie(f.value, l));
  if (
    (t(
      `storage: a link publish landed on another object (expected ${n.device}:${n.inode}, found ${l.device}:${l.inode}, ${a.value.isSymbolicLink() ? "a symlink" : `nlink ${a.value.nlink}`}); ${u ? "the staged name was swapped \u2014 removing the entry" : "leaving the entry"}`,
      { level: "warn" },
    ),
    u)
  ) {
    let h = await AE(ge(r, { bigint: !0 }));
    if (h.ok && Ie(h.value, l)) await AE(Er(r));
  }
  return xm({ kind: "classified", error: gtr("unknown", { telemetryCode: Gza }) });
}
async function Fr(e, n) {
  let r = await AE(Ue(e, ce.O_RDONLY | Lr));
  if (!r.ok) return !1;
  try {
    let o = await AE(r.value.stat({ bigint: !0 }));
    return o.ok && Ie(o.value, n);
  } finally {
    await AE(r.value.close());
  }
}
function Ie(e, n) {
  return T_e(e.ino) && e.dev === n.device && e.ino === n.inode;
}
import { AsyncLocalStorage as Rr } from "async_hooks";
function jer(e, n) {
  let r = !1;
  for (let o of e) {
    let a = o.deref();
    if (a === void 0) e.delete(o);
    else if (a === n) r = !0;
  }
  if (r) return !1;
  return (e.add(new WeakRef(n)), !0);
}
function oGt(e) {
  let n = [];
  for (let r of e) {
    let o = r.deref();
    if (o === void 0) e.delete(r);
    else n.push(o);
  }
  return n;
}
var _r = new Rr(),
  Nr = !1;
function VZ() {
  return Nr;
}
function bTe() {
  return _r.getStore() !== void 0;
}
var xr = new W(() => new Set()),
  na = new W(() => ({ hasEntered: !1 }));
function Tr() {
  return nr(xr);
}
function vxd() {
  let e = [];
  for (let n of oGt(Tr())) {
    let r = n.session?.hookRegistry;
    e.push(
      r ? r.holder().registeredHooks : n.registeredHooks,
      r ? r.mainThreadAgentHooks() : n.mainThreadAgentHooks,
    );
  }
  return e;
}
var Ar = "bot_protected_tengu_mighty_truffle",
  ht = new Set(["ELOOP", "ENXIO", "EISDIR", aqe]),
  Cr = /^\/dev\/(?:std(?:out|err)|fd\/\d+)$|^\/proc\/self\/fd\/\d+$/;
function pt() {}
function yt(e) {
  return !Cr.test(e) && Ir(Ar, !0);
}
async function wt(e, n) {
  if (!yt(e)) {
    await re().appendFile(e, n);
    return;
  }
  let r = E() === "windows" ? await dt(e, n) : await Ppo(e, n);
  if (r.ok) return;
  let o = WZ(r.error);
  if (!ht.has(o)) throw Error("could not append to the diagnostics log");
  Ye().tellOfRefusal(o);
}
class Ot {
  pendingWrite = Promise.resolve();
  cleanupRegistered = !1;
  toldOfRefusal = !1;
  notStarted = [];
  appendOldest = this.appendOldestNotStarted.bind(this);
  append(e, n) {
    let r = this.notStarted.at(-1);
    if (r?.logFile === e) {
      r.lines += n;
      return;
    }
    if (
      (this.notStarted.push({ logFile: e, lines: n }),
      (this.pendingWrite = this.pendingWrite.then(this.appendOldest).catch(pt)),
      !this.cleanupRegistered)
    )
      (this.cleanupRegistered = !0), Ut(() => this.flush());
  }
  tellOfRefusal(e) {
    if (!this.toldOfRefusal) {
      this.toldOfRefusal = !0;
      try {
        t(
          `Diagnostics lines dropped (reported once): CLAUDE_CODE_DIAGNOSTICS_FILE must be a plain file with no other hard links (${e})`,
          { level: "warn" },
        );
      } catch {}
    }
  }
  async appendOldestNotStarted() {
    let e = this.notStarted.shift();
    if (e === void 0) return;
    try {
      await wt(e.logFile, e.lines);
    } catch {
      await re().mkdir(Pr(e.logFile)).catch(pt), await wt(e.logFile, e.lines);
    }
  }
  flush() {
    return this.pendingWrite;
  }
}
var Dr = new W(() => new Ot());
function Ye() {
  return nr(Dr);
}
function J(e, n, r, o = "queued") {
  let a = Wr();
  if (!a) return;
  let l;
  try {
    l = gt(e, n, $r(r));
  } catch {
    l = gt(e, n, { diagnostics_payload_failed: !0 });
  }
  if (o === "now") {
    let c = !1;
    try {
      if (((c = yt(a)), c)) ut(a, l);
      else re().appendFileSync(a, l);
    } catch (f) {
      let u = b(f);
      if (c && u !== void 0 && ht.has(u)) Ye().tellOfRefusal(u);
    }
  } else Ye().append(a, l);
}
function $r(e) {
  try {
    return (typeof e === "function" ? e() : e) ?? {};
  } catch {
    return { diagnostics_payload_failed: !0 };
  }
}
function gt(e, n, r) {
  let o = {
    timestamp: new Date().toISOString(),
    level: e,
    event: n,
    data: r,
    cc_version:
      typeof {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      } < "u"
        ? {
            ISSUES_EXPLAINER:
              "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.1.333",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2026-11-30T17:08:29Z",
            GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
            HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
            DD_SOURCEMAP_GROUP: "default",
          }.VERSION
        : "unknown",
  };
  return (
    y(o) +
    `
`
  );
}
function qAt() {
  return Ye().flush();
}
function Wr() {
  return Br() ? void 0 : s.CLAUDE_CODE_DIAGNOSTICS_FILE;
}
function Br() {
  return bTe() ? K() : Ed();
}
async function Han(e, n, r) {
  let o = Date.now();
  J("info", `${e}_started`);
  try {
    let a = await n(),
      l = r ? r(a) : {};
    return (J("info", `${e}_completed`, { duration_ms: Date.now() - o, ...l }), a);
  } catch (a) {
    throw (J("error", `${e}_failed`, { duration_ms: Date.now() - o }), a);
  }
}
export {
  KVe,
  DFn,
  WZ,
  AE,
  Tui,
  Pan,
  JWt,
  sut,
  Oan,
  Sxd,
  QWt,
  Rk,
  css,
  uss,
  Hza,
  Ian,
  fss,
  Fer,
  tm,
  Tpo,
  rP,
  $er,
  pss,
  Man,
  hJe,
  Uer,
  mss,
  Tp,
  wb,
  ZWt,
  Nza,
  hF,
  Apo,
  eGt,
  tGt,
  GZ,
  gJe,
  LFn,
  Fza,
  wTe,
  Dan,
  jr,
  HFn,
  iut,
  E_e,
  hss,
  _Ue,
  nGt,
  Cpo,
  $za,
  Rpo,
  UD,
  Uza,
  Ber,
  th,
  iA,
  NFn,
  zZ,
  SM,
  Aui,
  Cui,
  KAt,
  VAt,
  KZ,
  _fe,
  gss,
  Poe,
  Lan,
  e_,
  hU,
  wxd,
  Sfe,
  Bza,
  xpo,
  Rui,
  hI,
  jza,
  yJe,
  bxd,
  xui,
  Ppo,
  yss,
  T_e,
  Wza,
  Gza,
  _ss,
  kxd,
  jer,
  oGt,
  VZ,
  bTe,
  vxd,
  J,
  qAt,
  Han,
};
