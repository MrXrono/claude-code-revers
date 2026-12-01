// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
class a {
  port = null;
}
var e = new a();
function nId(o) {
  let t = e.port;
  return ((e.port = o), t);
}
function FE() {
  return e.port;
}
function lor(o, t) {
  return o.value === !t && o.source === "payload" && o.defaultHost ? !t : t;
}
function Ir(o, t) {
  let r = FE();
  if (!r) return t;
  try {
    return lor(r.protectionRead(o, t), t);
  } catch {
    return t;
  }
}
export { nId, FE, lor, Ir };
