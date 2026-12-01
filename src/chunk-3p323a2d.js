// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nr } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b, Cb } from "/$bunfs/root/chunk-xjthbgqx.js";
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { th } from "/$bunfs/root/chunk-fec5znh0.js";
import { fXe, Rw } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Tn, sMe, AFn, Oer, wpo, Zrs } from "/$bunfs/root/chunk-2an4mg8z.js";
import { FPa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { I3l } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { XHr, I1s, MQi, SRe, JHr, yFo, _Fo } from "/$bunfs/root/chunk-7s42x0a7.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { createHmac as P } from "crypto";
import { lstat as h, opendir as N, realpath as D } from "fs/promises";
import { join as c, sep as k } from "path";
async function HEo() {
  let e = tqt() ? null : await _Fo();
  if (e !== null) return { root: e, nested: !1, followsShell: !1 };
  let r = yFo();
  if (r !== null) return { root: r, nested: !0, followsShell: !1 };
  let o = await O();
  return o === null ? null : { ...o, nested: !0 };
}
function Oyr(e) {
  return P("sha256", Buffer.from(FPa(), "hex"))
    .update(e)
    .digest()
    .subarray(0, 16)
    .toString("base64url");
}
var v = new W(() => new Set());
function tqt() {
  if (Zrs()) return !0;
  if (!sMe()) return !1;
  let e = nr(v),
    r = SRe();
  if (!e.has(r) && JHr() === null) e.add(r);
  return e.has(r);
}
var E = 256;
async function O() {
  try {
    if (!(Tn() || sMe()) || Me.isSandboxingEnabled()) return null;
    let e = SRe(),
      r = Tn() ? null : th(await D(e));
    if (r !== null && ![AFn(), Oer(AFn())].some((s) => cn(r) === th(s)))
      return (
        t(
          "workspace diff: the process has left the directory in which it was started, so no nested repository is looked for",
          { level: "warn" },
        ),
        null
      );
    if (Rw(e) !== null) return null;
    let o = fe(),
      n = await F(r, e);
    if (n.size > 1) {
      let s = I1s(o),
        l = s === void 0 ? void 0 : n.get(s),
        R = l !== void 0 && (await g(l)) === "directory" ? await m(l, r) : null;
      return R === null ? null : { root: R, followsShell: !0 };
    }
    let [a] = n.values();
    if (a !== void 0) {
      let s = await g(a);
      if (s === "directory") {
        let l = await m(a, r);
        return l === null ? null : { root: l, followsShell: !1 };
      }
      if (s === "other") return null;
    }
    let u = [],
      f = 0;
    for await (let s of await N(e)) {
      if (++f > E) return null;
      if (!s.isDirectory() || s.name.startsWith(".")) continue;
      let l = c(e, s.name);
      if ((await g(l)) !== "absent") u.push(l);
    }
    let p = th(o),
      w =
        u.find((s) => {
          let l = th(s);
          return p === l || p.startsWith(l + k);
        }) ?? (u.length === 1 ? u[0] : void 0),
      y = w === void 0 ? null : await m(w, r);
    return y === null ? null : { root: y, followsShell: u.length > 1 };
  } catch (e) {
    if (Cb(e)) t(`workspace diff: nested repository scan failed: ${d(e)}`, { level: "warn" });
    else i(e);
    return null;
  }
}
async function F(e, r) {
  let o = XHr();
  if (e === null) return o;
  let n = new Map();
  for (let [a, u] of o) {
    let f = await C(u, r);
    if (f !== null && S(f, e)) n.set(a, f);
  }
  if (n.size < o.size)
    t(
      `workspace diff: ignored ${o.size - n.size} declared checkout(s) that do not resolve or lie outside the launch directory`,
      { level: "warn" },
    );
  return n;
}
function S(e, r) {
  let o = th(e);
  return o === r || o.startsWith(r + k);
}
async function C(e, r) {
  if (!wpo(e, r) || fXe(e, r)) return null;
  try {
    return await D(e);
  } catch {
    return null;
  }
}
async function g(e) {
  try {
    return (await h(c(e, ".git"))).isDirectory() ? "directory" : "other";
  } catch (r) {
    let o = b(r);
    if (o === "ENOENT" || o === "ENOTDIR") return "absent";
    throw r;
  }
}
async function H(e) {
  try {
    let [r, o, n] = await Promise.all([h(c(e, "HEAD")), h(c(e, "objects")), h(c(e, "refs"))]);
    return r.isFile() && o.isDirectory() && n.isDirectory();
  } catch {
    return !1;
  }
}
async function m(e, r) {
  let o = MQi(e);
  if (o === null) return null;
  if (r !== null) {
    if (I3l(o.gitDir) !== !1) return null;
    if (!(await H(o.gitDir))) return null;
  }
  let n = r === null ? await _Fo(void 0, e) : o.workTree;
  if (n === null || r === null) return n;
  let a = await C(n, Oer(AFn()));
  return a !== null && S(a, r) ? a : null;
}
export { HEo, Oyr, tqt };
