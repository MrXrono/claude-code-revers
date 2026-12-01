// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { tEr, Pgn } from "/$bunfs/root/chunk-q947mcxw.js";
var l = /^[CDG][A-Z0-9]{6,}$/;
function T1i(e) {
  let n = e.replace(/^#/, "");
  return l.test(n) ? `https://slack.com/app_redirect?channel=${n}` : null;
}
var t = new Set(["slack_send_message", "slack_post_message"]),
  A1i = "mcp-slack-send";
function Ukl(e) {
  return t.has(e);
}
function Bkl(e) {
  let n = e.channel_id ?? e.channel;
  if (typeof n !== "string") return null;
  let r = tEr(n);
  if (!r) return null;
  return { label: `#${r.replace(/^#/, "")}`, url: T1i(n) };
}
function jkl() {
  return {
    uiTableKey: A1i,
    userFacingName() {
      return "Slacked";
    },
    renderToolUseMessage(e, n) {
      return n.verbose ? Pgn(e, n) : "";
    },
  };
}
export { T1i, A1i, Ukl, Bkl, jkl };
