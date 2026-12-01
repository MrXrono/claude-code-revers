// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { e3, dGl, cGl, EFr } from "/$bunfs/root/chunk-nmxv13n0.js";
import { R_l } from "/$bunfs/root/chunk-evpmf54a.js";
var UNi = [1000, 2000, 3000, 4000];
async function BNi(e, r, s) {
  if (r > 0) await G(e[r - 1] ?? 0, s);
  return !s.aborted;
}
async function XAo(e) {
  let { signal: r } = e,
    s = EFr(),
    o = e.retryDelaysMs ?? UNi,
    a = !1,
    i = null;
  for (let t = 0; t <= o.length; t++) {
    if (!(await BNi(o, t, r))) break;
    try {
      return (
        await cGl(
          e.projectId,
          { body: R_l(e.message, e.sourceSessionId), clientMessageId: s },
          r,
          e.credentials,
        ),
        { outcome: "sent" }
      );
    } catch (n) {
      if (((i = n), (a ||= !dGl(n)), r.aborted || !e3(n))) break;
    }
  }
  return { outcome: a ? "uncertain" : "not_sent", failure: i };
}
export { UNi, BNi, XAo };
