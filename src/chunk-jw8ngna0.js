// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
class mdt extends Error {
  reason;
  constructor(r, e) {
    super(r);
    this.reason = e;
  }
}
export { mdt };
