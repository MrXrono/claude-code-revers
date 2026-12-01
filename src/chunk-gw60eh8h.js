// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Jz, LE, Hc, xM } from "/$bunfs/root/chunk-8e8ebty4.js";
import { ot, La } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Cp } from "/$bunfs/root/chunk-09sg9z2y.js";
import { jD } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { PH, ut } from "/$bunfs/root/chunk-damdrea3.js";
import { relative as K, sep as R } from "path";
import { isAbsolute as E } from "path";
var $Tt = ".claude-plugin-link",
  Hli = f(() =>
    u({
      target: o()
        .min(1)
        .max(4096)
        .refine((e) => E(e), { message: "must be an absolute path" })
        .refine((e) => !xM(e) && !Hc(e), { message: "must be a local path" })
        .refine((e) => !Jz(e), { message: "must be canonical" }),
    }),
  ),
  pQo = `
[mode: link]`;
import { isAbsolute as k, join as s, relative as x, sep as l } from "path";
import { isAbsolute as N, join as h, relative as d, sep as C } from "path";
function Vjt() {
  let e = La();
  return e === null ? null : h(e, "skills");
}
function _(e) {
  let r = Vjt();
  if (r === null) return !1;
  let n = d(r, e);
  return n !== "" && n !== ".." && !n.startsWith(`..${C}`) && !N(n);
}
function S(e) {
  let r = Vjt();
  if (r === null || !_(e)) return null;
  let n = d(r, e).split(C);
  return PH(n) && h(r, ...n) === e ? n : null;
}
function Nli(e) {
  let r = S(e);
  return r === null ? null : ut.userConfigDir("skills", r);
}
function QTd(e) {
  let r = S(e);
  return r === null ? null : { namespace: "userConfigDir", dir: "skills", relPath: r };
}
var vH = ".orphaned_at",
  Qg = ".in_use",
  WHn = ".gcs-sha",
  EW = ".links_materialized";
function c() {
  return s(ot(), "plugins", "cache");
}
function p(e, r) {
  let n = c();
  if (r !== n) return null;
  let t = x(n, e);
  if (t === "" || t === ".." || t.startsWith(`..${l}`) || k(t)) return null;
  let i = t.split(l);
  return s(n, ...i) === e ? i : null;
}
function g(e) {
  return e.endsWith(".zip");
}
function n_e(e, r) {
  let n = p(e, r);
  if (n === null || n.length !== 3 || n[2] === void 0 || !PH(n) || g(n[2])) return null;
  let [t, i, a] = n;
  return { marketplace: t, plugin: i, version: a };
}
function ZTd(e) {
  return (
    e.namespace === "pluginCache" &&
    e.marketplace !== void 0 &&
    e.plugin !== void 0 &&
    e.version !== void 0 &&
    e.relPath === void 0
  );
}
function Huo(e, r) {
  let n = n_e(e, r);
  return n === null ? null : { namespace: "pluginCache", ...n };
}
function eAd(e, r) {
  let n = [e.marketplace, e.plugin, e.version];
  if (r !== c() || !PH(n) || g(e.version)) return null;
  return s(r, ...n);
}
function A(e, r) {
  let n = p(e, r);
  if (n === null || n.length < 4 || n[2] === void 0 || !PH(n) || g(n[2])) return null;
  let [t, i, a, ...y] = n;
  return ut.pluginCache(t, i, a, y);
}
function mQo(e, r) {
  return A(e, r) ?? Nli(e);
}
function pns(e, r) {
  return m(r) ? ut.pluginRegistry(e) : null;
}
function Fli(e, r, n) {
  return m(n) && PH([e]) ? ut.marketplaceCache(e, r) : null;
}
function m(e) {
  return e === s(ot(), "plugins");
}
function F(e, r) {
  if (!m(r)) return null;
  let n = s(r, "marketplaces"),
    t = x(n, e);
  if (t === "" || t === ".." || t.startsWith(`..${l}`) || k(t)) return null;
  let i = t.split(l);
  return s(n, ...i) === e ? i : null;
}
function hQo(e, r) {
  let n = F(e, r);
  if (n === null || n.length < 2 || n[0] === void 0 || !PH(n)) return null;
  return ut.marketplaceTree(n[0], n.slice(1));
}
function tAd(e) {
  return e === s(ot(), "plugins", "asset-cache") ? { namespace: "pluginAssetCache" } : null;
}
function mns(e, r) {
  if (e === r) return r === c() ? { namespace: "pluginCache" } : null;
  let n = p(e, r);
  if (n === null || n.length > 2 || !PH(n)) return null;
  let [t, i] = n;
  return i === void 0
    ? { namespace: "pluginCache", marketplace: t }
    : { namespace: "pluginCache", marketplace: t, plugin: i };
}
var qjt = new Set([$Tt, Qg, vH]);
function lM(e) {
  return Cp(LE(e), ". ");
}
function Sct(e, r) {
  let n = lM(e);
  if (r.has(n)) return !0;
  for (let t of r) if (jD(n, t)) return !0;
  return !1;
}
function RIe(e) {
  return lM(e) === "node_modules";
}
var wct = ".mcpb-cache",
  woe = `it leads into ${wct}, which Claude Code may have overwritten when it unpacked the plugin's MCP bundles; the plugin's author needs to move it to another folder`;
function bct(e) {
  return lM(e) === wct;
}
function kct(e, r) {
  return K(e, r).split(R).some(bct);
}
export {
  $Tt,
  Hli,
  pQo,
  Vjt,
  Nli,
  QTd,
  vH,
  Qg,
  WHn,
  EW,
  n_e,
  ZTd,
  Huo,
  eAd,
  mQo,
  pns,
  Fli,
  hQo,
  tAd,
  mns,
  qjt,
  lM,
  Sct,
  RIe,
  wct,
  woe,
  bct,
  kct,
};
