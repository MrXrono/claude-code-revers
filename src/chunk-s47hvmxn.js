// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var s = new W(() => ({ alreadyReported: new Set() }));
function vse(r) {
  try {
    let e = s.of(F().host);
    if (!e.alreadyReported.has(r)) e.alreadyReported.add(r), e.listener?.(r);
  } catch (e) {
    i(e);
  }
}
export { vse };
