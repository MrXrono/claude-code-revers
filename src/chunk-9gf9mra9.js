// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
var s = null;
function mEl(e) {
  let n = s;
  return ((s = e), n);
}
function hEl() {
  return s;
}
var r = null;
function gEl(e) {
  let n = r;
  return ((r = e), n);
}
async function $et(e) {
  return (await r?.(e)) ?? !1;
}
class UEr extends Error {
  consent;
  constructor(e) {
    super("first-party design MCP server requires consent");
    this.consent = e;
    this.name = "FirstPartyDesignNeedsConsentError";
  }
}
var t = null;
function yEl(e) {
  let n = t;
  return ((t = e), n);
}
function hRs() {
  return t;
}
function _El(e) {
  let n = lt();
  if (n.scopeExpansionDisclosed) return;
  (n.scopeExpansionDisclosed = !0), (n.pendingScopeExpansionNotice = e);
}
function Oji() {
  let e = lt(),
    n = e.pendingScopeExpansionNotice;
  return ((e.pendingScopeExpansionNotice = void 0), n);
}
function SEl() {
  let e = Oji();
  if (e)
    process.stderr.write(`${e}
`);
}
export { mEl, hEl, gEl, $et, UEr, yEl, hRs, _El, Oji, SEl };
