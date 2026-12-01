// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Ni, kI } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { randomBytes as lt } from "crypto";
import * as Fe from "fs";
import * as Ae from "fs/promises";
import {
  closeSync as _,
  constants as c,
  fchmodSync as xe,
  fstatSync as oe,
  ftruncateSync as ft,
  lstatSync as D,
  openSync as j,
  readFileSync as ut,
  readSync as dt,
  realpathSync as ht,
  renameSync as Pe,
  unlinkSync as ve,
  writeFileSync as ae,
} from "fs";
import {
  lstat as L,
  open as W,
  realpath as wt,
  rename as z,
  stat as mt,
  unlink as x,
  writeFile as Le,
} from "fs/promises";
import { basename as ce, dirname as T, isAbsolute as Ce, join as le } from "path";
import { constants as v, createWriteStream as Ee } from "fs";
import { copyFile as rt, lstat as K, open as ne, readlink as it } from "fs/promises";
import { join as ot } from "path";
import { pipeline as ye } from "stream/promises";
async function C_e(e, n, t) {
  let r = v.O_NOFOLLOW;
  if (r === void 0 || E() === "windows") {
    let i = await K(e);
    if (t?.oneName && i.isSymbolicLink()) throw Oe(e);
    if (!i.isFile()) throw Lui(e);
    if (t?.oneName && i.nlink > 1) throw be(e);
    await rt(e, n, t?.exclusive ? v.COPYFILE_EXCL : 0);
    return;
  }
  let a = await ne(
    e,
    v.O_RDONLY | (t?.sourceNoFollow ?? r) | (t?.nonBlocking ? (v.O_NONBLOCK ?? 0) : 0),
  ).catch((i) => {
    throw t?.oneName && b(i) === "ELOOP" ? Oe(e) : i;
  });
  try {
    let i = await a.stat();
    if (!i.isFile()) throw Lui(e);
    if (t?.oneName) {
      let o = await K(e).catch(() => {
        return;
      });
      if (o?.dev !== i.dev || o.ino !== i.ino)
        throw new A(
          `Refusing to copy ${e}: its name no longer leads to the file that was opened. Try again.`,
          "copy source name moved",
        );
      if (i.nlink > 1 || o.nlink > 1) throw be(e);
    }
    if (t?.exactMode || t?.createFlags !== void 0) {
      let o = await ne(n, t.createFlags ?? (t.exclusive ? "wx" : "w"), i.mode);
      try {
        if ((await ye(a.createReadStream(), Ee(n, { fd: o.fd, autoClose: !1 })), t.exactMode))
          await o.chmod(i.mode & 4095);
      } finally {
        await o.close();
      }
    } else
      await ye(a.createReadStream(), Ee(n, { mode: i.mode, flags: t?.exclusive ? "wx" : "w" }));
  } finally {
    await a.close();
  }
}
function Lui(e) {
  return new A(
    `Refusing to copy ${e}: it is no longer a regular file (swapped during the copy).`,
    "plugin copy source swapped for a non-regular file mid-copy",
  );
}
function Oe(e) {
  return new A(
    `${e} is a link, or a folder on its path is. Replace it with a plain file.`,
    "copy source is a link",
  );
}
function be(e) {
  return new A(
    `Refusing to copy ${e}: it has a second name (a hard link). Replace it with a plain copy of the file.`,
    "copy source has a second name",
  );
}
var at = new Set([
  "ENOENT",
  "ENOTDIR",
  "ELOOP",
  "EMLINK",
  "EFTYPE",
  "EISDIR",
  "ENAMETOOLONG",
  "EINVAL",
]);
async function CV(e, n, t) {
  let r = (f) => {
      let u = b(f);
      if (t?.throwTransient && (u === void 0 || !at.has(u))) throw f;
      return null;
    },
    a = E() === "windows",
    i = a ? void 0 : v.O_NOFOLLOW,
    o = a ? 0 : (v.O_NONBLOCK ?? 0);
  if (i === void 0) {
    let f = await K(e).catch(r);
    if (f === null || !f.isFile()) return null;
  }
  let s;
  try {
    s = await ne(e, v.O_RDONLY | (i ?? 0) | o);
  } catch (f) {
    return r(f);
  }
  try {
    let f = await s.stat();
    if (!f.isFile() || f.size > n || (t?.oneName && f.nlink > 1)) return null;
    let { buffer: u, bytesRead: k } = await s.read(Buffer.alloc(n + 1), 0, n + 1, 0);
    if (k > n) return null;
    return u.subarray(0, k).toString("utf-8");
  } catch (f) {
    return r(f);
  } finally {
    await s.close();
  }
}
async function YZ(e, n) {
  let t = ot(e, n);
  try {
    return (await it(t), !1);
  } catch (r) {
    if (b(r) === "EINVAL") return !(await K(t)).isSymbolicLink();
    throw r;
  }
}
var Se = !1;
function Pxd() {
  Se = !0;
}
function Ne() {
  return Se;
}
function st() {
  return !1;
}
function Hui({ served: e }) {
  if (!Ne()) return !1;
  return e ? !1 : st();
}
var Ho = 524288,
  iP = 0,
  dA = 2097152;
