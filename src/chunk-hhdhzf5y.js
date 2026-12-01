// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { j, yh } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Is } from "/$bunfs/root/chunk-14th3g85.js";
var fq = Is({
    kind: "mcp_elicitation",
    payload: f(() =>
      yh((t) => typeof t === "object" && t !== null && "serverName" in t && "params" in t),
    ),
    result: f(() => yh((t) => typeof t === "object" && t !== null)),
    default: { action: "cancel" },
    holdsTop: !0,
  }),
  ewe = Is({
    kind: "mcp_elicitation_waiting",
    payload: f(() =>
      yh((t) => typeof t === "object" && t !== null && "serverName" in t && "params" in t),
    ),
    result: f(() => j(["dismiss", "retry", "cancel", "cancelled"])),
    default: "cancelled",
  });
function iji(t) {
  return t === fq.kind || t === ewe.kind;
}
export { fq, ewe, iji };
