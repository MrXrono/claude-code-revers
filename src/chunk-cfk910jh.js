// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, Mw, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Is } from "/$bunfs/root/chunk-14th3g85.js";
var Fg = Is({
    kind: "local_jsx",
    payload: f(() =>
      u({
        nodeId: o(),
        commandName: o(),
        immediate: M(),
        hidesPrompt: M(),
        holdsQueue: M().optional(),
      }),
    ),
    result: f(() => Mw()),
    default: null,
    userInvoked: !0,
    hideWhile: [],
  }),
  t = f(() => u({ holdsQueue: M().optional() }));
function FKn(a) {
  return a.open.some((e) => e.kind === Fg.kind && t().safeParse(e.payload).data?.holdsQueue !== !1);
}
var q$i = new Set(["rate-limit-options", "pro-trial-expired"]);
export { Fg, FKn, q$i };