var _e = new Set(
    "drvfs 9p virtiofs cifs smb3 smbfs nfs nfs4 ntfs ntfs3 fuseblk vfat exfat msdos".split(" "),
  ),
  ct = new Set(
    [
      "ext2 ext3 ext4 xfs btrfs zfs f2fs jfs reiserfs nilfs2 bcachefs tmpfs ramfs rootfs squashfs erofs",
      "proc sysfs devtmpfs devpts mqueue hugetlbfs cgroup cgroup2 pstore bpf debugfs tracefs securityfs",
      "configfs fusectl binfmt_misc nsfs rpc_pipefs efivarfs selinuxfs nfsd",
    ].flatMap((e) => e.split(" ")),
  );
function Oxd(e) {
  let n = qe(e.fstype, "."),
    t = wUe(e.source ?? "");
  return (
    _e.has(e.fstype) ||
    _e.has(n) ||
    n === "fuse" ||
    !ct.has(e.fstype) ||
    /^[A-Za-z]:/.test(t) ||
    /^(\\\\|\/\/)/.test(t) ||
    /^[^/\s]+:\//.test(t) ||
    /(^|,)aname=drvfs/.test(e.options ?? "")
  );
}
function Ixd(e, n) {
  return e === "drvfs" || (e === "9p" && /(^|,)aname=drvfs(?=[,;]|$)/.test(n));
}
function wUe(e) {
  return e.replace(/\\([0-7]{3})/g, (n, t) => String.fromCharCode(parseInt(t, 8)));
}
function lut(e, n) {
  return e === n || e.startsWith(n === "/" ? "/" : `${n}/`);
}
var DH = ".cc-writes",
  gU = new Set(["EXDEV", "EPERM", "EEXIST", "EBUSY"]);
