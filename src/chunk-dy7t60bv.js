// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lS, k9, yGe } from "/$bunfs/root/chunk-qtqktx6d.js";
function Jhn(e) {
  return lS(e.submittedFromComposer) || k9(e) || (yGe(e) && e.hostSaysNoPersonSent !== !0)
    ? "user"
    : "command";
}
export { Jhn };
