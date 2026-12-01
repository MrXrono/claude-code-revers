// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { x0 } from "/$bunfs/root/chunk-s98ms3td.js";
var abo = [
  `Usage: claude ${x0.test.usage}`,
  "",
  x0.test.description,
  "",
  "Arguments:",
  "  dir         The mod's folder (default: the current folder)",
  "",
  "Options:",
  "  -h, --help  Display help for command",
  "",
  "Runs every *.test.ts and *.test.tsx under dir, each file in a child of this",
  "binary, in an environment like the one the mod's hooks run in. A test file",
  "imports its kit from 'claude-code/testing'. Exits 1 when a test fails.",
  "",
  "To test a folder whose name starts with a dash, put -- first, or ./ in front",
  "of it.",
  "",
].join(`
`);
export { abo };
