// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nr, i8, $Te } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ps } from "/$bunfs/root/chunk-gbyrvd0p.js";
import { Ds } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Vj, oue } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Per } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { RH } from "/$bunfs/root/chunk-km97xqf9.js";
import { wE, sR, ge, vd, Vdt, hr, Uv, T$e } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Dd } from "/$bunfs/root/chunk-tn1atrfe.js";
import { s6o } from "/$bunfs/root/chunk-vdc6ewz6.js";
import { _9e } from "/$bunfs/root/chunk-27cr6c2m.js";
import { IS } from "/$bunfs/root/chunk-48jftcjh.js";
import { SO } from "/$bunfs/root/chunk-y7w6vvz5.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
function u(o) {
  return o;
}
function ocd() {
  return null;
}
function rcd(o) {
  return !1;
}
function k3r(o) {
  return null;
}
var c = "cli";
class g {
  snapshotKey = () => c;
  snapshotsBySessionId = new Map();
  setSnapshotKey(o) {
    this.snapshotKey = o;
  }
  current() {
    let o = this.snapshotKey(),
      t = this.snapshotsBySessionId.get(o);
    if (!t) (t = { initialHooksConfig: null }), this.snapshotsBySessionId.set(o, t);
    return t;
  }
  store(o) {
    let t = this.current();
    if (((t.initialHooksConfig = o), IS() || Per()))
      t.userHooksConfig = ge("userSettings")?.hooks ?? {};
    else delete t.userHooksConfig;
    try {
      t.policyHooksConfig = ge("policySettings")?.hooks ?? {};
    } catch {
      t.policyHooksConfig = "unreadable";
    }
  }
  evict(o) {
    if (o === c) return;
    this.snapshotsBySessionId.delete(o);
  }
}
var S = new W(() => new g());
function e() {
  return nr(S);
}
function vkt() {
  let o = ge("policySettings"),
    t = _9e();
  return t === null
    ? o
    : {
        ...o,
        disableAllHooks: t.disableAllHooks || o?.disableAllHooks,
        allowManagedHooksOnly: t.allowManagedHooksOnly || o?.allowManagedHooksOnly,
      };
}
function r() {
  let o = vkt();
  if (o?.disableAllHooks === !0) return {};
  if (o?.allowManagedHooksOnly === !0 || Ds()) return o?.hooks ?? {};
  if (Dd("hooks")) return o?.hooks ?? {};
  let t = hr();
  if (t.disableAllHooks === !0) {
    if (!v3r()) return o?.hooks ?? {};
    return i();
  }
  if (wE()) return i();
  return u(t.hooks ?? {});
}
var f = ["userSettings", "flagSettings", "policySettings"];
function i() {
  return H(f.filter(Yt).map((o) => ge(o)?.hooks));
}
function R4o(o, t) {
  let s = new Set((i()[t] ?? []).map(Ps));
  return o.filter((n) => s.has(Ps(n)));
}
function H(o) {
  let t = {};
  for (let s of o) for (let [n, l] of SO(s ?? {})) t[n] = [...(t[n] ?? []), ...(l ?? [])];
  return t;
}
function v3r() {
  return d() && !Og();
}
function GEa() {
  return d() && Og();
}
function d() {
  if (!(IS() || Per()) || Ds() || Dd("hooks") || hr().disableAllHooks !== !0) return !1;
  return vkt()?.allowManagedHooksOnly !== !0 && !wro();
}
function wro() {
  return f.filter(Yt).some((o) => ge(o)?.disableAllHooks === !0);
}
function Jk(o = hr().disableAllHooks) {
  return Ds() || WPe(o);
}
function WPe(o = hr().disableAllHooks) {
  let t = vkt();
  if (t?.allowManagedHooksOnly === !0) return !0;
  if (o === !0 && t?.disableAllHooks !== !0) return !0;
  return !1;
}
function Uen() {
  return k() || Og();
}
function k() {
  return Ds() || vkt()?.allowManagedHooksOnly === !0;
}
function zEa() {
  return lh() || k() || Dd("hooks");
}
function m() {
  return vd("userSettings");
}
function KEa() {
  let o = m();
  return o?.disableAllHooks === !0 || (o === null && sR("userSettings").length > 0);
}
function Og() {
  return T$e(Uv()).length > 0 || (i8() && Vdt());
}
function E3r() {
  return Uen() || Dd("hooks");
}
function lh() {
  return Vj() || vkt()?.disableAllHooks === !0;
}
function Yke() {
  return lh() || WPe();
}
function VEa() {
  e().store(r()), $Te();
}
function ZNe(o) {
  Bo(o), e().store(r()), $Te();
}
async function x4o() {
  if ((ZNe(), await oue())) RH(), e().store(r()), $Te();
}
async function bro(o) {
  let t = await s6o(o);
  try {
    if (await oue()) RH();
    e().store(r()), $Te();
  } finally {
    t?.();
  }
}
function* P4o() {
  for (let o of e().snapshotsBySessionId.values())
    if (o.initialHooksConfig !== null) yield o.initialHooksConfig;
}
function YP() {
  let o = e().current();
  if (o.initialHooksConfig === null) Bo(), e().store(r()), $Te();
  return o.initialHooksConfig;
}
function Lge() {
  return (YP(), e().current().policyHooksConfig ?? "unreadable");
}
function WOn() {
  return (YP(), e().current().userHooksConfig ?? (IS() ? (ge("userSettings")?.hooks ?? {}) : {}));
}
export {
  ocd,
  rcd,
  k3r,
  vkt,
  R4o,
  v3r,
  GEa,
  wro,
  Jk,
  WPe,
  Uen,
  zEa,
  KEa,
  Og,
  E3r,
  lh,
  Yke,
  VEa,
  ZNe,
  x4o,
  bro,
  P4o,
  YP,
  Lge,
  WOn,
};
