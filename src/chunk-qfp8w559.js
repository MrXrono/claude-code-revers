// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Oe, tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Kh } from "/$bunfs/root/chunk-2an4mg8z.js";
function $Ko(t) {
  let n = s.CLAUDE_CODE_PROJECTS_FEATURE_FLAGS;
  if (!n || !s.CLAUDE_CODE_REMOTE || !Kh()) return;
  let e = tt(n, !1);
  return Oe(e) ? e[t] : void 0;
}
function h8e(t, n) {
  let e = $Ko(t);
  return e !== void 0 && e !== n;
}
export { $Ko, h8e };
