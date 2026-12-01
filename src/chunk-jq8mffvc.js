// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var Zk = "mcp_send_message",
  Cfd = "idle_compact",
  o = Symbol("markedNotification");
function yFe(_) {
  let { origin: N, show_to_auto_mode: t } = Object(_);
  return N === "mcp_send_message" && t === !0;
}
function Rfd(_) {
  return yFe(_) ? { [o]: _ } : {};
}
function Kkt(_) {
  return o in _ ? { markedNotification: _[o] } : {};
}
var _Fe = "slack_bot",
  eOe = "hearth_agent",
  s5o = "slack_human",
  i5o = "teams_human",
  FIn = "owner_relay",
  SFe = "hearth_human",
  w8r = "amb_human",
  b8r = "discord_human",
  k8r = "slack_owner_ping",
  $In = "voice_call_talk",
  UIn = "web_human";
export { Zk, Cfd, yFe, Rfd, Kkt, _Fe, eOe, s5o, i5o, FIn, SFe, w8r, b8r, k8r, $In, UIn };
