// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var Md = "team-lead",
  rRn = "user",
  $zr = "system",
  gGo = new Set(["team-lead", "user", "system"]),
  HJl = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/,
  Uzr = "Teammates are not available in this session.",
  RNt = "claude-swarm",
  yGo = "swarm-view",
  vJt = "tmux",
  _Go = "cat";
function SGo() {
  return `claude-swarm-${process.pid}`;
}
var NJl = "CLAUDE_CODE_TEAMMATE_COMMAND";
function KHe(E, e = !1) {
  return e || E !== "verified";
}
export { Md, rRn, $zr, gGo, HJl, Uzr, RNt, yGo, vJt, _Go, SGo, NJl, KHe };
