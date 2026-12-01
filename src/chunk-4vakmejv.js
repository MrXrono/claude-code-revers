// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { kQ, zg, $qo, n7 } from "/$bunfs/root/chunk-xzkd689e.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { randomBytes as l } from "crypto";
function o1d(o, t) {
  let e = o.mapToolResultToToolResultBlockParam(t.data, `toolu_serve_${l(12).toString("hex")}`);
  return Vls(e?.content ?? "", t.data, e?.is_error === !0);
}
function Vls(o, t, e = !1, r = []) {
  return n7({
    envelope: {
      v: zg,
      outcome: "completed",
      target: vUn(),
      is_error: e,
      content: $qo(o),
      output: t,
      ...(r.length > 0 && { notes: r }),
    },
    content: o,
  });
}
function vUn() {
  return { name: kQ(), working_dir: fe() };
}
export { o1d, Vls, vUn };
