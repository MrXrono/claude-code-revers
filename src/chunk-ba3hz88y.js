// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
class o {
  restored = !1;
  markRestored() {
    this.restored = !0;
  }
}
var r = new W(() => new o());
function Pfn(t) {
  r.of(t).markRestored();
}
function UX(t) {
  return r.of(t).restored;
}
export { Pfn, UX };
