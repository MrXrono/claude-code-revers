// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, xfi, k0, SMe } from "/$bunfs/root/chunk-j1694q4f.js";
import { Cas } from "/$bunfs/root/chunk-8e8ebty4.js";
import { qXe, _Zo } from "/$bunfs/root/chunk-km97xqf9.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { createHash as f } from "crypto";
import { basename as l, join as g } from "path";
function HA() {
  return k0() ?? g(SMe() ?? DAn(), B());
}
function DAn() {
  return g(ot(), "uploads");
}
function Sse() {
  return [DAn(), SMe() ?? _Zo()];
}
function xHt(e, t) {
  return `${e}-${A(t)}`;
}
function oQn(e) {
  return f("sha256").update(e.toLowerCase()).digest("hex").slice(0, 8);
}
var m = new RegExp(`(?!${qXe})[^]`, "gu"),
  a = 1024,
  u = 64;
function G1o(e) {
  let t = l(e),
    n =
      (t.length <= a
        ? t
        : t.slice(0, a - u).replace(/[\uD800-\uDBFF]$/, "") +
          t.slice(-u).replace(/^[\uDC00-\uDFFF]/, "")
      )
        .normalize("NFC")
        .replace(m, "_")
        .replace(/(^|[._-])\p{M}+/gu, "$1_")
        .replace(/(\p{M}{8})\p{M}+/gu, "$1_") || "attachment",
    r = n.lastIndexOf("."),
    o = r > 0 && Buffer.byteLength(n.slice(r)) <= 16 ? n.slice(r) : "",
    s = 200 - Buffer.byteLength(o),
    i = "";
  for (let c of o ? n.slice(0, r) : n) {
    if (((s -= Buffer.byteLength(c)), s < 0)) break;
    i += c;
  }
  return i + o;
}
var d = /^[A-Za-z0-9_-]{8}-/;
function p(e) {
  return Cas(e.replace(/_+$/, ""));
}
function A(e) {
  return p(e) ? e + "_" : e;
}
function ZYl(e) {
  let t = e.replace(d, "");
  if (t.endsWith("_") && p(t)) return t.slice(0, -1);
  return t || e;
}
var _ = 1024;
function Qjr(e, t) {
  let n = xfi();
  if (!n.has(e) && n.size >= _) {
    let r = n.keys().next().value;
    if (r !== void 0) n.delete(r);
  }
  n.set(e, t);
}
function gXt(e) {
  return xfi().get(e);
}
export { HA, DAn, Sse, xHt, oQn, G1o, ZYl, Qjr, gXt };
