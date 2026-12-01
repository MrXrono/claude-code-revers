// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ps } from "/$bunfs/root/chunk-gbyrvd0p.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
function v8n() {
  let t = new WeakMap();
  return (e) => {
    let o = t.get(e);
    if (o !== void 0) return o;
    let r = Qe(Ps(e));
    return (t.set(e, r), r);
  };
}
export { v8n };
