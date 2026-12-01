// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Tr } from "/$bunfs/root/chunk-47fzd4y3.js";
import { hs } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { ok } from "/$bunfs/root/chunk-5tf0d7k1.js";
function bdn(r) {
  {
    let e = ok(r ?? []),
      o = [...(e?.toolDescriptions.keys() ?? [])].filter((n) => !e?.toolServers.has(n));
    return o.some(hs) ? o.includes(Tr) : void 0;
  }
  return;
}
export { bdn };
