// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Is } from "/$bunfs/root/chunk-14th3g85.js";
var GDe = Is({
  kind: "goal_proposal",
  payload: f(() => u({ condition: o() })),
  result: f(() => u({ approved: M(), explicit: M().optional() })),
  default: { approved: !1 },
  hideWhile: ["panel", "draft"],
});
export { GDe };
