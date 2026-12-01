// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Mn } from "/$bunfs/root/chunk-1fvrae1a.js";
import { eo, ype } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { be, O, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function CU(u, e, t = 1000, c = 0, a) {
  let o = eo(),
    r = O(0);
  r.current = Date.now();
  let n = () => Mn(Math.max(0, (a ?? r.current) - u - c)),
    m = be(
      (s) => {
        if (((r.current = Date.now()), !e)) return () => {};
        return ype(
          o,
          () => {
            (r.current = Date.now()), s();
          },
          t,
        );
      },
      [e, t, o],
    );
  return Pt(m, n, n);
}
export { CU };
