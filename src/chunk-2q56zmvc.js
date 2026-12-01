// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { HWl, NWl } from "/$bunfs/root/chunk-nmxv13n0.js";
function W4t() {
  if (NWl()) return;
  let e = !1,
    i;
  HWl(() => {
    if (!e) (e = !0), (i = S("tengu_mcp_discovery_cache_enable", null) ?? void 0);
    return i;
  });
}
export { W4t };
