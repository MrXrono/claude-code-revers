// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, u } from "/$bunfs/root/chunk-43ad939j.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
var t = f(() => u({ server: o().min(1), tool: o().min(1), askHost: M().optional() }));
function jte() {
  let e = s.CLAUDE_CODE_WEBFETCH_MCP_TOOL;
  if (!e) return;
  return t().safeParse(tt(e, !1)).data ?? "unreadable";
}
function MGr() {
  let e = jte();
  if (typeof e !== "object") return [];
  return ["web_fetch_mcp_tool_v1", ...(e.askHost ? ["web_fetch_mcp_tool_ask_host_v1"] : [])];
}
export { jte, MGr };
