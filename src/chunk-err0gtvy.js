// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { pl } from "/$bunfs/root/chunk-h4qcvbmg.js";
var cAs = pl();
function VSe(o) {
  async function e(t = !1) {
    let s = await o.load(t);
    return s === void 0 ? { id: B() } : { skip: s };
  }
  return cAs.get()?.(o, e) ?? e();
}
export { cAs, VSe };
