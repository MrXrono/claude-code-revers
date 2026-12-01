// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nn } from "/$bunfs/root/chunk-etf87tq1.js";
import { Uz } from "/$bunfs/root/chunk-dbp7h2th.js";
import { Gt } from "/$bunfs/root/chunk-wk2fs3n6.js";
import { createHash as h } from "crypto";
var e = Gt("/$bunfs/root/contract-rx79fn6b.md");
var t = Gt("/$bunfs/root/deck-wx3e6rww.md");
var a = "/$bunfs/root/design-5e501774.md.zst";
var o = nn(a, import.meta.dirname);
var c = "{{cards}}",
  p = 3,
  x = e;
function C(n) {
  let i = Uz(
    t.trim().split(`
`),
    (r) => h("sha256").update(n).update(r).digest("hex"),
  )
    .slice(0, p)
    .join(`
`);
  return o.replace(c, () => i);
}
export { x as CONTRACT_MD, C as dealDesignGuide };
