// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Go, b, vm } from "/$bunfs/root/chunk-xjthbgqx.js";
import { jp } from "/$bunfs/root/chunk-wzbbvanm.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Ho, dA } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { vl, OZt, D8e } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { l_t } from "/$bunfs/root/chunk-x7z5hzny.js";
import { OO } from "/$bunfs/root/chunk-e57wkjqs.js";
import { n$ } from "/$bunfs/root/chunk-eeesbz4w.js";
import { Bs } from "/$bunfs/root/chunk-xh98m9px.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { constants as R } from "fs";
import { lstat as D, open as w, opendir as x, readlink as N } from "fs/promises";
import { isAbsolute as F, join as P, resolve as g, sep as p } from "path";
var xEo = {
    invalid_path: "sad",
    unsupported_name: "sad",
    symlink_in_path: "sad",
    path_not_canonical: "sad",
    read_rule: "sad",
    not_found: "sad",
    not_a_directory: "sad",
    os_permission_denied: "sad",
    workspace_moved: "bad",
    unexpected_error: "bad",
  },
  h = "list denied: ";
function Aee(n, e) {
  return new Go(`${h}${n}`, e, n);
}
function jPt(n) {
  if (!(n instanceof Go)) return;
  let e = n.errorClass;
  return e !== void 0 && k(e) && n.message === `${h}${e}` ? e : void 0;
}
function k(n) {
  return Object.hasOwn(xEo, n);
}
var Ayr = 5000,
  _ = 10 * Ayr;
async function vMi(n, e, r, a) {
  try {
    if (!l_t(n)) throw Aee("invalid_path");
    if (!F(e) || E() !== "linux") throw Aee("unexpected_error");
    let o = g(e, n);
    if (!Bs(e, o, !0)) throw Aee("invalid_path");
    let s = r();
    if (n$(o, s.trustedNetworkDirectories) !== void 0) throw Aee("unsupported_name");
    if (C(e, o, s)) throw Aee("read_rule");
    await using d = await Abs(e, o);
    if (
      !(
        await N(`/proc/self/fd/${d.fd}`, { encoding: "buffer" }).catch((i) => {
          throw b(i) === "ENOENT" ? Aee("unexpected_error") : i;
        })
      ).equals(Buffer.from(o))
    )
      throw Aee("path_not_canonical");
    let l = await S(d);
    if (a()) throw Aee("workspace_moved");
    let c = r();
    if (c !== s && C(e, o, c)) throw Aee("read_rule");
    let f = l.length > _;
    (l.length = Math.min(l.length, _)),
      l.sort((i, u) => (i.name < u.name ? -1 : i.name > u.name ? 1 : 0));
    let m = [],
      L = jp(e, () => {
        for (let i of l) {
          let u = P(o, i.name);
          if (eqt(u, c, !i.isFile())) continue;
          if (i.name.trimEnd() !== i.name && eqt(`${u}${p}`, c, !i.isFile())) continue;
          if (m.length === Ayr) return !0;
          m.push(i);
        }
        return !1;
      }),
      T = await Promise.all(m.map((i) => I(d, i)));
    return {
      absPath: o,
      entries: T.filter((i) => i !== null),
      truncated: L || (f && m.length > 0),
    };
  } catch (o) {
    throw jPt(o) !== void 0 ? o : v(o);
  }
}
var O = dA | R.O_DIRECTORY | R.O_NOFOLLOW | Ho;
async function Abs(n, e) {
  let r = e.split(p).filter((s) => s !== ""),
    a = U(g(n).split(p), (s) => s !== "") - 1,
    o = await w(p, O);
  for (let [s, d] of r.entries()) {
    await using y = o;
    let l = `/proc/self/fd/${y.fd}/${d}`;
    o = await w(l, O).catch(async (c) => {
      let f = b(c);
      if (f === "ENOENT")
        await D(`/proc/self/fd/${y.fd}`).catch(() => {
          throw Aee("unexpected_error");
        });
      if (f === "ENOTDIR" && (await D(l)).isSymbolicLink())
        throw Aee(s < a ? "path_not_canonical" : "symlink_in_path");
      throw c;
    });
  }
  return o;
}
async function S(n) {
  let e = await x(`/proc/self/fd/${n.fd}`).catch((a) => {
      throw b(a) === "ENOENT" ? Aee("unexpected_error") : a;
    }),
    r = [];
  for await (let a of e) if ((r.push(a), r.length > _)) break;
  return r;
}
async function I(n, e) {
  let r = await OO(e, `/proc/self/fd/${n.fd}/${e.name}`, "unknown");
  if (r === "unknown") return null;
  if (r === "symlink") return { name: e.name, isDirectory: !1, isSymlink: !0 };
  if (r === "other") return { name: e.name, isDirectory: !1, isSpecial: !0 };
  return { name: e.name, isDirectory: r === "dir" };
}
function C(n, e, r) {
  return Ozn(r) || jp(n, () => Izn(e, r));
}
function Ozn(n) {
  return D8e([], n).layer !== "allow";
}
function Izn(n, e) {
  return eqt(n, e, !0) || ["deny", "ask"].some((r) => OZt(n, e, "read", r) !== null);
}
function eqt(n, e, r) {
  return (r ? [{}, { isDirectory: !0 }] : [{}]).some((o) =>
    ["deny", "ask"].some((s) => vl(n, e, "read", s, o) !== null),
  );
}
function v(n) {
  switch (b(n)) {
    case "ENOENT":
      return Aee("not_found");
    case "ENOTDIR":
      return Aee("not_a_directory");
    case "ELOOP":
      return Aee("symlink_in_path");
    case "ENAMETOOLONG":
      return Aee("invalid_path");
    case "EACCES":
    case "EPERM":
      return Aee("os_permission_denied");
    default:
      let e = `list_directory failed: ${vm(n) ?? "not a filesystem error"}`;
      return (t(e, { level: "error" }), Aee("unexpected_error", e));
  }
}
export { xEo, Aee, jPt, Ayr, vMi, Abs, Ozn, Izn, eqt };
