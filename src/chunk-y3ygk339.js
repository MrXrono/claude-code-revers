// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, b, bI } from "/$bunfs/root/chunk-xjthbgqx.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { rl } from "/$bunfs/root/chunk-16659z4r.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { createHash as h, randomUUID as T } from "crypto";
import {
  closeSync as E,
  constants as p,
  fchmodSync as O,
  fstatSync as l,
  lstatSync as y,
  mkdirSync as c,
  openSync as S,
} from "fs";
import { tmpdir as m } from "os";
import { join as a } from "path";
function Fp() {
  let e = s.CLAUDE_CODE_TMPDIR;
  if (e) return e;
  return m();
}
var ces = 44,
  MXo = "claude-pdf-",
  DXo = "claude-preview-",
  LXo = "cc-history-prefetch-",
  HXo = "claude-paste-",
  b$a = "claude-host-";
function oU(e) {
  let r = process.getuid?.();
  if (r === void 0) return;
  let t = e.replace(/[\/]+$/, "") || e,
    o = "Set CLAUDE_CODE_TMPDIR to a directory you control, or ask an administrator to remove it.",
    i;
  try {
    i = S(t, p.O_RDONLY | p.O_DIRECTORY | p.O_NOFOLLOW);
  } catch (n) {
    let u = b(n);
    if (u === "ELOOP" || u === "ENOTDIR")
      throw Error(
        `Temp directory ${e} is not a directory (may be an attacker-planted symlink). Refusing to use it. ${o}`,
      );
    if (u === "EACCES") {
      let d;
      try {
        let f = y(t);
        if (f.uid !== r) d = f.uid;
      } catch {}
      if (d !== void 0)
        throw new A(
          `Temp directory ${e} is owned by uid ${d}, expected ${r}. Refusing to use it \u2014 another user may have pre-created it. ${o}`,
          "temp dir owned by another uid (EACCES at open); refusing to use it",
        );
      throw new A(
        `Temp directory ${e} is not readable (its mode may have been altered, or a path component denies search). Refusing to use it \u2014 restore its permissions (chmod 0700) or remove it. ${o}`,
        "temp dir unreadable (owner-read or path search bit missing); refusing to use it",
      );
    }
    throw n;
  }
  try {
    let n = l(i);
    if (n.uid !== r) {
      if (r === 0 && s.CLAUDE_CODE_CONTAINER_ID)
        return (J("warn", "tempdir_owner_mismatch", { observed_uid: n.uid }), n);
      throw Error(
        `Temp directory ${e} is owned by uid ${n.uid}, expected ${r}. Refusing to use it \u2014 another user may have pre-created it. ${o}`,
      );
    }
    if ((n.mode & 511) !== 448) return (O(i, 448), l(i));
    return n;
  } finally {
    E(i);
  }
}
class g {
  ensured = void 0;
  childProcessTmpDirMemo = void 0;
  markEnsured(e) {
    this.ensured = e;
  }
  setChildProcessTmpDirMemo(e) {
    this.childProcessTmpDirMemo = e;
  }
}
var _ = new W(() => new g()),
  Qsi = "temp_root_volume_full";
function gEe() {
  return `claude-${process.getuid?.() ?? 0}`;
}
function k$a() {
  return s.CLAUDE_CODE_HOST_SHORT_TEMP_DIRS ?? !rl();
}
function NXo(e) {
  return e;
}
function FXo(e) {
  return [e];
}
var V0n = "s";
function _jt(e) {
  let r = h("sha256").update(e.toLowerCase()).digest();
  return String(r.readBigUInt64BE() % 10n ** 12n).padStart(12, "0");
}
function my() {
  return D(_.of(F().host));
}
function D(e) {
  if (K())
    throw Error(
      "The temp directory is unavailable in a diskless session: nothing is created, verified or written under the shared per-uid temp root",
    );
  let r = Fp(),
    t = a(r, gEe());
  if (t !== e.ensured) {
    if (typeof process.getuid === "function") {
      try {
        c(t, { recursive: !0, mode: 448 });
      } catch (o) {
        if (bI(o)) {
          let i = b(o),
            n =
              i === "EDQUOT"
                ? `your disk quota on the volume holding ${r} is used up (${i})`
                : `the volume holding ${r} is full (${i})`;
          throw new A(
            `Claude Code's temporary directory ${t} could not be created: ${n}. Free space on that volume, or set CLAUDE_CODE_TMPDIR to a directory on another one, then try again.`,
            "claude temp dir not created: volume full (ENOSPC/EDQUOT)",
            Qsi,
          );
        }
        throw o;
      }
      oU(t);
    } else
      try {
        c(t, { recursive: !0, mode: 448 });
      } catch {}
    e.markEnsured(t);
  }
  return t;
}
var Zsi = "plugin-tool-staging",
  $Xo = "bot_protected_tengu_graceful_dream";
function rsn() {
  let e = my();
  c(e, { recursive: !0, mode: 448 }), oU(e);
  let r = a(e, Zsi);
  return (c(r, { recursive: !0, mode: 448 }), oU(r), r);
}
function nct() {
  let e = _.of(F().host),
    r = D(e);
  if (Buffer.byteLength(r) <= ces) return r;
  let t = e.childProcessTmpDirMemo;
  if (t?.forDir === r) return t.result;
  let o;
  try {
    o = eii();
  } catch {
    o = r;
  }
  return (e.setChildProcessTmpDirMemo({ forDir: r, result: o }), o);
}
function eii() {
  if (K()) throw Error("The default temp directory is unavailable in a diskless session");
  let e = m(),
    r = a(e, gEe());
  return (c(r, { recursive: !0, mode: 448 }), oU(r), r);
}
function v$a() {
  let e = Fp();
  if (Buffer.byteLength(e) <= ces) return e;
  return m();
}
function oct(e = "claude-prompt", r = ".md", t) {
  let o = t?.contentHash ? h("sha256").update(t.contentHash).digest("hex").slice(0, 16) : T();
  return a(my(), `${e}-${o}${r}`);
}
export {
  Fp,
  ces,
  MXo,
  DXo,
  LXo,
  HXo,
  b$a,
  oU,
  Qsi,
  gEe,
  k$a,
  NXo,
  FXo,
  V0n,
  _jt,
  my,
  Zsi,
  $Xo,
  rsn,
  nct,
  eii,
  v$a,
  oct,
};
