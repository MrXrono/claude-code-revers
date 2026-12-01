// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function uc(t) {
  let n = [];
  for (let e in t) if (Object.hasOwn(t, e)) n.push(e);
  return n;
}
function SO(t) {
  return uc(t).flatMap((n) => {
    let e = t[n];
    return e === void 0 ? [] : [[n, e]];
  });
}
export { uc, SO };
