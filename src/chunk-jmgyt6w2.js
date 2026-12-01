// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { NP, zYt } from "/$bunfs/root/chunk-ah5jbsjz.js";
function drr(s, { toDesktop: e } = { toDesktop: !1 }) {
  return `Every session you can continue here is archived. ${e || (NP() && zYt()) ? `Run \`claude ${e ? "--desktop " : ""}--resume ${s}\` to open the most recent one.` : "Run `claude --resume` and press Ctrl+S to show them."}`;
}
export { drr };
