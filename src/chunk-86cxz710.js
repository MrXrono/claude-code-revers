// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { bu, g, AP } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { bh } from "/$bunfs/root/chunk-e02svrb3.js";
import { IU } from "/$bunfs/root/chunk-7f6bn42b.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Se, St, Ky, O, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function R(n = !1) {
  "use no memo";
  let s = Se(IU),
    [o, t, i, , c] = AP(),
    r = c(n) ?? t.isVisible;
  return [o, r || s, i, c];
}
function TI({
  children: n,
  updatesWhenBackInView: s = !1,
  isEmpty: o = !1,
  needsTopInView: t = !1,
}) {
  "use no memo";
  let i = Se(bh),
    c = O(t),
    r = t || c.current,
    [x, h, m, a] = R(r),
    l = O(null),
    f = O(o),
    [, p] = Ky((y) => y + 1, 0),
    u = !h;
  if (l.current === null || (!u && (l.current.props.children !== n || f.current !== o)))
    l.current = e(g, { ref: x, display: o ? "none" : "flex", children: n });
  if (!u) (f.current = o), (c.current = t);
  let w = i?.columns,
    z = i?.rows;
  St(() => {
    if (u && !r && m()) p();
  }, [w, z, u, r, m]);
  let { subscribeLayout: L, subscribeFrames: T } = Se(bu),
    b = u && (s || r),
    d = r ? T : L;
  return (
    St(() => {
      if (!b) return;
      return d(() => {
        if (r ? a(!0) : m()) p();
      });
    }, [b, r, d, a, m]),
    l.current
  );
}
function A0(n) {
  "use no memo";
  let [s, o] = R(),
    t = O(n);
  if (o) t.current = n;
  return [s, t.current];
}
export { TI, A0 };
