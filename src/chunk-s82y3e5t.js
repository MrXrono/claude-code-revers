// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { eo, Ci } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { be, D, Or, O, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var LSo = 800;
function hSe(t, c, u, s = LSo) {
  let n = eo(),
    o = Ci(),
    f = O(0),
    e = O(void 0),
    l = Or(() => t(!1)),
    r = be(() => {
      if (e.current) e.current(), (e.current = void 0);
    }, []);
  return (
    D(
      () => () => {
        if (e.current) r(), l();
      },
      [r],
    ),
    be(() => {
      let i = o();
      if (i - f.current <= s && e.current !== void 0) r(), t(!1), c();
      else
        u?.(),
          t(!0),
          r(),
          (e.current = n.setTimeout(() => {
            t(!1), (e.current = void 0);
          }, s));
      f.current = i;
    }, [t, c, u, r, n, o, s])
  );
}
export { LSo, hSe };
