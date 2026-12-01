// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Yo } from "/$bunfs/root/chunk-80fdvzwc.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var r = se({ started: !1 }, (e) => {
  e.started = !1;
});
function fxt(e, n) {
  if (Yo()) return;
  (r.started = !0), e(), import("/$bunfs/root/chunk-nkbg4430.js").then((t) => t.execRelaunch(n));
}
function SQa() {
  return r.started;
}
export { fxt, SQa };
