// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ko } from "/$bunfs/root/chunk-spp0288m.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Rs, Rr, AWt } from "/$bunfs/root/chunk-km97xqf9.js";
import { pD } from "/$bunfs/root/chunk-h0xwr7tc.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Gce, Wro, N$t } from "/$bunfs/root/chunk-hbh2z188.js";
import { fQo } from "/$bunfs/root/chunk-tyqzft6c.js";
import { aU } from "/$bunfs/root/chunk-ypspyge0.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var q4o = ko();
var Y4o = se(ze(), (e) => {
  e.clear();
});
function s() {
  let e = ko();
  return {
    get: e.get,
    set(n) {
      e.set(n), Y4o.emit();
    },
  };
}
var zPe = se(s(), (e) => e.set(void 0)),
  xcd = se(ko(), (e) => e.set(void 0)),
  fTa = se(ko(), (e) => e.set(void 0));
function tIn(e, n, o) {
  let t = fTa.get();
  if (t === void 0 || t.ids.size === 0) return { managedIds: n, order: o };
  return {
    managedIds: t.ids.has(e) ? N$t(e, n) : n,
    order: {
      ...o,
      prepend: t.prepend ?? (o.from.prepend === "user" ? [] : o.prepend),
      append: t.append ?? (o.from.append === "user" ? [] : o.append),
      from: { prepend: "policy", append: "policy" },
    },
  };
}
var Pcd = se(ko(), (e) => e.set(void 0)),
  Fro = se(ko(), (e) => e.set(void 0)),
  Ocd = se(ko(), (e) => e.set(void 0));
function $ro(e) {
  let n = zPe.get()?.get(e.pluginStorageId);
  return n !== void 0 &&
    n.plugin.name === e.pluginName &&
    (Rr(e.pluginStorageId) === Rs || AWt(e.pluginStorageId)) &&
    q4o.get() !== void 0 &&
    pD(e.pluginStorageId) === void 0
    ? n
    : void 0;
}
var r = se(ko(), (e) => e.set(void 0)),
  d = ({ source: e }) =>
    Gce({ source: e }) && !r.get()?.some((n) => n.source === e && n.mayBeRequired);
function Icd() {
  let e = r.get(),
    n = e?.filter(d).map((o) => o.source) ?? [];
  return e
    ?.filter((o) => o.mayBeRequired && Wro(n, o.source))
    .map((o) => `|${o.source}`)
    .concat(n);
}
function pTa() {
  let e = [...(zPe.get()?.values() ?? [])].flatMap(({ plugin: o }) =>
      $ro({ pluginName: o.name, pluginStorageId: o.source }) === void 0 ? [] : [o],
    ),
    n = new Set(e.map((o) => o.source));
  return n.size === 0 ? e : [...e, ...(r.get() ?? []).filter(({ source: o }) => !n.has(o))];
}
var bd = (e) => e.link !== void 0;
function H$t(e) {
  let n = zPe.get();
  return n !== void 0 && !bd(e) && n.get(e.args.pluginStorageId)?.plugin.name !== e.args.pluginName;
}
var J7s = ko();
var Q7s = ko();
function $l(e) {
  if (H$t(e)) return !1;
  let n = Z().admissionText;
  if ((e.judgedUnder ?? null) === n) return !0;
  let o = e.args.pluginStorageId;
  return aU(o) || (e.args.sealed === !0 && Q7s.get()?.(o) === !0) || !fQo(o, J7s.get()?.() ?? null);
}
export { q4o, Y4o, zPe, xcd, fTa, tIn, Pcd, Fro, Ocd, $ro, Icd, pTa, bd, H$t, J7s, Q7s, $l };
