// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { TTe, cr, p0, Gr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { CCt, ITe, emo } from "/$bunfs/root/chunk-43b9tehq.js";
var s = "tengu_zazzy_music";
function FFn() {
  return Ir(s, !0);
}
class i {
  read = null;
}
var o = new i();
function Axd(t) {
  o.read = t;
}
function Cxd() {
  return o.read !== null;
}
function Rxd(t) {
  return o.read?.(t) ?? null;
}
function aGt(t) {
  let e = p0(t);
  return Gr(e) ? cr : e;
}
function zer(t) {
  let e = emo(t);
  return (
    e.includes("\\") ||
    /%[0-9A-Fa-f]{2}/.test(e) ||
    e.split(/[/?#]/).some((n) => n === "." || n === "..")
  );
}
function zza(t) {
  let e = t.trimStart(),
    n = /^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(e);
  if (n === null || /^https?$/i.test(n[1] ?? "")) return CCt(e);
  return CCt(n[0] + emo(e.slice(n[0].length)));
}
function kTe(t) {
  if (t.includes("%00") || t.includes("\x00")) return !0;
  if (TTe(t)) return !0;
  let e = [ITe(t)?.host, ITe(t, { asRewritten: !0 })?.host];
  if (t.includes("://")) e.push(CCt(t.trimStart())?.hostname || void 0, zza(t)?.hostname || void 0);
  let n = e.map((r) => (r === void 0 ? null : aGt(r)));
  return n.some((r) => r !== n[0]);
}
export { aGt, zer, zza, kTe, FFn, Axd, Cxd, Rxd };
