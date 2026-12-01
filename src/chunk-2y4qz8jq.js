// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
function B_() {
  let t = le();
  if (t.toolsetLatch === null)
    (t.toolsetLatch = s.CLAUDE_CODE_ARTIFACT_TOOLSET ?? S("tengu_cobalt_plinth_damson", !1) === !0),
      l("tengu_artifact_toolset", { on: t.toolsetLatch });
  return t.toolsetLatch;
}
export { B_ };
