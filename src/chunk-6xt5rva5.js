// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
var e = ["searchTools", "describeTool"],
  r = ["ask", "haiku", "opus", "sonnet", "fable"];
function aks(o) {
  return pe() && (e.includes(o) || r.includes(o));
}
export { aks };