function Ipo(e, n) {
  return e === "EACCES" || (e === "EPERM" && n === "/dev/null");
}
function Ess(e, n, t) {
  return t !== void 0 && T(t) !== T(n) && T(e) !== T(n);
}
function Tss() {
  return Hui({ served: !1 });
}
function Xza(e, n) {
  return `Could not rewrite ${e} in place: this file has other names on disk (it is hard-linked, ${n} names in all), and writing it in place would change the file under every one of those names. The file was not changed. If another program has this file open, close it and try again. Otherwise, save to another path.`;
}
function re(e) {
  return Object.assign(
    new A(
      `Could not rewrite ${e} in place: it is a link or other special file, or this file system cannot confirm it is the file that was opened.`,
      "in-place write refused: a link, a special file or no file id at the target",
    ),
    { code: "ELOOP", path: e },
  );
}
async function Te(e, n) {
  let t;
  try {
    t = await L(e, { bigint: !0 });
  } catch (r) {
    if (b(r) !== "ENOENT") return r instanceof Error ? r : re(e);
    return Re(e);
  }
  if (!t.isFile() || Ni(t.ino) || Ni(n.ino)) return re(e);
  if (t.nlink > 1n) return fe(e, Number(t.nlink));
  return kI(t, n) ? Re(e) : void 0;
}
function Re(e) {
  return Object.assign(
    new A(
      `Could not rewrite ${e} in place: could not confirm that this path still leads to the file that was opened. The file was not changed. If another program has this file open, close it and try again. Otherwise, save to another path.`,
      "in-place write refused: could not confirm the path leads to the opened file",
    ),
    { code: "EAGAIN", path: e },
  );
}
function fe(e, n) {
  return Object.assign(
    new A(Xza(e, n), "in-place write refused: the target has other names (a hard link)"),
    { code: "EMLINK", path: e },
  );
}
var I6 = new Set(["EPERM", "EBUSY", "EACCES"]);
function gI(e) {
  return `${e}.tmp.${lt(4).toString("hex")}`;
}
function jD(e, n) {
  let t = `${n}.tmp.`;
  return e.startsWith(t) && /^[0-9a-f]{8}$/.test(e.slice(t.length));
}
function Ass(e) {
  return /\.tmp\.(?:[0-9a-f]{8}|\d+\.[0-9a-f]{12})$/.test(e);
}
var Ie = 4,
  Q = 50,
  Me = Array.from({ length: Ie - 1 }, () => Q),
  QAt = [100, 500, 2000],
  ue = [100, 200, 400],
  nn = ue.length + 2,
  We = Me.slice(1),
  q = se(new Set(), (e) => e.clear()),
  Be = 26985,
  Ue = 50,
  De = "/proc/self/mounts",
  Ye = 1048576,
  de = se(new Set(), (e) => e.clear()),
  pt = new Int32Array(new SharedArrayBuffer(4));
function dut(e) {
  Atomics.wait(pt, 0, 0, e);
}
function U(e, n, t = Ie - 1) {
  return !1;
}
var Z = 128;
async function gt(e) {
  try {
    return ((await L(e)).mode & Z) === 0;
  } catch {
    return !1;
  }
}
async function bT(e, n, t = Me) {
  let r = !1;
  for (let a = 0; ; a++)
    try {
      return (await e(), r);
    } catch (i) {
      if (U(i, a, t.length)) {
        if (a === 0 && n !== void 0 && (await gt(n))) throw i;
        (r = !0), await G(t[a]);
        continue;
      }
      throw i;
    }
}
function Pa(e, n, t = z) {
  return bT(() => t(e, n), n);
}
function R_e(e, n, t = z) {
  return bT(() => t(e, n), n, QAt);
}
function He(e, n) {
  let t = b(e);
  if (t !== void 0 && I6.has(t) && Ce(n)) q.add(n);
}
async function Jza(e, n, t = z, r = !1) {
  let a = async () => t(e, n),
    i = !r && !q.has(n);
  try {
    await a();
    return;
  } catch (o) {
    if (!U(o, 0)) throw o;
    try {
      if (((await L(n)).mode & Z) === 0) throw o;
    } catch (s) {
      if (s === o) throw o;
      i &&= b(s) !== "ENOENT";
    }
  }
  await G(Q);
  try {
    await bT(a, void 0, i ? ue : We);
  } catch (o) {
    if (i) He(o, n);
    throw o;
  }
}
function Et(e) {
  try {
    return (D(e).mode & Z) === 0;
  } catch {
    return !1;
  }
}
function Mxd(e, n, t = Pe) {
  let r = !1;
  for (let a = 0; ; a++)
    try {
      return (t(e, n), r);
    } catch (i) {
      if (U(i, a)) {
        if (a === 0 && Et(n)) throw i;
        (r = !0), dut(Q);
        continue;
      }
      throw i;
    }
}
function Qza(e, n, t = Pe) {
  let r = !q.has(n);
  try {
    t(e, n);
    return;
  } catch (i) {
    if (!U(i, 0)) throw i;
    try {
      if ((D(n).mode & Z) === 0) throw i;
    } catch (o) {
      if (o === i) throw i;
      r &&= b(o) !== "ENOENT";
    }
  }
  dut(Q);
  let a = r ? ue : We;
  for (let i = 0; ; i++)
    try {
      t(e, n);
      return;
    } catch (o) {
      if (!U(o, i, a.length)) {
        if (r) He(o, n);
        throw o;
      }
      dut(a[i]);
    }
}
var Zza = new Set(["ENOSPC", "EIO", "EDQUOT", "EFBIG"]),
  Css = new Set([...Zza, "EROFS", "ENOENT"]),
  BFn = 67108864,
  ETe = c.O_NONBLOCK;
