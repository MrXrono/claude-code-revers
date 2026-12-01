// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { uCt, x2a, jp, JVe, gut, hPd, yut } from "/$bunfs/root/chunk-wzbbvanm.js";
import { t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { nKe } from "/$bunfs/root/chunk-1qref4py.js";
import { dirname as u, join as l, posix as a, relative as c, sep as p } from "path";
var Ofa = 1024,
  g = "";
function PYe(n) {
  return nKe() ? void 0 : n;
}
function Ifa(n) {
  let e = gut(),
    r = n === void 0 ? void 0 : s(n, yut(n).physical),
    o = e === void 0 ? void 0 : s(e, hPd());
  if (n !== void 0 && e !== void 0 && [r, o].some((f) => f?.startsWith(x2a))) return "..";
  if (r === void 0 || o === void 0) return;
  let d = c(r, o).split(p).join("/") || ".";
  return d !== "." && (r.startsWith(uCt) || o.startsWith(uCt)) ? ".." : d;
}
function mzr(n) {
  let e = h(n);
  return e !== void 0 && n?.directory !== void 0 ? a.relative(n.directory.path, e) || "." : void 0;
}
function h(n) {
  return n?.shell ?? n?.shellNotNamed;
}
function uJt(n) {
  if (n === void 0) return;
  return typeof n === "string" && n.length <= Ofa ? n : g;
}
function ZWo(n, e) {
  if (e === ".") return n;
  let r = e.split("/");
  return r.every((o) => o !== "" && o !== "." && o !== ".." && !o.includes("\\") && !m(o))
    ? l(n, ...r)
    : void 0;
}
function zCn(n, e) {
  let r = gut();
  if (r === void 0 || Ifa(n) !== e) return !1;
  try {
    if (e === ".") return re().statSync(r).isDirectory();
    let o = r;
    for (let d = It(e, "/") + 1; d > 0; d--) {
      if (!re().lstatSync(o).isDirectory()) return !1;
      o = u(o);
    }
    return !0;
  } catch (o) {
    let d = b(o);
    if (d === void 0) i(o);
    else
      t(
        `Late-approved call not run: could not examine its directory ${r} (${d}), so a symbolic link in it cannot be ruled out`,
        { level: "warn" },
      );
    return !1;
  }
}
async function nJl(n, e) {
  let r = n === void 0 ? void 0 : ZWo(n, e);
  return r !== void 0 && (await jp(r, () => JVe(async () => zCn(n, e)))) ? r : void 0;
}
function s(n, e) {
  if (e === void 0) return n;
  return e ? cn(e) : void 0;
}
function m(n) {
  for (let e = 0; e < n.length; e++) {
    let r = n.charCodeAt(e);
    if (r < 32 || r === 127) return !0;
  }
  return !1;
}
export { Ofa, PYe, Ifa, mzr, uJt, ZWo, zCn, nJl };
