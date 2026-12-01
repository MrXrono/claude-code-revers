// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var hbs = ["project", "local", "user"];
var uyr = (o) => !hbs.includes(o.kind);
var dmt = "claude-md-or-agents-md";
var t = {
  none: "managed-only",
  claude: "claude-md",
  "agents-fallback": "claude-md-or-agents-md",
  both: "claude-md-and-agents-md",
};
function vEo(o) {
  if (o === void 0) return;
  return (typeof o === "string" ? t[o] : void 0) ?? "claude-md";
}
var fyr = ["claude-md", "claude-md-or-agents-md", "claude-md-and-agents-md", "managed-only"];
var EEo = (o) => fyr.find((e) => e === o) ?? dmt;
export { hbs, uyr, dmt, vEo, fyr, EEo };
