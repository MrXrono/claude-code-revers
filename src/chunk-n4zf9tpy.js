// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { oc } from "/$bunfs/root/chunk-ajj1z57p.js";
import { iB, eUo, AEn } from "/$bunfs/root/chunk-axthnxg7.js";
import { D, O, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function zi(e, i, t) {
  let o = oc(),
    n = o ? eUo(e, i, o.bindings) : void 0,
    r = n === void 0,
    f = o ? "action_not_found" : "no_context",
    d = O(!1);
  if (
    (D(() => {
      if (r && !d.current) (d.current = !0), AEn(e, i, t, f);
    }, [r, e, i, t, f]),
    n === void 0)
  )
    return t;
  return n === null ? "" : iB(n);
}
export { zi };
