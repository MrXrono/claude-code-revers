// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Nrs } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { ZJ } from "/$bunfs/root/chunk-6367vqnt.js";
import { aH } from "/$bunfs/root/chunk-51v8sggp.js";
function i(n) {
  return typeof n === "string" && /^[\w.@:-]{1,40}$/.test(n) ? n : "unnamed";
}
function hhn(n, r = i) {
  let { prompt: e, origin: o } = n;
  return o?.kind === "plugin" && o.asUser !== !0 && typeof e === "string" ? Nrs(r(o.name), e) : e;
}
function Lmt(n, r) {
  if (ZJ(n)) return;
  return {
    uuid: typeof n.source_uuid === "string" && n.source_uuid ? n.source_uuid : r,
    content: n.prompt,
    isMeta: Boolean(n.isMeta),
    origin: aH(n.origin, n.commandMode, n.runId),
  };
}
export { hhn, Lmt };
