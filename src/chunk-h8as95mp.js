// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { WH } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Ni } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Ho } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { $Y } from "/$bunfs/root/chunk-km97xqf9.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { close as z, constants as a, fstat as W, read as j, write as G } from "fs";
import { lstat as F, mkdir as J, open as P } from "fs/promises";
import { basename as Q, dirname as V, join as _ } from "path";
import { promisify as k } from "util";
var Lyi = "tengu_moonlit_locket",
  H = 1048576;
async function q9a(t, w) {
  let p = _(t, "info"),
    h = _(p, "exclude"),
    l = X(Lyi, { safe: !0 }),
    m = E() === "windows",
    g,
    s,
    y,
    r;
  try {
    let A = a.O_RDWR | a.O_APPEND | $Y() | Ho,
      C = m || !l ? void 0 : globalThis.Bun?.ant?.posixFsAt,
      d =
        typeof C?.openat === "function" &&
        typeof C.mkdirat === "function" &&
        typeof C.lstatat === "function"
          ? C
          : void 0,
      B = a.O_RDONLY | a.O_DIRECTORY | $Y() | Ho,
      f,
      O = [a.O_CREAT];
    if (d !== void 0) {
      try {
        g = await P(t, B);
      } catch (e) {
        let n = b(e);
        if (n === "ELOOP" || n === "ENOTDIR")
          return { kind: "skipped", reason: "the git folder is a link or not a folder" };
        throw e;
      }
      try {
        d.mkdirat(g.fd, "info");
      } catch (e) {
        if (b(e) !== "EEXIST") throw e;
      }
      try {
        s = d.openat(g.fd, "info", B);
      } catch (e) {
        let n = b(e);
        if (n === "ELOOP" || n === "ENOTDIR")
          return { kind: "skipped", reason: "its parent folder is a link or not a folder" };
        throw e;
      }
    } else {
      let e = null;
      if (l && m) {
        let [n, u] = await Promise.all([WH(t), WH(V(t))]);
        if (u === null || !Y(n, _(u, Q(t))))
          return { kind: "skipped", reason: "the git folder is a link or could not be resolved" };
        e = n;
      }
      if (
        (await J(p).catch((n) => {
          if (b(n) !== "EEXIST") throw n;
        }),
        (f = await F(p, { bigint: !0 })),
        !f.isDirectory() || (e !== null && !Y(await WH(p), _(e, "info"))))
      )
        return { kind: "skipped", reason: "its parent folder is a link or not a folder" };
      if (l && Ni(f.ino))
        return {
          kind: "skipped",
          reason:
            "this drive gives folders no file id, so Claude Code cannot confirm afterwards that the info folder was not swapped",
        };
      try {
        let n = await F(h);
        if (!n.isFile())
          return {
            kind: "skipped",
            reason: n.isSymbolicLink() ? "it is a symlink" : "it is not a regular file",
          };
        O = [0];
      } catch (n) {
        if (!q(n))
          return {
            kind: "skipped",
            reason: `Claude Code could not check it (${b(n) ?? String(n)})`,
          };
        O = [a.O_CREAT | a.O_EXCL, 0];
      }
    }
    for (let [e, n] of O.entries())
      try {
        if (d !== void 0 && s !== void 0) r = d.openat(s, "exclude", A | n, 420);
        else (y = await P(h, A | n, 420)), (r = y.fd);
        break;
      } catch (u) {
        let i = b(u);
        if (i === "EEXIST" && e < O.length - 1) continue;
        if (i === "ELOOP") return { kind: "skipped", reason: "it is a symlink" };
        if (i === "EISDIR" || i === "ENXIO")
          return { kind: "skipped", reason: "it is not a regular file" };
        if (i === "EEXIST" || i === "ENOENT")
          return {
            kind: "skipped",
            reason: "it was replaced or removed while Claude Code was opening it",
          };
        if (i === "EACCES" || i === "EPERM" || i === "EROFS") {
          let v = await P(h, a.O_RDONLY | $Y() | Ho);
          try {
            let I = await v.stat();
            if (!I.isFile() || I.nlink > 1 || I.size > H)
              return { kind: "skipped", reason: "it cannot be written to" };
            let L = Buffer.alloc(I.size),
              { bytesRead: U } = await v.read(L, 0, L.length, 0);
            return w(L.subarray(0, U)) === null
              ? { kind: "present" }
              : { kind: "skipped", reason: "it cannot be written to" };
          } finally {
            await v.close();
          }
        }
        throw u;
      }
    if (r === void 0)
      return {
        kind: "skipped",
        reason: "it was replaced or removed while Claude Code was opening it",
      };
    let o = await k(W)(r, { bigint: !0 }),
      c;
    try {
      c = d !== void 0 && s !== void 0 ? d.lstatat(s, "exclude") : await F(h, { bigint: !0 });
    } catch (e) {
      if (!q(e)) throw e;
      return {
        kind: "skipped",
        reason: "it was replaced or removed while Claude Code was opening it",
      };
    }
    if (!o.isFile() || !c.isFile()) return { kind: "skipped", reason: "it is not a regular file" };
    if (l && Ni(o.ino))
      return {
        kind: "skipped",
        reason:
          "this drive gives files no id, so Claude Code cannot confirm it is writing to the file it checked",
      };
    if ((l || m) && (c.dev !== o.dev || c.ino !== o.ino))
      return {
        kind: "skipped",
        reason: "it was replaced or removed while Claude Code was opening it",
      };
    if (o.nlink > 1n || c.nlink > 1n)
      return { kind: "skipped", reason: "it has more than one hard link" };
    if (o.size > H) return { kind: "skipped", reason: "it is larger than 1 MiB" };
    if (l && f !== void 0) {
      let e = await F(p, { bigint: !0 });
      if (!e.isDirectory() || e.dev !== f.dev || e.ino !== f.ino)
        return {
          kind: "skipped",
          reason: "its parent folder was replaced while Claude Code was opening it",
        };
    }
    let N = Buffer.alloc(Number(o.size)),
      { bytesRead: M } = await k(j)(r, N, 0, N.length, 0),
      x = N.subarray(0, M),
      D = w(x);
    if (D === null) return { kind: "present" };
    let K =
        x.length > 0 && x.at(-1) !== 10
          ? `
`
          : "",
      S = Buffer.from(K + D),
      T = m ? Number(o.size) : null,
      R = 0;
    while (R < S.length) {
      let { bytesWritten: e } = await k(G)(r, S, R, S.length - R, T);
      if (e <= 0) throw Error("info/exclude: the write stopped making progress");
      if (((R += e), T !== null)) T += e;
    }
    return { kind: "written" };
  } finally {
    await Promise.all([
      g?.close(),
      s !== void 0 ? k(z)(s) : void 0,
      y !== void 0 ? y.close() : r !== void 0 ? k(z)(r) : void 0,
    ]).catch(() => {});
  }
}
function Y(t, w) {
  return t !== null && t === w;
}
export { Lyi, q9a };
