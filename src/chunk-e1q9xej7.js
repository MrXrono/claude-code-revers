// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, x, u, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Is } from "/$bunfs/root/chunk-14th3g85.js";
function J2n(e, t) {
  return t
    ? `Create the project \u201C${e}\u201D and send this message?`
    : `Send this message to ${e}?`;
}
var Q2n = "Choose Send again to confirm.",
  s = f(() => u({ projectName: o(), creates: M(), message: o() })),
  n = f(() => jo("choice", [u({ choice: x("send") }), u({ choice: x("cancel") })])),
  FNi = Is({
    kind: "continue_in_projects_message",
    payload: s,
    result: n,
    default: { choice: "cancel" },
    hideWhile: [],
  });
export { J2n, Q2n, FNi };
