// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Wf, BYe, Qbe, zst } from "/$bunfs/root/chunk-js1t4nw2.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
function HDi(e) {
  return X("tengu_harmonic_bumblebee", { safe: !1 }) && Wf(e, { peek: !0 }) === "arbiter";
}
async function TTo(e, r) {
  let s = await BYe(e, r),
    t = Qbe(s, r);
  if (t.kind !== "verdict") return;
  return t.outcome === "flagged"
    ? {
        flagged: !0,
        reason: zst(s, r, () => {
          return;
        }).reason,
      }
    : { flagged: !1 };
}
export { HDi, TTo };
