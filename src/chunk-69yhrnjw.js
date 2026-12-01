// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { oR } from "/$bunfs/root/chunk-831b47zw.js";
import { et, g, n, ku } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Au } from "/$bunfs/root/chunk-km97xqf9.js";
import { s5 } from "/$bunfs/root/chunk-e02svrb3.js";
import { ua } from "/$bunfs/root/chunk-cfbf51xx.js";
import { sh } from "/$bunfs/root/chunk-tpf1mmqg.js";
import { am } from "/$bunfs/root/chunk-ena3eadq.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { be, D, O, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var L = 500,
  m = 5000;
function Ucn() {
  let t = et(),
    r = s5(),
    o = ua();
  return be(() => {
    if (!t) return;
    let l = oR.of(o),
      i = Date.now();
    if (i - l.lastBellAt < L) return;
    (l.lastBellAt = i), r.notifyBell();
  }, [t, r, o]);
}
V();
var B = 600;
function a(t, r = B) {
  let o = sh(t),
    [l, i] = ku(t && o ? r : null, t);
  if (!t || !o) return [l, !0];
  let s = Math.floor(i / r) % 2 === 0;
  return [l, s];
}
function ple({ isError: t, isNeutral: r = !1, isUnresolved: o, shouldAnimate: l }) {
  let i = am(),
    [s, p] = a(l && !i),
    u = o && l && i,
    f = Ucn(),
    c = O(null);
  return (
    D(() => {
      if (o) c.current ??= Date.now();
      else if (c.current !== null) {
        if (Date.now() - c.current > m) f();
        c.current = null;
      }
    }, [o, f]),
    e(g, {
      ref: s,
      minWidth: 2,
      children: e(n, {
        "aria-label": t && !r ? "tool error:" : "tool:",
        color: u ? "text" : o || r ? void 0 : t ? "error" : "success",
        dimColor: (o && !u) || r,
        children: !l || p || t || !o ? Au : " ",
      }),
    })
  );
}
export { Ucn, ple };
