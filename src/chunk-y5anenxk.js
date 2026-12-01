// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { VZ } from "/$bunfs/root/chunk-fec5znh0.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { Hse, aNe } from "/$bunfs/root/chunk-qeqysmdn.js";
function qYe() {
  return pe() && Hse() && !VZ();
}
function QVd(t) {
  return qYe() && aNe(t);
}
var E = 750,
  l = 3000;
function ZVd() {
  return { debounceMs: E, maxWaitMs: l };
}
function eqd({
  news: t,
  subscribe: d,
  signal: o,
  settled: n,
  nothingToLingerFor: m,
  debounceMs: f,
  maxWaitMs: p,
}) {
  return new Promise((c) => {
    let r = !1,
      i,
      u,
      b = d(s);
    function e() {
      if (r) return;
      (r = !0),
        clearTimeout(i),
        clearTimeout(u),
        b(),
        o.removeEventListener("abort", e),
        n?.removeEventListener("abort", a),
        c();
    }
    function a() {
      s();
    }
    function s() {
      if (r || (t().length === 0 && n?.aborted !== !0)) return;
      if (n?.aborted === !0 && m?.() === !0) {
        e();
        return;
      }
      if ((clearTimeout(i), (i = setTimeout(e, f)), u === void 0)) u = setTimeout(e, p);
    }
    if (o.aborted) {
      e();
      return;
    }
    o.addEventListener("abort", e, { once: !0 }),
      n?.addEventListener("abort", a, { once: !0 }),
      s();
  });
}
export { qYe, QVd, ZVd, eqd };
