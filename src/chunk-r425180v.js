// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { m8 } from "/$bunfs/root/chunk-508nz7x0.js";
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { Dxt, wjn, co, g, AP } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { IU } from "/$bunfs/root/chunk-7f6bn42b.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Se, St, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function iG({
  children: x,
  lock: o = "always",
  restartKey: i,
  maxRows: R = Number.POSITIVE_INFINITY,
}) {
  let [w, { isVisible: y }, H] = AP(),
    { rows: r, columns: s } = Ke(),
    m = O(null),
    [t, u] = _({ minHeight: 0, rows: r, columns: s, restartKey: i }),
    f = o === "always" && (t.rows !== r || t.columns !== s || t.restartKey !== i),
    d = Se(IU),
    I = Se(Dxt),
    l = (o === "always" || (!y && !(d && wjn(I) === "fullscreen"))) && !f,
    a = O(0),
    p = Math.max(t.minHeight, a.current),
    N = Se(m8) !== null;
  return (
    St(() => {
      if (!m.current) return;
      let { height: h } = co(m.current),
        n = Math.min(h, r);
      if (f) {
        u({ minHeight: n, rows: r, columns: s, restartKey: i });
        return;
      }
      if (h > p) {
        if (N && o === "offscreen" && !l && n >= t.minHeight && H()) {
          a.current = n;
          return;
        }
        (a.current = 0), u((c) => (c.minHeight === n ? c : { ...c, minHeight: n }));
      }
    }),
    e(g, {
      minHeight: l ? Math.min(p, R) : void 0,
      ref: w,
      children: e(g, { ref: m, flexDirection: "column", children: x }),
    })
  );
}
export { iG };
