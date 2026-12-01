// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { hr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Xoo } from "/$bunfs/root/chunk-e4ay5vyt.js";
function DCo({
  isNonInteractiveSession: e = !1,
  settings: o = hr() ?? {},
  ignoreProjectModePick: n,
} = {}) {
  return Xoo({
    cli: { isNonInteractiveSession: e },
    env: {
      CLAUDE_CODE_REMOTE: s.CLAUDE_CODE_REMOTE ? "1" : void 0,
      CLAUDE_CODE_BRIDGE_CHILD_AUTO_DEFAULT: s.CLAUDE_CODE_BRIDGE_CHILD_AUTO_DEFAULT ? "1" : void 0,
      CLAUDE_CODE_BRIDGE_CHILD_HELD_TO_AUTO: s.CLAUDE_CODE_BRIDGE_CHILD_HELD_TO_AUTO ? "1" : void 0,
      USER_TYPE: "external",
    },
    settings: o,
    ignoreProjectModePick: n,
  });
}
export { DCo };
