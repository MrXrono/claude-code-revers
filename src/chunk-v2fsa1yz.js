// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lr } from "/$bunfs/root/chunk-j1694q4f.js";
import { ii } from "/$bunfs/root/chunk-wzbbvanm.js";
import { l$a, Wsi } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { M_d } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
async function u9s(r) {
  let m = C([lr(), ii()]).filter((t) => t !== null);
  for (let t of m)
    try {
      let o = await l$a(r, t);
      if (o !== void 0) {
        let e = await M_d(t, o.gitRoot, r);
        if (typeof e === "string") Wsi(e, o.gitRoot, o.canonicalRoot);
      }
    } catch (o) {
      i(o);
    }
}
export { u9s };
