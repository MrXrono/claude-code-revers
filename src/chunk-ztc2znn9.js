// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, ce, x, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ws } from "/$bunfs/root/chunk-80fdvzwc.js";
var Xdl = "Resumed agent. Its final report is not in this message.",
  Jdl = "Resumed agent. Its final report follows this JSON, framed by the harness.",
  Qdl =
    "Agent was not resumed, and your message was not delivered. A further message to it will try to resume the agent. Its final report is not in this message.",
  Zdl =
    "Agent was not resumed, and your message was not delivered. A further message to it will try to resume the agent. Its final report, read from its saved transcript, follows this JSON, framed by the harness.";
function nPi({ displayName: e, content: t, stored: r }) {
  let n =
    ws(
      t,
      `
`,
    ) || "(no text output)";
  return r
    ? `Agent ${e} was not resumed, and your message was not delivered. A further message to it will try to resume the agent. Its final report, read from its saved transcript:

${n}`
    : `Resumed agent ${e}. Result:

${n}`;
}
var oPi = f(() =>
  u({
    message: o().optional(),
    display: o().optional(),
    inlineHandback: u({
      displayName: o(),
      content: I(u({ type: x("text"), text: o() })),
      stored: x(!0).optional(),
    })
      .optional()
      .catch(void 0),
    routing: ce().optional(),
    request_id: ce().optional(),
    target: ce().optional(),
  }),
);
function rPi(e) {
  if (e.routing) return;
  if (e.request_id !== void 0 && e.target !== void 0) return;
  return e.display ?? (e.inlineHandback ? nPi(e.inlineHandback) : e.message);
}
function ecl(e) {
  let t = oPi().safeParse(e);
  return t.success ? (rPi(t.data) ?? "") : "";
}
export { Xdl, Jdl, Qdl, Zdl, nPi, oPi, rPi, ecl };
