// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { PE } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { nd } from "/$bunfs/root/chunk-km97xqf9.js";
import { Coe } from "/$bunfs/root/chunk-2qvzymv8.js";
var r = 128;
function WTr(n) {
  let e = "displayName" in n ? n.displayName : void 0;
  if (typeof e !== "string") return;
  if (n.scope === "claudeai") return e;
  if (n.scope !== "dynamic" || nd(n)) return;
  return ne(PE(e), r).trimEnd() || void 0;
}
function GTr(n, e) {
  if (n.type !== "claudeai-proxy") return e;
  let i = e.startsWith(Coe) ? e.slice(Coe.length) : n.displayName;
  return i?.trim() ? i : e;
}
export { WTr, GTr };
