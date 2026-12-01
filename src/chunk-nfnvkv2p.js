// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $s, In, S } from "/$bunfs/root/chunk-jcvt2azr.js";
function wtl() {
  try {
    let { value: e, source: n } = In("tengu_radiant_heron", !1);
    switch (n) {
      case "payload":
      case "override":
        return e === !0;
      case "disabled":
        return !1;
      case "fallback":
        return $s() ? !1 : "unknown";
      case "disk":
        return "unknown";
    }
  } catch {
    return "unknown";
  }
}
function btl() {
  return S("tengu_radiant_heron", !1);
}
export { wtl, btl };
