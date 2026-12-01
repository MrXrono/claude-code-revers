// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S8r } from "/$bunfs/root/chunk-z6fv0pba.js";
function jRe(e, o) {
  let n = e.onCommandLifecycle;
  e.onCommandLifecycle = (...c) => {
    n?.(...c), o(...c);
  };
}
function gBr(e, o) {
  return o || S8r(e) ? "cancelled" : "completed";
}
export { jRe, gBr };
