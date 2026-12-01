// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { oc } from "/$bunfs/root/chunk-ajj1z57p.js";
import { AEn } from "/$bunfs/root/chunk-axthnxg7.js";
import { D, oe, O, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function Wu(e, n, t) {
  let i = oc(),
    o = oe(() => i?.getDisplayText(e, n), [i, e, n]),
    r = o === void 0,
    s = i ? "action_not_found" : "no_context",
    u = O(!1);
  if (
    (D(() => {
      if (r && !u.current) (u.current = !0), AEn(e, n, t, s);
    }, [r, e, n, t, s]),
    r)
  )
    return t;
  return o === null ? "" : o;
}
export { Wu };
