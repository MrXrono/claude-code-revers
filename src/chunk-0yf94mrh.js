// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function rfn(e) {
  return { name: e.name, working_dir: e.description?.working_dir ?? "" };
}
var kpe = { held: !1, reason: "not_held" };
export { rfn, kpe };
