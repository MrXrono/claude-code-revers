// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, x, u, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Is } from "/$bunfs/root/chunk-14th3g85.js";
var pws = "What should the message say?";
function mws(e) {
  return e.creates
    ? `Sent as you to a new Claude Project, \u201C${e.projectName}\u201D, after you confirm it.`
    : `Sent as you to ${e.projectName}, after you confirm it.`;
}
var t = f(() => u({ projectName: o(), creates: M() })),
  c = f(() => jo("choice", [u({ choice: x("send"), message: o() }), u({ choice: x("cancel") })])),
  BOi = Is({
    kind: "continue_in_projects_compose",
    payload: t,
    result: c,
    default: { choice: "cancel" },
    hideWhile: [],
  });
export { pws, mws, BOi };
