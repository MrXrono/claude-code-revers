// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var i = 1e4,
  jVt = new Ue(() => ({ restore: void 0 }));
function nul(o, n, s = i) {
  let e = jVt.of(o);
  e.restore = ue(n, s).finally(() => {
    e.restore = void 0;
  });
}
export { jVt, nul };
