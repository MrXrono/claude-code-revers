// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { je, qsn, Xsn, uVe, xXe } from "/$bunfs/root/chunk-8em4d3fw.js";
import { van, Vrs } from "/$bunfs/root/chunk-2nagfqm8.js";
import { Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { woe, kct } from "/$bunfs/root/chunk-gw60eh8h.js";
var REe = 67108864;
var h = (r, o) => new je(`${r}: ${o}: changed while it was read`);
class Gsn extends je {}
var x = (r) => (r instanceof Error && "code" in r ? String(r.code) : "EIO");
var rQo = (r, o, e) => new je(`${r}: ${o}: no such file`, { cause: x(e) });
var A = ["EMFILE", "ENFILE"];
async function dVe(r, o) {
  try {
    return await r;
  } catch (e) {
    throw o(e);
  }
}
function cBa(r, o, e) {
  let t = x(e);
  return A.includes(t)
    ? new je(`${r}: ${o}: not read, no file descriptor free (${t})`)
    : rQo(r, o, e);
}
var z = (r, o, e) => new je(`${r}: ${o}: not readable (${x(e)})`);
import { sep as C } from "path";
function Iuo(r) {
  let o = [r];
  if (r.endsWith(".js")) {
    let e = r.slice(0, -3);
    o.push(`${e}.ts`, `${e}.tsx`);
  }
  if (r.endsWith(".jsx")) o.push(`${r.slice(0, -4)}.tsx`);
  if (r.endsWith(".mjs")) o.push(`${r.slice(0, -4)}.mts`);
  if (r.endsWith(".cjs")) o.push(`${r.slice(0, -4)}.cts`);
  for (let e of van) o.push(`${r}${e}`), o.push(`${r}${C}index${e}`);
  return o;
}
var TIe = "claude-code";
var zsn = (r, o, e) =>
  new je(
    `${r}: cannot import "${o}" (from ${e}): a hooks module imports its own files by relative path and "${TIe}", nothing else`,
  );
import { dirname as P, resolve as T } from "path";
var $Hn = (r, o) => ([".", "..", "./", "../"].includes(r) ? T(P(o), r, "index") : T(P(o), r));
var Y$e = (r) => r === "." || r === ".." || r.startsWith("./") || r.startsWith("../");
var vli = ["no such file", "not a regular file", "resolves outside the plugin's folder"];
import { isAbsolute as xr, relative as b, sep as Er } from "path";
import { constants as or } from "fs";
import { open as er } from "fs/promises";
class Eli extends Gsn {}
var rns = (r, o, e = Xsn) => new Eli(`${r}: ${o} is over ${e} bytes and was not read`);
async function Tli(r, o, e) {
  let t = Buffer.allocUnsafeSlow(Math.min(e + 1, o)),
    s = 0;
  for (;;) {
    let { bytesRead: f } = await r.read(t, s, t.length - s, s);
    if (((s += f), f === 0 || s === o)) return t.subarray(0, s);
    if (s === t.length) {
      let i = Buffer.allocUnsafeSlow(o);
      t.copy(i), (t = i);
    }
  }
}
import { readlink as Z, realpath as N } from "fs/promises";
function _(r, o) {
  return Z(`/proc/self/fd/${r}`).catch((e) => {
    let t = x(e);
    if (t !== "ENOENT" && t !== "ENOTDIR") throw e;
    return N(o);
  });
}
async function sQo(r, { real: o, size: e }, t, { most: s, isSized: f }) {
  if (e > s) throw rns(t, r, s);
  let i = (u) => cBa(t, r, u);
  await using n = await dVe(er(o, or.O_RDONLY | Lr), (u) => (x(u) === "ELOOP" ? h(t, r) : i(u)));
  let m = await dVe(n.stat(), i);
  if (!m.isFile()) throw h(t, r);
  if ((await dVe(_(n.fd, o), i)) !== o) throw h(t, r);
  if (m.size > s) throw rns(t, r, s);
  let a = await dVe(Tli(n, (f ? m.size : s) + 1, m.size), i);
  if (a.length > s) throw rns(t, r, s);
  if (f && a.length !== m.size) throw h(t, r);
  return a;
}
async function k(r, o, e) {
  let t = await sQo(r, o, e, { most: Xsn, isSized: !1 });
  return { real: o.real, source: t.toString("utf8") };
}
import { lstat as ir, realpath as M } from "fs/promises";
import { basename as nr, isAbsolute as fr, relative as mr, sep as pr } from "path";
async function cVe(r, o, e, t = M) {
  let s = await dVe(t(o), (a) => z(e, nr(o), a)),
    f = (a) => cBa(e, r, a),
    i = await dVe(M(r), f),
    n = mr(s, i);
  if (n === ".." || n.startsWith(`..${pr}`) || fr(n))
    throw new je(`${e}: ${r}: ${i} resolves outside the plugin's folder`);
  if (kct(o, r) || kct(s, i)) throw new je(`${e}: ${r}: ${woe}`);
  let E = await dVe(ir(i), f);
  if (!E.isFile()) throw new je(`${e}: ${r}: not a regular file`);
  return { real: i, size: E.size };
}
var uBa = (r, o) =>
  new Gsn(
    `${r}: ${o} is not named like code and was not loaded: a hooks module and the files it imports end in ` +
      Vrs,
  );
function S(r, o, e) {
  let t = [o, e].find((s) => !qsn(s));
  if (t !== void 0) throw uBa(r, t);
}
var Ksn = (r, o) => (o.startsWith(`${r}: `) ? o.slice(`${r}: `.length) : o);
async function fBa({ spelled: r, importer: o, root: e, pluginName: t }, s, f, i) {
  let n = `${t}: cannot import "${r}" (from ${b(e, o) || o}):`,
    m = $Hn(r, o),
    E = b(e, m);
  if (E === ".." || E.startsWith(`..${Er}`) || xr(E))
    throw new je(`${n} it is outside the plugin's folder (${e})`);
  let u = [];
  for (let g of Iuo(m)) {
    let F = s.get(g);
    if (F !== void 0) return { file: g, source: F };
    try {
      let l = await cVe(g, e, t, i);
      S(t, g, l.real);
      let p = f.get(l.real),
        O = p === void 0 ? void 0 : s.get(p);
      if (p !== void 0 && O !== void 0) return { file: p, source: O };
      let { real: R, source: B } = await k(g, l, t);
      return { file: g, source: B, real: R };
    } catch (l) {
      let p = d(l);
      if (!(l instanceof je) || !vli.some((R) => p.endsWith(R))) throw new je(`${n} ${Ksn(t, p)}`);
      let H = l.cause === void 0;
      u.push(H ? p : `${p} (${String(l.cause)})`);
    }
  }
  throw new je(`${n} no such file under ${e}`, u.length === 0 ? void 0 : { cause: u.join("; ") });
}
var v = (r, o, e) => new je(`${r}: ${o} ${e}`);
var FUd = (r, o) => v(r, o, `takes the module over ${uVe} bytes in total and was not read`);
async function zjt(r, o, e) {
  let t = await cVe(r, o, e);
  return (S(e, r, t.real), k(r, t, e));
}
import { resolve as Sr } from "path";
async function HTt(r, o, e) {
  let t = Sr(o, ...r.split("/")),
    s = await cVe(t, o, e);
  if (!xXe(s.real))
    throw new Gsn(`${e}: ${t} is a link to a file not named .wasm and was not read`);
  return sQo(t, s, e, { most: REe, isSized: !0 });
}
export {
  Gsn,
  rQo,
  dVe,
  cBa,
  Iuo,
  TIe,
  zsn,
  $Hn,
  Y$e,
  vli,
  Eli,
  rns,
  Tli,
  sQo,
  cVe,
  uBa,
  Ksn,
  fBa,
  FUd,
  zjt,
  REe,
  HTt,
};
