// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var r = /^[a-z][A-Za-z0-9]{0,63}$/;
function Eae(o) {
  return typeof o === "string" && r.test(o) && !(o in Object.prototype);
}
var s = 256;
function RY(o) {
  let n = typeof o === "string" && o.length <= s,
    [, t, e] = (n && /^(.+)\.(.+)$/.exec(o)) || [];
  return Eae(e) ? t : void 0;
}
export { Eae, RY };
