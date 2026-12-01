// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, lC, I, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Y8e, Cn } from "/$bunfs/root/chunk-n8pccja5.js";
import { Pgn } from "/$bunfs/root/chunk-q947mcxw.js";
import { tyn, uTl } from "/$bunfs/root/chunk-764pyd0y.js";
var r = "",
  s = "",
  NVn = "mcp",
  eEr = "mcp-display-only";
var p = f(() => u({}).passthrough()),
  C1i = f(() =>
    pt([o(), I(u({ type: o() }).passthrough()), lC()]).describe("MCP tool execution result"),
  );
function c(e) {
  if (!Array.isArray(e) || !e.some(a)) return e;
  return e.map((t) => (a(t) ? { ...t, source: { ...t.source, data: "" } } : t));
}
function i(e) {
  return Array.isArray(e) && e.some(n) ? e.filter((t) => !n(t)) : e;
}
function n(e) {
  return e?.type === "document" && e.source?.type === "base64" && e.source.data === "";
}
function a(e) {
  return e?.type === "document" && e.source?.type === "base64" && e.source.data !== "";
}
var hxo = Cn({
  isMcp: !0,
  registryToolId: Y8e,
  isOpenWorld() {
    return !1;
  },
  name: "mcp",
  uiTableKey: NVn,
  backgrounding: "self",
  maxResultSizeChars: 1e5,
  async description() {
    return s;
  },
  async prompt() {
    return r;
  },
  get inputSchema() {
    return p();
  },
  get outputSchema() {
    return C1i();
  },
  create() {
    return {
      async call() {
        return { data: "" };
      },
      async checkPermissions() {
        return { behavior: "passthrough", message: "MCPTool requires permission." };
      },
    };
  },
  renderToolUseMessage(e, { verbose: t }) {
    return Pgn(e, { verbose: t });
  },
  userFacingName: () => "mcp",
  stripForCreation: (e) => uTl(c(e)),
  mapToolResultToToolResultBlockParam(e, t) {
    return { tool_use_id: t, type: "tool_result", content: tyn(i(e)) };
  },
});
export { NVn, eEr, C1i, hxo };
