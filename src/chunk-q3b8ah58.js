// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pl } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var AMi = Object.freeze({ isKept: !0, isDenied: !1, context: Object.freeze([]) });
function m() {
  let o = pl();
  return {
    setPromptMentionRunner: o.set,
    runPromptMention: (e) => {
      let r = o.get();
      return r ? r(e) : e.read(e.raised, "unhooked").then(() => AMi);
    },
  };
}
var t = se(m(), (o) => o.setPromptMentionRunner(null));
var rDd = t.runPromptMention;
var sDd = t.setPromptMentionRunner;
export { AMi, rDd, sDd };
