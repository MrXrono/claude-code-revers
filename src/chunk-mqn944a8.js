// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { twt } from "/$bunfs/root/chunk-p1rnvzex.js";
var s = import.meta.require("/$bunfs/root/chunk-dtmcv3yw.js"),
  cla = "FILE REFERENCES:";
function ula() {
  return s?.getTeleportCacheState().status === "active";
}
function a(n, t) {
  return t.some((e) => {
    if (e.type !== "attachment" || e.attachment.type !== "mcp_instructions_delta") return !1;
    let { addedNames: o, addedBlocks: i } = e.attachment,
      r = o?.indexOf(n) ?? -1;
    return r >= 0 && i?.[r]?.includes(twt) === !0;
  });
}
function nYl(n, t) {
  try {
    let e = n.mcpInfo?.serverName;
    if (e !== void 0 && a(e, t.messages)) return "in_note";
    if (ula()) return "relay_text_unread";
    if (t.sentToolDescription === void 0) return "unknown";
    let o = t.sentToolDescription(n.name);
    return o === void 0
      ? "no_tool_text"
      : o.includes(cla)
        ? "in_tool_text"
        : "tool_text_without_hint";
  } catch {
    return "unknown";
  }
}
export { cla, ula, nYl };
