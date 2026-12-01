// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { aAt } from "/$bunfs/root/chunk-km97xqf9.js";
import { fh } from "/$bunfs/root/chunk-gex1cjhc.js";
function t() {
  return process.stdout.isTTY === !0 && process.stderr.isTTY === !0;
}
function e(r, n, i) {
  return i === void 0 || (t() && (i === "" || !fh())) ? `${r} ${n}` : i + n;
}
function PO(r, n) {
  return e(Fe.tick, r, n);
}
function Ad(r, n) {
  return e(Fe.cross, r, n);
}
function l_(r, n) {
  return e(Fe.warning, r, n);
}
function aWn(r) {
  return `${t() ? Fe.circle : Fe.cross} ${r}`;
}
function h8(r) {
  return `  ${t() ? aAt : Fe.pointer} ${r}`;
}
function tq(r, n) {
  return PO(t() ? r.replace(/^Successfully (\p{Ll})/u, (i, s) => s.toUpperCase()) : r, n);
}
export { PO, Ad, l_, aWn, h8, tq };
