// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { OOe } from "/$bunfs/root/chunk-jcvt2azr.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
class r {
  stampMs = 0;
  detachedSinceLastAttach = !1;
  reset() {
    (this.stampMs = 0), (this.detachedSinceLastAttach = !1);
  }
}
var s = new W(() => new r());
function a() {
  return s.of(F().host);
}
function RCi(e) {
  let t = a();
  if (e === 0) {
    t.reset();
    return;
  }
  if (t.detachedSinceLastAttach || t.stampMs === 0) t.stampMs = e;
  t.detachedSinceLastAttach = !1;
}
function ako() {
  a().detachedSinceLastAttach = !0;
}
function xCi() {
  return a().detachedSinceLastAttach;
}
function s4e() {
  return a().stampMs;
}
function lko(e) {
  return !1;
}
async function bpr() {
  for (;;) {
    let e = Date.now();
    if (!lko(e)) return;
    let { detachedSinceLastAttach: t, stampMs: o } = a(),
      c = t || o === 0 ? 500 : o + 500 - e;
    await G(Math.max(25, c) + 25);
  }
}
export { RCi, ako, xCi, s4e, lko, bpr };
