// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B, ke, K, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Sy, hl, Hc, Oa, odn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { N_e, kg, cC, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { rYo, Uh } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Aa } from "/$bunfs/root/chunk-km97xqf9.js";
import { NH } from "/$bunfs/root/chunk-16659z4r.js";
import { y1 } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { b$a, oU, NXo, V0n, _jt, my, nct } from "/$bunfs/root/chunk-y3ygk339.js";
import { Wc } from "/$bunfs/root/chunk-abj28dzx.js";
import { Cy } from "/$bunfs/root/chunk-w7b06r1r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { lstatSync as S, mkdirSync as u } from "fs";
import { basename as d, dirname as i, isAbsolute as T, join as _ } from "path";
import {
  basename as f,
  dirname as l,
  isAbsolute as D,
  join as m,
  normalize as g,
  sep as a,
} from "path";
function fg() {
  let t = Cy();
  if (t.claudeTempDir !== void 0 && !K()) return t.claudeTempDir;
  let r = my(),
    n = re(),
    e = r;
  try {
    e = n.realpathSync(r);
  } catch {}
  return ((t.claudeTempDir = e + a), t.claudeTempDir);
}
function Fce() {
  return m(l(fg().replace(/[\\/]+$/, "")), `${b$a}${process.getuid?.() ?? 0}`);
}
function jke() {
  let t = Cy();
  if (t.childProcessTmpDir !== void 0 && !K()) return t.childProcessTmpDir;
  let r = nct(),
    n = re(),
    e = r;
  try {
    e = n.realpathSync(r);
  } catch {}
  return ((t.childProcessTmpDir = e + a), t.childProcessTmpDir);
}
function LR() {
  return Gqo(ke());
}
function Gqo(t) {
  return m(fg(), NXo(y1(t))) + a;
}
var J8e = "scratchpad";
function yen(t) {
  return m(fg(), V0n, _jt(t));
}
function VNe(t, r) {
  return t === V0n && /^\d{12}$/.test(r ?? "");
}
var h = /^(session|cse)(_(vrtx|bdrk))?(_(local|staging))?_01[1-9a-z]{22}$/,
  X9s = ".artifact-work";
function Dva() {
  let t = s.CLAUDE_CODE_SCRATCHPAD_DIR;
  return t && NH() && D(t) && g(t) === t && !t.endsWith(a) && f(t) === X9s && !odn(t) ? t : void 0;
}
function Mld(t) {
  return t.split(/[\\/]/).slice(0, -1).map(Aa).includes(X9s);
}
function Dld(t) {
  let r = t.split(/[\\/]/).map(Aa);
  return r.slice(0, -1).some((n, e) => {
    let c = r[e - 1] ?? "";
    return (
      n === J8e &&
      (ct(c) !== null || h.test(c) || c === Aa(B()) || VNe(r[e - 2], c)) &&
      /^claude(-\d+)?$/.test(r[e - 3] ?? "")
    );
  });
}
function w5r(t) {
  if (Oa(t) || Hc(t) || kg(cC, t, N_e()) !== void 0) return t;
  let r = re();
  try {
    return r.realpathSync(t);
  } catch {
    return t;
  }
}
var p = "started",
  Lva = 128,
  o = se(new Map(), (t) => t.clear());
function J9s(t) {
  return _(LR(), t, p);
}
function fOn(t) {
  return [i(i(t)), i(t), t];
}
function Q9s(t) {
  o.set(t, !1);
  try {
    let r = i(fOn(t)[0]);
    u(r, { recursive: !0, mode: 448 }), oU(r);
    for (let n of fOn(t)) {
      try {
        u(n, { mode: 448 });
      } catch (e) {
        if (b(e) !== "EEXIST") throw e;
      }
      if (!S(n).isDirectory()) return;
    }
    o.set(t, !0);
  } catch {}
}
function pOn() {
  return o;
}
function ckt(t) {
  try {
    if (We() || ct(t) === null || (rYo.reader?.("tengu_valiant_honey", !0) === !1 && !Uh()))
      return {};
    let r = J9s(t);
    if (!o.has(r)) {
      if (o.size >= Lva) return {};
      Q9s(r);
    }
    return o.get(r) ? { CLAUDE_CODE_CHILD_NOTES_DIR: r } : {};
  } catch {
    return {};
  }
}
function zqo() {
  let t = (Wc() ?? s).CLAUDE_CODE_CHILD_NOTES_DIR;
  return t !== void 0 &&
    T(t) &&
    t.endsWith(p) &&
    d(t) === p &&
    ct(d(i(t))) !== null &&
    !Sy(t) &&
    !hl(t) &&
    !Hc(t)
    ? t
    : void 0;
}
export {
  fg,
  Fce,
  jke,
  LR,
  Gqo,
  J8e,
  yen,
  VNe,
  X9s,
  Dva,
  Mld,
  Dld,
  w5r,
  Lva,
  J9s,
  fOn,
  Q9s,
  pOn,
  ckt,
  zqo,
};
