// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ln } from "/$bunfs/root/chunk-xdmk0evh.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
class t {
  current;
  turnEnded = ze();
}
var Dzn = new Ue(() => new t());
function BAe(e, n) {
  let o = Dzn.of(e);
  if (o.current?.sessionId !== e.id)
    o.current = {
      sessionId: e.id,
      isNew: !IMi(n),
      isSettled: !1,
      number: void 0,
      turnsStarted: 0,
      hasSecondPrompt: !1,
      edited: !1,
      taskNote: void 0,
      sixthNote: void 0,
    };
  return o.current;
}
function IMi(e) {
  return e.some((n) => n.type === "assistant" || Ln(n));
}
function upl(e, n) {
  return Dzn.of(e).turnEnded.subscribe(n);
}
export { Dzn, BAe, IMi, upl };
