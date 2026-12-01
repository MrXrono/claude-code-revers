// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ve, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { pCa, mCa } from "/$bunfs/root/chunk-9pjxn5gm.js";
function gmr(e) {
  let r = mCa(e);
  if (r === null) {
    a("feedback_refusal_memory", "no_principal");
    return;
  }
  c("feedback_refusal_memory"), Ve((o) => ({ ...o, feedbackRefusedByServer: r }));
}
function wll() {
  let e = _e().feedbackRefusedByServer;
  if (typeof e?.principal === "string" && typeof e.at === "number") pCa(e);
}
export { gmr, wll };
