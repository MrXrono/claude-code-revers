// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { y, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ox } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Bye } from "/$bunfs/root/chunk-pjr6yk99.js";
import { rZr } from "/$bunfs/root/chunk-xy0xp9me.js";
import { U7o } from "/$bunfs/root/chunk-y7rbdtgn.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { constants as o } from "fs";
import { lstat as h, mkdir as H, open as p } from "fs/promises";
import { basename as F, dirname as L, isAbsolute as _, join as D } from "path";
function f() {
  let e = Bye();
  return e === null ? null : { storeDir: e, storePath: D(e, ".credentials.json") };
}
var N = o.O_NONBLOCK,
  c = 1048576;
async function P(e) {
  try {
    return { kind: "open", fileHandle: await p(e, o.O_RDONLY | o.O_NOFOLLOW | N) };
  } catch (t) {
    let n = b(t);
    if (n === "ELOOP") return { kind: "refused-symlink" };
    return { kind: "error", code: n };
  }
}
async function T(e, t) {
  let n = o.O_WRONLY | o.O_CREAT | o.O_TRUNC;
  try {
    return { kind: "open", fileHandle: await p(e, n | o.O_NOFOLLOW, t) };
  } catch (r) {
    let a = b(r);
    if (a === "ELOOP") return { kind: "refused-symlink" };
    return { kind: "error", code: a };
  }
}
function w(e) {
  return e.length > 0 && !e.includes("\x00") && _(e);
}
var v = new Set([".oauth_token", ".api_key", ".session_ingress_token"]);
function m(e) {
  return e === "ENOENT" ? { state: "absent" } : { state: "read-failed", code: e };
}
function E(e) {
  return e === "ENOENT" ? "absent" : "read-failed";
}
function B(e, t) {
  if (e === "ENOENT" || e === "EISDIR" || e === "ENOTDIR") return "absent";
  if ((e === "EACCES" || e === "EPERM") && t !== "win32") return "absent";
  return "read-failed";
}
async function k(e) {
  let t = f();
  if (t === null) return { state: "absent" };
  let n = await P(t.storePath);
  switch (n.kind) {
    case "refused-symlink":
      return { state: "refused-symlink" };
    case "error":
      return e(n.code) === "absent" ? { state: "absent" } : { state: "read-failed", code: n.code };
    case "open": {
      let { fileHandle: r } = n,
        a,
        l,
        S;
      try {
        let s = await r.stat();
        if (!s.isFile()) {
          if (s.isDirectory())
            return e("EISDIR") === "absent"
              ? { state: "absent" }
              : { state: "read-failed", code: "EISDIR" };
          return { state: "corrupt" };
        }
        if (s.size > c) return { state: "corrupt" };
        (l = s.uid), (S = s.mode);
        let i = Buffer.alloc(Math.min(s.size, c) + 1),
          d = 0;
        for (;;) {
          let { bytesRead: C } = await r.read(i, d, i.length - d, d);
          if (C === 0) break;
          if (((d += C), d === i.length)) {
            if (i.length > c) return { state: "corrupt" };
            let g = Buffer.alloc(c + 1);
            i.copy(g, 0, 0, d), (i = g);
          }
        }
        a = i.toString("utf8", 0, d);
      } catch (s) {
        let i = b(s);
        return e(i) === "absent" ? { state: "absent" } : { state: "read-failed", code: i };
      } finally {
        await r.close().catch(() => {});
      }
      let u;
      try {
        u = JSON.parse(a);
      } catch {
        return { state: "corrupt" };
      }
      if (u === null) return { state: "absent" };
      return { state: "present", data: u, uid: l, mode: S };
    }
  }
}
var O = {
  readCredentials() {
    return k(E);
  },
  readCredentialsStrict() {
    return k((e) => B(e, "linux"));
  },
  async writeCredentials(e) {
    let t = f();
    if (t === null) return { state: "write-failed", code: "ENOTSUP" };
    let { storeDir: n, storePath: r } = t;
    try {
      await re().mkdir(n),
        await ox(r, y(e), { mode: 384, exactMode: 384, flush: !0, flushForgivesEbadf: !0 });
    } catch (a) {
      return (await rZr(a), { state: "write-failed", code: b(a) });
    }
    return { state: "written" };
  },
  async deleteCredentials() {
    let e = f();
    return e === null ? { state: "delete-failed", code: "ENOTSUP" } : R(e.storePath);
  },
  async discardSpentCredentialFile(e) {
    if (K()) return { state: "delete-failed", code: "ENOTSUP" };
    return R(e);
  },
  async readHandoffCredential(e, { symlinkAtPath: t }) {
    if (K()) return { state: "read-failed", code: "ENOTSUP" };
    if (!w(e)) return { state: "read-failed", code: "EINVAL" };
    let n;
    if (t === "follow")
      try {
        n = await p(e, o.O_RDONLY | N);
      } catch (r) {
        return m(b(r));
      }
    else {
      let r = await P(e);
      switch (r.kind) {
        case "refused-symlink":
          return { state: "read-failed", code: "ELOOP" };
        case "error":
          return m(r.code);
        case "open":
          n = r.fileHandle;
      }
    }
    try {
      if (!(await n.stat()).isFile()) return { state: "read-failed", code: "EINVAL" };
      let r = Buffer.alloc(U7o + 1),
        a = 0;
      for (;;) {
        let { bytesRead: l } = await n.read(r, a, r.length - a, a);
        if (l === 0) break;
        if (((a += l), a > U7o)) return { state: "read-failed", code: "EFBIG" };
      }
      return { state: "present", contents: r.toString("utf8", 0, a) };
    } catch (r) {
      return m(b(r));
    } finally {
      await n.close().catch(() => {});
    }
  },
  async writeHandoffCredential(e, t) {
    if (K()) return { state: "write-failed", code: "ENOTSUP" };
    if (!w(e)) return { state: "write-failed", code: "EINVAL" };
    if (!v.has(F(e))) return { state: "write-failed", code: "EINVAL" };
    try {
      await H(L(e), { recursive: !0, mode: 448 });
    } catch (r) {
      return { state: "write-failed", code: b(r) };
    }
    let n = await T(e, 384);
    switch (n.kind) {
      case "refused-symlink":
        return { state: "write-failed", code: "ELOOP" };
      case "error":
        return { state: "write-failed", code: n.code };
      case "open":
        try {
          return (await n.fileHandle.writeFile(t, { encoding: "utf8" }), { state: "written" });
        } catch (r) {
          return { state: "write-failed", code: b(r) };
        } finally {
          await n.fileHandle.close().catch(() => {});
        }
    }
  },
  async probeCredentials() {
    let e = f();
    if (e === null) return { state: "absent" };
    let t;
    try {
      t = await h(e.storePath, { bigint: !0 });
    } catch (n) {
      let r = b(n);
      return E(r) === "absent" ? { state: "absent" } : { state: "read-failed", code: r };
    }
    if (t.isSymbolicLink()) return { state: "read-failed", code: "ELOOP" };
    return { state: "present", version: `${t.dev}:${t.ino}:${t.size}:${t.mtimeNs}` };
  },
};
async function R(e) {
  try {
    return (await re().unlink(e), { state: "deleted" });
  } catch (t) {
    let n = b(t);
    if (n === "ENOENT") return { state: "deleted" };
    return { state: "delete-failed", code: n };
  }
}
var A = Symbol("secureStorage.CredentialsStoreHandle");
function UN(e, t = O) {
  return ae() && e !== void 0 ? I(t) : void 0;
}
function JPn(e) {
  return { storageV5: e, credentials: UN(e) };
}
function I(e = O) {
  return { ...e, [A]: "CredentialsStoreHandle" };
}
export { UN, JPn };
