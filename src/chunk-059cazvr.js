// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ve } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Hfr } from "/$bunfs/root/chunk-p6bm0wzd.js";
function iBe({ newState: e, oldState: t }, n, s, p) {
  if ((Hfr({ newState: e, oldState: t }, n, void 0, s, p), e.expandedView !== t.expandedView)) {
    let a = e.expandedView === "tasks";
    Ve((o) => {
      if (o.showExpandedTodos === a) return o;
      return { ...o, showExpandedTodos: a };
    }, s);
  }
}
export { iBe };
