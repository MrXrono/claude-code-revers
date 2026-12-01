// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wVe } from "/$bunfs/root/chunk-0pz3wppe.js";
function Yid(e) {
  if (!Object.hasOwn(e, wVe)) return { tier: e, organization: null, memberLost: !1 };
  {
    let n = import.meta.require("/$bunfs/root/chunk-1xsm6g2m.js");
    return n.takeFreeFormSettingsFromHostTier(e);
  }
  let { [wVe]: t, ...r } = e;
  return { tier: r, organization: null, memberLost: !1 };
}
export { Yid };
