// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { fae } from "/$bunfs/root/chunk-xs6bnakv.js";
function RWe() {
  let e = s.CLAUDE_CODE_WORKFLOW_SUBAGENT_MODEL;
  if (!e || e.toLowerCase() === "inherit") return;
  if (
    s.CLAUDE_CODE_SUBAGENT_MODEL_FORCE &&
    fae("CLAUDE_CODE_WORKFLOW_SUBAGENT_MODEL")?.trim() !== e
  )
    return;
  return e;
}
export { RWe };
