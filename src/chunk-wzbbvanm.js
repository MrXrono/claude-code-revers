// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lqe, ke, lr, kO, Lut, K, Fnr } from "/$bunfs/root/chunk-j1694q4f.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { cn, jUe, WTe, Qnr } from "/$bunfs/root/chunk-8e8ebty4.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { Ni } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { AsyncLocalStorage as k } from "async_hooks";
import { realpathSync as O, statSync as h } from "fs";
import { win32 as f } from "path";
var i = new k(),
  uCt = "walked:",
  x2a = `${uCt}root:`,
  v = /^(?:[A-Za-z]:[\\/]|[\\/]{2}[^\\/?.][^\\/]*[\\/]+[^\\/]+[\\/]?)$/;
function pPd(e) {
  return e.startsWith(uCt) ? e.split(":").slice(3).join(":") : e;
}
function jp(e, n) {
  return i.run({ cwd: cn(e) }, n);
}
async function JVe(e, n) {
  let t = d(),
    r = n === !0 ? t?.call : void 0,
    o =
      (typeof n === "string" ? n : void 0) ??
      (r === void 0 ? t?.call?.movedInside : void 0) ??
      ii();
  if (o === null) return e();
  let l = yut(o),
    a = {
      outer: t,
      isOver: !1,
      look: r?.look ?? l,
      staysPut: !1,
      continuesOuter: r !== void 0,
      changedSinceOuter: r !== void 0 && r.look.physical !== l.physical,
    };
  try {
    return await i.run({ cwd: o, call: a }, e);
  } finally {
    a.isOver = !0;
  }
}
function mPd() {
  let e = i.getStore()?.call;
  if (e !== void 0) e.staysPut = !0;
}
function tln() {
  let e = i.getStore()?.call;
  if (e !== void 0) e.staysPut = !1;
}
function hut(e) {
  let n = x();
  return n === void 0 ? i.exit(e) : i.run(n, e);
}
function gut() {
  let e = d();
  return e?.call === void 0 ? void 0 : e.cwd;
}
function hPd() {
  return d()?.call?.look.physical;
}
function Jss(e) {
  let n = d()?.call;
  return n === void 0 || (e !== !1 && n.look.physical === e && !n.changedSinceOuter);
}
function Qss(e) {
  let n = d()?.call?.look;
  if (n?.notVouched !== void 0) return { atHold: !0, found: n.notVouched };
  if (e.notVouched !== void 0) return { atHold: !1, found: e.notVouched };
  if (e.physical === null) return { atHold: !1, found: "deleted" };
  if (e.physical === void 0) return { atHold: !1, found: "unexaminable" };
  return {
    atHold: !1,
    found:
      typeof n?.physical === "string" && n.physical.startsWith(uCt) && e.physical.startsWith(uCt)
        ? "identity_changed"
        : "led_elsewhere",
  };
}
async function Zss(e) {
  return K() ? { physical: void 0 } : m(e, await WTe(e));
}
function yut(e) {
  return K() ? { physical: void 0 } : m(e, jUe(e));
}
function nln(e) {
  return vt() ? e() : i.exit(e);
}
function P2a(e, n) {
  return jp(e ?? fe(), n);
}
function cMe(e, n) {
  return e === null ? n() : P2a(e.cwd, n);
}
function UW() {
  return x() !== void 0;
}
function fCt(e) {
  let n = cn(e),
    t = d();
  if (t?.call !== void 0) {
    let r = yut(n),
      o = !1;
    while (t?.call !== void 0) {
      if (((o ||= t.call.staysPut), o)) t.call.movedInside = n;
      else (t.cwd = n), (t.call.look = r), (t.call.movedInside = void 0);
      (o &&= t.call.continuesOuter), (t = y(t.call.outer));
    }
  }
  if (t) t.cwd = n;
  else Lut(e);
}
function eis(e) {
  let n = i.getStore();
  if (n?.call === void 0 || n.call.isOver || n.call.staysPut) return !1;
  return ((n.cwd = cn(e)), (n.call.look = yut(n.cwd)), (n.call.movedInside = void 0), !0);
}
function str() {
  return d()?.cwd ?? kO();
}
function ii() {
  if (d()?.cwd === void 0 && lr() === null) return null;
  return fe();
}
function fe() {
  try {
    return str();
  } catch (e) {
    if (lqe(e) && lr() === null) throw e;
    return ke();
  }
}
function _ut() {
  return !UW() && vt() ? void 0 : fe();
}
function oln(e) {
  return Fnr() ?? e;
}
function g(e) {
  return UW() ? e : oln(e);
}
function rln() {
  return g(fe());
}
function tis() {
  try {
    let e = ii();
    return e === null ? null : g(e);
  } catch {
    return null;
  }
}
function y(e) {
  let n = e;
  while (n?.call?.isOver === !0) n = n.call.outer;
  return n;
}
function d() {
  return y(i.getStore());
}
function x() {
  let e = d();
  while (e?.call !== void 0) e = y(e.call.outer);
  return e;
}
function m(e, n) {
  if (n.real !== void 0) return { physical: n.real };
  let t = (r) => (n.code === "ENOENT" ? { physical: null } : C(r));
  switch (n.code) {
    case "EPERM":
    case "EACCES":
      return { physical: void 0 };
    case "ENOENT":
    case "UNKNOWN":
    case "EUNKNOWN":
    case "EISDIR":
      return t({ kind: "lookup", code: n.code });
    default:
      return C({ kind: "lookup", code: n.code });
  }
}
function C(e) {
  return { physical: !1, notVouched: e };
}
export {
  uCt,
  x2a,
  pPd,
  jp,
  JVe,
  mPd,
  tln,
  hut,
  gut,
  hPd,
  Jss,
  Qss,
  Zss,
  yut,
  nln,
  P2a,
  cMe,
  UW,
  fCt,
  eis,
  str,
  ii,
  fe,
  _ut,
  oln,
  rln,
  tis,
};
