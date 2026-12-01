// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ive } from "/$bunfs/root/chunk-gagzmw05.js";
class n {
  converted = new WeakMap();
  lookup(e) {
    return this.converted.get(e);
  }
  remember(e, t) {
    this.converted.set(e, t);
  }
  reset() {
    this.converted = new WeakMap();
  }
}
var r = new n();
function vG(e) {
  let t = r.lookup(e);
  if (t) return t;
  let o = ive(e, { unrepresentable: "throw" });
  return (r.remember(e, o), o);
}
export { vG };
