// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Zze } from "/$bunfs/root/chunk-2npg8zf5.js";
var n = "CLAUDE_CODE_SYNC_PLUGINS",
  o = "required";
function sHt() {
  return Zze([n])?.(n)?.trim() === o;
}
function iHt() {
  return s.CLAUDE_CODE_SYNC_PLUGINS || sHt();
}
export { sHt, iHt };
