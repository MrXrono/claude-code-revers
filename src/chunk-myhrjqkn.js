// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { m0e } from "/$bunfs/root/chunk-5j7qx0vc.js";
import { RR, nk } from "/$bunfs/root/chunk-806ccjhe.js";
var l = 200,
  c = "started by Claude";
function oOi(e, { description: r, toolUseId: a, abortController: s, shownToHost: t = !1 }) {
  let o = m0e(r, l) || c,
    i = ne(o, l),
    n = RR("local_script"),
    p = {
      ...nk(n, "local_script", i.length < o.length ? `${i}\u2026` : o, a),
      type: "local_script",
      status: "running",
      outputFile: "",
      abortController: s,
      ...(t && { shownToHost: t }),
    };
  return (e.register(p), n);
}
var cGd = {
  async kill(e, r, a, s) {
    let t = r.get(e);
    if (t?.type !== "local_script" || t.status !== "running") return;
    t.abortController?.abort(s);
  },
};
export { oOi, cGd };
