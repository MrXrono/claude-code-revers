// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
var XRt = {
  heading: "Learn the moves",
  body:
    "Quick lessons on the things power users do \u2014 plan mode, undo, " +
    "subagents, memory. About 5 minutes. Come back any time with /powerup.",
  banner:
    "New here? Type /powerup for a 5-minute tour \u2014 modes, undo, " +
    "@-mentions, and how to teach Claude your rules.",
};
function MSi() {
  let e = s.CLAUDE_CODE_POWERUP_ONBOARDING;
  if (e === "banner" || e === "step") return e;
  return S("tengu_birch_lantern", "off");
}
export { XRt, MSi };
