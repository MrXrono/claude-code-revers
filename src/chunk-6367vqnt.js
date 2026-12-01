// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, ce, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
var a = f(() => u({ lineage: o().min(1), source: ce().optional() }));
function nzo(e) {
  let r = a().safeParse(e);
  if (!r.success) return;
  let { lineage: t, source: n } = r.data;
  return {
    lineage: t,
    source: n === "typed" || n === "relay" || n === "owner" ? n : "unattributed",
  };
}
function ZJ(e) {
  return e.type === "queued_command" && nzo(e.forwardedIntent) !== void 0;
}
export { nzo, ZJ };
