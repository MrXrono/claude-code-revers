// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Er, lPa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { D, Ky, O, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function Q6() {
  let [e, t] = Ky((r) => r + 1, 0),
    o = O(lPa());
  return (
    D(() => {
      let r = o.current;
      return ((o.current = void 0), Er(t, r));
    }, []),
    e
  );
}
function Sh(e) {
  return (Q6(), e());
}
export { Q6, Sh };
