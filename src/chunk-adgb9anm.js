// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function L(r, t) {
  let n = r[t];
  if (n === void 0) {
    let e = TypeError("Read an index that holds nothing");
    throw (Error.captureStackTrace?.(e, L), e);
  }
  return n;
}
export { L };
