// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { T7 } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { f2e } from "/$bunfs/root/chunk-51v8sggp.js";
import { Wq, b7t } from "/$bunfs/root/chunk-r5p0sfg8.js";
import { ame } from "/$bunfs/root/chunk-80fdvzwc.js";
function qsr(i) {
  let n = "client_platform" in i ? i.client_platform : void 0;
  return !(
    f2e("origin" in i ? i.origin : void 0, "isSynthetic" in i && Boolean(i.isSynthetic)) ||
    ("is_meta" in i && i.is_meta === !0) ||
    ("seeded_summon" in i && i.seeded_summon === !0) ||
    ("client_composed" in i && i.client_composed === !0) ||
    ("inbound_origin" in i && i.inbound_origin !== void 0) ||
    (n !== void 0 && !(typeof n === "string" && (Wq(n) || b7t(n)))) ||
    T7(i) ||
    ame("initiator" in i && typeof i.initiator === "string" ? i.initiator : void 0) !== void 0
  );
}
export { qsr };
