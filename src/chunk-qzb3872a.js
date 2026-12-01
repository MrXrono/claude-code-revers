// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { y1, mI, oP, Wv } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { uk, Q8s } from "/$bunfs/root/chunk-6jg5rae5.js";
import { HO } from "/$bunfs/root/chunk-k50fr7wn.js";
import { dirname as v, join as a } from "path";
import { realpath as f } from "fs";
import { promisify as m } from "util";
var h = m(f.native);
function c(e) {
  return /^[A-Za-z0-9_-]{1,128}$/.test(e) ? e : y1(e) || "empty-id";
}
async function d(e, t, { isRootResolved: n = !1 } = {}) {
  return n ? cn(e) : Wv(e, HO(t));
}
async function tpl(e, t, n, i) {
  return a(oP(await d(e, n, i)), _bs(t));
}
async function npl(e, t, n, i) {
  let o = await d(e, n, i),
    p = a(oP(o), _bs(t)),
    r = mI(o),
    s = n === void 0 ? void 0 : bMi(r, t);
  return {
    path: p,
    projectKey: r,
    v5: n === void 0 || s === void 0 ? void 0 : { backend: n, key: s },
  };
}
function bMi(e, t) {
  let n = ut.dirSyncRecord(e, c(t));
  return uk(n) === void 0 ? n : void 0;
}
function _bs(e) {
  return `${c(e)}${Q8s}`;
}
export { tpl, npl, bMi, _bs };
