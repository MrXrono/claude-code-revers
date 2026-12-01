// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ta } from "/$bunfs/root/chunk-62pqsh4y.js";
var o = null;
function gkl(e) {
  o = e;
}
async function ykl() {
  let e = ta().hostedTabsReader ?? o;
  if (e === null) return;
  let r = await e();
  return Array.isArray(r)
    ? r.filter((a) => typeof a?.tabId === "number" && typeof a?.url === "string")
    : void 0;
}
export { gkl, ykl };
