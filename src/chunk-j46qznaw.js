// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wt } from "/$bunfs/root/chunk-e94tej22.js";
import { YQ } from "/$bunfs/root/chunk-jcvt2azr.js";
import { E$ } from "/$bunfs/root/chunk-6n9e6neq.js";
function vka(e, o) {
  if (E$({ model: e, leanPrompt: o }))
    return 'Fast file pattern matching. Supports glob patterns like "**/*.js" or "src/**/*.ts". Returns matching file paths sorted by modification time.';
  return YQ() === "default" ? n : t;
}
var t = `- Fast file pattern matching tool that works with any codebase size
- Supports glob patterns like "**/*.js" or "src/**/*.ts"
- Returns matching file paths sorted by modification time
- Use this tool when you need to find files by name patterns`,
  n = `${t}
- When you are doing an open ended search that may require multiple rounds of globbing and grepping, use the ${wt} tool instead (if available)`;
export { vka };
