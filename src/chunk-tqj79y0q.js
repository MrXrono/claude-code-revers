// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { VG } from "/$bunfs/root/chunk-n8pccja5.js";
import { TIo, Tme, fv } from "/$bunfs/root/chunk-80fdvzwc.js";
import { md } from "/$bunfs/root/chunk-2jxdsqfy.js";
import { uxi } from "/$bunfs/root/chunk-2tr1dsf8.js";
import { Ka } from "/$bunfs/root/chunk-qeqysmdn.js";
import { tr } from "/$bunfs/root/chunk-w7t30t52.js";
function Rcn(o, e = !1) {
  return r(o, [
    ...(Ka() ? Tme() : []),
    ...(TIo() ? [fv] : []),
    ...(md() ? (VG() ?? []).filter(uxi) : []),
    ...(e ? l() : []),
  ]);
}
function l() {
  return [];
}
function EJa(o, e) {
  return r(
    o,
    [...(Ka() ? Tme() : []), ...(TIo() && !s.CLAUDE_CODE_SIMPLE ? [fv] : [])].filter(
      (t) => t.isEnabled() && !tr(e, t),
    ),
  );
}
function r(o, e) {
  if (e.length === 0) return o;
  let t = new Set(o.map((i) => i.name)),
    n = e.filter((i) => !t.has(i.name));
  return n.length > 0 ? [...o, ...n] : o;
}
export { Rcn, EJa };
