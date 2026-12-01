// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wR } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Ex, mK, TN } from "/$bunfs/root/chunk-vxqrhcwk.js";
import { Aa } from "/$bunfs/root/chunk-km97xqf9.js";
import { dae, eNa } from "/$bunfs/root/chunk-3qwvswtn.js";
import { lk, Pno } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { AYe } from "/$bunfs/root/chunk-jmttc0gz.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { sep as u } from "path";
var l = ["/proc", "/sys", "/dev"],
  g = /(?:^|[\\/])\.\.namedfork(?:[\\/]|$)/i;
function sKs(e) {
  return l.some((r) => e === r || e.startsWith(r + u));
}
function Grt(e) {
  return g.test(e);
}
import { realpath as p } from "fs/promises";
import { basename as m, dirname as _, resolve as c } from "path";
var zrt = 4096;
function f(e) {
  return p(e).catch(() => {
    return;
  });
}
async function u3(
  e,
  r,
  { attached: t = !1, readable: n = !1, secretStores: o = !1, realDirectory: i = f } = {},
) {
  if (sKs(r) || (n ? d(r) : await F1o(r, i))) return "own_or_device";
  if (!t && (Ex(e) || (r !== e && Ex(r)) || (o && [e, r].some((s) => TN(s) || mK(s)))))
    return "credential_name";
  return Grt(e) || Grt(r) ? "named_fork" : void 0;
}
async function xAn(e, r) {
  return (await u3(e, r)) !== void 0;
}
async function F1o(e, r = f) {
  if (d(e)) return !0;
  let t = a(e);
  for (let n of [...lk(), _(dae)]) {
    let o = a((await r(n)) ?? c(n));
    if (t.some((i) => o.some((s) => i === s || i.startsWith(`${s}/`)))) return !0;
  }
  return !1;
}
async function iKs(e, r) {
  let t = a((await f(r)) ?? c(r));
  for (let n of a(e)) {
    let o = t.find((i) => n.startsWith(`${i}/`));
    if (o !== void 0) return n.slice(o.length + 1).split("/");
  }
  return;
}
function d(e) {
  return AYe(e) || D(m(e));
}
function w(e) {
  return e.normalize("NFC").split(/[\\/]/).map(Aa).join("/");
}
function a(e) {
  return C([e, wR(e)]).map(w);
}
function D(e) {
  let r = Aa(e);
  if (/^\.claude.*\.json/.test(r)) return !0;
  return [...Pno, ...eNa.map((t) => m(t))].some((t) => {
    let n = Aa(t);
    return r === n || r === `${n}~` || r.startsWith(`${n}.`);
  });
}
export { sKs, Grt, zrt, u3, xAn, F1o, iKs };
