// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { qh, pX } from "/$bunfs/root/chunk-ttrycs6v.js";
function pge() {
  if (s.CLAUDE_CODE_REMOTE !== !0) return;
  let e = s.CLAUDE_CODE_REMOTE_SESSION_ID ?? "";
  return pX(e) ? qh(e) : void 0;
}
export { pge };
