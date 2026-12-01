// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Zae } from "/$bunfs/root/chunk-j1694q4f.js";
import { V_e, kX, Hc, Qz, ndn, XJe, Oa } from "/$bunfs/root/chunk-8e8ebty4.js";
function V7(o) {
  let n = Zae(),
    r = n === null ? [] : XJe(n);
  if (XJe(o).some((e) => !r.includes(e))) return !0;
  if (!(ndn(o) || Qz(o))) return !1;
  if (Oa(o)) return n === null || V_e(o, n);
  let s = Hc(o) ? kX(o) : null,
    t = n === null ? null : kX(n);
  return s === null || s !== t;
}
export { V7 };
