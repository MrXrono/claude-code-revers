// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
class kw extends Error {
  codeModeWhy;
  constructor(e, o) {
    super(e);
    this.codeModeWhy = o;
    this.name = "ResumeRefusedError";
  }
}
function Xit(e) {
  if (e.refused !== void 0)
    throw (
      l("tengu_repl_mode_resume_refused", { why: me(e.refusedWhy) }),
      new kw(e.refused, e.refusedWhy)
    );
}
export { kw, Xit };
