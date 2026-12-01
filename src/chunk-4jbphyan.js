// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var R8r = /^[A-Za-z0-9_.:-]{1,128}$/;
function tz(n) {
  return typeof n === "string" && R8r.test(n) ? n : void 0;
}
export { R8r, tz };
