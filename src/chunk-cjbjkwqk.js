// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Un } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Rd } from "/$bunfs/root/chunk-jcvt2azr.js";
function R$() {
  return !Rd() || !Un();
}
function otn() {
  return (
    s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST &&
    s.CLAUDE_CODE_REMOTE &&
    s.CLAUDE_CODE_ENTRYPOINT === "claude-desktop-3p" &&
    R$()
  );
}
export { R$, otn };
