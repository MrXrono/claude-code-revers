// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { WTe } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Cp } from "/$bunfs/root/chunk-09sg9z2y.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Yg, qQr } from "/$bunfs/root/chunk-wpd5bq1b.js";
import { j7o } from "/$bunfs/root/chunk-xs6bnakv.js";
import { tCd, idi, Fns } from "/$bunfs/root/chunk-92yg74mg.js";
import { constants as v } from "fs";
import { access as H, lstat as w, open as P, readlink as C } from "fs/promises";
import { posix as c, win32 as h } from "path";
var R = 40,
  S = 5,
  F = /^\/(?:dev\/(?:stdin|stdout|stderr|fd\/[012])|proc\/self\/fd\/[012])$/;
async function NEt(e, n) {
  if (E() === "windows") {
    if (!(await m(e, "program"))) return "open";
    for (let l of n.flatMap(y).filter((t) => /^(?:[a-zA-Z]:[\\/]|[\\/]{2}|\\)/.test(t)))
      if (!(await m(h.resolve(iHa(), l), "any"))) return "open";
    return;
  }
  let i = process.geteuid?.(),
    r = process.getuid?.();
  if (i === void 0 || i === 0 || r === 0) return "open";
  let s = idi(i, r),
    a = e;
  for (let l = 0; ; l += 1) {
    if (Yg(c.basename(a)) === "env") return "env";
    if (!(await d(a, s, "program"))) return "open";
    let t = Buffer.alloc(512),
      o;
    try {
      let g = await P(a, "r");
      try {
        o = (await g.read(t, 0, t.length, 0)).bytesRead;
      } finally {
        await g.close();
      }
    } catch {
      return "open";
    }
    let u = qQr(t.subarray(0, o), { childStartsInReach: !1 });
    if (u === null) break;
    if (u === "unjudgeable" || u.kind === "cwd" || l === S) return "line";
    if (u.kind === "env") return "env";
    let p = t
      .toString("latin1", 2, o)
      .replace(/^[ \t]+/, "")
      .split(/[ \t\n]/, 1)[0];
    if (p !== void 0 && p !== u.path && !(await d(p, s, "program"))) return "open";
    a = u.path;
  }
  for (let l of n.flatMap(y)) {
    let t = Cp(l.startsWith("/") ? l : `/${l}`, "/") || "/";
    if (F.test(t) && (await d(`/${t.split("/")[1]}`, s, "any"))) continue;
    for (let o of t.split("/").includes("..") ? [t, c.normalize(t)] : [t])
      if (!(await d(o, s, "any"))) return "open";
  }
  return;
}
function U1t(e) {
  switch (e) {
    case "env":
      return {
        cause: "it starts its program or interpreter through env, which can search your PATH",
        statusHint: "an administrator can write that program's full path in place of env",
        errorHint: "Ask an administrator to write that program's full path in place of env.",
      };
    case "line":
      return {
        cause: "Claude Code can't check what a #! line in its program or interpreter runs",
        statusHint:
          "an administrator can leave only the interpreter's full path on that line, with Unix line endings",
        errorHint:
          "Ask an administrator to leave only the interpreter's full path on the #! line, with Unix line endings.",
      };
    case "open":
      if (E() === "windows")
        return {
          cause:
            "its program is missing, or its program or a path its arguments name is outside C:\\Program Files or passes through a link that leads outside it or to nothing",
          statusHint: "an administrator can install them under C:\\Program Files",
          errorHint: "Ask an administrator to install them under C:\\Program Files.",
        };
      if (process.geteuid?.() === 0 || process.getuid?.() === 0)
        return {
          cause: "Claude Code runs as root, which can change any file",
          statusHint: "run Claude Code as an ordinary user",
          errorHint: "Run Claude Code as an ordinary user.",
        };
      return {
        cause:
          "your user account can change its program, its interpreter, a path its arguments name, or a folder above one of them, or Claude Code can't find, run, read, or check one of them",
        statusHint:
          "an administrator can give them and each folder above them to root, writable by root alone",
        errorHint:
          "Ask an administrator to give them and each folder above them to root, writable by root alone.",
      };
  }
}
function iHa() {
  return E() === "windows" ? j7o : "/";
}
function y(e) {
  let n = e.indexOf("="),
    i = [];
  for (let r = 2; e[0] === "-" && /[A-Za-z0-9]/.test(e[r - 1] ?? ""); r += 1)
    if (r < e.length) i.push(e.slice(r));
  return [e, ...(n === -1 ? [] : [e.slice(n + 1)]), ...i];
}
async function d(e, n, i) {
  if (!e.startsWith("/") || (i === "program" && e.endsWith("/"))) return !1;
  let r = e.split("/").filter(Boolean),
    s;
  try {
    let a = "/",
      l = 0;
    if (await f(a, await w(a), n)) return !1;
    for (s = r.shift(); s !== void 0; s = r.shift()) {
      if (s === "." || s === "..") {
        a = s === ".." ? c.dirname(a) : a;
        continue;
      }
      let t = c.join(a, s),
        o = await w(t);
      if (o.isSymbolicLink()) {
        if (((l += 1), l > R)) return !1;
        let u = await C(t);
        if (i === "program" && r.length === 0 && u.endsWith("/")) return !1;
        (a = u.startsWith("/") ? "/" : a), r.unshift(...u.split("/").filter(Boolean));
      } else if (r.length > 0) {
        if (!o.isDirectory() || (await f(t, o, n))) return !1;
        a = t;
      } else
        return i === "program"
          ? o.isFile() &&
              !(await f(t, o, n)) &&
              (await H(t, v.X_OK).then(
                () => !0,
                () => !1,
              ))
          : !(o.isFile() || o.isDirectory() || o.isFIFO()) || !(await f(t, o, n));
    }
    return i === "any";
  } catch (a) {
    let l = b(a);
    return (
      i === "any" &&
      (dn(a) || l === "EACCES" || (l === "ENAMETOOLONG" && Buffer.byteLength(s ?? "") > 255)) &&
      !r.includes("..")
    );
  }
}
async function f(e, n, i) {
  let r = { uid: n.uid, gid: n.gid, mode: n.mode };
  return Fns(i, r, r) !== !1 || (await tCd(e)) !== "no";
}
async function m(e, n) {
  if (!A(e)) return !1;
  let { real: i, code: r } = await WTe(e);
  if (i !== void 0) return A(i);
  if (n === "program" || (r !== "ENOENT" && r !== "ENOTDIR")) return !1;
  return (await C(e).then(() => !1, dn)) && m(h.dirname(e), n);
}
function A(e) {
  return h.normalize(e).toLowerCase().startsWith("c:\\program files\\");
}
export { NEt, U1t, iHa };
