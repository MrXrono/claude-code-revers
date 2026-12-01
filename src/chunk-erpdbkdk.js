// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var e = Symbol.for("claude-code.hostOnlyNativeTool");
function T7l(o) {
  return (Object.defineProperty(o, e, { value: !0, enumerable: !0 }), o);
}
function kL(o) {
  return e in o;
}
export { T7l, kL };
