// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Hen, Nj } from "/$bunfs/root/chunk-kbbmkpst.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
function Ayo(i) {
  if (i.toolName === Ee) {
    if (!i.ruleContent) return { prefix: "Any Bash command" };
    if (i.ruleContent.endsWith(":*") || i.ruleContent.endsWith(" *"))
      return { prefix: "Any Bash command starting with ", emphasis: i.ruleContent.slice(0, -2) };
    return { prefix: "The Bash command ", emphasis: i.ruleContent };
  }
  if (Nj(i)) return { prefix: `This rule ${Hen(An(i), i.toolName)}` };
  if (!i.ruleContent) return { prefix: "Any use of the ", emphasis: i.toolName, suffix: " tool" };
  return null;
}
export { Ayo };
