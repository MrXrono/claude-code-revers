// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
class l {
  implementation = null;
  isC4EUpsellCommandEnabled() {
    return this.implementation === null ? !1 : this.implementation();
  }
  register(e) {
    this.implementation = e;
  }
}
var JQi = new l();
function T1l(e) {
  JQi.register(e.isC4EUpsellCommandEnabled);
}
export { JQi, T1l };