async function yt(e, n, t = "linux") {
  return (await Nui(e, n, t)).kind === "pass";
}
async function Nui(e, n, t = "linux") {
  if (t !== "win32") return { kind: "pass" };
  try {
    return { kind: (await L(e)).isFile() ? "pass" : "refuse" };
  } catch (r) {
    if (b(r) === "ENOENT") return { kind: n ? "pass" : "refuse" };
    return { kind: "failed", error: r };
  }
}
function $e(e, n, t = "linux") {
  if (t !== "win32") return !0;
  try {
    return D(e).isFile();
  } catch (r) {
    return n && b(r) === "ENOENT";
  }
}
async function Xe(e, n = !1) {
  if (!n) {
    let r = await Nui(e, !0);
    if (r.kind === "refuse") return { kind: "unavailable", screened: { kind: "refuse" } };
    if (r.kind === "failed") return { kind: "unavailable", screened: r };
  }
  let t;
  try {
    t = await W(e, c.O_RDONLY | (n ? 0 : c.O_NOFOLLOW) | ETe);
  } catch (r) {
    return b(r) === "ENOENT" ? { kind: "absent" } : { kind: "unavailable" };
  }
  try {
    let r = await t.stat({ bigint: !0 });
    if (!r.isFile() || r.size > BigInt(BFn)) return { kind: "unavailable" };
    return {
      kind: "snapshot",
      bytes: new Uint8Array(await t.readFile()),
      mode: Number(r.mode) & 4095,
      ino: r.ino,
    };
  } catch {
    return { kind: "unavailable" };
  } finally {
    await t.close().catch(() => {});
  }
}
async function Ot(e, n, t = !1) {
  if (!t && !(await yt(e, !0))) return !1;
  let r;
  try {
    r = await W(e, c.O_WRONLY | c.O_CREAT | c.O_TRUNC | (t ? 0 : c.O_NOFOLLOW) | ETe, n.mode);
  } catch {
    return !1;
  }
  try {
    if (!(await r.stat()).isFile()) return (await r.close().catch(() => {}), !1);
    return (await r.writeFile(n.bytes), await r.chmod(n.mode).catch(() => {}), await r.close(), !0);
  } catch {
    return (await r.close().catch(() => {}), !1);
  }
}
async function bt(e, n, t) {
  try {
    await e.truncate(0);
    let r = 0;
    while (r < n.length) {
      let { bytesWritten: a } = await e.write(n, r, n.length - r, r);
      if (a === 0) return !1;
      r += a;
    }
    return (await e.chmod(t).catch(() => {}), !0);
  } catch {
    return !1;
  }
}
async function Fui(e, n, t, r) {
  try {
    let a = await L(e, { bigint: !0 });
    if (!a.isFile()) return !1;
    if (kI(a, n)) return !0;
    if (b(r) !== "ESTALE") return !1;
    let i = await Xe(e);
    return i.kind === "snapshot" && !Ke(i.bytes, t);
  } catch {
    return !1;
  }
}
function $ui(e, n, t, r) {
  try {
    let a = D(e, { bigint: !0 });
    if (!a.isFile()) return !1;
    if (kI(a, n)) return !0;
    if (b(r) !== "ESTALE") return !1;
    let i = ze(e);
    return i.kind === "snapshot" && !Ke(i.bytes, t);
  } catch {
    return !1;
  }
}
function Ke(e, n) {
  let t = typeof n === "string" ? Buffer.from(n) : n;
  return e.length <= t.length && Buffer.compare(e, t.subarray(0, e.length)) === 0;
}
var St = {
  restored: "original target restored",
  removed: "partial target removed",
  partial: "target left partial \u2014 treat contents as torn",
  untouched: "target untouched",
  replaced: "another writer's file left at the target",
};
function R(e, n, t) {
  try {
    if (e instanceof Error)
      (e.message = `${e.message}; ${n !== void 0 ? `new contents preserved at ${n}; ` : ""}${St[t]}`),
        Object.assign(e, { ...(n !== void 0 && { preservedTmp: n }), targetOutcome: t });
  } catch {}
  return e;
}
function x_e(e) {
  let n = b(e);
  return n === "EINVAL" || n === "ENOTSUP" || n === "EPERM" || n === "ENOSYS";
}
async function ke(e, n) {
  try {
    await e.sync();
  } catch (t) {
    if (!x_e(t) && !(n && b(t) === "EBADF")) throw t;
  }
}
class jFn extends Error {
  target;
  constructor(e) {
    super("beforePublish refused the write; nothing was published");
    this.target = e;
    this.name = "PublishRefusedError";
  }
}
async function Nt(e, n) {
  if (n === void 0) return e;
  try {
    await (await W(n, c.O_RDONLY | c.O_DIRECTORY | c.O_NOFOLLOW)).close();
  } catch (t) {
    switch (b(t)) {
      case "ENOENT":
      case "ELOOP":
      case "ENOTDIR":
        return e;
      case "EACCES":
      case "EPERM":
        if (await _t(n)) return e;
        throw t;
      default:
        throw t;
    }
  }
  return le(n, ce(e));
}
async function _t(e) {
  let n = process.getuid?.();
  if (n === void 0) return !1;
  try {
    return (await L(e)).uid !== n;
  } catch {
    return !1;
  }
}
var J = 3;
async function Je(e, n) {
  if (n !== "win32") return !1;
  try {
    return (await L(e), !0);
  } catch (t) {
    return b(t) === "ENOENT" ? !1 : { cause: t };
  }
}
function ee(e, n) {
  return Object.assign(
    Error(
      "EEXIST: name already taken (exclusive create)",
      typeof n === "object" ? { cause: n.cause } : void 0,
    ),
    { code: "EEXIST", syscall: "lstat", path: e },
  );
}
async function he(e, n, t) {
  for (let r = 1; ; r++) {
    let a = gI(e),
      i = await Je(a, n);
    if (i !== !1) {
      if (r < J) continue;
      throw ee(a, i);
    }
    try {
      return await t(a);
    } catch (o) {
      if (b(o) === "EEXIST" && r < J) continue;
      throw o;
    }
  }
}
async function yU(e, n, t, r = "linux") {
  return he(e, r, async (a) => {
    try {
      return (await Le(a, n, { encoding: "utf8", mode: t, flag: "wx" }), a);
    } catch (i) {
      if (b(i) !== "EEXIST") await x(a).catch(() => {});
      throw i;
    }
  });
}
var Ve = { exclusive: !0, exactMode: !1, nonBlocking: !0 };
async function e2a(e, n, t = "linux") {
  return he(n, t, async (r) => {
    try {
      return (await C_e(e, r, Ve), r);
    } catch (a) {
      if (b(a) !== "EEXIST") await x(r).catch(() => {});
      throw a;
    }
  });
}
async function Tt(e, n, t = "linux") {
  return he(e, t, async (r) => ({
    fh: await W(r, t === "win32" ? "wx" : c.O_WRONLY | c.O_CREAT | c.O_EXCL, n),
    tmp: r,
  }));
}
async function RV(e, n, t, r = "linux") {
  await aP(e, r), await Le(e, n, { encoding: "utf8", mode: t, flag: "wx" });
}
async function t2a(e, n, t = "linux") {
  await aP(n, t), await C_e(e, n, Ve);
}
async function aP(e, n = "linux") {
  let t = await Je(e, n);
  if (t === !0) throw ee(e, t);
  if (t !== !1) throw t.cause;
}
function we(e) {
  if (Ce(e) && !e.startsWith("/proc/")) de.add(e);
}
function Rss(e) {
  de.delete(e), q.delete(e);
}
function je(e, n, t, r) {
  if (b(e) !== "EBUSY" || T(n) !== T(t) || de.has(t)) return !1;
  if (r) return (we(t), !1);
  return !0;
}
function Ge(e, n) {
  return e
    .split(`
`)
    .some((t) => wUe(t.split(" ")[1] ?? "") === n);
}
async function n2a(e, n, t, r) {
  if (!je(e, n, t, r)) return !1;
  try {
    if ((await Ae.statfs(T(t))).type !== Be) return !1;
  } catch {
    return !1;
  }
  let a = !1;
  try {
    let i = await W(De, c.O_RDONLY | Ho);
    try {
      let o = Buffer.allocUnsafe(Ye),
        s = 0;
      while (s < o.length) {
        let { bytesRead: u } = await i.read(o, s, o.length - s, null);
        if (u === 0) break;
        s += u;
      }
      let f = le(await wt(T(t)), ce(t));
      a = Ge(o.toString("utf8", 0, s), f);
    } finally {
      await i.close();
    }
  } catch {}
  if (a) return (we(t), !1);
  return (await x(n).catch(() => {}), await G(Ue), !0);
}
async function Po(e, n, t, r) {
  return ox(e, n, { mode: t, renameFn: r });
}
function ox(e, n, t) {
  return ie(e, n, t, !1);
}
async function ie(e, n, t, r) {
  let {
      mode: a,
      createMode: i,
      exactMode: o,
      flush: s,
      flushForgivesEbadf: f,
      followSymlinks: u,
      inPlaceOnTempCreateRefused: k,
      stagingDir: g,
      renameFn: P,
      beforePublish: S,
    } = t,
    F = t.refuseLinks === !0 && u !== !0,
    C = F && !1,
    N = a ?? i,
    Y = () => {
      if (S !== void 0 && !S()) throw new jFn(e);
    },
    H = await Nt(e, g),
    I = u === !0 ? 0 : c.O_NOFOLLOW,
    y,
    B = !1,
    te = !1,
    me = async (w) => {
      let l = await Xe(e, u === !0),
        m = l.kind === "snapshot" && !F ? l : void 0,
        p = l.kind === "snapshot" && F ? l : void 0;
      if (C && l.kind === "unavailable" && l.screened !== void 0)
        throw l.screened.kind === "failed" ? l.screened.error : re(e);
      Y();
      let d = await W(e, c.O_WRONLY | c.O_CREAT | I | ETe, o ?? N),
        h;
      try {
        h = await d.stat({ bigint: !0 });
      } catch (O) {
        throw (await d.close().catch(() => {}), (B = w !== void 0), R(O, w, "untouched"));
      }
      let M = h.isCharacterDevice();
      if (!h.isFile() && !M)
        throw (
          await d.close().catch(() => {}),
          Object.assign(Error("refusing the in-place arm on a non-regular target"), {
            code: "ENXIO",
            path: e,
          })
        );
      if (!M && h.nlink > 1n && (F || Tss()))
        throw (await d.close().catch(() => {}), fe(e, Number(h.nlink)));
      if (S !== void 0 && !S()) {
        if ((await d.close().catch(() => {}), l.kind === "absent" && h.size === 0n && !M))
          await x(e).catch(() => {});
        throw new jFn(e);
      }
      if (F && (!M || C)) {
        let O = await Te(e, h);
        if (O !== void 0) throw (await d.close().catch(() => {}), O);
      }
      let X = !1;
      try {
        if (!M) await d.truncate(0), (X = !0);
        await d.writeFile(n, { encoding: "utf8" });
        let O = M ? void 0 : (o ?? (l.kind !== "absent" ? a : void 0));
        if (O !== void 0) await d.chmod(O).catch(() => {});
        if (s === !0) await ke(d, f === !0);
        await d.close();
      } catch (O) {
        let ge = X && (await Fui(e, h, n, O)),
          et =
            X &&
            !ge &&
            p?.ino !== void 0 &&
            p.ino === h.ino &&
            (await Te(e, h)) === void 0 &&
            (await bt(d, p.bytes, p.mode)) &&
            (await d.close().then(
              () => !0,
              () => !1,
            ));
        if ((await d.close().catch(() => {}), !X)) throw ((B = w !== void 0), R(O, w, "untouched"));
        if (((B = w !== void 0), ge)) throw R(O, w, "replaced");
        let tt =
          et || (m !== void 0 && (await Ot(e, m, u === !0)))
            ? "restored"
            : (await x(e).then(
                  () => !0,
                  (nt) => b(nt) === "ENOENT",
                ))
              ? "removed"
              : "partial";
        throw R(O, w, tt);
      }
      let pe = w ?? y;
      if (pe !== void 0) await x(pe).catch(() => {});
    };
  try {
    try {
      if (o !== void 0 || s === !0) {
        let l = await Tt(H, o ?? N),
          m = l.fh;
        y = l.tmp;
        let p = !1,
          d;
        try {
          if ((await m.writeFile(n, { encoding: "utf8" }), o !== void 0))
            try {
              await m.chmod(o);
            } catch (h) {
              if (!x_e(h)) throw h;
            }
          if (s === !0) await ke(m, f === !0);
        } catch (h) {
          (p = !0), (d = h);
        }
        if (!p) te = !0;
        try {
          await m.close();
        } catch (h) {
          if (!p) throw ((B = !0), R(h, y, "untouched"));
        }
        if (p) throw d;
      } else (y = await yU(H, n, N)), (te = !0);
    } catch (l) {
      if (k !== !0) throw l;
      if (te) throw l;
      if (!Ipo(b(l), e)) throw l;
      if (
        !(await mt(e).then(
          () => !0,
          () => !1,
        ))
      )
        throw l;
      await me(void 0);
      return;
    }
    if (y === void 0) throw Error("staging block exited without a staging file");
    let w = y;
    try {
      let l = P ?? z;
      await Jza(w, e, (m, p) => (Y(), l(m, p))), Rss(e);
    } catch (l) {
      let m = b(l),
        p = Ess(w, e, g);
      if (p && m === "EXDEV" && t.sandboxMayBeOn === !1) {
        await x(w).catch(() => {}), (y = void 0), await ie(e, n, { ...t, stagingDir: void 0 }, r);
        return;
      }
      let d = k === !0 && p && Ipo(m, e);
      if (m === void 0 || !(gU.has(m) || d || (r && !Css.has(m)))) throw l;
      if (await n2a(l, w, e, r)) {
        (y = void 0), await ie(e, n, t, !0);
        return;
      }
      await me(w);
    }
  } catch (w) {
    if (y !== void 0 && !B) await x(y).catch(() => {});
    throw w;
  }
}
function V(e) {
  try {
    ve(e);
  } catch {}
}
function o2a(e, n, t, r) {
  if (!je(e, n, t, r)) return !1;
  try {
    if (Fe.statfsSync(T(t)).type !== Be) return !1;
  } catch {
    return !1;
  }
  let a = !1;
  try {
    let i = j(De, c.O_RDONLY | Ho);
    try {
      let o = Buffer.allocUnsafe(Ye),
        s = 0;
      while (s < o.length) {
        let u = dt(i, o, s, o.length - s, null);
        if (u === 0) break;
        s += u;
      }
      let f = le(ht(T(t)), ce(t));
      a = Ge(o.toString("utf8", 0, s), f);
    } finally {
      _(i);
    }
  } catch {}
  if (a) return (we(t), !1);
  return (V(n), dut(Ue), !0);
}
function ze(e) {
  if (!$e(e, !0)) return { kind: "unavailable" };
  let n;
  try {
    n = j(e, c.O_RDONLY | c.O_NOFOLLOW | ETe);
  } catch (t) {
    return b(t) === "ENOENT" ? { kind: "absent" } : { kind: "unavailable" };
  }
  try {
    let t = oe(n);
    if (!t.isFile() || t.size > BFn) return { kind: "unavailable" };
    return { kind: "snapshot", bytes: new Uint8Array(ut(n)), mode: t.mode & 4095 };
  } catch {
    return { kind: "unavailable" };
  } finally {
    try {
      _(n);
    } catch {}
  }
}
function Rt(e, n) {
  if (!$e(e, !0)) return !1;
  let t;
  try {
    t = j(e, c.O_WRONLY | c.O_CREAT | c.O_TRUNC | c.O_NOFOLLOW | ETe, n.mode);
  } catch {
    return !1;
  }
  let r = !1;
  try {
    if (!oe(t).isFile()) return ((r = !0), _(t), !1);
    ae(t, n.bytes);
    try {
      xe(t, n.mode);
    } catch {}
    return ((r = !0), _(t), !0);
  } catch {
    if (!r)
      try {
        _(t);
      } catch {}
    return !1;
  }
}
function Qe(e, n) {
  if (n !== "win32") return !1;
  try {
    return (D(e), !0);
  } catch (t) {
    return b(t) === "ENOENT" ? !1 : { cause: t };
  }
}
function Dxd(e, n = "linux") {
  let t = Qe(e, n);
  if (t === !0) throw ee(e, t);
  if (t !== !1) throw t.cause;
}
function kt(e, n, t, r = "linux") {
  for (let a = 1; ; a++) {
    let i = gI(e),
      o = Qe(i, r);
    if (o !== !1) {
      if (a < J) continue;
      throw ee(i, o);
    }
    try {
      return (ae(i, n, { encoding: "utf8", mode: t, flag: "wx" }), i);
    } catch (s) {
      if (b(s) === "EEXIST") {
        if (a < J) continue;
        throw s;
      }
      throw (V(i), s);
    }
  }
}
function fX(e, n, t, r) {
  Ze(e, n, t, r, !1);
}
function Ze(e, n, t, r, a) {
  let i = !1,
    o;
  try {
    o = kt(e, n, t);
    try {
      Qza(o, e, r), Rss(e);
    } catch (s) {
      let f = b(s);
      if (f === void 0 || !(gU.has(f) || (a && !Css.has(f)))) throw s;
      if (o2a(s, o, e, a)) {
        (o = void 0), Ze(e, n, t, r, !0);
        return;
      }
      let u = ze(e),
        k = u.kind === "snapshot" ? u : void 0,
        g = j(e, c.O_WRONLY | c.O_CREAT | c.O_NOFOLLOW | ETe, t),
        P = !1,
        S;
      {
        try {
          S = oe(g, { bigint: !0 });
        } catch (N) {
          try {
            _(g);
          } catch {}
          throw ((i = !0), R(N, o, "untouched"));
        }
        if (((P = S.isCharacterDevice()), !S.isFile() && !P)) {
          try {
            _(g);
          } catch {}
          throw Object.assign(Error("refusing the in-place arm on a non-regular target"), {
            code: "ENXIO",
            path: e,
          });
        }
        if (!P && S.nlink > 1n && Tss()) {
          try {
            _(g);
          } catch {}
          throw fe(e, Number(S.nlink));
        }
      }
      let F = !1,
        C = !1;
      try {
        if (!P) ft(g, 0), (C = !0);
        if ((ae(g, n, { encoding: "utf8" }), t !== void 0 && u.kind !== "absent" && !P))
          try {
            xe(g, t);
          } catch {}
        (F = !0), _(g);
      } catch (N) {
        let Y = C && $ui(e, S, n, N);
        if (!F)
          try {
            _(g);
          } catch {}
        if (!C) throw ((i = !0), R(N, o, "untouched"));
        if (((i = !0), Y)) throw R(N, o, "replaced");
        let H = k !== void 0 && Rt(e, k),
          I = "partial";
        if (H) I = "restored";
        else
          try {
            ve(e), (I = "removed");
          } catch (y) {
            I = b(y) === "ENOENT" ? "removed" : "partial";
          }
        throw R(N, o, I);
      }
      V(o);
    }
  } catch (s) {
    if (o !== void 0 && !i) V(o);
    throw s;
  }
}
export {
  Ho,
  iP,
  dA,
  C_e,
  Lui,
  CV,
  YZ,
  Pxd,
  Hui,
  Oxd,
  Ixd,
  wUe,
  lut,
  DH,
  gU,
  Ipo,
  Ess,
  Tss,
  Xza,
  I6,
  gI,
  jD,
  Ass,
  QAt,
  dut,
  bT,
  Pa,
  R_e,
  Jza,
  Mxd,
  Qza,
  Zza,
  Css,
  BFn,
  ETe,
  Nui,
  Fui,
  $ui,
  x_e,
  jFn,
  yU,
  e2a,
  RV,
  t2a,
  aP,
  Rss,
  n2a,
  Po,
  ox,
  o2a,
  Dxd,
  fX,
};
