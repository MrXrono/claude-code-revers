// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { et, Ci } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { XV, HX, id, Aki } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { JXr } from "/$bunfs/root/chunk-gex1cjhc.js";
import { Dk, va } from "/$bunfs/root/chunk-4ebzwvmn.js";
import { I1 } from "/$bunfs/root/chunk-zr9e8c4h.js";
import { O, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function Z6(s = () => !0, u = !0) {
  I1(u);
  let i = Dk(),
    e = O(Date.now() + JXr()),
    t = Ci(),
    a = et(),
    { refusedWithin: f, noteRefused: c } = va(),
    { refusedWithin: m, noteRefused: p } = va();
  function d(n = !1, l = !1, R = XV) {
    let r = Date.now() < e.current;
    if (r) e.current = Date.now();
    let I = Math.max(i(), e.current),
      o = (r && (n || a)) || Aki(t, XV) || id(t, I, R);
    if (o || l || !s() || f() || m(HX)) {
      if ((c(), o || n)) p();
      return !0;
    }
    return !1;
  }
  return { refuseInput: d };
}
export { Z6 };
