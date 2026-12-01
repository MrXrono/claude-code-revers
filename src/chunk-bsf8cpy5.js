// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { WDe } from "/$bunfs/root/chunk-7da3nsaj.js";
var PVt = "[Cross-session delivery notice]";
function hhr(e) {
  let n = Array.isArray(e.content) ? e.content[0]?.text : e.content;
  return (
    e.isMeta === !0 && e.origin === void 0 && typeof n === "string" && n.startsWith(PVt) && WDe()
  );
}
export { PVt, hhr };
