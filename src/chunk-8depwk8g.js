// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-8q86f8bc.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import { SI } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import { bT } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Eqo } from "/$bunfs/root/chunk-wy9pj4p7.js";
import { Mx, koo, v6r, z8e, P3, TB, d9s, voo, oat, ten, Nka } from "/$bunfs/root/chunk-k1cwppz1.js";
import { Hka, kqo } from "/$bunfs/root/chunk-jevfesmq.js";
import { c$t } from "/$bunfs/root/chunk-tebcn70n.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import { constants as P } from "fs";
var x = Mx.FILE_LIST_DIRECTORY | Mx.FILE_TRAVERSE | Mx.FILE_READ_ATTRIBUTES | Mx.SYNCHRONIZE,
  oe = Mx.FILE_TRAVERSE | Mx.FILE_READ_ATTRIBUTES | Mx.SYNCHRONIZE,
  H = P3.FILE_DIRECTORY_FILE | P3.FILE_OPEN_REPARSE_POINT | P3.FILE_SYNCHRONOUS_IO_NONALERT,
  D = P3.FILE_OPEN_REPARSE_POINT | P3.FILE_SYNCHRONOUS_IO_NONALERT,
  ae = 4096,
  ce = 4194304,
  le = new Set([2147483693, 3221226763]);
function Q(s) {
  return (s & ce) !== 0 || ((s & ae) !== 0 && (s & TB.REPARSE_POINT) !== 0);
}
var Ee = /[. ]+$/,
  C = Mx.FILE_READ_ATTRIBUTES | Mx.SYNCHRONIZE,
  F = 1048576,
  ee = 262144,
  de = P.O_WRONLY | P.O_RDWR | P.O_APPEND | P.O_TRUNC,
  ue = (P.O_NOFOLLOW ?? 0) | (P.O_NONBLOCK ?? 0),
  ne = 116444736000000000n;
