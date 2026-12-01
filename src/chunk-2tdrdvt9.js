// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { og } from "/$bunfs/root/chunk-4cbfq75c.js";
import { types as d } from "util";
import { isContext as c } from "vm";
var { isProxy: u } = d,
  i = c,
  r = typeof Bun > "u" ? void 0 : Bun.ant?.isVmContextGlobal,
  f = og(),
  { add: s, has: p } = WeakSet.prototype,
  { apply: n } = Reflect,
  o = new WeakSet();
function qTd(t, e) {
  if (e !== void 0 && f && !i(e) && r?.(e) !== !0)
    throw Error(
      "Refusing to make a node:vm context: this Bun cannot recognize a context's global, so sandbox checks could be bypassed. Run Claude Code's native build, whose runtime can.",
    );
  if ((n(s, o, [t]), e !== void 0)) n(s, o, [e]);
}
function a(t) {
  return n(p, o, [t]);
}
function Pl(t) {
  return u(t) || a(t) || (typeof t === "object" && t !== null && (i(t) || r?.(t) === !0));
}
export { qTd, Pl };
