// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { XM, G$r, I9t, AEn } from "/$bunfs/root/chunk-axthnxg7.js";
function aS(n, i, o) {
  let g = G$r(XM),
    e = I9t(n, i, g);
  if (e === void 0) {
    let t = `${n}:${i}`,
      d = XM.loggedShortcutFallbacks;
    if (!d.has(t)) d.add(t), AEn(n, i, o, "action_not_found");
    return o;
  }
  return e === null ? "" : e;
}
export { aS };
