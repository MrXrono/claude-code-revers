// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function og() {
  return process.versions?.bun !== void 0;
}
function rg() {
  return typeof Bun < "u" && Bun.isStandaloneExecutable === !0;
}
function Ris() {
  if (!og() || rg()) return !1;
  let n = Bun.main;
  if (yKa(n)) return !1;
  return /\.[cm]?tsx?$/.test(n);
}
function yKa(n) {
  return /^(?:\/\$bunfs|[a-z]:[\\/]~BUN)(?:[\\/]|$)/i.test(n);
}
export { og, rg, Ris, yKa };
