// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Tnr, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b, q, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ff } from "/$bunfs/root/chunk-2k2hej3w.js";
import { up } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { wb } from "/$bunfs/root/chunk-fec5znh0.js";
import { lM } from "/$bunfs/root/chunk-gw60eh8h.js";
import { RVe } from "/$bunfs/root/chunk-km97xqf9.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { readdir as m, rm as D, stat as C } from "fs/promises";
import { delimiter as _, join as a } from "path";
var p = "plugins",
  l = "cowork_plugins";
function u() {
  if (Tnr()) return l;
  if (s.CLAUDE_CODE_USE_COWORK_PLUGINS) return l;
  return p;
}
function wat() {
  return u() === p && !s.CLAUDE_CODE_PLUGIN_CACHE_DIR;
}
function qOn() {
  return u() === l;
}
function wc() {
  let e = s.CLAUDE_CODE_PLUGIN_CACHE_DIR;
  if (e) return up(e);
  return a(ot(), u());
}
function CK() {
  let e = s.CLAUDE_CODE_PLUGIN_SEED_DIR;
  if (!e) return [];
  return e.split(_).filter(Boolean).map(up);
}
function Jke(e) {
  return e.replace(/[^a-zA-Z0-9\-_]/g, "-");
}
function N3(e) {
  return Jke(e).toLowerCase();
}
function bat(e) {
  let r = lM(Ff(e));
  return r.startsWith(RVe) || Jke(r).toLowerCase().startsWith(RVe);
}
function xro(e) {
  return Jke(lM(Ff(e))).toLowerCase();
}
function P3r(e, r) {
  return Jke(e).toLowerCase() === Jke(r).toLowerCase();
}
function dcd(e, r) {
  return `installed_plugins.set-aside.${e.toISOString().slice(0, 10)}.${r}.json`;
}
function O3r(e) {
  return /^installed_plugins\.set-aside\.\d{4}-\d{2}-\d{2}\.[0-9a-f]{12}\.json$/.test(e);
}
function ccd(e, r) {
  return `installed_plugins.unreadable.${e.toISOString().slice(0, 10)}.${r}.kept`;
}
function I3r(e) {
  return /^installed_plugins\.unreadable\.\d{4}-\d{2}-\d{2}\.[0-9a-f]{12}\.kept$/.test(e);
}
var L$t = "signed-required-list.json";
function Gw(e) {
  return a(wc(), "data", Jke(e));
}
function S9e(e) {
  let r = Gw(e);
  if (K()) return r;
  return (re().mkdirSync(r), r);
}
function ucd(e) {
  try {
    return S9e(e);
  } catch (r) {
    return (
      t(`Could not make the data folder of plugin ${e}, so its path is kept in the text: ${r}`, {
        level: "warn",
      }),
      Gw(e)
    );
  }
}
async function F4o(e, { throwIfUnreadable: r = !1 } = {}) {
  let i = Gw(e),
    n = 0,
    g = async (o) => {
      for (let c of await m(o, { withFileTypes: !0 })) {
        let f = a(o, c.name);
        if (c.isDirectory()) await g(f);
        else
          try {
            n += (await C(f)).size;
          } catch {}
      }
    };
  try {
    await g(i);
  } catch (o) {
    if (r) {
      if ((await wb(i)) === "gone") return null;
      throw o;
    }
    if (_n(o)) return null;
    throw o;
  }
  if (n === 0) return null;
  return { bytes: n, human: wn(n) };
}
async function $4o(e) {
  let r = Gw(e);
  try {
    return (await D(r, { recursive: !0 }), "removed");
  } catch (i) {
    if (q(i)) return "absent";
    return (t(`Failed to delete plugin data dir ${r}: ${d(i)}`, { level: "warn" }), "failed");
  }
}
async function fcd(e) {
  let r = a(wc(), "data"),
    i = Jke(e).toLowerCase();
  try {
    return (await m(r)).filter((n) => n.toLowerCase() === i).map((n) => a(r, n));
  } catch (n) {
    return q(n) || b(n) === "ENOTDIR" ? [] : void 0;
  }
}
async function U4o(e) {
  return (await wb(Gw(e))) === "gone";
}
export {
  wat,
  qOn,
  wc,
  CK,
  Jke,
  N3,
  bat,
  xro,
  P3r,
  dcd,
  O3r,
  ccd,
  I3r,
  L$t,
  Gw,
  S9e,
  ucd,
  F4o,
  $4o,
  fcd,
  U4o,
};