function Ne(s) {
  switch (s) {
    case "EBADF":
      return Error("the file is closed");
    case "EEXIST":
      return Error("the name is taken");
    case "EINVAL":
      return Error(
        "write(): offset, length and position must be whole numbers of at least 0, and offset plus length must not pass the end of the buffer",
      );
    case "WORKING_NAME_NOT_PLAIN":
      return Error("not a plain file name here");
    case "WORKING_FILE_HELD":
      return Error("another program holds the file");
    case "ELOOP":
      return Error("a link stands at the name");
    case "EISDIR":
      return Error("a directory stands at the name");
    case "ENOTDIR":
      return Error("a link stands where a directory should be");
    case "WORKING_ROOT_NOT_CANONICAL":
      return Error("tree anchor root is not a canonical path");
    case "WORKING_FILE_NOT_SERVED":
      return Error(
        "this file is stored through a Windows storage feature (cloud sync, deduplication) and could not be reopened to read its real contents; it is skipped this round",
      );
    case "WORKING_FILE_OFFLINE":
      return Error(
        "this file is online-only (its data is not on this machine); it is not downloaded, so it is skipped this round",
      );
  }
}
function m(s) {
  let e = Ne(s);
  return ((e.code = s), e);
}
function S(s, e = !1) {
  if (
    s === "" ||
    s === "." ||
    s === ".." ||
    /[\\/:*?"<>|\x00-\x1f]/.test(s) ||
    Ee.test(s) ||
    SI(s) ||
    Hka(s) ||
    (!e && kqo(s))
  )
    throw m("WORKING_NAME_NOT_PLAIN");
  return s;
}
function B(s) {
  return (s - ne) * 100n;
}
function W(s) {
  return BigInt(Math.round(s * 1e6)) * 10n + ne;
}
function Ie(s, e, E, T) {
  let R = (e.attributes & TB.REPARSE_POINT) !== 0 && voo(e.reparseTag),
    O = !R && (e.attributes & TB.DIRECTORY) !== 0,
    _ = R ? 0o120000n : O ? 0o040000n : 0o100000n,
    y = (e.attributes & TB.READONLY) !== 0 ? 0o444n : 0o666n,
    h = (p) => p / 1000000n,
    L = (p) => new Date(Number(p / 1000000n));
  return {
    dev: s,
    ino: e.ino,
    mode: _ | y,
    nlink: e.nlink,
    uid: 0n,
    gid: 0n,
    rdev: 0n,
    size: O ? 0n : e.size,
    blksize: 4096n,
    blocks: T / 512n,
    atimeMs: h(E.atimeNs),
    mtimeMs: h(e.mtimeNs),
    ctimeMs: h(e.ctimeNs),
    birthtimeMs: h(E.birthtimeNs),
    atimeNs: E.atimeNs,
    mtimeNs: e.mtimeNs,
    ctimeNs: e.ctimeNs,
    birthtimeNs: E.birthtimeNs,
    atime: L(E.atimeNs),
    mtime: L(e.mtimeNs),
    ctime: L(e.ctimeNs),
    birthtime: L(E.birthtimeNs),
    isFile: () => !R && !O,
    isDirectory: () => O,
    isSymbolicLink: () => R,
    isBlockDevice: () => !1,
    isCharacterDevice: () => !1,
    isFIFO: () => !1,
    isSocket: () => !1,
  };
}
function me(s) {
  let e = (E) => Number(E);
  return {
    dev: e(s.dev),
    ino: e(s.ino),
    mode: e(s.mode),
    nlink: e(s.nlink),
    uid: 0,
    gid: 0,
    rdev: 0,
    size: e(s.size),
    blksize: e(s.blksize),
    blocks: e(s.blocks),
    atimeMs: e(s.atimeNs) / 1e6,
    mtimeMs: e(s.mtimeNs) / 1e6,
    ctimeMs: e(s.ctimeNs) / 1e6,
    birthtimeMs: e(s.birthtimeNs) / 1e6,
    atime: s.atime,
    mtime: s.mtime,
    ctime: s.ctime,
    birthtime: s.birthtime,
    isFile: () => s.isFile(),
    isDirectory: () => s.isDirectory(),
    isSymbolicLink: () => s.isSymbolicLink(),
    isBlockDevice: () => !1,
    isCharacterDevice: () => !1,
    isFIFO: () => !1,
    isSocket: () => !1,
  };
}
function A(s, e) {
  let E = s.queryInformation(e),
    T = (E.attributes & TB.REPARSE_POINT) !== 0 ? s.queryAttributeTag(e).reparseTag : 0,
    R = s.queryId(e),
    O = s.queryVolume(e),
    _ = {
      dev32: BigInt(O.serialNumber),
      dev64: R?.volumeSerialNumber ?? null,
      ino: E.indexNumber,
      size: E.size,
      nlink: BigInt(E.numberOfLinks),
      mtimeNs: B(E.lastWriteTime),
      ctimeNs: B(E.changeTime),
      attributes: E.attributes,
      reparseTag: T,
    },
    y = { atimeNs: B(E.lastAccessTime), birthtimeNs: B(E.creationTime) };
  return {
    ..._,
    stats: (h) =>
      Ie(h === "serial64" && _.dev64 !== null ? _.dev64 : _.dev32, _, y, E.allocationSize),
  };
}
function w(s) {
  return (s.attributes & TB.REPARSE_POINT) !== 0 && voo(s.reparseTag);
}
function U(s, e) {
  let E = s.queryAttributes(e);
  return (E & TB.REPARSE_POINT) !== 0 ? s.queryAttributeTag(e) : { attributes: E, reparseTag: 0 };
}
function Oe(s, e) {
  let E = (R) => R !== null && e.ino !== 0n && e.dev === R && c$t(e.ino, s.ino),
    T = E(s.dev32) ? "serial32" : E(s.dev64) ? "serial64" : null;
  return (
    t(
      `anchor (win32): identity bridge ${T ?? "none"} \u2014 bun dev=${e.dev} ino=${e.ino}; nt serial32=${s.dev32} serial64=${s.dev64 ?? "n/a"} index=${s.ino}`,
    ),
    T
  );
}
function te(s) {
  return (
    /^\\\\\?\\UNC\\/i.test(s) ||
    (s.startsWith("\\\\") && !s.startsWith("\\\\?\\") && !s.startsWith("\\\\.\\"))
  );
}
async function pe(s, e, E) {
  let { fs: T } = s,
    { realRoot: R } = E;
  if (te(R))
    return (
      t("anchor (win32): the root is on a network share: no anchored backend here"),
      { unanchored: "remote_volume" }
    );
  let O = 0,
    _;
  try {
    if (
      ((O = e.open(0, ten(R), { access: x, disposition: z8e.FILE_OPEN, options: H })),
      (e.queryDevice(O).characteristics & d9s) !== 0)
    )
      return (
        e.close(O),
        t("anchor (win32): the root is on a remote volume: no anchored backend here"),
        { unanchored: "remote_volume" }
      );
    let n = A(e, O);
    if (w(n)) throw m("ELOOP");
    if ((await Eqo(s, E)) !== R) throw m("WORKING_ROOT_NOT_CANONICAL");
    let r = Oe(n, await T.lstat(R, { bigint: !0 }));
    if (r === null) return (e.close(O), { unanchored: "unstable_identity" });
    _ = r;
  } catch (n) {
    if (O !== 0) e.close(O);
    let r = b(n);
    if (
      r === "ENOENT" ||
      r === "ENOTDIR" ||
      r === "ELOOP" ||
      r === "EPERM" ||
      r === "WORKING_ROOT_NOT_CANONICAL" ||
      r === "EBUSY" ||
      r === "EMFILE" ||
      r === "ENFILE" ||
      r === "ENOMEM" ||
      r === "EAGAIN" ||
      r === "ETIMEDOUT" ||
      r === "EIO"
    )
      throw n;
    return (
      t(
        `anchor (win32): bring-up failed (${r ?? "no code"}, status 0x${(oat(n) ?? 0).toString(16)}): no anchored backend here`,
        { level: "warn" },
      ),
      { unanchored: "bring_up_failed" }
    );
  }
  let y = (n, r, o, a, c = !1) =>
      e.open(n, S(r, c), { access: o, disposition: z8e.FILE_OPEN, options: a }),
    h = async (n, r, o, a, c) => {
      let u = y(n, r, o, a);
      try {
        return await c(u);
      } finally {
        e.close(u);
      }
    },
    L = (n, r) => h(n, r, C, D, (o) => A(e, o).stats(_)),
    p = async (n, r, o) => {
      if ((o & ~ue & de) !== 0) throw Error("anchored open never writes on this backend");
      let a = K(n, r, D, !1);
      try {
        let c = U(e, a);
        if (w(c)) throw m("ELOOP");
        if ((c.attributes & TB.DIRECTORY) !== 0) throw m("EISDIR");
        if (Q(c.attributes)) throw m("WORKING_FILE_OFFLINE");
        if ((c.attributes & TB.REPARSE_POINT) === 0) return V(a);
      } catch (c) {
        throw (e.close(a), c);
      }
      return V(ie(n, r, a));
    },
    K = (n, r, o, a) => {
      let c = (u) =>
        e.open(n, S(r), { access: u, disposition: z8e.FILE_OPEN, options: o, dontReparse: a });
      try {
        return c(koo | Mx.FILE_WRITE_ATTRIBUTES);
      } catch (u) {
        let I = b(u);
        if (I !== "EPERM" && I !== "EROFS") throw u;
        return c(koo);
      }
    },
    ie = (n, r, o) => {
      try {
        let a;
        try {
          a = K(n, r, P3.FILE_SYNCHRONOUS_IO_NONALERT, !0);
        } catch (c) {
          if (le.has(oat(c) ?? 0))
            throw (
              t(
                `anchor (win32): a filter-served file's second open met a link refusal (status 0x${(oat(c) ?? 0).toString(16)}); reported as a link`,
              ),
              c
            );
          throw (
            t(
              `anchor (win32): a filter-served file could not be reopened for its bytes (${b(c) ?? "no code"}, status 0x${(oat(c) ?? 0).toString(16)}); unreadable this round`,
            ),
            m("WORKING_FILE_NOT_SERVED")
          );
        }
        try {
          let c = e.queryInformation(a);
          if (Q(c.attributes)) throw m("WORKING_FILE_OFFLINE");
          if (
            c.indexNumber !== e.queryInformation(o).indexNumber ||
            e.queryVolume(a).serialNumber !== e.queryVolume(o).serialNumber
          )
            throw (
              t(
                "anchor (win32): a filter-served file reopened as another file; unreadable this round",
              ),
              m("WORKING_FILE_NOT_SERVED")
            );
          return a;
        } catch (c) {
          throw (e.close(a), c);
        }
      } finally {
        e.close(o);
      }
    },
    V = (n) => {
      let r = !1,
        o = () => {
          if (r) throw m("EBADF");
          return n;
        },
        a = () => A(e, o()).stats(_);
      async function c(d) {
        return d?.bigint === !0 ? a() : me(a());
      }
      let u = (d, l) => e.read(o(), d, BigInt(l));
      async function* I() {
        for (let d = 0; ; ) {
          let l = Buffer.allocUnsafe(ee),
            N = u(l, d);
          if (N === 0) return;
          (d += N), yield l.subarray(0, N), await new Promise((f) => setImmediate(f));
        }
      }
      return {
        stat: c,
        read: async (d, l, N, f) => {
          let k = u(d.subarray(l, l + Math.min(N, ee)), f);
          return (await new Promise((g) => setImmediate(g)), { bytesRead: k });
        },
        readFile: async () => {
          let d = [];
          for await (let l of I()) d.push(l);
          return Buffer.concat(d);
        },
        createReadStream: () => I(),
        chmod: async (d) => {
          let l = e.queryAttributes(o()),
            N = (d & 128) === 0 ? l | TB.READONLY : l & ~TB.READONLY;
          if (N !== l) e.setAttributes(o(), N === 0 ? TB.NORMAL : N);
        },
        utimes: async (d, l) => e.setTimes(o(), W(d), W(l)),
        close: async () => {
          if (!r) (r = !0), e.close(n);
        },
      };
    },
    q = async (n) => {
      try {
        await n();
      } catch (r) {
        throw b(r) === "EBUSY" ? Object.assign(m("WORKING_FILE_HELD"), { cause: r }) : r;
      }
    },
    G = (n) =>
      q(async () => {
        await bT(n);
      }),
    Y = Mx.DELETE | Mx.FILE_WRITE_ATTRIBUTES | C,
    z = (n) => {
      try {
        return A(e, n).stats(_);
      } catch (r) {
        return (
          re(
            "a new file's stat could not be read through its handle, so the folder check goes on without it",
            r,
          ),
          null
        );
      }
    },
    v = (n, r, o, a, c, u) =>
      (c ? q : G)(() =>
        h(n, r, u === void 0 ? Mx.DELETE | C : Y, D, async (I) => {
          e.renameByHandle(I, o, S(a), c);
          try {
            if ((await u?.(z(I))) === !0) e.deleteByHandle(I);
          } catch (d) {
            re(
              "a renamed file could not be removed through its handle after its folder failed the check, so it stays at its new name",
              d,
            );
          }
        }),
      ),
    Z = (n, r, o, a) =>
      G(() =>
        h(n, r, Mx.FILE_WRITE_ATTRIBUTES | Mx.SYNCHRONIZE, D, (c) => e.linkByHandle(c, o, S(a))),
      ),
    X = (n, r) =>
      G(() =>
        h(n, r, Y, D, (o) => {
          let a = U(e, o);
          if ((a.attributes & TB.DIRECTORY) !== 0 && !w(a)) throw m("EISDIR");
          e.deleteByHandle(o);
        }),
      ),
    j = (n, r, o, a = !1) => {
      let c = y(n, r, o, H, a);
      try {
        if (w(U(e, c))) throw m("ENOTDIR");
        return c;
      } catch (u) {
        throw (e.close(c), u);
      }
    },
    J = {
      openDir: async (n, r, o) => j(n, r, x, o),
      openDirToPass: async (n, r, o) => j(n, r, oe, o),
      mkdir: async (n, r) => {
        e.close(
          e.open(n, S(r), {
            access: C,
            disposition: z8e.FILE_CREATE,
            options: H,
            attributes: TB.NORMAL,
          }),
        );
      },
      closeDir: async (n) => e.close(n),
      create: async (n, r, o, a, c, u, I, d) => {
        let l = e.open(n, S(r), {
          access: v6r | Mx.FILE_READ_ATTRIBUTES | Mx.DELETE,
          disposition: z8e.FILE_CREATE,
          options:
            P3.FILE_NON_DIRECTORY_FILE |
            P3.FILE_OPEN_REPARSE_POINT |
            P3.FILE_SYNCHRONOUS_IO_NONALERT |
            (u ? P3.FILE_WRITE_THROUGH : 0),
          attributes: (c & 128) === 0 ? TB.READONLY : TB.NORMAL,
        });
        try {
          for (let N = 0; N < a.length; N += F)
            if ((e.write(l, a.subarray(N, N + F), BigInt(N)), N + F < a.length))
              await new Promise((f) => setImmediate(f));
          await d?.(z(l));
        } catch (N) {
          try {
            e.deleteByHandle(l);
          } catch {}
          throw (e.close(l), N);
        }
        e.close(l);
      },
      createAndOpen: async (n, r, o, a) => {
        let c = e.open(n, S(r), {
            access: v6r | Mx.FILE_READ_ATTRIBUTES,
            disposition: z8e.FILE_CREATE,
            options:
              P3.FILE_NON_DIRECTORY_FILE |
              P3.FILE_OPEN_REPARSE_POINT |
              P3.FILE_SYNCHRONOUS_IO_NONALERT |
              P3.FILE_WRITE_THROUGH,
            attributes: (a & 128) === 0 ? TB.READONLY : TB.NORMAL,
          }),
          u = !1,
          I = () => {
            if (u) throw m("EBADF");
            return c;
          };
        return {
          stat: async () => A(e, I()).stats(_),
          writeFile: async (d) => {
            for (let l = 0; l < d.length; l += F)
              e.write(I(), d.subarray(l, l + F), BigInt(l)),
                await new Promise((N) => setImmediate(N));
          },
          write: async (d, l, N, f) => {
            if (![l, N, f].every((g) => Number.isSafeInteger(g) && g >= 0) || l + N > d.length)
              throw m("EINVAL");
            let k = d.subarray(l, l + Math.min(N, F));
            return (
              e.write(I(), k, BigInt(f)),
              await new Promise((g) => setImmediate(g)),
              { bytesWritten: k.length }
            );
          },
          utimes: async (d, l) => e.setTimes(I(), W(d), W(l)),
          sync: async () => {},
          close: async () => {
            if (!u) (u = !0), e.close(c);
          },
        };
      },
      link: Z,
      rename: (n, r, o, a) => v(n, r, o, a, !0),
      renameNoReplace: (n, r, o, a, c) => v(n, r, o, a, !1, c),
      symlink: async (n, r, o) => {
        Nka(n);
        let a;
        try {
          a = e.open(r, S(o), {
            access: v6r | Mx.FILE_READ_ATTRIBUTES | Mx.DELETE,
            disposition: z8e.FILE_CREATE,
            options:
              P3.FILE_NON_DIRECTORY_FILE |
              P3.FILE_OPEN_REPARSE_POINT |
              P3.FILE_SYNCHRONOUS_IO_NONALERT,
            attributes: TB.NORMAL,
          });
        } catch (c) {
          throw b(c) === "EISDIR" ? m("EEXIST") : c;
        }
        try {
          e.setSymlink(a, n);
        } catch (c) {
          try {
            e.deleteByHandle(a);
          } catch {}
          throw (e.close(a), c);
        }
        e.close(a);
      },
      readlink: (n, r) => h(n, r, C, D, (o) => e.readSymlink(o)),
      unlink: X,
      rmdir: (n, r) =>
        h(n, r, Y, H, (o) => {
          if (w(U(e, o))) throw m("ENOTDIR");
          e.deleteByHandle(o);
        }),
      list: async (n, r) => e.listDirectory(n, r),
      lstat: L,
      open: (n, r, o, a) => p(n, r, a),
      hold: async (n) => {
        let r = await T.realpath(n).catch(() => null),
          o = r !== null && /^[a-zA-Z]:$/.test(r) ? `${r}\\` : r;
        if (o === null || te(o)) return null;
        let a;
        try {
          a = e.open(0, ten(o), { access: x, disposition: z8e.FILE_OPEN, options: H });
        } catch {
          return null;
        }
        try {
          if ((e.queryDevice(a).characteristics & d9s) !== 0) return (e.close(a), null);
          let [c, u] = await Promise.all([A(e, a), T.lstat(o, { bigint: !0 })]),
            I = c.stats(_);
          if (
            w(c) ||
            !I.isDirectory() ||
            !u.isDirectory() ||
            I.ino === 0n ||
            I.dev !== u.dev ||
            !c$t(I.ino, u.ino)
          )
            return (e.close(a), null);
        } catch {
          return (e.close(a), null);
        }
        return J.holdOpenedDir(a, o);
      },
      getHeldDir: (n) => n.dir,
      holdOpenedDir: (n, r) => {
        let o = !1;
        return {
          realPath: r,
          dir: n,
          stat: async () => A(e, n).stats(_),
          close: async () => {
            if (!o) (o = !0), e.close(n);
          },
        };
      },
      renameOut: (n, r, o, a) => v(n, r, o.dir, a, !0),
      renameIn: (n, r, o, a) => v(n.dir, r, o, a, !0),
      linkIn: (n, r, o, a) => Z(n.dir, r, o, a),
      renameInNoReplace: (n, r, o, a, c) => v(n.dir, r, o, a, !1, c),
      statIn: (n, r) => L(n.dir, r),
      openIn: (n, r, o) => p(n.dir, r, o),
      unlinkIn: (n, r) => X(n.dir, r),
    },
    M = !1,
    se = {
      stat: async () => {
        if (M) throw m("EBADF");
        return A(e, O).stats(_);
      },
      close: async () => {
        if (!M) (M = !0), e.close(O);
      },
    };
  return (t("anchor (win32): held-handle backend up"), { root: se, held: O, ops: J });
}
function re(s, e) {
  let E = oat(e);
  if (E === void 0) {
    i(e);
    return;
  }
  t(`anchor (win32): ${s} (${b(e) ?? "no code"}, status 0x${E.toString(16)})`);
}
export { pe as openWin32Backend };
