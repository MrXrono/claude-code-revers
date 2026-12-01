// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { x, u, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Is } from "/$bunfs/root/chunk-14th3g85.js";
var azn = "Remote Control is off, so this session can\u2019t be sent",
  lzn = "/send-to-project needs Remote Control so a Claude Project can read this session.",
  hws = "Turn on Remote Control and send",
  o = f(() => u({})),
  e = f(() => jo("choice", [u({ choice: x("turn_on") }), u({ choice: x("no") })])),
  jOi = Is({
    kind: "continue_in_projects_remote_control",
    payload: o,
    result: e,
    default: { choice: "no" },
    hideWhile: ["panel", "draft"],
  });
export { azn, lzn, hws, jOi };
