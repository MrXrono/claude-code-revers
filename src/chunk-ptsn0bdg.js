// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, ce, x, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { mbe, Uql } from "/$bunfs/root/chunk-w1xvdp8r.js";
import { FHi, zSr } from "/$bunfs/root/chunk-s8e6zp87.js";
var n = 1,
  a = 64,
  s = "offer",
  t = f(() => o().regex(mbe).refine(Uql)),
  c = f(() =>
    u({
      v: x(n),
      head: t(),
      branch: o().min(1).max(FHi).refine(zSr),
      ancestors: I(ce()).max(a).pipe(I(t())),
    }),
  );
function cXa(e) {
  let r = c().safeParse(e[s]);
  return r.success ? r.data : null;
}
export { cXa };
