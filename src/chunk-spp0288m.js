// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function ko() {
  let t;
  return {
    set: (e) => {
      t = e;
    },
    get: () => t,
  };
}
var Lli = ko();
var vae = () => Lli.get();
export { ko, Lli, vae };
