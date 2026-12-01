// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Kka } from "/$bunfs/root/chunk-kj41nzdr.js";
function Age(e = 1) {
  let t = s.CLAUDE_CODE_JIT_POLICY_AFTER_STARTUP ?? e;
  if (typeof Bun < "u" && typeof Bun.unsafe.setJITPolicy === "function")
    Kka({ scale: t, set: Bun.unsafe.setJITPolicy });
  return t;
}
export { Age };
