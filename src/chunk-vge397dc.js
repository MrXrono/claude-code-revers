// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function V0e(r) {
  let n = /^git version (\d+)\.(\d+)\.(\d+)/.exec(r.trim());
  return n === null ? null : { major: Number(n[1]), minor: Number(n[2]), patch: Number(n[3]) };
}
function I4l(r) {
  return r !== null && (r.major > 2 || (r.major === 2 && r.minor >= 32));
}
function M4l(r) {
  return r !== null && (r.major > 2 || (r.major === 2 && r.minor >= 32));
}
function D4l(r) {
  return r !== null && (r.major > 2 || (r.major === 2 && r.minor >= 35));
}
function L4l(r) {
  return r !== null && (r.major > 2 || (r.major === 2 && r.minor >= 36));
}
export { V0e, I4l, M4l, D4l, L4l };
