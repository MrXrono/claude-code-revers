// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ekt } from "/$bunfs/root/chunk-n8pccja5.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var t = new Ue(() => ({ byToolUse: new Map() }));
function OWi(n, e, i) {
  t.of(n).byToolUse.set(e, i),
    ekt(n, e, () => {
      FTr(n, e);
    });
}
function FTr(n, e) {
  t.peek(n)?.byToolUse.delete(e);
}
function IWi(n, e) {
  return e !== void 0 && t.peek(n)?.byToolUse.has(e) === !0;
}
function MWi(n, e) {
  if (e === void 0) return;
  let i = t.peek(n)?.byToolUse.get(e);
  return (FTr(n, e), i);
}
export { OWi, FTr, IWi, MWi };
