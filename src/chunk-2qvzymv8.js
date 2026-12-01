// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var Coe = "claude.ai ",
  $Z = "claude_ai_";
function Nn(t) {
  let r = t.replace(/[^a-zA-Z0-9_-]/g, "_");
  if (t.startsWith("claude.ai ")) r = r.replace(/_+/g, "_").replace(/^_|_$/g, "");
  return r;
}
var e = "claudeai_";
function _b(t) {
  return Nn(t).toLowerCase().replace(/[-_]+/g, "_").replace(/^_|_$/g, "");
}
function Hrs(t) {
  return `${_b(t)}_`.startsWith("plugin_");
}
var dpo = "client-",
  _er = "org-connector-",
  dza = 128;
function jVe(t) {
  if (t.length > dza) return !1;
  let r = `${_b(t)}_`;
  return r.startsWith("org_connector_") || r.startsWith("orgconnector_");
}
function gan(t) {
  let r = `${_b(t)}_`;
  return r.startsWith("claude_ai_") || r.startsWith(e);
}
export { Coe, $Z, Nn, _b, Hrs, dpo, _er, dza, jVe, gan };
