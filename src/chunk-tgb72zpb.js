// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { k_, In } from "/$bunfs/root/chunk-jcvt2azr.js";
import { lor } from "/$bunfs/root/chunk-m8fd4txa.js";
function X(t, { safe: e }) {
  try {
    let { value: n, source: r } = In(t, e),
      o = !k_();
    return lor({ value: n, source: r, defaultHost: o }, e);
  } catch {
    return e;
  }
}
function d2e(t, { safe: e, others: n }) {
  try {
    let { value: r, source: o } = In(t, e),
      u = n.find((i) => i === r);
    return u !== void 0 && o === "payload" && !k_() ? u : e;
  } catch {
    return e;
  }
}
export { X, d2e };
