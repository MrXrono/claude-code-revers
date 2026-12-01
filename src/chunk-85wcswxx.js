// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { SS } from "/$bunfs/root/chunk-km97xqf9.js";
import { hr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { IOn } from "/$bunfs/root/chunk-ry5jzk17.js";
function n9e(e) {
  return s.CLAUDE_CODE_BRIDGE_CHILD_HELD_TO_AUTO && !SS(e, "auto");
}
function o4o() {
  if (
    [hr() || {}, IOn()].some(({ permissions: o }) => o?.disableBypassPermissionsMode === "disable")
  )
    return "Bypass permissions mode was disabled by settings";
  if (n9e("bypassPermissions"))
    return "Bypass permissions mode is not available in a session held to auto mode";
  return;
}
function HR() {
  return o4o() !== void 0;
}
export { n9e, o4o, HR };
