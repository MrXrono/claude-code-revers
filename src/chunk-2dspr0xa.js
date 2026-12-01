// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Cl, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
function ad() {
  if (!Le(process.env.CLAUDE_CODE_COORDINATOR_MODE)) return !1;
  if (Cl() && !jn() && !s.CLAUDE_CODE_REMOTE) return !1;
  return !0;
}
function mie(e) {
  return ad() && e.agentId === void 0;
}
export { ad, mie };
