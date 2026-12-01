// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Jz } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import {
  lstat as p,
  readdir as N,
  readlink as y,
  realpath as w,
  rmdir as P,
  unlink as F,
} from "fs/promises";
import {
  basename as x,
  dirname as m,
  isAbsolute as T,
  join as k,
  normalize as g,
  sep as z,
} from "path";
function Np(n) {
  return n
    .toLowerCase()
    .replace(/\u0131/g, "i")
    .replace(/\u017F/g, "s");
}
function gri(n) {
  let e = "";
  for (let o of n) e += o.toLowerCase();
  return Np(e).replace(/\u03C2/g, "\u03C3");
}
function Ndo(n) {
  let e = E();
  return e === "windows" || e === "macos" ? Np(n) : n;
}
function $kd(n, e) {
  let o = null,
    s = 0,
    r = [];
  for (let a of n.split("\x00\x00")) {
    let u = a.split("\x00"),
      c = u.find((C) => C.startsWith("worktree "));
    if (c === void 0) continue;
    let f = c.slice(9);
    if (!$do(f)) return null;
    let h = g(f);
    if ((r.push(D7(h)), u.includes(`branch refs/heads/${e}`))) s++, (o ??= h);
  }
  if (o === null || s !== 1) return null;
  let l = D7(o),
    i = 0;
  for (let a of r) if (a === l) i++;
  return i === 1 ? o : null;
}
function yri(n) {
  return E() === "windows" ? n.replaceAll("\\", "/") : n;
}
function $m(n) {
  let e = n.replace(E() === "windows" ? /[\\/]+$/ : /\/+$/, "");
  return e === "" ? n : e;
}
function D7(n) {
  let e = $m(n);
  return Ndo(E() === "macos" ? e.normalize("NFC") : e);
}
function Fdo(n, e) {
  let o = d(n);
  return e.some((s) => d(g(s)) === o);
}
function b7o(n, e) {
  let o = D7(n);
  return e.find((s) => D7(g(s)) === o) ?? null;
}
function d(n) {
  let e = $m(n);
  return E() === "macos" ? e.normalize("NFC") : e;
}
var L = /\p{Cc}/u;
function $do(n) {
  if (L.test(n) || !T(n) || Jz(n)) return !1;
  return E() !== "windows" || /^(?:[A-Za-z]:[\\/]|[\\/]{2})/.test(n);
}
function fHa(n) {
  let e = new Set();
  for (let o of n.split("\x00\x00")) {
    let s = o.split("\x00").find((a) => a.startsWith("worktree "));
    if (s === void 0) continue;
    let r = s.slice(9);
    if (!$do(r)) return !1;
    let l = g(r),
      i = $m(E() === "macos" ? l.normalize("NFC") : l);
    if (e.has(i)) return !1;
    e.add(i);
  }
  return !0;
}
function _ri(n, e) {
  if (!fHa(n)) return null;
  let o = (r, l) => (E() === "macos" ? r.normalize("NFC") === l.normalize("NFC") : r === l),
    s = null;
  for (let r of n.split("\x00\x00")) {
    let l = r.split("\x00").find((a) => a.startsWith("worktree "));
    if (l === void 0) continue;
    let i = g(l.slice(9));
    if (s === null && e.some((a) => o($m(i), $m(g(a))))) s = i;
  }
  return s;
}
async function L7(n, e) {
  return (await k7o(n, e)).verdict;
}
async function k7o(n, e) {
  let o = [];
  for (let l = $m(n); m(l) !== l && l !== e; l = m(l)) o.push(l);
  if (o.length === 0) return { verdict: "unknown" };
  let s = E() === "windows",
    r = null;
  for (let l of o.reverse()) {
    let i = $m(l),
      a = await y(i).then(
        () => "link",
        (u) => {
          let c = b(u);
          return c === "EINVAL"
            ? "clear"
            : c === "ENOENT" || c === "ENOTDIR"
              ? "missing"
              : "unknown";
        },
      );
    if (a === "clear") {
      if (s) {
        let u = await p(i).catch(() => null);
        if (u === null || !u.isDirectory()) return { verdict: "unknown", at: i };
        let c = r ?? (await w(m(i)).catch(() => null)),
          f = await w(i).catch(() => null);
        if (c === null || f === null || gri($m(f)) !== gri(k($m(c), x(i))))
          return { verdict: "unknown", at: i };
        r = f;
      }
      continue;
    }
    if (a === "missing" && !(await pHa(i))) return { verdict: "unknown", at: i };
    return { verdict: a, at: i };
  }
  return { verdict: "clear" };
}
async function pHa(n) {
  if (E() !== "windows") return !0;
  return p(`${n}.lnk`).then(
    () => !1,
    (e) => q(e),
  );
}
async function XQr(n, e) {
  return (await L7(n, e)) === "clear";
}
async function v7o(n, e, o) {
  if (!(await XQr(n, o))) return !1;
  let s = await w(n).catch(() => null);
  if (s === null || d(s) !== d(e)) return !1;
  let r = await p($m(n)).catch(() => null);
  if (r === null || !r.isDirectory()) return !1;
  return W1t(n);
}
async function W1t(n) {
  if (E() !== "windows") return !0;
  let e = await w(m(n)).catch(() => null);
  return !(await v(n, e == null ? null : Np(k(e, x(n)))));
}
async function v(n, e) {
  try {
    return (await F(n), t(`[worktree] unlinked reparse point before removal: ${n}`), !1);
  } catch {}
  try {
    return (
      await P(n), t(`[worktree] removed reparse point or empty directory before removal: ${n}`), !1
    );
  } catch (r) {
    if (q(r)) return !1;
    if (b(r) !== "ENOTEMPTY") {
      let i =
        (await y(n).then(
          () => "link",
          (a) => (b(a) === "EINVAL" || q(a) ? "not-link" : "unknown"),
        )) !== "not-link" || e == null
          ? null
          : await w(n)
              .then((a) => Np(a))
              .catch(() => null);
      if (i == null || (i !== e && !i.startsWith(e + z)))
        return (
          t(`[worktree] refusing to enumerate unremovable entry before removal: ${n}`, {
            level: "warn",
          }),
          !0
        );
    }
  }
  let o = await N(n, { withFileTypes: !0 }).catch((r) => (q(r) ? [] : null));
  if (o == null)
    return (
      t(`[worktree] could not enumerate ${n} before removal; not certifying`, { level: "warn" }), !0
    );
  let s = !1;
  for (let r of o) if (r.isSymbolicLink() || r.isDirectory()) s = (await v(k(n, r.name), e)) || s;
  return s;
}
export { Np, gri, Ndo, $kd, yri, $m, D7, Fdo, b7o, $do, fHa, _ri, L7, k7o, pHa, XQr, v7o, W1t };
